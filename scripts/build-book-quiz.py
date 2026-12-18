"""把章节 Markdown 里的「本节习题精选 / 答案与解析」抽成结构化 JSON，供生成书库题库。

用法：python scripts/build-book-quiz.py（读取 md/2025操作系统/，输出 data/bookquiz/os-wd2025/）
产物是原始题稿；随后运行 npm run build:bookbank 归一化成 src/data/quizbank/<subject>.json
（统一字段、补知识点 id）。阅读页与练习中心只读归一化后的题库，不再直接读这里。
"""
import argparse
import json
import pathlib
import re

import booklib

ROOT = pathlib.Path(__file__).resolve().parent.parent
MD_DIR = ROOT / "md" / "2025操作系统"
OUT = ROOT / "data" / "bookquiz" / "os-wd2025"
PREFIX = "osw"

H_RE = re.compile(r"^###\s*(\d+\.\d+\.\d+)?\s*(.*)$")
STEM_RE = re.compile(r"^#{0,4}\s*(\d{1,2})\s*[\.．、，,：:]\s*(.*)$")
OPT_RE = re.compile(r"^([A-E])\s*[\.．、，,：:]\s*(.*)$")
ANS_RE = re.compile(r"^#{0,4}\s*\*{0,2}(\d{1,2})\.\s*([A-E]+(?:\s*[、,，/]\s*[A-E]+)*)\s*\*{0,2}$")
SOL_RE = re.compile(r"^#{0,4}\s*\*{0,2}(\d{1,2})\.\s*【(?:解答|解析)】\s*\*{0,2}$")
# 答案行带空标号：`**04. ① I、IV、VI　② II、VI、VII　③ I、IV**`
MARKED_ANS_RE = re.compile(r"^#{0,4}\s*\*{0,2}(\d{1,2})\.\s*([①②③④⑤].*?)\s*\*{0,2}$")
# 题区空标记行：`① A. n+1` / `② A. 绝对`
BLANK_MARK_RE = re.compile(r"^\s*([①②③④⑤])\s*(.*)$")
# 罗马数字选项（三空共用一组，如排序算法 I–VII）
ROMAN_RE = re.compile(r"^(I|II|III|IV|V|VI|VII)\s*[\.．、，,：:]\s*(.*)$")
CIRCLED = "①②③④⑤"
KIND_RE = re.compile(r"^\*\*([一二三四]、.*)\*\*$")

# 多空题自动识别：题干出现 ≥2 个（①）且答案字母数与空数一致时迁移为 blanks。
FN_BODY_RE = re.compile(r'<small\b[^>]*class="[^"]*\bfn-body\b[^"]*"[^>]*>.*?</small>', re.S)
FN_LINE_RE = re.compile(r'^>\s*<small\b[^>]*class="[^"]*\bfn-body\b[^"]*"[^>]*>(.*?)</small>\s*$', re.M | re.S)
FN_REF_RE = re.compile(r'<sup[^>]*class="[^"]*\bfn\b')


def strip_fn_bodies(text, keep_body=False):
    """旧稿把脚注原文写成 fn-body；题卡只保留 sup.fn 的 data-note，不重复注文。

    keep_body=True 时本节没有任何 sup.fn 引用（没有 data-note 可显示），
    把注文降级为纯文本保留，避免题卡里注文整条丢失。
    """
    t = text or ""
    if keep_body:
        t = FN_LINE_RE.sub(lambda m: re.sub(r"<[^>]+>", "", m.group(1)).strip(), t)
    else:
        t = FN_LINE_RE.sub("", t)
    t = FN_BODY_RE.sub("", t)
    t = re.sub(r"(?m)^>\s*$", "", t)  # 注文被剔走后残留的空引用行
    return re.sub(r"\n{3,}", "\n\n", t).strip()


