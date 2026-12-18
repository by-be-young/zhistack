// markdown-it 数学公式插件：行内 `$…$`、行间 `$$…$$` → KaTeX。
// 只在书目声明 text.math 时生效（env.math = true），避免影响其他书稿里作为纯文本的 `$`。
import katex from 'katex'

function renderMath(src, display) {
  try {
    return katex.renderToString(src, {
      displayMode: display,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
      output: 'html'
    })
  } catch {
    const safe = String(src).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    return `<code class="math-raw">${safe}</code>`
  }
}

function mathInline(state, silent) {
  if (!state.env || !state.env.math) return false
  const src = state.src
  const pos = state.pos
  if (src.charCodeAt(pos) !== 0x24) return false
  const max = state.posMax

  // 行间公式 $$…$$
  if (pos + 1 < max && src.charCodeAt(pos + 1) === 0x24) {
    let i = pos + 2
    let end = -1
    while (i + 1 < max) {
      const c = src.charCodeAt(i)
      if (c === 0x5c) { i += 2; continue }
      if (c === 0x24 && src.charCodeAt(i + 1) === 0x24) { end = i; break }
      i += 1
    }
    if (end < 0 || end === pos + 2) return false
    if (!silent) {
      const token = state.push('math_inline', '', 0)
      token.markup = '$$'
      token.content = src.slice(pos + 2, end)
      token.meta = { display: true }
    }
    state.pos = end + 2
    return true
  }

  // 行内公式 $…$（不跨空行）
  let i = pos + 1
  let end = -1
  while (i < max) {
    const c = src.charCodeAt(i)
    if (c === 0x5c) { i += 2; continue }
    if (c === 0x0a && i + 1 < max && src.charCodeAt(i + 1) === 0x0a) break
    if (c === 0x24) { end = i; break }
    i += 1
  }
  if (end < 0 || end === pos + 1 || src.slice(pos + 1, end).trim() === '') return false
  if (!silent) {
    const token = state.push('math_inline', '', 0)
    token.markup = '$'
    token.content = src.slice(pos + 1, end)
    token.meta = { display: false }
  }
  state.pos = end + 1
  return true
}

export function mathPlugin(md) {
  md.inline.ruler.after('escape', 'math_inline', mathInline)
  md.renderer.rules.math_inline = (tokens, idx) => {
    const t = tokens[idx]
    return renderMath(t.content, !!(t.meta && t.meta.display))
  }
}