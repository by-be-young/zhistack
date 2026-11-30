// 统一判断“是否作答”：数组看长度、文本看 trim、其余看是否有值。
export function hasAnswer(value) {
  if (Array.isArray(value)) return value.filter(Boolean).length > 0
  if (typeof value === 'string') return value.trim().length > 0
  return value !== null && value !== undefined && value !== false
}

export function answeredCountOf(answers) {
  return Object.values(answers || {}).filter(hasAnswer).length
}