def split_options(line):
    # 单行选项键识别（OPT_RE）已支持 A–E；这里的行内断点切分保持 A–D，
    # 避免散文里的孤立大写字母序列（A, B, C, D, E）被误切成选项。
    parts = [p.strip() for p in re.split(r"(?=[A-D]\s*[\.．、，,：:]\s)", line) if p.strip()]
    # 误切修复：段首是「A、B」/「A,B」式字母枚举时，把它并回前一段（不是选项键）
    merged = []
    for seg in parts:
        if merged and re.match(r"^[A-D]\s*[、，,]\s*[A-D]", seg) and not re.match(r"^[A-D]\s*\.\s", seg):
            merged[-1] = merged[-1] + seg
        else:
            merged.append(seg)
    parts = merged
    # 同行五选项（A. … B. … C. … D. … E. …）：只有在已切出 A–D 四段、
    # 且末段（D 选项文本）里出现独立 `E.` 断点时，才把 E 从 D 段里切出来；
    # 散文里的 "A, B, C, D, E" 不满足「四段都以 A–D 键开头」，不会被误切。
    if len(parts) >= 4 and all(re.match(r"^[A-D]\s*[.．、，,：:]", p) for p in parts[:4]):
        m = re.search(r"\sE\s*[.．、，,：:]\s", parts[-1])
        if m and m.start() > 2:
            head, tail = parts[-1][: m.start()].strip(), parts[-1][m.start():].strip()
            parts = parts[:-1] + [head, tail]
    return parts


def split_inline(line):
    """OCR 常把选项粘在题干/选项末尾：'（）A同一…'、'…运行D，对多处理器…'，先把断点补出来再切。"""
    line = re.sub(r"(?<=）)([A-D])(?=[^\s])", r" \1. ", line)
    line = re.sub(r"(?<=[\u4e00-\u9fff）】」》”])([A-D])[，,、](?=\S)", r" \1. ", line)
    return split_options(line)


def append_text(text, part, para_sep=" "):
    """拼接题干/解析：普通行用 para_sep，表格行之间用换行，表格与正文之间留空行，否则表格不会被 markdown 解析。"""
    head = text.rstrip()
    p = part.strip()
    if not head:
        return p
    if not p:
        return head
    if p.startswith("|"):
        sep = "\n" if head.endswith("|") else "\n\n"
    elif head.endswith("|"):
        sep = "\n\n"
    elif p.startswith("!["):
        sep = "\n\n"  # 插图单独成块
    elif head.endswith(")") and "](img/" in head:
        sep = "\n\n"  # 图片块之后另起一段，避免文字挤在图片右侧
    else:
        sep = para_sep
    return head + sep + p


def fence_sep(state, line):
    """围栏感知拼接分隔符：围栏内外都用单个换行，避免 ```c 代码块被空行撑散或被空格吞进段落。

    返回 None 表示沿用调用方默认分隔符。
    """
    s = line.strip()
    if s.startswith("```"):
        sep = "\n" if state["fence"] else "\n\n"   # 开围栏另起段，闭围栏紧贴末行
        state["fence"] = not state["fence"]
        state["after"] = not state["fence"]
        return sep
    if state["fence"]:
        return "\n"
    if state["after"]:
        state["after"] = False
        return "\n\n"                             # 代码块之后重新起段
    return None


def add_parts(cur, parts, first_is_stem=False):
    st = cur.setdefault("_fs", {"fence": False, "after": False})
    for i, part in enumerate(parts):
        sep = fence_sep(st, part)
        if i == 0 and first_is_stem:
            cur["stem"] = append_text(cur["stem"], part, para_sep=(sep or " "))
            continue
        m = OPT_RE.match(part)
        if m and cur["type"] != "subjective":
            if any(o["key"] == m.group(1) for o in cur["options"]):
                continue  # 防御：同一题内重复键不追加
            cur["options"].append({"key": m.group(1).upper(), "text": m.group(2).strip()})
        elif m and cur["type"] == "subjective":
            cur["stem"] = append_text(cur["stem"], part, para_sep=(sep or " "))
        else:
            cur["stem"] = append_text(cur["stem"], part, para_sep=(sep or " "))


def _ans_tokens(text):
    """答案串按顿号/逗号/斜杠/空白切出选项键，保留出现顺序。"""
    return [t for t in re.split(r"[、,，/／\s]+", text or "") if t]


