import { archive, save } from '../storage/archive.js'

const DEFAULTS = { fontSize: 17, lineHeight: 2, materialSize: 15 }

/** 阅读偏好（书库 / 资料 / 材料共用），持久化在 archive.settings.reader。 */
export function readerPrefs() {
  const st = archive.settings
  if (!st.reader || typeof st.reader !== 'object') st.reader = { ...DEFAULTS }
  const r = st.reader
  for (const k of Object.keys(DEFAULTS)) {
    if (typeof r[k] !== 'number' || !Number.isFinite(r[k])) r[k] = DEFAULTS[k]
  }
  return r
}

export function setReaderPref(key, value, { min, max } = {}) {
  const r = readerPrefs()
  let v = Number(value)
  if (!Number.isFinite(v)) return r[key]
  if (min != null) v = Math.max(min, v)
  if (max != null) v = Math.min(max, v)
  r[key] = Math.round(v * 100) / 100
  save()
  return r[key]
}