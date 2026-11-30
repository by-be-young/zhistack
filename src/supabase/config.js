// 知栈 - Supabase 云端配置（与日语站共用同一个项目）
// ============================================================
// ⚠️ 这里只允许填 anon / publishable key：它本来就是公开的。
//    service_role / secret key 绝不能进前端。
//
// 环境变量优先，未设置时使用下面的默认值：
//   VITE_SUPABASE_URL=https://xxxx.supabase.co
//   VITE_SUPABASE_ANON_KEY=<anon public key>
// ============================================================

const ENV_URL = import.meta.env.VITE_SUPABASE_URL
const ENV_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

const DEFAULT_URL = 'https://qdsjpgkxgdzmialzssud.supabase.co'
const DEFAULT_ANON_KEY = 'sb_publishable_md2JklYGrdRNTp_xk_0-Bw_PdpOLqbm'

export const SUPABASE_CONFIG = {
  url: ENV_URL || DEFAULT_URL,
  anonKey: ENV_ANON_KEY || DEFAULT_ANON_KEY
}

export function isSupabaseConfigured() {
  return !!(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey)
}
