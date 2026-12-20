// 核心逻辑用例集：时间口径、判分、组卷、错题状态机、积分、任务、抽卡、
// 掌握度、诊断、检索、统计、书内习题、存档导入导出与数据完整性。
// 运行：node --test scripts/test-core.mjs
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

const data = await import('../src/data/index.js')
const time = await import('../src/core/time.js')
const grade = await import('../src/core/grade.js')
const paper = await import('../src/core/paper.js')
const mastery = await import('../src/core/mastery.js')
const diagnose = await import('../src/core/diagnose.js')
const search = await import('../src/core/search.js')
const stats = await import('../src/core/stats.js')
const points = await import('../src/core/points.js')
const gacha = await import('../src/core/gacha.js')
const tasks = await import('../src/core/tasks.js')
const record = await import('../src/core/record.js')
const bookquiz = await import('../src/core/bookquiz.js')
const selfGrade = await import('../src/core/selfGrade.js')
const reading = await import('../src/core/reading.js')
const terms = await import('../src/core/terms.js')
const libraryMod = await import('../src/core/library.js')
const archiveMod = await import('../src/storage/archive.js')
const practiceMod = await import('../src/stores/practice.js')
const practiceStore = practiceMod.practice

await data.loadPaperQuestions()

const {
  subjects, knowledge, knowledgeById, questions, allQuestions, questionById,
  papers, paperById, cards, cardsBySubject, dailyTasks, weeklyTasks, achievementDefs
} = data

const today = time.dayKey()
const now = new Date()
const day = 86400000
const atLocal = (d, h = 12) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, 0, 0)
const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1)
const daysAgo = n => { const d = new Date(now); d.setDate(now.getDate() - n); return d }

function freshArchive() {
  return archiveMod.createArchive()
}

function sessionOf(qids, answers = {}, selfGrades = {}, mode = 'mock') {
  return {
    id: `s-test-${Math.random().toString(36).slice(2)}`,
    mode,
    qids,
    answers,
    selfGrades,
    startedAt: new Date().toISOString()
  }
}

/* ============================== 时间口径 ============================== */
test('时间：04:00 日界', () => {
  const d1 = atLocal(now, 3); d1.setMinutes(59)
  const d2 = atLocal(now, 4)
  assert.equal(time.dayKey(d1), time.dayKey(daysAgo(1)))
  assert.equal(time.dayKey(d2), time.dayKey(now))
})

test('时间：weekKey 跨年 ISO 周', () => {
  const cases = [
    [new Date(2026, 0, 1, 12), '2026-W01'],
    [new Date(2026, 0, 4, 12), '2026-W01'],
    [new Date(2026, 0, 5, 12), '2026-W02'],
    [new Date(2025, 11, 28, 12), '2025-W52'],
    [new Date(2025, 11, 29, 12), '2026-W01'],
    [new Date(2025, 11, 31, 12), '2026-W01'],
    [new Date(2024, 11, 30, 12), '2025-W01'],
    [new Date(2027, 0, 1, 12), '2026-W53'],
    [new Date(2023, 0, 1, 12), '2022-W52'],
    [new Date(2026, 10, 30, 12), '2026-W49']
  ]
  for (const [d, want] of cases) assert.equal(time.weekKey(d), want, d.toDateString())
})

test('时间：weekDays 必须从本周一 00:00 起算并返回真实的日键', () => {
  const nowNoon = atLocal(now, 12)
  const list = time.weekDays(nowNoon)
  assert.equal(list.length, 7)
  const monday = new Date(nowNoon)
  const offset = (monday.getDay() + 6) % 7
  monday.setDate(monday.getDate() - offset)
  assert.equal(list[0], `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`)
  assert.equal(new Date(list[0] + 'T12:00:00').getDay(), 1)
  assert.equal(new Date(list[6] + 'T12:00:00').getDay(), 0)
  assert.ok(list.includes(time.dayKey(nowNoon)))
})

test('时间：daysSince 按日界计算整日差', () => {
  const nowMorning = atLocal(now, 5)
  const yesterdayLate = atLocal(yesterday, 23)
  assert.equal(time.daysSince(yesterdayLate.toISOString(), nowMorning), 1)
  const todayEarly = atLocal(now, 3)
  assert.equal(time.daysSince(todayEarly.toISOString(), nowMorning), 1)
  assert.equal(time.daysSince(atLocal(now, 5).toISOString(), nowMorning), 0)
  assert.equal(time.daysSince(null, nowMorning), 999)
  assert.equal(time.daysSince('not-a-date', nowMorning), 999)
})

test('时间：clock / 日期格式', () => {
  assert.equal(time.secondsToClock(0), '00:00')
  assert.equal(time.secondsToClock(-5), '00:00')
  assert.equal(time.secondsToClock(61), '01:01')
  assert.equal(time.secondsToClock(3600), '60:00')
  assert.equal(time.formatDate('bad'), '—')
  assert.equal(time.formatDateTime(null), '—')
  assert.match(time.formatDate(now.toISOString()), /^\d{4}-\d{2}-\d{2}$/)
})

/* ============================== 判分 ============================== */
test('判分：单选 / 多选 / 判断', () => {
  const single = questionById['q-ds-001']
  const multi = questions.find(q => q.type === 'multiple')
  const judge = questions.find(q => q.type === 'judge')
  assert.equal(grade.isCorrect(single, single.answer), true)
  assert.equal(grade.isCorrect(single, ['D']), false)
  assert.equal(grade.isCorrect(single, []), false)
  assert.equal(grade.isCorrect(multi, [...multi.answer].reverse()), true)
  assert.equal(grade.isCorrect(multi, multi.answer.slice(0, -1)), false)
  assert.equal(grade.isCorrect(judge, judge.answer), true)
  assert.equal(grade.isCorrect(judge, ['X']), false)
  const sub = { type: 'subjective', answer: [] }
  assert.equal(grade.isCorrect(sub, ['A']), false)
})

test('判分：多选漏选半分与关闭半分', () => {
  const multi = questions.find(q => q.type === 'multiple' && q.answer.length >= 3)
  const subset = multi.answer.slice(0, 2)
  assert.equal(grade.partialScore(multi, subset, true), 0.5)
  assert.equal(grade.partialScore(multi, subset, false), 0)
  assert.equal(grade.partialScore(multi, multi.answer, true), 1)
  assert.equal(grade.partialScore(multi, [], true), 0)
  assert.equal(grade.partialScore({ ...multi, type: 'single' }, subset, true), 0)
})

test('判分：主观题按自评比例计分，60% 计对', () => {
  const sub = allQuestions.find(q => q.type === 'subjective')
  const s = sessionOf([sub.id], { [sub.id]: '我的作答' }, { [sub.id]: 0.7 })
  const g = grade.gradeSession(s)
  const it = g.items[0]
  assert.equal(it.type, 'subjective')
  assert.equal(it.correct, true)
  assert.equal(it.score, 0.7)
  assert.equal(it.points, Math.round((sub.score || 1) * 0.7 * 10) / 10)
  assert.equal(it.answered, true)
  assert.equal(g.total, 1)
  assert.equal(g.answered, 1)
  assert.equal(g.accuracy, 100)
  const g2 = grade.gradeSession(sessionOf([sub.id], { [sub.id]: 'x' }, { [sub.id]: 0.59 }))
  assert.equal(g2.items[0].correct, false)
  assert.equal(g2.items[0].points, Math.round((sub.score || 1) * 0.59 * 10) / 10)
})

