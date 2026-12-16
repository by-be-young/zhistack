import { reactive } from 'vue'

export const toasts = reactive([])
let seq = 0

/**
 * 顶部提示。
 * action: { label, fn } —— 给可逆操作挂一个「撤销」按钮；带 action 时默认停留更久。
 */
export function toast(text, type = 'info', ttl = 2400, action = null) {
  const id = ++seq
  toasts.push({ id, text, type, action })
  if (toasts.length > 3) toasts.shift()
  setTimeout(() => {
    const i = toasts.findIndex(t => t.id === id)
    if (i !== -1) toasts.splice(i, 1)
  }, action ? Math.max(ttl, 6000) : ttl)
}

export function dismissToast(id) {
  const i = toasts.findIndex(t => t.id === id)
  if (i !== -1) toasts.splice(i, 1)
}

export function runToastAction(t) {
  try { t.action?.fn?.() } finally { dismissToast(t.id) }
}