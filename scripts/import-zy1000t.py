"""把 _crawl/zhangyu-1000t（2026 张宇考研数学 1000 题 · 数学一 刷题版）转成书库读本。

源站是第三方开源静态刷题站（github.com/jlshdsdk/zhangyu-1000t）：
71 个章节单元 / 1307 道题，题干、选项、答案与解析转录自
《2026 张宇考研数学题源探析经典1000题（数学一）》原书。

产物（书稿源 + 阅读页分节 + 目录 + 书目数据）：
  md/2026张宇1000题/第N章-篇章·科目/x.y 节名.md   # 书稿源（一章一目录、一节一 md）
  public/booktext/zy-1000t/md/zyq-x-y.md          # 阅读页按节懒加载
  public/booktext/zy-1000t/toc.json               # 章节目录与本节大纲（subs）
  src/data/booktext/zy-1000t.js                   # 书库注册用的章节树

用法：
  python scripts/import-zy1000t.py            # 全量生成
  python scripts/import-zy1000t.py --dry      # 只解析统计，不写文件
"""
from __future__ import annotations

import argparse
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_crawl" / "zhangyu-1000t"
MD_DIR = ROOT / "md" / "2026张宇1000题"
PUB = ROOT / "public" / "booktext" / "zy-1000t"
JS_OUT = ROOT / "src" / "data" / "booktext" / "zy-1000t.js"

BOOK_ID = "book-zy-1000t"
BASE = "zy-1000t"
PREFIX = "zyq"
BOOK_TITLE = "2026 张宇考研数学题源探析经典1000题（数学一）"

KIND_ORDER = ["选择题", "填空题", "解答题"]


def clean_html_text(s: str) -> str:
    """去标签 + 反转义 + 收空白。"""
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


# ---------------------------------------------------------------- index.html
INDEX_TOKEN = re.compile(
    r'<h2 class="part-title"[^>]*>(.*?)</h2>'
    r'|<h3 class="subject-title">(.*?)</h3>'
    r'|<a class="chapter-item" href="([^"]+)" data-cid="(\d+)">(.*?)</a>',
    re.S,
)


def parse_index():
    s = (SRC / "index.html").read_text(encoding="utf-8")
    part = subject = None
    out = []
    for m in INDEX_TOKEN.finditer(s):
        if m.group(1) is not None:
            part = re.sub(r"[^\u4e00-\u9fff]", "", clean_html_text(m.group(1)))
            subject = None
        elif m.group(2) is not None:
            subject = clean_html_text(m.group(2)) or None
        else:
            href, cid, inner = m.group(3), int(m.group(4)), m.group(5)
            tm = re.search(r'<span class="ci-title">(.*?)</span>', inner, re.S)
            cm = re.search(r'<span class="ci-count">(\d+)题</span>', inner)
            out.append(
                dict(
                    cid=cid,
                    href=href,
                    title=clean_html_text(tm.group(1)),
                    count=int(cm.group(1)) if cm else 0,
                    part=part,
                    subject=subject,
                )
            )
    return out


def build_groups(chapters):
    """按（篇, 科目）切成 7 个「章」，每章内的源章节即书库的节。"""
    groups = []
    for ch in chapters:
        key = (ch["part"], ch["subject"])
        if not groups or groups[-1]["key"] != key:
            groups.append(dict(key=key, part=ch["part"], subject=ch["subject"], items=[]))
        groups[-1]["items"].append(ch)
    return groups


# ------------------------------------------------------------- chapter html
ARTICLE_RE = re.compile(r'<article class="question"[^>]*data-no="(\d+)"[^>]*>(.*?)</article>', re.S)
OPT_RE = re.compile(
    r'<span class="opt"><b class="opt-key">\((.*?)\)</b><span class="opt-val">(.*?)</span></span>', re.S
)
HTML_TAG_RE = re.compile(r"</?(?:div|span|b|i|br|a|p|img|sub|sup|section|button|article)\b", re.I)


