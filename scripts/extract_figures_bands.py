"""按“图题锚点 + 带方向一对一分配”裁图。

流程：
1. 渲染页面后遮掉 OCR 文字行，剩下的成块墨迹视为图体候选（bands_of）。
2. 以图题行（``图X.Y`` 开头）为锚点，把页面按图题切成自上而下的条带：
   每条带 = 上一图题下沿 → 本图题上沿；条带内的墨迹带并集即本图图体。
   条带边界由图题本身确定，天然不会把下方相邻图块的图题卷入上一图。
3. 一对一（单射）约束：每个墨迹带只归属一个图题行；每个图题行只绑定一次。
   并排双图（同一行两个图题）仍按图题 x 中心横向切分。

弱墨增强：暗墨先成掩膜；浅墨（虚线/细箭头/浅表头）只允许出现在暗墨邻域内，
再做 1px 闭运算连接断点；文字遮罩在阈值前后各生效一次，避免吸入正文。

用法：
  python scripts/extract_figures_bands.py --ch 3 --dry
  python scripts/extract_figures_bands.py --ch 3 --diff-baseline   # 只读比对基准，PASS 退出 0 / FAIL 退出 1
  python scripts/extract_figures_bands.py --ch 3 --audit-weak      # 只读弱墨审计，不写盘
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
from PIL import Image, ImageFilter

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

# —— 弱墨自适应判定参数 ——
BASE_T = 190          # 原固定灰度阈值（暗墨基准线）
MAX_T = 225           # 自适应阈值上限；水印浅灰 ≥235，上限留出 10px 余量
LIGHT_LO, LIGHT_HI = 190, 225   # 弱墨（浅灰虚线/细箭头/浅表头）灰度区间
LIGHT_RATIO_MIN = 0.25       # 残余墨迹中弱墨占比超过该值视为低对比度页，放宽阈值
MORPH_PX = 1               # 闭运算半径（1px，连接 1–2px 虚线/细箭头断点）
TEXT_PAD = 3               # 文字遮罩外扩（渲染像素）
LIGHT_NEIGHBOR_PX = 2      # 浅墨只保留在暗墨该邻域半径内（渲染像素），杜绝独立浅灰块
ROW_MIN = 3                # 行投影最少墨点数
PROJ_GAP = 3               # 行间断点容忍（渲染像素）
MIN_BAND_H = 40            # 墨迹带最矮高度
COL_MIN = 2                # 列投影最少墨点数
MIN_BAND_W = 120           # 墨迹带最窄宽度
HEADER_Y = 180             # 页眉区：其上沿在该高度以上的带视为版头残留，剔除
CHIP_DENS = 0.18           # 实心窄色带（如“命题追踪” ribbon）墨点填充率下限
CHIP_W = 200               # 实心窄色带宽度上限（渲染像素）
CHIP_H = 55                # 实心窄色带高度上限（渲染像素）

# OCR 把图题正文首位数字与编号粘连：「图2.1」+「5种…」误识为「图2.15种…」，
# 「图1.4」+「1分层…」误识为「图1.41…」。归一特例，仅此两处。


def page_lines(p):
    f = OCR / f"page-{p:04d}.json"
    if not f.exists():
        return None
    d = json.loads(f.read_text(encoding="utf-8"))
    d["lines"] = [ln for ln in d["lines"] if 110 < ln["y0"] and ln["y1"] < 2020]
    return d


def _text_ok(a, lines, sx, sy, pad=TEXT_PAD):
    """返回文字行之外的合法区域布尔图（先遮 OCR 文字行）。"""
    ok = np.ones(a.shape, dtype=bool)
    for ln in lines:
        x0, x1 = int(ln["x0"] * sx) - pad, int(ln["x1"] * sx) + pad
        y0, y1 = int(ln["y0"] * sy) - pad, int(ln["y1"] * sy) + pad
        ok[max(0, y0):min(a.shape[0], y1), max(0, x0):min(a.shape[1], x1)] = False
    return ok


def _otsu(values):
    """Otsu 双类阈值；样本为空时返回基准阈值。"""
    if values.size < 50:
        return BASE_T
    hist, _ = np.histogram(values, bins=256, range=(0, 256))
    total = values.size
    sum_all = (hist * np.arange(256)).sum()
    w_b = s_b = 0
    best, th = -1.0, BASE_T
    for t in range(1, 255):
        w_b += hist[t - 1]
        if w_b == 0:
            continue
        w_f = total - w_b
        if w_f == 0:
            break
        s_b += hist[t - 1] * (t - 1)
        m_b, m_f = s_b / w_b, (sum_all - s_b) / w_f
        between = w_b * w_f * (m_b - m_f) ** 2
        if between > best:
            best, th = between, t
    return th


def adaptive_threshold(a, text_ok):
    """按本页残余墨迹灰度分布取阈值，返回 [BASE_T, MAX_T] 内整数。

    - 先遮文字；残余样本中弱墨（190–225）占比高 → 低对比度/浅墨页，放宽到 MAX_T；
    - 否则取 Otsu 阈值，夹在 [BASE_T, MAX_T]；
    - 水印浅灰 ≥235，MAX_T=225 留出余量，不会被当成图体墨迹。
    纯确定性：无随机、无时间相关量，同页重复运行结果一致。
    """
    res = a[text_ok & (a < 245)]
    if res.size < 50:
        return BASE_T
    light = int(((res >= LIGHT_LO) & (res <= LIGHT_HI)).sum())
    dark = int((res < LIGHT_LO).sum())
    ratio = light / (dark + light) if dark + light else 0.0
    if ratio >= LIGHT_RATIO_MIN:
        t = MAX_T
    else:
        t = max(BASE_T, min(MAX_T, _otsu(res)))
    return int(np.clip(t, BASE_T, MAX_T))


def _dilate(mask, px=1):
    im = Image.fromarray((mask * 255).astype("uint8"))
    for _ in range(px):
        im = im.filter(ImageFilter.MaxFilter(3))
    return np.asarray(im) > 0


def _close(mask, px=MORPH_PX):
    """1–2px 形态学闭运算（膨胀后腐蚀），连接虚线/细箭头断点，不外扩外轮廓。"""
    im = Image.fromarray((mask * 255).astype("uint8"))
    for _ in range(px):
        im = im.filter(ImageFilter.MaxFilter(3))
    for _ in range(px):
        im = im.filter(ImageFilter.MinFilter(3))
    return np.asarray(im) > 0


def page_ink(a, lines, sx, sy):
    """返回 (ink 布尔图, 本页阈值 T)。

    两阶段，避免浅墨把正文/代码面板/标题色带/水印吸进来：
    1. 暗墨（<BASE_T）先成掩膜；文字行先遮罩。
    2. 浅墨（BASE_T..T）只保留在暗墨邻域内（暗墨膨胀 LIGHT_NEIGHBOR_PX），
       远离任何暗墨的独立浅灰块一律丢弃；再做 1px 闭运算连接虚线断点，
       闭运算后重新遮一次文字。
    """
    text_ok = _text_ok(a, lines, sx, sy)
    t = adaptive_threshold(a, text_ok)
    dark = text_ok & (a < BASE_T)
    light = text_ok & (a >= BASE_T) & (a < t)
    light &= _dilate(dark, LIGHT_NEIGHBOR_PX)
    ink = dark | light
    ink = _close(ink)
    ink &= text_ok  # 闭运算后重新遮文字，防止膨胀把正文吸回
    return ink, t


def _project(ink):
    """按行/列投影把残余墨迹聚成候选带，返回渲染像素坐标 (x0,y0,x1,y1)。"""
    rows = ink.sum(axis=1)
    groups, start, gap = [], None, 0
    for y, c in enumerate(rows):
        if c >= ROW_MIN:
            if start is None:
                start = y
            gap = 0
        elif start is not None:
            gap += 1
            if gap > PROJ_GAP:
                groups.append((start, y - gap))
                start = None
    if start is not None:
        groups.append((start, len(rows)))
    out = []
    for y0, y1 in groups:
        if y1 - y0 < MIN_BAND_H:
            continue
        if y1 <= HEADER_Y:
            continue  # 版头/页眉残留
        cols = ink[y0:y1].sum(axis=0)
        xs = np.where(cols >= COL_MIN)[0]
        if not xs.size:
            continue
        x0, x1 = int(xs[0]), int(xs[-1])
        if x1 - x0 < MIN_BAND_W:
            continue
        # 实心窄色带（“命题追踪” ribbon 等）：填充率高、窄而矮，非线条图体，剔除。
        dens = ink[y0:y1, x0:x1].mean()
        if dens >= CHIP_DENS and (x1 - x0) <= CHIP_W and (y1 - y0) <= CHIP_H:
            continue
        out.append((x0, y0, x1, y1))
    return out


def bands_of(img, lines, sx, sy):
    """遮文字后按行投影找墨迹带，返回渲染像素坐标 (x0,y0,x1,y1)。"""
    a = np.asarray(img.convert("L"))
    ink, _ = page_ink(a, lines, sx, sy)
    return _project(ink)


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


def audit_weak(found):
    """只读审计：逐图输出框面积、弱墨像素占比、是否覆盖浅灰虚线/箭头区域。不写盘。"""
    doc = pymupdf.open(PDF)
    print(f"== 弱墨审计（只读）：{len(found)} 块")
    print(f"{'键':<8} {'页':>4} {'面积px²':>10} {'墨点':>7} {'弱墨':>7} {'弱墨占比':>8} {'含浅灰弱墨':>10}")
    for f in found:
        d = page_lines(f["page"])
        pix = doc[f["page"] - 1].get_pixmap(dpi=DPI)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        a = np.asarray(img.convert("L"))
        sx, sy = pix.width / d["width"], pix.height / d["height"]
        ink, t = page_ink(a, d["lines"], sx, sy)
        x0, y0, x1, y1 = f["box"]
        sub_ink = ink[y0:y1, x0:x1]
        sub_gray = a[y0:y1, x0:x1]
        ink_n = int(sub_ink.sum())
        weak_n = int((sub_ink & (sub_gray >= LIGHT_LO) & (sub_gray <= t)).sum())
        ratio = weak_n / ink_n if ink_n else 0.0
        area = (x1 - x0) * (y1 - y0)
        has_weak = "是" if weak_n > 0 else "否"
        print(f"{f['key']:<8} {f['page']:>4} {area:>10} {ink_n:>7} {weak_n:>7} "
              f"{ratio:>8.1%} {has_weak:>10}")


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
    ap.add_argument("--audit-weak", action="store_true", help="只读弱墨审计，不写盘")
    args = ap.parse_args()

    mapping = json.loads(MAP.read_text(encoding="utf-8")) if MAP.exists() else {}
    found = detect(args.ch, args.start, args.end)

    print(f"ch{args.ch}: 检出 {len(found)} 块")
    for i, f in enumerate(found, 1):
        print(i, f["page"], f["key"], f["cap"][:30])

    if args.diff_baseline:
        ok, _ = diff_baseline(found, mapping, args.ch)
        raise SystemExit(0 if ok else 1)

    if args.audit_weak:
        audit_weak(found)
        return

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
