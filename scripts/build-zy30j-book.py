#!/usr/bin/env python
"""把 2027 张宇《考研数学基础30讲》三册合为一本书（book-zy-30j）。

源稿：md/张宇考研数学基础30讲/ 下的 31 篇讲稿
  - 高等数学分册 第 1–18 讲（目录根部）
  - 线性代数分册 第 0–6 讲（线性代数分册/）
  - 概率论与数理统计分册 第 1–6 讲（概率论与数理统计分册/）

产物：
  public/booktext/zy-30j/md/<节id>.md   阅读页按节懒加载
  public/booktext/zy-30j/toc.json       三章合一目录（subs 带 level：节内标题相对层级 1..N）
  src/data/booktext/zy-30j.js           书目章节数据

subs 收录节内全部二级及以下标题（含带 LaTeX 公式的标题），层级按该节实际出现的
标题级别归一（最小级别 → 1），供阅读页「本节目录」渲染多级树。
"""
import glob
import json
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "md", "张宇考研数学基础30讲")
OUT_PUB = os.path.join(ROOT, "public", "booktext", "zy-30j")
OUT_JS = os.path.join(ROOT, "src", "data", "booktext", "zy-30j.js")
BOOK_ID = "zy-30j"
BOOK_TITLE = "2027 张宇考研数学基础30讲"

# 每一册：章 id / 目录文件名（与旧分册 toc 一致）/ 源目录 / 节 id 规则 / 原书页码表
VOLUMES = [
    {
        "chapter_id": "zy30-ch1",
        "chapter_title": "高等数学分册",
        "folder": "",
        "prefix": "zy30-1-",
        "notes": "高数",
        "ranges": {
            1: (1, 75), 2: (76, 98), 3: (99, 118), 4: (119, 138), 5: (139, 163),
            6: (164, 185), 7: (186, 194), 8: (195, 229), 9: (230, 262), 10: (263, 281),
            11: (282, 293), 12: (294, 303), 13: (304, 337), 14: (338, 376),
            15: (377, 408), 16: (409, 463), 17: (464, 487), 18: (488, 545),
        },
    },
    {
        "chapter_id": "zy30-ch2",
        "chapter_title": "线性代数分册",
        "folder": "线性代数分册",
        "prefix": "zy30xd-",
        "notes": "线代",
        "ranges": {
            0: (1, 10), 1: (11, 44), 2: (45, 81), 3: (82, 113),
            4: (114, 138), 5: (139, 177), 6: (178, 206),
        },
    },
    {
        "chapter_id": "zy30-ch3",
        "chapter_title": "概率论与数理统计分册",
        "folder": "概率论与数理统计分册",
        "prefix": "zy30gl-",
        "notes": "概率",
        "ranges": {
            1: (1, 32), 2: (33, 61), 3: (62, 102),
            4: (103, 124), 5: (125, 132), 6: (133, 164),
        },
    },
]

HEADING_RE = re.compile(r"^(#{2,6})\s+(.+?)\s*$", re.M)
H1_RE = re.compile(r"^#\s+(.+?)\s*$", re.M)


def find_sources(folder, n):
    """按讲号找源 md：第01讲 / 第1讲 都兼容。"""
    base = os.path.join(SRC, folder) if folder else SRC
    hits = []
    for pat in (f"第{n:02d}讲*.md", f"第{n}讲*.md"):
        hits = sorted(glob.glob(os.path.join(base, pat)))
        if hits:
            break
    if len(hits) != 1:
        raise SystemExit(f"找不到唯一源稿：{base}/第{n:02d}讲*.md（命中 {len(hits)} 个）")
    return hits[0]


