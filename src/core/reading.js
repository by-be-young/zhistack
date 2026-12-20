/* 正文渲染前处理：标题层级归一 + 表格包裹 + 深色主题下的代码配色 + 术语英文折叠。
   数据里的标题从 h3 起跳（Docsy/Booktext 导出结果），这里整体上提到 h1 顶层，
   让「h1 = 一级标题」在数据层和视觉层同时成立。 */

import { decorateTermsHtml } from './terms.js'

const DARK_SYNTAX = {
  '#000': '#C9D3CE',
  '#000000': '#C9D3CE',
  '#8f5902': '#93A79C', // 注释
  '#204a87': '#8FB4E3', // 关键字 / 类型
  '#ce5c00': '#E8A76B', // 内建名
  '#0000cf': '#A5A2FF', // 常量 / 数字
  '#4e9a06': '#9BCB7A', // 字符串
  '#f57900': '#F0B36A',
  '#a40000': '#F08F8F', // 强调 / 错误
  '#f8f8f8': 'transparent'
}

export function isDarkTheme() {
  return document.documentElement.dataset.theme !== 'light'
}

/** 把标题整体上提，使最小层级落到 h1；返回偏移量供目录复用。 */
export function levelHeadings(html) {
  const levels = []
  for (const m of html.matchAll(/<h([1-6])\b/g)) levels.push(Number(m[1]))
  if (!levels.length) return { html, shift: 0 }
  const min = Math.min(...levels)
  if (min <= 1) return { html, shift: 0 }
  const shift = min - 1
  const out = html.replace(/<(\/?)h([1-6])\b/g, (m, close, lv) => `<${close}h${Math.max(1, Number(lv) - shift)}`)
  return { html: out, shift }
}

/**
 * 插图 + 图题：markdown-it 会把「![图](img/…)」和紧跟的 `*图X.Y …*` 并进同一段，
 * 图题于是落在图片下方却按正文左对齐（`p:has(> em:only-child)` 也命中不了）。
 * 这里把这种段落重排成 <figure class="doc-fig"><img …><figcaption>图X.Y …</figcaption></figure>，
 * 图题由 `.note-body figcaption` 统一居中；只有图片、没有图题的段落保持原样。
 */
export function wrapFigures(html) {
  const cap = (imgs, text) => `<figure class="doc-fig">${String(imgs).trim()}<figcaption>${String(text).trim()}</figcaption></figure>`
  return String(html || '')
    // 图片与图题同段（书稿常见写法：图片一行、下一行斜体图题）
    .replace(/<p[^>]*>\s*((?:<img\b[^>]*>\s*)+)<em[^>]*>([\s\S]*?)<\/em>\s*<\/p>/gi, (m, imgs, text) => cap(imgs, text))
    // 图题被空行隔开、自成一段
    .replace(/<p[^>]*>\s*((?:<img\b[^>]*>\s*)+)<\/p>\s*<p[^>]*>\s*<em[^>]*>([\s\S]*?)<\/em>\s*<\/p>/gi, (m, imgs, text) => cap(imgs, text))
}

/** 包一层滚动容器，让宽表能横向滚动且保留圆角。 */
function wrapTables(html) {
  return html
    .replace(/<table\b([^>]*)>/gi, '<div class="doc-table"><table$1>')
    .replace(/<\/table>/gi, '</table></div>')
}

