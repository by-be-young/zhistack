<script setup>
import { computed, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarkdownIt from 'markdown-it'
import { bookMap, subjectMap } from '../data/index.js'
import AppIcon from '../components/AppIcon.vue'
import EmptyState from '../components/EmptyState.vue'
import BookQuiz from '../components/BookQuiz.vue'
import SkeletonBlock from '../components/SkeletonBlock.vue'
import { readerPrefs, setReaderPref } from '../core/readerPrefs.js'
import { prepareDocHtml, stripExerciseSection, decorateHeadingIds, watchTheme } from '../core/reading.js'
import { mathPlugin } from '../core/mdMath.js'
import { archive, save } from '../storage/archive.js'
import { loadBookQuizForSection } from '../data/questions/bookQuestions.js'

const md = new MarkdownIt({ html: true, linkify: false, typographer: false })
md.use(mathPlugin) // 仅 text.math 书目启用（env.math），其余书稿的 $ 原样保留
// 行内只允许 <sup>/<sub>/<b>/<i> 这类排版标签，其余原始 HTML 直接转义
const ALLOWED_INLINE = /^(sup|sub|b|i|em|strong|br|code|small)$/i
const defaultHtmlInline = md.renderer.rules.html_inline || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
md.renderer.rules.html_inline = (tokens, idx, options, env, self) => {
  const tag = /^<\s*(\/?)\s*([a-z0-9]+)/i.exec(tokens[idx].content)
  if (tag && ALLOWED_INLINE.test(tag[2])) return defaultHtmlInline(tokens, idx, options, env, self)
  return md.utils.escapeHtml(tokens[idx].content)
}
const defaultHtmlBlock = md.renderer.rules.html_block || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
md.renderer.rules.html_block = (tokens, idx, options, env, self) => {
  return md.utils.escapeHtml(tokens[idx].content)
}
// 插图：正文里写 img/xxx.png，渲染时补上书库资源前缀，随 base 一起切换
const defaultImage = md.renderer.rules.image || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const src = tokens[idx].attrGet('src') || ''
  if (src.startsWith('img/') && base.value) {
    tokens[idx].attrSet('src', `${import.meta.env.BASE_URL}${base.value}/img/${src.slice(4)}`)
  }
  tokens[idx].attrSet('loading', 'eager')
  return defaultImage(tokens, idx, options, env, self)
}

const route = useRoute()
const router = useRouter()

const FS_MIN = 15
const FS_MAX = 23
const LH_MIN = 1.7
const LH_MAX = 2.4
const TOC_COLLAPSE_KEY = 'zhizhan.reader.tocCollapsed'
const TOC_TAB_KEY = 'zhizhan.reader.tocTab'

const book = computed(() => bookMap[route.params.bookId])
const base = computed(() => book.value?.text?.base || '')
const toc = ref(null)
const current = ref(null)
const bodyHtml = ref('')
const loading = ref(false)
const failed = ref(false)
const bodyRef = ref(null)
const tailRef = ref(null)
const quiz = ref(null)
const quizTailHtml = ref('')
const fnTip = ref(null)
const cache = new Map()
const prefs = readerPrefs()
const tocOpen = ref(false)
const tocRef = ref(null)
const tocListRef = ref(null)
const outlineListRef = ref(null)
const tocCollapsed = ref(false)
const tocTab = ref('book')
try {
  tocCollapsed.value = localStorage.getItem(TOC_COLLAPSE_KEY) === '1'
  if (localStorage.getItem(TOC_TAB_KEY) === 'outline') tocTab.value = 'outline'
} catch (e) { /* 隐私模式下忽略 */ }
const expandedChapters = ref(new Set())
const stickyRef = ref(null)
const settingsRef = ref(null)
const settingsOpen = ref(false)
const activeSub = ref('')
let spyRaf = 0
let jumpLock = ''
let jumpTimer = 0

const sections = computed(() => {
  if (!toc.value) return []
  return toc.value.chapters.flatMap(c => c.sections.map(s => ({ ...s, chapterId: c.id, chapterTitle: c.title })))
})
// 旧分节 id 兼容：toc.aliases 为旧 id → 新 id 映射（仅 DS 书目携带，其他书无此字段）
const resolveId = (id) => (toc.value?.aliases && toc.value.aliases[id]) || id

const index = computed(() => sections.value.findIndex(s => s.id === current.value?.id))
const prev = computed(() => (index.value > 0 ? sections.value[index.value - 1] : null))
const next = computed(() => (index.value >= 0 && index.value < sections.value.length - 1 ? sections.value[index.value + 1] : null))
const percent = computed(() => (sections.value.length && index.value >= 0
  ? Math.round(((index.value + 1) / sections.value.length) * 100) : 0))
const subs = computed(() => current.value?.subs || [])
const isMobileWidth = () => typeof window !== 'undefined' && window.innerWidth <= 900
const tocActive = computed(() => (isMobileWidth() ? tocOpen.value : !tocCollapsed.value))

// 本节标题按 level 拼成层级树（1 为节内最高级；老目录没有 level 时按单层平铺）
const outlineTree = computed(() => {
  const list = subs.value
  if (!list.length) return []
  const lvOf = s => (Number.isFinite(s.level) && s.level > 0 ? s.level : 1)
  const minLv = Math.min(...list.map(lvOf))
  const roots = []
  const stack = []
  for (const s of list) {
    const lv = lvOf(s) - minLv + 1
    const node = { ...s, level: lv, children: [] }
    while (stack.length && stack[stack.length - 1].lv >= lv) stack.pop()
    if (stack.length) stack[stack.length - 1].node.children.push(node)
    else roots.push(node)
    stack.push({ lv, node })
  }
  return roots
})
const hasOutlineChildren = computed(() => outlineTree.value.some(n => n.children.length))
const collapsedSubs = ref(new Set())
const outlineRows = computed(() => {
  const rows = []
  const walk = (nodes, depth) => {
    for (const n of nodes) {
      const hasChildren = n.children.length > 0
      const collapsed = hasChildren && collapsedSubs.value.has(n.id)
      rows.push({ ...n, depth, hasChildren, collapsed })
      if (hasChildren && !collapsed) walk(n.children, depth + 1)
    }
  }
  walk(outlineTree.value, 0)
  return rows
})
const visibleSubIds = computed(() => new Set(outlineRows.value.map(r => r.id)))
// 当前滚动位置对应的标题链（根 → … → 自身）
const activeSubChain = computed(() => {
  const id = activeSub.value
  if (!id) return []
  const chain = []
  const walk = (nodes, trail) => {
    for (const n of nodes) {
      const next = [...trail, n.id]
      if (n.id === id) { chain.push(...next); return true }
      if (walk(n.children, next)) return true
    }
    return false
  }
  walk(outlineTree.value, [])
  return chain
})
const activeSubPath = computed(() => new Set(activeSubChain.value))
// 折叠状态下高亮可能藏在父级里，滚出定位就落到最近一层可见祖先
const outlineAnchorId = computed(() => {
  for (let i = activeSubChain.value.length - 1; i >= 0; i--) {
    if (visibleSubIds.value.has(activeSubChain.value[i])) return activeSubChain.value[i]
  }
  return ''
})

