// 构建前数据校验：主键、引用、枚举、答案合法性、分布。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { knowledge } from '../src/data/knowledge/index.js'
import { questions, allQuestions, loadPaperQuestions } from '../src/data/questions/index.js'
import { papers } from '../src/data/papers/index.js'
import { books, chaptersByBook } from '../src/data/books.js'
import { cards } from '../src/data/cards.js'
import { subjects } from '../src/data/subjects.js'
import { bookQuizBySection, bookQuizStats } from '../src/data/quizbank/index.js'

await loadPaperQuestions()

const errors = []
const warnings = []
const err = msg => errors.push(msg)
const warn = msg => warnings.push(msg)

const ids = new Set()
for (const k of knowledge) {
  if (ids.has(k.id)) err(`知识点 id 重复：${k.id}`)
  ids.add(k.id)
  for (const f of ['id', 'subject', 'chapterId', 'gid', 'title', 'summary']) {
    if (!k[f]) err(`知识点 ${k.id} 缺字段 ${f}`)
  }
  if (!Array.isArray(k.points) || k.points.length < 3) err(`知识点 ${k.id} 要点少于 3 条`)
  if (!Array.isArray(k.bookRefs) || !k.bookRefs.length) err(`知识点 ${k.id} 无书页映射`)
  if (!subjects.some(s => s.id === k.subject)) err(`知识点 ${k.id} 科目非法：${k.subject}`)
}

const bookIds = new Set(books.map(b => b.id))
const chapterIds = new Set(Object.values(chaptersByBook).flat().map(c => c.id))
for (const k of knowledge) {
  for (const ref of k.bookRefs || []) {
    if (!bookIds.has(ref.bookId)) err(`知识点 ${k.id} 书页引用书目不存在：${ref.bookId}`)
    if (!chapterIds.has(ref.chapterId)) err(`知识点 ${k.id} 书页引用章节不存在：${ref.chapterId}`)
    if (!Number.isFinite(ref.page)) err(`知识点 ${k.id} 页码非法`)
  }
  if (!chapterIds.has(k.chapterId)) err(`知识点 ${k.id} 章节不存在：${k.chapterId}`)
  for (const r of k.related || []) {
    if (r === k.id) err(`知识点 ${k.id} 自引用`)
    if (!knowledge.some(x => x.id === r)) err(`知识点 ${k.id} related 不存在：${r}`)
  }
}

const qids = new Set()
const stems = new Map()
for (const q of allQuestions) {
  if (qids.has(q.id)) err(`题目 id 重复：${q.id}`)
  qids.add(q.id)
  if (!knowledge.some(k => k.id === q.knowledgeId)) err(`题目 ${q.id} 主考点不存在：${q.knowledgeId}`)
  if (!Array.isArray(q.knowledgeIds) || !q.knowledgeIds.length) {
    err(`题目 ${q.id} 缺 knowledgeIds`)
  } else {
    if (q.knowledgeIds[0] !== q.knowledgeId) err(`题目 ${q.id} knowledgeIds 首项不是主考点`)
    if (new Set(q.knowledgeIds).size !== q.knowledgeIds.length) err(`题目 ${q.id} knowledgeIds 有重复`)
    if (q.knowledgeIds.length > 3) err(`题目 ${q.id} knowledgeIds 超过 3 个`)
    for (const kid of q.knowledgeIds) if (!ids.has(kid)) err(`题目 ${q.id} 关联考点不存在：${kid}`)
  }
  if (!['single', 'multiple', 'judge', 'subjective'].includes(q.type)) err(`题目 ${q.id} 题型非法`)
  if (![1, 2, 3].includes(q.difficulty)) err(`题目 ${q.id} 难度非法`)
  if (!q.explain || q.explain.length < 20) err(`题目 ${q.id} 解析过短`)
  if (!q.stem || q.stem.length < 6) err(`题目 ${q.id} 题干过短`)
  if (q.type === 'subjective') {
    if (!q.referenceAnswer || q.referenceAnswer.length < (q.answerText ? 4 : 20)) err(`主观题 ${q.id} 缺参考答案`)
    if (!Number.isFinite(q.score) || q.score <= 0) err(`主观题 ${q.id} 分值非法`)
    if (!Array.isArray(q.rubric) || !q.rubric.length) err(`主观题 ${q.id} 缺评分要点`)
    const sum = (q.rubric || []).reduce((s, r) => s + (Number(r.points) || 0), 0)
    if (sum !== q.score) err(`主观题 ${q.id} 评分要点合计 ${sum} ≠ 满分 ${q.score}`)
  } else if (q.type === 'judge') {
    if (!q.answer || q.answer.length !== 1 || !['T', 'F'].includes(q.answer[0])) err(`题目 ${q.id} 判断答案非法`)
  } else {
    const keys = new Set((q.options || []).map(o => o.key))
    if (keys.size < 4) err(`题目 ${q.id} 选项不足 4 个`)
    if (!q.answer?.length) err(`题目 ${q.id} 无答案`)
    for (const a of q.answer || []) if (!keys.has(a)) err(`题目 ${q.id} 答案 ${a} 不在选项中`)
    if (q.type === 'multiple' && (q.answer.length < 2 || q.answer.length > q.options.length)) {
      err(`题目 ${q.id} 多选正确项数量非法`)
    }
    if (q.type === 'single' && q.answer.length !== 1) err(`题目 ${q.id} 单选答案数量非法`)
  }
  const norm = (q.stem || '').replace(/\s+/g, '')
  if (stems.has(norm)) warn(`疑似重复题干：${q.id} 与 ${stems.get(norm)}`)
  else stems.set(norm, q.id)
}

