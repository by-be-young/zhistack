"""书稿节文件发现与读取的公共库（三书脚本统一入口）。

新结构（一章一目录、一节一 md）::

    md/<书>/第X章-章名/
        _章首.md                  # 第一个 `## x.y` 之前的章首内容，扫描排除
        1.1 节标题.md             # 首行 `# x.y 标题`，内部小节整体降一级

旧结构（迁移期回退）::

    md/<书>/第X章-章名.md

被 sync-book-sections / build-book-quiz / extract_figures_book 共用。
"""
from __future__ import annotations

import pathlib
import re

SEC_RE = re.compile(r"^##\s+(\d+\.\d+)\s+(.*)$")
SEC_FILE_RE = re.compile(r"^(\d+\.\d+)\s+.*\.md$")
CH_RE = re.compile(r"第(\d+)章")
TITLE_RE = re.compile(r"^#\s+(\d+\.\d+)\s+(.*)$")


def _ch_no(name: str) -> int:
    m = CH_RE.search(name)
    return int(m.group(1)) if m else 999


def chapter_dirs(src):
    """按章号排序返回章目录（新结构）；无章目录时回退到旧章文件列表。

    排除 `_` 前缀文件/目录、`_archive/`、隐藏目录（如 `.obsidian`）。
    """
    src = pathlib.Path(src)
    dirs = [
        p for p in src.iterdir()
        if p.is_dir()
        and not p.name.startswith("_")
        and not p.name.startswith(".")
        and CH_RE.match(p.name)
    ]
    if dirs:
        return sorted(dirs, key=lambda p: _ch_no(p.name))
    files = [p for p in src.glob("第*章*.md") if not p.name.startswith("_")]
    return sorted(files, key=lambda p: _ch_no(p.name))


def section_files(chapter):
    """章目录下按 (章号, 节号) 数值排序的节文件；旧章文件原样返回。"""
    if chapter.is_dir():
        fs = [p for p in chapter.glob("*.md") if not p.name.startswith("_")]

        def sec_no(p: pathlib.Path):
            m = SEC_FILE_RE.match(p.name)
            return tuple(int(x) for x in m.group(1).split(".")) if m else (999,)

        return sorted(fs, key=sec_no)
    return [chapter]


def _promote(line: str) -> str:
    """章文件比阅读页多一级标题：## 节 -> #，### 小节 -> ##（与旧 sync 行为一致）。"""
    m = re.match(r"^(#{2,6})\s+(.*)$", line)
    if not m:
        return line
    return "#" * (len(m.group(1)) - 1) + " " + m.group(2)


def iter_sections(src, prefix):
    """产出 ``(sid, no, title, path, lines)``。

    ``sid = f"{prefix}-{no.replace('.', '-')}"``；``lines`` 首行为 ``# x.y 标题``。
    旧结构回退分支复刻旧 sync 的拆分与提升逻辑，保证两种结构产物一致。
    """
    for ch in chapter_dirs(src):
        if ch.is_dir():
            for sf in section_files(ch):
                lines = sf.read_text(encoding="utf-8").splitlines()
                if not lines:
                    continue
                m = TITLE_RE.match(lines[0])
                if not m:
                    continue
                no, title = m.group(1), m.group(2)
                sid = f"{prefix}-{no.replace('.', '-')}"
                yield sid, no, title, sf, lines
        else:
            lines = ch.read_text(encoding="utf-8").splitlines()
            heads = [
                (i, m.group(1), m.group(2))
                for i, l in enumerate(lines) if (m := SEC_RE.match(l))
            ]
            for k, (i, no, title) in enumerate(heads):
                body = lines[i: heads[k + 1][0] if k + 1 < len(heads) else len(lines)]
                out = [_promote(x) if x.startswith("##") else x for x in body]
                sid = f"{prefix}-{no.replace('.', '-')}"
                yield sid, no, title, ch, out


def section_body(lines):
    """去掉节文件首行（`# x.y 标题`）后的正文，供 quiz 解析。"""
    return lines[1:] if lines else []
