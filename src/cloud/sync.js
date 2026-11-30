// 知栈 - 云端存档同步（kaoyan schema）
import { reactive, readonly, watch } from 'vue'
import { exportPayload, saveNow, applyImport, backupNow } from '../storage/archive.js'
import { getSupabase } from '../composables/supabaseClient.js'
import { useAuth } from '../composables/useAuth.js'

const AUTO_KEY = 'zhizhan.cloud.auto.v1'
const DEVICE_KEY = 'zhizhan.cloud.device.v1'
const META_PREFIX = 'zhizhan.cloud.meta.v1.'
const AUTO_DELAY = 10000

const state = reactive({
  ready: false,
  configured: false,
  status: 'local-only', // local-only | ready | remote | linked | syncing | conflict | error
  busy: false,
  error: '',
  revision: 0,
  remoteExists: false,
  linked: false,
  sizeBytes: 0,
  remoteUpdatedAt: null,
  lastSyncedAt: null,
  usage: null,
  auto: true
})

let initialized = false
let suppressAuto = false
let autoTimer = null
let meta = emptyMeta()

function emptyMeta() {
  return { remoteRevision: 0, linked: false, lastSyncedAt: null }
}

function storageGet(key) {
  try { return localStorage.getItem(key) } catch { return null }
}

function storageSet(key, value) {
  try { localStorage.setItem(key, value) } catch { /* 本地不可写时不影响云端请求 */ }
}

function currentUserId() {
  return useAuth().state.user?.id || null
}

function metaKey() {
  return `${META_PREFIX}${currentUserId() || 'anonymous'}`
}

function loadMeta() {
  const raw = storageGet(metaKey())
  if (!raw) return emptyMeta()
  try {
    const parsed = JSON.parse(raw)
    return {
      remoteRevision: Number(parsed?.remoteRevision) || 0,
      linked: !!parsed?.linked,
      lastSyncedAt: parsed?.lastSyncedAt || null
    }
  } catch {
    return emptyMeta()
  }
}

function persistMeta() {
  storageSet(metaKey(), JSON.stringify(meta))
}

function loadAuto() {
  const raw = storageGet(AUTO_KEY)
  return raw === null ? true : raw === '1'
}

function persistAuto() {
  storageSet(AUTO_KEY, state.auto ? '1' : '0')
}

function deviceId() {
  let id = storageGet(DEVICE_KEY)
  if (id && id.length >= 8 && id.length <= 64) return id
  try {
    id = globalThis.crypto?.randomUUID?.() || `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  } catch {
    id = `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  }
  id = String(id).slice(0, 64)
  storageSet(DEVICE_KEY, id)
  return id
}

function cloudError(code, message, extra = {}) {
  const err = new Error(message)
  err.code = code
  Object.assign(err, extra)
  return err
}

function mapError(error) {
  const code = error?.code || ''
  const message = error?.message || ''
  if (code === 'E_REMOTE_EXISTS') return '云端已有存档，请先选择恢复或确认覆盖'
  if (code === 'E_NO_REMOTE') return '云端还没有存档'
  if (code === 'E_BACKUP') return '本地备份失败，已取消恢复'
  if (code === 'E_CONFLICT') return '云端已有更新，请刷新后重新选择'
  if (code === 'PGRST106' || /Invalid schema|schema.*exposed/i.test(message)) {
    return '云端数据库未暴露 kaoyan schema，请先执行 supabase/schema.sql 并添加到 Exposed schemas'
  }
  if (code === 'PGRST202' || /Could not find the function/i.test(message)) {
    return '云端同步函数未安装，请先执行 supabase/schema.sql'
  }
  if (code === '42501' || /permission denied|row-level security/i.test(message)) {
    return '没有云端写入权限，请确认已登录且 schema/RLS 已执行'
  }
  if (code === '28000' || /not authenticated|JWT/i.test(message)) {
    return '登录状态已失效，请重新登录'
  }
  if (code === '22001' || /exceeds 512KB|payload too large/i.test(message)) {
    return '存档超过 512KB，无法上传；请先清理历史记录'
  }
  if (code === '57014' || /timeout/i.test(message)) {
    return '云端请求超时，请稍后重试'
  }
  return message || '云端请求失败'
}

