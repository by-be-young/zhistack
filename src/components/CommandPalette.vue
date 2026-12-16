<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { knowledge, subjectMap, books } from '../data/index.js'
import { notes, noteGroups } from '../data/notes/index.js'
import { useApp } from '../stores/app.js'
import AppIcon from './AppIcon.vue'

const router = useRouter()
const app = useApp()
const open = ref(false)
const q = ref('')
const active = ref(0)
const input = ref(null)
const panel = ref(null)
const listEl = ref(null)
let lastActive = null

const NAV = [
  { label: '总览', sub: '今日主线与任务', icon: 'home', to: '/', hint: '页面' },
  { label: '练习中心', sub: '组卷与历史', icon: 'pencil', to: '/practice', hint: '页面' },
  { label: '错题本', sub: '待清与已出本', icon: 'alert', to: '/mistakes', hint: '页面' },
  { label: '知识卡册', sub: '抽卡与收藏', icon: 'cards', to: '/gacha', hint: '页面' },
  { label: '学习统计', sub: '趋势与诊断', icon: 'chart', to: '/stats', hint: '页面' },
  { label: '任务与成就', sub: '每日 / 每周', icon: 'tasks', to: '/tasks', hint: '页面' },
  { label: '知识点检索', sub: '按考点查题与掌握度', icon: 'search', to: '/knowledge', hint: '页面' },
  { label: '资料库', sub: '讲义与专题', icon: 'bookopen', to: '/notes', hint: '页面' },
  { label: '书库', sub: '教材全文阅读', icon: 'book', to: '/library', hint: '页面' },
  { label: '历年真题', sub: '原卷练习', icon: 'trophy', to: '/papers', hint: '页面' },
  { label: '设置', sub: '主题、阅读与存档', icon: 'gear', to: '/settings', hint: '页面' }
]

const ACTIONS = [
  {
    label: '切换深浅主题',
    sub: '在深色与浅色之间切换',
    icon: 'sun',
    hint: '操作',
    run: () => app.setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')
  }
]

function hit(text, kw) {
  return String(text || '').toLowerCase().includes(kw)
}

const items = computed(() => {
  const kw = q.value.trim().toLowerCase()
  const out = []
  const push = (group, list) => {
    for (const it of list) out.push({ ...it, group, key: group + ':' + (it.to || it.label) })
  }
  if (!kw) {
    push('快捷操作', ACTIONS.map(a => ({ ...a, key: 'a' + a.label })))
    push('跳转页面', NAV.map(n => ({ ...n, key: 'n' + n.to })))
    return out
  }
  push('操作', ACTIONS.filter(a => hit(a.label, kw)))
  push('页面', NAV.filter(n => hit(n.label, kw) || hit(n.sub, kw)))
  const ks = knowledge.filter(k => hit(k.title, kw) || hit(k.gid, kw)).slice(0, 8).map(k => ({
    label: k.title,
    sub: `${subjectMap[k.subject]?.name || k.subject || ''}${k.gid ? ' · ' + k.gid : ''}`,
    icon: 'target',
    hint: '考点',
    to: `/knowledge/${k.id}`
  }))
  push('知识点', ks)
  const bs = books.filter(b => hit(b.title, kw) || hit(b.author, kw)).slice(0, 5).map(b => ({
    label: b.title,
    sub: `${subjectMap[b.subject]?.name || ''}${b.author ? ' · ' + b.author : ''}`,
    icon: 'book',
    hint: '书目',
    to: `/library/${b.id}`
  }))
  push('书库', bs)
  const groupName = Object.fromEntries(noteGroups.map(g => [g.id, g.name]))
  const ns = notes.filter(n => !n.isSection && hit(n.title, kw)).slice(0, 6).map(n => ({
    label: n.title,
    sub: n.section || groupName[n.group] || n.group || '',
    icon: 'bookopen',
    hint: '资料',
    to: `/notes/${n.id}`
  }))
  push('资料', ns)
  return out
})

watch(items, () => { active.value = 0 })

function scrollActive() {
  nextTick(() => {
    listEl.value?.querySelector('.cp-item.active')?.scrollIntoView({ block: 'nearest' })
  })
}

function show() {
  if (open.value) return
  lastActive = document.activeElement
  q.value = ''
  active.value = 0
  open.value = true
  document.body.classList.add('cp-open')
  nextTick(() => input.value?.focus())
}

function close() {
  if (!open.value) return
  open.value = false
  document.body.classList.remove('cp-open')
  if (lastActive?.focus) lastActive.focus({ preventScroll: true })
  lastActive = null
}

function pick(it) {
  if (!it) return
  close()
  if (it.run) it.run()
  else if (it.to) router.push(it.to)
}

function move(delta) {
  const n = items.value.length
  if (!n) return
  active.value = (active.value + delta + n) % n
  scrollActive()
}

function onInputKey(e) {
  if (e.key === 'ArrowDown') { e.preventDefault(); move(1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1) }
  else if (e.key === 'Enter') { e.preventDefault(); pick(items.value[active.value]) }
  else if (e.key === 'Escape') { e.preventDefault(); close() }
  else if (e.key === 'Tab') {
    e.preventDefault()
  }
}

