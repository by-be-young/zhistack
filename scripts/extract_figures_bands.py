"""按“图题锚点 + 带方向一对一分配”裁图。

流程：
1. 渲染页面后遮掉 OCR 文字行，剩下的成块墨迹视为图体候选（bands_of）。
2. 以图题行（``图X.Y`` 开头）为锚点，把页面按图题切成自上而下的条带：
   每条带 = 上一图题下沿 → 本图题上沿；条带内的墨迹带并集即本图图体。
   条带边界由图题本身确定，天然不会把下方相邻图块的图题卷入上一图。
3. 一对一（单射）约束：每个墨迹带只归属一个图题行；每个图题行只绑定一次。
   并排双图（同一行两个图题）仍按图题 x 中心横向切分。

用法：
  python scripts/extract_figures_bands.py --ch 3 --dry
  python scripts/extract_figures_bands.py --ch 3 --diff-baseline   # 只读比对基准，PASS 退出 0 / FAIL 退出 1
  python scripts/extract_figures_bands.py --ch 3                   # 增量写入：只补缺键、缺图，不删不改既有键
"""
import argparse
import json
import pathlib
import re
import shutil
import time

import numpy as np
import pymupdf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PDF = pathlib.Path(r"D:\02-资料\笔记资料\2025王道\2025王道操作系统（带书签）.pdf")
OCR = ROOT / "_ocr" / "os2025"
OUT = ROOT / "public" / "booktext" / "os-wd2025" / "img"
MAP = ROOT / "scripts" / "figures.json"
CAP_RE = re.compile(r"^\s*图\s*(\d+)\s*[.．]\s*(\d+)")

DPI = 200
ROW_GAP = 35          # 同行图题 y 间距阈值（渲染像素）
STRIP_PAD = 4         # 条带边界留白（渲染像素）
MIN_SEG_W = 80        # 切分后单图最窄宽度
HORIZ_PAD = 40        # 图题水平外扩，判断墨迹带是否与其同列

# OCR 把图题正文首位数字与编号粘连：「图2.1」+「5种…」误识为「图2.15种…」，
# 「图1.4」+「1分层…」误识为「图1.41…」。归一特例，仅此两处。


def page_lines(p):
    f = OCR / f"page-{p:04d}.json"
    if not f.exists():
        return None
    d = json.loads(f.read_text(encoding="utf-8"))
    d["lines"] = [ln for ln in d["lines"] if 110 < ln["y0"] and ln["y1"] < 2020]
    return d


def bands_of(img, lines, sx, sy):
    """遮文字后按行投影找墨迹带，返回渲染像素坐标 (x0,y0,x1,y1)。"""
    a = np.asarray(img.convert("L"))
    ink = a < 190
    for ln in lines:
        x0, x1 = int(ln["x0"] * sx) - 3, int(ln["x1"] * sx) + 3
        y0, y1 = int(ln["y0"] * sy) - 3, int(ln["y1"] * sy) + 3
        ink[max(0, y0):min(a.shape[0], y1), max(0, x0):min(a.shape[1], x1)] = False
    rows = ink.sum(axis=1)
    groups, start, gap = [], None, 0
    for y, c in enumerate(rows):
        if c >= 3:
            if start is None:
                start = y
            gap = 0
        elif start is not None:
            gap += 1
            if gap > 3:
                groups.append((start, y - gap))
                start = None
    if start is not None:
        groups.append((start, len(rows)))
    out = []
    for y0, y1 in groups:
        if y1 - y0 < 40:
            continue
        cols = ink[y0:y1].sum(axis=0)
        xs = np.where(cols >= 2)[0]
        if not xs.size:
            continue
        x0, x1 = int(xs[0]), int(xs[-1])
        if x1 - x0 < 120:
            continue
        out.append((x0, y0, x1, y1))
    return out


def normalize_key(ch, n, text):
    """OCR 粘连特例归一：返回基准键名中的编号。"""
    t = text.strip()
    if ch == 2 and n == 15 and t.startswith("图2.15种"):
        n = 1
    elif ch == 1 and n == 41:
        n = 4
    return f"图{ch}.{n}"