function secShort(sec) {
  if (!sec) return ''
  const title = sec.title || ''
  const short = sec.no ? title.replace(sec.no, '').trim() : title
  return short || title
}

function subNo(s) {
  const m = /^(\d+(?:\.\d+)+)\s+/.exec(s.title || '')
  return m ? m[1] : ''
}
function subTitle(s) {
  const title = s.title || ''
  const m = /^\d+(?:\.\d+)+\s+(.*)$/.exec(title)
  return (m && m[1]) || title
}
function toggleSub(id) {
  const next = new Set(collapsedSubs.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  collapsedSubs.value = next
}

function chapterHasCurrent(ch) {
  return ch.sections.some(s => s.id === current.value?.id)
}

async function readGzip(res) {
  const enc = res.headers.get('content-encoding') || ''
  if (enc.includes('gzip')) return res.text()
  if (typeof DecompressionStream !== 'undefined') {
    return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).text()
  }
  throw new Error('当前浏览器不支持 gzip 解压')
}

function showSection(data) {
  // 书稿 md 保留原书全文；习题区一律剥离，题卡由题库按节 id 提供，避免答案提前暴露。
  const visibleSubs = (data?.subs || []).filter(s => !/(?:试题|习题)精选|答案与解析/.test(s.title || ''))
  current.value = data ? { ...data, subs: visibleSubs } : null
  const text = data?.md != null ? md.render(data.md, { math: !!book.value?.text?.math }) : (data?.html || '')
  const html = prepareDocHtml(text).html
  let body = stripExerciseSection(html)
  quiz.value = data?.quiz || null
  body = decorateHeadingIds(body, visibleSubs)
  bodyHtml.value = body
  quizTailHtml.value = ''
}

async function load(id) {
  if (!id || !base.value) return
  failed.value = false
  const rid = resolveId(id)
  const token = ++loadSeq
  if (cache.has(rid)) {
    loading.value = false
    showSection(cache.get(rid))
    await nextTick()
    window.scrollTo({ top: 0 })
    return
  }
  loading.value = true
  failed.value = false
  try {
    let data
    if (book.value?.text?.md) {
      const res = await fetch(`${import.meta.env.BASE_URL}${base.value}/md/${rid}.md`)
      if (!res.ok) throw new Error('HTTP ' + res.status)
      data = { ...(sections.value.find(s => s.id === rid) || { id: rid }), md: await res.text() }
      // 题目正文在题库分片里，读本只按节引用题目 id；没有题就去掉习题卡
      try {
        const list = await loadBookQuizForSection(book.value.id, rid)
        if (list.length) data.quiz = { questions: list }
      } catch (e) { /* 题库分片加载失败时退回纯正文阅读 */ }
    } else {
      const res = await fetch(`${import.meta.env.BASE_URL}${base.value}/${rid}.json.gz`)
      if (!res.ok) throw new Error('HTTP ' + res.status)
      data = JSON.parse(await readGzip(res))
    }
    if (token !== loadSeq) return
    cache.set(rid, data)
    showSection(data)
    await nextTick()
    window.scrollTo({ top: 0 })
  } catch (e) {
    if (token === loadSeq) failed.value = true
  } finally {
    if (token === loadSeq) loading.value = false
  }
}

function open(sec) {
  if (!sec || sec.id === current.value?.id) { tocOpen.value = false; return }
  tocOpen.value = false
  router.push({ name: 'book-read', params: { bookId: route.params.bookId, sectionId: sec.id } })
}

function scrollOffset() {
  const topbar = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h'), 10) || 56
  return topbar + (stickyRef.value?.offsetHeight || 52) + 16
}

function anchor(id) {
  const el = bodyRef.value?.querySelector('#' + CSS.escape(id))
    || tailRef.value?.querySelector('#' + CSS.escape(id))
  if (!el) return
  const y = window.scrollY + el.getBoundingClientRect().top - scrollOffset()
  window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
}
function releaseJumpLock() {
  jumpTimer = 0
  if (!jumpLock) return
  jumpLock = ''
  updateSubActive()
}
function jumpSub(id) {
  activeSub.value = id
  jumpLock = id
  clearTimeout(jumpTimer)
  jumpTimer = setTimeout(releaseJumpLock, 180)
  anchor(id)
  if (isMobileWidth()) tocOpen.value = false
}

function persistTocCollapsed(v) {
  tocCollapsed.value = v
  try { localStorage.setItem(TOC_COLLAPSE_KEY, v ? '1' : '0') } catch (e) { /* ignore */ }
}
function setTocTab(tab, keepOpen = false) {
  if (!keepOpen && tocActive.value && tocTab.value === tab) {
    if (isMobileWidth()) tocOpen.value = false
    else persistTocCollapsed(true)
    return
  }
  tocTab.value = tab
  try { localStorage.setItem(TOC_TAB_KEY, tab) } catch (e) { /* ignore */ }
  if (isMobileWidth()) tocOpen.value = true
  else if (tocCollapsed.value) persistTocCollapsed(false)
  nextTick(() => { if (tab === 'book') scrollTocActive(); else scrollOutlineActive() })
}

function expandCurrentChapter() {
  const ch = (toc.value?.chapters || []).find(c => c.sections.some(s => s.id === current.value?.id))
  if (!ch) return
  expandedChapters.value = new Set([ch.id])
}
function toggleChapter(id) {
  if (expandedChapters.value.has(id)) {
    const nextSet = new Set(expandedChapters.value)
    nextSet.delete(id)
    expandedChapters.value = nextSet
  } else {
    expandedChapters.value = new Set([id])
  }
}