function onGlobalKey(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    e.stopPropagation()
    if (open.value) close()
    else show()
    return
  }
  if (open.value && e.key === 'Escape') {
    e.stopPropagation()
    close()
  }
}

onMounted(() => window.addEventListener('keydown', onGlobalKey, true))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKey, true)
  document.body.classList.remove('cp-open')
})

defineExpose({ open: show, close })
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="cp-mask" @click.self="close">
      <div ref="panel" class="cp-panel" role="dialog" aria-modal="true" aria-label="全局搜索与跳转">
        <div class="cp-search">
          <AppIcon name="search" :size="17" />
          <input
            ref="input" v-model="q" type="text"
            placeholder="搜索知识点、资料、书目，或跳转页面…"
            aria-label="搜索知识点、资料、书目或页面"
            @keydown="onInputKey"
          />
          <button type="button" class="cp-esc" aria-label="关闭搜索" @click="close">Esc</button>
        </div>
        <div ref="listEl" class="cp-list">
          <template v-for="(it, i) in items" :key="it.key">
            <div v-if="i === 0 || items[i - 1].group !== it.group" class="cp-group">{{ it.group }}</div>
            <button
              type="button" class="cp-item" :class="{ active: i === active }"
              @mousemove="active = i" @click="pick(it)"
            >
              <span class="cp-ico"><AppIcon :name="it.icon" :size="15" /></span>
              <span class="cp-main">
                <span class="cp-label">{{ it.label }}</span>
                <span v-if="it.sub" class="cp-sub">{{ it.sub }}</span>
              </span>
              <span class="cp-hint">{{ it.hint }}</span>
            </button>
          </template>
          <div v-if="!items.length" class="cp-empty tiny dim">没有找到与「{{ q }}」相关的内容</div>
        </div>
        <div class="cp-foot tiny dim">
          <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
          <span><kbd>Enter</kbd> 打开</span>
          <span><kbd>Esc</kbd> 关闭</span>
          <span class="cp-foot-r">Ctrl / ⌘ K 唤起</span>
        </div>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.cp-mask {
  position: fixed; inset: 0; z-index: 70;
  background: color-mix(in srgb, #05070a 58%, transparent);
  backdrop-filter: blur(4px);
  display: flex; justify-content: center; align-items: flex-start;
  padding: 12vh 16px 24px;
}
.cp-panel {
  width: min(620px, 100%);
  max-height: 70vh;
  display: flex; flex-direction: column;
  background: var(--bg-1);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  box-shadow: var(--elev-2), var(--shadow);
  overflow: hidden;
  animation: cpIn 0.16s var(--ease);
}
@keyframes cpIn { from { opacity: 0; transform: translateY(-6px) scale(0.99); } }
.cp-search {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 14px; border-bottom: 1px solid var(--line);
  color: var(--text-3);
}
.cp-search input {
  flex: 1; min-width: 0; border: 0; outline: none; background: transparent;
  font-size: 14.5px; color: var(--text);
}
.cp-esc {
  border: 1px solid var(--line); background: var(--bg-2); color: var(--text-3);
  border-radius: 6px; font-size: 10.5px; font-family: var(--font-mono);
  padding: 2px 7px; cursor: pointer;
}
.cp-esc:hover { color: var(--text); border-color: var(--line-strong); }
.cp-list { overflow-y: auto; padding: 6px 8px 10px; }
.cp-group {
  padding: 9px 10px 5px; font-size: 10.5px; letter-spacing: 0.08em;
  color: var(--text-3); font-family: var(--font-mono);
}
.cp-item {
  width: 100%; display: flex; align-items: center; gap: 10px;
  padding: 8px 10px; border: 0; border-radius: var(--radius-sm);
  background: transparent; color: var(--text-2); text-align: left; cursor: pointer;
}
.cp-item.active { background: color-mix(in srgb, var(--mint) 12%, var(--bg-2)); color: var(--text); }
.cp-ico {
  width: 28px; height: 28px; flex: 0 0 28px; display: grid; place-items: center;
  border-radius: 6px; background: var(--bg-2); color: var(--text-3);
}
.cp-item.active .cp-ico { color: var(--mint-ink); background: color-mix(in srgb, var(--mint) 14%, transparent); }
.cp-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.cp-label { font-size: 13.5px; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cp-sub { font-size: 11px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cp-hint { flex: 0 0 auto; font-size: 10.5px; color: var(--text-3); font-family: var(--font-mono); }
.cp-empty { padding: 28px 12px; text-align: center; }
.cp-foot {
  display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
  padding: 8px 14px; border-top: 1px solid var(--line); background: var(--bg-0);
}
.cp-foot-r { margin-left: auto; }
.cp-foot kbd {
  display: inline-block; margin-right: 3px; padding: 0 5px;
  border: 1px solid var(--line-strong); border-radius: 4px;
  font-family: var(--font-mono); font-size: 10px; color: var(--text-2);
  background: var(--bg-2);
}
@media (max-width: 640px) {
  .cp-mask { padding: 8vh 10px 20px; }
  .cp-foot-r { display: none; }
}
</style>