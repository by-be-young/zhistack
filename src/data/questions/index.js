import { questionsDs } from './ds.js'
import { questionsCo } from './co.js'
import { questionsOs } from './os.js'
import { questionsCn } from './cn.js'
import { questionsMath } from './math.js'
import { questionsMathExercise } from './mathExercise.js'
import { questionsEn } from './en.js'
import { questionsPol } from './pol.js'
import { questionsPolExercise } from './politics.js'
import { questionsExercise } from './exercise.js'
import { withKnowledgeIds } from './normalize.js'
import { bookQuizBooks, fetchBookQuiz } from './bookQuestions.js'
export { bookQuizBooks }

// 站内题：日常组卷与知识点专项使用，随首屏打包（2907 道：164 道自建 + 1071 道 408 经典练习 + 456 道政治模拟 + 1216 道数学章节题）。
export const questions = [
  ...questionsDs, ...questionsCo, ...questionsOs, ...questionsCn,
  ...questionsMath, ...questionsMathExercise, ...questionsEn, ...questionsPol, ...questionsPolExercise, ...questionsExercise
].map(withKnowledgeIds)

// 真题原卷题：体积占绝大多数，改为按需加载；加载完成后合并到 questionById/allQuestions。
export const paperQuestions = []

export const allQuestions = [...questions]

export const questionById = Object.fromEntries(allQuestions.map(q => [q.id, q]))

export const questionsByKnowledge = questions.reduce((acc, q) => {
  for (const kid of q.knowledgeIds || [q.knowledgeId]) {
    if (!kid) continue
    (acc[kid] ||= []).push(q)
  }
  return acc
}, {})

export const questionsBySubject = questions.reduce((acc, q) => {
  (acc[q.subject] ||= []).push(q)
  return acc
}, {})

let paperLoaded = false
let paperLoadPromise = null

export function isPaperQuestionsLoaded() {
  return paperLoaded
}

/**
 * 按需加载真题原卷题（约 4300 道）。
 * 只在真题列表、真题作答/复盘、含原卷题的错题本等页面调用；首屏不加载。
 */
export function loadPaperQuestions() {
  if (paperLoaded) return Promise.resolve(paperQuestions)
  if (paperLoadPromise) return paperLoadPromise
  paperLoadPromise = import('./paperQuestions.js').then(mod => {
    const list = mod.paperQuestions || []
    paperQuestions.push(...list)
    for (const q of list) {
      allQuestions.push(q)
      questionById[q.id] = q
    }
    paperLoaded = true
    return paperQuestions
  }).catch(err => {
    paperLoadPromise = null
    throw err
  })
  return paperLoadPromise
}

/* ---------------- 书库习题（可选入池） ----------------
   书内「本节习题精选」正文在 public/booktext/<base>/quiz/，按读本、按需拉取。
   加载后合并进 questionById/allQuestions，题目带 bookOnly 标记；
   默认不进入组卷池，只有练习中心打开「书库题参与抽题」才会被抽取（见 core/paper.js）。 */
export const bookQuestions = []

const loadedBookIds = new Set()
const bookPending = new Map()

/** 指定科目的书库习题是否已装载完毕；不传科目视为全部读本。 */
export function isBookQuestionsLoaded(subjects = []) {
  const list = bookQuizBooks.filter(b => !subjects?.length || subjects.includes(b.subject))
  return list.every(b => loadedBookIds.has(b.id))
}

export function loadBookQuestions(subjects = []) {
  const todo = bookQuizBooks
    .filter(b => !subjects?.length || subjects.includes(b.subject))
    .filter(b => !loadedBookIds.has(b.id))
  if (!todo.length) return Promise.resolve(bookQuestions)

  const jobs = todo.map(book => {
    if (bookPending.has(book.id)) return bookPending.get(book.id)
    const job = fetchBookQuiz(book).then(list => {
      for (const q of list) {
        if (questionById[q.id]) continue
        bookQuestions.push(q)
        allQuestions.push(q)
        questionById[q.id] = q
      }
      loadedBookIds.add(book.id)
      bookPending.delete(book.id)
      return list
    }).catch(err => {
      bookPending.delete(book.id)
      throw err
    })
    bookPending.set(book.id, job)
    return job
  })
  return Promise.all(jobs).then(() => bookQuestions)
}
