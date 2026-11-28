"""把 md/2025操作系统/第X章*.md（人工校订后的章文件）按 ## x.y 拆成阅读页用的分节 md。

只做拆章与标题降级，不读 OCR、不跑润色，避免覆盖人工改动。
用法：python scripts/sync-book-sections.py
"""
import argparse
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SEC_RE = re.compile(r"^##\s+(\d+\.\d+)\s+(.*)$")


def promote(line):
    """章文件比阅读页多一级标题：## 节 -> #，### 小节 -> ##。"""
    m = re.match(r"^(#{2,6})\s+(.*)$", line)
    if not m:
        return line
    return "#" * (len(m.group(1)) - 1) + " " + m.group(2)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=str(ROOT / "md" / "2025操作系统"))
    ap.add_argument("--out", default=str(ROOT / "public" / "booktext" / "os-wd2025" / "md"))
    ap.add_argument("--prefix", default="osw")
    args = ap.parse_args()
    SRC, OUT, PREFIX = pathlib.Path(args.src), pathlib.Path(args.out), args.prefix
    OUT.mkdir(parents=True, exist_ok=True)
    index = []
    for f in sorted(SRC.glob("第*章*.md")):
        lines = f.read_text(encoding="utf-8").splitlines()
        heads = [(i, m.group(1)) for i, l in enumerate(lines) if (m := SEC_RE.match(l))]
        for k, (i, no) in enumerate(heads):
            body = lines[i: heads[k + 1][0] if k + 1 < len(heads) else len(lines)]
            sid = f"{PREFIX}-{no.replace('.', '-')}"
            out = [promote(x) if x.startswith("##") else x for x in body]
            (OUT / f"{sid}.md").write_text("\n".join(out).rstrip() + "\n", encoding="utf-8")
            index.append(sid)
    print(f"[sync] {len(index)} 节")
    return index


if __name__ == "__main__":
    main()
