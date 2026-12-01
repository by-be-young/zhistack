import { subjects, subjectMap } from './subjects.js'
import { books, bookMap, chaptersByBook } from './books.js'
import { knowledge, knowledgeById, knowledgeByChapter, knowledgeBySubject } from './knowledge/index.js'
import { questions, allQuestions, questionById, questionsByKnowledge, questionsBySubject, paperQuestions, loadPaperQuestions, isPaperQuestionsLoaded, bookQuestions, loadBookQuestions, isBookQuestionsLoaded, bookQuizBooks } from './questions/index.js'
import { papers, paperById, papersByYear, papersBySubject } from './papers/index.js'
import { cards, cardById, cardsBySubject, rarityMeta, rarityOrder } from './cards.js'
import { dailyTasks, weeklyTasks, achievementDefs } from './tasks.js'

// 章节（含父章）到知识点的聚合
const chapterKnowledge = {}
for (const book of books) {
  for (const ch of book.chapters) {
    const ids = [ch.id, ...(ch.children || []).map(c => c.id)]
    let list = ids.flatMap(id => knowledgeByChapter[id] || [])

    // 全文读本的章节 id 带 w 前缀（osw- / cnw- / dsw-），知识点仍按原章节 id 归档。
    // 章级回落到原书章索引，节级按考点编号前缀匹配，避免书目页出现「0 个知识点」。
    if (book.text) {
      if (!list.length) {
        const cm = /^(osw|cnw|dsw)-ch(\d+)$/.exec(ch.id)
        if (cm) list = knowledgeByChapter[`${cm[1].slice(0, 2)}-ch${cm[2]}`] || []
      }
      for (const sub of ch.children || []) {
        const sm = /^(osw|cnw|dsw)-(\d+)-(\d+)$/.exec(sub.id)
        if (!sm) continue
        const subj = sm[1].slice(0, 2)
        const prefix = `${subj.toUpperCase()}-${sm[2]}.${sm[3]}-`
        chapterKnowledge[sub.id] = (knowledgeBySubject[subj] || [])
          .filter(k => (k.gid || '').startsWith(prefix))
      }
    }

    chapterKnowledge[ch.id] = list
  }
}

const chapterQuestions = {}
for (const [chapterId, list] of Object.entries(chapterKnowledge)) {
  chapterQuestions[chapterId] = list.flatMap(k => questionsByKnowledge[k.id] || [])
}

export const dataVersion = '1.0.0'

export {
  subjects, subjectMap, books, bookMap, chaptersByBook,
  knowledge, knowledgeById, knowledgeByChapter, knowledgeBySubject, chapterKnowledge, chapterQuestions,
  questions, allQuestions, questionById, questionsByKnowledge, questionsBySubject, paperQuestions,
  loadPaperQuestions, isPaperQuestionsLoaded,
  bookQuestions, loadBookQuestions, isBookQuestionsLoaded, bookQuizBooks,
  papers, paperById, papersByYear, papersBySubject,
  cards, cardById, cardsBySubject, rarityMeta, rarityOrder,
  dailyTasks, weeklyTasks, achievementDefs
}