function bumpSize(delta) {
  const v = Math.min(FS_MAX, Math.max(FS_MIN, prefs.fontSize + delta))
  setReaderPref('fontSize', v, { min: FS_MIN, max: FS_MAX })
}
function bumpLine(delta) {
  const v = Math.round(Math.min(LH_MAX, Math.max(LH_MIN, prefs.lineHeight + delta)) * 100) / 100
  setReaderPref('lineHeight', v, { min: LH_MIN, max: LH_MAX })
}

// 目录抽屉与设置浮层：点外部或按 Esc 都能收起
function onDocClick(e) {
  if (settingsOpen.value && !settingsRef.value?.contains(e.target)) settingsOpen.value = false
  if (!tocOpen.value) return
  if (tocRef.value?.contains(e.target) || e.target.closest?.('.toc-toggle')) return
  tocOpen.value = false
}
function onDocKey(e) {
  if (e.key === 'Escape') {
    tocOpen.value = false
    settingsOpen.value = false
    return
  }
  const t = e.target
  const tag = t?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable) return
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === 'ArrowLeft' && prev.value) {
    e.preventDefault()
    open(prev.value)
  } else if (e.key === 'ArrowRight' && next.value) {
    e.preventDefault()
    open(next.value)
  }
}

/* 脚注气泡：桌面悬停、移动端点按、键盘回车都能看注文 */
let fnTimer = null
function showFnTip(el) {
  const r = el.getBoundingClientRect()
  fnTip.value = {
    text: el.dataset.note || el.getAttribute('title') || '',
    x: Math.max(160, Math.min(window.innerWidth - 160, r.left + r.width / 2)),
    y: r.bottom + 8,
  }
}
function onBodyOver(e) {
  const el = e.target.closest?.('sup.fn')
  if (!el) return
  clearTimeout(fnTimer)
  fnTimer = setTimeout(() => showFnTip(el), 120)
}
function onBodyOut(e) {
  if (!e.target.closest?.('sup.fn')) return
  clearTimeout(fnTimer)
  fnTip.value = null
}
function onBodyClick(e) {
  const el = e.target.closest?.('sup.fn')
  if (el) {
    showFnTip(el)
    e.preventDefault()
    return
  }
  fnTip.value = null
}

let unwatchTheme = null
let loadSeq = 0

function scrollTocActive() {
  nextTick(() => {
    const box = tocListRef.value
    const el = box?.querySelector('.toc-sec.active')
    if (!box || !el) return
    const br = box.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    const top = box.scrollTop + (er.top - br.top) - box.clientHeight / 2 + er.height / 2
    box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  })
}
function scrollOutlineActive() {
  nextTick(() => {
    const box = outlineListRef.value
    const id = outlineAnchorId.value
    const el = (id && box?.querySelector(`.outline-row[data-sub="${CSS.escape(id)}"]`)) || box?.querySelector('.outline-sec.active')
    if (!box || !el) return
    const br = box.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    const top = box.scrollTop + (er.top - br.top) - box.clientHeight / 2 + er.height / 2
    box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  })
}
watch(activeSub, (id) => {
  if (!id || tocTab.value !== 'outline' || !tocActive.value) return
  scrollOutlineActive()
})

// 当前小节标题随滚动实时高亮本节目录：以吸顶栏下方的基准线为准，取最后一个越线的小节
function updateSubActive() {
  spyRaf = 0
  if (jumpLock) return
  const list = subs.value
  if (!list.length || !bodyRef.value) {
    if (activeSub.value) activeSub.value = ''
    return
  }
  const line = scrollOffset() + 8
  let act = ''
  for (const s of list) {
    const el = bodyRef.value.querySelector('#' + CSS.escape(s.id))
    if (!el) continue
    if (el.getBoundingClientRect().top <= line) act = s.id
    else break
  }
  // 页面滑到底时末尾小节可能还没越线，直接高亮最后一节
  const doc = document.documentElement
  if (act && window.innerHeight + window.scrollY >= doc.scrollHeight - 4) act = list[list.length - 1].id
  if (act !== activeSub.value) activeSub.value = act
}
function onScrollSpy() {
  if (jumpLock) {
    clearTimeout(jumpTimer)
    jumpTimer = setTimeout(releaseJumpLock, 140)
    return
  }
  if (spyRaf) return
  spyRaf = requestAnimationFrame(updateSubActive)
}

watch(current, () => {
  activeSub.value = ''
  jumpLock = ''
  collapsedSubs.value = new Set()
  clearTimeout(jumpTimer)
  jumpTimer = 0
  expandCurrentChapter()
  scrollTocActive()
  nextTick(() => {
    updateSubActive()
    if (tocTab.value === 'outline') scrollOutlineActive()
  })
})
watch(() => [prefs.fontSize, prefs.lineHeight], () => nextTick(updateSubActive))

// 记住最近读到的小节，书库首页据此给出「继续阅读」；同一节重复渲染（如切主题）不重写
watch(current, (cur) => {
  if (!cur?.id || !book.value?.text) return
  const last = archive.library?.reading
  if (last && last.bookId === book.value.id && last.sectionId === cur.id) return
  const list = sections.value
  const i = list.findIndex(s => s.id === cur.id)
  const sec = i >= 0 ? list[i] : null
  archive.library.reading = {
    bookId: book.value.id,
    sectionId: cur.id,
    title: cur.title || sec?.title || '',
    chapterTitle: sec?.chapterTitle || '',
    index: Math.max(0, i),
    total: list.length || book.value.text.sections || 0,
    at: new Date().toISOString()
  }
  save()
})

