// 王道《2025 计算机组成原理考研复习指导》的节号 → 站内计组考点（k-co-*）。
//
// 站内计组考点沿用唐朔飞本的编号（CO-1.1 … CO-8.2），与王道本的节号并不对齐
// （王道第 4 章是指令系统、第 5 章是 CPU，唐朔飞本对应内容在第 6、7 章），
// 所以这本书按节号显式挂接，不按考点编号前缀猜，避免把考点挂到错的章节。
//
// 键为节号（与 src/data/booktext/co-wd2025.js 的节 id 后两段对应，如 cow-2-1 → "2.1"）；
// 值按优先级排列，第一位是该节习题的主考点。
export const coKnowledgeBySection = {
  '1.1': ['k-co-001'],
  '1.2': ['k-co-001'],
  '1.3': ['k-co-001'],
  '1.4': ['k-co-001'],
  '1.5': ['k-co-001'],

  '2.1': ['k-co-011', 'k-co-002'],
  '2.2': ['k-co-012'],
  '2.3': ['k-co-013', 'k-co-014'],
  '2.4': ['k-co-012'],
  '2.5': ['k-co-012'],

  '3.1': ['k-co-004'],
  '3.2': ['k-co-005'],
  '3.3': ['k-co-004'],
  '3.4': ['k-co-022'],
  '3.5': ['k-co-006'],
  '3.6': ['k-co-007'],
  '3.7': ['k-co-006'],
  '3.8': ['k-co-006'],

  '4.1': ['k-co-015'],
  '4.2': ['k-co-015'],
  '4.3': ['k-co-015'],
  '4.4': ['k-co-016'],
  '4.5': ['k-co-015'],
  '4.6': ['k-co-015'],

  '5.1': ['k-co-017'],
  '5.2': ['k-co-018'],
  '5.3': ['k-co-018'],
  '5.4': ['k-co-021'],
  '5.5': ['k-co-009'],
  '5.6': ['k-co-019', 'k-co-020'],
  '5.7': ['k-co-019'],
  '5.8': ['k-co-019'],
  '5.9': ['k-co-019'],

  '6.1': ['k-co-003'],
  '6.2': ['k-co-003'],
  '6.3': ['k-co-003'],
  '6.4': ['k-co-003'],

  '7.1': ['k-co-008'],
  '7.2': ['k-co-008'],
  '7.3': ['k-co-008', 'k-co-010'],
  '7.4': ['k-co-008'],
  '7.5': ['k-co-008']
}

/** 节 id（cow-2-1）→ 节号（"2.1"）。 */
export function coSectionNo(sectionId) {
  const m = /^cow-(\d+)-(\d+)$/.exec(String(sectionId || ''))
  return m ? `${m[1]}.${m[2]}` : ''
}

/** 章 id（cow-ch3）→ 该章所有节挂到的考点（去重，节序）。 */
export function coKnowledgeByChapter(chapterId) {
  const m = /^cow-ch(\d+)$/.exec(String(chapterId || ''))
  if (!m) return []
  const out = []
  for (const [no, ids] of Object.entries(coKnowledgeBySection)) {
    if (no.split('.')[0] !== m[1]) continue
    for (const id of ids) if (!out.includes(id)) out.push(id)
  }
  return out
}
