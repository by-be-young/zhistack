// 书内习题：数据体检 + 存档/判分单测
// 运行：node --test scripts/test-quiz.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const QUIZ_DIR = process.env.QUIZ_DIR ? path.resolve(process.env.QUIZ_DIR) : path.join(ROOT, 'public/booktext/os-wd2025/quiz')

// localStorage 桩
const store = new Map()
globalThis.localStorage = {
  getItem: k => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: k => store.delete(k),
}

const find = fs.readdirSync(QUIZ_DIR).filter(f => f.endsWith('.json') && f !== 'index.json')
const all = find.map(f => JSON.parse(fs.readFileSync(path.join(QUIZ_DIR, f), 'utf8')))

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

const { judge, record, sectionItems, clearItem, resetSection, stats } = await import(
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
