"""按章 md 的图题，在 OCR 页里定位并裁出图（计网 / 数据结构通用）。

与 extract_figures_bands.py 同一思路：遮掉 OCR 文字行，按行投影找墨迹带，
取图题上方最近的大块墨迹作为图，再按图题中心切分并排图。

用法：
  python scripts/extract_figures_book.py --book cn --ch 4
  python scripts/extract_figures_book.py --book ds --ch 3 --dry
"""
import argparse
import json
import pathlib
import re
import sys
from difflib import SequenceMatcher

import numpy as np
import pymupdf
from PIL import Image

import booklib

ROOT = pathlib.Path(__file__).resolve().parent.parent
BOOKS = {
    "cn": {
        "pdf": pathlib.Path(r"D:\02-资料\笔记资料\2025王道\2025王道计算机网络（带书签）.pdf"),
        "ocr": ROOT / "_ocr" / "cn2025",
        "md": ROOT / "md" / "2025计算机网络",
        "slug": "cn-wd2025",
        "prefix": "cnw",
        "map": ROOT / "scripts" / "figures-cn.json",
    },
    "ds": {
        "pdf": pathlib.Path(r"D:\02-资料\笔记资料\2025王道\2025王道数据结构（带书签）.pdf"),
        "ocr": ROOT / "_ocr" / "ds2025",
        "md": ROOT / "md" / "2025数据结构",
        "slug": "ds-wd2025",
        "prefix": "dsw",
        "map": ROOT / "scripts" / "figures-ds.json",
    },
    "co": {
        "pdf": pathlib.Path(r"D:\02-资料\笔记资料\2025王道\2025王道计算机组成原理（带书签）.pdf"),
        "ocr": ROOT / "_ocr" / "co2025",
        "md": ROOT / "md" / "2025计算机组成原理",
        "slug": "co-wd2025",
        "prefix": "cow",
        "map": ROOT / "scripts" / "figures-co.json",
        "x": (200, 1400),
    },
}
CAP_RE = re.compile(r"^\s*图\s*(\d+)\s*[.．]\s*(\d+)")


def norm(s):
    s = re.sub(r"^图\s*\d+\s*[.．]\s*\d+\s*([（(][a-zA-Z][)）])?", "", s)
    s = re.sub(r"[\s，,。.、：:；;（）()\-—_/]", "", s)
    return s


_CACHE = {}


def page_lines(ocr, p):
    key = (str(ocr), p)
    if key in _CACHE:
        return _CACHE[key]
    f = ocr / f"page-{p:04d}.json"
    if not f.exists():
        return None
    d = json.loads(f.read_text(encoding="utf-8"))
    d["lines"] = [ln for ln in d["lines"] if 110 < ln["y0"] and ln["y1"] < 2020]
    _CACHE[key] = d
    return d


def bands_of(img, lines, sx, sy):
    a = np.asarray(img.convert("L"))
    ink = a < 190
    for ln in lines:
        x0, x1 = int(ln["x0"] * sx) - 3, int(ln["x1"] * sx) + 3
        y0, y1 = int(ln["y0"] * sy) - 3, int(ln["y1"] * sy) + 3
        ink[max(0, y0):min(a.shape[0], y1), max(0, x0):min(a.shape[1], x1)] = False
    rows = ink.sum(axis=1)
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


def md_caps(md_dir, ch):
    """按章目录下全部节文件（节序）收集图题，记录 file:line；兼容旧章文件回退。

    图题在正文里有两种写法：已换图的 `*图x.y 标题*`，以及尚未换图的 `> 图x.y 标题`。
    """
    chapters = [p for p in booklib.chapter_dirs(md_dir) if re.search(rf"第{ch}章", p.name)]
    files = booklib.section_files(chapters[0]) if chapters else []
    caps = []
    for sf in files:
        for i, line in enumerate(sf.read_text(encoding="utf-8").splitlines(), 1):
            s = line.strip()
            m = re.match(r"^\*图\s*(\d+)\s*[.．]\s*(\d+)[^*]*\*", s)
            if not m:
                m = re.match(r"^>\s*图\s*(\d+)\s*[.．]\s*(\d+)", s)
            if not m:
                continue
            inner = s.lstrip(">").strip().strip("*").strip()
            caps.append({"ch": int(m.group(1)), "n": int(m.group(2)),
                         "md_file": sf.name, "md_line": i, "text": inner})
    return files[0] if files else None, caps


