# -*- coding: utf-8 -*-
"""把 2027 张宇《基础30讲·高等数学分册》逐页转录稿整理成站点书库书稿。

来源：https://github.com/luckywangyi/kaoyan-math-1 （考研数学一复习资料/第01–18讲，
2027 版《张宇考研数学基础30讲·高等数学分册》逐页转录，正文与书内页 1–545 对应）。
输入：_crawl/kaoyan-math-1/考研数学一复习资料/第01讲..第18讲.md
输出：
  md/张宇考研数学基础30讲/第NN讲 *.md      （干净的逐讲 Markdown，留档）
  public/booktext/zy-30j/md/zy30-1-N.md     （阅读页按节懒加载）
  public/booktext/zy-30j/toc.json           （目录）
  src/data/booktext/zy-30j.js               （书目章节数据）
清理规则：去转录者来源/提取说明与「扫描原文核对」批注；去「书内页」分页标题；
正文标题整体上提一级（### → ##），保留原书全部知识讲解、例题与基础习题精练。
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_crawl" / "kaoyan-math-1" / "考研数学一复习资料"
OUT_MD = ROOT / "md" / "张宇考研数学基础30讲"
OUT_PUB = ROOT / "public" / "booktext" / "zy-30j"
OUT_JS = ROOT / "src" / "data" / "booktext" / "zy-30j.js"

BOOK_ID = "zy-30j"
BOOK_TITLE = "2027 张宇考研数学基础30讲·高等数学分册"
CHAPTER_ID = "zy30-ch1"
CHAPTER_TITLE = "高等数学分册"

# 讲号 → (源文件, 讲名)  —— 讲名以源文 H1 为准，这里只做兜底
LECTURES = {
    1: "第01讲_函数极限与连续.md",
    2: "第02讲_数列极限.md",
    3: "第03讲_一元函数微分学的概念.md",
    4: "第04讲_一元函数微分学的计算.md",
    5: "第05讲_一元函数微分学的应用(一)几何应用.md",
    6: "第06讲_一元函数微分学的应用(二)中值定理与微分不等式.md",
    7: "第07讲_一元函数微分学的应用(三)物理应用与经济应用.md",
    8: "第08讲_一元函数积分学的概念与性质.md",
    9: "第09讲_一元函数积分学的计算.md",
    10: "第10讲_一元函数积分学的应用(一)几何应用.md",
    11: "第11讲_一元函数积分学的应用(二)积分等式与积分不等式.md",
    12: "第12讲_一元函数积分学的应用(三)物理应用与经济应用.md",
    13: "第13讲_多元函数微分学.md",
    14: "第14讲_二重积分.md",
    15: "第15讲_微分方程.md",
    16: "第16讲_无穷级数(仅数学一数学三).md",
    17: "第17讲_多元函数积分学的预备知识(仅数学一).md",
    18: "第18讲_多元函数积分学(仅数学一).md",
}


def cn_parens(s: str) -> str:
    return s.replace("(", "（").replace(")", "）")


def clean_lecture(n: int):
    src = SRC / LECTURES[n]
    raw = src.read_text(encoding="utf-8").replace("\r\n", "\n").lstrip("\ufeff")
    # 个别讲开头混入多余的 $$ 行（第14讲），先去掉
    raw = re.sub(r"^\s*\$\$\s*\n(?=# )", "", raw)
    lines = raw.split("\n")

    # 找 H1 并清洗标题
    h1_idx = next(i for i, l in enumerate(lines) if l.startswith("# 第"))
    h1 = lines[h1_idx].strip()
    m = re.match(r"^#\s*第(\d+)讲\s+(.+?)(?:（扫描PDF内容提取）)?\s*$", h1)
    if not m:
        raise ValueError(f"无法识别标题：{h1}")
    if int(m.group(1)) != n:
        raise ValueError(f"讲号不符：{src.name} → {h1}")
    title = f"第{n}讲 {cn_parens(m.group(2).strip())}"

    body = lines[h1_idx + 1:]
    out = []
    pages = []
    removed_notes = 0
    for line in body:
        s = line.rstrip()
        if re.match(r"^>\s*来源：", s) or re.match(r"^>\s*提取方式：", s):
            continue
        pm = re.match(r"^##\s*书内页\s*(\d+)", s)
        if pm:
            pages.append(int(pm.group(1)))
            continue
        if re.match(r"^>\s*\*\*扫描原文核对\*\*", s):
            removed_notes += 1
            continue
        # 正文标题整体上提一级：### → ##、#### → ### …（分页标题已被去掉）
        hm = re.match(r"^(#{3,6})(\s+.*)$", s)
        if hm:
            s = hm.group(1)[1:] + hm.group(2)
        # 表格行内 `$…$` 的绝对值竖线会被 markdown-it 当成分列符，换成等价的 \vert
        if s.startswith("|") and "$" in s:
            s = re.sub(
                r"\$([^$\n]+)\$",
                lambda m: "$" + re.sub(r"(?<!\\)\|", lambda _: r"\vert ", m.group(1)) + "$",
                s,
            )
        out.append(s)

    # 讲首页在 H1 下又印了一遍讲名（第1/3/5/7讲），去掉重复行
    first_nonempty = next((i for i, l in enumerate(out) if l.strip()), None)
    if first_nonempty is not None:
        l = out[first_nonempty].strip().strip("*").strip()
        if l.startswith(f"第{n}讲") and len(l) <= 45:
            del out[first_nonempty]

    text = "\n".join(out)
    # 第13讲一处 \left. 配对的收尾漏了句点（\right=0 → \right.=0），补上后 KaTeX 才能解析
    text = re.sub(r"\\right=", r"\\right.=", text)
    # 去掉批注后遗留的多余空行；段落间最多保留一个空行
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    md = f"# {title}\n\n{text}\n"

    # 小节（阅读页右侧大纲）：取原文二级标题（上提后为 ## 行），跳过含公式的标题避免锚点匹配不到
    subs = []
    for line in md.split("\n"):
        if line.startswith("## "):
            t = line[3:].strip()
            if not t or "$" in t:
                continue
            subs.append(t)
    start_page = min(pages) if pages else None
    end_page = max(pages) if pages else None
    return {
        "n": n, "title": title, "md": md, "subs": subs,
        "page": start_page, "endPage": end_page, "chars": len(md),
        "pages": len(pages), "removed_notes": removed_notes,
    }


def main():
    OUT_MD.mkdir(parents=True, exist_ok=True)
    (OUT_PUB / "md").mkdir(parents=True, exist_ok=True)
    # 清掉旧产物（仅本脚本生成的 zy30-*.md）
    for old in (OUT_PUB / "md").glob("zy30-*.md"):
        old.unlink()

    lectures = []
    for n in sorted(LECTURES):
        d = clean_lecture(n)
        d["id"] = f"zy30-1-{n}"
        d["file"] = f"zy30-1-{n}.md"
        lectures.append(d)

    total_chars = 0
    for d in lectures:
        (OUT_MD / f"第{d['n']:02d}讲 {d['title'].split(' ', 1)[1]}.md").write_text(d["md"], encoding="utf-8")
        (OUT_PUB / "md" / d["file"]).write_text(d["md"], encoding="utf-8")
        total_chars += d["chars"]
        print(f"{d['id']} {d['title']} 页 {d['page']}-{d['endPage']} · {d['chars']} 字 · 小节 {len(d['subs'])} · 去批注 {d['removed_notes']}")

    toc = {
        "book": BOOK_ID,
        "title": BOOK_TITLE,
        "fmt": "markdown",
        "chapters": [{
            "id": CHAPTER_ID,
            "no": "高等数学分册",
            "title": CHAPTER_TITLE,
            "page": 1,
            "sections": [{
                "id": d["id"],
                "no": f"第{d['n']}讲",
                "title": d["title"],
                "page": d["page"],
                "endPage": d["endPage"],
                "chars": d["chars"],
                "subs": [{"id": f"{d['id']}-s{i + 1:02d}", "title": t} for i, t in enumerate(d["subs"])],
            } for d in lectures],
        }],
    }
    (OUT_PUB / "toc.json").write_text(json.dumps(toc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    js = {
        "book": BOOK_ID,
        "title": BOOK_TITLE,
        "chars": total_chars,
        "fmt": "markdown",
        "chapters": [{
            "id": CHAPTER_ID,
            "title": CHAPTER_TITLE,
            "page": 1,
            "children": [
                {"id": d["id"], "title": d["title"], "page": d["page"]}
                for d in lectures
            ],
        }],
    }
    OUT_JS.write_text(
        "// 由 scripts/import-zy30j.py 生成，勿手工编辑。\n"
        "export default " + json.dumps(js, ensure_ascii=False, indent=1) + "\n",
        encoding="utf-8",
    )
    print(f"总字数 {total_chars}，共 {len(lectures)} 讲；已写 toc.json / zy-30j.js")


if __name__ == "__main__":
    main()