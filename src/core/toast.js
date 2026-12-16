import { reactive } from 'vue'

export const toasts = reactive([])
let seq = 0

function removeToast(id) {
  const i = toasts.findIndex(t => t.id === id)
  if (i === -1) return
  const t = toasts[i]
  if (t.timer) clearTimeout(t.timer)
  toasts.splice(i, 1)
}

function startTimer(t) {
  t.startedAt = Date.now()
  t.timer = setTimeout(() => removeToast(t.id), Math.max(0, t.remaining))
}

/**
 * 顶部提示。
 * action: { label, fn } —— 给可逆操作挂一个「撤销」按钮；带 action 时默认停留更久。
 * 悬停可暂停倒计时（由 ToastHost 调用 pauseToast / resumeToast）。
 */
export function toast(text, type = 'info', ttl = 2400, action = null) {
  const id = ++seq
  const total = action ? Math.max(ttl, 6000) : ttl
  const t = { id, text, type, action, ttl: total, remaining: total, startedAt: 0, timer: null, paused: false }
  toasts.push(t)
  if (toasts.length > 3) removeToast(toasts[0].id)
  startTimer(t)
  return id
}

export function pauseToast(t) {
  if (!t || t.paused || !t.timer) return
  clearTimeout(t.timer)
  t.timer = null
  t.remaining = Math.max(0, t.remaining - (Date.now() - t.startedAt))
  t.paused = true
}

export function resumeToast(t) {
  if (!t || !t.paused) return
  t.paused = false
  startTimer(t)
}

export function dismissToast(id) {
  removeToast(id)
}

export function runToastAction(t) {
  try { t.action?.fn?.() } finally { dismissToast(t.id) }
}