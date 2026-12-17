<script setup>
import { computed, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarkdownIt from 'markdown-it'
import { bookMap, subjectMap } from '../data/index.js'
import AppIcon from '../components/AppIcon.vue'
import EmptyState from '../components/EmptyState.vue'
import BookQuiz from '../components/BookQuiz.vue'
import SkeletonBlock from '../components/SkeletonBlock.vue'
import ReaderControls from '../components/ReaderControls.vue'
import { readerPrefs } from '../core/readerPrefs.js'
import { prepareDocHtml, stripExerciseSection, decorateHeadingIds, watchTheme } from '../core/reading.js'
import { archive, save } from '../storage/archive.js'

const md = new MarkdownIt({ html: true, linkify: false, typographer: false })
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
const quizIndex = ref([])
const fnTip = ref(null)
const cache = new Map()
const prefs = readerPrefs()
const tocOpen = ref(false)
const tocRef = ref(null)
const activeSub = ref('')
let subObserver = null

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

async function readGzip(res) {
  const enc = res.headers.get('content-encoding') || ''
  if (enc.includes('gzip')) return res.text()
  if (typeof DecompressionStream !== 'undefined') {
    return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).text()
  }
  throw new Error('当前浏览器不支持 gzip 解压')
}

function showSection(data) {
  const visibleSubs = (data?.subs || []).filter(s => !(data?.quiz && /(?:试题|习题)精选|答案与解析/.test(s.title || '')))
  current.value = data ? { ...data, subs: visibleSubs } : null
  const text = data?.md != null ? md.render(data.md) : (data?.html || '')
  const html = prepareDocHtml(text).html
  let body = html
  let tail = ''
  quiz.value = data?.quiz || null
  if (data?.quiz) {
    // 「本节习题精选」整块换成作答视图；答案与解析已并入每张题卡，原题与答案不再重复渲染
    body = stripExerciseSection(html)
  }
  body = decorateHeadingIds(body, visibleSubs)
  bodyHtml.value = body
  quizTailHtml.value = tail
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
      if (quizIndex.value.includes(rid)) {
        try {
          const qr = await fetch(`${import.meta.env.BASE_URL}${base.value}/quiz/${rid}.json`)
          if (qr.ok) data.quiz = await qr.json()
        } catch (e) { /* 无题库数据则退回静态渲染 */ }
      }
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

function anchor(id) {
  const el = bodyRef.value?.querySelector('#' + CSS.escape(id))
    || tailRef.value?.querySelector('#' + CSS.escape(id))
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// 移动端目录浮层：点外部或按 Esc 也能收起，避免只能靠选中章节关闭
function onDocClick(e) {
  if (!tocOpen.value) return
  if (tocRef.value?.contains(e.target) || e.target.closest?.('.toc-toggle')) return
  tocOpen.value = false
}
function onDocKey(e) {
  if (e.key === 'Escape') tocOpen.value = false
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
    const box = tocRef.value
    const el = box?.querySelector('.toc-sec.active')
    if (!box || !el) return
    const top = el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2
    box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  })
}

// 当前小节内的标题随滚动高亮本节目录
function setupSubObserver() {
  if (subObserver) { subObserver.disconnect(); subObserver = null }
  const subs = current.value?.subs || []
  if (!subs.length || typeof IntersectionObserver === 'undefined') return
  const ids = new Set(subs.map(s => s.id))
  const els = [...(bodyRef.value?.querySelectorAll('[id]') || [])].filter(el => ids.has(el.id))
  if (!els.length) return
  subObserver = new IntersectionObserver((entries) => {
    const vis = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
    if (vis.length) activeSub.value = vis[0].target.id
  }, { rootMargin: '-80px 0px -62% 0px', threshold: 0 })
  els.forEach(el => subObserver.observe(el))
}

watch(current, () => {
  activeSub.value = ''
  scrollTocActive()
  nextTick(setupSubObserver)
})