test('判分：未作答的主观题即使自评满分也按 0 分、未答处理', () => {
  const sub = allQuestions.find(q => q.type === 'subjective')
  const g = grade.gradeSession(sessionOf([sub.id], {}, { [sub.id]: 1 }))
  assert.equal(g.items[0].answered, false)
  assert.equal(g.items[0].correct, false)
  assert.equal(g.items[0].points, 0)
  assert.equal(g.items[0].selfRatio, 0)
  assert.equal(g.answered, 0)
})

test('判分：主观题最高档 100% 计满分，档位口径统一', () => {
  const sub = allQuestions.find(q => q.type === 'subjective')
  const g = grade.gradeSession(sessionOf([sub.id], { [sub.id]: '完整作答' }, { [sub.id]: 1 }))
  assert.equal(g.items[0].correct, true)
  assert.equal(g.items[0].points, sub.score || 1)
  assert.equal(g.score, 100)
  assert.deepEqual(selfGrade.SELF_LEVELS.map(l => l.pct), [0, 20, 40, 60, 80, 100])
  assert.equal(selfGrade.selfPctOfItem({ pick: 'self-ok' }), 100)
  assert.equal(selfGrade.selfPctOfItem({ pick: 'self-ng' }), 0)
  assert.equal(selfGrade.selfPctOfItem({ selfRatio: 0.6 }), 60)
})

test('判分：空会话、缺题与总分百分比', () => {
  const empty = grade.gradeSession({ qids: [] })
  assert.equal(empty.total, 0)
  assert.equal(empty.score, 0)
  assert.equal(empty.accuracy, 0)
  const q1 = questions[0], q2 = questions[1]
  const s = sessionOf([q1.id, q2.id, 'q-not-exist'], { [q1.id]: q1.answer })
  const g = grade.gradeSession(s)
  assert.equal(g.total, 3)
  assert.equal(g.answered, 1)
  assert.equal(g.items[2].type, 'single')
  assert.equal(g.items[2].points, 0)
  assert.ok(g.score >= 0 && g.score <= 100)
  assert.deepEqual(Object.keys(grade.subjectBreakdown(g.items)).sort(), [q1.subject].sort())
})

test('判分：满分与部分得分都不会超过 100', () => {
  const qs = questions.slice(0, 10)
  const answers = Object.fromEntries(qs.map(q => [q.id, q.answer]))
  const g = grade.gradeSession(sessionOf(qs.map(q => q.id), answers))
  assert.equal(g.score, 100)
  assert.equal(g.accuracy, 100)
  const partial = Object.fromEntries(qs.slice(0, 5).map(q => [q.id, q.answer]))
  const g2 = grade.gradeSession(sessionOf(qs.map(q => q.id), partial))
  assert.equal(g2.accuracy, 50)
  assert.ok(g2.score < 100)
})

/* ============================== 组卷 ============================== */
test('组卷：数量、去重与范围', () => {
  const r = paper.buildPaper({ subjects: ['ds'], count: 5 })
  assert.equal(r.qids.length, 5)
  assert.equal(new Set(r.qids).size, 5)
  assert.ok(r.qids.every(id => questionById[id].subject === 'ds'))
  assert.equal(r.shortage, false)
})

test('组卷：排除 paperOnly / retired', () => {
  for (let i = 0; i < 5; i++) {
    const r = paper.buildPaper({ count: 30 })
    assert.ok(r.qids.every(id => !questionById[id].paperOnly && !questionById[id].retired))
  }
})

test('组卷：可选加入原卷题，默认不加入', () => {
  const base = paper.availableCount({ subjects: ['ds'] })
  const withPaper = paper.availableCount({ subjects: ['ds'], includePaper: true })
  assert.ok(withPaper > base, '开启后题池应大于仅站内题')
  const r = paper.buildPaper({ subjects: ['ds'], count: 100, includePaper: true })
  assert.ok(r.qids.some(id => questionById[id]?.paperOnly), '应抽到原卷题')
  const r2 = paper.buildPaper({ subjects: ['ds'], count: 100 })
  assert.ok(r2.qids.every(id => !questionById[id]?.paperOnly), '默认不抽原卷题')
})

test('组卷：知识点占比不超过 30%（四桶以上）', () => {
  for (let i = 0; i < 5; i++) {
    const r = paper.buildPaper({ count: 20 })
    const counts = {}
    for (const id of r.qids) {
      const kid = questionById[id].knowledgeId
      counts[kid] = (counts[kid] || 0) + 1
    }
    const max = Math.max(...Object.values(counts))
    assert.ok(max <= 6, `max ${max} > 6`)
  }
})

test('组卷：近期题优先避开', () => {
  const all = paper.buildPaper({ count: 10 })
  const r = paper.buildPaper({ count: 10, recentQids: all.qids })
  assert.equal(r.qids.filter(id => all.qids.includes(id)).length, 0)
})

test('组卷：knowledgeIds / year / chapter 过滤', () => {
  const kid = questions[0].knowledgeId
  const r = paper.buildPaper({ knowledgeIds: [kid], count: 10 })
  assert.ok(r.qids.every(id => questionById[id].knowledgeId === kid))
  const year = questions[0].year
  if (year) {
    const y = paper.buildPaper({ year, count: 5 })
    assert.ok(y.qids.every(id => questionById[id].year === year))
  }
  const chapter = knowledgeById[kid].chapterId
  const c = paper.buildPaper({ chapter, count: 5 })
  assert.ok(c.qids.every(id => (knowledgeById[questionById[id].knowledgeId]?.chapterId || '').startsWith(chapter)))
})

test('组卷：空池与不足提示', () => {
  const empty = paper.buildPaper({ subjects: ['nope'], count: 5 })
  assert.deepEqual(empty.qids, [])
  assert.equal(empty.reason, 'empty')
  const kid = questions[0].knowledgeId
  const small = paper.buildPaper({ knowledgeIds: [kid], count: 999 })
  assert.equal(small.shortage, true)
  assert.ok(small.qids.length < 999)
})

test('组卷：availableCount 与可抽题池一致', () => {
  const all = paper.availableCount({})
  assert.ok(all > 0)
  const ds = paper.availableCount({ subjects: ['ds'] })
  assert.equal(ds, questions.filter(q => !q.retired && !q.paperOnly && q.subject === 'ds').length)
})

/* ============================== 积分 ============================== */
test('积分：每日上限与去重', () => {
  const a = freshArchive()
  const first = points.award(a, 'test', 250)
  assert.equal(first, 250)
  const second = points.award(a, 'test', 100)
  assert.equal(second, 50, '每日上限 300，只补发 50')
  assert.equal(a.profile.points, 300)
  assert.equal(a.profile.dailyPoints.value, 300)
  const third = points.award(a, 'test', 10)
  assert.equal(third, 0)
  let total = 0
  for (let i = 0; i < 40; i++) total += points.award(a, 'test', 20, '', { dedupeKey: `x:${i}` })
  assert.equal(total, 0)
  assert.equal(a.profile.points, 300)
})

test('积分：跨日重置每日额度、里程碑不限额度', () => {
  const a = freshArchive()
  a.profile.dailyPoints = { date: '2000-01-01', value: 300 }
  assert.equal(points.award(a, 'test', 50), 50)
  assert.equal(a.profile.dailyPoints.date, today)
  assert.equal(a.profile.dailyPoints.value, 50)
  const b = freshArchive()
  b.profile.dailyPoints = { date: today, value: 300 }
  assert.equal(points.award(b, 'milestone', 50, '', { capped: false }), 50)
})

