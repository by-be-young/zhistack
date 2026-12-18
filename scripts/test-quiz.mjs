// 书内习题：数据体检 + 存档/判分单测
// 运行：node --test scripts/test-quiz.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
// 默认扫描四本书的原始题稿 data/bookquiz（blanks 跨书分布，单书目录达不到总量阈值）；QUIZ_DIR 可覆盖为单一临时目录
const QUIZ_DIRS = process.env.QUIZ_DIR
  ? [path.resolve(process.env.QUIZ_DIR)]
  : ['os-wd2025', 'cn-wd2025', 'ds-wd2025', 'co-wd2025'].map(b => path.join(ROOT, 'data/bookquiz', b))

// localStorage 桩
const store = new Map()
globalThis.localStorage = {
  getItem: k => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: k => store.delete(k),
}

const all = []
for (const dir of QUIZ_DIRS) {
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.json') && n !== 'index.json')) {
    all.push(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
  }
}

test('每节题目 id 唯一且格式合法', () => {
  for (const sec of all) {
    const ids = sec.questions.map(q => q.id)
    assert.equal(new Set(ids).size, ids.length, `${sec.id} 存在重复 id`)
    for (const id of ids) assert.match(id, /^[sz]\d{2}(-\d+)?$/, `${sec.id} 的 id 异常: ${id}`)
  }
})

test('单选/综合题 id 空间分离（s01 与 z01 不冲突）', () => {
  for (const sec of all) {
    const s = sec.questions.filter(q => q.type !== 'subjective').map(q => q.id)
    const z = sec.questions.filter(q => q.type === 'subjective').map(q => q.id)
    for (const id of z) assert.ok(!s.includes(id), `${sec.id}: ${id} 单选与综合撞 id`)
  }
})

test('选择题答案必须落在选项内；综合题无答案', () => {
  for (const sec of all) {
    for (const q of sec.questions) {
      if (q.type === 'subjective') { assert.deepEqual(q.answer, []); continue }
      if (q.answerable === false) { assert.deepEqual(q.answer, []); continue }
      const keys = q.options.map(o => o.key)
      assert.equal(new Set(keys).size, keys.length, `${sec.id}/${q.id} 选项键重复`)
      for (const a of q.answer) assert.ok(keys.includes(a), `${sec.id}/${q.id} 答案 ${a} 不在选项中`)
    }
  }
})

const { judge, judgeBlank, judgeBlanks, flattenBlanks, record, sectionItems, clearItem, resetSection, stats } = await import(
  pathToFileURL(path.join(ROOT, 'src/core/bookquiz.js')).href
)

test('judge：单选、多选、无答案', () => {
  assert.equal(judge({ answer: ['B'] }, ['B']), true)
  assert.equal(judge({ answer: ['B'] }, ['A']), false)
  assert.equal(judge({ answer: ['A', 'C'] }, ['C', 'A']), true)
  assert.equal(judge({ answer: ['A', 'C'] }, ['A']), false)
  assert.equal(judge({ answer: [] }, ['A']), false)
})

test('记录按题隔离：答一题不影响其他题', () => {
  record('bk', 'sec', 's01', { pick: ['A'], correct: false })
  const items = sectionItems('bk', 'sec')
  assert.deepEqual(Object.keys(items), ['s01'])
  assert.equal(items.s02, undefined)
})

test('重做单题只清该题', () => {
  record('bk', 'sec', 's01', { pick: ['A'], correct: false })
  record('bk', 'sec', 's02', { pick: ['B'], correct: true })
  clearItem('bk', 'sec', 's01')
  const items = sectionItems('bk', 'sec')
  assert.equal(items.s01, undefined)
  assert.equal(items.s02.correct, true)
})

test('同题重答：attempts 递增且覆盖判定', () => {
  record('bk', 'sec', 's03', { pick: ['A'], correct: false })
  const r = record('bk', 'sec', 's03', { pick: ['D'], correct: true })
  assert.equal(r.item.attempts, 2)
  assert.equal(r.item.correct, true)
})

test('重置本节不影响其他节', () => {
  record('bk', 'sec', 's01', { pick: ['A'], correct: true })
  record('bk', 'sec2', 's01', { pick: ['C'], correct: false })
  resetSection('bk', 'sec')
  assert.deepEqual(sectionItems('bk', 'sec'), {})
  assert.equal(sectionItems('bk', 'sec2').s01.correct, false)
})

