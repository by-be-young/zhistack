import { questionsDs } from './ds.js'
import { questionsCo } from './co.js'
import { questionsOs } from './os.js'
import { questionsCn } from './cn.js'
import { questionsMath } from './math.js'
import { questionsEn } from './en.js'
import { questionsPol } from './pol.js'
import { questionsPolExercise } from './politics.js'
import { questionsExercise } from './exercise.js'
import { withKnowledgeIds } from './normalize.js'

// 站内题：日常组卷与知识点专项使用，随首屏打包（1691 道：164 道自建 + 1071 道 408 经典练习 + 456 道政治模拟）。
export const questions = [
  ...questionsDs, ...questionsCo, ...questionsOs, ...questionsCn,
  ...questionsMath, ...questionsEn, ...questionsPol, ...questionsPolExercise, ...questionsExercise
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
