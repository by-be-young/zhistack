#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""2025 计算机网络读本格式校验（对照操作系统读本口径）。

规范：docs/network/2025计算机网络-格式规范.md

用法：
    python check-cn-format.py                 # 全书
    python check-cn-format.py --chapter 4     # 只查第 4 章
    python check-cn-format.py --only 4.1,4.2  # 只查指定节
    python check-cn-format.py --summary       # 只打印每章计数

退出码：有 error -> 1，无 error（只剩 warn）-> 0。
"""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(r"D:\01-项目\考研加油站")
SRC = ROOT / "md" / "2025计算机网络"
IMG = ROOT / "public" / "booktext" / "cn-wd2025" / "img"
FIGS = ROOT / "scripts" / "figures-cn.json"

TITLE_RE = re.compile(r"^#\s+(\d+\.\d+)\s+(.*)$")
SUB_RE = re.compile(r"^##\s+(\d+\.\d+\.(\d+))\s+(.*)$")
FIG_RE = re.compile(r"^!\[(.+?)\]\((.+?)\)(.*)$")
CAP_RE = re.compile(r"^\*(.+)\*$")
# 教材正文图：`图X.Y 标题`
TEXT_FIG_RE = re.compile(r"^图(\d+\.\d+) (\S.*)$")
# 习题配图原书题注：`题04图 …` / `图14题 …` / `图1 …` / `题图 …`
EX_FIG_RE = re.compile(r"^(?:题\d+图|图\d+题|图\d+|题图)\s+\S")
TAB_RE = re.compile(r"^\*\*表\s*(.*?)\*\*$")
QNO_RE = re.compile(r"^(\d{1,2})\.\s")

FOOTER_PAT = [
    (re.compile(r"计算机网络\s*[-–—]\s*\d+"), "页眉残留(计算机网络-xx)"),
    (re.compile(r"2025\s*年计算机网络考研复习指导"), "页眉残留(书名)"),
    (re.compile(r"^第\s*\d+\s*页$"), "页码残留"),
    (re.compile(r"^\s*[-–—]?\s*\d{1,3}\s*[-–—]?\s*$"), "疑似页码残留"),
]
LATEX_PAT = re.compile(r"\$\$|\\\(|\\\[|\\frac|\\times|\\cdot|\\leq|\\geq|\\sqrt|\\sum|\\alpha|\\beta|\\pi|\\left|\\right")
# 站点可见的「缺内容」类说明：原稿缺就留空/留占位，不在正文解释
NOTICE_PAT = re.compile(r"见原书|原书\s*PDF|原书扫描|（略）|\(略\)|此处略|略去|从略|（缺失）|缺失）|（缺失|待补|未收录")
CARD_NEXT_RE = re.compile(r"^>\s*\*\*(?:考纲内容|复习提示|命题追踪|注意)\*\*")


def load_figs():
    if not FIGS.exists():
        return {}
    return json.loads(FIGS.read_text(encoding="utf-8"))


def norm_cap(s: str) -> str:
    """比较图题时去掉 `图` 与编号间可有可无的空格。"""
    return re.sub(r"^图\s+(?=\d)", "图", s.strip())


def issue(cat, sev, line, msg, out):
    out.append((cat, sev, line, msg))


def check_file(path: pathlib.Path, figs: dict, out: list):
    raw = path.read_bytes().decode("utf-8")
    if raw.startswith("\ufeff"):
        issue("残留", "error", 1, "文件含 BOM", out)
    if not raw.endswith("\n"):
        issue("残留", "error", 0, "文件末尾缺换行", out)
    if "\r" in raw:
        issue("残留", "error", 0, "含 CRLF 换行", out)
    lines = raw.replace("\r\n", "\n").split("\n")
    if lines and lines[-1] == "":
        lines = lines[:-1]

    no = path.stem.split(" ")[0]
    stem_title = path.stem.split(" ", 1)[1].strip() if " " in path.stem else ""
    # ---- 标题 ----
    m = TITLE_RE.match(lines[0]) if lines else None
    if not m:
        issue("标题", "error", 1, f"首行不是 `# x.y 标题`：{lines[0][:40] if lines else ''}", out)
    else:
        if m.group(1) != no:
            issue("标题", "error", 1, f"首行节号 {m.group(1)} 与文件名 {no} 不一致", out)
        if m.group(2).strip() != stem_title:
            issue("标题", "error", 1, f"首行标题与文件名标题不一致：`{m.group(2).strip()}` vs `{stem_title}`", out)
        if m.group(2).rstrip().endswith(("。", "，", "、", "：", "；", "．")):
            issue("标题", "error", 1, "节标题末尾带标点", out)

    # ---- 标题层级 ----
    sub_expect = 1
    heads = {}
    in_fence = False
    for i, line in enumerate(lines, 1):
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if i == 1 or in_fence:
            continue
        if line.startswith("# "):
            issue("标题", "error", i, f"节内出现一级 `# ` 标题（应为 `### ` 或更低）：{line[:30]}", out)
        elif line.startswith("## "):
            mm = SUB_RE.match(line)
            if not mm:
                issue("标题", "error", i, f"小节标题不合式（应为 `## x.y.z 标题`）：{line[:40]}", out)
            else:
                pre = line.split(" ", 2)[1]
                if not pre.startswith(no + "."):
                    issue("标题", "error", i, f"小节编号 {pre} 不属于本节 {no}", out)
                z = int(mm.group(2))
                if z != sub_expect:
                    issue("标题", "error", i, f"小节编号应为 {no}.{sub_expect}，实为 {no}.{z}", out)
                sub_expect = z + 1
                t = mm.group(3).strip()
                if t in heads:
                    issue("标题", "error", i, f"标题重复：{t}", out)
                heads[t] = i
                if t.endswith(("。", "，", "、", "：", "；")):
                    issue("标题", "warn", i, f"小节标题末尾带标点：{t[:30]}", out)
        elif line.startswith("### "):
            body = line[4:].strip()
            if re.match(r"^\d+\.\d+\s", body):
                issue("标题", "error", i, f"用节号当三级标题：{body[:40]}", out)
            elif re.search(r"[=×÷<>]\s*\d|^\d+\.\d+\s*[A-Za-zμ/×]", body):
                issue("标题", "error", i, f"标题疑似 OCR 残留（算式/数值块）：{body[:40]}", out)
            elif body == "":
                issue("标题", "error", i, "空标题", out)
        elif line.startswith("#### "):
            if line[5:].strip() == "":
                issue("标题", "error", i, "空标题", out)
            elif not re.match(r"^#### （\d+）", line):
                issue("标题", "warn", i, f"四级标题未用全角编号 `#### （n）`：{line[:40]}", out)
        elif line.startswith("##### "):
            issue("标题", "warn", i, "标题层级过深（#####）", out)

    # ---- 标题前后空行 ----
    in_fence = False
    for i, line in enumerate(lines, 1):
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if line.startswith("#") and i > 1 and lines[i - 2].strip() != "":
            issue("标题", "error", i, f"标题上方缺空行：{line[:30]}", out)
        if line.startswith("#") and i < len(lines) and lines[i].strip() != "":
            issue("标题", "error", i, f"标题下方缺空行：{line[:30]}", out)

    # ---- 图 / 表 / 卡片 / 残留 ----
    in_fence = False
    for i, line in enumerate(lines, 1):
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue

        fm = FIG_RE.match(line)
        if fm:
            alt, src, tail = fm.group(1), fm.group(2), fm.group(3).strip()
            if tail:
                issue("图", "error", i, f"图片行尾有多余内容：{tail[:20]}", out)
            # 图片下一行必须空行，再接斜体图题
            if i < len(lines) and lines[i].strip() != "":
                issue("图", "error", i, "图片行与斜体图题之间缺空行", out)
            tmatch = TEXT_FIG_RE.match(alt)
            if alt.startswith("图 ") or re.match(r"^图\s+\d", alt):
                issue("图", "error", i, f"图号带了空格（应为 `图X.Y`）：{alt[:30]}", out)
            elif tmatch:
                fno, ftitle = tmatch.group(1), tmatch.group(2).strip()
                chap = no.split(".")[0]
                if fno.split(".")[0] != chap:
                    issue("图", "error", i, f"图号章号 {fno} 与本节第 {chap} 章不符", out)
                fn = pathlib.Path(src).name if src else ""
                base = f"fig{fno.replace('.', '-')}"
                if not re.fullmatch(re.escape(base) + r"[a-z]?\.png", fn):
                    issue("图", "error", i, f"图片文件名与图号不一致：图{fno} vs {src}", out)
                if not (IMG / fn).exists():
                    issue("图", "error", i, f"图片文件不存在：{src}", out)
                # 与 figures-cn.json 对（字母后缀的习题重图不比；json 无标题的不比）
                if re.fullmatch(re.escape(base) + r"\.png", fn):
                    key = f"图{fno}"
                    cap = (figs.get(key) or {}).get("caption", "")
                    # json 只有图号没有标题（如 图4.26）时以正文为准，不比对
                    if cap and norm_cap(cap) != f"图{fno}" and norm_cap(cap) != norm_cap(alt):
                        issue("图", "error", i, f"图题与 figures-cn.json 不一致：json=`{cap}`", out)
            elif EX_FIG_RE.match(alt):
                # 习题配图：沿用原书题注
                fn = pathlib.Path(src).name if src else ""
                if not (IMG / fn).exists():
                    issue("图", "error", i, f"图片文件不存在：{src}", out)
            else:
                issue("图", "error", i, f"图题不合式（应为 `图X.Y 标题` 或习题原书题注）：{alt[:36]}", out)

            nxt = i  # 0-based idx of line after image
            while nxt < len(lines) and lines[nxt].strip() == "":
                nxt += 1
            if nxt < len(lines):
                cm = CAP_RE.match(lines[nxt].strip())
                if not cm:
                    issue("图", "error", nxt + 1, "图片后缺少斜体图题行 `*…*`", out)
                elif cm.group(1).strip() != alt:
                    issue("图", "error", nxt + 1, f"斜体图题与 alt 不一致：`{cm.group(1)}`", out)
            else:
                issue("图", "error", i, "图片后缺少斜体图题行", out)

        elif CAP_RE.match(line.strip()) and line.strip().startswith(("*图", "*题", "*表")):
            prev = i - 2  # 上一行的 0-based 下标
            while prev >= 0 and lines[prev].strip() == "":
                prev -= 1
            if prev < 0 or not lines[prev].startswith("!["):
                issue("图", "warn", i, f"待补图占位（上方无图片）：{line.strip()[:40]}", out)

        tm = TAB_RE.match(line)
        if tm:
            body = tm.group(1).strip()
            if re.match(r"^\*\*表\s+\S", line):
                issue("表", "error", i, f"表题 `**表` 与编号之间不要空格：{line[:40]}", out)
            if not body:
                issue("表", "error", i, "表题只有 `**表**` 没有编号/标题", out)
            else:
                # 题注折行：`**表6.1**` 空行 标题 空行 表格
                j = i  # line after caption (0-based i because i is 1-based)
                while j < len(lines) and lines[j].strip() == "":
                    j += 1
                if j >= len(lines) or not lines[j].lstrip().startswith("|"):
                    k = j
                    seen_text = False
                    while k < len(lines) and not lines[k].lstrip().startswith("|"):
                        if lines[k].strip() != "":
                            if lines[k].startswith(("#", ">", "![")):
                                break
                            seen_text = True
                        k += 1
                    if seen_text and k < len(lines) and lines[k].lstrip().startswith("|"):
                        issue("表", "error", i, f"表题折成两段，应并成一行：{line[:30]}", out)
                    else:
                        issue("表", "error", i, f"表题下缺表格：{line[:40]}", out)
                else:
                    rows = []
                    k = j
                    while k < len(lines) and lines[k].strip().startswith("|"):
                        rows.append((k + 1, lines[k]))
                        k += 1
                    if len(rows) < 2:
                        issue("表", "error", i, f"表格少于 2 行：{line[:30]}", out)
                    else:
                        if not re.match(r"^\|(\s*:?-{2,}:?\s*\|)+$", rows[1][1].strip()):
                            issue("表", "error", rows[1][0], "表格缺分隔行 `| --- |`", out)
                        ncol = rows[0][1].count("|")
                        for ln, r in rows:
                            if r.count("|") != ncol:
                                issue("表", "error", ln, f"表格列数不一致（表头 {ncol - 1} 列）", out)

        if "**命题追踪**" in line:
            if not line.startswith(">"):
                issue("块", "error", i, "命题追踪未作为引用块（缺 `> `）", out)
            elif "**命题追踪**\u3000" not in line:
                issue("块", "error", i, "`**命题追踪**` 后应为全角空格 U+3000", out)
            ym = re.search(r"([（(])\s*(20\d\d)\s*([)）])", line)
            if ym and (ym.group(1) != "\uff08" or ym.group(3) != "\uff09"):
                issue("块", "error", i, f"年份括号应为全角：{line[:60]}", out)
            if i < len(lines) and lines[i].strip() == "":
                n = i + 1
                while n < len(lines) and lines[n].strip() == "":
                    n += 1
                if n < len(lines) and lines[n].startswith(">") and not CARD_NEXT_RE.match(lines[n]):
                    issue("块", "error", n + 1, "命题追踪块被空行截断（解析另起引用块）", out)

        if "**注意**" in line:
            if not line.startswith(">"):
                issue("块", "error", i, "注意未作为引用块（缺 `> `）", out)
            elif "**注意**\u3000" not in line and line.strip() != "> **注意**":
                issue("块", "error", i, "`**注意**` 后应为全角空格 U+3000", out)

        if "**考纲内容**" in line and not line.startswith(">"):
            issue("块", "error", i, "考纲内容未作为引用块", out)
        if "**复习提示**" in line and not line.startswith(">"):
            issue("块", "error", i, "复习提示未作为引用块", out)

        for pat, msg in FOOTER_PAT:
            if pat.search(line):
                issue("残留", "error", i, f"{msg}：{line.strip()[:40]}", out)
        if LATEX_PAT.search(line):
            issue("残留", "error", i, f"疑似 LaTeX：{line.strip()[:50]}", out)
        if NOTICE_PAT.search(line):
            issue("残留", "error", i, f"正文含缺内容说明（不要写在站上）：{line.strip()[:40]}", out)
        if "｜" in line and not line.lstrip().startswith(("|", ">")):
            issue("表", "warn", i, f"正文裸行用全角竖线 `｜`（改成引用行或 Markdown 表）：{line.strip()[:40]}", out)
        if line.count("》") != line.count("《"):
            issue("文本", "warn", i, f"书名号不成对：{line.strip()[:40]}", out)
        if "\t" in line:
            issue("残留", "warn", i, "含制表符", out)
        if line.rstrip() != line and not line.endswith("  "):
            issue("残留", "warn", i, "行尾多余空白", out)

    # 连续空行
    run = 0
    for i, line in enumerate(lines, 1):
        if line.strip() == "":
            run += 1
            if run == 2:
                issue("残留", "error", i, "出现连续空行", out)
        else:
            run = 0

    # ---- 习题 ----
    in_fence = False
    quiz_start = None
    ans_start = None
    for i, line in enumerate(lines, 1):
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if re.match(r"^##\s+\d+\.\d+\.\d+\s+本节习题精选", line):
            quiz_start = i
        if re.match(r"^##\s+\d+\.\d+\.\d+\s+答案与解析", line):
            ans_start = i

    if quiz_start:
        end = ans_start if ans_start else len(lines) + 1
        seg = [(i, lines[i - 1]) for i in range(quiz_start + 1, end)]
        blocks = []
        cur_lab = None
        cur_seg = []
        for i, l in seg:
            m_lab = re.match(r"^\*\*[一二三四]、(.+?)\*\*$", l.strip())
            if m_lab:
                if cur_lab is not None:
                    blocks.append((cur_lab, cur_seg))
                cur_lab = l.strip()
                cur_seg = []
            else:
                cur_seg.append((i, l))
        if cur_lab is not None:
            blocks.append((cur_lab, cur_seg))
        for i, l in seg:
            if ("单项选择题" in l or "综合应用题" in l) and not l.strip().startswith("**") and not l.startswith("#"):
                issue("习题", "error", i, f"题型标签未加粗：{l.strip()[:20]}", out)
        if not blocks:
            issue("习题", "error", quiz_start, "习题区缺 `**一、单项选择题**` 题型标签", out)
        for lab, body in blocks:
            is_single = "单项选择题" in lab
            qnos, cur_q, opt_lines = [], None, {}
            for i, l in body:
                qm = QNO_RE.match(l)
                if qm and not l.startswith(("A.", "B.", "C.", "D.", "I.", "II.")):
                    cur_q = int(qm.group(1))
                    qnos.append((cur_q, i))
                    opt_lines[cur_q] = 0
                if re.match(r"^([A-E])\.\s", l) and cur_q is not None:
                    opt_lines[cur_q] = opt_lines.get(cur_q, 0) + 1
                    nxt = lines[i] if i < len(lines) else ""
                    if nxt.strip() != "" and not l.endswith("  "):
                        issue("习题", "error", i, f"选项行尾应为两个空格（下一行未空行）：{l.strip()[:24]}", out)
                if re.match(r"^[IVX]+\.\s", l) and cur_q is not None:
                    nxt = lines[i] if i < len(lines) else ""
                    if nxt.strip() != "" and not l.endswith("  "):
                        issue("习题", "error", i, f"陈述项行尾应为两个空格（下一行未空行）：{l.strip()[:24]}", out)
                if re.search(r"^\s*A\.\s.*\sB\.\s", l) or re.search(r"^\s*[A-E]\.\s.*\s[C-E]\.\s(\S|$)", l):
                    issue("习题", "error", i, f"选项同行并列：{l.strip()[:40]}", out)
            for a, b in zip(qnos, qnos[1:]):
                if b[0] != a[0] + 1:
                    issue("习题", "warn", b[1], f"[{lab[:12]}] 题号不连续：{a[0]:02d} -> {b[0]:02d}", out)
            if is_single:
                for n, _i in qnos:
                    got = opt_lines.get(n, 0)
                    if got != 4:
                        issue("习题", "warn", _i, f"第 {n:02d} 题选项数 {got}（应为 4）", out)
                if qnos and qnos[0][0] != 1:
                    issue("习题", "error", qnos[0][1], f"单选题题号应从 01 起，实为 {qnos[0][0]:02d}", out)

        # 选项行之间不要夹空行（A 后空行、B 后空行的松散写法）
        for i, l in seg:
            if re.match(r"^[A-D]\.\s", l) and i < len(lines) and lines[i].strip() == "":
                n = i + 1
                while n < len(lines) and lines[n].strip() == "":
                    n += 1
                if n < len(lines) and re.match(r"^[A-D]\.\s", lines[n]):
                    issue("习题", "warn", i, f"选项之间夹空行：{l.strip()[:24]}", out)

    if ans_start:
        seg = lines[ans_start:]
        raw_ans = [(k, l) for k, l in enumerate(seg, ans_start + 1)
                   if re.match(r"^\d{1,2}\.\s*[A-E]+$", l.strip()) or re.match(r"^\d{1,2}\.\s*[A-E]+\s+", l.strip())]
        for k, l in raw_ans:
            issue("习题", "error", k, f"答案行未加粗：{l.strip()[:24]}", out)

    # ---- 文本断行 ----
    in_fence = False
    for i, line in enumerate(lines, 1):
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        s = line.strip()
        if not s or s.startswith(("#", ">", "|", "*", "-", "![")):
            continue
        if re.match(r"^[，。、；：）」』】]", s):
            issue("文本", "error", i, f"行首孤立标点：{s[:30]}", out)
        if s.endswith(("，", "、", "；", "：", "（")) and not s.endswith("："):
            nxt = i + 1
            while nxt <= len(lines) and lines[nxt - 1].strip() == "":
                nxt += 1
            if nxt <= len(lines):
                issue("文本", "warn", i, f"行末断句（下段不接）：{s[-18:]}", out)


def main():
    global FIGS, IMG
    ap = argparse.ArgumentParser()
    ap.add_argument("--chapter", default="")
    ap.add_argument("--figs", default=str(FIGS))
    ap.add_argument("--img", default=str(IMG))
    ap.add_argument("--src", default=str(SRC), help="书稿目录，默认 2025计算机网络")
    ap.add_argument("--only", default="", help="逗号分隔的节号，如 3.1,3.2")
    ap.add_argument("--summary", action="store_true")
    ap.add_argument("--max", type=int, default=200)
    a = ap.parse_args()

    FIGS = pathlib.Path(a.figs)
    IMG = pathlib.Path(a.img)
    figs = load_figs()
    chapters = sorted([d for d in pathlib.Path(a.src).iterdir() if d.is_dir() and not d.name.startswith("_")],
                      key=lambda p: int(re.search(r"第(\d+)章", p.name).group(1)))
    if a.chapter:
        chapters = [c for c in chapters if re.search(r"第(\d+)章", c.name).group(1) == a.chapter]

    total = 0
    err = 0
    per_ch = {}
    shown = 0
    only = [x.strip() for x in a.only.split(",") if x.strip()]
    for ch in chapters:
        ctot = 0
        cerr = 0
        cwarn = 0
        for f in sorted(ch.glob("*.md")):
            if f.name.startswith("_"):
                continue
            if only and f.stem.split(" ")[0] not in only:
                continue
            out = []
            check_file(f, figs, out)
            ctot += len(out)
            total += len(out)
            cerr += sum(1 for o in out if o[1] == "error")
            cwarn += sum(1 for o in out if o[1] == "warn")
            err += sum(1 for o in out if o[1] == "error")
            if a.summary:
                continue
            for cat, sev, ln, msg in out:
                if shown >= a.max:
                    continue
                rel = f"{ch.name}/{f.name}"
                print(f"{rel}:{ln}: [{cat}/{sev}] {msg}")
                shown += 1
        per_ch[ch.name] = (ctot, cerr, cwarn)
        if not a.summary:
            if ctot:
                print(f"  -- {ch.name}: {ctot} issues (error={cerr}, warn={cwarn})")
            else:
                print(f"  -- {ch.name}: OK")
    print("\n=== 汇总（issues / error / warn）===")
    for k, v in per_ch.items():
        print(f"{k}: {v[0]} / {v[1]} / {v[2]}")
    print(f"总计 issues={total} (error={err}, warn={total - err})")
    return 0 if err == 0 else 1


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(errors="replace")
    except Exception:
        pass
    sys.exit(main())