test('积分：扣除与等级', () => {
  const a = freshArchive()
  a.profile.points = 100
  assert.equal(points.spend(a, 'gacha', 60), true)
  assert.equal(a.profile.points, 40)
  assert.equal(points.spend(a, 'gacha', 60), false)
  assert.equal(a.profile.points, 40)
  assert.equal(points.levelOf(0).level, 1)
  assert.equal(points.levelOf(299).level, 1)
  assert.equal(points.levelOf(300).level, 2)
  assert.equal(points.levelOf(10000).level, 8)
  assert.equal(points.levelOf(99999).next, null)
  assert.equal(points.levelOf(300).progress, 0)
})

/* ============================== 抽卡 ============================== */
test('抽卡：积分不足不扣分', () => {
  const a = freshArchive()
  a.profile.points = 10
  const r = gacha.pull(a, 1)
  assert.equal(r.ok, false)
  assert.equal(r.reason, 'points')
  assert.equal(a.profile.points, 10)
})

test('抽卡：扣费、结果、保底与并集', () => {
  const a = freshArchive()
  a.profile.points = 1000
  const r = gacha.pull(a, 10)
  assert.equal(r.ok, true)
  assert.equal(r.results.length, 10)
  assert.equal(a.profile.points, 1000 - 540)
  assert.ok(r.results.every(x => ['N', 'R', 'SR', 'SSR'].includes(x.rarity)))
  assert.ok(r.results.some(x => x.rarity !== 'N'), '十连至少一张非 N')
  assert.ok(a.cards.history.length === 10)
})

test('抽卡：90 抽保底 SSR', () => {
  const original = Math.random
  Math.random = () => 0.99
  try {
    const a = freshArchive()
    a.profile.points = 10000
    a.cards.pitySsr = 89
    const r = gacha.pull(a, 1)
    assert.equal(r.ok, true)
    assert.equal(r.results[0].rarity, 'SSR')
    assert.equal(r.results[0].forcedSsr, true)
    assert.equal(a.cards.pitySsr, 0)
  } finally { Math.random = original }
})

test('抽卡：十连末位 R 保底', () => {
  const original = Math.random
  Math.random = () => 0.999999
  try {
    const a = freshArchive()
    a.profile.points = 10000
    const r = gacha.pull(a, 10)
    assert.equal(r.ok, true)
    assert.equal(r.results[9].rarity, 'R')
    assert.equal(r.results[9].forcedR, true)
  } finally { Math.random = original }
})

test('抽卡：重复卡转碎片，满 SR 加赠', () => {
  const a = freshArchive()
  a.profile.points = 10000
  a.cards.owned = Object.fromEntries(cards.map(c => [c.id, { count: 1, firstAt: new Date().toISOString() }]))
  const before = a.cards.shards
  const r = gacha.pull(a, 10)
  assert.ok(r.results.every(x => x.dup === true))
  assert.ok(a.cards.shards > before)
})

test('抽卡：碎片兑换约束', () => {
  const a = freshArchive()
  const n = cards.find(c => c.rarity === 'N')
  const sr = cards.find(c => c.rarity === 'SR')
  a.cards.shards = 0
  assert.equal(gacha.exchangeCard(a, n.id).reason, 'shards')
  a.cards.shards = 1000
  assert.equal(gacha.exchangeCard(a, sr.id).reason, 'rarity')
  assert.equal(gacha.exchangeCard(a, n.id).ok, true)
  assert.equal(gacha.exchangeCard(a, n.id).reason, 'owned')
  const stamps = gacha.stampStates(a.cards.owned)
  assert.equal(stamps.length, subjects.length)
})

/* ============================== 任务 ============================== */
test('任务：日/周周期重置', () => {
  const a = freshArchive()
  a.tasks.daily = { date: '2000-01-01', items: { 't-daily-answered': { progress: 9, claimed: true } }, bonus: true }
  a.tasks.weekly = { week: '2000-W01', items: { 't-week-answered': { progress: 70, claimed: true } } }
  tasks.ensurePeriods(a)
  assert.equal(a.tasks.daily.date, today)
  assert.equal(a.tasks.daily.items['t-daily-answered'].progress, 0)
  assert.equal(a.tasks.daily.items['t-daily-answered'].claimed, false)
  assert.equal(a.tasks.weekly.items['t-week-answered'].progress, 0)
})

test('任务：进度封顶、领取校验与全清奖励', () => {
  const a = freshArchive()
  tasks.ensurePeriods(a)
  tasks.bump(a, 'answered', 100)
  const answered = a.tasks.daily.items['t-daily-answered']
  assert.equal(answered.progress, dailyTasks.find(t => t.id === 't-daily-answered').target)
  const bad = tasks.claim(a, 't-daily-correct')
  assert.equal(bad.ok, false)
  assert.equal(bad.reason, 'progress')
  const before = a.profile.points
  const ok = tasks.claim(a, 't-daily-answered')
  assert.equal(ok.ok, true)
  assert.ok(a.profile.points > before)
  assert.equal(tasks.claim(a, 't-daily-answered').reason, 'claimed')
  for (const t of dailyTasks) {
    if (t.id === 't-daily-answered') continue
    const state = a.tasks.daily.items[t.id]
    state.progress = t.target
    const r = tasks.claim(a, t.id)
    assert.equal(r.ok, true)
  }
  assert.equal(a.tasks.daily.bonus, true)
})

test('任务：成就解锁一次且不重复奖励', () => {
  const a = freshArchive()
  a.profile.totals.answered = 100
  a.profile.totals.sessions = 1
  const first = tasks.checkAchievements(a)
  const ids = first.map(x => x.id)
  assert.ok(ids.includes('a-first-paper'))
  assert.ok(ids.includes('a-100-questions'))
  const again = tasks.checkAchievements(a)
  assert.equal(again.length, 0)
})

test('任务：每周打卡进度基于本周有答题的天数', () => {
  const a = freshArchive()
  tasks.ensurePeriods(a)
  const days = time.weekDays(atLocal(now, 12))
  for (const k of days.slice(0, 3)) a.daily[k] = { answered: 1, correct: 1, seconds: 0 }
  tasks.ensurePeriods(a)
  assert.ok(a.tasks.weekly.items['t-week-streak'].progress >= 3)
})

/* ============================== 掌握度与诊断 ============================== */
test('掌握度：空数据、手动标记、范围', () => {
  assert.equal(mastery.computeMastery({}).mastery, null)
  const weak = mastery.computeMastery({ attempts: 5, correct: 1, views: 0, lastAt: new Date().toISOString() }, { open: 2 })
  const firm = mastery.computeMastery({ attempts: 5, correct: 5, views: 0, lastAt: new Date().toISOString() }, { open: 0 })
  assert.ok(firm.mastery > weak.mastery)
  assert.ok(weak.mastery >= 1 && firm.mastery <= 100)
  assert.equal(mastery.computeMastery({ attempts: 2, correct: 2, views: 1, lastAt: new Date().toISOString(), manual: 'review' }).label, '需复习')
  assert.equal(mastery.computeMastery({ attempts: 2, correct: 2, views: 1, lastAt: new Date().toISOString(), manual: 'mastered' }).label, '手动掌握')
})

