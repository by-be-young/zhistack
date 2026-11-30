
import test from 'node:test'
import assert from 'node:assert/strict'

const mem = new Map()
globalThis.localStorage = {
  getItem: k => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => { mem.set(k, String(v)) },
  removeItem: k => { mem.delete(k) },
  clear: () => mem.clear(),
  key: i => [...mem.keys()][i] ?? null,
  get length() { return mem.size }
}
globalThis.window = { dispatchEvent() {}, addEventListener() {}, removeEventListener() {} }

const time = await import('../src/core/time.js')
const grade = await import('../src/core/grade.js')
const paper = await import('../src/core/paper.js')
const search = await import('../src/core/search.js')
const record = await import('../src/core/record.js')
const archiveMod = await import('../src/storage/archive.js')
const data = await import('../src/data/index.js')
await data.loadPaperQuestions()
const { subjects, knowledge, allQuestions, questionById } = data

const DAY_MS = 86400000
const freshArchive = () => archiveMod.createArchive()
const sessionOf = (qids, answers = {}, selfGrades = {}, mode = 'mock') => ({
  id: `s-fuzz-${Math.random().toString(36).slice(2)}`,
  mode, qids, answers, selfGrades, startedAt: new Date().toISOString()
})

/* ============================== 批量/随机用例 ============================== */
function lcg(seed) {
  let s = seed >>> 0
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296)
}
const rnd = lcg(20261130)
const pickSome = (arr, n) => {
  const copy = [...arr]
  const out = []
  while (out.length < n && copy.length) out.push(copy.splice(Math.floor(rnd() * copy.length), 1)[0])
  return out
}
const wrongKeyOf = q => {
  if (q.type === 'judge') return q.answer.includes('T') ? ['F'] : ['T']
  const keys = (q.options || []).map(o => o.key)
  return keys.find(k => !q.answer.includes(k)) ? [keys.find(k => !q.answer.includes(k))] : []
}
const keysOf = q => {
  if (q.type === 'multiple') {
    const keys = (q.options || []).map(o => o.key)
    const n = Math.max(1, Math.floor(rnd() * 3))
    return rnd() < 0.5 ? [...q.answer] : pickSome(keys, n)
  }
  if (q.type === 'judge') return [...q.answer]
  return rnd() < 0.5 ? [...q.answer] : wrongKeyOf(q)
}

test('批量：2020–2030 每一天的周编号合法且同周一致', () => {
  const start = new Date(2020, 0, 1, 12)
  const end = new Date(2030, 11, 31, 12)
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12)
    const key = time.weekKey(day)
    const m = key.match(/^(\d{4})-W(\d{2})$/)
    assert.ok(m, key)
    assert.ok(Number(m[2]) >= 1 && Number(m[2]) <= 53, key)
    const offset = (day.getDay() + 6) % 7
    const monday = new Date(day)
    monday.setDate(day.getDate() - offset)
    assert.equal(time.weekKey(monday), key, `${day.toDateString()} 同周不一致`)
    const sunday = new Date(monday)
    sunday.setDate(monday.getDate() + 6)
    assert.equal(time.weekKey(sunday), key, `${sunday.toDateString()} 同周不一致`)
  }
})

test('批量：2026 每一天的 weekDays 从周一开始且包含当天', () => {
  for (let d = new Date(2026, 0, 1, 12); d.getFullYear() === 2026; d.setDate(d.getDate() + 1)) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12)
    const list = time.weekDays(day)
    assert.equal(list.length, 7)
    assert.equal(time.dayKey(day), list[(day.getDay() + 6) % 7])
    const first = new Date(list[0] + 'T12:00:00')
    assert.equal(first.getDay(), 1)
    for (let i = 1; i < list.length; i++) {
      const prev = new Date(list[i - 1] + 'T12:00:00')
      const cur = new Date(list[i] + 'T12:00:00')
      assert.equal(cur - prev, DAY_MS)
    }
  }
})

test('批量：daysSince 随机时刻与日键差一致', () => {
  const base = new Date(2026, 0, 1, 12)
  for (let i = 0; i < 1000; i++) {
    const t = new Date(base.getTime() + Math.floor(rnd() * 3650) * DAY_MS + Math.floor(rnd() * 24) * 3600000)
    const n = new Date(base.getTime() + Math.floor(rnd() * 3650) * DAY_MS + Math.floor(rnd() * 24) * 3600000)
    const keyT = time.dayKey(t)
    const keyN = time.dayKey(n)
    const expected = Math.max(0, Math.round((new Date(keyN + 'T12:00:00') - new Date(keyT + 'T12:00:00')) / DAY_MS))
    assert.equal(time.daysSince(t.toISOString(), n), expected, `${t.toISOString()} -> ${n.toISOString()}`)
  }
})

