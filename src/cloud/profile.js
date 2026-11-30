// 知栈 - 账号资料（昵称 / 个性签名）
// 数据落在 kaoyan.profiles：id 才是唯一主键，nickname / signature 只是展示字段，随时可改。
import { reactive, readonly, watch } from 'vue'
import { getSupabase } from '../composables/supabaseClient.js'
import { useAuth } from '../composables/useAuth.js'

export const NICKNAME_MAX = 24
export const SIGNATURE_MAX = 60

const CACHE_PREFIX = 'zhizhan.profile.v1.'

const state = reactive({
  ready: false,
  loading: false,
  saving: false,
  error: '',
  userId: null,
  nickname: '',
  signature: '',
  avatarSeed: ''
})

let initialized = false
let loadSeq = 0
let rawSettings = {}

function storageGet(key) {
  try { return localStorage.getItem(key) } catch { return null }
}

function storageSet(key, value) {
  try { localStorage.setItem(key, value) } catch { /* 本地不可写时不影响云端 */ }
}

function cacheKey(uid) {
  return `${CACHE_PREFIX}${uid}`
}

function readCache(uid) {
  const raw = storageGet(cacheKey(uid))
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return {
      nickname: String(parsed.nickname || ''),
      signature: String(parsed.signature || ''),
      avatarSeed: String(parsed.avatar_seed || ''),
      settings: parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {}
    }
  } catch {
    return null
  }
}

function writeCache(uid) {
  if (!uid) return
  storageSet(cacheKey(uid), JSON.stringify({
    nickname: state.nickname,
    signature: state.signature,
    avatar_seed: state.avatarSeed,
    settings: rawSettings
  }))
}

function pickSignature(row) {
  if (row && Object.prototype.hasOwnProperty.call(row, 'signature')) {
    return String(row.signature || '')
  }
  const settings = row?.settings
  if (settings && typeof settings === 'object' && settings.signature) return String(settings.signature)
  return ''
}

function applyRow(row, uid) {
  if (!uid || useAuth().state.user?.id !== uid) return
  state.userId = uid
  state.nickname = String(row?.nickname || '').replace(/\s+/g, ' ').trim().slice(0, NICKNAME_MAX) || '考生'
  state.signature = String(pickSignature(row) || '').trim().slice(0, SIGNATURE_MAX)
  state.avatarSeed = String(row?.avatar_seed || '')
  rawSettings = row?.settings && typeof row.settings === 'object' ? { ...row.settings } : {}
  writeCache(uid)
}

function reset() {
  state.userId = null
  state.nickname = ''
  state.signature = ''
  state.avatarSeed = ''
  state.error = ''
  state.loading = false
  state.saving = false
  rawSettings = {}
}

function seedProfile(user) {
  const meta = user?.metadata || {}
  const raw = meta.nickname || meta.user_name || meta.full_name
    || String(user?.email || '').split('@')[0]
    || '考生'
  return {
    nickname: String(raw).replace(/\s+/g, ' ').trim().slice(0, NICKNAME_MAX) || '考生',
    avatarSeed: String(meta.avatar_url || '')
  }
}

function friendlyError(error) {
  const code = error?.code || ''
  const msg = error?.message || ''
  if (code === 'PGRST106' || /invalid schema|schema.*exposed/i.test(msg)) {
    return '云端数据库未暴露 kaoyan schema，请先执行 supabase/schema.sql'
  }
  if (code === 'PGRST205' || code === '42P01' || /could not find the table|relation.*does not exist/i.test(msg)) {
    return '云端资料表未创建，请先执行 supabase/schema.sql'
  }
  if (code === '42501' || /permission denied|row-level security/i.test(msg)) {
    return '没有资料写入权限，请确认已登录且 RLS 已执行'
  }
  if (code === '28000' || /not authenticated|jwt/i.test(msg)) {
    return '登录状态已失效，请重新登录'
  }
  if (code === '23514' || /check constraint/i.test(msg)) {
    return '昵称或签名长度不符合要求'
  }
  if (code === '23505' || /duplicate key/i.test(msg)) {
    return '资料行冲突，请刷新后重试'
  }
  return msg || '资料操作失败'
}

