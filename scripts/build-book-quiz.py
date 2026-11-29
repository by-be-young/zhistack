"""把章节 Markdown 里的「本节习题精选 / 答案与解析」抽成结构化 JSON，供阅读页作答。

用法：python scripts/build-book-quiz.py（读取 md/2025操作系统/*.md，输出 public/booktext/os-wd2025/quiz/）
"""
import argparse
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
MD_DIR = ROOT / "md" / "2025操作系统"
OUT = ROOT / "public" / "booktext" / "os-wd2025" / "quiz"
PREFIX = "osw"

SEC_RE = re.compile(r"^##\s*(\d+\.\d+)\s+(.*)$")
H_RE = re.compile(r"^###\s*(\d+\.\d+\.\d+)?\s*(.*)$")
STEM_RE = re.compile(r"^#{0,4}\s*(\d{1,2})\s*[\.．、，,：:]\s*(.*)$")
OPT_RE = re.compile(r"^([A-E])\s*[\.．、，,：:]\s*(.*)$")
ANS_RE = re.compile(r"^#{0,4}\s*\*{0,2}(\d{1,2})\.\s*([A-E]+(?:\s*[、,，/]\s*[A-E]+)*)\s*\*{0,2}$")
SOL_RE = re.compile(r"^#{0,4}\s*\*{0,2}(\d{1,2})\.\s*【解答】\s*\*{0,2}$")
KIND_RE = re.compile(r"^\*\*([一二三四]、.*)\*\*$")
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
    parts = re.split(r"(?=[A-D]\s*[\.．、，,：:]\s)", line)
    return [p.strip() for p in parts if p.strip()]


def split_inline(line):
    """OCR 常把选项粘在题干/选项末尾：'（）A同一…'、'…运行D，对多处理器…'，先把断点补出来再切。"""
    line = re.sub(r"(?<=）)([A-D])(?=[^\s])", r" \1. ", line)
    line = re.sub(r"(?<=[^\sA-D])([A-D])[，,、](?=\S)", r" \1. ", line)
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
            cur = {"no": m.group(1).zfill(2), "type": kind, "stem": "", "options": []}
            qs.append(cur)
            add_parts(cur, split_inline(m.group(2).strip()), first_is_stem=True)
            continue
        if cur is None:
            continue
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
        m = ANS_RE.match(l) or SOL_RE.match(l)
        if m:
            cur = {"kind": kind, "no": m.group(1).zfill(2),
                   "letters": (m.group(2) if ANS_RE.match(l) else ""), "buf": []}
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
                    "text": text.strip()})
    return out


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
        a = pool.pop(0) if pool else {"letters": "", "text": ""}
        found = [c for c in "ABCDE" if c in a["letters"]]
        q["explanation"] = a["text"]
        if q["type"] == "subjective":
            q["answer"] = []
        else:
            q["answer"] = found
            if not found:
                q["answerable"] = False
    # OCR 偶发把整组选项吞进题干（如 '…分别是（。A.1500μs…B.1550μs…'）：先按 A. 把尾巴重新切出来
    for q in qs:
        if q["type"] == "subjective" or len(q["options"]) >= 4:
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
        if q["type"] != "subjective" and (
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
    qs = [q for q in qs if q["stem"] or q["options"]]
    # 题内唯一 id：s01/z01（单选/综合各自从 01 编号，必须区分，否则作答记录互相覆盖）
    seen = {}
    for q in qs:
        base = ("z" if q["type"] == "subjective" else "s") + q["no"]
        n = seen.get(base, 0)
        seen[base] = n + 1
        q["id"] = base if n == 0 else f"{base}-{n + 1}"
    return {"id": sid, "questions": qs}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=str(MD_DIR))
    ap.add_argument("--out", default=str(OUT))
    ap.add_argument("--prefix", default=PREFIX)
    args = ap.parse_args()
    src, out, prefix = pathlib.Path(args.src), pathlib.Path(args.out), args.prefix
    out.mkdir(parents=True, exist_ok=True)
    index = []
    for f in sorted(src.glob("第*章*.md")):
        lines = f.read_text(encoding="utf-8").splitlines()
        heads = []
        for i, l in enumerate(lines):
            m = SEC_RE.match(l)
            if m:
                heads.append((i, m.group(1), m.group(2)))
        for k, (i, no, title) in enumerate(heads):
            body = lines[i + 1: heads[k + 1][0] if k + 1 < len(heads) else len(lines)]
            sid = f"{prefix}-{no.replace('.', '-')}"
            quiz = parse_section(sid, body)
            if not quiz or not quiz["questions"]:
                continue
            (out / f"{sid}.json").write_text(json.dumps(quiz, ensure_ascii=False, indent=1), encoding="utf-8")
            index.append(sid)
            print(f"[quiz] {sid}: {len(quiz['questions'])} 题")
    (out / "index.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