def overlap(b, cx0, cx1):
    """墨迹带 b 的水平范围是否与图题列（外扩后）相交。"""
    x0, x1 = b[0], b[2]
    return x1 >= cx0 - HORIZ_PAD and x0 <= cx1 + HORIZ_PAD


def detect_page(doc, p, ch):
    """单页检测，返回 [{page, box, cap, key}]，box 为渲染像素坐标。"""
    d = page_lines(p)
    if not d:
        return []
    page = doc[p - 1]
    pix = page.get_pixmap(dpi=DPI)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    sx, sy = pix.width / d["width"], pix.height / d["height"]
    bands = bands_of(img, d["lines"], sx, sy)

    caps = []
    for ln in d["lines"]:
        t = ln["text"].strip()
        m = CAP_RE.match(t)
        if not m or len(t) > 34 or int(m.group(1)) != ch:
            continue
        caps.append(ln)
    if not caps:
        return []
    caps.sort(key=lambda z: z["y0"])

    # 同行分组：y0 间距小于 ROW_GAP 的图题视为并排双图
    rows, row = [], [caps[0]]
    for c in caps[1:]:
        if c["y0"] - row[-1]["y0"] <= ROW_GAP:
            row.append(c)
        else:
            rows.append(row)
            row = [c]
    rows.append(row)

    found = []
    used = set()
    prev_y1 = -10 ** 9
    for row in rows:
        strip_top = prev_y1 + STRIP_PAD
        strip_bottom = row[0]["y0"] - STRIP_PAD
        cx0 = min(c["x0"] for c in row) * sx
        cx1 = max(c["x1"] for c in row) * sx
        qual_idx = [i for i, b in enumerate(bands)
                    if i not in used and b[3] > strip_top and b[1] < strip_bottom
                    and overlap(b, cx0, cx1)]
        if not qual_idx:
            prev_y1 = max(c["y1"] for c in row)
            continue
        qual = [bands[i] for i in qual_idx]
        bx0 = min(b[0] for b in qual)
        by0 = min(b[1] for b in qual)
        bx1 = max(b[2] for b in qual)
        by1 = max(b[3] for b in qual)
        for i in qual_idx:
            used.add(i)

        if len(row) == 1:
            segs = [(bx0, by0, bx1, by1)]
        else:
            centers = [(c["x0"] + c["x1"]) / 2 * sx for c in row]
            bounds = [bx0] + [int((centers[i] + centers[i + 1]) / 2)
                              for i in range(len(centers) - 1)] + [bx1]
            segs = [(bounds[i], by0, bounds[i + 1], by1) for i in range(len(row))]

        for cap, seg in zip(row, segs):
            m = CAP_RE.match(cap["text"].strip())
            n = int(m.group(2))
            if seg[2] - seg[0] < MIN_SEG_W:
                continue
            found.append({"page": p, "box": seg, "cap": cap["text"].strip(),
                          "key": normalize_key(ch, n, cap["text"])})
        prev_y1 = max(c["y1"] for c in row)
    return found


def detect(ch, start, end):
    doc = pymupdf.open(PDF)
    found = []
    for p in range(start, end + 1):
        found.extend(detect_page(doc, p, ch))
    found.sort(key=lambda z: (z["page"], z["box"][1]))
    return found


