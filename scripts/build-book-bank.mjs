// 生成书库题库：data/bookquiz/ 的原始 quiz JSON → src/data/quizbank/<subject>.json
//
// 书库习题只保留一份题目正文，格式与站内题、原卷题一致（id / subject / type /
// difficulty / stem / options / answer / explain / knowledgeId / knowledgeIds）。
// 读本的目录与正文不再携带题目，阅读页按「节 id → 题 id」从题库取题。
//
// 用法：npm run build:bookbank
// 数据源：data/bookquiz/<base>/{index.json,<sectionId>.json}（由 build-book-quiz.py 生成）
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { textBooks } from '../src/data/booktext.js'
import { knowledgeById, knowledgeByChapter } from '../src/data/knowledge/index.js'
import { sectionKnowledgeIds, sectionQuestionRules } from '../src/data/booktext/book-knowledge.js'
import { prepareQuizText } from '../src/core/mdtext.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC_DIR = path.join(ROOT, 'data', 'bookquiz')
const OUT_DIR = path.join(ROOT, 'src', 'data', 'quizbank')
const BANK_BY_SUBJECT = { ds: 'ds', co: 'co', os: 'os', cn: 'cn', math: 'math' }
const MANUAL_FILE = path.join(SRC_DIR, 'manual-answers.json')

// 人工补录：键为 `${bookId}/${sectionId}/${qid}`。原书缺答案时不再丢弃题目，
// 优先用这里的答案/解析，仍缺则构建直接失败，避免出现「题没了但没人发现」。
let manualAnswers = {}
if (fs.existsSync(MANUAL_FILE)) {
  try {
    manualAnswers = JSON.parse(fs.readFileSync(MANUAL_FILE, 'utf8'))
  } catch (err) {
    throw new Error(`无法解析 ${MANUAL_FILE}: ${err.message}`)
  }
}
const manualFor = (book, sectionId, qid) => manualAnswers?.[book.id]?.[sectionId]?.[qid] || null

const TYPE_MAP = { single: 'single', multiple: 'multiple', judge: 'judge', subjective: 'subjective' }

const normalizeOptions = options => (options || [])
  .map(o => ({ key: String(o?.key || '').trim().toUpperCase(), text: prepareQuizText(o?.text) }))
  .filter(o => o.key)

const normalizeAnswer = answer => (answer || [])
  .map(a => String(a || '').trim().toUpperCase())
  .filter(Boolean)

/** 章兜底：dsw-ch2 → ds-ch2；新考点可能挂在子章（ds-ch5-4）上，这里只按顶层章兜底。 */
function chapterFallback(book, chapterId) {
  const key = String(chapterId || '').replace(/^([a-z]+)w-/, '$1-')
  const list = knowledgeByChapter[key] || knowledgeByChapter[chapterId] || []
  return list.filter(k => k.subject === book.subject).map(k => k.id)
}

/** 节内候选考点：显式映射优先，缺失时按章兜底（正常情况下不应触发）。 */
function candidatesFor(book, sectionId, chapterId) {
  const explicit = sectionKnowledgeIds(book.id, sectionId)
  if (explicit.length) return { ids: explicit, fallback: false }
  const list = chapterFallback(book, chapterId)
  if (list.length) return { ids: list, fallback: true }
  return { ids: [], fallback: true }
}

/** 题干关键词 → 节内主考点：规则命中优先，否则按考点标题/标签与题干的词面重合打分。
    只读题干，不读选项：选项里常出现其他考点的名词（如「共享」「索引」），会把题带偏。 */
function pickPrimary(sectionId, ids, stemText, fullText) {
  const rules = sectionQuestionRules[sectionId] || []
  for (const rule of rules) {
    if (!ids.includes(rule.kid)) continue
    if (rule.match.some(k => stemText.includes(String(k).toLowerCase()))) return rule.kid
  }
  const scoreOf = text => {
    let best = ''
    let bestScore = 0
    for (const id of ids) {
      const kp = knowledgeById[id]
      if (!kp) continue
      let score = 0
      const segs = String(kp.title || '').toLowerCase()
        .split(/[：:、，,/（）()·—\s]+/)
        .flatMap(x => x.split(/[的与和及]/))
        .filter(x => x.length >= 2)
      for (const seg of segs) if (text.includes(seg)) score += 3
      for (const tag of kp.tags || []) {
        const t = String(tag).toLowerCase()
        if (t.length >= 2 && text.includes(t)) score += 2
      }
      if (score > bestScore) { best = id; bestScore = score }
    }
    return best
  }
  return scoreOf(stemText) || scoreOf(fullText) || ids[0]
}

