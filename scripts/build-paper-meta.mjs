// 生成 src/data/papers/meta.js：试卷列表只随首屏加载元信息，
// 4313 道原卷题仍由 src/data/questions/paperQuestions.js 按需加载。
// 用法：node scripts/build-paper-meta.mjs
import { readdirSync, writeFileSync } from 'node:fs'

const dir = new URL('../src/data/papers/', import.meta.url)
const metaUrl = new URL('../src/data/papers/meta.js', import.meta.url)
let oldOrder = []
try {
  oldOrder = (await import(metaUrl)).papersMeta.map(p => p.id)
} catch (e) { /* 首次生成 */ }

const files = readdirSync(dir).filter(f => /^\d{4}-.+\.js$/.test(f))
const papers = []
for (const file of files) {
  const mod = await import(new URL(file, dir))
  const paper = Object.values(mod).find(v => v && !Array.isArray(v) && typeof v === 'object' && v.id && v.qids && v.title)
  if (!paper) continue
  const qs = Object.values(mod).find(v => Array.isArray(v) && v[0]?.id?.startsWith('q-')) || []
  const subs = qs.filter(q => q.type === 'subjective')
  const fill = subs.filter(q => q.subtype === 'fill').length
  papers.push({
    ...paper,
    subjectiveCount: subs.length,
    subjectiveFill: fill,
    subjectiveScore: subs.reduce((n, q) => n + (q.score || 0), 0)
  })
}

const order = new Map(oldOrder.map((id, i) => [id, i]))
papers.sort((a, b) => (order.get(a.id) ?? 9999) - (order.get(b.id) ?? 9999))

const body = '// 由 scripts/build-paper-meta.mjs 生成：仅保留试卷元信息，题目数据走 paperQuestions 懒加载。\n' +
  'export const papersMeta = ' + JSON.stringify(papers, null, 2) + '\n'
writeFileSync(metaUrl, body)
console.log('papers', papers.length, 'qids', papers.reduce((n, p) => n + p.qids.length, 0),
  'subjective', papers.reduce((n, p) => n + p.subjectiveCount, 0))