# 源站 LaTeX 录入笔误的最小修补（只补缺失定界符/合并双下标，不改数学内容）
SOURCE_FIXES = [
    # chapter-01（1.1 零基础）：多项式除法竖式 \overline{ 缺右花括号
    (r"\overline{)\ \lambda^3-3\lambda^2-6\lambda+16\\", r"\overline{)\ \lambda^3-3\lambda^2-6\lambda+16}\\"),
    # chapter-14（1.14）：分部积分外层 \left| 缺配对的内层 \left.
    (r"=\left|\frac{1}{4}x^{2}\ln x\right|_{0}^{1}-", r"=\left|\left.\frac{1}{4}x^{2}\ln x\right|_{0}^{1}-"),
    # chapter-14（1.14）：\end{cases} 后多一个右花括号
    (r"\end{cases}}$$", r"\end{cases}$$"),
    # chapter-44（4.13）：\lim\limits 后重复 \limits（双下标），并为 \substack
    (r"\lim\limits_{x\to 0}\limits_{y\to 0}", r"\lim\limits_{\substack{x\to 0\\ y\to 0}}"),
    # chapter-57（5.8）：行内/行间 $ 混写（$$$$），把开头改为 $$
    (r"（1）$[A\mid\beta]=\begin{pmatrix}", r"（1）$$[A\mid\beta]=\begin{pmatrix}"),
    # chapter-57（5.8）：行内公式收尾多写一个 $
    (r"Q^{\mathrm T}AQ=\Lambda=\begin{pmatrix}6&0&0\\0&-6&0\\0&0&0\end{pmatrix}.$$",
     r"Q^{\mathrm T}AQ=\Lambda=\begin{pmatrix}6&0&0\\0&-6&0\\0&0&0\end{pmatrix}.$"),
]


def fix_source(s: str) -> str:
    for a, b in SOURCE_FIXES:
        if a in s:
            s = s.replace(a, b)
    return s


def parse_chapter(path: pathlib.Path):
    c = path.read_text(encoding="utf-8")
    note = None
    nm = re.search(r'<div class="chapter-note">(.*?)</div>', c, re.S)
    if nm:
        note = clean_html_text(nm.group(1))
    qs = []
    for m in ARTICLE_RE.finditer(c):
        no = int(m.group(1))
        body = m.group(2)
        km = re.search(r'<span class="q-kind">(.*?)</span>', body)
        kind = clean_html_text(km.group(1)) if km else ""
        # 题干：<div class="q-stem"> 到 <div class="options"> 或 <div class="divider">
        si = body.find('<div class="q-stem">')
        if si < 0:
            raise ValueError(f"{path.name} q{no}: 无 q-stem")
        si += len('<div class="q-stem">')
        oi = body.find('<div class="options">', si)
        di = body.find('<div class="divider"', si)
        if oi >= 0 and (di < 0 or oi < di):
            stem_raw = body[si:oi]
            opts = [
                (om.group(1), html.unescape(om.group(2)).strip())
                for om in OPT_RE.finditer(body[oi:di])
            ]
        else:
            stem_raw = body[si:di if di >= 0 else len(body)]
            stem_raw = stem_raw.rstrip()
            if stem_raw.endswith("</div>"):
                stem_raw = stem_raw[:-6]
            opts = []
        if HTML_TAG_RE.search(stem_raw):
            raise ValueError(f"{path.name} q{no}: 题干残留 HTML 标签")
        stem = html.unescape(stem_raw).strip()

        am = re.search(r'<div class="analysis-body">(.*?)</div>', body, re.S)
        analysis = html.unescape(am.group(1)).strip() if am else ""
        if am and HTML_TAG_RE.search(am.group(1)):
            raise ValueError(f"{path.name} q{no}: 解析残留 HTML 标签")
        mm = re.search(r'<div class="missing-box">(.*?)</div>', body, re.S)
        missing = clean_html_text(mm.group(1)) if mm else ""
        anm = re.search(r'<span class="answer-body">(.*?)</span>', body, re.S)
        ans = html.unescape(anm.group(1)).strip() if anm else ""
        if not stem:
            raise ValueError(f"{path.name} q{no}: 题干为空")
        if not analysis and not missing:
            raise ValueError(f"{path.name} q{no}: 无解析也无缺页提示")
        qs.append(dict(no=no, kind=kind, stem=fix_source(stem), opts=[(k, fix_source(v)) for k, v in opts],
                       analysis=fix_source(analysis), ans=fix_source(ans), missing=missing))
    return note, qs