/** 源代码块的行内颜色是浅色主题写死的，深色下要映射成可读的同色系。 */
function paintSyntax(html) {
  return html.replace(/(^|[;"'\s])color:\s*(#[0-9a-fA-F]{3,6})/g, (m, pre, hex) => {
    const to = DARK_SYNTAX[hex.toLowerCase()] || hex
    return `${pre}color:${to}`
  })
}

/** 脚注正文只保留在 sup.fn 的 data-note 里，供气泡查看；正文中重复的 fn-body 一律剔除。 */
export function stripFootnoteBodies(html) {
  return html
    .replace(/<p[^>]*>\s*<small\b[^>]*class="[^"]*\bfn-body\b[^"]*"[^>]*>[\s\S]*?<\/small>\s*<\/p>/gi, '')
    .replace(/<small\b[^>]*class="[^"]*\bfn-body\b[^"]*"[^>]*>[\s\S]*?<\/small>/gi, '')
    .replace(/<p[^>]*>\s*<\/p>/gi, '')
}

/** 统一的正文预处理入口。 */
export function prepareDocHtml(html) {
  if (!html) return { html: '', shift: 0 }
  const leveled = levelHeadings(html)
  let out = wrapTables(wrapFigures(stripFootnoteBodies(leveled.html)))
  if (isDarkTheme()) out = paintSyntax(out)
  out = decorateTermsHtml(out)
  return { html: out, shift: leveled.shift }
}

/**
 * 书内习题会由 BookQuiz 交互卡片接管，正文里的原题与答案整段需要切掉，
 * 否则同一节会出现两遍题目、且答案提前暴露。
 * 标题层级在 prepareDocHtml 中已被上提，因此按实际 h1–h6 遍历；部分书写作「试题精选」。
 */
export function stripExerciseSection(html) {
  const headingRe = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi
  let hm
  while ((hm = headingRe.exec(html))) {
    const headingText = hm[2].replace(/<[^>]*>/g, '')
    if (/(?:试题|习题)精选/.test(headingText)) return html.slice(0, hm.index)
  }
  return html
}

const HEADING_PUNCT_RE = /[\s·．.、　]+/g
const MATH_MARK = '§'

/** 去掉行内公式后归一化文本：LaTeX 源码与 KaTeX 渲染结果逐字比对必然对不上，统一抽掉只留占位。 */
function titleKey(title) {
  return String(title || '')
    .replace(/\$\$[\s\S]*?\$\$/g, MATH_MARK)
    .replace(/\$[^$\n]*\$/g, MATH_MARK)
    .replace(/\*\*|__|`/g, '')
    .replace(HEADING_PUNCT_RE, '')
}

/** 剔除标题里的 KaTeX 输出（嵌套 span），每个公式位置留一个占位符与 titleKey 对齐。 */
function stripKatex(html) {
  let out = ''
  let i = 0
  const open = '<span class="katex'
  while (i < html.length) {
    const s = html.indexOf(open, i)
    if (s < 0) { out += html.slice(i); break }
    out += html.slice(i, s)
    const tagRe = /<\/?span\b[^>]*>/gi
    tagRe.lastIndex = s
    let depth = 0
    let end = -1
    let m
    while ((m = tagRe.exec(html))) {
      depth += m[0][1] === '/' ? -1 : 1
      if (depth === 0) { end = tagRe.lastIndex; break }
    }
    if (end < 0) { out += html.slice(s); break }
    out += MATH_MARK
    i = end
  }
  return out
}

function decodeBasicEntities(s) {
  return String(s || '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
}

function headingKey(inner) {
  return decodeBasicEntities(stripKatex(inner).replace(/<[^>]*>/g, '')).replace(HEADING_PUNCT_RE, '')
}

/** 按目录顺序给标题写入锚点 id；在 v-html 渲染前完成，避免渲染后时机竞争。 */
export function decorateHeadingIds(html, subs = []) {
  if (!html || !subs.length) return html
  const keys = subs.map(s => titleKey(s.title))
  let k = 0
  return html.replace(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi, (m, level, attrs, inner) => {
    if (k >= subs.length) return m
    const key = headingKey(inner)
    let hit = key && keys[k] === key ? k : -1
    // 目录里个别标题可能在正文被过滤或跳过，允许在紧随其后的几条里找对应项
    if (hit < 0 && key) {
      const limit = Math.min(subs.length, k + 4)
      for (let j = k + 1; j < limit; j++) {
        if (keys[j] === key) { hit = j; break }
      }
    }
    if (hit < 0) return m
    k = hit + 1
    const id = String(subs[hit].id || '').replace(/[&"<>]/g, ch => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[ch]))
    return `<h${level}${attrs} id="${id}">${inner}</h${level}>`
  })
}

/** 监听主题切换，回调里重新渲染正文。 */
export function watchTheme(cb) {
  const root = document.documentElement
  let last = root.dataset.theme
  const mo = new MutationObserver(() => {
    if (root.dataset.theme === last) return
    last = root.dataset.theme
    cb(last)
  })
  mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}
