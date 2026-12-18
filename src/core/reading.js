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

/** 按目录顺序给标题写入锚点 id；在 v-html 渲染前完成，避免渲染后时机竞争。 */
export function decorateHeadingIds(html, subs = []) {
  if (!html || !subs.length) return html
  let k = 0
  return html.replace(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi, (m, level, attrs, inner) => {
    if (k >= subs.length) return m
    const text = inner.replace(/<[^>]*>/g, '')
    if (text.replace(/[\s·．.、　]+/g, '') !== String(subs[k].title || '').replace(/[\s·．.、　]+/g, '')) return m
    const id = String(subs[k].id || '').replace(/[&"<>]/g, ch => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[ch]))
    k += 1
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
