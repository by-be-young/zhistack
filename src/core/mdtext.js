// 题干/解析文本的轻量整理：题库卡片用 RichText 渲染，不跑完整 markdown-it，
// 因此这里只做「不改变语义、只修排版」的预处理，书库阅读页与题库共用。

/**
 * 题干/解析来自书稿抽取，行间可能被插了空行；表格块内部不能有空行，
 * 表前需要一行空行，否则会被当成普通文字。
 */
export function tidyTables(text) {
  const out = []
  let inRow = false
  for (const raw of String(text || '').split('\n')) {
    const t = raw.trim()
    if (!t) {
      if (!inRow) out.push('')
      continue
    }
    if (t.startsWith('|')) {
      if (!inRow && out.length && out[out.length - 1].trim()) out.push('')
      out.push(t)
      inRow = true
    } else {
      if (inRow) {
        out.push('')
        inRow = false
      }
      out.push(raw)
    }
  }
  return out.join('\n')
}

/**
 * RichText 不解析引用块与列表标记，题卡里会把 `>`、`-` 原样显示出来。
 * 题库入池前把这两种行内标记降级成普通文字（引用去 `>`、列表项改 `·`），
 * 标题与代码围栏不动。
 */
export function flattenBlockMarks(text) {
  return String(text || '')
    .split('\n')
    .map(line => line.replace(/^>\s?/, '').replace(/^(\s*)[-*]\s+/, '$1· '))
    .join('\n')
}

/** RichText 不认单星号斜体，图题 `*图3.x …*` 会原样带星号；这里只去掉成行的星号，保留题注文字。 */
export function stripStandaloneItalic(text) {
  return String(text || '')
    .split('\n')
    .map(line => {
      const m = /^\s*\*([^*\n]+)\*\s*$/.exec(line)
      return m ? m[1] : line
    })
    .join('\n')
}

/** 题库文本统一入口：先降级块级标记，再修表格间距。 */
export function prepareQuizText(text) {
  return tidyTables(stripStandaloneItalic(flattenBlockMarks(text))).trim()
}