test('掌握度：近因衰减与错题惩罚', () => {
  const statsBase = { attempts: 6, correct: 4, views: 2 }
  const recent = mastery.computeMastery({ ...statsBase, lastAt: atLocal(now, 12).toISOString() }, { open: 0 })
  const stale = mastery.computeMastery({ ...statsBase, lastAt: atLocal(daysAgo(90), 12).toISOString() }, { open: 0 })
  assert.ok(recent.mastery > stale.mastery)
  const withMistakes = mastery.computeMastery({ ...statsBase, lastAt: atLocal(now, 12).toISOString() }, { open: 3 })
  assert.ok(withMistakes.parts.mistakes < 100)
})

test('诊断：冷启动与薄弱排序', () => {
  const a = freshArchive()
  const cold = diagnose.diagnose(a)
  assert.equal(cold.coldStart, true)
  assert.equal(cold.items.length, 0)
  assert.ok(diagnose.coldStartPath().length >= 1)
  const k = knowledge[0]
  a.knowledge[k.id] = { attempts: 4, correct: 1, views: 1, lastAt: new Date().toISOString(), manual: null }
  a.mistakes[questions.find(q => q.knowledgeId === k.id).id] = { qid: questions.find(q => q.knowledgeId === k.id).id, knowledgeId: k.id, stage: 'new', count: 1 }
  const d = diagnose.diagnose(a)
  assert.equal(d.coldStart, false)
  assert.ok(d.items.length >= 1)
  assert.equal(d.items[0].knowledge.id, k.id)
})

test('诊断：科目聚合与理由', () => {
  const a = freshArchive()
  const k = knowledge[0]
  a.knowledge[k.id] = { attempts: 4, correct: 1, views: 1, lastAt: atLocal(daysAgo(30), 12).toISOString(), manual: null }
  const agg = diagnose.subjectStats(a)
  assert.equal(Object.keys(agg).length, subjects.length)
  assert.equal(agg[k.subject].attempts, 4)
  assert.ok(agg[k.subject].mastery != null)
  const reasons = diagnose.reasonList(k, a.knowledge[k.id], { pool: 3 })
  assert.ok(reasons.length >= 2)
})

/* ============================== 检索 ============================== */
test('检索：分词、缺失命中与加权', () => {
  assert.deepEqual(search.tokenize('TLB，缓存 / 页表'), ['tlb', '缓存', '页表'])
  assert.deepEqual(search.tokenize(''), [])
  const all = search.searchKnowledge(knowledge, '')
  assert.equal(all.length, knowledge.length)
  const hit = search.searchKnowledge(knowledge, 'tlb')
  assert.ok(hit.length > 0)
  assert.ok(hit.every(x => (x.item.title + x.item.tags?.join('') + x.item.summary + x.item.points?.join('') + x.item.gid).toLowerCase().includes('tlb')))
  const titleOnly = search.searchKnowledge(knowledge, knowledge[0].title)
  assert.equal(titleOnly[0].item.id, knowledge[0].id)
})

test('检索：科目/难度/章节过滤', () => {
  const k = knowledge[0]
  const ds = search.searchKnowledge(knowledge, '', { subject: k.subject })
  assert.ok(ds.every(x => x.item.subject === k.subject))
  const diff = search.searchKnowledge(knowledge, '', { difficulty: 1 })
  assert.ok(diff.every(x => x.item.difficulty === 1))
  const chapter = search.searchKnowledge(knowledge, '', { chapter: k.chapterId })
  assert.ok(chapter.every(x => x.item.chapterId === k.chapterId))
})

test('检索：高亮分段覆盖原文且命中准确', () => {
  const segs = search.highlightSegments('TLB 与 TLB 缓存', 'tlb')
  assert.equal(segs.map(x => x.text).join(''), 'TLB 与 TLB 缓存')
  assert.equal(segs.filter(x => x.hit).length, 2)
  assert.ok(segs.filter(x => x.hit).every(x => x.text.toLowerCase() === 'tlb'))
  const overlap = search.highlightSegments('abcd', 'abc c')
  assert.equal(overlap.map(x => x.text).join(''), 'abcd')
  assert.equal(search.highlightSegments('', 'x').length, 1)
})

/* ============================== 统计 ============================== */
test('统计：热力图按周一对齐、最后一格是今天', () => {
  const a = freshArchive()
  a.daily[today] = { answered: 12, correct: 10, seconds: 600 }
  const h = stats.heatmap(a, 12)
  assert.equal(h.columns.length, 12)
  assert.ok(h.columns.every(c => c[0].weekday === 0))
  assert.ok(h.columns.slice(0, -1).every(c => c.length === 7))
  assert.equal(h.cells[h.cells.length - 1].key, today)
  assert.equal(h.cells[h.cells.length - 1].count, 12)
  assert.equal(h.cells[h.cells.length - 1].weekday, (now.getDay() + 6) % 7)
  assert.equal(h.cells.filter(c => c.key === today).length, 1)
})

test('统计：趋势与周汇总、今日汇总', () => {
  const a = freshArchive()
  a.daily[today] = { answered: 4, correct: 3, seconds: 120 }
  const t = stats.trend(a, 7)
  assert.equal(t.length, 7)
  assert.equal(t[6].key, today)
  assert.equal(t[6].accuracy, 75)
  const week = stats.weekSummary(a)
  assert.ok(week.answered >= 4)
  const ts = stats.todaySummary(a)
  assert.deepEqual(ts, { answered: 4, correct: 3, accuracy: 75, minutes: 2 })
})

test('统计：雷达与错题集中区', () => {
  const a = freshArchive()
  const k = knowledge[0]
  a.knowledge[k.id] = { attempts: 3, correct: 3, views: 1, lastAt: new Date().toISOString() }
  const r = stats.radar(a)
  assert.equal(r.length, subjects.length)
  assert.ok(r.every(x => x.value >= 0 && x.value <= 100))
  const q = questions.find(x => x.knowledgeId === k.id)
  a.mistakes[q.id] = { qid: q.id, knowledgeId: k.id, stage: 'new', count: 2 }
  a.mistakes['x'] = { qid: 'x', knowledgeId: k.id, stage: 'mastered', count: 5 }
  const top = stats.mistakeTop(a)
  assert.equal(top.length, 1)
  assert.equal(top[0].knowledgeId, k.id)
})

/* ============================== 错题状态机与记录 ============================== */
test('记录：答对题目写入统计与积分', () => {
  const a = freshArchive()
  const q = questions[0]
  const s = sessionOf([q.id], { [q.id]: q.answer })
  const g = grade.gradeSession(s)
  const r = record.recordSession(a, s, g)
  assert.equal(a.profile.totals.answered, 1)
  assert.equal(a.profile.totals.correct, 1)
  assert.equal(a.profile.totals.sessions, 1)
  assert.equal(a.knowledge[q.knowledgeId].attempts, 1)
  assert.equal(a.knowledge[q.knowledgeId].correct, 1)
  assert.equal(a.daily[today].answered, 1)
  assert.equal(a.sessions.length, 1)
  assert.ok(r.gained > 0)
  assert.equal(r.bonus, 30, '首次练习解锁第一套卷 +30')
  assert.ok(a.profile.points >= r.gained + r.bonus, '成就等额外奖励可高于本次答题积分')
  assert.equal(a.profile.streak.current, 1)
})