def parse_cap_no(text):
    """图号解析：OCR 会把「图2.8 32 位…」粘成「图2.832 位…」，末两位 32/64/16 要还给标题。"""
    m = CAP_RE.match(text.strip())
    if not m:
        return None
    ch, rest = int(m.group(1)), m.group(2)
    extra = ""
    if len(rest) > 2 and rest[-2:] in ("32", "64", "16"):
        extra, rest = rest[-2:], rest[:-2]
    return ch, int(rest), extra


def find_caption_page(ocr, cap, pages):
    best = None
    for p in pages:
        d = page_lines(ocr, p)
        if not d:
            continue
        ls = d["lines"]
        for i, ln in enumerate(ls):
            parsed = parse_cap_no(ln["text"])
            if not parsed or parsed[0] != cap["ch"] or parsed[1] != cap["n"]:
                continue
            text = ln["text"].strip()
            if parsed[2]:
                text = re.sub(r"^(图\s*\d+\.\d)(\d+)\s*", r"\1 \2 ", text, count=1)
            # 图题常被 OCR 拆成「图4.19」+ 同一行的标题两段
            j = i + 1
            while j < len(ls) and abs(ls[j]["y0"] - ln["y0"]) < 18 and abs(ls[j]["x0"] - ln["x1"]) < 130:
                text += " " + ls[j]["text"].strip()
                j += 1
            # 只有编号、标题折到下一行的图题：把下一行短标题接回来
            if re.fullmatch(r"图\s*\d+\s*[.．]\s*\d+", text.strip()) and j < len(ls):
                nt = ls[j]["text"].strip()
                if (0 < len(nt) <= 30 and ls[j]["y0"] - ln["y1"] < 60
                        and not nt.endswith(("。", "，", "；", "："))
                        and "王道" not in nt and nt not in ("扫一扫", "视频讲解", "机教育")):
                    text += " " + nt
            tail = re.sub(r"^图\s*\d+\s*[.．]\s*\d+\s*", "", text).strip()
            body_ref = len(text) > 60 or text.endswith("。") or any(
                w in tail[:20] for w in ("所示", "给出", "如图", "表示", "说明"))
            ratio = SequenceMatcher(None, norm(cap["text"]), norm(text)).ratio()
            score = ratio - (0.5 if body_ref else 0)
            if best is None or score > best[0]:
                best = (score, p, ln, text)
    return best


def pick_band(bands, cap_ln, sy):
    """从图题上方最近的墨迹带向上合并，救回被图内文字遮断的整张图。"""
    cap_y = cap_ln["y0"] * sy
    cap_cx = (cap_ln["x0"] + cap_ln["x1"]) / 2 * sy
    cand = [b for b in bands if b[3] <= cap_y + 20 and b[3] >= cap_y - 700]
    if not cand:
        return None
    # 最近的一带必须覆盖图题中心附近，或与题注有横向重叠
    cand.sort(key=lambda b: b[3])
    cur = None
    for b in reversed(cand):
        if b[0] - 20 <= cap_cx <= b[2] + 20 or (b[0] < cap_cx < b[2]):
            cur = list(b)
            break
    if cur is None:
        cur = list(cand[-1])
    # 向上吃进间距 <=140px、横向有重叠的带（图内字段文字被遮后会断成多条）
    changed = True
    while changed:
        changed = False
        prev = [b for b in bands if b[3] < cur[1] and cur[1] - b[3] <= 140
                and not (b[2] < cur[0] - 40 or b[0] > cur[2] + 40)]
        if prev:
            p = max(prev, key=lambda b: b[3])
            cur = [min(cur[0], p[0]), p[1], max(cur[2], p[2]), cur[3]]
            changed = True
    return tuple(cur)


def is_caption_like(t):
    m = CAP_RE.match(t.strip())
    if not m:
        return False
    tail = re.sub(r"^图\s*\d+\s*[.．]\s*\d+\s*", "", t).strip()
    return len(t) <= 42 and not t.endswith("。") and not any(
        w in tail[:20] for w in ("所示", "给出", "如图", "表示", "说明"))


def body_top(lines, cap_ln, sx):
    """图题上方最近一条通栏正文行的下沿；用它到图题之间整段裁，保住文字型流程图。"""
    cap_y = cap_ln["y0"]
    cand = []
    for ln in lines:
        if ln["y1"] >= cap_y - 20:
            continue
        t = ln["text"].strip()
        if is_caption_like(t):
            continue
        if len(t) >= 14 and any(c in t for c in "。，；：、") and (ln["x1"] - ln["x0"]) * sx >= 400:
            cand.append(ln["y1"])
    return max(cand) if cand else cap_y - 420


