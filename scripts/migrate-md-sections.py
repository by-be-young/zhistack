"""把「一章一个大 md」拆成「一章一目录、一节一 md」。

用法::

    python scripts/migrate-md-sections.py            # 默认 dry-run，只做重建校验与统计
    python scripts/migrate-md-sections.py --apply    # 全部校验通过后写盘

dry-run 对每章做重建校验：把 `_章首.md` + 各节文件（标题降一级）拼回原文，
与原章文件逐行逐字节比对；任一章不通过，`--apply` 拒绝写盘。

`--apply` 行为：
  * 章目录 = 原章文件去 `.md`；节文件 = `<节号> <标题>.md`；
  * OS 整书汇总 `2025操作系统.md` 改名 `_全书.md`（扫描排除）；
  * 删除旧章文件（git 跟踪删除，可回退），不留双源。
"""
import argparse
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BOOKS = {
    "os": ROOT / "md" / "2025操作系统",
    "cn": ROOT / "md" / "2025计算机网络",
    "ds": ROOT / "md" / "2025数据结构",
}

SEC_RE = re.compile(r"^##\s+(\d+\.\d+)\s+(.*)$")
# Windows 非法字符：`/` 替换全角 `／`，其余替换 `-`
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
    """返回 (章首行列表, [{no,title,body(提升一级后的节文件行)}])。"""
    lines = text.splitlines()
    heads = [
        (i, m.group(1), m.group(2))
        for i, l in enumerate(lines) if (m := SEC_RE.match(l))
    ]
    preamble = lines[: heads[0][0]] if heads else list(lines)
    sections = []
    for k, (i, no, title) in enumerate(heads):
        body = lines[i: heads[k + 1][0] if k + 1 < len(heads) else len(lines)]
        promoted = [promote(x) if x.startswith("##") else x for x in body]
        sections.append({"no": no, "title": title, "body": promoted})
    return preamble, sections


def reconstruct(preamble, sections):
    """把节文件降一级拼回原文行列表。"""
    recon = list(preamble)
    for s in sections:
        recon.extend(demote(x) if re.match(r"^#{1,5}\s", x) else x for x in s["body"])
    return recon


def chapter_plan(src_dir: pathlib.Path):
    """产出每章计划：旧章文件路径、章目录名、节列表、重建校验结果。"""
    plans = []
    for f in sorted(src_dir.glob("*.md")):
        if f.name.startswith("_"):
            continue
        if not re.match(r"第\d+章", f.name):
            continue  # 整书汇总等非章文件，单独处理
        text = f.read_text(encoding="utf-8")
        preamble, sections = parse_chapter(text)
        recon = reconstruct(preamble, sections)
        ok = recon == text.splitlines()
        plans.append({
            "file": f,
            "dir_name": f.stem,
            "preamble": preamble,
            "sections": sections,
            "rebuild_ok": ok,
        })
    return plans


def sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true", help="写盘（默认 dry-run）")
    args = ap.parse_args()

    all_ok = True
    report = {}
    for book, src in BOOKS.items():
        plans = chapter_plan(src)
        n_sec = sum(len(p["sections"]) for p in plans)
        report[book] = {"chapters": len(plans), "sections": n_sec, "plans": []}
        print(f"\n== {book}  {src}")
        print(f"  章数 {len(plans)}  节数 {n_sec}")
        for p in plans:
            sec_ids = [f"{book}-{s['no'].replace('.', '-')}" for s in p["sections"]]
            print(f"  [{p['dir_name']}] {len(p['sections'])} 节  重建校验 {'PASS' if p['rebuild_ok'] else 'FAIL'}")
            for s in p["sections"]:
                content = "\n".join(s["body"]).rstrip() + "\n"
                print(f"      {s['no']}  {safe_name(strip_html(s['title']))}.md  sha256={sha256_text(content)[:12]}")
            report[book]["plans"].append({
                "dir": p["dir_name"], "sections": sec_ids, "rebuild_ok": p["rebuild_ok"],
            })
            if not p["rebuild_ok"]:
                all_ok = False

    if not args.apply:
        print("\n[dry-run] 未写盘。全部重建校验通过后加 --apply 执行迁移。")
        return 0 if all_ok else 1

    if not all_ok:
        print("\n[apply 中止] 存在重建校验未通过的章，未写盘。", file=sys.stderr)
        return 1

    for book, src in BOOKS.items():
        plans = chapter_plan(src)
        for p in plans:
            ch_dir = src / p["dir_name"]
            ch_dir.mkdir(parents=True, exist_ok=True)
            (ch_dir / "_章首.md").write_text(
                "\n".join(p["preamble"]).rstrip() + "\n", encoding="utf-8")
            for s in p["sections"]:
                fname = f"{s['no']} {safe_name(strip_html(s['title']))}.md"
                content = "\n".join(s["body"]).rstrip() + "\n"
                (ch_dir / fname).write_text(content, encoding="utf-8")
            p["file"].unlink()
        # 整书汇总改名 _全书.md（若存在）
        for f in sorted(src.glob("*.md")):
            if f.name.startswith("_") or re.match(r"第\d+章", f.name):
                continue
            target = src / "_全书.md"
            if target.exists():
                target.unlink()
            f.rename(target)
            print(f"[apply] {f.name} -> _全书.md")

    print("\n[apply] 迁移完成。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
