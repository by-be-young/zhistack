import { papersMeta } from './meta.js'

// 只加载试卷元信息（标题、年份、qids、题量等），不把 4313 道原卷题塞进首屏。
// 题目详情由 src/data/questions/paperQuestions.js 在真题作答/复盘时按需加载。
export const papers = papersMeta

export const paperById = Object.fromEntries(papers.map(p => [p.id, p]))

export const papersByYear = papers.reduce((acc, p) => {
  (acc[p.year] ||= []).push(p)
  return acc
}, {})

export const papersBySubject = papers.reduce((acc, p) => {
  for (const s of p.subjects) (acc[s] ||= []).push(p)
  return acc
}, {})