def _parse_marked_segments(body):
    """带标号答案行：`① I、IV、VI　② II、VI、VII　③ I、IV` -> {①: [...], ...}。"""
    segs = {}
    for m in re.finditer(rf"([{CIRCLED}])\s*([^{CIRCLED}]*)", body):
        keys = _ans_tokens(m.group(2))
        if keys:
            segs[m.group(1)] = [k.upper() for k in keys]
    return segs


def _group_options(raw_lines):
    """从题区原始行抽选项分组与罗马选项块。

    返回 ``(groups, roman, stem_lines)``：
    - groups: ``[{"label": "①", "options": [{key, text}]}]``，按标号出现序；
      无标号的连续 A–E 选项块按出现顺序补 ①②③…，用于原书未印空标号的双空题；
    - roman: 无 A–E 分组时三空共用的 I–VII 选项；
    - stem_lines: 未被识别为选项/标号行的正文行（重建题干用）。
    """
    groups, roman, stem_lines, focus = [], [], [], None

    def new_group(label=None):
        nonlocal focus
        if label is None:
            label = next((c for c in CIRCLED if not any(g["label"] == c for g in groups)), None)
            if label is None:
                return None
        grp = {"label": label, "options": []}
        groups.append(grp)
        focus = grp
        return grp

    for raw in raw_lines:
        l = raw.strip()
        if not l:
            continue
        mm = BLANK_MARK_RE.match(l)
        if mm:
            label, rest = mm.group(1), mm.group(2).strip()
            grp = next((g for g in groups if g["label"] == label), None)
            if grp is None:
                grp = new_group(label)
            else:
                focus = grp
            if rest and grp:
                for part in split_inline(rest):
                    om = OPT_RE.match(part) or ROMAN_RE.match(part)
                    if om and not any(o["key"] == om.group(1) for o in grp["options"]):
                        grp["options"].append({"key": om.group(1).upper(), "text": om.group(2).strip()})
            continue
        om = OPT_RE.match(l)
        if om:
            # 无空标号的首个选项块，或第二个 A 开头的新块（原书只在第二组印了②）
            if focus is None or (om.group(1).upper() == "A" and any(o["key"] == "A" for o in focus["options"])):
                focus = new_group()
            if focus is None:
                continue
            for part in split_inline(l):
                pm = OPT_RE.match(part)
                if pm and not any(o["key"] == pm.group(1).upper() for o in focus["options"]):
                    focus["options"].append({"key": pm.group(1).upper(), "text": pm.group(2).strip()})
            continue
        rm = ROMAN_RE.match(l)
        if rm:
            if not any(o["key"] == rm.group(1) for o in roman):
                roman.append({"key": rm.group(1), "text": rm.group(2).strip()})
            continue
        stem_lines.append(raw)
    return groups, roman, stem_lines


def _rebuild_stem(stem_lines):
    stem = ""
    for part in stem_lines:
        stem = append_text(stem, part.strip(), para_sep=" ")
    stem = stem.strip()
    return STEM_RE.sub(lambda m: m.group(2).strip(), stem, count=1) if STEM_RE.match(stem) else stem


def finalize_blanks(q, ans, groups, roman, ph_count):
    """把已抽好的选项分组与答案落成 ``type: blanks`` 结构；条件不齐则回 False（维持旧模型）。

    触发条件：题干至少有 2 个 ``（①）`` 形式的空位，答案按空序字母数等于空位数，
    且每组空都有选项（或所有空共用同一组选项 / 罗马选项）。
    """
    if ph_count < 2:
        return False
    marked = ans.get("marked") or {}
    if groups:
        labels = [g["label"] for g in groups]
        if len(labels) == 1 and ph_count > 1:
            labels = list(CIRCLED[:ph_count])
            groups = [{"label": labels[0], "options": groups[0]["options"]}] + [
                {"label": lb, "options": groups[0]["options"]} for lb in labels[1:]
            ]
        elif len(labels) != ph_count:
            return False
    elif marked:
        labels = list(marked.keys())
    else:
        return False
    if len(labels) != ph_count:
        return False
    blanks = []
    for label in labels:
        options = next((g["options"] for g in groups if g["label"] == label), None) or roman
        keys = marked.get(label, [])
        if not options:
            return False
        blanks.append({"label": label, "mode": "multi" if len(keys) > 1 else "single",
                       "options": options, "answer": keys})
    if not marked:
        letters = ans.get("letters_raw") or []
        if len(letters) != len(blanks):
            return False
        for b, key in zip(blanks, letters):
            b["answer"] = [key]
            b["mode"] = "single"
    if not all(b["answer"] for b in blanks):
        return False
    q["blanks"] = blanks
    q["type"] = "blanks"
    q["options"] = blanks[0]["options"]
    q["answer"] = [key for b in blanks for key in b["answer"]]
    q["answerable"] = True
    return True