function isMissingSignatureColumn(error) {
  const code = error?.code || ''
  const msg = error?.message || ''
  return (code === '42703' || code === 'PGRST204') && /signature/i.test(msg)
}

async function refresh() {
  const user = useAuth().state.user
  if (!user?.id) {
    loadSeq++
    reset()
    state.ready = true
    return
  }

  const uid = user.id
  if (state.loading && state.userId === uid) return
  state.userId = uid

  const cached = readCache(uid)
  if (cached) {
    state.nickname = cached.nickname || ''
    state.signature = cached.signature || ''
    state.avatarSeed = cached.avatarSeed || ''
    rawSettings = cached.settings || {}
  }

  if (!getSupabase()) {
    state.loading = false
    state.ready = true
    return
  }

  const seq = ++loadSeq
  state.loading = true
  state.error = ''

  try {
    const sb = getSupabase()
    const { data, error } = await sb.from('profiles').select('*').maybeSingle()
    if (error) throw error
    if (seq !== loadSeq || useAuth().state.user?.id !== uid) return

    if (data) {
      applyRow(data, uid)
    } else {
      // 存量 Auth 用户可能还没有 kaoyan.profiles：客户端按本人权限补建
      const seed = seedProfile(user)
      const { data: created, error: insertError } = await sb
        .from('profiles')
        .insert({ id: uid, nickname: seed.nickname, avatar_seed: seed.avatarSeed, settings: {} })
        .select('*')
        .maybeSingle()
      if (insertError) throw insertError
      if (seq !== loadSeq || useAuth().state.user?.id !== uid) return
      applyRow(created || { nickname: seed.nickname, avatar_seed: seed.avatarSeed, settings: {} }, uid)
    }
  } catch (error) {
    if (seq === loadSeq && useAuth().state.user?.id === uid) state.error = friendlyError(error)
  } finally {
    if (seq === loadSeq) {
      state.loading = false
      state.ready = true
    }
  }
}

function normalizeNickname(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, NICKNAME_MAX)
}

function normalizeSignature(value) {
  return String(value ?? '').replace(/\r\n?/g, '\n').trim().slice(0, SIGNATURE_MAX)
}

async function save({ nickname, signature } = {}) {
  const user = useAuth().state.user
  if (!user?.id) throw new Error('请先登录后再设置昵称与签名')
  const sb = getSupabase()
  if (!sb) throw new Error('云端服务未配置，暂时无法保存资料')

  const nick = normalizeNickname(nickname)
  if (!nick) throw new Error('昵称不能为空')
  const sign = normalizeSignature(signature)
  const uid = user.id

  state.saving = true
  state.error = ''

  try {
    let row = null
    const first = await sb
      .from('profiles')
      .upsert({ id: uid, nickname: nick, signature: sign }, { onConflict: 'id' })
      .select('*')
      .maybeSingle()

    if (first.error) {
      // 兼容尚未执行 signature 列迁移的已部署实例：签名暂存到 settings JSONB
      if (!isMissingSignatureColumn(first.error)) throw first.error
      const settings = { ...rawSettings, signature: sign }
      const fallback = await sb
        .from('profiles')
        .upsert({ id: uid, nickname: nick, settings }, { onConflict: 'id' })
        .select('*')
        .maybeSingle()
      if (fallback.error) throw fallback.error
      row = fallback.data
    } else {
      row = first.data
    }

    if (useAuth().state.user?.id !== uid) return null
    applyRow(row || { nickname: nick, signature: sign, settings: rawSettings }, uid)
    state.error = ''
    return { nickname: state.nickname, signature: state.signature }
  } catch (error) {
    state.error = friendlyError(error)
    throw new Error(state.error)
  } finally {
    state.saving = false
  }
}

export function initProfile() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  watch(() => useAuth().state.user?.id, () => {
    refresh()
  }, { immediate: true })
}

export function useProfile() {
  return {
    state: readonly(state),
    refresh,
    save
  }
}
