<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useApp } from '../stores/app.js'
import { useAuth } from '../composables/useAuth'
import { useProfile } from '../cloud/profile.js'
import { navState } from '../core/routeProgress.js'
import { warmRoute } from '../router/index.js'
import AppIcon from './AppIcon.vue'
import AuthModal from './AuthModal.vue'
import CommandPalette from './CommandPalette.vue'

const route = useRoute()
const router = useRouter()
const app = useApp()
const auth = useAuth()
const profile = useProfile()
const { archive, level } = app
const authOpen = ref(false)
const offline = ref(typeof navigator !== 'undefined' && navigator.onLine === false)
const authLabel = computed(() => (auth.state.user ? (profile.state.nickname || '已登录') : '登录'))
const authTitle = computed(() => {
  if (!auth.state.user) return '登录或注册账号'
  const nick = profile.state.nickname ? `${profile.state.nickname} · ` : ''
  return `已登录：${nick}${auth.state.user.email || ''}`
})

function syncOnline() {
  offline.value = navigator.onLine === false
}
function reloadPage() {
  window.location.reload()
}

const theme = computed(() => archive.settings.theme || 'light')
const mq = window.matchMedia('(prefers-color-scheme: dark)')
const systemDark = ref(mq.matches)
const isDark = computed(() => theme.value === 'dark' || (theme.value === 'system' && systemDark.value))
const isSession = computed(() => route.path.startsWith('/practice/session'))

// 桌面 rail 分四组：总览 / 学习 / 刷题 / 成长，组间用细分割线隔开
const navGroups = [
  { key: 'top', items: [
    { to: '/', name: '总览', icon: 'home' },
  ] },
  { key: 'learn', items: [
    { to: '/library', name: '书库', icon: 'book' },
    { to: '/knowledge', name: '知识点', icon: 'search' },
    { to: '/notes', name: '资料', icon: 'bookopen' },
  ] },
  { key: 'drill', items: [
    { to: '/practice', name: '练习', icon: 'pencil' },
    { to: '/papers', name: '真题', icon: 'trophy' },
    { to: '/mistakes', name: '错题', icon: 'alert' },
  ] },
  { key: 'grow', items: [
    { to: '/gacha', name: '卡册', icon: 'cards' },
    { to: '/tasks', name: '任务', icon: 'tasks' },
    { to: '/stats', name: '统计', icon: 'chart' },
  ] },
]

const mobileNavs = [
  { to: '/', name: '总览', icon: 'home' },
  { to: '/practice', name: '练习', icon: 'pencil' },
  { to: '/mistakes', name: '错题', icon: 'alert' },
  { to: '/gacha', name: '卡册', icon: 'cards' },
]

const moreGroups = [
  { title: '学习', items: [
    { to: '/library', name: '书库', icon: 'book', desc: '已上线教材全文' },
    { to: '/knowledge', name: '知识点', icon: 'search', desc: '考点检索与掌握度' },
    { to: '/notes', name: '资料', icon: 'bookopen', desc: '整理好的复习资料' },
    { to: '/papers', name: '真题', icon: 'trophy', desc: '历年真题原卷' },
  ] },
  { title: '成长', items: [
    { to: '/tasks', name: '任务', icon: 'tasks', desc: '每日每周任务' },
    { to: '/stats', name: '统计', icon: 'chart', desc: '学习数据与诊断' },
  ] },
  { title: '其他', items: [
    { to: '/settings', name: '设置', icon: 'gear', desc: '主题、阅读偏好与存档' },
  ] },
]

const levelTitle = computed(() => {
  const lv = level.value
  const next = lv.next ? ` · 距 Lv.${lv.next.level} 还差 ${lv.toNext} 积分` : ' · 已达最高等级'
  return `Lv.${lv.level} ${lv.name} · 累计 ${archive.profile.points} 积分${next}`
})

const paletteRef = ref(null)
function openPalette() {
  paletteRef.value?.open()
}

