// 已合并/下线的旧书目 id → 现行书目 id。
// 2027 张宇基础30讲三册合一后，旧链接与阅读记录仍按旧 bookId 存取，统一在这里落到新书。
export const bookAliases = {
  'book-zy-30j-xd': 'book-zy-30j',
  'book-zy-30j-gl': 'book-zy-30j'
}

export function resolveBookId(id) {
  return bookAliases[id] || id
}