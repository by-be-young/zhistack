// 书内习题作答记录的本地存档：独立于主档案，键 zhizhan.bookquiz.v1
const KEY = 'zhizhan.bookquiz.v1'

function readAll() {
  try {
    const raw = localStorage.getItem(KEY)
    const data = raw ? JSON.parse(raw) : null
    if (data && data.v === 1 && data.books) return data
  } catch (e) { /* 损坏则重建 */ }
  return { v: 1, books: {} }
}

function writeAll(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch (e) {
    return false
  }
}

export function sectionItems(bookKey, sectionId) {
  const all = readAll()
  return (all.books?.[bookKey]?.[sectionId]?.items) || {}
}

export function record(bookKey, sectionId, qid, patch) {
  const all = readAll()
  const book = (all.books[bookKey] = all.books[bookKey] || {})
  const sec = (book[sectionId] = book[sectionId] || { items: {} })
  const prev = sec.items[qid] || { attempts: 0 }
  const now = new Date().toISOString()
  sec.items[qid] = {
    ...prev,
    ...patch,
    attempts: (prev.attempts || 0) + 1,
    firstAt: prev.firstAt || now,
    lastAt: now,
  }
  sec.updatedAt = now
  return { ok: writeAll(all), item: sec.items[qid] }
}

export function clearItem(bookKey, sectionId, qid) {
  const all = readAll()
  const items = all.books?.[bookKey]?.[sectionId]?.items
  if (items && items[qid]) {
    delete items[qid]
    return { ok: writeAll(all) }
  }
  return { ok: true }
}

export function resetSection(bookKey, sectionId) {  const all = readAll()
  if (all.books?.[bookKey]) {
    delete all.books[bookKey][sectionId]
    return { ok: writeAll(all) }
  }
  return { ok: true }
}

/** 判分：单选按等值，多选按集合完全相等 */
export function judge(question, pick) {
  const right = (question.answer || []).slice().sort().join('')
  const got = (Array.isArray(pick) ? pick : [pick]).filter(Boolean).slice().sort().join('')
  return right !== '' && right === got
}

/** 单空判分：与 judge 同口径（集合相等） */
export function judgeBlank(blank, pick) {
  const right = (blank?.answer || []).slice().sort().join('')
  const got = (Array.isArray(pick) ? pick : [pick]).filter(Boolean).slice().sort().join('')
  return right !== '' && right === got
}

/** 多空题判分：逐空判定，全部空都对才算整题对 */
export function judgeBlanks(question, state) {
  const blanks = question?.blanks || []
  const byBlank = {}
  for (const b of blanks) {
    byBlank[b.label] = judgeBlank(b, state?.[b.label]?.pick)
  }
  return { all: blanks.length > 0 && blanks.every(b => byBlank[b.label]), byBlank }
}

/** 各空 pick 按空序拼成一维数组，写入兼容字段 pick */
export function flattenBlanks(question, state) {
  const out = []
  for (const b of question?.blanks || []) {
    const pick = state?.[b.label]?.pick
    if (Array.isArray(pick)) out.push(...pick.filter(Boolean))
    else if (pick) out.push(pick)
  }
  return out
}

export function stats(questions, items) {
  let answered = 0, correct = 0, wrong = 0
  for (const q of questions) {
    const it = items[q.id]
    if (!it) continue
    answered += 1
    if (q.type === 'subjective') continue
    if (it.correct) correct += 1
    else wrong += 1
  }
  const gradable = questions.filter(q => q.type !== 'subjective').length
  return { answered, correct, wrong, total: questions.length, gradable, rate: gradable ? Math.round((correct / gradable) * 100) : 0 }
}