// 记住最近读到的小节，书库首页据此给出「继续阅读」；同一节重复渲染（如切主题）不重写
watch(current, (cur) => {
  if (!cur?.id || !book.value?.text) return
  const prev = archive.library?.reading
  if (prev && prev.bookId === book.value.id && prev.sectionId === cur.id) return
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
  quizIndex.value = []
  current.value = null
  bodyHtml.value = ''
  quiz.value = null
  quizTailHtml.value = ''
  cache.clear()
  loading.value = true
  failed.value = false
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}${base.value}/toc.json`)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    toc.value = await res.json()
    try {
      const qi = await fetch(`${import.meta.env.BASE_URL}${base.value}/quiz/index.json`)
      if (qi.ok) quizIndex.value = await qi.json()
    } catch (e) { quizIndex.value = [] }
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
  if (subObserver) subObserver.disconnect()
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onDocKey)
})
</script>

<template>
  <div class="page" v-if="book && book.text">
    <div class="row" style="margin-bottom: 14px; gap: 6px">
      <button class="btn btn-text btn-sm" @click="router.push('/library')"><AppIcon name="arrow-left" :size="14" /> 书库</button>
      <span class="tiny dim">/</span>
      <button class="btn btn-text btn-sm" @click="router.push(`/library/${book.id}`)">{{ book.title }}</button>
    </div>

    <div class="page-head reader-head">
      <div>
        <div class="eyebrow">{{ subjectMap[book.subject]?.name }} · 全文阅读</div>
        <h1 class="page-title">{{ book.title }}</h1>
        <div class="head-stats">
          <span v-if="current">第 {{ index + 1 }} / {{ sections.length }} 节</span>
          <span class="chip">{{ percent }}%</span>
        </div>
      </div>
      <div style="flex: 1" />
    </div>

    <div class="reader-sticky">
      <div class="reader-toolbar">
        <div class="rt-main">
          <span class="mono tiny dim">{{ current?.no || '' }}</span>
          <span class="rt-title">{{ current?.title || book.title }}</span>
        </div>
        <div class="rt-actions">
          <button class="btn btn-text btn-sm toc-toggle" @click="tocOpen = !tocOpen">
            <AppIcon name="grid" :size="13" /> 目录
          </button>
          <span class="rt-progress mono">{{ percent }}%</span>
          <ReaderControls size-key="fontSize" :min="15" :max="23" show-line />
          <button class="btn btn-ghost btn-sm rt-nav" :disabled="!prev" @click="open(prev)">
            <AppIcon name="chevron-left" :size="14" /> 上一节
          </button>
          <button class="btn btn-ghost btn-sm rt-nav" :disabled="!next" @click="open(next)">
            下一节 <AppIcon name="chevron-right" :size="14" />
          </button>
        </div>
      </div>
      <div class="reader-progress"><i :style="{ width: percent + '%' }" /></div>
    </div>

    <div class="grid reader-grid">
      <aside ref="tocRef" class="card card-pad reader-toc" :class="{ 'toc-open': tocOpen }">
        <div class="toc-head">
          <div class="card-label">目录</div>
          <button class="btn btn-ghost btn-sm toc-close" @click="tocOpen = false">关闭</button>
        </div>
        <div v-for="ch in toc?.chapters || []" :key="ch.id" class="toc-chapter">
          <div class="toc-ch-title">{{ ch.title }}</div>
          <button
            v-for="sec in ch.sections" :key="sec.id"
            class="toc-sec" :class="{ active: sec.id === current?.id }"
            @click="open(sec)"
          >
            <span class="toc-sec-no">{{ sec.no }}</span>
            <span class="toc-sec-title">{{ sec.title.replace(sec.no, '').trim() }}</span>
          </button>
        </div>
      </aside>

      <section class="card card-pad reader-main">
        <div v-if="loading" class="reader-loading"><SkeletonBlock :lines="7" tall /></div>
        <EmptyState v-else-if="failed" icon="book" title="正文载入失败" text="请稍后重试，或回到书目页。">
          <div class="row" style="justify-content: center; gap: 8px">
            <button class="btn btn-primary btn-sm" @click="loadToc(route.params.sectionId)">重试</button>
            <button class="btn btn-ghost btn-sm" @click="router.push(`/library/${book.id}`)">回到书目</button>
          </div>
        </EmptyState>
        <template v-else-if="current">
          <div class="reader-meta">
            <span class="mono">{{ current.no }}</span>
          </div>
          <div
            ref="bodyRef"
            class="note-body reader-body"
            :style="{ fontSize: prefs.fontSize + 'px', lineHeight: prefs.lineHeight }"
            v-html="bodyHtml"
            @mouseover="onBodyOver"
            @mouseout="onBodyOut"
            @click="onBodyClick"
          />
          <BookQuiz
            v-if="quiz"
            :quiz="quiz"
            :section-id="current.id"
            :book-key="route.params.bookId"
            @mouseover="onBodyOver"
            @mouseout="onBodyOut"
            @click="onBodyClick"
          />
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
          <div class="reader-pager">
            <button v-if="prev" class="btn btn-ghost btn-sm pager-btn" @click="open(prev)">
              <AppIcon name="arrow-left" :size="14" />
              <span class="pg-txt"><span class="tiny dim">上一节 · {{ prev.no }}</span><b>{{ prev.title }}</b></span>
            </button>
            <button v-else class="btn btn-ghost btn-sm pager-btn" disabled>
              <span class="pg-txt"><span class="tiny dim">已是第一节</span></span>
            </button>
            <button v-if="next" class="btn btn-ghost btn-sm pager-btn right" @click="open(next)">
              <span class="pg-txt"><span class="tiny dim">下一节 · {{ next.no }}</span><b>{{ next.title }}</b></span>
              <AppIcon name="arrow-right" :size="14" />
            </button>
            <button v-else class="btn btn-ghost btn-sm pager-btn right" disabled>
              <span class="pg-txt"><span class="tiny dim">已是最后一节</span></span>
            </button>
          </div>
          <div v-if="current.subs?.length" class="reader-subs">
            <div class="card-label">本节目录</div>
            <button
              v-for="s in current.subs" :key="s.id"
              class="sub-link" :class="{ active: activeSub === s.id }"
              @click="activeSub = s.id; anchor(s.id)"
            >
              {{ s.title }}
            </button>
          </div>
        </template>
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
.reader-head { margin-bottom: 10px; flex-wrap: wrap; row-gap: 10px; }
.reader-sticky { position: sticky; top: var(--topbar-h, 56px); z-index: 12; margin-bottom: 10px; }
.reader-toolbar {
  display: flex; align-items: center; gap: 10px; justify-content: space-between;
  margin-bottom: 4px; padding: 8px 12px;
  border: 1px solid var(--line); border-radius: 10px;
  background: color-mix(in srgb, var(--bg-1) 94%, transparent);
  backdrop-filter: blur(12px);
}
.rt-main { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.rt-title { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rt-actions { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
.reader-loading { padding: 18px 4px; }
.rt-progress { font-size: 11px; color: var(--mint-ink); min-width: 34px; text-align: right; }
.toc-toggle { display: none; }
.reader-progress { height: 3px; margin-top: -2px; background: var(--line); border-radius: 999px; overflow: hidden; }
.reader-progress i { display: block; height: 3px; background: linear-gradient(90deg, var(--mint), var(--lilac)); transition: width .3s var(--ease); }
.reader-grid { grid-template-columns: 262px minmax(0, 1fr); gap: 16px; align-items: start; }
/* 网格子项默认 min-width:auto，宽表会把右栏撑出视口，这里显式收住 */
.reader-grid > * { min-width: 0; }
.reader-toc { position: sticky; top: 112px; max-height: calc(100vh - 124px); overflow: auto; }
.toc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.toc-close { display: none; height: 32px; min-height: 32px; padding: 0 8px; font-size: 12px; }
.toc-chapter { margin-bottom: 14px; }
.toc-ch-title { font-size: 12.5px; font-weight: 600; color: var(--text); padding: 4px 2px 6px; border-bottom: 1px dashed var(--line); margin-bottom: 4px; }
.toc-sec {
  display: grid; grid-template-columns: 44px minmax(0, 1fr); align-items: baseline; gap: 6px;
  width: 100%; padding: 6px 4px; border: 0; border-radius: 6px; background: transparent;
  text-align: left; color: var(--text-2); cursor: pointer; font-size: 12.5px; line-height: 1.5;
}
body:not(.ink-pen-lock) .toc-sec:hover { background: var(--bg-2); color: var(--text); }
.toc-sec.active { background: color-mix(in srgb, var(--mint) 12%, transparent); color: var(--text); }
.toc-sec.active .toc-sec-no { color: var(--mint-ink); }
.toc-sec-no { font-family: var(--font-mono); font-size: 11px; color: var(--text-3); }
.toc-sec-title { min-width: 0; }
.reader-main { min-height: 60vh; min-width: 0; }
.reader-meta { display: flex; gap: 12px; align-items: center; font-size: 12px; color: var(--text-3); padding-bottom: 12px; border-bottom: 1px dashed var(--line); margin-bottom: 18px; }
/* 正文排版全部由 styles/notes.css 的 .note-body 规则负责（见 docs/04 §3.1）。
   此处只保留阅读页页框：目录、元信息、翻页器、字号控件。
   不要再加 h1–h6 / p / blockquote / hr / table 的覆写，否则书库会退回旧样式。 */
.reader-pager { display: flex; justify-content: space-between; gap: 10px; margin-top: 28px; padding-top: 16px; border-top: 1px dashed var(--line); }
.pager-btn { height: auto; min-height: 48px; padding: 8px 12px; align-items: center; gap: 8px; max-width: 48%; text-align: left; }
.pager-btn.right { text-align: right; margin-left: auto; }
.pg-txt { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.pg-txt b { font-size: 12.5px; font-weight: 500; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 220px; }
.pager-btn:disabled .pg-txt b { color: var(--text-3); }
.reader-subs { margin-top: 22px; padding-top: 14px; border-top: 1px dashed var(--line); display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.sub-link { background: none; border: 0; padding: 2px 0; color: var(--text-2); font-size: 12.5px; cursor: pointer; text-align: left; border-left: 2px solid transparent; padding-left: 0; transition: color .15s var(--ease), padding-left .15s var(--ease); }
body:not(.ink-pen-lock) .sub-link:hover { color: var(--mint-ink); }
.sub-link.active { color: var(--mint-ink); padding-left: 8px; border-left-color: var(--mint); }
@media (max-width: 900px) {
  .reader-head { margin-bottom: 8px; }
  .reader-toolbar { padding: 7px 8px; gap: 6px; }
  .rt-main { display: none; }
  .rt-actions { justify-content: flex-start; gap: 3px; width: 100%; flex-wrap: nowrap; }
  .rt-progress, .rt-nav { display: none; }
  .toc-toggle { display: inline-flex; height: 40px; min-height: 40px; padding: 0 9px; }
  .toc-close { display: inline-flex; }
  .reader-grid { grid-template-columns: minmax(0, 1fr); }
  .reader-toc {
    position: fixed; z-index: 40; left: 12px; right: 12px;
    top: calc(var(--topbar-h, 56px) + 64px);
    /* 浮层停在底部导航上方，不再盖住 Tab 栏 */
    bottom: calc(72px + env(safe-area-inset-bottom, 0px));
    display: none;
    max-height: none;
    box-shadow: 0 18px 50px rgba(0, 0, 0, .22);
  }
  .reader-toc.toc-open { display: block; }
}
</style>