def diff_baseline(found, mapping, ch):
    """与基准 figures.json 逐条比对。返回 (ok, 统计 dict)。"""
    expected = {k for k in mapping if re.match(rf"图{ch}\.", k)}
    detected = [f["key"] for f in found]
    seen, dup = set(), []
    for k in detected:
        if k in seen:
            dup.append(k)
        seen.add(k)
    dset = set(detected)

    missing = sorted(expected - dset)
    extra = sorted(dset - expected)

    page_mismatch, box_bad = [], []
    for f in found:
        base = mapping.get(f["key"])
        if not base:
            continue
        if base.get("page") and base["page"] != f["page"]:
            page_mismatch.append((f["key"], f["page"], base["page"]))
        # 基准条目若带 box（x0,y0,x1,y1），做坐标偏差检查；当前基准未存 box，跳过。
        if "box" in base:
            b = base["box"]
            dev = max(abs(f["box"][0] - b[0]), abs(f["box"][1] - b[1]),
                      abs(f["box"][2] - b[2]), abs(f["box"][3] - b[3]))
            if dev > 30:
                box_bad.append((f["key"], dev))

    print(f"== 第 {ch} 章比对：基准 {len(expected)} 键，检出 {len(detected)} 键（去重 {len(dset)}）")
    print(f"   缺检 {len(missing)}：{missing or '无'}")
    print(f"   重复配对 {len(dup)}：{dup or '无'}")
    print(f"   多余检出 {len(extra)}：{extra or '无'}")
    print(f"   页码不一致 {len(page_mismatch)}：{page_mismatch or '无'}")
    print(f"   坐标偏差超阈值 {len(box_bad)}：{box_bad or '无'}")

    ok = not missing and not dup and not extra and not page_mismatch and not box_bad
    return ok, {"expected": len(expected), "detected": len(detected), "missing": missing,
                "dup": dup, "extra": extra, "page_mismatch": page_mismatch, "box_bad": box_bad}


def backup_baseline():
    """写盘前把基准备份到 agent 工作区（仓库内不留 .bak/.tmp）。"""
    if not MAP.exists():
        return
    bak_dir = pathlib.Path.home() / ".doubao" / "agent_mode" / "workspace" / ".sessions"
    bak_dir.mkdir(parents=True, exist_ok=True)
    stamp = time.strftime("%Y%m%d-%H%M%S")
    dst = bak_dir / f"figures-os-backup-{stamp}.json"
    shutil.copy2(MAP, dst)
    print(f"[backup] 基准已备份到 {dst}")


def crop_one(doc, page, box, name):
    pad = 10
    x0, y0, x1, y1 = box
    clip = pymupdf.Rect((x0 - pad) * 72 / DPI, (y0 - pad) * 72 / DPI,
                        (x1 + pad) * 72 / DPI, (y1 + pad) * 72 / DPI)
    doc[page - 1].get_pixmap(dpi=170, clip=clip).save(str(OUT / name))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ch", type=int, required=True)
    ap.add_argument("--start", type=int, default=13)
    ap.add_argument("--end", type=int, default=367)
    ap.add_argument("--dry", action="store_true", help="只检测，不写文件")
    ap.add_argument("--diff-baseline", action="store_true", help="只读比对基准，不写文件")
    args = ap.parse_args()

    mapping = json.loads(MAP.read_text(encoding="utf-8")) if MAP.exists() else {}
    found = detect(args.ch, args.start, args.end)

    print(f"ch{args.ch}: 检出 {len(found)} 块")
    for i, f in enumerate(found, 1):
        print(i, f["page"], f["key"], f["cap"][:30])

    if args.diff_baseline:
        ok, _ = diff_baseline(found, mapping, args.ch)
        raise SystemExit(0 if ok else 1)

    if args.dry:
        return

    # 增量写入：只补缺键、缺图；不删除、不改名、不覆盖既有条目字段。
    backup_baseline()
    OUT.mkdir(parents=True, exist_ok=True)
    added, cropped, kept = 0, 0, 0
    doc = pymupdf.open(PDF)
    for f in found:
        m = CAP_RE.match(f["cap"])
        n = int(m.group(2))
        name = f"fig{args.ch}-{n}.png"
        if f["key"] in mapping:
            kept += 1
            # 既有键不动条目；仅当磁盘缺图时补裁，避免空引用。
            if not (OUT / name).exists():
                crop_one(doc, f["page"], f["box"], name)
                cropped += 1
            continue
        mapping[f["key"]] = {"file": name, "caption": f["cap"], "page": f["page"]}
        crop_one(doc, f["page"], f["box"], name)
        added += 1
        cropped += 1
    MAP.write_text(json.dumps(mapping, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"written：新增键 {added}，保留既有键 {kept}，新裁图 {cropped}（未删除/未改名任何既有键）")


if __name__ == "__main__":
    main()
