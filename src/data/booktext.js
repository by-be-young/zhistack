// 全文录入的书目：正文不入仓库打包，按节从 public/booktext/ 懒加载。
// 目录由 scripts/build-book-markdown.py（Markdown 书）或 scripts/build-book-text.py（HTML 书）生成，勿手工编辑。
// text.md = true 表示正文是 public/booktext/<base>/md/<id>.md，由前端用 markdown-it 渲染。
import osWd2025 from './booktext/os-wd2025.js'
import cnWd2025 from './booktext/cn-wd2025.js'
import dsWd2025 from './booktext/ds-wd2025.js'
import coWd2025 from './booktext/co-wd2025.js'
import zy1000t from './booktext/zy-1000t.js'
import zy30j from './booktext/zy-30j.js'

export const textBooks = [
  {
    id: 'book-os-wd2025', subject: 'os',
    title: '2025 操作系统考研复习指导', author: '王道论坛',
    edition: '2025 版', publisher: '电子工业出版社', pages: 368,
    note: '整本按原书目录逐页 OCR 录入，正文为 Markdown（标题、提示块、表格均已结构化），插图未图形化，个别字符可能有识别误差。',
    text: { base: 'booktext/os-wd2025', md: true, sections: osWd2025.chapters.reduce((n, c) => n + c.children.length, 0), chars: osWd2025.chars },
    chapters: osWd2025.chapters
  },
  {
    id: 'book-ds-wd2025', subject: 'ds',
    title: '2025 数据结构考研复习指导', author: '王道论坛',
    edition: '2025 版', publisher: '电子工业出版社', pages: 420,
    note: '整本按原书目录逐页 OCR 录入，正文为 Markdown（标题、提示块、表格已结构化），结构图与算法代码保留原行序，205 张插图按原页裁入，个别字符可能有识别误差。',
    text: { base: 'booktext/ds-wd2025', md: true, sections: dsWd2025.chapters.reduce((n, c) => n + c.children.length, 0), chars: dsWd2025.chars },
    chapters: dsWd2025.chapters
  },
  {
    id: 'book-cn-wd2025', subject: 'cn',
    title: '2025 计算机网络考研复习指导', author: '王道论坛',
    edition: '2025 版', publisher: '电子工业出版社', pages: 310,
    note: '整本按原书目录逐页 OCR 录入，正文为 Markdown（标题、提示块、表格已结构化），141 张插图按原页裁入，个别字符可能有识别误差。',
    text: { base: 'booktext/cn-wd2025', md: true, sections: cnWd2025.chapters.reduce((n, c) => n + c.children.length, 0), chars: cnWd2025.chars },
    chapters: cnWd2025.chapters
  },
  {
    id: 'book-co-wd2025', subject: 'co',
    title: '2025 计算机组成原理考研复习指导', author: '王道论坛',
    edition: '2025 版', publisher: '电子工业出版社', pages: 348,
    note: '整本 348 页按原书目录逐页 OCR 录入，正文为 Markdown（标题、提示块、表格已结构化），插图按原页裁入，公式与位级表格保留 OCR 行文，个别字符可能有识别误差。',
    text: { base: 'booktext/co-wd2025', md: true, sections: coWd2025.chapters.reduce((n, c) => n + c.children.length, 0), chars: coWd2025.chars },
    chapters: coWd2025.chapters
  },
  {
    id: 'book-zy-1000t', subject: 'math',
    title: '2026 张宇考研数学题源探析经典1000题（数学一）', author: '张宇',
    edition: '2026 版', publisher: '北京理工大学出版社',
    note: '据公开流传的 2026 版数学一刷题版电子稿逐题收录：基础篇 / 强化篇 / 综合篇共 71 个章节单元、1307 道题，题干、选项、答案与解析照原书录入，题序与题号沿用刷题版（题型混杂排列，每题题号后已标注题型）；公式以 LaTeX 原样保存、阅读页用 KaTeX 渲染；原书插图未收录，图题以文字保留。',
    text: { base: 'booktext/zy-1000t', md: true, math: true, sections: zy1000t.chapters.reduce((n, c) => n + c.children.length, 0), chars: zy1000t.chars },
    chapters: zy1000t.chapters
  },
  {
    id: 'book-zy-30j', subject: 'math',
    title: '2027 张宇考研数学基础30讲', author: '张宇',
    edition: '2027 版', publisher: '北京理工大学出版社', pages: 915,
    note: '三册合一收录 2027 版《基础30讲》全部 31 讲：高等数学分册（第 1–18 讲）、线性代数分册（第 0–6 讲）、概率论与数理统计分册（第 1–6 讲）。据公开流传的扫描件逐页 OCR 整理，基础知识结构、基础内容精讲、例题与基础习题精练按书内页顺序成稿，全部讲次均对照原扫描件逐页重校（LaTeX 公式、原书图注保留）；高数书末附录 1–6 未收，请以原书为准。',
    text: { base: 'booktext/zy-30j', md: true, math: true, sections: zy30j.chapters.reduce((n, c) => n + c.children.length, 0), chars: zy30j.chars },
    chapters: zy30j.chapters
  },
]