def trim_white(path):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im)
    mask = a.min(axis=2) < 205
    ys, xs = np.where(mask)
    if not ys.size:
        return
    pad = 6
    box = (max(0, xs.min() - pad), max(0, ys.min() - pad),
           min(im.width, xs.max() + pad), min(im.height, ys.max() + pad))
    im.crop(box).save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", choices=BOOKS, required=True)
    ap.add_argument("--ch", type=int, required=True)
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--pages", default="", help="限定页码范围 a-b（默认全书）")
    args = ap.parse_args()
    cfg = BOOKS[args.book]
    md_file, caps = md_caps(cfg["md"], args.ch)
    if not caps:
        print("no captions")
        return
    ocr = cfg["ocr"]
    if args.pages:
        a, b = map(int, args.pages.split("-"))
        pages = range(a, b + 1)
    else:
        pages = range(1, len(list(ocr.glob("page-*.json"))) + 1)
    found = []
    for cap in caps:
        hit = find_caption_page(ocr, cap, pages)
        if not hit:
            print(f"[miss] 图{cap['ch']}.{cap['n']} {cap['text']}")
            continue
        score, p, ln, text = hit
        if score < 0.45:
            print(f"[low {score:.2f}] 图{cap['ch']}.{cap['n']} p{p} {text}")
        found.append((cap, p, ln, score))
    print(f"图题 {len(caps)}，定位 {len(found)}")
    if args.dry:
        for cap, p, ln, score in found:
            print(f"图{cap['ch']}.{cap['n']} p{p} {score:.2f} {cap['text'][:40]}")
        return

    doc = pymupdf.open(cfg["pdf"])
    out = ROOT / "public" / "booktext" / cfg["slug"] / "img"
    out.mkdir(parents=True, exist_ok=True)
    mapping = {}
    if cfg["map"].exists():
        mapping = json.loads(cfg["map"].read_text(encoding="utf-8"))
    written = 0
    for cap, p, ln, score in found:
        d = page_lines(ocr, p)
        page = doc[p - 1]
        pix = page.get_pixmap(dpi=200)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        sx, sy = pix.width / d["width"], pix.height / d["height"]
        # 以「上一条通栏正文行下沿 → 图题上沿」为图区；失败再退回墨迹带
        top_px = body_top(d["lines"], ln, sx) * sy + 14
        cap_px = ln["y0"] * sy - 12
        if cap_px - top_px > 900:
            top_px = cap_px - 900
        x0, x1 = cfg.get("x", (145, 1335))[0] * sx, cfg.get("x", (145, 1335))[1] * sx
        caps = [z for z in d["lines"]
                if abs(z["y0"] - ln["y0"]) < 18 and CAP_RE.match(z["text"].strip())]
        caps = sorted(caps, key=lambda z: z["x0"])
        if len(caps) > 1:
            centers = [(z["x0"] + z["x1"]) / 2 * sx for z in caps]
            bounds = [x0] + [int((centers[i] + centers[i + 1]) / 2) for i in range(len(centers) - 1)] + [x1]
            for i, z in enumerate(caps):
                parsed = parse_cap_no(z["text"])
                if parsed and parsed[0] == cap["ch"] and parsed[1] == cap["n"]:
                    x0, x1 = bounds[i], bounds[i + 1]
                    break
        if cap_px - top_px < 60 or x1 - x0 < 80:
            band = pick_band(bands_of(img, d["lines"], sx, sy), ln, sy)
            if band:
                x0, top_px, x1, y1 = band
                cap_px = y1
            else:
                # 页顶图（图题上方紧贴页眉）：从页眉下沿整段裁到图题，宁可多带一点也不漏图
                top_px = max(150 * sy, cap_px - 700)
        pad = 10
        clip = pymupdf.Rect((x0 - pad) * 72 / 200, (top_px - pad) * 72 / 200,
                            (x1 + pad) * 72 / 200, (cap_px + pad) * 72 / 200)
        name = f"fig{cap['ch']}-{cap['n']}.png"
        page.get_pixmap(dpi=170, clip=clip).save(str(out / name))
        trim_white(out / name)
        mapping[f"图{cap['ch']}.{cap['n']}"] = {
            "file": name,
            "caption": text.strip() if re.fullmatch(r"图\s*\d+\s*[.．]\s*\d+", cap["text"].strip()) else cap["text"],
            "page": p, "score": round(score, 2)
        }
        written += 1
    cfg["map"].write_text(json.dumps(mapping, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"written {written} images -> {out}")


if __name__ == "__main__":
    main()