// 书库题库：与站内题同格式，但不进 allQuestions；单独校验分片、考点与节映射。
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const bookQuizIds = new Set()
const bookQuizById = new Map()
let bookQuizTotal = 0
for (const subject of ['os', 'ds', 'cn', 'co', 'math']) {
  const file = path.join(ROOT, 'src/data/quizbank', `${subject}.json`)
  if (!fs.existsSync(file)) { err(`书库题库分片缺失：${subject}.json`); continue }
  const bank = JSON.parse(fs.readFileSync(file, 'utf8'))
  bookQuizTotal += bank.length
  for (const q of bank) {
    if (bookQuizIds.has(q.id)) err(`书库题 id 重复：${q.id}`)
    bookQuizIds.add(q.id)
    bookQuizById.set(q.id, q)
    if (q.source !== 'book' || q.bookOnly !== true) err(`书库题 ${q.id} 缺 source/bookOnly 标记`)
    if (!knowledge.some(k => k.id === q.knowledgeId)) err(`书库题 ${q.id} 主考点不存在：${q.knowledgeId}`)
    if (!Array.isArray(q.knowledgeIds) || !q.knowledgeIds.length) err(`书库题 ${q.id} 缺 knowledgeIds`)
    else {
      if (q.knowledgeIds[0] !== q.knowledgeId) err(`书库题 ${q.id} knowledgeIds 首项不是主考点`)
      if (q.knowledgeIds.length > 3) err(`书库题 ${q.id} knowledgeIds 超过 3 个`)
      for (const kid of q.knowledgeIds) if (!ids.has(kid)) err(`书库题 ${q.id} 关联考点不存在：${kid}`)
    }
    if (!['single', 'multiple', 'judge', 'subjective'].includes(q.type)) err(`书库题 ${q.id} 题型非法`)
    if (![1, 2, 3].includes(q.difficulty)) err(`书库题 ${q.id} 难度非法`)
    if (!q.stem || q.stem.length < 6) err(`书库题 ${q.id} 题干过短`)
    if (!q.explain) warn(`书库题 ${q.id} 无解析`)
    if (q.type === 'subjective') {
      if (!q.referenceAnswer) err(`书库主观题 ${q.id} 缺参考答案`)
    } else {
      const keys = new Set((q.options || []).map(o => o.key))
      if (!q.answer?.length) err(`书库题 ${q.id} 无答案`)
      for (const a of q.answer || []) if (!keys.has(a)) err(`书库题 ${q.id} 答案 ${a} 不在选项中`)
      if (q.type === 'single' && q.answer.length !== 1) err(`书库题 ${q.id} 单选答案数量非法`)
    }
    if (!q.bookSectionId || !q.bookId) err(`书库题 ${q.id} 缺节/书目引用`)
    const toc = (chaptersByBook[q.bookId] || []).flatMap(c => c.children || [])
    if (q.bookSectionId && !toc.some(s => s.id === q.bookSectionId)) err(`书库题 ${q.id} 节不存在于书目：${q.bookSectionId}`)
  }
  const stats = Object.values(bookQuizStats).filter(s => s.subject === subject)
  if (!stats.length) err(`书库统计缺少 ${subject}`)
  else if (stats.reduce((n, s) => n + s.questions, 0) !== bank.length) err(`书库统计题量与分片不一致：${subject} ${stats.reduce((n, s) => n + s.questions, 0)} ≠ ${bank.length}`)
}
const mappedIds = new Set(Object.values(bookQuizBySection).flat())
for (const qid of mappedIds) if (!bookQuizById.has(qid)) err(`书库节索引引用不存在的题：${qid}`)
for (const qid of bookQuizIds) if (!mappedIds.has(qid)) err(`书库题未挂到任何节：${qid}`)
for (const [sec, list] of Object.entries(bookQuizBySection)) {
  if (!list.length) err(`书库节索引为空：${sec}`)
  if (new Set(list).size !== list.length) err(`书库节索引有重复题：${sec}`)
}