test('记录：答错进入错题本，同日重复作答不重复积分', () => {
  const a = freshArchive()
  const q = questions.find(x => x.type === 'single')
  const wrongKey = (q.options || []).map(o => o.key).find(k => !q.answer.includes(k))
  const s1 = sessionOf([q.id], { [q.id]: [wrongKey] })
  record.recordSession(a, s1, grade.gradeSession(s1))
  const mk = a.mistakes[q.id]
  assert.equal(mk.stage, 'new')
  assert.equal(mk.count, 1)
  const p1 = a.profile.points
  const s2 = sessionOf([q.id], { [q.id]: [wrongKey] })
  record.recordSession(a, s2, grade.gradeSession(s2))
  assert.equal(a.mistakes[q.id].count, 2)
  assert.ok(a.profile.points - p1 <= 5, '同题同日答错只可能有整组完成分，不应重复给答题分')
})

test('记录：错题连续答对两次出本，答错重置', () => {
  const a = freshArchive()
  const q = questions.find(x => x.type === 'single')
  const wrongKey = (q.options || []).map(o => o.key).find(k => !q.answer.includes(k))
  record.recordSession(a, sessionOf([q.id], { [q.id]: [wrongKey] }), grade.gradeSession(sessionOf([q.id], { [q.id]: [wrongKey] })))
  const g1 = grade.gradeSession(sessionOf([q.id], { [q.id]: q.answer }))
  record.recordSession(a, sessionOf([q.id], { [q.id]: q.answer }), g1)
  assert.equal(a.mistakes[q.id].stage, 'reviewing')
  assert.equal(a.mistakes[q.id].rightStreak, 1)
  record.recordSession(a, sessionOf([q.id], { [q.id]: q.answer }), grade.gradeSession(sessionOf([q.id], { [q.id]: q.answer })))
  assert.equal(a.mistakes[q.id].stage, 'mastered')
  assert.equal(a.profile.clearedCount, 1)
  record.recordSession(a, sessionOf([q.id], { [q.id]: [wrongKey] }), grade.gradeSession(sessionOf([q.id], { [q.id]: [wrongKey] })))
  assert.equal(a.mistakes[q.id].stage, 'new')
})

test('记录：主观题不进入客观错题池', () => {
  const a = freshArchive()
  const q = allQuestions.find(x => x.type === 'subjective')
  const s = sessionOf([q.id], { [q.id]: '写了点东西' }, { [q.id]: 0 })
  const g = grade.gradeSession(s)
  record.recordSession(a, s, g)
  assert.equal(a.mistakes[q.id], undefined)
  assert.equal(a.profile.totals.answered, 1)
})

test('记录：未答题不进错题本，也不计已答与任务', () => {
  const a = freshArchive()
  const q = questions.find(x => x.type === 'single')
  const s = sessionOf([q.id], {})
  const g = grade.gradeSession(s)
  record.recordSession(a, s, g)
  assert.equal(a.mistakes[q.id], undefined)
  assert.equal(a.profile.totals.answered, 0)
  assert.equal(a.tasks.daily.items['t-daily-answered'].progress, 0)
  assert.equal(a.sessions[0].unanswered, 1)
})

test('记录：主观题自评满分不进客观成就与“做对”任务', () => {
  const a = freshArchive()
  const q = allQuestions.find(x => x.type === 'subjective')
  const s = sessionOf([q.id], { [q.id]: '完整作答' }, { [q.id]: 1 })
  const g = grade.gradeSession(s)
  record.recordSession(a, s, g)
  assert.equal(a.profile.totals.answered, 1)
  assert.equal(a.profile.totals.objectiveAnswered, 0)
  assert.equal(a.profile.totals.objectiveCorrect, 0)
  assert.equal(a.tasks.daily.items['t-daily-correct'].progress, 0)
  assert.equal(a.sessions[0].objectiveCorrect, 0)
  assert.equal(a.sessions[0].correct, 1, '会话分数仍按自评满分计入')
})

test('记录：10 题会话奖励与正确率档位', () => {
  const a = freshArchive()
  const qs = questions.slice(0, 10)
  const answers = Object.fromEntries(qs.map((q, i) => [q.id, i < 8 ? q.answer : ['Z']]))
  const g = grade.gradeSession(sessionOf(qs.map(q => q.id), answers))
  assert.equal(g.accuracy, 80)
  const r = record.recordSession(a, sessionOf(qs.map(q => q.id), answers), g)
  assert.ok(r.gained >= 10 + 15)
  const perfect = freshArchive()
  const all = Object.fromEntries(qs.map(q => [q.id, q.answer]))
  const gp = grade.gradeSession(sessionOf(qs.map(q => q.id), all))
  const rp = record.recordSession(perfect, sessionOf(qs.map(q => q.id), all), gp)
  assert.ok(rp.gained >= 10 + 15 + 15)
})

test('记录：错题重练奖励与出本', () => {
  const a = freshArchive()
  const q = questions.find(x => x.type === 'single')
  const wrongKey = (q.options || []).map(o => o.key).find(k => !q.answer.includes(k))
  record.recordSession(a, sessionOf([q.id], { [q.id]: [wrongKey] }), grade.gradeSession(sessionOf([q.id], { [q.id]: [wrongKey] })))
  const review = record.recordMistakeReview(a, q.id, 'right')
  assert.equal(review.cleared, false)
  assert.equal(a.mistakes[q.id].stage, 'reviewing')
  const r2 = record.recordMistakeReview(a, q.id, 'right')
  assert.equal(r2.cleared, true)
  assert.ok(r2.gained > 0)
  const r3 = record.recordMistakeReview(a, 'nope', 'right')
  assert.equal(r3.cleared, false)
})

test('记录：知识点浏览只奖励一次', () => {
  const a = freshArchive()
  const k = knowledge[0]
  const p0 = a.profile.points
  record.recordKnowledgeView(a, k.id)
  const p1 = a.profile.points
  assert.ok(p1 > p0)
  assert.equal(a.knowledge[k.id].views, 1)
  record.recordKnowledgeView(a, k.id)
  assert.equal(a.profile.points, p1)
  assert.equal(a.knowledge[k.id].views, 2)
})

test('记录：打开书页每日只奖励一次', () => {
  const a = freshArchive()
  const p0 = a.profile.points
  record.recordBookOpen(a, 'book-cn-wd2025', 1)
  const p1 = a.profile.points
  assert.ok(p1 > p0)
  record.recordBookOpen(a, 'book-cn-wd2025', 2)
  assert.equal(a.profile.points, p1)
})

test('记录：连续打卡跨日累加与断签重置', () => {
  const a = freshArchive()
  a.profile.streak = { current: 4, longest: 4, lastDate: time.dayKey(yesterday) }
  const s = record.updateStreak(a)
  assert.equal(s.isNew, true)
  assert.equal(a.profile.streak.current, 5)
  assert.equal(a.profile.streak.longest, 5)
  a.profile.streak = { current: 5, longest: 5, lastDate: time.dayKey(daysAgo(3)) }
  const s2 = record.updateStreak(a)
  assert.equal(s2.current, 1)
  assert.equal(a.profile.streak.current, 1)
})

test('记录：连续打卡里程碑奖励计入本次积分', () => {
  const a = freshArchive()
  a.profile.points = 100
  a.profile.streak = { current: 6, longest: 6, lastDate: time.dayKey(yesterday) }
  const before = a.profile.points
  const s = record.updateStreak(a)
  assert.equal(s.current, 7)
  assert.equal(s.gained, 50)
  assert.equal(a.profile.points, before + 50)
  assert.equal(a.profile.dailyPoints.value, 0, '里程碑不受每日上限影响')
})