// 可点卡片跟随光标的柔光（写入 --x/--y，由 base.css .card-hover::after 使用）
function onSpotMove(e) {
  const el = e.target?.closest?.('.card-hover')
  if (!el) return
  const r = el.getBoundingClientRect()
  el.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`)
  el.style.setProperty('--y', `${((e.clientY - r.top) / r.height) * 100}%`)
}

const moreOpen = ref(false)

// 更多面板：锁住底页滚动，支持 Esc 与路由切换时自动收起
function onMoreKey(e) {
  if (e.key === 'Escape' && moreOpen.value) moreOpen.value = false
}
watch(moreOpen, (open) => {
  document.body.classList.toggle('more-open', open)
})
watch(() => route.path, () => { moreOpen.value = false })

// 正在加载中的目标路径：点击后立刻高亮，不等 chunk 落地
const pendingPath = computed(() => (navState.pending ? navState.path : ''))

function isCurrent(to) {
  return route.path === to || (to !== '/' && route.path.startsWith(to + '/'))
}

function isPending(to) {
  return pendingPath.value === to && !isCurrent(to)
}

// 点到当前页不该像"没反应"：回到顶部，并把已缓存的视图提前热好
function onNavClick(to) {
  if (isCurrent(to)) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    warmRoute(to)
  }
}

function toggleTheme() {
  app.setTheme(isDark.value ? 'light' : 'dark')
}

function onSchemeChange(e) {
  systemDark.value = e.matches
  if (theme.value === 'system') app.applyTheme('system')
}

onMounted(() => {
  app.applyTheme(theme.value)
  if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onSchemeChange)
  window.addEventListener('online', syncOnline)
  window.addEventListener('offline', syncOnline)
  window.addEventListener('keydown', onMoreKey)
  window.addEventListener('pointermove', onSpotMove, { passive: true })
})

onBeforeUnmount(() => {
  if (typeof mq.removeEventListener === 'function') mq.removeEventListener('change', onSchemeChange)
  window.removeEventListener('online', syncOnline)
  window.removeEventListener('offline', syncOnline)
  window.removeEventListener('keydown', onMoreKey)
  window.removeEventListener('pointermove', onSpotMove)
  document.body.classList.remove('more-open')
})
</script>

<template>
  <div class="app-shell">
    <div class="route-progress" :class="{ on: navState.pending }" aria-hidden="true"><i /></div>

    <nav class="nav-rail" aria-label="主导航">
      <router-link
        to="/" class="nav-brand" aria-label="知栈首页"
        @pointerenter="warmRoute('/')" @focus="warmRoute('/')"
      >知栈</router-link>
      <template v-for="(g, gi) in navGroups" :key="g.key">
        <div v-if="gi > 0" class="nav-divider" role="separator" aria-hidden="true" />
        <router-link
          v-for="n in g.items" :key="n.to" :to="n.to"
          class="nav-item"
          :class="{ 'router-link-active': isCurrent(n.to), 'is-pending': isPending(n.to) }"
          :aria-busy="isPending(n.to) ? 'true' : 'false'"
          @click="onNavClick(n.to)"
          @pointerenter="warmRoute(n.to)" @focus="warmRoute(n.to)"
        >
          <AppIcon :name="n.icon" :size="19" />
          <span>{{ n.name }}</span>
        </router-link>
      </template>
      <div style="flex: 1" />
      <router-link
        to="/settings" class="nav-item"
        :class="{ 'router-link-active': isCurrent('/settings'), 'is-pending': isPending('/settings') }"
        :aria-busy="isPending('/settings') ? 'true' : 'false'"
        @click="onNavClick('/settings')"
        @pointerenter="warmRoute('/settings')" @focus="warmRoute('/settings')"
      >
        <AppIcon name="gear" :size="18" />
        <span>设置</span>
      </router-link>
    </nav>

    <div class="main-wrap">
      <div v-if="offline" class="offline-bar" role="status">
        <AppIcon name="alert" :size="13" />
        <span>当前处于离线状态，已加载的页面可继续使用；新页面、真题和图片可能暂时无法加载。</span>
        <button class="btn btn-text btn-sm" @click="reloadPage">重试</button>
      </div>
      <header v-if="!route.meta.bare" class="topbar">
        <div class="crumb hide-sm">
          <b>{{ route.meta.crumb }}</b>
        </div>
        <div class="topbar-spacer" />
        <div class="top-stat hide-sm" :title="levelTitle">
          <span class="dot" />
          <span>Lv.{{ level.level }}</span>
          <span style="color: var(--text-3)">{{ level.name }}</span>
        </div>
        <div class="top-stat mint" title="积分">
          <AppIcon name="coin" :size="13" />
          <span>{{ archive.profile.points }}</span>
        </div>
        <div class="top-stat amber hide-sm" title="连续打卡">
          <AppIcon name="flame" :size="13" />
          <span>{{ archive.profile.streak.current }} 天</span>
        </div>
        <button
          class="top-stat auth-stat" :class="{ mint: auth.state.user }"
          :title="authTitle"
          @click="authOpen = true"
        >
          <AppIcon name="user" :size="13" />
          <span>{{ authLabel }}</span>
        </button>
        <button class="icon-btn" :aria-label="isDark ? '切换到浅色' : '切换到深色'" @click="toggleTheme">
          <AppIcon :name="isDark ? 'sun' : 'moon'" :size="16" />
        </button>
        <button class="icon-btn hide-sm" aria-label="全局搜索与跳转" title="搜索与跳转（Ctrl / ⌘ K）" @click="openPalette">
          <AppIcon name="search" :size="16" />
        </button>
      </header>

      <main>
        <slot />
      </main>
    </div>

    <nav v-if="!isSession" class="mobile-nav" aria-label="移动端导航">
      <router-link
        v-for="n in mobileNavs" :key="n.to" :to="n.to"
        :class="{ 'router-link-active': isCurrent(n.to), 'is-pending': isPending(n.to) }"
        @click="onNavClick(n.to); moreOpen = false"
        @pointerenter="warmRoute(n.to)" @focus="warmRoute(n.to)"
      >
        <AppIcon :name="n.icon" :size="18" />
        <span>{{ n.name }}</span>
      </router-link>
      <button class="mobile-more-btn" :class="{ 'is-open': moreOpen }" :aria-expanded="moreOpen" @click="moreOpen = !moreOpen">
        <AppIcon name="grid" :size="18" />
        <span>更多</span>
      </button>
    </nav>

    <div v-if="moreOpen" class="more-mask" @click="moreOpen = false" />
    <div v-if="moreOpen" class="more-sheet">
      <div class="more-handle" />
      <div class="more-title">全部功能</div>
      <button type="button" class="more-search" @click="moreOpen = false; openPalette()">
        <AppIcon name="search" :size="15" />
        <span>搜索知识点、资料或跳转页面</span>
      </button>
      <div v-for="g in moreGroups" :key="g.title" class="more-group">
        <div class="more-section-title">{{ g.title }}</div>
        <div class="more-grid">
          <router-link
            v-for="n in g.items" :key="n.to" :to="n.to" class="more-item"
            :class="{ 'router-link-active': isCurrent(n.to) }"
            @click="moreOpen = false"
          >
            <AppIcon :name="n.icon" :size="17" />
            <span class="more-name">{{ n.name }}</span>
            <span class="more-desc">{{ n.desc }}</span>
          </router-link>
        </div>
      </div>
    </div>

    <AuthModal v-model:visible="authOpen" />
    <CommandPalette ref="paletteRef" />
  </div>
</template>

<style scoped>
.auth-stat {
  cursor: pointer;
  background: var(--bg-2);
  font-family: var(--font-sans);
}
.auth-stat span { max-width: 112px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block; vertical-align: middle; }
.auth-stat:hover { border-color: var(--mint); color: var(--mint-ink); }
.offline-bar {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  padding: 9px 16px; font-size: 12.5px; color: var(--amber-ink);
  background: color-mix(in srgb, var(--amber) 10%, var(--bg-1));
  border-bottom: 1px solid color-mix(in srgb, var(--amber) 26%, var(--line));
}
.offline-bar span { flex: 1; min-width: 180px; }
@media (max-width: 900px) {
  .more-search {
    width: 100%; display: flex; align-items: center; gap: 8px;
    padding: 9px 12px; margin-bottom: 10px;
    border: 1px solid var(--line); border-radius: var(--radius-sm);
    background: var(--bg-2); color: var(--text-3); font-size: 13px; text-align: left;
  }
}
@media (max-width: 640px) {
  .auth-stat span { max-width: 72px; }
}
</style>