for (const p of papers) {
  if (!p.qids?.length) err(`试卷 ${p.id} 无题目`)
  for (const qid of p.qids || []) {
    const q = allQuestions.find(x => x.id === qid)
    if (!q) err(`试卷 ${p.id} 引用题目不存在：${qid}`)
    if (q && q.paperId !== p.id) err(`试卷 ${p.id} 题目归属错误：${qid}`)
  }
  const sum = (p.qids || []).reduce((s, qid) => s + (allQuestions.find(x => x.id === qid)?.score || 0), 0)
  if (sum !== p.totalScore) err(`试卷 ${p.id} 题目分值合计 ${sum} ≠ 卷面满分 ${p.totalScore}`)
}

const cardIds = new Set()
for (const c of cards) {
  if (cardIds.has(c.id)) err(`卡 id 重复：${c.id}`)
  cardIds.add(c.id)
  if (!knowledge.some(k => k.id === c.knowledgeId)) err(`卡 ${c.id} 知识点不存在`)
  if (!['N', 'R', 'SR', 'SSR'].includes(c.rarity)) err(`卡 ${c.id} 稀有度非法`)
}

for (const s of subjects) {
  const kd = knowledge.filter(k => k.subject === s.id).length
  const qn = questions.filter(q => q.subject === s.id).length
  const cn = cards.filter(c => c.subject === s.id).length
  if (kd < 20) err(`${s.id} 知识点不足 20（当前 ${kd}）`)
  if (qn < 20) err(`${s.id} 题目不足 20（当前 ${qn}）`)
  if (cn < 12) err(`${s.id} 知识卡不足 12（当前 ${cn}）`)
}

if (!questions.some(q => q.type === 'multiple')) warn('题库缺少多选题')

console.log(`知识点 ${knowledge.length} · 站内题 ${questions.length} · 原卷题 ${allQuestions.length - questions.length} · 书库题 ${bookQuizTotal} · 试卷 ${papers.length} · 书目 ${books.length} · 知识卡 ${cards.length}`)
console.log(`覆盖：${subjects.map(s => `${s.short} ${knowledge.filter(k => k.subject === s.id).length} 点 / ${questions.filter(q => q.subject === s.id).length} 题`).join('，')}`)

if (warnings.length) {
  console.log('\n告警：')
  for (const w of warnings) console.log('  · ' + w)
}

if (errors.length) {
  console.error('\n硬错误：')
  for (const e of errors) console.error('  × ' + e)
  process.exit(1)
}
console.log('\n数据校验通过')