test('stats：综合题不计入可判分总数', () => {
  const qs = [
    { id: 's01', type: 'single' },
    { id: 's02', type: 'single' },
    { id: 'z01', type: 'subjective' },
  ]
  const s = stats(qs, { s01: { correct: true }, s02: { correct: false }, z01: { pick: 'self-ok', correct: null } })
  assert.equal(s.answered, 3)
  assert.equal(s.correct, 1)
  assert.equal(s.wrong, 1)
  assert.equal(s.gradable, 2)
  assert.equal(s.rate, 50)
})

test('题干 ≥2 个（①）空位的题必须迁移为 blanks', () => {
  let n = 0
  for (const sec of all) {
    for (const q of sec.questions) {
      if (q.type === 'subjective') continue
      const ph = (String(q.stem || '').match(/[（(]\s*[①②③④⑤]\s*[）)]/g) || []).length
      if (ph >= 2) {
        n += 1
        assert.equal(q.type, 'blanks', `${sec.id}/${q.id} 有 ${ph} 个空但仍是 ${q.type}`)
        assert.equal((q.blanks || []).length, ph, `${sec.id}/${q.id} blanks 数与题干空位数不一致`)
      }
    }
  }
  assert.ok(n >= 14, `期望至少 14 道题干多空题，实际 ${n}`)
})

test('多空题数据：blanks 结构与兼容字段一致', () => {
  let n = 0
  for (const sec of all) {
    for (const q of sec.questions) {
      if (q.type !== 'blanks') continue
      n += 1
      assert.ok(Array.isArray(q.blanks) && q.blanks.length >= 2, `${sec.id}/${q.id} blanks 为空`)
      assert.equal(q.answerable === false, !q.blanks.length, `${sec.id}/${q.id} answerable 与 blanks 不一致`)
      const labels = q.blanks.map(b => b.label)
      assert.equal(new Set(labels).size, labels.length, `${sec.id}/${q.id} 空标号重复`)
      for (const b of q.blanks) {
        assert.ok(['single', 'multi'].includes(b.mode), `${sec.id}/${q.id}/${b.label} mode 非法`)
        const keys = b.options.map(o => o.key)
        assert.equal(new Set(keys).size, keys.length, `${sec.id}/${q.id}/${b.label} 选项键重复`)
        assert.ok(b.answer.length > 0, `${sec.id}/${q.id}/${b.label} 无答案`)
        if (b.mode === 'single') assert.equal(b.answer.length, 1, `${sec.id}/${q.id}/${b.label} 单选空答案多于 1`)
        for (const a of b.answer) assert.ok(keys.includes(a), `${sec.id}/${q.id}/${b.label} 答案 ${a} 不在本空选项内`)
      }
      if (q.answerable !== false) {
        assert.deepEqual(q.answer, q.blanks.flatMap(b => b.answer), `${sec.id}/${q.id} 兼容 answer 不等于各空拼接`)
        assert.deepEqual(q.options, q.blanks[0].options, `${sec.id}/${q.id} 兼容 options 不等于第一空选项`)
      }
    }
  }
  assert.ok(n >= 14, `期望至少 14 道多空题，实际 ${n}`)
})

test('judgeBlank：逐空集合判分', () => {
  const b = { answer: ['C'] }
  assert.equal(judgeBlank(b, ['C']), true)
  assert.equal(judgeBlank(b, ['D']), false)
  assert.equal(judgeBlank({ answer: ['I', 'IV', 'VI'] }, ['VI', 'I', 'IV']), true)
  assert.equal(judgeBlank({ answer: ['I', 'IV', 'VI'] }, ['I', 'IV']), false)
  assert.equal(judgeBlank({ answer: [] }, ['A']), false)
})

test('judgeBlanks：全空皆对才算整题对', () => {
  const q = {
    blanks: [
      { label: '①', answer: ['C'] },
      { label: '②', answer: ['B'] },
    ],
  }
  assert.equal(judgeBlanks(q, { '①': { pick: ['C'] }, '②': { pick: ['B'] } }).all, true)
  assert.equal(judgeBlanks(q, { '①': { pick: ['C'] }, '②': { pick: ['C'] } }).all, false)
  assert.equal(judgeBlanks(q, { '①': { pick: ['C'] } }).all, false, '缺空不得判对')
  assert.deepEqual(judgeBlanks(q, { '①': { pick: ['C'] }, '②': { pick: ['B'] } }).byBlank, { '①': true, '②': true })
})

test('flattenBlanks：按空序拼兼容 pick', () => {
  const q = { blanks: [{ label: '①', answer: ['C'] }, { label: '②', answer: ['B'] }, { label: '③', answer: ['I', 'IV'] }] }
  assert.deepEqual(flattenBlanks(q, { '①': { pick: ['C'] }, '②': { pick: ['B'] }, '③': { pick: ['IV', 'I'] } }), ['C', 'B', 'IV', 'I'])
})
