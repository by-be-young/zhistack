// 主观题多档自评的统一档位：sessions（练习）与书内习题共用同一口径。
// 100% 为满分；60% 及以上计入“答对”，但主观题不参与成就，也不计入“做对题”任务。
export const SELF_LEVELS = [
  { pct: 0, label: '完全不会' },
  { pct: 20, label: '思路偏离' },
  { pct: 40, label: '部分正确' },
  { pct: 60, label: '基本正确' },
  { pct: 80, label: '较好' },
  { pct: 100, label: '完整正确 · 满分' }
]

export const SELF_PASS_PCT = 60

export function selfPctLabel(pct) {
  return SELF_LEVELS.find(l => l.pct === Number(pct))?.label || `自评 ${pct}%`
}

/** 兼容旧书内习题的 self-ok / self-ng 记录 */
export function selfPctOfItem(item) {
  if (!item) return null
  const n = Number(item.selfRatio)
  if (Number.isFinite(n)) return Math.round(Math.max(0, Math.min(1, n)) * 100)
  if (item.pick === 'self-ok') return 100
  if (item.pick === 'self-ng') return 0
  const m = /^self-(\d{1,3})$/.exec(String(item.pick || ''))
  if (m) return Math.max(0, Math.min(100, Number(m[1])))
  return null
}
