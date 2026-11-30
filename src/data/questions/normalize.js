// 题库规范化：英语真题按题型补辅助考点，其余题目保留主考点，避免把“同章相关卡”误标成考点。
import { knowledgeById } from '../knowledge/index.js'

const enSecondary = n => {
  if (n <= 20) return ['k-en-002', 'k-en-005']
  if (n <= 40) return ['k-en-019']
  if (n <= 45) return ['k-en-010', 'k-en-019']
  if (n <= 50) return ['k-en-003', 'k-en-020']
  return ['k-en-017']
}

// 主考点 knowledgeId 保持不变；knowledgeIds 首位始终是主考点。
export const withKnowledgeIds = q => {
  if (Array.isArray(q.knowledgeIds) && q.knowledgeIds.length) return q
  const primary = q.knowledgeId
  if (!primary) return { ...q, knowledgeIds: [] }
  const extra = q.subject === 'en' && q.paperOnly && q.number
    ? enSecondary(q.number) : []
  const ids = [primary, ...extra]
    .filter(id => knowledgeById[id])
    .filter((id, i, arr) => arr.indexOf(id) === i)
    .slice(0, 3)
  return { ...q, knowledgeIds: ids }
}