/* ============================== 书内习题 ============================== */
test('书内习题：judge 与多空判分', () => {
  assert.equal(bookquiz.judge({ answer: ['A'] }, ['A']), true)
  assert.equal(bookquiz.judge({ answer: ['A', 'C'] }, ['C', 'A']), true)
  assert.equal(bookquiz.judge({ answer: ['A', 'C'] }, ['A']), false)
  assert.equal(bookquiz.judge({ answer: [] }, ['A']), false)
  const blank = { answer: ['A', 'B'] }
  assert.equal(bookquiz.judgeBlank(blank, ['B', 'A']), true)
  assert.equal(bookquiz.judgeBlank(blank, ['A']), false)
  const q = { blanks: [{ label: '①', answer: ['A'] }, { label: '②', answer: ['B', 'C'] }] }
  const all = bookquiz.judgeBlanks(q, { '①': { pick: ['A'] }, '②': { pick: ['C', 'B'] } })
  assert.equal(all.all, true)
  assert.deepEqual(all.byBlank, { '①': true, '②': true })
  const part = bookquiz.judgeBlanks(q, { '①': { pick: ['A'] }, '②': { pick: ['B'] } })
  assert.equal(part.all, false)
  assert.deepEqual(bookquiz.flattenBlanks(q, { '①': { pick: ['A'] }, '②': { pick: ['C', 'B'] } }), ['A', 'C', 'B'])
})

test('书内习题：记录、读取、清理与统计', () => {
  const book = 'book-test', sec = 'sec-1'
  bookquiz.resetSection(book, sec)
  assert.deepEqual(bookquiz.sectionItems(book, sec), {})
  const r1 = bookquiz.record(book, sec, 'q1', { pick: ['A'], correct: true })
  assert.equal(r1.ok, true)
  assert.equal(r1.item.attempts, 1)
  const r2 = bookquiz.record(book, sec, 'q1', { pick: ['B'], correct: false })
  assert.equal(r2.item.attempts, 2)
  assert.equal(bookquiz.sectionItems(book, sec).q1.correct, false)
  const qs = [{ id: 'q1', type: 'single' }, { id: 'q2', type: 'subjective' }, { id: 'q3', type: 'multiple' }]
  const st = bookquiz.stats(qs, { q1: { correct: true }, q2: { correct: null } })
  assert.equal(st.answered, 2)
  assert.equal(st.correct, 1)
  assert.equal(st.wrong, 0)
  assert.equal(st.total, 3)
  assert.equal(st.gradable, 2)
  assert.equal(st.rate, 50)
  bookquiz.clearItem(book, sec, 'q1')
  assert.equal(bookquiz.sectionItems(book, sec).q1, undefined)
  bookquiz.resetSection(book, sec)
  assert.deepEqual(bookquiz.sectionItems(book, sec), {})
})

test('书内习题：正文原题与答案整段切除', () => {
  const html = '<h1>1.1 基本概念</h1><p>正文</p><h1>1.1.3 本节试题精选</h1><p>原题</p><h1>1.1.4 答案与解析</h1><p>答案</p>'
  const cut = reading.stripExerciseSection(html)
  assert.match(cut, /正文/)
  assert.doesNotMatch(cut, /原题|答案与解析/)
  const cn = '<h2>1.1.7 本节习题精选</h2><p>题目</p>'
  assert.equal(reading.stripExerciseSection(cn), '')
  assert.equal(reading.stripExerciseSection('<h1>1.1 概述</h1><p>无习题</p>'), '<h1>1.1 概述</h1><p>无习题</p>')
})

test('书内阅读：图片与图题合并为图示块（图题居中）', () => {
  // markdown-it 把「图片一行 + 斜体图题一行」并进同一段，wrapFigures 负责重排
  const same = '<p><img src="a.png" alt="图1.2 电路交换示意图">\n<em>图1.2 电路交换示意图</em></p><p>正文</p>'
  const out1 = reading.wrapFigures(same)
  assert.match(out1, /^<figure class="doc-fig"><img src="a\.png" alt="图1\.2 电路交换示意图"><figcaption>图1\.2 电路交换示意图<\/figcaption><\/figure><p>正文<\/p>$/)
  // 图题被空行隔开、自成一段
  const apart = '<p><img src="b.png"></p>\n<p><em>图2.1 通信系统模型</em></p>'
  assert.equal(reading.wrapFigures(apart), '<figure class="doc-fig"><img src="b.png"><figcaption>图2.1 通信系统模型</figcaption></figure>')
  // 只有图片、没有图题的段落不动
  const bare = '<p><img src="c.png"></p>'
  assert.equal(reading.wrapFigures(bare), bare)
  // 图文混排的普通段落不动
  const mixed = '<p>见图<img src="d.png">所示</p>'
  assert.equal(reading.wrapFigures(mixed), mixed)
})

