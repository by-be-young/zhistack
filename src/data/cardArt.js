// 卡面资源索引：文件名在构建时由 Vite 哈希，页面只加载当前可见的尺寸。
// 360w 用于卡册网格，600w 用于单抽结果与大图；每个主题各自一套。
const files = import.meta.glob('../assets/cardart/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})

export const cardArt = {
  light: { thumb: {}, large: {} },
  dark: { thumb: {}, large: {} }
}

for (const [path, url] of Object.entries(files)) {
  const m = path.match(/cardart\/(light|dark)\/(thumb|large)\/(.+)\.webp$/)
  if (!m) continue
  cardArt[m[1]][m[2]][m[3]] = url
}

export function cardArtFor(theme, id, size = 'thumb') {
  return cardArt[theme]?.[size]?.[id] || ''
}

export function cardArtSrcSet(theme, id) {
  const thumb = cardArtFor(theme, id, 'thumb')
  const large = cardArtFor(theme, id, 'large')
  if (!thumb || !large) return ''
  return `${thumb} 360w, ${large} 600w`
}
