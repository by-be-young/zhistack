// 书库「本节习题精选」并入题库：题目本体只有一份，在 src/data/quizbank/<subject>.json。
//
// 口径（见 docs/30）：
// - 书库题与站内题、原卷题同一套记录格式：id / subject / type / difficulty /
//   stem / options / answer / explain / knowledgeId / knowledgeIds；
// - 读本目录与正文不再携带题目，只按「节 id → 题 id」引用（bookQuizBySection）；
// - 题目带 bookOnly 标记，默认不进组卷池，只有练习中心打开「书库题参与抽题」才抽取；
// - 阅读页作答仍写 zhizhan.bookquiz.v1，与主档案互不影响。
import { textBooks } from '../booktext.js'
import { bookQuizBanks, bookQuizBySection, bookQuizStats } from '../quizbank/index.js'

/** 有全文读本、且带本节习题的书目（2025 王道四本 + 2026 张宇 1000 题）。 */
export const bookQuizBooks = textBooks
  .filter(b => b?.text?.base && (bookQuizStats[b.id]?.questions || 0) > 0)
  .map(b => ({
    id: b.id,
    subject: b.subject,
    title: b.title,
    base: b.text.base,
    chapters: b.chapters || [],
    quizCount: bookQuizStats[b.id]?.questions || 0
  }))

const bankCache = new Map()

/** 按科目装载题库分片，Promise 去重。 */
export function loadBookBank(subject) {
  if (!subject) return Promise.resolve([])
  if (bankCache.has(subject)) return bankCache.get(subject)
  const loader = bookQuizBanks[subject]
  if (!loader) return Promise.resolve([])
  const job = loader().then(mod => {
    const list = mod?.default || mod?.questions || []
    return Array.isArray(list) ? list : []
  }).catch(err => {
    bankCache.delete(subject)
    throw err
  })
  bankCache.set(subject, job)
  return job
}

/** 拉取一本书的全部书内习题（供练习中心按科目入池）。 */
export async function fetchBookQuiz(book) {
  if (!book?.subject) return []
  const list = await loadBookBank(book.subject)
  return list.filter(q => q.bookId === book.id)
}

/** 某节的书内习题：按 id 从题库分片取，保持原始题序。 */
export async function loadBookQuizForSection(bookId, sectionId) {
  const ids = bookQuizBySection[sectionId]
  if (!ids?.length) return []
  const book = bookQuizBooks.find(b => b.id === bookId)
  if (!book) return []
  const list = await loadBookBank(book.subject)
  const map = new Map(list.map(q => [q.id, q]))
  return ids.map(id => map.get(id)).filter(Boolean)
}

/** 该节是否有书内习题（阅读页据此决定是否渲染习题卡）。 */
export function hasBookQuiz(sectionId) {
  return !!bookQuizBySection[sectionId]?.length
}