// 今日复习队列：错题优先，再补薄弱考点，最后用近期未练的站内题兜底。
// 只负责给出题目 id；是否包含原卷题由调用方在开始前按需加载题目内容。
import { questions, questionsByKnowledge } from '../data/index.js'
import { diagnose } from './diagnose.js'

function mistakePriority(a, b) {
  const stage = (a.stage === 'new' ? 0 : 1) - (b.stage === 'new' ? 0 : 1)
  if (stage) return stage
  if ((b.count || 0) !== (a.count || 0)) return (b.count || 0) - (a.count || 0)
  return String(a.lastAt || '').localeCompare(String(b.lastAt || ''))
}

export function buildReviewQueue(archive, limit = 10, now = new Date()) {
  const size = Math.max(1, Number(limit) || 10)
  const out = []
  const seen = new Set()
  const push = qid => {
    if (!qid || seen.has(qid) || out.length >= size) return
    seen.add(qid)
    out.push(qid)
  }

  const mistakes = Object.values(archive.mistakes || {})
    .filter(m => m && m.stage !== 'mastered' && m.qid)
    .sort(mistakePriority)
  for (const m of mistakes) push(m.qid)

  if (out.length < size) {
    const d = diagnose(archive)
    if (!d.coldStart) {
      for (const row of d.items) {
        const pool = (questionsByKnowledge[row.knowledge.id] || []).filter(q => !q.retired)
        // 每个薄弱考点先取一道，第二轮再补第二道，避免同一考点霸屏。
        if (pool[0]) push(pool[0].id)
        if (out.length >= size) break
      }
      if (out.length < size) {
        for (const row of d.items) {
          const pool = (questionsByKnowledge[row.knowledge.id] || []).filter(q => !q.retired)
          if (pool[1]) push(pool[1].id)
          if (out.length >= size) break
        }
      }
    }
  }

  if (out.length < size) {
    const active = questions.filter(q => !q.retired)
    const offset = Math.floor(now.getTime() / 86400000) % Math.max(1, active.length)
    for (let i = 0; i < active.length && out.length < size; i++) {
      push(active[(i + offset) % active.length].id)
    }
  }

  return out
}
