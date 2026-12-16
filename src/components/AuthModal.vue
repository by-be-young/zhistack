<script setup>
import { computed, ref } from 'vue'
import ModalDialog from './ModalDialog.vue'
import AuthBrands from './AuthBrands.vue'
import { useAuth } from '../composables/useAuth'
import { useProfile } from '../cloud/profile.js'

const props = defineProps({ visible: { type: Boolean, default: false } })
const emit = defineEmits(['update:visible', 'authed'])

const auth = useAuth()
const profile = useProfile()
const configured = auth.isConfigured()
const showGitHub = computed(() => configured && auth.canUseGitHub())
const displayName = computed(() => profile.state.nickname || (auth.state.user?.email || '').split('@')[0] || '考生')
const avatarChar = computed(() => Array.from(displayName.value || '?').slice(0, 1).join('').toUpperCase())
const avatarUrl = computed(() => (/^https?:\/\//.test(profile.state.avatarSeed || '') ? profile.state.avatarSeed : ''))

const mode = ref('login')
const email = ref('')
const password = ref('')
const password2 = ref('')
const error = ref('')
const success = ref('')
const busy = ref(false)

const title = computed(() => {
  if (auth.state.user) return '账号'
  return mode.value === 'login' ? '登录' : mode.value === 'register' ? '注册账号' : '找回密码'
})
const subtitle = computed(() => {
  if (auth.state.user) return '白浪旗下各平台账号互通'
  return mode.value === 'login'
    ? '登录后可在多台设备间共享账号身份'
    : mode.value === 'register'
      ? '创建一个与白浪各平台通用的账号'
      : '输入注册邮箱，我们会发送一封重置链接邮件'
})
const submitLabel = computed(() => {
  if (busy.value) return '请稍候…'
  return mode.value === 'login' ? '登录' : mode.value === 'register' ? '注册' : '发送重置邮件'
})

function close() {
  emit('update:visible', false)
}

function authErrorText(e) {
  const msg = (e && e.message) || String(e)
  if (/provider is not enabled|unsupported provider|not enabled/i.test(msg)) {
    return 'GitHub 登录未启用，请先在 Supabase 后台开启 GitHub Provider'
  }
  if (/redirect_uri|redirect.*url|invalid url/i.test(msg)) {
    return 'OAuth 回调地址未配置，请检查 Supabase Redirect URLs'
  }
  if (/bad_oauth_state|oauth state/i.test(msg)) return 'OAuth 状态校验失败，请重试'
  if (/access_denied|cancelled|canceled|denied/i.test(msg)) return '已取消 GitHub 登录'
  if (/already registered|already taken|exists/i.test(msg)) return '该邮箱已被注册'
  if (/invalid login credentials|wrong password/i.test(msg)) return '邮箱或密码不正确'
  if (/not confirmed/i.test(msg)) return '邮箱尚未验证，请先查收验证邮件'
  if (/rate limit/i.test(msg)) return '操作太频繁，请稍后再试'
  if (/password|weak/i.test(msg)) return '密码不符合要求（至少 6 位）'
  return msg
}

async function githubLogin() {
  error.value = ''
  success.value = ''
  busy.value = true
  try {
    await auth.loginWithGitHub()
    success.value = '正在跳转 GitHub…'
  } catch (e) {
    error.value = authErrorText(e)
  } finally {
    busy.value = false
  }
}

async function submit() {
  error.value = ''
  success.value = ''
  if (mode.value === 'register' && password.value.length < 6) {
    error.value = '密码至少 6 位'
    return
  }
  if (mode.value === 'register' && password.value !== password2.value) {
    error.value = '两次输入的密码不一致'
    return
  }
  busy.value = true
  try {
    if (mode.value === 'login') {
      await auth.login(email.value, password.value)
      success.value = '登录成功'
      setTimeout(() => { emit('authed'); close() }, 600)
    } else if (mode.value === 'register') {
      const res = await auth.register(email.value, password.value)
      if (res?.needConfirm) {
        success.value = '注册成功！验证邮件已发送，请查收邮箱完成验证后再登录'
        password.value = ''
        password2.value = ''
        setTimeout(() => { mode.value = 'login' }, 800)
        return
      }
      success.value = '注册成功'
      setTimeout(() => { emit('authed'); close() }, 600)
    } else {
      await auth.requestPasswordReset(email.value)
      success.value = '重置邮件已发送，请查收邮箱'
      password.value = ''
    }
  } catch (e) {
    error.value = authErrorText(e)
  } finally {
    busy.value = false
  }
}

async function doLogout() {
  error.value = ''
  success.value = ''
  busy.value = true
  try {
    await auth.logout()
    success.value = '已退出登录'
  } catch (e) {
    error.value = authErrorText(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <ModalDialog :open="visible" :title="title" :width="420" @close="close">
    <p class="auth-sub">{{ subtitle }}</p>

    <div v-if="!configured" class="auth-notice">
      <b>尚未配置云端服务</b>
      <p>请在 <code>src/supabase/config.js</code> 填入 Supabase URL 与 anon key 后重新构建。</p>
    </div>

    <template v-else-if="auth.state.user">
      <div class="account-box">
        <div class="account-avatar" aria-hidden="true">
          <img v-if="avatarUrl" :src="avatarUrl" alt="" referrerpolicy="no-referrer" />
          <template v-else>{{ avatarChar }}</template>
        </div>
        <div class="account-meta">
          <div class="account-label">当前账号</div>
          <div class="account-nick">{{ displayName }}</div>
          <div class="account-sign tiny dim">{{ profile.state.signature || '还没有个性签名' }}</div>
          <div class="account-email mono">{{ auth.state.user.email || '已登录' }}</div>
        </div>
      </div>
      <AuthBrands />
      <p class="account-note">昵称与个性签名可在设置页随时修改；两边登录状态各自保存，同一浏览器同一站点内刷新不会掉线。</p>
      <div class="account-actions">
        <button class="btn btn-primary" type="button" :disabled="busy" @click="doLogout">
          {{ busy ? '请稍候…' : '退出登录' }}
        </button>
      </div>
      <div v-if="error" class="auth-msg error">{{ error }}</div>
      <div v-if="success" class="auth-msg success">{{ success }}</div>
    </template>

    <template v-else>
      <div v-if="mode !== 'reset'" class="auth-brands-block">
        <AuthBrands />
        <p class="auth-oauth-note">白浪旗下各平台账号互通</p>
      </div>

      <div v-if="mode !== 'reset' && showGitHub" class="auth-oauth">
        <button class="auth-github" type="button" :disabled="busy" :aria-busy="busy" @click="githubLogin">
          <span class="auth-github-mark" aria-hidden="true">
            <svg viewBox="0 0 16 16" focusable="false">
              <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
            </svg>
          </span>
          <span>使用 GitHub 登录</span>
        </button>
        <div class="auth-divider"><span>或使用邮箱</span></div>
      </div>

      <form class="auth-form" @submit.prevent="submit">
        <label class="auth-label" for="zhizhan-email">邮箱</label>
        <input id="zhizhan-email" v-model.trim="email" class="input" type="email" placeholder="you@example.com" autocomplete="email" required />

        <template v-if="mode !== 'reset'">
          <label class="auth-label" for="zhizhan-password">密码</label>
          <input id="zhizhan-password" v-model="password" class="input" type="password" placeholder="至少 6 位" :autocomplete="mode === 'login' ? 'current-password' : 'new-password'" required />
          <template v-if="mode === 'register'">
            <label class="auth-label" for="zhizhan-password2">确认密码</label>
            <input id="zhizhan-password2" v-model="password2" class="input" type="password" placeholder="再次输入密码" autocomplete="new-password" required />
          </template>
        </template>

        <div v-if="error" class="auth-msg error" role="alert">{{ error }}</div>
        <div v-if="success" class="auth-msg success" role="status">{{ success }}</div>

        <button class="btn btn-primary auth-submit" type="submit" :disabled="busy" :aria-busy="busy">
          {{ submitLabel }}
        </button>
      </form>

      <div class="auth-switch" :class="{ 'is-single': mode !== 'login' }">
        <template v-if="mode === 'login'">
          <button type="button" class="auth-link" @click="mode = 'register'">没有账号？<b>去注册</b></button>
          <button type="button" class="auth-link" @click="mode = 'reset'">忘记密码？</button>
        </template>
        <template v-else-if="mode === 'register'">
          <button type="button" class="auth-link" @click="mode = 'login'">已有账号？<b>去登录</b></button>
        </template>
        <template v-else>
          <button type="button" class="auth-link" @click="mode = 'login'">← <b>返回登录</b></button>
        </template>
      </div>
    </template>
  </ModalDialog>
</template>

<style scoped>
.auth-sub { margin: 0 0 16px; font-size: 12.5px; line-height: 1.6; color: var(--text-3); }
.auth-brands-block { margin: 2px 0 14px; }
.auth-oauth { margin-bottom: 4px; }
.auth-github {
  width: 100%; min-height: 44px; display: flex; align-items: center; justify-content: center; gap: 9px;
  border: 1.5px solid #24292f; border-radius: 999px; background: #24292f; color: #fff;
  font-family: inherit; font-size: 14px; font-weight: 600; cursor: pointer;
  transition: background .2s, opacity .2s, transform .2s;
}
.auth-github:hover:not(:disabled) { background: #1b1f23; }
.auth-github:active:not(:disabled) { transform: translateY(1px); }
.auth-github:disabled { opacity: .6; cursor: not-allowed; }
.auth-github-mark { display: inline-flex; width: 18px; height: 18px; }
.auth-github-mark svg { width: 18px; height: 18px; display: block; }
.auth-oauth-note { margin: 8px 0 0; text-align: center; font-size: 11.5px; line-height: 1.5; color: var(--text-3); }
.auth-divider { display: flex; align-items: center; gap: 10px; margin: 16px 0 2px; font-size: 11.5px; color: var(--text-3); }
.auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: var(--line); }
.auth-form { display: flex; flex-direction: column; }
.auth-label { margin: 12px 0 6px; font-size: 12px; font-weight: 600; color: var(--text-2); }
.auth-label:first-child { margin-top: 0; }
.auth-form .input { height: 42px; }
.auth-submit { width: 100%; min-height: 44px; margin-top: 18px; border-radius: 999px; font-size: 15px; }
.auth-msg { margin-top: 12px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 10px; background: rgba(255, 120, 120, .08); font-size: 12.5px; line-height: 1.55; overflow-wrap: anywhere; }
.auth-msg.success { background: rgba(120, 255, 190, .08); }
.auth-switch { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; }
.auth-switch.is-single { justify-content: center; }
.auth-link { display: inline-flex; align-items: center; min-height: 36px; padding: 0 2px; border: 0; background: none; border-radius: 10px; font-size: 13px; color: var(--text-3); cursor: pointer; }
.auth-link b { margin-left: 2px; color: var(--mint-ink); font-weight: 600; }
.auth-link:hover { color: var(--mint-ink); }
.auth-notice { padding: 14px 16px; border: 1px solid var(--line); border-left: 3px solid var(--amber); border-radius: 10px; background: rgba(255, 190, 90, .06); }
.auth-notice b { font-size: 13px; }
.auth-notice p { margin: 6px 0 0; font-size: 12.5px; line-height: 1.7; color: var(--text-3); }
.auth-notice code { padding: 2px 6px; border-radius: 6px; background: var(--bg-3); color: var(--mint-ink); font-size: 11.5px; word-break: break-all; }
.account-box { display: flex; align-items: center; gap: 12px; padding: 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg-2); }
.account-avatar { width: 42px; height: 42px; display: grid; place-items: center; border-radius: 50%; background: var(--mint); color: #0B0D10; font-family: var(--font-mono); font-weight: 700; font-size: 17px; overflow: hidden; }
.account-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.account-meta { min-width: 0; }
.account-label { font-size: 11px; color: var(--text-3); }
.account-nick { font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-sign { margin: 1px 0 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-email { font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-note { margin: 10px 0 0; font-size: 12px; line-height: 1.7; color: var(--text-3); }
.account-actions { margin-top: 16px; }
.account-actions .btn { width: 100%; }
@media (max-width: 640px) {
  .auth-github { min-height: 48px; }
  .auth-submit { min-height: 48px; }
}
</style>
