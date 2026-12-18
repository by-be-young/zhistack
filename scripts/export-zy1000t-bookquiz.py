#!/usr/bin/env python3
"""把 1000 题的源站解析结果导出为站点书库题稿 data/bookquiz/zy-1000t/。

输出（docs/30「书库习题并入题库」的原始题稿层）：
  data/bookquiz/zy-1000t/index.json        有题的节 id 列表（按书序，71 节）
  data/bookquiz/zy-1000t/<节id>.json       每节题目 [{id,no,type,stem,options,answer,explanation}]

随后运行 `node scripts/build-book-bank.mjs` 生成
  src/data/quizbank/math.json + src/data/quizbank/index.js。

文本口径：给 RichText 直接渲染的纯文本 + $…$ / $$…$$ 公式（不做 markdown 转义）。
源站缺页（印刷页 44～45）的 3 道选择题无答案无解析，原样保留题面并标 drop，
构建书库题库时跳过并计入 stats.dropped（见 scripts/build-book-bank.mjs）。
"""
import importlib.util
import json
import pathlib
import re
import sys

SCRIPTS = pathlib.Path(__file__).resolve().parent
ROOT = SCRIPTS.parent
spec = importlib.util.spec_from_file_location("zy1000t", SCRIPTS / "import-zy1000t.py")
zy = importlib.util.module_from_spec(spec)
spec.loader.exec_module(zy)

OUT = ROOT / "data" / "bookquiz" / "zy-1000t"
KIND_TYPE = {"选择题": "single", "填空题": "subjective", "解答题": "subjective"}


def rich(s: str) -> str:
    """源站字段文本 → 题库 RichText 文本：纯文本 + $…$ / $$…$$（不转义、不换行折叠）。"""
    parts = zy.split_math(zy.normalize_quotes(s.replace("\r\n", "\n")))
    out = []
    for kind, content in parts:
        if kind == "text":
            out.append(zy.decode_text(content, "\n"))
        elif kind == "inline":
            out.append("$" + content + "$")
        else:
            out.append("$$" + content + "$$")
    return "".join(out).strip()


def rich_answer(ans: str) -> str:
    """填空/解答题的原书「答案」行：裸 LaTeX 补 $…$，纯数字/文字原样。"""
    ans = zy.decode_text(ans.strip(), " ")
    if not ans:
        return ""
    if zy.CHOICE_RE.match(ans):
        return ans
    ans = zy.normalize_quotes(ans)
    toks = zy.split_math(ans)
    if all(k == "text" for k, _ in toks):
        raw = "".join(c for _, c in toks).strip()
        if any(c in raw for c in "\\^_="):
            return "$" + raw + "$"
        return raw
    return rich(ans)


SEP_RE = re.compile(r"^\|(?:\s*:?-{3,}:?\s*\|)+$")


def fix_tables(text: str) -> str:
    """RichText 只认带分隔行的 md 表格：给缺分隔行的表补一行 `| --- | … |`。"""
    lines = text.split("\n")
    out, i, n = [], 0, len(lines)
    while i < n:
        if lines[i].lstrip().startswith("|"):
            j = i
            while j < n and lines[j].lstrip().startswith("|"):
                j += 1
            block = [line.strip() for line in lines[i:j]]
            out.append(block[0])
            if len(block) < 2 or not SEP_RE.match(block[1]):
                cols = block[0].strip("|").count("|") + 1
                out.append("|" + " --- |" * cols)
            out.extend(block[1:])
            i = j
        else:
            out.append(lines[i])
            i += 1
    return "\n".join(out)


def main():
    chapters = zy.parse_index()
    groups = zy.build_groups(chapters)
    OUT.mkdir(parents=True, exist_ok=True)

    index, stats = [], dict(single=0, subjective=0, dropped=0, tables=0)
    for gi, g in enumerate(groups, 1):
        for si, item in enumerate(g["items"], 1):
            no = f"{gi}.{si}"
            sid = f"{zy.PREFIX}-{no.replace('.', '-')}"
            note, qs = zy.parse_chapter(zy.SRC / item["href"])
            out_qs = []
            for q in qs:
                typ = KIND_TYPE[q["kind"]]
                qid = f"q{q['no']:02d}"
                stem = fix_tables(rich(q["stem"]))
                entry = {"id": qid, "no": f"{q['no']:02d}", "type": typ, "stem": stem}
                if q["missing"] and not q["analysis"].strip() and not q["ans"].strip():
                    # 原书扫描缺页：题面完整，缺答案与解析 → 标记丢弃，避免悄悄少题
                    entry["options"] = [{"key": k, "text": rich(v)} for k, v in q["opts"]]
                    entry["answer"] = []
                    entry["explanation"] = ""
                    entry["drop"] = True
                    entry["dropReason"] = zy.decode_text(q["missing"], " ")
                    stats["dropped"] += 1
                    out_qs.append(entry)
                    continue
                if typ == "single":
                    entry["options"] = [{"key": k, "text": fix_tables(rich(v))} for k, v in q["opts"]]
                    entry["answer"] = re.findall(r"[A-D]", q["ans"])
                    stats["single"] += 1
                else:
                    entry["options"] = []
                    entry["answer"] = []
                    stats["subjective"] += 1
                explain = re.sub(r"^\s*【解析】\s*", "", q["analysis"] or "")
                explain = fix_tables(rich(explain))
                if typ == "subjective" and q["ans"].strip():
                    explain = f"**答案**：{rich_answer(q['ans'])}\n\n{explain}".strip()
                entry["explanation"] = explain
                stats["tables"] += explain.count("| --- |")
                out_qs.append(entry)
            data = {"id": sid, "no": no, "title": f"{no} {zy.short_title(item['title'])}", "questions": out_qs}
            (OUT / f"{sid}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
            index.append(sid)

    (OUT / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"[bookquiz] {len(index)} 节，单选 {stats['single']} · 主观 {stats['subjective']} · 丢弃 {stats['dropped']} · 表格分隔 {stats['tables']} → {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())