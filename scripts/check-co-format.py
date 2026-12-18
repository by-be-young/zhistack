#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""计算机组成原理读本格式校验（对照操作系统读本口径）。

用法：
    python check-co-format.py                 # 全书
    python check-co-format.py --chapter 5     # 只查第 5 章
    python check-co-format.py --summary       # 只打印每章计数

退出码：有 issue -> 1，无 -> 0。
"""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(r"D:\01-项目\考研加油站")
SRC = ROOT / "md" / "2025计算机组成原理"
IMG = ROOT / "public" / "booktext" / "co-wd2025" / "img"
FIGS = ROOT / "scripts" / "figures-co.json"

TITLE_RE = re.compile(r"^#\s+(\d+\.\d+)\s+(.*)$")
SUB_RE = re.compile(r"^##\s+(\d+\.\d+\.(\d+))\s+(.*)$")
SUB_ANY = re.compile(r"^##\s+(.*)$")
H3_RE = re.compile(r"^###\s+(.*)$")
H3_NUM_RE = re.compile(r"^###\s+(\d+)\.\s+(.*)$")
H4_RE = re.compile(r"^####\s+(.*)$")
FIG_RE = re.compile(r"^!\[(.+?)\]\((.+?)\)(.*)$")
CAP_RE = re.compile(r"^\*(.+)\*$")
TAB_RE = re.compile(r"^\*\*表\s*(\d+\.\d+)\s*(.*)\*\*$")
QNO_RE = re.compile(r"^(\d{1,2})\.\s")

FOOTER_PAT = [
    (re.compile(r"中央处理器\s*[-–—]\s*\d+"), "页眉残留(中央处理器-xx)"),
    (re.compile(r"2025\s*年计算机组成原理考研复习指导"), "页眉残留(书名)"),
    (re.compile(r"王道论坛|www\.cskaoyan\.com"), "水印残留"),
    (re.compile(r"^第\s*\d+\s*页$"), "页码残留"),
    (re.compile(r"^\s*[-–—]?\s*\d{1,3}\s*[-–—]?\s*$"), "疑似页码残留"),
    (re.compile(r"^\|\s*[-–—]{1,}\s*\|\s*[-–—]{1,}\s*\|(?:\s*[-\u2013\u2014]\s*\|)*\s*$"), ""),
]
LATEX_PAT = re.compile(r"\$\$|\\\(|\\\[|\\frac|\\times|\\cdot|\\leq|\\geq|\\sqrt|\\sum|\\alpha|\\beta|\\pi|\\left|\\right")
FULLWIDTH_PIPE = re.compile(r"｜")
# 站点可见的「缺内容」类说明：原稿缺就留空/留占位，不在正文解释
NOTICE_PAT = re.compile(r"见原书|原书\s*PDF|原书扫描|（略）|\(略\)|此处略|从略|（图略）|待补|未收录|OCR\s*缺失|OCR\s*缺|识别不清|无法识别")


def load_figs():
    if not FIGS.exists():
        return {}
    return json.loads(FIGS.read_text(encoding="utf-8"))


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
    # ---- 标题 ----
    m = TITLE_RE.match(lines[0]) if lines else None
    if not m:
        issue("标题", "error", 1, f"首行不是 `# x.y 标题`：{lines[0][:40] if lines else ''}", out)
    else:
        if m.group(1) != no:
            issue("标题", "error", 1, f"首行节号 {m.group(1)} 与文件名 {no} 不一致", out)
        if m.group(2).rstrip().endswith(("。", "，", "、", "：", "；", "．")):
            issue("标题", "error", 1, "节标题末尾带标点", out)

    # heading structure
    sub_expect = 1
    heads = {}
    in_fence = False
    for i, line in enumerate(lines, 1):
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if i == 1:
            continue
        if in_fence:
            continue
        if line.startswith("# "):
            issue("标题", "error", i, f"节内出现二级 `# ` 标题：{line[:30]}", out)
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
            elif H3_NUM_RE.match(line):
                pass
            elif body == "":
                issue("标题", "error", i, "空标题", out)
        elif line.startswith("#### "):
            if line[5:].strip() == "":
                issue("标题", "error", i, "空标题", out)
        elif line.startswith("##### "):
            issue("标题", "warn", i, "标题层级过深（#####）", out)

    # ---- 图 / 表 / 块 / 残留 ----
    in_fence = False
    fence_lang = ""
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
            am = re.match(r"^图[ ]?(\d+\.\d+)\s+(\S.*)$", alt)
            if not am:
                issue("图", "error", i, f"图题不合式（`图X.Y 标题`）：{alt[:30]}", out)
            else:
                fno, ftitle = am.group(1), am.group(2).strip()
                if alt.startswith("图 ") or re.match(r"^图 \d", alt):
                    issue("图", "error", i, f"图号带了空格：{alt[:30]}", out)
                if not ftitle:
                    issue("图", "error", i, f"图题缺标题：{alt[:30]}", out)
                chap = no.split(".")[0]
                if fno.split(".")[0] != chap:
                    issue("图", "error", i, f"图号章号 {fno} 与本节第 {chap} 章不符", out)
                fn = pathlib.Path(src).name if src else ""
                fm2 = re.match(r"^fig(\d+)-(\d+)\.png$", fn)
                if not fm2 or f"fig{fno.replace('.', '-')}.png" != fn:
                    issue("图", "error", i, f"图片文件名与图号不一致：图{fno} vs {src}", out)
                if not (IMG / fn).exists():
                    issue("图", "error", i, f"图片文件不存在：{src}", out)
                key = f"图{fno}"
                if key not in figs:
                    issue("图", "error", i, f"图号 {key} 不在 figures-co.json", out)
                else:
                    cap = figs[key].get("caption", "")
                    if cap != alt:
                        issue("图", "error", i, f"图题与 figures-co.json 不一致：json=`{cap}`", out)
                # caption line
                nxt = i  # 0-based next
                while nxt < len(lines) and lines[nxt].strip() == "":
                    nxt += 1
                if nxt < len(lines):
                    cm = CAP_RE.match(lines[nxt].strip())
                    if not cm:
                        issue("图", "error", i, "图片后缺少斜体图题行 `*图X.Y 标题*`", out)
                    elif cm.group(1).strip() != alt:
                        issue("图", "error", nxt + 1, f"斜体图题与 alt 不一致：`{cm.group(1)}`", out)
                else:
                    issue("图", "error", i, "图片后缺少斜体图题行", out)
        elif CAP_RE.match(line.strip()) and line.strip().startswith("*图"):
            prev = i - 2  # 上一行的 0-based 下标
            while prev >= 0 and lines[prev].strip() == "":
                prev -= 1
            if prev >= 0 and not lines[prev].startswith("!["):
                issue("图", "error", i, f"孤立图题（上方无图片）：{line.strip()[:30]}", out)

        if re.match(r"^\*\*表\s+\d", line):
            issue("表", "error", i, f"表题 `**表` 与编号之间不要空格：{line[:36]}", out)
        tm = TAB_RE.match(line)
        if tm:
            tno = tm.group(1)
            j = i
            while j < len(lines) and lines[j].strip() == "":
                j += 1
            if j >= len(lines) or not lines[j].lstrip().startswith("|"):
                issue("表", "error", i, f"表 {tno} 题注下缺表格", out)
            else:
                # column consistency
                rows = []
                k = j
                while k < len(lines) and lines[k].strip().startswith("|"):
                    rows.append((k + 1, lines[k]))
                    k += 1
                if len(rows) < 2:
                    issue("表", "error", i, f"表 {tno} 少于 2 行", out)
                else:
                    if not re.match(r"^\|(\s*:?-{2,}:?\s*\|)+$", rows[1][1].strip()):
                        issue("表", "error", rows[1][0], f"表 {tno} 缺分隔行 `| --- |`", out)
                    ncol = rows[0][1].count("|")
                    for ln, r in rows:
                        if r.count("|") != ncol:
                            issue("表", "error", ln, f"表 {tno} 列数不一致（表头 {ncol - 1} 列）", out)

        if "**命题追踪**" in line:
            if not line.startswith(">"):
                issue("块", "error", i, "命题追踪未作为引用块（缺 `> `）", out)
            elif "**命题追踪**\u3000" not in line:
                issue("块", "error", i, "`**命题追踪**` 后应为全角空格 U+3000", out)
            ym = re.search(r"([（(])\s*(20\d\d)\s*([)）])", line)
            if ym and (ym.group(1) != "\uff08" or ym.group(3) != "\uff09"):
                issue("块", "error", i, f"年份括号应为全角：{line[:60]}", out)
            # 块被裸段落切断
            if i < len(lines) and lines[i].strip() == "":
                n = i + 1
                while n < len(lines) and lines[n].strip() == "":
                    n += 1
                if n < len(lines) and lines[n].startswith(">"):
                    issue("块", "error", n + 1, "命题追踪块被空行截断（解析另起引用块）", out)

        if "**注意**" in line:
            if not line.startswith(">"):
                issue("块", "error", i, "注意未作为引用块（缺 `> `）", out)
            elif "**注意**\u3000" not in line:
                issue("块", "error", i, "`**注意**` 后应为全角空格 U+3000", out)

        if "**考纲内容**" in line and not line.startswith(">"):
            issue("块", "error", i, "考纲内容未作为引用块", out)
        if "**复习提示**" in line and not line.startswith(">"):
            issue("块", "error", i, "复习提示未作为引用块", out)

        for pat, msg in FOOTER_PAT:
            if msg and pat.search(line):
                issue("残留", "error", i, f"{msg}：{line.strip()[:40]}", out)
        if LATEX_PAT.search(line):
            issue("残留", "error", i, f"疑似 LaTeX：{line.strip()[:50]}", out)
        if NOTICE_PAT.search(line):
            issue("残留", "error", i, f"正文含缺内容说明（不要写在站上）：{line.strip()[:40]}", out)
        if FULLWIDTH_PIPE.search(line):
            issue("表", "error", i, f"全角竖线 `｜`：{line.strip()[:40]}", out)
        if line.count("》") > line.count("《") or line.count("《") > line.count("》"):
            issue("文本", "warn", i, f"书名号不成对：{line.strip()[:40]}", out)
        if "\t" in line:
            issue("残留", "warn", i, "含制表符", out)
        if line.rstrip() != line and not line.endswith("  "):
            issue("残留", "warn", i, "行尾多余空白", out)

    # consecutive blank lines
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
        # 按题型标签切块（一、单项选择题 / 二、综合应用题）
        blocks = []
        cur_lab = None
        cur_seg = []
        for i, l in seg:
            m_lab = re.match(r"^\*\*[一二三四]、(.+?)\*\*$", l.strip()) or re.match(r"^([一二三四]、.+)$", l.strip())
            if m_lab:
                if cur_lab is not None:
                    blocks.append((cur_lab, cur_seg))
                cur_lab = l.strip()
                cur_seg = []
            else:
                cur_seg.append((i, l))
        if cur_lab is not None:
            blocks.append((cur_lab, cur_seg))
        bare = [(i, l) for i, l in seg
                if ("单项选择题" in l or "综合应用题" in l) and not l.strip().startswith("**")]
        for i, l in bare:
            issue("习题", "error", i, f"题型标签未加粗：{l.strip()[:20]}", out)
        if not blocks:
            issue("习题", "error", quiz_start, "习题区缺 `**一、单项选择题**` 题型标签", out)
        else:
            for lab, _ in blocks:
                if "单项选择题" in lab and not lab.startswith("**"):
                    issue("习题", "error", quiz_start, f"题型标签未加粗：{lab[:20]}", out)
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
                        if l.rstrip() != l and not l.endswith("  "):
                            issue("习题", "error", i, f"选项行尾应为两个空格：{l.strip()[:24]}", out)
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
            nxt = i
            while nxt < len(lines) and lines[nxt].strip() == "":
                nxt += 1
            if nxt < len(lines):
                issue("文本", "warn", i, f"行末断句（下段不接）：{s[-18:]}", out)


def main():
    global FIGS, IMG
    ap = argparse.ArgumentParser()
    ap.add_argument("--chapter", default="")
    ap.add_argument("--figs", default=str(FIGS))
    ap.add_argument("--img", default=str(IMG))
    ap.add_argument("--src", default=str(SRC), help="书稿目录，默认计算机组成原理")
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
        for f in sorted(ch.glob("*.md")):
            if f.name.startswith("_"):
                continue
            if only and f.stem.split(" ")[0] not in only:
                continue
            out = []
            check_file(f, figs, out)
            ctot += len(out)
            total += len(out)
            err += sum(1 for o in out if o[1] == "error")
            if a.summary:
                continue
            for cat, sev, ln, msg in out:
                if shown >= a.max:
                    continue
                rel = f"{ch.name}/{f.name}"
                print(f"{rel}:{ln}: [{cat}/{sev}] {msg}")
                shown += 1
        per_ch[ch.name] = ctot
        if not a.summary:
            if ctot:
                print(f"  -- {ch.name}: {ctot} issues")
            else:
                print(f"  -- {ch.name}: OK")
    print("\n=== 汇总 ===")
    for k, v in per_ch.items():
        print(f"{k}: {v}")
    print(f"总计 issues={total} (error={err}, warn={total - err})")
    return 0 if err == 0 else 1


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(errors="replace")
    except Exception:
        pass
    sys.exit(main())