function setError(error) {
  state.error = mapError(error)
  state.status = error?.code === 'E_CONFLICT' ? 'conflict' : 'error'
}

function resetState() {
  meta = loadMeta()
  state.status = currentUserId() ? 'ready' : 'local-only'
  state.revision = 0
  state.remoteExists = false
  state.linked = false
  state.sizeBytes = 0
  state.remoteUpdatedAt = null
  state.lastSyncedAt = meta.lastSyncedAt
  state.usage = null
  state.error = ''
  state.busy = false
}

function requireClient() {
  const sb = getSupabase()
  if (!sb) throw cloudError('E_CONFIG', '云端服务未配置')
  if (!currentUserId()) throw cloudError('E_AUTH', '请先登录')
  return sb
}

async function probe() {
  const sb = requireClient()
  const { data, error } = await sb
    .from('study_archives')
    .select('revision,size_bytes,server_updated_at')
    .maybeSingle()
  if (error) throw error

  meta = loadMeta()
  const knownRevision = Number(meta.remoteRevision) || 0
  state.remoteExists = !!data
  state.revision = Number(data?.revision) || 0
  state.sizeBytes = Number(data?.size_bytes) || 0
  state.remoteUpdatedAt = data?.server_updated_at || null

  if (data) {
    meta.remoteRevision = state.revision
    if (!meta.linked) {
      state.status = 'remote'
      state.error = ''
    } else if (state.revision !== knownRevision) {
      meta.linked = false
      state.status = 'remote'
      state.error = '云端已有新版本，请先恢复或确认覆盖'
    } else {
      state.status = 'linked'
      state.error = ''
    }
  } else {
    meta.remoteRevision = 0
    meta.linked = false
    state.status = 'ready'
    state.error = ''
  }
  state.linked = !!meta.linked
  state.lastSyncedAt = meta.lastSyncedAt
  persistMeta()
}

async function fetchUsage() {
  const sb = getSupabase()
  if (!sb || !currentUserId()) return
  try {
    const { data, error } = await sb.rpc('get_my_usage')
    if (error) return
    const row = Array.isArray(data) ? data[0] : data
    if (row) state.usage = row
  } catch { /* 用量不是核心路径 */ }
}

async function refresh({ quiet = false } = {}) {
  if (!currentUserId()) {
    resetState()
    return
  }
  if (state.busy) return
  state.configured = true
  if (!quiet) state.busy = true
  try {
    await probe()
    await fetchUsage()
    if (state.status === 'linked' || state.status === 'ready') state.error = ''
  } catch (error) {
    setError(error)
  } finally {
    if (!quiet) state.busy = false
  }
}