def blank_placeholders(lines):
    """数题干里的 ``（①）`` 空位；排除仅用于步骤编号的 ①②。"""
    return len(re.findall(r"[（(]\s*([①②③④⑤])\s*[）)]", "\n".join(lines)))


def parse_questions(lines):
    qs, cur, kind = [], None, "single"
    for raw in lines:
        l = raw.strip()
        if not l:
            continue
        m = KIND_RE.match(l)
        if m:
            kind = "subjective" if "综合" in l else "single"
            cur = None
            continue
        m = STEM_RE.match(l)
        if m and not OPT_RE.match(l):
            cur = {"no": m.group(1).zfill(2), "type": kind, "stem": "", "options": [], "_raw": []}
            qs.append(cur)
            cur["_raw"].append(raw)
            add_parts(cur, split_inline(m.group(2).strip()), first_is_stem=True)
            continue
        if cur is None:
            continue
        cur["_raw"].append(raw)
        add_parts(cur, split_inline(l))
    for q in qs:
        q.pop("_fs", None)
    return qs


def parse_answers(lines):
    """按出现顺序返回答案条目，便于与同号题目一一对应（同号重复时不会串答案）。"""
    ans, cur, kind = [], None, "single"
    for raw in lines:
        l = raw.strip()
        m = KIND_RE.match(l)
        if m:
            kind = "subjective" if "综合" in l else "single"
            cur = None
            continue
        m = SOL_RE.match(l) or MARKED_ANS_RE.match(l) or ANS_RE.match(l)
        if m:
            if SOL_RE.match(l):
                letters, marked = "", {}
            elif MARKED_ANS_RE.match(l):
                letters, marked = "", _parse_marked_segments(m.group(2))
            else:
                letters, marked = m.group(2), {}
            cur = {"kind": kind, "no": m.group(1).zfill(2), "letters": letters,
                   "letters_raw": re.findall(r"[A-E]", letters), "marked": marked, "buf": []}
            ans.append(cur)
            continue
        if cur is not None and l:
            cur["buf"].append(l)
    out = []
    for a in ans:
        text = ""
        st = {"fence": False, "after": False}
        for line in a.pop("buf"):
            text = append_text(text, line, para_sep=(fence_sep(st, line) or "\n\n"))
        out.append({"kind": a["kind"], "no": a["no"], "letters": a["letters"],
                    "letters_raw": a.get("letters_raw", []), "marked": a.get("marked", {}),
                    "text": text.strip()})
    return out


def _demote(line):
    """节文件标题比旧章文件高一级，解析前降回旧章文件原始层级，保证题卡文本与旧管线一致。"""
    m = re.match(r"^(#{1,5})\s+(.*)$", line)
    if not m:
        return line
    return "#" * (len(m.group(1)) + 1) + " " + m.group(2)


