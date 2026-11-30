// 知栈 - Supabase 账号认证（邮箱 + GitHub，与日语站共用 auth.users）
import { reactive, readonly } from 'vue'
import { isSupabaseConfigured, SUPABASE_CONFIG } from '../supabase/config'
import { getSupabase } from './supabaseClient'

const state = reactive({
  ready: false,
  configured: false,
  user: null
})

export async function initSupabase() {
  state.configured = isSupabaseConfigured()
  if (!state.configured) {
    state.ready = true
    return
  }

  const sb = getSupabase()
  state.ready = true

  // 先注册监听，再恢复会话；await getSession 让 OAuth 回调的 hash 在路由挂载前处理完
  sb.auth.onAuthStateChange((_event, session) => applySession(session))
  try {
    const { data, error } = await sb.auth.getSession()
    if (error) console.warn('[auth] getSession error', error.message, error.code)
    applySession(data.session)
  } catch (e) {
    console.warn('[auth] getSession failed', e)
    applySession(null)
  }
}

function applySession(session) {
  if (session?.user) {
    state.user = {
      id: session.user.id,
      email: session.user.email,
      createdAt: session.user.created_at,
      metadata: session.user.user_metadata || {},
      provider: session.user.app_metadata?.provider || ''
    }
  } else {
    state.user = null
  }
}

async function register(email, password) {
  const { data, error } = await getSupabase().auth.signUp({ email, password })
  if (error) throw error
  if (data.session) {
    applySession(data.session)
    return { needConfirm: false }
  }
  return { needConfirm: true }
}

async function login(email, password) {
  const { data, error } = await getSupabase().auth.signInWithPassword({ email, password })
  if (error) throw error
  applySession(data.session)
  return state.user
}

function canUseGitHub() {
  if (typeof window === 'undefined') return false
  if (window.location.protocol === 'file:') return false
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''
  if (/electron/i.test(ua)) return false
  return true
}

async function isGitHubProviderEnabled() {
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/auth/v1/settings`, {
      cache: 'no-store',
      headers: { apikey: SUPABASE_CONFIG.anonKey }
    })
    if (!res.ok) return true
    const settings = await res.json()
    return !!(settings.external && settings.external.github)
  } catch {
    return true
  }
}

async function loginWithGitHub() {
  if (!canUseGitHub()) {
    throw new Error('当前环境不支持 GitHub 跳转登录，请使用邮箱密码')
  }
  const sb = getSupabase()
  if (!sb) throw new Error('尚未配置云端服务')
  if (!(await isGitHubProviderEnabled())) {
    throw new Error('provider is not enabled: GitHub')
  }

  // 回调必须落到“带 query、无 hash”的地址：
  // 1) 去掉 hash，避免 hash 路由把 access_token 改写掉；
  // 2) 带一个 query，强制整页重新加载，避免同路径仅 hash 变化时浏览器不重载，
  //    Supabase 客户端没有机会在启动时解析 #access_token。
  const redirectTo = `${window.location.origin}${window.location.pathname}?oauth=github`
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'github',
    options: { redirectTo }
  })
  if (error) throw error
}

async function logout() {
  await getSupabase().auth.signOut()
  state.user = null
}

async function requestPasswordReset(email) {
  const { error } = await getSupabase().auth.resetPasswordForEmail(email)
  if (error) throw error
}

export function useAuth() {
  return {
    state: readonly(state),
    initSupabase,
    register,
    login,
    loginWithGitHub,
    canUseGitHub,
    logout,
    requestPasswordReset,
    isConfigured: () => state.configured
  }
}