test('批量：200 组随机练习的判分不变量', () => {
  const pool = allQuestions
  for (let i = 0; i < 200; i++) {
    const n = 1 + Math.floor(rnd() * 20)
    const qs = pickSome(pool, n)
    const answers = {}
    const self = {}
    for (const q of qs) {
      if (q.type === 'subjective') {
        if (rnd() < 0.7) answers[q.id] = '作答'
        self[q.id] = rnd()
      } else if (rnd() < 0.85) {
        answers[q.id] = keysOf(q)
      }
    }
    const g = grade.gradeSession(sessionOf(qs.map(q => q.id), answers, self), { partialCredit: rnd() < 0.5 })
    assert.equal(g.total, n)
    assert.equal(g.items.length, n)
    assert.equal(g.correctCount, g.items.filter(x => x.correct).length)
    assert.equal(g.answered, g.items.filter(x => x.answered).length)
    assert.ok(g.score >= 0 && g.score <= 100)
    assert.ok(g.accuracy >= 0 && g.accuracy <= 100)
    assert.ok(g.rawPoints >= 0 && g.rawPoints <= g.totalPoints)
    assert.equal(Math.round((g.correctCount / n) * 100), g.accuracy)
  }
})

test('批量：100 组随机组卷的约束', () => {
  const subjectIds = subjects.map(s => s.id)
  for (let i = 0; i < 100; i++) {
    const subs = rnd() < 0.3 ? [] : pickSome(subjectIds, 1 + Math.floor(rnd() * 7))
    const n = 1 + Math.floor(rnd() * 60)
    const r = paper.buildPaper({ subjects: subs, count: n })
    assert.ok(r.qids.length <= n)
    assert.equal(new Set(r.qids).size, r.qids.length)
    assert.ok(r.qids.every(id => {
      const q = questionById[id]
      return q && !q.retired && !q.paperOnly && (!subs.length || subs.includes(q.subject))
    }))
    if (r.available >= n) {
      assert.equal(r.qids.length, n)
      assert.equal(r.shortage, false)
    }
  }
})

test('批量：随机 300 条检索都能命中自身标题', () => {
  for (let i = 0; i < 300; i++) {
    const k = knowledge[Math.floor(rnd() * knowledge.length)]
    const out = search.searchKnowledge(knowledge, k.title)
    assert.ok(out.some(x => x.item.id === k.id), `${k.id} ${k.title} 未命中`)
    const terms = search.tokenize(k.title)
    assert.ok(terms.length >= 1)
    for (const x of out) {
      const hay = `${x.item.title} ${x.item.gid || ''} ${(x.item.tags || []).join(' ')} ${x.item.summary || ''} ${(x.item.points || []).join(' ')}`.toLowerCase()
      assert.ok(terms.every(t => hay.includes(t)), x.item.id)
    }
  }
})

test('批量：100 条随机作答流后统计与错题自洽', () => {
  const a = freshArchive()
  for (let i = 0; i < 100; i++) {
    const n = 1 + Math.floor(rnd() * 5)
    const qs = pickSome(allQuestions, n)
    const answers = {}
    for (const q of qs) {
      if (q.type === 'subjective') answers[q.id] = rnd() < 0.7 ? '作答' : ''
      else if (rnd() < 0.8) answers[q.id] = keysOf(q)
    }
    const self = {}
    for (const q of qs) if (q.type === 'subjective') self[q.id] = rnd()
    const s = sessionOf(qs.map(q => q.id), answers, self)
    record.recordSession(a, s, grade.gradeSession(s))
  }
  assert.equal(a.sessions.length, 100)
  assert.ok(a.profile.points >= 0)
  assert.ok(a.profile.points <= 300 + 30 * 100 + 3 * 100 + 100)
  assert.equal(a.profile.totals.answered, a.sessions.reduce((n, s) => n + s.answered, 0))
  assert.equal(a.profile.totals.objectiveAnswered, a.sessions.reduce((n, s) => n + s.objectiveAnswered, 0))
  assert.equal(a.profile.totals.correct, a.sessions.reduce((n, s) => n + s.correct, 0))
  for (const [qid, mk] of Object.entries(a.mistakes)) {
    assert.ok(questionById[qid], qid)
    assert.ok(mk.count >= 1)
    assert.ok(['new', 'reviewing', 'mastered'].includes(mk.stage))
  }
})