function baseMeta(book, sectionId, meta, ids, primary) {
  return {
    subject: book.subject,
    knowledgeId: primary,
    knowledgeIds: ids,
    source: 'book',
    bookOnly: true,
    bookId: book.id,
    bookTitle: book.title,
    bookBase: book.base,
    bookSectionId: sectionId,
    bookSectionTitle: meta.sectionTitle || sectionId,
    bookChapterId: meta.chapterId || '',
    bookChapterTitle: meta.chapterTitle || ''
  }
}

/** 单题转换；多空题按「每空一题」拆开，题型沿用该空的单选/多选。 */
function convert(book, sectionId, meta, q, stats) {
  const candidates = candidatesFor(book, sectionId, meta.chapterId)
  if (candidates.fallback) stats.fallback += 1
  if (!candidates.ids.length) { stats.orphan += 1; return [] }

  const stem = prepareQuizText(q.stem)
  const manual = manualFor(book, sectionId, q.id)
  const explain = prepareQuizText((q.explanation || '').trim() || manual?.explanation || '')
  const optionText = (q.options || []).map(o => o?.text || '').join(' ')
  const stemText = stem.toLowerCase()
  const fullText = `${stem} ${optionText}`.toLowerCase()
  const primary = pickPrimary(sectionId, candidates.ids, stemText, fullText)
  const ids = [primary, ...candidates.ids.filter(id => id !== primary)]
    .filter(id => knowledgeById[id] && knowledgeById[id].subject === book.subject)
    .slice(0, 3)
  if (!ids.length) { stats.orphan += 1; return [] }

  const shared = baseMeta(book, sectionId, meta, ids, primary)
  const id = `bq-${sectionId}-${q.id}`
  const type = TYPE_MAP[q.type] || (q.blanks?.length ? 'blanks' : 'single')

  if (type === 'subjective') {
    if (!explain) throw new Error(`书库主观题缺参考答案：${id}（请在 data/bookquiz/manual-answers.json 补录）`)
    stats.byType.subjective += 1
    return [{
      ...shared,
      id,
      bookQuizId: q.id,
      no: q.no || '',
      type: 'subjective',
      subtype: 'essay',
      difficulty: 3,
      stem,
      options: [],
      answer: [],
      explain,
      referenceAnswer: explain,
      score: 10
    }]
  }

  if (type === 'blanks') {
    return (q.blanks || []).flatMap((b, i) => {
      const options = normalizeOptions(b.options)
      const rawAnswer = normalizeAnswer(b.answer)
      const answer = rawAnswer.length ? rawAnswer : normalizeAnswer(manual?.blanks?.[b.label]?.answer)
      if (!answer.length || options.length < 2) throw new Error(`书库多空题缺答案/选项：${id}-b${i + 1}（请在 data/bookquiz/manual-answers.json 补录）`)
      stats.byType[b.mode === 'multi' ? 'multiple' : 'single'] += 1
      return [{
        ...shared,
        id: `${id}-b${i + 1}`,
        bookQuizId: q.id,
        no: `${q.no || ''}-${b.label}`,
        type: b.mode === 'multi' ? 'multiple' : 'single',
        difficulty: 2,
        stem: `${stem}\n\n（多空题：本题只作答第 ${b.label} 空。）`,
        options,
        answer,
        explain
      }]
    })
  }

  if (type === 'judge') {
    const rawAnswer = normalizeAnswer(q.answer)
    const answer = rawAnswer.length ? rawAnswer : normalizeAnswer(manual?.answer)
    if (!answer.length) throw new Error(`书库判断题缺答案：${id}（请在 data/bookquiz/manual-answers.json 补录）`)
    stats.byType.judge += 1
    return [{
      ...shared, id, bookQuizId: q.id, no: q.no || '', type: 'judge', difficulty: 2, stem, options: [], answer, explain
    }]
  }

  const options = normalizeOptions(q.options)
  const rawAnswer = normalizeAnswer(q.answer)
  const answer = rawAnswer.length ? rawAnswer : normalizeAnswer(manual?.answer)
  // 书里把「（）…（）」双空题也印在单项选择里，答案会挂两个字母；按多选收录，避免 UI 只让选一个。
  const single = type === 'multiple' || answer.length > 1 ? 'multiple' : 'single'
  if (!answer.length || options.length < 2) throw new Error(`书库题缺答案/选项：${id}（请在 data/bookquiz/manual-answers.json 补录）`)
  stats.byType[single] += 1
  return [{
    ...shared, id, bookQuizId: q.id, no: q.no || '', type: single, difficulty: 2, stem, options, answer, explain
  }]
}