# ------------------------------------------------------------ Markdown 生成
MD_SPECIAL = set("\\`*_[]<>#|~$")


def esc_text(t: str, escape_pipe: bool = True) -> str:
    """普通文本转义，避免 markdown-it 把 *, _, [, |, $ 等当语法。"""
    out = []
    for ch in t:
        if ch in MD_SPECIAL and (escape_pipe or ch != "|"):
            out.append("\\" + ch)
        else:
            out.append(ch)
    return "".join(out)


def normalize_quotes(s: str) -> str:
    """源站个别公式写成 $"..."$（仅零基础 2 处），归一为 $...$。"""
    return re.sub(r'\$"(.*?)"\$', r"$\1$", s)


# 源站个别解析把换行存成了字面量 `\n`（13 章 209 处），在普通文本里还原为真换行
ESC_NL_RE = re.compile(r"\\n(?![A-Za-z])")


def decode_text(s: str, nl: str = "\n") -> str:
    s = ESC_NL_RE.sub(nl, s)
    # 正文里裸写的 \quad（如「（\quad）」留空处）还原成全角空格
    return s.replace("\\quad", "　　")


def clean_math(content: str) -> str:
    """公式内容归一：KaTeX 不支持 \vline（源站用作增广矩阵竖线）→ 换成 |；
    行间公式里的真实换行折叠为空格（LaTeX 中换行等价空格），避免 markdown-it 把
    行首的 > - # 等当成块级语法打断公式。"""
    content = content.replace("\\vline", "|")
    content = re.sub(r"\s*\n\s*", " ", content)
    return content.strip()


def split_math(s: str):
    """把文本切成 (kind, content)：text / inline($…$) / display($$…$$)。"""
    parts = []
    buf = []
    i, n = 0, len(s)
    while i < n:
        ch = s[i]
        if ch == "\\" and i + 1 < n and s[i + 1] == "$":
            buf.append("$")
            i += 2
            continue
        if ch == "$":
            if s.startswith("$$", i):
                j = s.find("$$", i + 2)
                if j < 0:
                    # 源站个别行间公式漏了收尾 $$：整段吞到末尾按行间公式处理
                    if buf:
                        parts.append(("text", "".join(buf)))
                        buf = []
                    parts.append(("display", clean_math(s[i + 2 :])))
                    break
                if buf:
                    parts.append(("text", "".join(buf)))
                    buf = []
                parts.append(("display", clean_math(s[i + 2 : j])))
                i = j + 2
                continue
            j = i + 1
            closed = -1
            while j < n:
                c2 = s[j]
                if c2 == "\\" and j + 1 < n:
                    j += 2
                    continue
                if c2 == "$":
                    closed = j
                    break
                j += 1
            if closed < 0:
                buf.append("$")
                i += 1
                continue
            if buf:
                parts.append(("text", "".join(buf)))
                buf = []
            parts.append(("inline", clean_math(s[i + 1 : closed])))
            i = closed + 1
            continue
        buf.append(ch)
        i += 1
    if buf:
        parts.append(("text", "".join(buf)))
    return parts


LIST_START_RE = re.compile(r"^(\s*(?:\d+|[a-zA-Z]))([.)])(\s|$)")


def protect_line_start(t: str) -> str:
    """防止解析行被 markdown 当成有序/无序列表或 setext 标题。"""
    if not t:
        return t
    m = LIST_START_RE.match(t)
    if m:
        t = t[: m.end(1)] + "\\" + t[m.end(1) :]
    if t and t[0] in "-+=":
        t = "\\" + t
    return t


def md_inline(s: str) -> str:
    """单行/短文本：公式保留，普通文本转义。"""
    s = normalize_quotes(s)
    out = []
    for kind, content in split_math(s):
        if kind == "text":
            out.append(esc_text(decode_text(content, " ")))
        elif kind == "inline":
            out.append("$" + content + "$")
        else:
            out.append("$$" + content.strip() + "$$")
    return "".join(out)