def parse_section(sid, lines):
    """返回本节 quiz（只有含「习题精选」的节才有）。"""
    q_start = a_start = None
    q_end = None
    for i, l in enumerate(lines):
        if l.startswith("###") and ("习题精选" in l or "试题精选" in l) and q_start is None:
            q_start = i
        elif q_start is not None and l.startswith("###") and "答案与解析" in l and a_start is None:
            a_start = i
            q_end = i
        elif a_start is not None and l.startswith("## ") and q_end == a_start:
            # 答案节之后的下一小节
            q_end = i
            break
    if q_start is None:
        return None
    q_lines = lines[q_start + 1: (a_start if a_start else len(lines))]
    a_lines = lines[a_start + 1:] if a_start else []
    qs = parse_questions(q_lines)
    ans = parse_answers(a_lines)
    pools = {}
    for a in ans:
        pools.setdefault((a["kind"], a["no"]), []).append(a)
    for q in qs:
        key = ("subjective" if q["type"] == "subjective" else "single", q["no"])
        pool = pools.get(key) or []
        a = pool.pop(0) if pool else {"letters": "", "letters_raw": [], "marked": {}, "text": ""}
        found = [c for c in "ABCDE" if c in a["letters"]]
        q["explanation"] = a["text"]
        q["_ans"] = a
        if q["type"] == "subjective":
            q["answer"] = []
        else:
            q["answer"] = found
            if not found:
                q["answerable"] = False
    # 所有“题干 ≥2 个（①）空位”的题：按空重组选项与答案；条件不齐自动回落旧模型。
    for q in qs:
        if q["type"] == "subjective":
            continue
        groups, roman, stem_lines = _group_options(q.get("_raw", []))
        ph_count = blank_placeholders(stem_lines)
        if finalize_blanks(q, q.get("_ans", {}), groups, roman, ph_count):
            q["stem"] = _rebuild_stem(stem_lines)
    # OCR 偶发把整组选项吞进题干（如 '…分别是（。A.1500μs…B.1550μs…'）：先按 A. 把尾巴重新切出来
    for q in qs:
        if q["type"] in ("subjective", "blanks") or len(q["options"]) >= 4:
            continue
        m = re.search(r"A\s*[\.．]\s*\S", q["stem"])
        if not m or m.start() == 0:
            continue
        head, tail = q["stem"][: m.start()], q["stem"][m.start():]
        q["stem"] = head.rstrip("（(。 ")
        for part in split_inline(tail):
            pm = OPT_RE.match(part)
            if pm and not any(o["key"] == pm.group(1) for o in q["options"]):
                q["options"].append({"key": pm.group(1), "text": pm.group(2).strip()})

    # OCR 偶发把选项粘成一段（缺分隔符，如 '…完成B操作系统为…'）：答案键在选项里找不到时，就地切一刀
    for q in qs:
        if q["type"] == "blanks":
            continue
        keys = {o["key"] for o in q["options"]}
        for a in q.get("answer", []):
            if a in keys:
                continue
            # 四选项题缺一个键，或五选项题缺 E，才从题干/选项里就地切出该选项
            allow = len(q["options"]) == 3 or (a == "E" and len(q["options"]) == 4)
            # OCR 把选项键粘进题干中间（如 '1M 3D.2³²B'）
            m2 = re.search(rf"\s*{a}\s*[\.．]\s*(.+)$", q["stem"])
            if m2 and len(q["options"]) == 3:
                q["options"].append({"key": a, "text": m2.group(1).strip()})
                q["stem"] = q["stem"][: m2.start()].strip()
                keys.add(a)
                continue
            # OCR 丢掉分隔符，选项直接粘在上一行末尾（如 '…文件的名称A仅I、II'）
            if allow:
                for mm in reversed(list(re.finditer(rf"(?<=[\u4e00-\u9fa5]){a}(?=[^\s])", q["stem"]))):
                    tail = q["stem"][mm.end():].strip()
                    if 2 <= len(tail) <= 40:
                        q["options"].append({"key": a, "text": tail})
                        q["stem"] = q["stem"][: mm.start()].strip()
                        keys.add(a)
                        break
                if a in keys:
                    continue
            # OCR 丢掉选项键、把短选项粘在题干末尾（如 '（）。 由用户确定'）
            if allow:
                m = re.search(r"[）)]\s*([^）)]{1,40})$", q["stem"])
                if m:
                    q["options"].append({"key": a, "text": m.group(1).strip()})
                    q["stem"] = q["stem"][: m.start(1)].strip()
                    keys.add(a)
                    continue
            for i, o in enumerate(q["options"]):
                idx = o["text"].find(a)
                if idx > 0 and len(o["text"]) - idx >= 4:
                    head, tail = o["text"][:idx].strip(), o["text"][idx + 1:].strip()
                    q["options"][i] = {"key": o["key"], "text": head}
                    q["options"].insert(i + 1, {"key": a, "text": tail})
                    keys.add(a)
                    break
    for q in qs:
        if q["type"] not in ("subjective", "blanks") and (
            not q["options"]
            or len(q["options"]) < 2
            # 整组选项都只剩「A. A」式空壳（OCR 把选项文字全切走）才判不可答；
            # 单个选项是合法单字母（如 'a'、'C'）或图片型空文本不算残缺
            or all(re.fullmatch(r"[A-Ea-e][.．]?", (o.get("text") or "").strip())
                   and (o.get("text") or "").strip(" .．").upper() == o["key"].upper()
                   for o in q["options"])
        ):
            q["answerable"] = False
            q["answer"] = []
    # 本节若无 sup.fn 引用（题卡拿不到 data-note），注文降级为纯文本保留
    keep_fn_body = not any(FN_REF_RE.search(l) for l in lines[q_start:])
    for q in qs:
        q["stem"] = strip_fn_bodies(q["stem"], keep_body=keep_fn_body)
        q["explanation"] = strip_fn_bodies(q["explanation"], keep_body=keep_fn_body)
        for o in q["options"]:
            o["text"] = strip_fn_bodies(o["text"], keep_body=keep_fn_body)
    for q in qs:
        q.pop("_ans", None)
        q.pop("_raw", None)
    qs = [q for q in qs if q["stem"] or q["options"]]
    # 题内唯一 id：s01/z01（单选/综合各自从 01 编号，必须区分，否则作答记录互相覆盖）
    seen = {}
    for q in qs:
        base = ("z" if q["type"] == "subjective" else "s") + q["no"]
        n = seen.get(base, 0)
        seen[base] = n + 1
        q["id"] = base if n == 0 else f"{base}-{n + 1}"
    return {"id": sid, "questions": qs}