test('书内阅读：本节目录标题锚点写入', () => {
  const html = '<h1>1.1 概述</h1><h2>1.1.1 概念</h2><h2>1.1.2 组成</h2><h2>其他</h2>'
  const subs = [{ id: 'a1', title: '1.1.1 概念' }, { id: 'a2', title: '1.1.2 组成' }]
  const out = reading.decorateHeadingIds(html, subs)
  assert.match(out, /<h2 id="a1">1.1.1 概念<\/h2>/)
  assert.match(out, /<h2 id="a2">1.1.2 组成<\/h2>/)
  assert.equal((out.match(/id="a/g) || []).length, 2)
})

test('书内阅读：含 KaTeX 公式的标题也能写入锚点', () => {
  const html = '<h4>1. 周期为 <span class="katex"><span class="katex-html"><span class="mord">2</span><span class="mord mathnormal">l</span></span></span>的傅里叶级数</h4><h4>2. 其他</h4>'
  const subs = [
    { id: 'f1', title: '1. 周期为 $2l$ 的傅里叶级数', level: 3 },
    { id: 'f2', title: '2. 其他', level: 3 }
  ]
  const out = reading.decorateHeadingIds(html, subs)
  assert.match(out, /<h4 id="f1">/)
  assert.match(out, /<h4 id="f2">2\. 其他<\/h4>/)
})

test('书目：2027 张宇基础30讲三册合一，节内目录带层级', async () => {
  const fs = await import('node:fs')
  const book = data.books.find(b => b.id === 'book-zy-30j')
  assert.ok(book && book.text)
  assert.equal(book.chapters.length, 3)
  assert.deepEqual(book.chapters.map(c => c.title), ['高等数学分册', '线性代数分册', '概率论与数理统计分册'])
  assert.equal(book.chapters.reduce((n, c) => n + c.children.length, 0), 31)
  assert.equal(data.books.some(b => b.id === 'book-zy-30j-xd' || b.id === 'book-zy-30j-gl'), false)
  const toc = JSON.parse(fs.readFileSync(new URL('../public/booktext/zy-30j/toc.json', import.meta.url), 'utf8'))
  const sections = toc.chapters.flatMap(c => c.sections)
  assert.equal(sections.length, 31)
  assert.ok(sections.every(s => s.subs.length > 0 && s.subs.every(x => x.level >= 1)))
  const levels = new Set(sections.flatMap(s => s.subs.map(x => x.level)))
  assert.deepEqual([...levels].sort(), [1, 2, 3])
  assert.equal(data.knowledge && sections.every(s => data.chapterKnowledge[s.id]?.length > 0), true)
})

/* ============================== 书库收藏 ============================== */
test('书库：收藏切换、最新置顶与不可收藏书目', () => {
  archiveMod.resetArchive({ keepSettings: true })
  const os = 'book-os-wd2025'
  const ds = 'book-ds-wd2025'
  assert.equal(libraryMod.isFavorite(os), false)
  assert.equal(libraryMod.favoriteBooks().length, 0)
  assert.equal(libraryMod.toggleFavorite(os), true)
  assert.equal(libraryMod.toggleFavorite(ds), true)
  assert.deepEqual(libraryMod.favoriteBooks().map(b => b.id), [ds, os])
  assert.equal(libraryMod.toggleFavorite(os), false)
  assert.deepEqual(libraryMod.favoriteBooks().map(b => b.id), [ds])
  assert.equal(libraryMod.toggleFavorite('book-math-linear'), null)
  archiveMod.resetArchive({ keepSettings: true })
})

/* ============================== 存档 ============================== */
test('存档：导出导入校验和', () => {
  archiveMod.resetArchive({ keepSettings: true })
  archiveMod.archive.profile.points = 123
  archiveMod.archive.sessions.push({ id: 's1' })
  const exported = JSON.parse(JSON.stringify(archiveMod.exportPayload()))
  assert.equal(exported.app, 'zhizhan-408')
  assert.equal(exported.summary.points, 123)
  assert.ok(exported.checksum)
  const info = archiveMod.inspectImport(JSON.stringify(exported))
  assert.equal(info.checksumOk, true)
  assert.equal(info.summary.points, 123)
})

test('存档：拒绝坏文件与高版本', () => {
  assert.throws(() => archiveMod.inspectImport('{bad json'), /E_PARSE/)
  assert.throws(() => archiveMod.inspectImport(JSON.stringify({ hello: 1 })), /E_IMPORT_INVALID/)
  assert.throws(() => archiveMod.inspectImport(JSON.stringify({ app: 'other', profile: {} })), /E_IMPORT_INVALID/)
  assert.throws(() => archiveMod.inspectImport(JSON.stringify({ app: 'zhizhan-408', payload: { profile: {}, schemaVersion: 99 } })), /E_VERSION_NEW/)
})

test('存档：v1 迁移与修复缺字段', () => {
  const v1 = {
    schemaVersion: 1,
    profile: { points: 5, totals: { answered: 2 } },
    knowledge: {},
    mistakes: {},
    sessions: [],
    daily: {}
  }
  const info = archiveMod.inspectImport(JSON.stringify(v1))
  assert.equal(info.version, 1)
  archiveMod.applyImport(info.payload)
  assert.equal(archiveMod.archive.schemaVersion, 2)
  assert.equal(archiveMod.archive.profile.points, 5)
  assert.equal(typeof archiveMod.archive.cards, 'object')
  assert.ok(Array.isArray(archiveMod.archive.library.favorites))
  assert.ok(Array.isArray(archiveMod.archive.repairLog))
})

test('存档：重置保留设置', () => {
  const a = archiveMod.archive
  a.settings.theme = 'light'
  a.profile.points = 999
  a.sessions.push({ id: 'x' })
  archiveMod.resetArchive({ keepSettings: true })
  assert.equal(archiveMod.archive.profile.points, 0)
  assert.equal(archiveMod.archive.sessions.length, 0)
  assert.equal(archiveMod.archive.settings.theme, 'light')
})

/* ============================== 练习 Store ============================== */
test('练习：原卷整卷发放、草稿与交卷', () => {
  archiveMod.resetArchive({ keepSettings: true })
  const p = papers.find(x => x.qids.length > 0)
  const s = practiceMod.createSession({ mode: 'paper', paperId: p.id })
  assert.ok(s)
  assert.equal(s.qids.length, p.qids.length)
  assert.deepEqual(s.qids, p.qids)
  assert.equal(s.durationMin, p.durationMin)
  assert.equal(archiveMod.archive.draft.session.id, s.id)
  assert.equal(practiceMod.resumeDraft()?.id, s.id)
  for (const qid of s.qids) {
    const q = questionById[qid]
    if (q.type === 'subjective') s.answers[qid] = '作答'
    else s.answers[qid] = q.answer
    if (q.type === 'subjective') s.selfGrades[qid] = 1
  }
  const r = practiceMod.submitSession()
  assert.ok(r)
  assert.equal(r.graded.total, p.qids.length)
  assert.equal(practiceStore.session, null)
  assert.equal(archiveMod.archive.draft, null)
  assert.equal(archiveMod.archive.sessions.length, 1)
  assert.equal(archiveMod.archive.sessions[0].id, r.id)
})

test('练习：草稿过期清理', () => {
  archiveMod.resetArchive({ keepSettings: true })
  const s = practiceMod.createSession({ subjects: ['ds'], count: 5 })
  assert.ok(s)
  archiveMod.archive.draft.at = new Date(Date.now() - 25 * 3600 * 1000).toISOString()
  practiceStore.session = null
  const resumed = practiceMod.resumeDraft()
  assert.equal(resumed, null)
  assert.equal(archiveMod.archive.draft, null)
})

test('练习：错题重练按题目精确发放，不随机换题', () => {
  archiveMod.resetArchive({ keepSettings: true })
  const qids = questions.slice(0, 3).map(q => q.id)
  const s = practiceMod.createSession({ mode: 'mistake', questionIds: qids, count: 10, title: '错题重练' })
  assert.ok(s)
  assert.deepEqual(s.qids, qids)
  assert.equal(s.count, 3)
  assert.equal(s.title, '错题重练')
  assert.deepEqual(s.subjects, [...new Set(questions.slice(0, 3).map(q => q.subject))])
  const bad = practiceMod.createSession({ questionIds: ['q-not-exist'] })
  assert.equal(bad, null)
})

test('练习：答题切换与边界', () => {
  archiveMod.resetArchive({ keepSettings: true })
  const s = practiceMod.createSession({ subjects: ['ds'], count: 5 })
  const qid = s.qids[0]
  practiceMod.goTo(-5)
  assert.equal(practiceStore.session.index, 0)
  practiceMod.goTo(999)
  assert.equal(practiceStore.session.index, s.qids.length - 1)
  practiceMod.goTo(0)
  const q = questionById[qid]
  if (q.type === 'multiple') {
    practiceMod.pickAnswer(qid, q.answer[0], 'multiple')
    assert.deepEqual(practiceStore.session.answers[qid], [q.answer[0]])
    practiceMod.pickAnswer(qid, q.answer[0], 'multiple')
    assert.deepEqual(practiceStore.session.answers[qid], [])
  } else {
    practiceMod.pickAnswer(qid, q.answer[0], q.type)
    assert.deepEqual(practiceStore.session.answers[qid], [q.answer[0]])
  }
  practiceMod.tick(1)
  assert.equal(practiceStore.session.elapsedSec, 1)
})

test('练习：限时到 0 返回 timeout', () => {
  archiveMod.resetArchive({ keepSettings: true })
  const s = practiceMod.createSession({ subjects: ['ds'], count: 1, durationMin: 1 })
  assert.ok(s)
  assert.equal(practiceMod.tick(30), null)
  assert.equal(practiceMod.tick(30), 'timeout')
})

/* ============================== 数据完整性 ============================== */
test('数据：科目、知识点与题干唯一', () => {
  assert.equal(subjects.length, 7)
  assert.equal(new Set(subjects.map(s => s.id)).size, 7)
  assert.equal(new Set(knowledge.map(k => k.id)).size, knowledge.length)
  assert.equal(new Set(allQuestions.map(q => q.id)).size, allQuestions.length)
  assert.ok(knowledge.every(k => subjects.some(s => s.id === k.subject)))
  assert.ok(allQuestions.every(q => subjects.some(s => s.id === q.subject)))
  assert.ok(allQuestions.every(q => !q.knowledgeId || knowledgeById[q.knowledgeId]))
  assert.ok(allQuestions.every(q => (q.knowledgeIds || []).every(id => knowledgeById[id])))
})

test('数据：每题选项与答案合法', () => {
  for (const q of allQuestions) {
    const keys = (q.options || []).map(o => o.key)
    assert.equal(new Set(keys).size, keys.length, q.id)
    if (q.type === 'single' || q.type === 'multiple' || q.type === 'judge') {
      assert.ok((q.answer || []).length > 0, q.id)
      for (const a of q.answer) {
        if (q.type !== 'judge') assert.ok(keys.includes(a), `${q.id} answer ${a}`)
      }
    }
    if (q.type === 'multiple') assert.ok(q.answer.length >= 2, q.id)
  }
})

test('数据：原卷题号、分值、引用完整', () => {
  for (const p of papers) {
    assert.equal(p.questionCount, p.qids.length, p.id)
    assert.equal(new Set(p.qids).size, p.qids.length, p.id)
    const qs = p.qids.map(id => questionById[id])
    assert.ok(qs.every(Boolean), p.id)
    const sum = qs.reduce((n, q) => n + (q.score || 0), 0)
    assert.equal(sum, p.totalScore, p.id)
    const numbers = qs.map(q => q.number).filter(n => n != null)
    assert.equal(new Set(numbers).size, numbers.length, p.id)
  }
})

test('数据：卡片池与任务定义', () => {
  assert.equal(new Set(cards.map(c => c.id)).size, cards.length)
  for (const r of ['N', 'R', 'SR', 'SSR']) assert.ok(cards.some(c => c.rarity === r), r)
  for (const s of subjects) assert.ok((cardsBySubject[s.id] || []).length > 0, s.id)
  const taskIds = [...dailyTasks, ...weeklyTasks].map(t => t.id)
  assert.equal(new Set(taskIds).size, taskIds.length)
  assert.equal(new Set(achievementDefs.map(a => a.id)).size, achievementDefs.length)
  assert.ok(dailyTasks.every(t => t.target > 0 && t.reward > 0))
  assert.ok(weeklyTasks.every(t => t.target > 0 && t.reward > 0))
})




/* ============================== 术语英文折叠 ============================== */
test('术语：括号内像英文名称才折叠，公式与标识符排除', () => {
  for (const en of ['PCB', 'Error Detection', 'Go-Back-N', 'Minimum-Spanning-Tree, MST', 'UA, User Agent', 'kb/s', 'e.g.']) {
    assert.ok(terms.isEnglishGloss(en), en)
  }
  for (const en of ['O(n)', 'P(mutex)', 'n+1', 'A10A5', 'II', 'iv', '1.0', '802.11', 'x', 'G', 'R6', 'A/D', 'C/S', '']) {
    assert.ok(!terms.isEnglishGloss(en), en)
  }
})

test('术语：从括号前的连续字串里截出名词', () => {
  const hit = (run, en) => terms.parseTermPair(run, en)
  assert.deepEqual(hit('进程控制块', 'PCB'), { term: '进程控制块', en: 'PCB' })
  assert.deepEqual(hit('这种地址称为有效地址', 'EA'), { term: '有效地址', en: 'EA' })
  assert.deepEqual(hit('后退N帧协议', 'GBN'), { term: '后退N帧协议', en: 'GBN' })
  assert.deepEqual(hit('为写回', 'Write-Back'), { term: '写回', en: 'Write-Back' })
  // 不能误切的保护词
  for (const run of ['目的地址', '与门', '只读存储器', '以太网', '近期最少使用法', '在线']) {
    assert.equal(hit(run, 'Destination Address')?.term, run === '目的地址' ? '目的地址' : run)
  }
  assert.equal(hit('目的地址', 'Destination Address').term, '目的地址')
  assert.equal(hit('与门', 'AND gate').term, '与门')
  assert.equal(hit('只读存储器', 'ROM').term, '只读存储器')
  // 标题、代码、公式等不由 parseTermPair 判断，但函数本体要求中文结尾
  assert.equal(hit('O', 'n'), null)
  assert.equal(hit('A10A5', 'x'), null)
})

test('术语：splitTerms 只折叠名词与括号英文，不丢前文', () => {
  const parts = terms.splitTerms('这种地址称为有效地址（EA），页面大小为 4KB（4 KiloBytes）。')
  assert.deepEqual(parts, [
    { text: '这种地址称为' },
    { text: '有效地址', en: 'EA' },
    { text: '，页面大小为 4KB（4 KiloBytes）。' }
  ])
  assert.deepEqual(terms.splitTerms('没有术语的普通文本'), [{ text: '没有术语的普通文本' }])
})

test('术语：decorateTermsHtml 只改文本节点，跳过标题/代码/公式/锚点，幂等', () => {
  const src = '<p>进程控制块（PCB）与<a href="#">进程（process）</a>的<code>数组（array）</code></p>' +
    '<h3>进程（process）</h3><div class="katex"><span>速度（speed）</span></div>' +
    '<p>这种地址称为有效地址（EA）。</p><p>页表项（Page Table Entry, PTE）</p>'
  const out = terms.decorateTermsHtml(src)
  assert.ok(out.includes('<span class="term" data-en="PCB">进程控制块</span>'))
  assert.ok(out.includes('这种地址称为<span class="term" data-en="EA">有效地址</span>'))
  assert.ok(out.includes('<span class="term" data-en="Page Table Entry, PTE">页表项</span>'))
  assert.ok(out.includes('<a href="#">进程（process）</a>'))
  assert.ok(out.includes('<code>数组（array）</code>'))
  assert.ok(out.includes('<h3>进程（process）</h3>'))
  assert.ok(out.includes('<span>速度（speed）</span>'))
  assert.equal(terms.decorateTermsHtml(out), out)
  // 文字一个不少：去标签后中文完全一致
  const cjk = s => (s.replace(/<[^>]+>/g, '').match(/[\u4e00-\u9fff]/g) || []).join('')
  assert.equal(cjk(out), cjk(src))
})

test('术语：decorateTermsHtml 合并粗体名词与紧邻括号英文', () => {
  const out = terms.decorateTermsHtml('<p><strong>顶级域名</strong>（TLD）和<strong>检错（Error Detection）</strong></p>')
  assert.ok(out.includes('<strong><span class="term" data-en="TLD">顶级域名</span></strong>'))
  assert.ok(out.includes('<strong><span class="term" data-en="Error Detection">检错</span></strong>'))
  // 注释与落单的 < 原样透传
  assert.equal(terms.decorateTermsHtml('<p>a <!-- 进程（PCB） --> b</p>'), '<p>a <!-- 进程（PCB） --> b</p>')
})

test('术语：decorateTermsHtml 对真实读本片段生效且不破坏结构', () => {
  const src = '<p>数据链路层的介质访问控制子层（MAC）负责帧（frame）的收发。</p>'
  const out = terms.decorateTermsHtml(src)
  assert.ok(out.includes('data-en="MAC"'))
  assert.ok(out.includes('data-en="frame"'))
  assert.equal((out.match(/<span /g) || []).length, 2)
})
