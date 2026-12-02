"""把一本「一章一个大 md」的书稿拆成「一章一目录、一节一 md」（docs/24 的新结构）。

与 migrate-md-sections.py 同口径，但只处理 --src 指定的一本书，便于新增读本时复用：

    python scripts/split-book-sections.py --src "md/2025计算机组成原理" --dry-run
    python scripts/split-book-sections.py --src "md/2025计算机组成原理" --apply

dry-run 逐章把 `_章首.md` + 各节文件（标题降一级）拼回原文，与原章文件逐字节比对；
任一章不通过，--apply 拒绝写盘。默认 --apply 后删除旧章文件、整书汇总改名 `_全书.md`。
"""
import argparse
import pathlib
import re
import sys

SEC_RE = re.compile(r"^##\s+(\d+\.\d+)\s+(.*)$")
_ILLEGAL = {
    "/": "／", "\\": "-", ":": "-", "*": "-",
    "?": "-", '"': "-", "<": "-", ">": "-", "|": "-",
}


def strip_html(s: str) -> str:
    return re.sub(r"<[^>]+>", "", s)


def safe_name(title: str) -> str:
    s = "".join(_ILLEGAL.get(ch, ch) for ch in title).strip().rstrip(". ")
    return s


def promote(line: str) -> str:
    m = re.match(r"^(#{2,6})\s+(.*)$", line)
    if not m:
        return line
    return "#" * (len(m.group(1)) - 1) + " " + m.group(2)


def demote(line: str) -> str:
    m = re.match(r"^(#{1,5})\s+(.*)$", line)
    if not m:
        return line
    return "#" * (len(m.group(1)) + 1) + " " + m.group(2)


def parse_chapter(text: str):
    lines = text.splitlines()
    heads = [(i, m.group(1), m.group(2)) for i, l in enumerate(lines) if (m := SEC_RE.match(l))]
    preamble = lines[: heads[0][0]] if heads else list(lines)
    sections = []
    for k, (i, no, title) in enumerate(heads):
        body = lines[i: heads[k + 1][0] if k + 1 < len(heads) else len(lines)]
        sections.append({"no": no, "title": title, "body": [promote(x) if x.startswith("##") else x for x in body]})
    return preamble, sections


def reconstruct(preamble, sections):
    recon = list(preamble)
    for s in sections:
        recon.extend(demote(x) if re.match(r"^#{1,5}\s", x) else x for x in s["body"])
    return recon


def chapter_plan(src_dir: pathlib.Path):
    plans = []
    for f in sorted(src_dir.glob("*.md")):
        if f.name.startswith("_") or not re.match(r"第\d+章", f.name):
            continue
        text = f.read_text(encoding="utf-8")
        preamble, sections = parse_chapter(text)
        plans.append({
            "file": f, "dir_name": f.stem, "preamble": preamble,
            "sections": sections, "rebuild_ok": reconstruct(preamble, sections) == text.splitlines(),
        })
    return plans


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    ap.add_argument("--apply", action="store_true", help="写盘（默认 dry-run）")
    args = ap.parse_args()
    src = pathlib.Path(args.src)
    plans = chapter_plan(src)
    if not plans:
        print("[split] 没有找到章文件", file=sys.stderr)
        return 1
    print(f"[split] {src}: 章数 {len(plans)}  节数 {sum(len(p['sections']) for p in plans)}")
    all_ok = True
    for p in plans:
        print(f"  [{p['dir_name']}] {len(p['sections'])} 节  重建校验 {'PASS' if p['rebuild_ok'] else 'FAIL'}")
        all_ok &= p["rebuild_ok"]
    if not all_ok:
        print("[split] 存在重建校验未通过的章", file=sys.stderr)
        return 1
    if not args.apply:
        print("[split] dry-run 未写盘，加 --apply 执行")
        return 0
    for p in plans:
        ch_dir = src / p["dir_name"]
        ch_dir.mkdir(parents=True, exist_ok=True)
        (ch_dir / "_章首.md").write_text("\n".join(p["preamble"]).rstrip() + "\n", encoding="utf-8")
        for s in p["sections"]:
            fname = f"{s['no']} {safe_name(strip_html(s['title']))}.md"
            (ch_dir / fname).write_text("\n".join(s["body"]).rstrip() + "\n", encoding="utf-8")
        p["file"].unlink()
    for f in sorted(src.glob("*.md")):
        if f.name.startswith("_") or re.match(r"第\d+章", f.name):
            continue
        target = src / "_全书.md"
        if target.exists():
            target.unlink()
        f.rename(target)
        print(f"[split] {f.name} -> _全书.md")
    print("[split] 完成")
    return 0


if __name__ == "__main__":
    sys.exit(main())