async function loadToc(preferredId) {
  loadSeq += 1
  toc.value = null
  current.value = null
  bodyHtml.value = ''
  quiz.value = null
  quizTailHtml.value = ''
  cache.clear()
  expandedChapters.value = new Set()
  loading.value = true
  failed.value = false
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}${base.value}/toc.json`)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    toc.value = await res.json()
    const wanted = preferredId || route.params.sectionId || sections.value[0]?.id
    await load(wanted)
  } catch (e) {
    failed.value = true
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  unwatchTheme = watchTheme(() => {
    if (current.value) showSection(current.value)
  })
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onDocKey)
  window.addEventListener('scroll', onScrollSpy, { passive: true })
  window.addEventListener('resize', onScrollSpy)
  if (!book.value?.text) return
  await loadToc()
})

watch(
  () => [route.params.bookId, route.params.sectionId],
  ([bookId, sectionId], [oldBookId]) => {
    if (!book.value?.text) return
    if (bookId !== oldBookId) {
      loadToc(sectionId)
      return
    }
    if (sectionId) load(sectionId)
  }
)

onBeforeUnmount(() => {
  if (unwatchTheme) unwatchTheme()
  if (spyRaf) cancelAnimationFrame(spyRaf)
  clearTimeout(jumpTimer)
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onDocKey)
  window.removeEventListener('scroll', onScrollSpy)
  window.removeEventListener('resize', onScrollSpy)
})
</script>

<template>
  <div class="page reader-page" v-if="book && book.text">
    <div class="reader-crumb">
      <button class="crumb-btn" @click="router.push('/library')"><AppIcon name="arrow-left" :size="13" /> 书库</button>
      <span class="crumb-sep">/</span>
      <button class="crumb-btn" :title="book.title" @click="router.push(`/library/${book.id}`)">{{ book.title }}</button>
      <span class="crumb-tag">{{ subjectMap[book.subject]?.name }}</span>
    </div>

    <div ref="stickyRef" class="reader-sticky">
      <div class="reader-bar">
        <div class="rb-left">
          <div class="rb-toc-btns">
            <button
              type="button" class="btn btn-ghost btn-sm rb-toc-btn toc-toggle" :class="{ on: tocActive && tocTab === 'book' }"
              aria-label="全书目录" :aria-expanded="tocActive && tocTab === 'book'" title="全书目录" @click="setTocTab('book')"
            >
              <AppIcon name="menu" :size="15" /><span class="rb-toc-txt">目录</span>
            </button>
            <button
              type="button" class="btn btn-ghost btn-sm rb-toc-btn toc-toggle" :class="{ on: tocActive && tocTab === 'outline' }"
              aria-label="本节目录" :aria-expanded="tocActive && tocTab === 'outline'" title="本节目录" @click="setTocTab('outline')"
            >
              <AppIcon name="layers" :size="15" /><span class="rb-toc-txt">本节目录</span>
            </button>
          </div>
          <div class="rb-title">
            <span class="rb-sec">{{ current?.title || book.title }}</span>
            <span class="rb-sub">{{ book.title }} · 第 {{ Math.max(1, index + 1) }} / {{ sections.length }} 节</span>
          </div>
        </div>
        <div class="rb-right">
          <div class="rb-progress" :title="`阅读进度 ${percent}%`">
            <span class="rb-pct mono">{{ percent }}%</span>
            <span class="rb-track"><i :style="{ width: percent + '%' }" /></span>
          </div>
          <div ref="settingsRef" class="rb-settings">
            <button
              type="button" class="btn btn-ghost btn-sm rb-aa" :class="{ on: settingsOpen }"
              :aria-expanded="settingsOpen" aria-label="阅读设置" @click="settingsOpen = !settingsOpen"
            >
              <span class="aa-glyph">Aa</span>
              <span class="rb-aa-txt">阅读设置</span>
            </button>
            <Transition name="pop">
              <div v-if="settingsOpen" class="rs-pop card" role="dialog" aria-label="阅读设置">
                <div class="rs-row">
                  <span class="rs-label">字号</span>
                  <div class="rs-ctrl">
                    <button type="button" class="rs-step" :disabled="prefs.fontSize <= FS_MIN" aria-label="减小字号" @click="bumpSize(-1)">A−</button>
                    <span class="rs-val mono">{{ prefs.fontSize }}</span>
                    <button type="button" class="rs-step" :disabled="prefs.fontSize >= FS_MAX" aria-label="增大字号" @click="bumpSize(1)">A+</button>
                  </div>
                </div>
                <div class="rs-row">
                  <span class="rs-label">行距</span>
                  <div class="rs-ctrl">
                    <button type="button" class="rs-step" :disabled="prefs.lineHeight <= LH_MIN" aria-label="收紧行距" @click="bumpLine(-0.15)">−</button>
                    <span class="rs-val mono">{{ prefs.lineHeight.toFixed(2) }}</span>
                    <button type="button" class="rs-step" :disabled="prefs.lineHeight >= LH_MAX" aria-label="加宽行距" @click="bumpLine(0.15)">+</button>
                  </div>
                </div>
                <div class="rs-preview" :style="{ fontSize: Math.min(Math.max(prefs.fontSize, 13), 17) + 'px', lineHeight: Math.min(prefs.lineHeight, 1.85) }">
                  正文预览：字号与行距会即时生效。
                </div>
              </div>
            </Transition>
          </div>
          <span class="rb-divider" />
          <button type="button" class="icon-btn rb-nav" :disabled="!prev" aria-label="上一节" title="上一节（←）" @click="open(prev)">
            <AppIcon name="chevron-left" :size="16" />
          </button>
          <button type="button" class="btn btn-ghost btn-sm rb-nav rb-next" :disabled="!next" :title="next ? `下一节：${next.title}（→）` : '已是最后一节'" @click="open(next)">
            <span class="rb-next-txt">下一节</span>
            <AppIcon name="chevron-right" :size="15" />
          </button>
        </div>
      </div>
      <div class="reader-progress"><i :style="{ width: percent + '%' }" /></div>
    </div>

    <div class="reader-grid" :class="{ 'toc-collapsed': tocCollapsed }">
      <transition name="mask">
        <button v-if="tocOpen" type="button" class="toc-mask" aria-label="关闭目录" @click="tocOpen = false" />
      </transition>
      <aside ref="tocRef" class="card reader-toc" :class="{ open: tocOpen }" aria-label="章节目录">
        <div class="toc-head">
          <div class="toc-tabs" role="tablist" aria-label="目录视图">
            <button
              type="button" role="tab" class="toc-tab" :class="{ on: tocTab === 'book' }"
              :aria-selected="tocTab === 'book'" @click="setTocTab('book', true)"
            >全书目录</button>
            <button
              type="button" role="tab" class="toc-tab" :class="{ on: tocTab === 'outline' }"
              :aria-selected="tocTab === 'outline'" @click="setTocTab('outline', true)"
            >本节目录<span v-if="subs.length" class="toc-tab-n mono">{{ subs.length }}</span></button>
          </div>
          <button type="button" class="icon-btn toc-close" aria-label="关闭目录" @click="tocOpen = false">
            <AppIcon name="x" :size="15" />
          </button>
        </div>
        <div v-if="tocTab === 'book'" ref="tocListRef" class="toc-list">
          <div
            v-for="(ch, ci) in toc?.chapters || []" :key="ch.id"
            class="toc-chapter" :class="{ open: expandedChapters.has(ch.id), 'has-current': chapterHasCurrent(ch) }"
          >
            <button
              type="button" class="toc-ch-btn" :aria-expanded="expandedChapters.has(ch.id)"
              :title="ch.title" @click="toggleChapter(ch.id)"
            >
              <span class="toc-ch-idx mono">{{ String(ci + 1).padStart(2, '0') }}</span>
              <span class="toc-ch-title">{{ ch.title.replace(/^第\s*\d+\s*章\s*/, '') }}</span>
              <span class="toc-ch-meta mono">{{ ch.sections.length }}</span>
              <AppIcon name="chevron-down" :size="14" class="toc-ch-chev" />
            </button>
            <div class="toc-ch-body">
              <div class="toc-ch-inner">
                <button
                  v-for="sec in ch.sections" :key="sec.id"
                  type="button" class="toc-sec" :class="{ active: sec.id === current?.id }"
                  @click="open(sec)"
                >
                  <span class="toc-sec-no">{{ sec.no }}</span>
                  <span class="toc-sec-title">{{ secShort(sec) }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div v-else ref="outlineListRef" class="toc-list outline-list">
          <template v-if="subs.length">
            <div class="outline-head">
              <span class="outline-sec-now">{{ current?.title }}</span>
              <span class="outline-hint">{{ hasOutlineChildren ? '多级目录 · 可折叠' : '随滚动高亮' }}</span>
            </div>
            <div class="outline-tree" :class="{ 'is-multi': hasOutlineChildren }">
              <div
                v-for="row in outlineRows" :key="row.id"
                class="outline-row" :class="[`d${Math.min(row.depth + 1, 3)}`, { active: activeSub === row.id, path: activeSubPath.has(row.id) && activeSub !== row.id, branch: row.hasChildren, collapsed: row.collapsed }]"
                :style="{ '--lv': row.depth }" :data-sub="row.id"
              >
                <button
                  v-if="row.hasChildren" type="button" class="outline-caret"
                  :aria-expanded="!row.collapsed" :aria-label="row.collapsed ? '展开子目录' : '折叠子目录'"
                  :title="row.collapsed ? '展开子目录' : '折叠子目录'" @click="toggleSub(row.id)"
                >
                  <AppIcon name="chevron-down" :size="13" class="outline-caret-ico" />
                </button>
                <span v-else class="outline-caret-sp" aria-hidden="true"></span>
                <button
                  type="button" class="outline-sec" :class="{ active: activeSub === row.id, path: activeSubPath.has(row.id) && activeSub !== row.id }"
                  :aria-current="activeSub === row.id ? 'location' : undefined"
                  @click="jumpSub(row.id)"
                >
                  <span v-if="subNo(row)" class="outline-no mono">{{ subNo(row) }}</span>
                  <span class="outline-title">{{ subTitle(row) }}</span>
                </button>
              </div>
            </div>
          </template>
          <p v-else class="toc-empty">本节没有小节标题</p>
        </div>
      </aside>

      <section class="card reader-main">
        <div v-if="loading" class="reader-inner reader-loading"><SkeletonBlock :lines="9" tall /></div>
        <EmptyState v-else-if="failed" icon="book" title="正文载入失败" text="请稍后重试，或回到书目页。">
          <div class="row" style="justify-content: center; gap: 8px">
            <button class="btn btn-primary btn-sm" @click="loadToc(route.params.sectionId)">重试</button>
            <button class="btn btn-ghost btn-sm" @click="router.push(`/library/${book.id}`)">回到书目</button>
          </div>
        </EmptyState>
        <div v-else-if="current" class="reader-inner">
          <div
            ref="bodyRef"
            class="note-body reader-body"
            :style="{ fontSize: prefs.fontSize + 'px', lineHeight: prefs.lineHeight }"
            v-html="bodyHtml"
            @mouseover="onBodyOver"
            @mouseout="onBodyOut"
            @click="onBodyClick"
          />
          <div v-if="quiz" class="reader-quiz">
            <BookQuiz
              :quiz="quiz"
              :section-id="current.id"
              :book-key="route.params.bookId"
              @mouseover="onBodyOver"
              @mouseout="onBodyOut"
              @click="onBodyClick"
            />
          </div>
          <div
            v-if="quizTailHtml"
            ref="tailRef"
            class="note-body reader-body"
            :style="{ fontSize: prefs.fontSize + 'px', lineHeight: prefs.lineHeight }"
            v-html="quizTailHtml"
            @mouseover="onBodyOver"
            @mouseout="onBodyOut"
            @click="onBodyClick"
          />

          <nav class="reader-pager" aria-label="章节翻页">
            <button v-if="prev" type="button" class="pager-card" @click="open(prev)">
              <span class="pg-ico"><AppIcon name="arrow-left" :size="15" /></span>
              <span class="pg-txt">
                <span class="pg-dir">上一节 · {{ prev.no }}</span>
                <span class="pg-title">{{ secShort(prev) }}</span>
              </span>
            </button>
            <div v-else class="pager-card disabled">
              <span class="pg-txt">
                <span class="pg-dir">已是第一节</span>
                <span class="pg-title">可从目录挑一节开始</span>
              </span>
            </div>
            <button v-if="next" type="button" class="pager-card right" @click="open(next)">
              <span class="pg-txt">
                <span class="pg-dir">下一节 · {{ next.no }}</span>
                <span class="pg-title">{{ secShort(next) }}</span>
              </span>
              <span class="pg-ico"><AppIcon name="arrow-right" :size="15" /></span>
            </button>
            <div v-else class="pager-card right disabled">
              <span class="pg-txt">
                <span class="pg-dir">已是最后一节</span>
                <span class="pg-title">全书读完啦</span>
              </span>
            </div>
          </nav>
        </div>
      </section>
    </div>
    <div v-if="fnTip" class="fn-tip" role="tooltip" :style="{ left: fnTip.x + 'px', top: fnTip.y + 'px' }">
      {{ fnTip.text }}
    </div>
  </div>
  <div v-else class="page">
    <EmptyState title="该书暂无全文" text="返回书库重新选择已上线的书目。" />
  </div>
</template>

<style scoped>
.fn-tip {
  position: fixed; z-index: 60; transform: translateX(-50%);
  max-width: min(420px, 86vw); padding: 9px 13px;
  border: 1px solid var(--line); border-radius: 10px;
  background: var(--bg); color: var(--text-2); box-shadow: 0 10px 30px rgba(0,0,0,.14);
  font-size: 12.5px; line-height: 1.7; pointer-events: none;
}

/* ---------- 面包屑 ---------- */
.reader-page { padding-top: 16px; }
.reader-crumb { display: flex; align-items: center; gap: 2px; margin-bottom: 10px; flex-wrap: wrap; }
.crumb-btn {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px 5px; border: 0; border-radius: 6px; background: transparent;
  color: var(--text-2); font-size: 12px; cursor: pointer;
  max-width: 320px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  transition: color .15s var(--ease), background .15s var(--ease);
}
body:not(.ink-pen-lock) .crumb-btn:hover { color: var(--mint-ink); background: var(--bg-2); }
.crumb-sep { color: var(--text-3); opacity: .6; font-size: 12px; }
.crumb-tag {
  margin-left: 8px; padding: 1px 8px; border-radius: 999px;
  border: 1px solid var(--line); background: var(--bg-2);
  font-family: var(--font-mono); font-size: 10px; letter-spacing: .08em; color: var(--text-3);
}

/* ---------- 吸顶阅读栏 ---------- */
.reader-sticky { position: sticky; top: var(--topbar-h, 56px); z-index: 12; margin-bottom: 12px; }
.reader-bar {
  display: flex; align-items: center; gap: 10px;
  height: 50px; padding: 0 8px;
  border: 1px solid var(--line); border-radius: 12px;
  background: color-mix(in srgb, var(--bg-1) 92%, transparent);
  backdrop-filter: blur(14px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, .05);
}
.rb-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
.rb-toc-btns { display: flex; align-items: center; gap: 4px; flex: none; }
.rb-toc-btn {
  flex: none; height: 34px; min-height: 34px; padding: 0 10px; gap: 5px;
  border: 1px solid transparent; border-radius: 9px; color: var(--text-2); font-size: 12px;
  transition: background .15s var(--ease), color .15s var(--ease), border-color .15s var(--ease);
}
body:not(.ink-pen-lock) .rb-toc-btn:hover { color: var(--text); background: var(--bg-2); }
.rb-toc-btn.on {
  color: var(--mint-ink);
  border-color: color-mix(in srgb, var(--mint) 42%, var(--line));
  background: color-mix(in srgb, var(--mint) 10%, transparent);
}
body:not(.ink-pen-lock) .rb-toc-btn.on:hover {
  color: var(--mint-ink);
  border-color: color-mix(in srgb, var(--mint) 42%, var(--line));
  background: color-mix(in srgb, var(--mint) 14%, transparent);
}
.rb-toc-txt { font-size: 12px; }
.rb-title { flex: 1; display: flex; flex-direction: column; gap: 1px; min-width: 0; line-height: 1.25; }
.rb-sec { font-size: 13.5px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rb-sub { font-size: 11px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rb-right { display: flex; align-items: center; gap: 6px; flex: none; }
.rb-progress { display: flex; align-items: center; gap: 8px; padding: 0 6px; }
.rb-pct { font-size: 11.5px; color: var(--mint-ink); min-width: 34px; text-align: right; }
.rb-track { display: inline-block; width: 64px; height: 5px; border-radius: 999px; background: var(--bg-2); border: 1px solid var(--line); overflow: hidden; }
.rb-track i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--mint), var(--lilac)); transition: width .3s var(--ease); }
.rb-settings { position: relative; }
.rb-aa { height: 34px; min-height: 34px; padding: 0 10px; gap: 5px; border: 1px solid var(--line); border-radius: 9px; font-size: 12px; }
.rb-aa.on {
  color: var(--mint-ink);
  border-color: color-mix(in srgb, var(--mint) 45%, var(--line));
  background: color-mix(in srgb, var(--mint) 10%, transparent);
}
.aa-glyph { font-family: var(--font-display); font-size: 14px; line-height: 1; letter-spacing: -0.02em; }
.rb-aa-txt { font-size: 12px; }
.rs-pop {
  position: absolute; right: 0; top: calc(100% + 8px); z-index: 20;
  width: 252px; padding: 14px;
  border-radius: 14px; box-shadow: 0 16px 40px rgba(0, 0, 0, .16);
}
.rs-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.rs-label { font-size: 12.5px; color: var(--text-2); }
.rs-ctrl { display: inline-flex; align-items: center; gap: 4px; padding: 2px; border-radius: 10px; background: var(--bg-2); border: 1px solid var(--line); }
.rs-step {
  width: 42px; height: 30px; border: 0; border-radius: 8px; background: transparent;
  color: var(--text); font-family: var(--font-mono); font-size: 12px; cursor: pointer;
  transition: background .15s var(--ease), color .15s var(--ease);
}
body:not(.ink-pen-lock) .rs-step:hover:not(:disabled) { background: var(--bg-1); color: var(--mint-ink); }
.rs-step:disabled { opacity: .38; cursor: not-allowed; }
.rs-val { min-width: 36px; text-align: center; font-size: 12px; color: var(--text); }
.rs-preview {
  margin-top: 4px; padding: 8px 10px; border-radius: 9px;
  background: var(--bg-2); border: 1px dashed var(--line);
  color: var(--text-2); font-family: var(--font-read); overflow: hidden;
}
.rb-divider { width: 1px; height: 20px; background: var(--line); margin: 0 2px; }
.rb-nav { height: 34px; min-height: 34px; padding: 0 8px; border-radius: 9px; }
.icon-btn.rb-nav { width: 34px; padding: 0; border: 1px solid transparent; }
.icon-btn.rb-nav:disabled { opacity: .35; cursor: not-allowed; }
.rb-next { gap: 2px; padding: 0 8px 0 10px; border: 1px solid var(--line); }
.rb-next:disabled { opacity: .4; cursor: not-allowed; }
.reader-progress { height: 3px; margin: -1px 14px 0; background: var(--line); border-radius: 999px; overflow: hidden; }
.reader-progress i { display: block; height: 3px; background: linear-gradient(90deg, var(--mint), var(--lilac)); transition: width .3s var(--ease); }

.pop-enter-active, .pop-leave-active { transition: opacity .16s var(--ease), transform .16s var(--ease); }
.pop-enter-from, .pop-leave-to { opacity: 0; transform: translateY(-6px) scale(.98); }

/* ---------- 目录与正文网格 ---------- */
.reader-grid {
  display: grid; grid-template-columns: 248px minmax(0, 1fr); gap: 16px; align-items: start;
  transition: grid-template-columns .24s var(--ease), gap .24s var(--ease);
}
/* 网格子项默认 min-width:auto，宽表会把右栏撑出视口，这里显式收住 */
.reader-grid > * { min-width: 0; }
@media (min-width: 901px) {
  .reader-grid.toc-collapsed { grid-template-columns: 0px minmax(0, 1fr); gap: 0; }
  .reader-grid.toc-collapsed .reader-toc {
    opacity: 0; visibility: hidden; pointer-events: none;
    border-width: 0; padding: 0;
  }
}
.toc-mask { display: none; }
.reader-toc {
  position: sticky; top: calc(var(--topbar-h, 56px) + 68px);
  max-height: calc(100vh - var(--topbar-h, 56px) - 84px);
  display: flex; flex-direction: column;
  padding: 12px 6px 10px 10px;
  overflow: hidden; background: var(--bg-1);
  transition: opacity .16s var(--ease);
}
.toc-head { display: flex; align-items: center; gap: 6px; padding: 0 2px 10px 0; margin-bottom: 4px; border-bottom: 1px solid var(--line); flex: none; }
.toc-tabs {
  display: flex; flex: 1; min-width: 0; gap: 2px; padding: 2px;
  border-radius: 10px; background: var(--bg-2); border: 1px solid var(--line);
}
.toc-tab {
  flex: 1; min-width: 0; height: 30px; padding: 0 6px; border: 0; border-radius: 8px; background: transparent;
  color: var(--text-2); font-size: 12px; cursor: pointer; white-space: nowrap;
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  transition: background .15s var(--ease), color .15s var(--ease);
}
body:not(.ink-pen-lock) .toc-tab:hover { color: var(--text); }
.toc-tab.on { background: var(--bg-1); color: var(--text); font-weight: 600; box-shadow: 0 1px 3px rgba(0, 0, 0, .08); }
.toc-tab-n {
  padding: 0 4px; border-radius: 999px; line-height: 1.5;
  background: color-mix(in srgb, var(--mint) 14%, transparent); font-size: 9.5px; color: var(--mint-ink);
}
.toc-close { display: none; width: 30px; height: 30px; border-radius: 8px; }
.toc-list { flex: 1; min-height: 0; overflow-y: auto; padding-right: 4px; scrollbar-width: thin; }
.toc-chapter { margin-bottom: 2px; }
.toc-ch-btn {
  display: flex; align-items: center; gap: 8px; width: 100%;
  padding: 8px 6px; border: 0; border-radius: 8px; background: transparent;
  color: var(--text); cursor: pointer; text-align: left; font-size: 12.5px; font-weight: 600;
  transition: background .15s var(--ease);
}
body:not(.ink-pen-lock) .toc-ch-btn:hover { background: var(--bg-2); }
.toc-chapter.has-current > .toc-ch-btn { color: var(--mint-ink); }
.toc-ch-idx { flex: none; width: 16px; font-size: 10.5px; color: var(--text-3); }
.toc-chapter.has-current .toc-ch-idx { color: var(--mint-ink); }
.toc-ch-title { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.toc-ch-meta { flex: none; font-size: 10.5px; font-weight: 400; color: var(--text-3); }
.toc-ch-chev { flex: none; color: var(--text-3); transition: transform .22s var(--ease); }
.toc-chapter.open .toc-ch-chev { transform: rotate(180deg); }
.toc-ch-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .22s var(--ease); }
.toc-chapter.open .toc-ch-body { grid-template-rows: 1fr; }
.toc-ch-inner { overflow: hidden; padding-left: 14px; }
.toc-sec {
  display: grid; grid-template-columns: 34px minmax(0, 1fr); align-items: baseline; gap: 6px;
  width: 100%; padding: 6px 8px; margin: 1px 0;
  border: 0; border-radius: 7px; background: transparent;
  color: var(--text-2); cursor: pointer; text-align: left; font-size: 12px; line-height: 1.45;
  transition: background .15s var(--ease), color .15s var(--ease);
}
body:not(.ink-pen-lock) .toc-sec:hover { background: var(--bg-2); color: var(--text); }
.toc-sec.active { background: color-mix(in srgb, var(--mint) 13%, transparent); color: var(--text); font-weight: 600; }
.toc-sec.active .toc-sec-no { color: var(--mint-ink); }
.toc-sec-no { font-family: var(--font-mono); font-size: 10.5px; color: var(--text-3); }
.toc-sec-title { min-width: 0; }

.reader-main { min-height: 60vh; min-width: 0; }
.reader-inner { max-width: 860px; margin: 0 auto; padding: 30px 44px 38px; }
.reader-loading { padding: 10px 0; }

/* ---------- 本节目录（侧栏第二个标签页） ---------- */
.outline-head {
  display: flex; align-items: baseline; justify-content: space-between; gap: 8px;
  padding: 4px 6px 10px; margin-bottom: 4px; border-bottom: 1px dashed var(--line);
}
.outline-sec-now { min-width: 0; font-size: 12px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.outline-hint { flex: none; font-size: 10px; color: var(--text-3); }
.outline-tree { display: flex; flex-direction: column; gap: 1px; }
.outline-row {
  display: flex; align-items: flex-start; gap: 1px;
  padding-left: calc(var(--lv, 0) * 13px);
  border-radius: 8px;
}
.outline-caret {
  flex: none; width: 20px; height: 28px; margin-top: 2px; padding: 0;
  display: inline-flex; align-items: center; justify-content: center;
  border: 0; border-radius: 6px; background: transparent;
  color: var(--text-3); cursor: pointer;
  transition: background .15s var(--ease), color .15s var(--ease);
}
body:not(.ink-pen-lock) .outline-caret:hover { color: var(--text); background: var(--bg-2); }
.outline-caret-ico { transition: transform .2s var(--ease); }
.outline-row.collapsed .outline-caret-ico { transform: rotate(-90deg); }
.outline-caret-sp { flex: none; width: 20px; height: 1px; }
.outline-tree:not(.is-multi) .outline-caret-sp { display: none; }
.outline-tree:not(.is-multi) .outline-row { padding-left: 0; }
.outline-sec {
  flex: 1; min-width: 0;
  display: flex; align-items: baseline; gap: 6px;
  padding: 7px 8px; margin: 0;
  border: 0; border-radius: 8px; background: transparent;
  color: var(--text-2); cursor: pointer; text-align: left; font-size: 12.5px; line-height: 1.5;
  transition: background .15s var(--ease), color .15s var(--ease);
}
body:not(.ink-pen-lock) .outline-sec:hover { background: var(--bg-2); color: var(--text); }
.outline-sec.active { background: color-mix(in srgb, var(--mint) 13%, transparent); color: var(--text); font-weight: 600; }
.outline-sec.active .outline-no { color: var(--mint-ink); }
/* 多级目录：一级加粗、二级常规、三级更紧凑；父级路径随滚动保持高亮 */
.outline-row.d1 > .outline-sec { color: var(--text); font-weight: 600; padding-top: 8px; padding-bottom: 8px; }
.outline-row.d2 > .outline-sec { font-size: 12px; font-weight: 500; padding-top: 6px; padding-bottom: 6px; }
.outline-row.d3 > .outline-sec { font-size: 11.5px; color: color-mix(in srgb, var(--text-2) 76%, var(--text-3)); padding-top: 5px; padding-bottom: 5px; }
.outline-row.path > .outline-sec { color: var(--text); }
.outline-row.path > .outline-caret { color: var(--text-2); }
.outline-row.path.collapsed > .outline-caret { color: var(--mint-ink); }
.outline-no { flex: none; font-size: 10.5px; color: var(--text-3); }
.outline-title { min-width: 0; overflow-wrap: anywhere; }
.toc-empty { padding: 20px 6px; margin: 0; font-size: 12px; color: var(--text-3); text-align: center; }

/* 正文排版全部由 styles/notes.css 的 .note-body 规则负责（见 docs/04 §3.1）。
   此处只保留阅读页页框：目录、本节导航、习题容器、翻页器。
   不要再加 h1–h6 / p / blockquote / hr / table 的覆写，否则书库会退回旧样式。 */
.reader-quiz { margin-top: 34px; padding-top: 26px; border-top: 1px dashed var(--line); }
.reader-pager { display: flex; gap: 12px; margin-top: 36px; padding-top: 22px; border-top: 1px dashed var(--line); }
.pager-card {
  flex: 1; display: flex; align-items: center; gap: 12px; min-width: 0;
  padding: 14px 16px; border: 1px solid var(--line); border-radius: 14px;
  background: var(--bg-2); color: var(--text); cursor: pointer; text-align: left;
  transition: transform .18s var(--ease), border-color .18s var(--ease), background .18s var(--ease);
}
body:not(.ink-pen-lock) .pager-card:hover:not(.disabled) {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--mint) 45%, var(--line));
  background: var(--bg-1);
}
.pager-card.right { justify-content: flex-end; text-align: right; }
.pager-card.disabled { opacity: .62; cursor: default; }
.pg-ico {
  flex: none; width: 34px; height: 34px; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--bg-1); border: 1px solid var(--line); color: var(--text-2);
  transition: color .18s var(--ease), border-color .18s var(--ease);
}
body:not(.ink-pen-lock) .pager-card:hover:not(.disabled) .pg-ico {
  color: var(--mint-ink);
  border-color: color-mix(in srgb, var(--mint) 45%, var(--line));
}
.pg-txt { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.pg-dir { font-family: var(--font-mono); font-size: 10.5px; color: var(--text-3); }
.pg-title { font-size: 13.5px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pager-card.disabled .pg-title { font-weight: 400; color: var(--text-3); }

@media (max-width: 900px) {
  .reader-page { padding-top: 10px; }
  .reader-crumb { margin-bottom: 8px; }
  .crumb-btn { font-size: 11.5px; max-width: 200px; }
  .crumb-tag { display: none; }
  .reader-sticky { margin-bottom: 8px; }
  .reader-bar { height: 46px; padding: 0 6px; gap: 4px; border-radius: 11px; }
  .rb-left { gap: 6px; }
  .rb-toc-btns { gap: 2px; }
  .rb-toc-btn { width: 34px; padding: 0; justify-content: center; }
  .rb-toc-txt { display: none; }
  .rb-sec { font-size: 13px; }
  .rb-sub { display: none; }
  .rb-progress { display: none; }
  .rb-aa { width: 34px; padding: 0; justify-content: center; }
  .rb-aa-txt { display: none; }
  .rb-divider { display: none; }
  .rb-next-txt { display: none; }
  .rb-next { padding: 0 6px; }
  .rb-settings { position: static; }
  .rs-pop { position: absolute; right: 6px; top: calc(100% + 6px); width: min(260px, calc(100vw - 24px)); }

  .reader-grid { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .toc-mask {
    display: block; position: fixed; inset: 0; z-index: 45;
    padding: 0; border: 0; background: rgba(8, 12, 18, .42);
    backdrop-filter: blur(2px);
  }
  .mask-enter-active, .mask-leave-active { transition: opacity .2s var(--ease); }
  .mask-enter-from, .mask-leave-to { opacity: 0; }
  .reader-toc {
    position: fixed; z-index: 46; top: 0; bottom: 0; left: 0;
    width: min(316px, 86vw); max-height: none;
    border-radius: 0 16px 16px 0; border-left: 0;
    padding: calc(14px + env(safe-area-inset-top, 0px)) 10px calc(16px + env(safe-area-inset-bottom, 0px)) 14px;
    transform: translateX(-104%); visibility: hidden;
    transition: transform .26s var(--ease), visibility .26s;
    box-shadow: 14px 0 40px rgba(0, 0, 0, .18);
  }
  .reader-toc.open { transform: translateX(0); visibility: visible; }
  .toc-close { display: inline-flex; }

  .reader-inner { padding: 18px 16px 24px; }
  .reader-quiz { margin-top: 26px; padding-top: 20px; }
  .reader-pager { gap: 8px; margin-top: 26px; padding-top: 16px; }
  .pager-card { padding: 10px 12px; gap: 0; border-radius: 12px; }
  .pg-ico { display: none; }
  .pg-title {
    font-size: 12.5px; white-space: normal;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reader-grid, .reader-toc, .toc-ch-body, .toc-ch-chev, .rb-track i,
  .reader-progress i, .pager-card, .pg-ico, .rs-step, .toc-sec, .toc-ch-btn,
  .toc-tab, .rb-toc-btn, .outline-sec, .outline-caret {
    transition: none !important;
  }
  .pop-enter-active, .pop-leave-active, .mask-enter-active, .mask-leave-active { transition: none !important; }
}
</style>