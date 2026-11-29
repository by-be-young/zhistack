"""把各对话遗留的旧 OCR 结果统一成 _ocr/<book>/page-XXXX.json，并导出 PDF 书签到 toc.json。

用法：
  python scripts/prep-book.py --book cn2025 --pdf "D:\\...\\2025王道计算机网络（带书签）.pdf" ^
      --legacy-dir _ocr/lines --legacy-format flat

  python scripts/prep-book.py --book ds2025 --pdf "D:\\...\\2025王道数据结构（带书签）.pdf" ^
      --legacy-dir _ocr/wd2025 --legacy-format std

legacy-format:
  flat -> {p,w,h,sec,lines:[{t,s,b:[x0,y0,x1,y1]}]}（计算机网络那份）
  std  -> {page,width,height,dpi,lines:[{box:[x0,y0,x1,y1],text,score}]}（数据结构那份）
"""
import argparse
import glob
import json
import os
import re


def num_of(path):
    return int(re.sub(r"\D", "", os.path.basename(path).split(".")[0]))


def conv_flat(d):
    return {
        "page": d["p"],
        "width": d.get("w", 0),
        "height": d.get("h", 0),
        "dpi": 0,
        "elapsed": 0,
        "lines": [
            {
                "x0": ln["b"][0], "y0": ln["b"][1],
                "x1": ln["b"][2], "y1": ln["b"][3],
                "text": ln.get("t", ""), "score": ln.get("s", 0),
            }
            for ln in d.get("lines", [])
            if ln.get("t")
        ],
    }


def conv_std(d):
    return {
        "page": d["page"],
        "width": d.get("width", 0),
        "height": d.get("height", 0),
        "dpi": d.get("dpi", 0),
        "elapsed": d.get("elapsed", 0),
        "lines": [
            {
                "x0": ln["box"][0], "y0": ln["box"][1],
                "x1": ln["box"][2], "y1": ln["box"][3],
                "text": ln.get("text", ""), "score": ln.get("score", 0),
            }
            for ln in d.get("lines", [])
            if ln.get("text")
        ],
    }


CONV = {"flat": conv_flat, "std": conv_std}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True)
    ap.add_argument("--pdf", required=True)
    ap.add_argument("--legacy-dir", default="")
    ap.add_argument("--legacy-format", default="std", choices=["flat", "std"])
    args = ap.parse_args()

    out = os.path.join("_ocr", args.book)
    os.makedirs(out, exist_ok=True)

    if args.legacy_dir:
        conv = CONV[args.legacy_format]
        files = sorted(glob.glob(os.path.join(args.legacy_dir, "*.json")) + glob.glob(os.path.join(args.legacy_dir, "**", "*.json"), recursive=True))
        files = [f for f in dict.fromkeys(files) if num_of(f)]
        written = skipped = 0
        for f in files:
            pno = num_of(f)
            dst = os.path.join(out, f"page-{pno:04d}.json")
            if os.path.exists(dst):
                skipped += 1
                continue
            try:
                with open(f, encoding="utf-8") as fh:
                    data = json.load(fh)
                page = conv(data)
            except Exception as e:  # noqa: BLE001
                print(f"[skip] {f}: {e}")
                continue
            if not page["lines"]:
                print(f"[skip] {f}: 空页")
                continue
            with open(dst, "w", encoding="utf-8") as fh:
                json.dump(page, fh, ensure_ascii=False)
            written += 1
        print(f"[prep] {args.book}: 导入 {written} 页，已有 {skipped} 页")

    import fitz

    doc = fitz.open(args.pdf)
    toc = [[lv, title, pg] for lv, title, pg in doc.get_toc() if lv <= 3]
    with open(os.path.join(out, "toc.json"), "w", encoding="utf-8") as fh:
        json.dump(toc, fh, ensure_ascii=False, indent=1)
    print(f"[prep] {args.book}: {doc.page_count} 页，书签一级/二级 {len(toc)} 条")


if __name__ == "__main__":
    main()