def build_subs(sid, text):
    """提取节内 h2–h6 标题，按本节实际出现的级别归一为 level 1..N。"""
    heads = [(len(m.group(1)), m.group(2).strip()) for m in HEADING_RE.finditer(text)]
    if not heads:
        return []
    levels = sorted({lv for lv, _ in heads})
    rank = {lv: i + 1 for i, lv in enumerate(levels)}
    subs = []
    for i, (lv, title) in enumerate(heads, 1):
        subs.append({"id": f"{sid}-s{i:02d}", "title": title, "level": rank[lv]})
    return subs


def main():
    md_out = os.path.join(OUT_PUB, "md")
    os.makedirs(md_out, exist_ok=True)
    # 清掉旧版 md（本脚本统一重写该目录）
    for old in glob.glob(os.path.join(md_out, "*.md")):
        os.remove(old)

    chapters = []
    js_chapters = []
    total_chars = 0
    page_offset = 0
    written = 0

    for vol in VOLUMES:
        sections = []
        js_children = []
        vol_pages = max(end for _, end in vol["ranges"].values())
        for n in sorted(vol["ranges"]):
            src = find_sources(vol["folder"], n)
            text = open(src, encoding="utf-8").read()
            m1 = H1_RE.search(text)
            title = m1.group(1).strip() if m1 else f"第{n}讲"
            no = f"第{n}讲"
            if not title.startswith(no):
                title = f"{no} {title}"
            sid = f"{vol['prefix']}{n}"
            start, end = vol["ranges"][n]
            subs = build_subs(sid, text)
            sections.append({
                "id": sid,
                "no": no,
                "title": title,
                "page": page_offset + start,
                "endPage": page_offset + end,
                "chars": len(text),
                "subs": subs,
            })
            js_children.append({"id": sid, "title": title, "page": page_offset + start})
            with open(os.path.join(md_out, f"{sid}.md"), "w", encoding="utf-8", newline="") as f:
                f.write(text)
            total_chars += len(text)
            written += 1

        chapters.append({
            "id": vol["chapter_id"],
            "no": vol["chapter_title"],
            "title": vol["chapter_title"],
            "page": page_offset + 1,
            "sections": sections,
        })
        js_chapters.append({
            "id": vol["chapter_id"],
            "title": vol["chapter_title"],
            "page": page_offset + 1,
            "children": js_children,
        })
        page_offset += vol_pages

    toc = {"book": BOOK_ID, "title": BOOK_TITLE, "fmt": "markdown", "chapters": chapters}
    with open(os.path.join(OUT_PUB, "toc.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(toc, f, ensure_ascii=False, indent=1)
        f.write("\n")

    js_obj = {
        "book": BOOK_ID,
        "title": BOOK_TITLE,
        "chars": total_chars,
        "fmt": "markdown",
        "chapters": js_chapters,
    }
    with open(OUT_JS, "w", encoding="utf-8", newline="\n") as f:
        f.write("// 由 scripts/build-zy30j-book.py 生成，勿手工编辑（三册合一：高数 18 讲 + 线代 7 讲 + 概率 6 讲）。\n")
        f.write("export default " + json.dumps(js_obj, ensure_ascii=False, indent=1) + "\n")

    # 清理合并前的旧分册产物
    for legacy_dir in ("zy-30j-xd", "zy-30j-gl"):
        p = os.path.join(ROOT, "public", "booktext", legacy_dir)
        if os.path.isdir(p):
            shutil.rmtree(p)
    for legacy_js in ("zy-30j-xd.js", "zy-30j-gl.js"):
        p = os.path.join(ROOT, "src", "data", "booktext", legacy_js)
        if os.path.exists(p):
            os.remove(p)

    sub_total = sum(len(s["subs"]) for ch in chapters for s in ch["sections"])
    print(f"已合并 {written} 讲 / {len(chapters)} 册，共 {page_offset} 页、{total_chars} 字符、{sub_total} 条小节标题")
    print("  toc.json ->", os.path.relpath(os.path.join(OUT_PUB, "toc.json"), ROOT))
    print("  zy-30j.js ->", os.path.relpath(OUT_JS, ROOT))


if __name__ == "__main__":
    main()