"""按“图像块 + 图题”裁图：先遮掉 OCR 文字行，剩下的成块墨迹视为图，再找其下方图题。
比按图题行找上边界更抗 OCR 粘连（如「图2.15种…」实为图2.1）。

用法：python scripts/extract_figures_bands.py --ch 2 [--dry]
"""
import argparse
import json
import pathlib
import re

import numpy as np
import pymupdf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PDF = pathlib.Path(r"D:\02-资料\笔记资料\2025王道\2025王道操作系统（带书签）.pdf")
OCR = ROOT / "_ocr" / "os2025"
OUT = ROOT / "public" / "booktext" / "os-wd2025" / "img"
MAP = ROOT / "scripts" / "figures.json"
CAP_RE = re.compile(r"^\s*图\s*(\d+)\s*[.．]\s*(\d+)")


def page_lines(p):
    f = OCR / f"page-{p:04d}.json"
    if not f.exists():
        return None
    d = json.loads(f.read_text(encoding="utf-8"))
    d["lines"] = [ln for ln in d["lines"] if 110 < ln["y0"] and ln["y1"] < 2020]
    return d


def bands_of(img, lines, scale_x, scale_y, width, height):
    """遮文字后按行投影找墨迹带。"""
    a = np.asarray(img.convert("L"))
    ink = a < 190
    for ln in lines:
        x0, x1 = int(ln["x0"] * scale_x) - 3, int(ln["x1"] * scale_x) + 3
        y0, y1 = int(ln["y0"] * scale_y) - 3, int(ln["y1"] * scale_y) + 3
        ink[max(0, y0):min(a.shape[0], y1), max(0, x0):min(a.shape[1], x1)] = False
    rows = ink.sum(axis=1)
    step = 3
    groups = []
    start = None
    gap = 0
    for y, c in enumerate(rows):
        if c >= 3:
            if start is None:
                start = y
            gap = 0
        elif start is not None:
            gap += 1
            if gap > step:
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ch", type=int, required=True)
    ap.add_argument("--start", type=int, default=13)
    ap.add_argument("--end", type=int, default=367)
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()

    doc = pymupdf.open(PDF)
    mapping = json.loads(MAP.read_text(encoding="utf-8")) if MAP.exists() else {}
    if not args.dry:
        OUT.mkdir(parents=True, exist_ok=True)
    found = []
    for p in range(args.start, args.end + 1):
        d = page_lines(p)
        if not d:
            continue
        page = doc[p - 1]
        pix = page.get_pixmap(dpi=200)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        sx, sy = pix.width / d["width"], pix.height / d["height"]
        for x0, y0, x1, y1 in bands_of(img, d["lines"], sx, sy, d["width"], d["height"]):
            # 图题：带下方 90px 内、以「图x.y」开头的行；并排两图会有两个图题
            caps = [ln for ln in d["lines"]
                    if y1 <= ln["y0"] * sy <= y1 + 90 and CAP_RE.match(ln["text"].strip())]
            caps = [c for c in caps if len(c["text"].strip()) <= 34]
            if not caps:
                continue
            caps = sorted(caps, key=lambda z: z["x0"])
            centers = [(c["x0"] + c["x1"]) / 2 * sx for c in caps]
            bounds = [x0] + [int((centers[i] + centers[i + 1]) / 2) for i in range(len(centers) - 1)] + [x1]
            for i, cap in enumerate(caps):
                m = CAP_RE.match(cap["text"].strip())
                if int(m.group(1)) != args.ch:
                    continue
                seg = (bounds[i], y0, bounds[i + 1], y1)
                if seg[2] - seg[0] < 80:
                    continue
                found.append({"page": p, "box": seg, "cap": cap["text"].strip()})
    found.sort(key=lambda z: (z["page"], z["box"][1]))
    print(f"ch{args.ch}: 检出 {len(found)} 块")
    for i, f in enumerate(found, 1):
        print(i, f["page"], f["cap"][:32])
    if args.dry:
        return
    groups = {}
    for f in found:
        n = int(CAP_RE.match(f["cap"]).group(2))
        groups.setdefault(n, []).append(f)
    picked = []
    for n, arr in sorted(groups.items()):
        if len(arr) > 1 and 1 not in groups:
            # OCR 粘连导致重号（「图2.15种…」实为图2.1）：首个补到空出的 1
            picked.append((1, arr[0]))
            picked.append((n, arr[-1]))
        else:
            picked.append((n, arr[0]))
    for k in list(mapping):
        if re.match(rf"图{args.ch}\.", k):
            del mapping[k]
    for n, f in picked:
        page = doc[f["page"] - 1]
        sx = 200 / (200 / 72.0)  # 200dpi -> points per pixel = 72/200
        x0, y0, x1, y1 = f["box"]
        pad = 10
        clip = pymupdf.Rect((x0 - pad) * 72 / 200, (y0 - pad) * 72 / 200,
                            (x1 + pad) * 72 / 200, (y1 + pad) * 72 / 200)
        name = f"fig{args.ch}-{n}.png"
        page.get_pixmap(dpi=170, clip=clip).save(str(OUT / name))
        mapping[f"图{args.ch}.{n}"] = {"file": name, "caption": f["cap"], "page": f["page"]}
    MAP.write_text(json.dumps(mapping, ensure_ascii=False, indent=2), encoding="utf-8")
    print("written", len(picked), "images")


if __name__ == "__main__":
    main()
