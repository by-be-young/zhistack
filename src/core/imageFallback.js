// 全局图片兜底：v-html 里的题图、读本插图、资料配图加载失败时，
// 用一行可读提示替代空白，避免用户以为正文缺失。题卡内部另有“重试原图”。
const installed = new Set()

export function installImageFallback() {
  if (installed.has('global')) return
  installed.add('global')
  document.addEventListener('error', event => {
    const img = event.target
    if (!img || img.tagName !== 'IMG') return
    if (img.dataset.localFallback) return
    if (img.dataset.fallbackApplied) return
    img.dataset.fallbackApplied = '1'
    img.classList.add('img-broken')
    const parent = img.parentElement
    if (!parent || parent.querySelector('.img-fallback-note')) return
    const note = document.createElement('span')
    note.className = 'img-fallback-note'
    note.textContent = '图片加载失败，可稍后刷新重试'
    parent.insertBefore(note, img.nextSibling)
  }, true)
}