async function upload({ force = false, skipSave = false } = {}) {
  if (!currentUserId()) throw cloudError('E_AUTH', '请先登录')
  if (state.busy) return null
  const sb = requireClient()
  state.busy = true
  state.status = 'syncing'
  state.error = ''

  try {
    meta = loadMeta()
    if (state.remoteExists && !meta.linked && !force) {
      throw cloudError('E_REMOTE_EXISTS', '云端已有存档')
    }

    if (!skipSave) {
      suppressAuto = true
      const saved = saveNow()
      suppressAuto = false
      if (!saved) throw new Error('本地存档不可写')
    }

    let expected = Number(meta.remoteRevision) || 0
    if (force) {
      const { data, error } = await sb
        .from('study_archives')
        .select('revision')
        .maybeSingle()
      if (error) throw error
      expected = Number(data?.revision) || 0
      state.remoteExists = !!data
      meta.remoteRevision = expected
    }

    const exported = exportPayload()
    const { data, error } = await sb.rpc('push_archive', {
      p_archive: exported.payload,
      p_checksum: exported.checksum,
      p_schema_version: exported.schemaVersion,
      p_data_version: exported.dataVersion,
      p_device_id: deviceId(),
      p_client_updated_at: exported.payload.updatedAt || new Date().toISOString(),
      p_expected_revision: expected
    })
    if (error) throw error

    const row = Array.isArray(data) ? data[0] : data
    if (!row) throw new Error('云端返回为空')
    if (row.status === 'conflict') {
      meta.linked = false
      meta.remoteRevision = Number(row.revision) || 0
      persistMeta()
      throw cloudError('E_CONFLICT', '云端已有更新', { revision: row.revision })
    }

    meta.remoteRevision = Number(row.revision) || 0
    meta.linked = true
    meta.lastSyncedAt = new Date().toISOString()
    persistMeta()

    state.revision = Number(row.revision) || 0
    state.remoteExists = true
    state.remoteUpdatedAt = row.server_updated_at || null
    state.sizeBytes = Number(row.size_bytes) || 0
    state.lastSyncedAt = meta.lastSyncedAt
    state.linked = true
    state.status = 'linked'
    state.error = ''
    await fetchUsage()
    return row
  } catch (error) {
    if (error?.code === 'E_CONFLICT') {
      state.status = 'conflict'
      state.error = mapError(error)
      state.linked = false
      await fetchUsage()
    } else {
      setError(error)
    }
    throw error
  } finally {
    state.busy = false
  }
}

async function pull() {
  if (!currentUserId()) throw cloudError('E_AUTH', '请先登录')
  if (state.busy) return null
  const sb = requireClient()
  state.busy = true
  state.status = 'syncing'
  state.error = ''

  try {
    const { data, error } = await sb
      .from('study_archives')
      .select('revision,schema_version,data_version,archive,checksum,size_bytes,device_id,server_updated_at')
      .maybeSingle()
    if (error) throw error
    if (!data?.archive) throw cloudError('E_NO_REMOTE', '云端还没有存档')
    if (!backupNow()) throw cloudError('E_BACKUP', '本地备份失败')

    suppressAuto = true
    try {
      applyImport(data.archive)
    } finally {
      suppressAuto = false
    }

    meta = loadMeta()
    meta.remoteRevision = Number(data.revision) || 0
    meta.linked = true
    meta.lastSyncedAt = new Date().toISOString()
    persistMeta()

    state.revision = Number(data.revision) || 0
    state.sizeBytes = Number(data.size_bytes) || 0
    state.remoteUpdatedAt = data.server_updated_at || null
    state.remoteExists = true
    state.lastSyncedAt = meta.lastSyncedAt
    state.linked = true
    state.status = 'linked'
    state.error = ''
    await fetchUsage()
    return data
  } catch (error) {
    setError(error)
    throw error
  } finally {
    state.busy = false
  }
}

function onArchiveSaved() {
  if (suppressAuto || !state.auto || !meta.linked || !currentUserId()) return
  if (autoTimer) clearTimeout(autoTimer)
  autoTimer = setTimeout(async () => {
    autoTimer = null
    if (state.busy) {
      onArchiveSaved()
      return
    }
    try {
      await upload({ skipSave: true })
    } catch { /* 状态已由 upload 写入 */ }
  }, AUTO_DELAY)
}

export function initCloud() {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  state.ready = true
  state.auto = loadAuto()
  state.configured = useAuth().isConfigured()
  meta = loadMeta()

  watch(() => useAuth().state.user?.id, (id) => {
    if (!id) {
      resetState()
      return
    }
    refresh()
  }, { immediate: true })

  window.addEventListener('zhizhan:archive-saved', onArchiveSaved)
  window.addEventListener('online', () => {
    if (currentUserId()) refresh({ quiet: true })
  })
}

function setAuto(value) {
  state.auto = !!value
  persistAuto()
  if (!state.auto && autoTimer) {
    clearTimeout(autoTimer)
    autoTimer = null
  }
}

export function useCloud() {
  return {
    state: readonly(state),
    refresh,
    upload,
    pull,
    setAuto
  }
}
