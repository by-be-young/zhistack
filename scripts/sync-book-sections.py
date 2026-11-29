"""把书稿按节拆成阅读页用的分节 md。

新结构：章目录下每节一个 md（首行 `# x.y 标题`）；旧章文件结构兼容回退。
只做拆节，不读 OCR、不跑润色，避免覆盖人工改动。
用法：python scripts/sync-book-sections.py
"""
import argparse
import pathlib

import booklib

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=str(ROOT / "md" / "2025操作系统"))
    ap.add_argument("--out", default=str(ROOT / "public" / "booktext" / "os-wd2025" / "md"))
    ap.add_argument("--prefix", default="osw")
    args = ap.parse_args()
    SRC, OUT, PREFIX = pathlib.Path(args.src), pathlib.Path(args.out), args.prefix
    OUT.mkdir(parents=True, exist_ok=True)
    index = []
    for sid, _no, _title, _path, lines in booklib.iter_sections(SRC, PREFIX):
        (OUT / f"{sid}.md").write_text(
            "\n".join(lines).rstrip() + "\n", encoding="utf-8")
        index.append(sid)
    print(f"[sync] {len(index)} 节")
    return index


if __name__ == "__main__":
    main()
