"""把章节 Markdown 里的「本节习题精选 / 答案与解析」抽成结构化 JSON，供阅读页作答。

用法：python scripts/build-book-quiz.py（读取 md/2025操作系统/*.md，输出 public/booktext/os-wd2025/quiz/）
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
MD_DIR = ROOT / "md" / "2025操作系统"
OUT = ROOT / "public" / "booktext" / "os-wd2025" / "quiz"
PREFIX = "osw"

SEC_RE = re.compile(r"^##\s*(\d+\.\d+)\s+(.*)$")
H_RE = re.compile(r"^###\s*(\d+\.\d+\.\d+)?\s*(.*)$")
STEM_RE = re.compile(r"^(\d{2})\s*[\.．、，,]\s*(.*)$")
OPT_RE = re.compile(r"^([A-D])\s*[\.．、，,]\s*(.*)$")
ANS_RE = re.compile(r"^\*{0,2}(\d{2})\.\s*([A-D]+)\s*\*{0,2}$")
SOL_RE = re.compile(r"^\*{0,2}(\d{2})\.\s*【解答】\s*\*{0,2}$")
KIND_RE = re.compile(r"^\*\*([一二三四]、.*)\*\*$")


def split_options(line):
    parts = re.split(r"(?=[A-D]\s*[\.．、，,]\s)", line)
    return [p.strip() for p in parts if p.strip()]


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
            cur = {"no": m.group(1), "type": kind, "stem": m.group(2).strip(), "options": []}
            qs.append(cur)
            continue
        if cur is None:
            continue
        for part in split_options(l):
            m = OPT_RE.match(part)
            if m and cur["type"] != "subjective":
                cur["options"].append({"key": m.group(1), "text": m.group(2).strip()})
            elif not m:
                cur["stem"] += " " + l
            elif m and cur["type"] == "subjective":
                cur["stem"] += part
    return qs


def parse_answers(lines):
    ans, cur, buf, kind = {}, None, [], "single"
    for raw in lines:
        l = raw.strip()
        m = KIND_RE.match(l)
        if m:
            kind = "subjective" if "综合" in l else "single"
            cur = None
            continue
        m = ANS_RE.match(l) or SOL_RE.match(l)
        if m:
            if cur:
                ans[cur]["text"] = "\n\n".join(buf).strip()
            cur = (kind, m.group(1))
            buf = []
            ans[cur] = {"letters": (m.group(2) if ANS_RE.match(l) else ""), "text": ""}
            continue
        if cur is not None and l:
            buf.append(l)
    if cur:
        ans[cur]["text"] = "\n\n".join(buf).strip()
    return ans


def parse_section(sid, lines):
    """返回本节 quiz（只有含「习题精选」的节才有）。"""
    q_start = a_start = None
    q_end = None
    for i, l in enumerate(lines):
        if l.startswith("###") and "习题精选" in l and q_start is None:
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
    for q in qs:
        key = ("subjective" if q["type"] == "subjective" else "single", q["no"])
        a = ans.get(key, {"letters": "", "text": ""})
        found = [c for c in "ABCD" if c in a["letters"]]
        q["explanation"] = a["text"]
        if q["type"] == "subjective":
            q["answer"] = []
        else:
            q["answer"] = found
            if not found:
                q["answerable"] = False
    qs = [q for q in qs if q["stem"] or q["options"]]
    return {"id": sid, "questions": qs}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    index = []
    for f in sorted(MD_DIR.glob("第*章*.md")):
        lines = f.read_text(encoding="utf-8").splitlines()
        heads = []
        for i, l in enumerate(lines):
            m = SEC_RE.match(l)
            if m:
                heads.append((i, m.group(1), m.group(2)))
        for k, (i, no, title) in enumerate(heads):
            body = lines[i + 1: heads[k + 1][0] if k + 1 < len(heads) else len(lines)]
            sid = f"{PREFIX}-{no.replace('.', '-')}"
            quiz = parse_section(sid, body)
            if not quiz or not quiz["questions"]:
                continue
            (OUT / f"{sid}.json").write_text(json.dumps(quiz, ensure_ascii=False, indent=1), encoding="utf-8")
            index.append(sid)
            print(f"[quiz] {sid}: {len(quiz['questions'])} 题")
    (OUT / "index.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
