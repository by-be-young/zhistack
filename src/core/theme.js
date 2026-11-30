import { ref } from 'vue'
import { archive } from '../storage/archive.js'

// 卡面主题跟站点主题同源，但独立成响应式值，避免每个卡面各自监听系统主题。
const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: light)') : null

function resolveTheme() {
  const mode = archive.settings?.theme || 'light'
  const dark = mode === 'dark' || (mode === 'system' && !mq?.matches)
  return dark ? 'dark' : 'light'
}

export const cardTheme = ref(resolveTheme())

export function syncCardTheme() {
  cardTheme.value = resolveTheme()
}
