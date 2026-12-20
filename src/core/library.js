// 收藏书架：只存书目 id，数组顺序即书架上从左到右的摆放顺序（最新收藏在最前）。
// 状态并进 archive，随备份与云端同步一起走，不单独占一个 localStorage 键。
import { archive, save } from '../storage/archive.js'
import { bookMap } from '../data/index.js'
import { resolveBookId } from '../data/bookAliases.js'

function storedIds() {
  const list = archive.library?.favorites
  return Array.isArray(list) ? list : []
}

/** 已收藏且仍在书库里的书目，按收藏顺序返回（旧分册 id 自动落到合并后的书目）。 */
export function favoriteBooks() {
  return [...new Set(storedIds().map(resolveBookId))].map(id => bookMap[id]).filter(b => b && b.text)
}

export function isFavorite(bookId) {
  return storedIds().some(id => resolveBookId(id) === bookId)
}

/**
 * 切换收藏：加入时放到书架最前，移出时保持其余顺序。
 * 返回 true 表示本次加入，false 表示本次移出，null 表示书目不在书库。
 */
export function toggleFavorite(bookId) {
  if (!bookMap[bookId]?.text) return null
  const lib = (archive.library ||= { favorites: [] })
  if (!Array.isArray(lib.favorites)) lib.favorites = []
  const stored = lib.favorites.map(resolveBookId)
  const exists = stored.includes(bookId)
  lib.favorites = exists
    ? stored.filter(id => id !== bookId)
    : [bookId, ...stored.filter(id => id !== bookId)]
  save(true)
  return !exists
}