const sectionMeta = new Map()
for (const book of textBooks) {
  for (const chapter of book.chapters || []) {
    for (const section of chapter.children || []) {
      sectionMeta.set(section.id, {
        chapterId: chapter.id,
        chapterTitle: chapter.title || '',
        sectionTitle: section.title || ''
      })
    }
  }
}

const banks = {}
const index = {}
const statsByBook = {}
let total = 0

for (const book of textBooks) {
  if (!book?.text?.base) continue
  const subject = book.subject
  const baseName = String(book.text.base).replace(/^booktext\//, '')
  const root = path.join(SRC_DIR, baseName)
  const indexFile = path.join(root, 'index.json')
  if (!fs.existsSync(indexFile)) continue
  const sectionIds = JSON.parse(fs.readFileSync(indexFile, 'utf8'))
  const stats = { fallback: 0, orphan: 0, dropped: 0, byType: { single: 0, multiple: 0, judge: 0, subjective: 0 } }
  const list = []
  let bookSections = 0
  for (const sectionId of sectionIds) {
    const file = path.join(root, `${sectionId}.json`)
    if (!fs.existsSync(file)) continue
    const quiz = JSON.parse(fs.readFileSync(file, 'utf8'))
    const meta = sectionMeta.get(sectionId) || { chapterId: '', sectionTitle: sectionId }
    const ids = []
    for (const q of quiz?.questions || []) {
      if (!q?.id) continue
      // 原书缺页等无法成题的（raw 里显式标 drop），跳过并计入 stats.dropped，不做静默丢弃
      if (q.drop) { stats.dropped += 1; continue }
      const out = convert(book, sectionId, meta, q, stats)
      for (const item of out) { list.push(item); ids.push(item.id) }
    }
    if (ids.length) index[sectionId] = ids
    if (ids.length) bookSections += 1
  }
  if (!BANK_BY_SUBJECT[subject]) continue
  banks[subject] = list
  statsByBook[book.id] = { subject, sections: bookSections, questions: list.length, ...stats }
  total += list.length
}

fs.mkdirSync(OUT_DIR, { recursive: true })
for (const [subject, list] of Object.entries(banks)) {
  fs.writeFileSync(path.join(OUT_DIR, `${subject}.json`), JSON.stringify(list), 'utf8')
}

const loaderLines = Object.keys(banks)
  .map(s => `  ${s}: () => import('./${s}.json')`)
  .join(',\n')

const out = `// 自动生成，勿手改：npm run build:bookbank
// 书库习题的题库本体，格式与站内题/原卷题一致；读本只按节引用这里的题目 id。
export const bookQuizBySection = ${JSON.stringify(index)}

export const bookQuizStats = ${JSON.stringify(statsByBook, null, 2)}

export const bookQuizBanks = {
${loaderLines}
}
`
fs.writeFileSync(path.join(OUT_DIR, 'index.js'), out, 'utf8')

console.log(`书库题库：${total} 题，${Object.keys(index).length} 节`)
for (const [bookId, s] of Object.entries(statsByBook)) {
  console.log(`  ${bookId}: ${s.questions} 题 / ${s.sections} 节 · 单选 ${s.byType.single} · 多选 ${s.byType.multiple} · 判断 ${s.byType.judge} · 主观 ${s.byType.subjective} · 章兜底 ${s.fallback} · 无考点 ${s.orphan} · 丢弃 ${s.dropped}`)
}