EMPTY_OPT_RE = __import__("re").compile(r"^\s*$")
RESIDUE_RE = __import__("re").compile(r"^[A-D]\s*[、，,]\s*[A-D]")


def audit_quiz(sid, quiz):
    """选项体检：单选题四键齐全、无空文本、无「A、B」式残留（多为行内枚举被误切）。"""
    bad = []
    for q in quiz["questions"]:
        if q["type"] != "single":
            continue
        if len(q.get("answer") or []) > 1:
            continue  # 双空题：一题多组答案，选项可少于 4 个
        keys = [o["key"] for o in q["options"]]
        if len(keys) < 4:
            bad.append(f"{sid} {q['no']} 选项数 {len(keys)}（{''.join(keys) or '无'}）")
            continue
        for o in q["options"]:
            if EMPTY_OPT_RE.match(o["text"]):
                bad.append(f"{sid} {q['no']} {o['key']} 选项为空")
            elif len(o["text"]) <= 2 and not re.search(r"[\u4e00-\u9fffA-Za-z0-9]", o["text"]):
                bad.append(f"{sid} {q['no']} {o['key']} 选项疑似被截断：{o['text']!r}")
    return bad


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=str(MD_DIR))
    ap.add_argument("--out", default=str(OUT))
    ap.add_argument("--prefix", default=PREFIX)
    ap.add_argument("--strict", action="store_true", help="单选题出现空选项/选项疑似被截断时报错退出")
    args = ap.parse_args()
    src, out, prefix = pathlib.Path(args.src), pathlib.Path(args.out), args.prefix
    defects = []
    out.mkdir(parents=True, exist_ok=True)
    index = []
    for sid, _no, _title, _path, lines in booklib.iter_sections(src, prefix):
        body = [_demote(x) for x in booklib.section_body(lines)]
        quiz = parse_section(sid, body)
        if not quiz or not quiz["questions"]:
            continue
        (out / f"{sid}.json").write_text(json.dumps(quiz, ensure_ascii=False, indent=1), encoding="utf-8")
        index.append(sid)
        print(f"[quiz] {sid}: {len(quiz['questions'])} 题")
        if args.strict:
            defects.extend(audit_quiz(sid, quiz))
    (out / "index.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
    if defects:
        print("\n[quiz][strict] 选项异常 %d 处：" % len(defects))
        for d in defects:
            print("  ", d)
        raise SystemExit(2)


if __name__ == "__main__":
    main()