def md_cell(s: str) -> str:
    s = normalize_quotes(s)
    out = []
    for kind, content in split_math(s):
        if kind == "text":
            out.append(esc_text(decode_text(content, " "), escape_pipe=False))
        elif kind == "inline":
            out.append("$" + content + "$")
        else:
            out.append("$$" + content.strip() + "$$")
    return "".join(out)


def is_table_line(line: str) -> bool:
    t = line.strip()
    return t.startswith("|") and t.endswith("|") and t.count("|") >= 3


def md_table(rows):
    parsed = [[c.strip() for c in r.strip().strip("|").split("|")] for r in rows]
    ncol = max(len(r) for r in parsed)

    def is_sep(cells):
        return len(cells) >= 1 and all(re.fullmatch(r":?-{2,}:?", c.replace(" ", "")) for c in cells)

    has_sep = len(parsed) > 1 and is_sep(parsed[1])
    out = []
    for k, cells in enumerate(parsed):
        if has_sep and k == 1:
            out.append("| " + " | ".join(["---"] * ncol) + " |")
            continue
        cells = cells + [""] * (ncol - len(cells))
        out.append("| " + " | ".join(md_cell(c) for c in cells) + " |")
        if k == 0 and not has_sep:
            out.append("| " + " | ".join(["---"] * ncol) + " |")
    return "\n".join(out)


def render_text_chunk(chunk: str):
    """把一段（不含表格的）原始文本转成 md：保留公式与行内换行结构。"""
    lines = [[]]  # 每行的 md 片段
    for kind, content in split_math(chunk):
        if kind == "text":
            ps = decode_text(content, "\n").split("\n")
            for k, p in enumerate(ps):
                if k > 0:
                    lines.append([])
                if p:
                    lines[-1].append(esc_text(p))
        elif kind == "inline":
            lines[-1].append("$" + content + "$")
        else:
            lines[-1].append("$$" + content.strip() + "$$")
    line_strs = [protect_line_start("".join(x).strip()) for x in lines]
    paras, cur = [], []
    for t in line_strs:
        if not t:
            if cur:
                paras.append(cur)
                cur = []
        else:
            cur.append(t)
    if cur:
        paras.append(cur)
    return "\n\n".join("  \n".join(p) for p in paras)


def render_rich(s: str, strip_prefix: bool = False) -> str:
    """解析/题干用：按行切块，识别原始 md 表格后逐块转 md。"""
    if strip_prefix:
        s = re.sub(r"^\s*【解析】\s*", "", s)
    s = normalize_quotes(s).replace("\r\n", "\n")
    lines = s.split("\n")
    out = []
    i = 0
    n = len(lines)
    while i < n:
        if is_table_line(lines[i]):
            j = i
            while j < n and is_table_line(lines[j]):
                j += 1
            t = md_table(lines[i:j]).strip()
            if t:
                out.append(t)
            i = j
        else:
            j = i
            while j < n and not is_table_line(lines[j]):
                j += 1
            t = render_text_chunk("\n".join(lines[i:j])).strip()
            if t:
                out.append(t)
            i = j
    return "\n\n".join(out)


CHOICE_RE = re.compile(r"^\(?[A-D]\)?$")


def md_answer(ans: str) -> str:
    ans = decode_text(ans.strip(), " ")
    if not ans:
        return ""
    if CHOICE_RE.match(ans):
        return ans
    ans = normalize_quotes(ans)
    toks = split_math(ans)
    if all(k == "text" for k, _ in toks):
        raw = "".join(c for _, c in toks).strip()
        # 裸 LaTeX（-\frac{1}{8}、\ln\frac{2}{3}、\begin{cases}…）包成行内公式
        if any(c in raw for c in "\\^_="):
            return "$" + raw + "$"
        return esc_text(raw)
    return md_inline(ans)


# --------------------------------------------------------------- 节 / 书 md
def short_title(t: str) -> str:
    return re.sub(r"^第\s*\d+\s*章\s*", "", t).strip()


def safe_filename(name: str) -> str:
    return re.sub(r'[\\/:*?"<>|]', lambda m: "／" if m.group(0) == "/" else "-", name)


