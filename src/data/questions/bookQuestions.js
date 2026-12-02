// 书库「本节习题精选」并入题库：按需从 public/booktext/<base>/quiz/ 拉取并转成题库题。
//
// 设计口径（见 docs/30）：
// - 书内习题的正文只有一份，题库练习与阅读页作答共用同一批题目内容；
// - 两套作答记录互不影响：阅读页仍写 zhizhan.bookquiz.v1，题库练习写入主档案；
// - 只有开启「书库题参与抽题」时才进入组卷池（bookOnly 标记，默认排除）。
import { textBooks } from '../booktext.js'
import { knowledgeById, knowledgeByChapter, knowledgeBySubject } from '../knowledge/index.js'
import { coKnowledgeBySection, coKnowledgeByChapter, coSectionNo } from '../booktext/co-wd2025-knowledge.js'
import { withKnowledgeIds } from './normalize.js'
import { prepareQuizText } from '../../core/mdtext.js'

const BASE = import.meta.env?.BASE_URL || '/'

const TYPE_MAP = { single: 'single', multiple: 'multiple', judge: 'judge', subjective: 'subjective' }

/** 有全文读本、且带 quiz 目录的书目（目前是 2025 王道三本）。 */
export const bookQuizBooks = textBooks
  .filter(b => b?.text?.base)
  .map(b => ({
    id: b.id,
    subject: b.subject,
    title: b.title,
    base: b.text.base,
    chapters: b.chapters || []
  }))

// 节 id → 章信息，用于给题目补「书名 / 章名 / 节名」，结果页与题卡据此展示来源。
const sectionMeta = new Map()
for (const book of bookQuizBooks) {
  for (const chapter of book.chapters) {
    for (const section of chapter.children || []) {
      sectionMeta.set(section.id, {
        chapterId: chapter.id,
        chapterTitle: chapter.title || '',
        sectionTitle: section.title || '',
        no: section.no || ''
      })
    }
  }
}

const subjectKnowledge = subject => knowledgeBySubject[subject] || []

/** 节 id（osw-1-1）→ 考点编号前缀（OS-1.1-）→ 本节知识点。王道计组按节号显式挂接。 */
function sectionKnowledges(book, sectionId) {
  if (book.id === 'book-co-wd2025') {
    const no = coSectionNo(sectionId)
    return (coKnowledgeBySection[no] || []).map(id => knowledgeById[id]).filter(Boolean)
  }
  const m = /^[a-z]+w-(\d+)-(\d+)$/.exec(String(sectionId || ''))
  if (!m) return []
  const prefix = `${book.subject.toUpperCase()}-${Number(m[1])}.${Number(m[2])}-`
  return subjectKnowledge(book.subject).filter(k => String(k.gid || '').startsWith(prefix))
}

/** 章 id（osw-ch2）→ 原书章索引（os-ch2）→ 本章知识点。王道计组取本章各节的并集。 */
function chapterKnowledges(book, chapterId) {
  if (book.id === 'book-co-wd2025') {
    return coKnowledgeByChapter(chapterId).map(id => knowledgeById[id]).filter(Boolean)
  }
  const key = String(chapterId || '').replace(/^([a-z]+)w-/, '$1-')
  return knowledgeByChapter[key] || knowledgeByChapter[chapterId] || []
}

/** 题目的主考点：本节第一个知识点；本节没有考点时回落到本章；最多带 3 个考点。 */
function knowledgeIdsFor(book, meta, sectionId) {
  const merged = [...sectionKnowledges(book, sectionId), ...chapterKnowledges(book, meta.chapterId)]
  const seen = new Set()
  const out = []
  for (const k of merged) {
    if (!k || k.subject !== book.subject || seen.has(k.id)) continue
    seen.add(k.id)
    out.push(k.id)
    if (out.length >= 3) break
  }
  return out
}

function normalizeOptions(options) {
  return (options || [])
    .map(o => ({ key: String(o?.key || '').trim().toUpperCase(), text: prepareQuizText(o?.text) }))
    .filter(o => o.key)
}

function normalizeAnswer(answer) {
  return (answer || []).map(a => String(a || '').trim().toUpperCase()).filter(Boolean)
}

function baseMeta(book, sectionId, meta, knowledgeIds) {
  return {
    subject: book.subject,
    knowledgeId: knowledgeIds[0] || null,
    knowledgeIds,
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

/** 单题转换；多空题（blanks）按「每空一题」拆开，题型沿用该空的单选/多选。 */
function toBankQuestions(book, sectionId, meta, q) {
  const kids = knowledgeIdsFor(book, meta, sectionId)
  const shared = baseMeta(book, sectionId, meta, kids)
  const stem = prepareQuizText(q.stem)
  const explain = prepareQuizText(q.explanation)
  const id = `bq-${sectionId}-${q.id}`
  const type = TYPE_MAP[q.type] || (q.blanks?.length ? 'blanks' : 'single')

  if (type === 'subjective') {
    if (!explain) return []
    return [withKnowledgeIds({
      ...shared,
      id,
      type: 'subjective',
      difficulty: 3,
      stem,
      options: [],
      answer: [],
      explain,
      referenceAnswer: explain,
      score: 10
    })]
  }

  if (type === 'blanks') {
    return (q.blanks || []).flatMap((b, i) => {
      const options = normalizeOptions(b.options)
      const answer = normalizeAnswer(b.answer)
      if (!answer.length || options.length < 2) return []
      return [withKnowledgeIds({
        ...shared,
        id: `${id}-b${i + 1}`,
        type: b.mode === 'multi' ? 'multiple' : 'single',
        difficulty: 2,
        stem: `${stem}\n\n（多空题：本题只作答第 ${b.label} 空。）`,
        options,
        answer,
        explain
      })]
    })
  }

  if (type === 'judge') {
    const answer = normalizeAnswer(q.answer)
    if (!answer.length) return []
    return [withKnowledgeIds({
      ...shared, id, type: 'judge', difficulty: 2, stem, options: [], answer, explain
    })]
  }

  const single = type === 'multiple' ? 'multiple' : 'single'
  const options = normalizeOptions(q.options)
  const answer = normalizeAnswer(q.answer)
  if (q.answerable === false || !answer.length || options.length < 2) return []
  return [withKnowledgeIds({
    ...shared, id, type: single, difficulty: 2, stem, options, answer, explain
  })]
}

function toBank(book, sectionId, quiz) {
  const meta = sectionMeta.get(sectionId) || {}
  const out = []
  for (const q of quiz?.questions || []) {
    if (!q || !q.id) continue
    out.push(...toBankQuestions(book, sectionId, meta, q))
  }
  return out
}

/** 拉取一本读本的全部书内习题（index.json 给出有习题的节，再逐节取题）。 */
export async function fetchBookQuiz(book) {
  const root = `${BASE}${book.base}/quiz`
  let ids = []
  try {
    const res = await fetch(`${root}/index.json`)
    if (!res.ok) return []
    ids = await res.json()
  } catch (e) {
    return []
  }
  if (!Array.isArray(ids) || !ids.length) return []

  const sections = await Promise.all(ids.map(async sid => {
    try {
      const res = await fetch(`${root}/${sid}.json`)
      if (!res.ok) return null
      return await res.json()
    } catch (e) {
      return null
    }
  }))

  const out = []
  sections.forEach((quiz, i) => {
    if (!quiz) return
    out.push(...toBank(book, ids[i], quiz))
  })
  return out
}