def md_opt(v: str) -> str:
    """选项：源站个别选项值整段裸 LaTeX（无 $…$，如 -\\dfrac{p\\ln p}{1-p}），整体包成行内公式。"""
    v = v.strip()
    if "$" not in v and "\\" in v:
        return "$" + normalize_quotes(v) + "$"
    return md_inline(v).strip()


def question_md(q):
    lines = []
    # 源站题序并非按题型分块（选择题/填空题/解答题交错），故原样保留题序，题号后标注题型
    lines.append(f"**{q['no']:02d}.**（{q['kind']}）" + md_inline(q["stem"]).strip())
    if q["opts"]:
        lines.append("")
        for i, (k, v) in enumerate(q["opts"]):
            tail = "  " if i < len(q["opts"]) - 1 else ""
            lines.append(f"({k}) " + md_opt(v) + tail)
    lines.append("")
    ans_md = md_answer(q["ans"])
    if ans_md:
        lines.append(f"**答案**：{ans_md}")
        lines.append("")
    if q["missing"]:
        lines.append("**解析**：" + esc_text(q["missing"]))
    elif q["analysis"]:
        body = render_rich(q["analysis"], strip_prefix=True)
        if body.startswith("$$"):
            lines.append("**解析**：")
            lines.append("")
            lines.append(body)
        else:
            lines.append("**解析**：" + body)
    lines.append("")
    lines.append("---")
    return "\n".join(lines)


def build_section_md(meta, qs):
    """meta: dict(no, short, part, subject, orig_title, note)；qs: 题目列表。"""
    no = meta["no"]
    out = [f"# {no} {meta['short']}", ""]
    counts = {k: sum(1 for q in qs if q["kind"] == k) for k in KIND_ORDER}
    kind_desc = " · ".join(f"{k} {counts[k]}" for k in KIND_ORDER if counts[k])
    loc = meta["part"] + (f" · {meta['subject']}" if meta.get("subject") else "")
    out.append(
        f"> {loc}｜原书「{meta['orig_title']}」｜共 {len(qs)} 题（{kind_desc}）"
    )
    out.append("")
    if meta.get("note"):
        note = md_inline(meta["note"]).strip()
        if not note.startswith("⚠"):
            note = "⚠ " + note
        out.append("> " + note)
        out.append("")
    # 阅读页按站点题库规范剥离「习题精选」区（题卡由 src/data/quizbank 按节提供），
    # 书稿源仍完整保留原书题目与解析（docs/30 §二）。
    out.append("## 习题精选")
    out.append("")
    for q in qs:
        out.append(question_md(q))
        out.append("")
    return "\n".join(out).rstrip() + "\n", []


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true", help="只解析统计，不写文件")
    args = ap.parse_args()

    chapters = parse_index()
    groups = build_groups(chapters)
    print(f"[index] {len(chapters)} 个源章节 → {len(groups)} 章")
    for gi, g in enumerate(groups, 1):
        print(f"  第{gi}章 {g['part']}" + (f" · {g['subject']}" if g["subject"] else "") + f": {len(g['items'])} 节")

    all_md = {}
    toc_chapters = []
    tree_chapters = []
    total_q = 0
    kind_total = {k: 0 for k in KIND_ORDER}
    stats = dict(missing=0, noans_choice=0, noans_other=0, bare_tex_ans=0, notes=0, tables=0, quote_fixed=0)
    page = 0
    for gi, g in enumerate(groups, 1):
        ch_id = f"{PREFIX}-ch{gi}"
        ch_title = f"第{gi}章 {g['part']}" + (f" · {g['subject']}" if g["subject"] else "")
        toc_secs, tree_kids = [], []
        for si, item in enumerate(g["items"], 1):
            page += 1
            no = f"{gi}.{si}"
            short = short_title(item["title"])
            sid = f"{PREFIX}-{no.replace('.', '-')}"
            path = SRC / item["href"]
            note, qs = parse_chapter(path)
            if len(qs) != item["count"]:
                print(f"  [warn] {item['href']} 题数不符：目录 {item['count']} vs 解析 {len(qs)}")
            meta = dict(no=no, short=short, part=g["part"], subject=g["subject"], orig_title=item["title"], note=note)
            md_text, subs = build_section_md(meta, qs)
            all_md[sid] = md_text
            total_q += len(qs)
            for q in qs:
                kind_total[q["kind"]] = kind_total.get(q["kind"], 0) + 1
                if q["missing"]:
                    stats["missing"] += 1
                if not q["ans"]:
                    if q["kind"] == "选择题":
                        stats["noans_choice"] += 1
                    else:
                        stats["noans_other"] += 1
                elif "$" not in q["ans"] and any(c in q["ans"] for c in "\\^_="):
                    stats["bare_tex_ans"] += 1
            if note:
                stats["notes"] += 1
            stats["tables"] += md_text.count("| --- |")
            stats["quote_fixed"] += len(re.findall(r'\$"', (path.read_text(encoding="utf-8"))))
            toc_secs.append(
                dict(
                    id=sid,
                    no=no,
                    title=f"{no} {short}",
                    page=page,
                    endPage=page,
                    chars=len(re.sub(r"\s", "", md_text)),
                    subs=subs,
                )
            )
            tree_kids.append(dict(id=sid, title=f"{no} {short}", page=page))
        toc_chapters.append(dict(id=ch_id, no=str(gi), title=ch_title, page=tree_kids[0]["page"] if tree_kids else 1, sections=toc_secs))
        tree_chapters.append(dict(id=ch_id, title=ch_title, page=tree_kids[0]["page"] if tree_kids else 1, children=tree_kids))

    print(f"[parse] 共 {total_q} 题：{kind_total}")
    print(f"[stats] {stats}")
    print(f"[chars] {sum(t['chars'] for c in toc_chapters for t in c['sections'])}")

    if args.dry:
        # 打印第一章样例供目检
        print("\n===== 样例 md（zyq-1-2 前 1800 字）=====\n")
        print(all_md.get("zyq-1-2", "")[:1800])
        print("\n===== 样例 md（zyq-1-9 开头 600 字）=====\n")
        print(all_md.get("zyq-1-9", "")[:600])
        return 0

    # ---- 写书稿源：md/2026张宇1000题/第N章-xxx/x.y 标题.md
    for gi, g in enumerate(groups, 1):
        ch_title = f"第{gi}章 {g['part']}" + (f" · {g['subject']}" if g["subject"] else "")
        ch_dir = MD_DIR / safe_filename(ch_title.replace(" · ", "-"))
        ch_dir.mkdir(parents=True, exist_ok=True)
        for si, item in enumerate(g["items"], 1):
            no = f"{gi}.{si}"
            sid = f"{PREFIX}-{no.replace('.', '-')}"
            short = short_title(item["title"])
            f = ch_dir / safe_filename(f"{no} {short}.md")
            f.write_text(all_md[sid], encoding="utf-8")

    # ---- 阅读页分节 md（复用 sync-book-sections.py 同一套 booklib 规则）
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
    import booklib  # noqa: E402

    out_md = PUB / "md"
    out_md.mkdir(parents=True, exist_ok=True)
    written = []
    for sid, _no, _title, _path, lines in booklib.iter_sections(MD_DIR, PREFIX):
        (out_md / f"{sid}.md").write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")
        written.append(sid)
    print(f"[sync] {len(written)} 节 → {out_md}")

    # ---- toc.json
    toc = dict(book=BASE, title=BOOK_TITLE, fmt="markdown", chapters=toc_chapters)
    (PUB / "toc.json").write_text(json.dumps(toc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    # ---- src/data/booktext/zy-1000t.js
    chars = sum(s["chars"] for c in toc_chapters for s in c["sections"])
    bt = dict(book=BASE, title=BOOK_TITLE, chars=chars, fmt="markdown", chapters=tree_chapters)
    JS_OUT.parent.mkdir(parents=True, exist_ok=True)
    JS_OUT.write_text(
        "// 由 scripts/import-zy1000t.py 生成，勿手工编辑。\n"
        + "export default " + json.dumps(bt, ensure_ascii=False, indent=1) + "\n",
        encoding="utf-8",
    )
    print(f"[out] toc.json / {JS_OUT.name} 已写出，chars={chars}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())