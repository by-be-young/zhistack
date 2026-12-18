<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { knowledge, subjectMap, subjects, questionsByKnowledge, books } from '../data/index.js'
import { searchKnowledge, highlightSegments } from '../core/search.js'
import { masteryOf } from '../core/diagnose.js'
import { archive } from '../storage/archive.js'
import { createSession } from '../stores/practice.js'
import AppIcon from '../components/AppIcon.vue'
import ProgressRing from '../components/ProgressRing.vue'
import EmptyState from '../components/EmptyState.vue'

const route = useRoute()
const router = useRouter()

const q = ref(route.query.q || '')
const subject = ref(route.query.subject || '')
const difficulty = ref(route.query.difficulty || '')
const masteryFilter = ref(route.query.mastery || '')
const sort = ref(['weak', 'questions'].includes(route.query.sort) ? route.query.sort : '')
const searchInput = ref(null)
const RECENT_KEY = 'zhizhan.search.recent'
const recent = ref([])
let recentTimer = null
const kbdHint = '/'

const HOT_WORDS = ['TLB', 'KMP', '拥塞控制', '页表', '死锁', '虚拟内存', '时间复杂度']
const LEVELS = {
  untrained: { label: '未练' },
  weak: { label: '薄弱' },
  review: { label: '复习中' },
  firm: { label: '稳固' }
}
const LEVEL_KEYS = ['weak', 'review', 'firm', 'untrained']
const DIFFS = { 1: '基础', 2: '进阶', 3: '综合' }

const ALL_SUBJECTS = [...subjects].sort((a, b) => (a.order || 0) - (b.order || 0))

// 知识点 → 所属章节（含小节归并到所属大章），保持教材章节顺序
const locByChapter = {}
const chapterList = []
{
  const seen = new Set()
  for (const s of ALL_SUBJECTS) {
    let idx = 0
    for (const b of books.filter(bk => bk.subject === s.id)) {
      for (const ch of b.chapters) {
        if (seen.has(ch.id)) continue
        seen.add(ch.id)
        idx++
        const loc = { key: ch.id, subject: s.id, title: ch.title, idx, order: chapterList.length }
        chapterList.push(loc)
        locByChapter[ch.id] = loc
        for (const sub of ch.children || []) locByChapter[sub.id] = loc
      }
    }
  }
}

const TOTAL_CHAPTERS = new Set(knowledge.map(k => locByChapter[k.chapterId]?.key || k.chapterId)).size

function levelOf(mastery) {
  if (mastery == null) return 'untrained'
  if (mastery < 45) return 'weak'
  if (mastery < 75) return 'review'
  return 'firm'
}

const metaMap = computed(() => {
  const map = new Map()
  for (const k of knowledge) {
    const m = masteryOf(archive, k.id).mastery
    map.set(k.id, { mastery: m, level: levelOf(m) })
  }
  return map
})

const overview = computed(() => {
  let firm = 0, review = 0, weak = 0, untrained = 0
  for (const m of metaMap.value.values()) {
    if (m.level === 'firm') firm++
    else if (m.level === 'review') review++
    else if (m.level === 'weak') weak++
    else untrained++
  }
  const total = knowledge.length
  const covered = firm + review + weak
  return { total, covered, firm, review, weak, untrained, pct: total ? Math.round((covered / total) * 100) : 0 }
})

const subjectStats = computed(() => {
  const out = {}
  for (const s of ALL_SUBJECTS) {
    out[s.id] = { id: s.id, short: s.short, name: s.name, total: 0, firm: 0, review: 0, weak: 0, untrained: 0, covered: 0, pct: 0 }
  }
  for (const k of knowledge) {
    const t = out[k.subject]
    if (!t) continue
    const lv = metaMap.value.get(k.id)?.level || 'untrained'
    t.total++
    t[lv]++
    if (lv !== 'untrained') t.covered++
  }
  for (const t of Object.values(out)) t.pct = t.total ? Math.round((t.covered / t.total) * 100) : 0
  return out
})

// 当前检索 + 科目 + 难度下的范围（掌握状态筛选之前的全集，用来算各状态计数）
const scope = computed(() =>
  searchKnowledge(knowledge, q.value, { subject: subject.value, difficulty: difficulty.value }).map(x => x.item)
)

const counts = computed(() => {
  const c = { all: scope.value.length, firm: 0, review: 0, weak: 0, untrained: 0 }
  for (const k of scope.value) c[metaMap.value.get(k.id)?.level || 'untrained']++
  return c
})

const results = computed(() => {
  let list = scope.value.map(k => ({ k, score: q.value.trim() ? null : 0 }))
  if (q.value.trim()) {
    const scored = new Map(searchKnowledge(knowledge, q.value, { subject: subject.value, difficulty: difficulty.value }).map(x => [x.item.id, x.score]))
    list = list.map(x => ({ ...x, score: scored.get(x.k.id) || 0 }))
  }
  if (masteryFilter.value) list = list.filter(x => (metaMap.value.get(x.k.id)?.level || 'untrained') === masteryFilter.value)
  return list
})

// 按章节分组：章头显示已掌握 / 已学双层进度条
const groups = computed(() => {
  const map = new Map()
  for (const r of results.value) {
    const loc = locByChapter[r.k.chapterId] || { key: r.k.chapterId, subject: r.k.subject, title: r.k.chapterId, idx: 0, order: 9999 }
    let g = map.get(loc.key)
    if (!g) {
      g = { key: loc.key, subject: loc.subject, title: loc.title, idx: loc.idx, order: loc.order, items: [], total: 0, firm: 0, review: 0, weak: 0, untrained: 0, covered: 0 }
      map.set(loc.key, g)
    }
    const meta = metaMap.value.get(r.k.id) || { mastery: null, level: 'untrained' }
    g.items.push({ k: r.k, meta, score: r.score || 0 })
    g.total++
    g[meta.level]++
    if (meta.level !== 'untrained') g.covered++
  }
  const list = [...map.values()]
  const byGid = (a, b) => a.k.gid.localeCompare(b.k.gid, undefined, { numeric: true })
  const LEVEL_RANK = { weak: 0, untrained: 1, review: 2, firm: 3 }
  const searching = Boolean(q.value.trim())
  for (const g of list) {
    if (searching) {
      g.items.sort((a, b) => (b.score - a.score) || byGid(a, b))
    } else if (sort.value === 'weak') {
      g.items.sort((a, b) => {
        const ra = LEVEL_RANK[a.meta.level]
        const rb = LEVEL_RANK[b.meta.level]
        if (ra !== rb) return ra - rb
        const ma = a.meta.mastery == null ? 999 : a.meta.mastery
        const mb = b.meta.mastery == null ? 999 : b.meta.mastery
        return (ma - mb) || byGid(a, b)
      })
    } else if (sort.value === 'questions') {
      g.items.sort((a, b) => (qCount(b.k) - qCount(a.k)) || byGid(a, b))
    } else {
      g.items.sort(byGid)
    }
    g.qTotal = g.items.reduce((sum, x) => sum + qCount(x.k), 0)
    g.firmPct = g.total ? Math.round((g.firm / g.total) * 100) : 0
    g.coveredPct = g.total ? Math.round((g.covered / g.total) * 100) : 0
  }
  if (!searching && sort.value === 'weak') {
    list.sort((a, b) => (b.weak - a.weak) || (a.coveredPct - b.coveredPct) || a.firmPct - b.firmPct || a.order - b.order)
  } else if (!searching && sort.value === 'questions') {
    list.sort((a, b) => (b.qTotal - a.qTotal) || a.order - b.order)
  } else {
    list.sort((a, b) => a.order - b.order)
  }
  return list
})

const listTitle = computed(() => (subject.value ? `${subjectMap[subject.value]?.name || ''}知识点` : '全部知识点'))
const hasFilter = computed(() => Boolean(q.value || subject.value || difficulty.value || masteryFilter.value))

// 章节展开：浏览时按需展开（选科目默认全展开）；检索 / 筛掌握度 / 筛难度时命中章节自动展开
const openSet = ref(new Set())
const closedAuto = ref(new Set())
const autoOpen = computed(() => Boolean(q.value.trim() || difficulty.value || masteryFilter.value))
function isOpen(key) { return autoOpen.value ? !closedAuto.value.has(key) : openSet.value.has(key) }
function toggleChapter(key) {
  if (autoOpen.value) {
    const s = new Set(closedAuto.value)
    s.has(key) ? s.delete(key) : s.add(key)
    closedAuto.value = s
  } else {
    const s = new Set(openSet.value)
    s.has(key) ? s.delete(key) : s.add(key)
    openSet.value = s
  }
}
const allOpen = computed(() => groups.value.length > 0 && groups.value.every(g => isOpen(g.key)))
function toggleAll() {
  const keys = groups.value.map(g => g.key)
  if (autoOpen.value) closedAuto.value = allOpen.value ? new Set(keys) : new Set()
  else openSet.value = allOpen.value ? new Set() : new Set(keys)
}

watch(subject, sid => {
  closedAuto.value = new Set()
  openSet.value = sid ? new Set(chapterList.filter(c => c.subject === sid).map(c => c.key)) : new Set()
}, { immediate: true })
watch([q, difficulty, masteryFilter], () => { closedAuto.value = new Set() })

function setMastery(v) {
  masteryFilter.value = masteryFilter.value === v ? '' : v
}

function readRecent() {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    recent.value = Array.isArray(list) ? list.filter(x => typeof x === 'string').slice(0, 6) : []
  } catch (e) { recent.value = [] }
}

function rememberSearch(value = q.value) {
  const word = String(value || '').trim()
  if (!word) return
  recent.value = [word, ...recent.value.filter(x => x !== word)].slice(0, 6)
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent.value)) } catch (e) { /* 本地存不下就不记 */ }
}

function clearRecent() {
  recent.value = []
  try { localStorage.removeItem(RECENT_KEY) } catch (e) { /* ignore */ }
}

function useWord(word) {
  q.value = word
  searchInput.value?.focus()
}

function onSearchKey(e) {
  if (e.key === 'Enter') { rememberSearch(); return }
  if (e.key === 'Escape') { q.value = ''; e.target.blur() }
}

function onGlobalKey(e) {
  const tag = document.activeElement?.tagName
  const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
  if (e.key === '/' && !inField) {
    e.preventDefault()
    searchInput.value?.focus()
    searchInput.value?.select()
  }
}

watch(q, value => {
  clearTimeout(recentTimer)
  const word = String(value || '').trim()
  if (word.length >= 2) recentTimer = setTimeout(() => rememberSearch(word), 1200)
})
watch([q, subject, difficulty, masteryFilter, sort], () => {
  router.replace({ query: {
    ...(q.value ? { q: q.value } : {}),
    ...(subject.value ? { subject: subject.value } : {}),
    ...(difficulty.value ? { difficulty: difficulty.value } : {}),
    ...(masteryFilter.value ? { mastery: masteryFilter.value } : {}),
    ...(sort.value ? { sort: sort.value } : {})
  } })
})

function clearAll() {
  q.value = ''
  subject.value = ''
  difficulty.value = ''
  masteryFilter.value = ''
}

function segs(text) { return highlightSegments(text, q.value) }
function qCount(k) { return (questionsByKnowledge[k.id] || []).length }
function practiceCount(k) { return Math.min(6, qCount(k)) }
function lvText(meta) {
  if (meta.mastery == null) return '未练'
  return `${LEVELS[meta.level].label} ${meta.mastery}%`
}

function quickPractice(k) {
  const count = practiceCount(k)
  if (!count) return
  const s = createSession({ mode: 'weak', subjects: [k.subject], count, knowledgeIds: [k.id], title: `${k.title} · 专项` })
  if (s) router.push(`/practice/session/${s.id}`)
}

onMounted(async () => {
  readRecent()
  window.addEventListener('keydown', onGlobalKey)
  if (route.query.focus) {
    await nextTick()
    searchInput.value?.focus()
    searchInput.value?.select()
  }
})

onBeforeUnmount(() => {
  clearTimeout(recentTimer)
  window.removeEventListener('keydown', onGlobalKey)
})
</script>

<template>
  <div class="page knowledge">
    <div class="page-head k-head">
      <div>
        <div class="eyebrow">KNOWLEDGE</div>
        <h1 class="page-title">知识点</h1>
        <div class="head-stats">
          <span><b>{{ overview.total }}</b> 考点</span>
          <span><b>{{ TOTAL_CHAPTERS }}</b> 章</span>
          <span><b>{{ ALL_SUBJECTS.length }}</b> 科</span>
        </div>
      </div>
    </div>

    <!-- ① 检索台：搜索是主操作，右侧是学情总览 -->
    <section class="hero card">
      <div class="hero-main">
        <div class="hero-top"><span class="card-label">{{ q.trim() ? '检索结果' : '检索考点' }}</span></div>
        <div class="hero-search">
          <AppIcon name="search" :size="19" />
          <input
            ref="searchInput" v-model="q" type="search"
            placeholder="搜考点：TLB、KMP、页表…" aria-label="搜索知识点"
            @keydown="onSearchKey" @blur="rememberSearch"
          />
          <span v-if="!q" class="kbd">{{ kbdHint }}</span>
          <button v-else type="button" class="icon-btn search-clear" aria-label="清空搜索" @click="q = ''; searchInput?.focus()">
            <AppIcon name="x" :size="14" />
          </button>
        </div>
        <div class="hero-words">
          <span class="tiny dim">{{ recent.length ? '最近' : '试试' }}</span>
          <button
            v-for="word in (recent.length ? recent : HOT_WORDS)" :key="word"
            type="button" class="chip clickable" @click="useWord(word)"
          >{{ word }}</button>
          <button v-if="recent.length" type="button" class="btn btn-text btn-sm" @click="clearRecent">清空记录</button>
        </div>
      </div>

      <aside class="hero-side" aria-label="学情总览">
        <div class="card-label">学情总览</div>
        <div class="hero-progress-row">
          <ProgressRing :value="overview.pct" :size="118" :stroke="7" gradient>
            <div class="ring-copy">
              <b>{{ overview.covered }}<small>/ {{ overview.total }}</small></b>
              <span>已学</span>
            </div>
          </ProgressRing>
          <dl class="hero-kpis">
            <div><dt>稳固</dt><dd>{{ overview.firm }}<small>点</small></dd></div>
            <div><dt>复习中</dt><dd>{{ overview.review }}<small>点</small></dd></div>
            <div><dt>薄弱</dt><dd>{{ overview.weak }}<small>点</small></dd></div>
            <div><dt>未练</dt><dd>{{ overview.untrained }}<small>点</small></dd></div>
          </dl>
        </div>
      </aside>
    </section>

    <!-- ② 科目进度带：一眼看出哪科最薄，点击即筛 -->
    <div class="sub-strip" role="group" aria-label="按科目筛选">
      <button
        type="button" class="sub-tile" :class="{ active: !subject }" :aria-pressed="!subject"
        style="--sub: var(--mint)" @click="subject = ''"
      >
        <span class="st-top"><span class="st-name">全部</span><span class="st-num">{{ overview.total }}</span></span>
        <span class="st-bar"><i :style="{ width: overview.pct + '%' }" /></span>
      </button>
      <button
        v-for="s in ALL_SUBJECTS" :key="s.id" type="button"
        class="sub-tile" :class="{ active: subject === s.id }" :aria-pressed="subject === s.id"
        :style="{ '--sub': `var(--sub-${s.id})` }"
        :title="`${s.name} · 已学 ${subjectStats[s.id].covered}/${subjectStats[s.id].total}`"
        @click="subject = subject === s.id ? '' : s.id"
      >
        <span class="st-top">
          <span class="st-name"><span class="dot" />{{ s.short }}</span>
          <span class="st-num">{{ subjectStats[s.id].total }}</span>
        </span>
        <span class="st-bar"><i :style="{ width: subjectStats[s.id].pct + '%' }" /></span>
      </button>
    </div>

    <!-- ③ 列表头与筛选 -->
    <div class="list-head">
      <div class="list-title-wrap">
        <h2 class="list-title">{{ listTitle }}</h2>
        <span class="list-count">共 {{ results.length }} 条 · {{ groups.length }} 章</span>
      </div>
      <div class="list-ops">
        <label class="sort-box" title="排序方式">
          <AppIcon name="filter" :size="13" />
          <select v-model="sort" aria-label="排序方式">
            <option value="">教材顺序</option>
            <option value="weak">薄弱优先</option>
            <option value="questions">题多优先</option>
          </select>
          <AppIcon name="chevron-down" :size="12" class="sort-chev" />
        </label>
        <button v-if="hasFilter" type="button" class="btn btn-text btn-sm" @click="clearAll">清空筛选</button>
        <button v-if="groups.length" type="button" class="btn btn-text btn-sm" @click="toggleAll">{{ allOpen ? '全部收起' : '全部展开' }}</button>
      </div>
    </div>

    <div class="filter-row">
      <div class="seg" role="group" aria-label="按掌握状态筛选">
        <button type="button" class="chip clickable" :class="{ active: !masteryFilter }" :aria-pressed="!masteryFilter" @click="masteryFilter = ''">全部 {{ counts.all }}</button>
        <button
          v-for="lv in LEVEL_KEYS" :key="lv" type="button"
          class="chip clickable lv-chip" :class="[lv, { active: masteryFilter === lv }]"
          :aria-pressed="masteryFilter === lv" @click="setMastery(lv)"
        ><span class="dot" />{{ LEVELS[lv].label }} {{ counts[lv] }}</button>
      </div>
      <span class="v-sep" aria-hidden="true" />
      <div class="seg" role="group" aria-label="按难度筛选">
        <button type="button" class="chip clickable" :class="{ active: !difficulty }" :aria-pressed="!difficulty" @click="difficulty = ''">全难度</button>
        <button
          v-for="d in [1, 2, 3]" :key="d" type="button"
          class="chip clickable" :class="{ active: difficulty === String(d) }"
          :aria-pressed="difficulty === String(d)" @click="difficulty = difficulty === String(d) ? '' : String(d)"
        >{{ DIFFS[d] }}</button>
      </div>
    </div>

    <!-- ④ 章节目录：折叠时是带进度条的章节卡，展开后是本章考点 -->
    <div v-if="groups.length" class="chapters">
      <section
        v-for="g in groups" :key="g.key"
        class="chapter card" :class="{ open: isOpen(g.key) }"
        :style="{ '--sub': `var(--sub-${g.subject})` }"
      >
        <button type="button" class="chapter-head" :aria-expanded="isOpen(g.key)" @click="toggleChapter(g.key)">
          <span class="ch-num mono">{{ String(g.idx).padStart(2, '0') }}</span>
          <span class="ch-title-wrap">
            <span class="ch-title">{{ g.title }}</span>
            <span v-if="!subject" class="ch-sub">{{ subjectMap[g.subject]?.short }}</span>
          </span>
          <span class="ch-progress" :title="`已学 ${g.covered}/${g.total} · 稳固 ${g.firm}/${g.total}`">
            <span class="ch-bar" aria-hidden="true">
              <i class="covered" :style="{ width: g.coveredPct + '%' }" />
              <i class="firm" :style="{ width: g.firmPct + '%' }" />
            </span>
            <span class="ch-stat"><b>{{ g.firm }}</b>/{{ g.total }}</span>
          </span>
          <AppIcon name="chevron-down" :size="16" class="ch-chev" />
        </button>

        <div v-if="isOpen(g.key)" class="chapter-body">
          <div class="k-grid">
            <div v-for="r in g.items" :key="r.k.id" class="k-card card card-hover">
              <router-link class="k-link" :to="`/knowledge/${r.k.id}`" @click="rememberSearch">
                <div class="k-top">
                  <span class="k-diff">{{ DIFFS[r.k.difficulty] || '基础' }}</span>
                  <span class="mono k-gid">{{ r.k.gid }}</span>
                  <span class="k-lv" :class="r.meta.level"><i class="lv-dot" />{{ lvText(r.meta) }}</span>
                </div>
                <h3 class="k-title">
                  <template v-for="(s, i) in segs(r.k.title)" :key="i">
                    <mark v-if="s.hit">{{ s.text }}</mark><span v-else>{{ s.text }}</span>
                  </template>
                </h3>
                <div class="k-sum small muted">
                  <template v-for="(s, i) in segs(r.k.summary)" :key="i">
                    <mark v-if="s.hit">{{ s.text }}</mark><span v-else>{{ s.text }}</span>
                  </template>
                </div>
              </router-link>
              <div class="k-foot">
                <span class="k-facts">{{ qCount(r.k) }} 题 · 约 {{ r.k.estMin }} 分钟</span>
                <button
                  v-if="qCount(r.k) > 0" type="button" class="k-practice"
                  :title="`练 ${practiceCount(r.k)} 道「${r.k.title}」的题`"
                  @click="quickPractice(r.k)"
                ><AppIcon name="play" :size="11" /> 练 {{ practiceCount(r.k) }} 题</button>
                <span v-else class="k-noprac">暂无题</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <div v-else class="card empty-card">
      <EmptyState icon="search" title="没有匹配" text="换个关键词或放宽筛选条件。" />
      <div class="empty-actions">
        <button type="button" class="btn btn-ghost btn-sm" @click="clearAll">清空筛选</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.knowledge { display: flex; flex-direction: column; gap: 14px; }
.k-head { margin-bottom: 0; }
.head-stats { display: flex; gap: 16px; margin-top: 4px; color: var(--text-3); font-size: 12px; }
.head-stats b { font-family: var(--font-mono); font-size: 15px; color: var(--text); font-weight: 500; }

/* ---------- 检索台 ---------- */
.hero {
  display: grid; grid-template-columns: minmax(0, 1fr) clamp(292px, 31%, 376px);
  background: var(--grad-hero), var(--bg-1);
  box-shadow: var(--elev-1);
}
.hero-main { padding: 24px 28px 22px; min-width: 0; }
.hero-top { display: flex; align-items: center; gap: 10px; min-height: 22px; }
.hero-search {
  display: flex; align-items: center; gap: 10px;
  margin-top: 14px; height: 54px; padding: 0 16px;
  border-radius: 14px; border: 1px solid var(--line);
  background: var(--bg-1); color: var(--text-3);
  transition: border-color 0.16s var(--ease), box-shadow 0.16s var(--ease);
}
.hero-search:focus-within { border-color: var(--mint); box-shadow: 0 0 0 3px color-mix(in srgb, var(--mint) 12%, transparent); color: var(--mint-ink); }
.hero-search input { flex: 1; min-width: 0; height: 100%; background: transparent; border: 0; outline: none; font-size: 15.5px; color: var(--text); }
.hero-search input::placeholder { color: var(--text-3); }
.hero-search .kbd { border: 1px solid var(--line); border-radius: 6px; padding: 1px 6px; font-size: 11px; color: var(--text-3); font-family: var(--font-mono); }
.search-clear { width: 30px; height: 30px; flex: 0 0 auto; }
.hero-words { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.hero-words > span { margin-right: 2px; }
.hero-words .chip { height: 26px; min-height: 0; padding: 0 10px; font-size: 12px; }

.hero-side {
  position: relative; min-width: 0; padding: 24px 26px 22px;
  border-left: 1px solid var(--line);
  display: flex; flex-direction: column;
}
.hero-side::before {
  content: ''; position: absolute; right: -78px; top: -88px; width: 248px; height: 248px;
  border-radius: 50%; border: 1px dashed color-mix(in srgb, var(--mint) 26%, transparent);
  pointer-events: none;
}
.hero-progress-row { flex: 1; display: flex; align-items: center; gap: 20px; margin-top: 10px; }
.hero-kpis { margin: 0; flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.hero-kpis > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.hero-kpis dt { font-size: 12px; color: var(--text-3); white-space: nowrap; }
.hero-kpis dd { margin: 0; font-weight: 600; font-size: 17px; line-height: 1.2; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; white-space: nowrap; }
.hero-kpis dd small { margin-left: 3px; font-family: var(--font-mono); font-size: 11px; font-weight: 400; color: var(--text-3); letter-spacing: 0; }
.ring-copy { line-height: 1.08; }
.ring-copy b { display: block; font-size: 1em; font-weight: 600; font-variant-numeric: tabular-nums; }
.ring-copy b small { margin-left: 3px; font-size: 0.52em; font-weight: 400; color: var(--text-3); letter-spacing: 0; }
.ring-copy span { display: block; margin-top: 3px; font-size: 10px; color: var(--text-3); line-height: 1.2; }

/* ---------- 科目进度带 ---------- */
.sub-strip { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 10px; }
.sub-tile {
  --sub: var(--mint);
  display: flex; flex-direction: column; gap: 8px;
  padding: 11px 12px 10px; text-align: left;
  background: var(--bg-1); border: 1px solid var(--line); border-radius: var(--radius-sm);
  color: var(--text-2); cursor: pointer;
  transition: border-color 0.16s var(--ease), background 0.16s var(--ease), transform 0.16s var(--ease);
}
body:not(.ink-pen-lock) .sub-tile:hover { border-color: color-mix(in srgb, var(--sub) 46%, var(--line)); color: var(--text); }
.sub-tile:active { transform: translateY(1px); }
.sub-tile.active {
  border-color: color-mix(in srgb, var(--sub) 62%, var(--line));
  background: color-mix(in srgb, var(--sub) 9%, var(--bg-1));
  color: var(--text);
}
.st-top { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; min-width: 0; }
.st-name { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.st-name .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--sub); flex: 0 0 auto; }
.st-num { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.sub-tile.active .st-num { color: var(--text-2); }
.st-bar { display: block; height: 4px; border-radius: 999px; background: var(--line); overflow: hidden; }
.st-bar > i { display: block; height: 100%; border-radius: 999px; background: var(--sub); transition: width 0.3s var(--ease); }

/* ---------- 列表头与筛选 ---------- */
.list-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 4px; flex-wrap: wrap; }
.list-title-wrap { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.list-title { font-family: var(--font-display); font-weight: 400; font-size: 21px; line-height: 1.3; letter-spacing: 0; }
.list-count { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-3); }
.list-ops { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.sort-box {
  position: relative; display: inline-flex; align-items: center; gap: 5px;
  height: 30px; padding: 0 24px 0 10px; margin-right: 4px;
  border: 1px solid var(--line); border-radius: 999px;
  background: var(--bg-1); color: var(--text-3); font-size: 12px;
  transition: border-color 0.16s var(--ease), color 0.16s var(--ease);
}
.sort-box:hover, .sort-box:focus-within { border-color: var(--line-strong); color: var(--text); }
.sort-box:focus-within { border-color: var(--mint); }
.sort-box select {
  appearance: none; -webkit-appearance: none;
  border: 0; outline: none; background: transparent; cursor: pointer;
  font: inherit; color: var(--text-2); padding: 0;
}
.sort-box select option { color: var(--text); background: var(--bg-1); }
.sort-chev { position: absolute; right: 8px; pointer-events: none; color: var(--text-3); }
.filter-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: -4px; }
.seg { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.v-sep { width: 1px; height: 18px; background: var(--line); }

.chip.lv-chip .dot { width: 6px; height: 6px; border-radius: 50%; }
.chip.lv-chip.weak .dot { background: var(--rose); }
.chip.lv-chip.review .dot { background: var(--amber); }
.chip.lv-chip.firm .dot { background: var(--mint); }
.chip.lv-chip.untrained .dot { background: var(--text-3); }
.chip.lv-chip.weak.active { border-color: color-mix(in srgb, var(--rose) 55%, transparent); color: var(--rose-ink); background: color-mix(in srgb, var(--rose) 10%, transparent); }
.chip.lv-chip.review.active { border-color: color-mix(in srgb, var(--amber) 55%, transparent); color: var(--amber-ink); background: color-mix(in srgb, var(--amber) 12%, transparent); }
.chip.lv-chip.firm.active { border-color: color-mix(in srgb, var(--mint) 60%, transparent); color: var(--mint-ink); background: color-mix(in srgb, var(--mint) 12%, transparent); }
.chip.lv-chip.untrained.active { border-color: var(--line-strong); color: var(--text); background: color-mix(in srgb, var(--text-3) 10%, transparent); }

/* ---------- 章节目录 ---------- */
.chapters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }
.chapter { min-width: 0; overflow: hidden; transition: border-color 0.16s var(--ease); }
.chapter.open { grid-column: 1 / -1; border-color: color-mix(in srgb, var(--sub) 32%, var(--line)); }
.chapter-head {
  width: 100%; display: flex; align-items: center; gap: 10px;
  padding: 12px 14px; background: transparent; border: 0; color: var(--text);
  text-align: left; cursor: pointer;
  transition: background 0.16s var(--ease);
}
body:not(.ink-pen-lock) .chapter-head:hover { background: color-mix(in srgb, var(--sub) 6%, transparent); }
.ch-num {
  flex: 0 0 auto; display: grid; place-items: center;
  width: 28px; height: 28px; border-radius: 9px;
  background: color-mix(in srgb, var(--sub) 13%, var(--bg-2));
  color: color-mix(in srgb, var(--sub) 72%, var(--text));
  font-size: 11px; font-weight: 500; font-variant-numeric: tabular-nums;
}
.ch-title-wrap { flex: 1; min-width: 0; display: flex; align-items: center; gap: 7px; }
.ch-title { font-family: var(--font-display); font-size: 15.5px; line-height: 1.3; letter-spacing: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ch-sub { flex: 0 0 auto; font-family: var(--font-mono); font-size: 10px; color: var(--text-3); border: 1px solid var(--line); border-radius: 999px; padding: 0 6px; line-height: 16px; }
.ch-progress { flex: 0 0 auto; display: flex; align-items: center; gap: 8px; }
.ch-bar { position: relative; display: block; width: 74px; height: 5px; border-radius: 999px; background: var(--line); overflow: hidden; }
.ch-bar > i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; transition: width 0.3s var(--ease); }
.ch-bar > i.covered { background: color-mix(in srgb, var(--mint) 42%, transparent); }
.ch-bar > i.firm { background: linear-gradient(90deg, var(--mint-deep), var(--mint)); }
.ch-stat { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-3); font-variant-numeric: tabular-nums; min-width: 34px; text-align: right; }
.ch-stat b { color: var(--text); font-weight: 500; }
.ch-chev { flex: 0 0 auto; color: var(--text-3); transition: transform 0.2s var(--ease); }
.chapter.open .ch-chev { transform: rotate(180deg); }

.chapter-body { padding: 4px 14px 14px; border-top: 1px dashed var(--line); margin-top: 0; padding-top: 12px; animation: chIn 0.22s var(--ease) both; }
@keyframes chIn { from { opacity: 0; transform: translateY(-4px); } }
.k-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }

/* ---------- 考点卡 ---------- */
.k-card { display: flex; flex-direction: column; gap: 0; padding: 0; border-left: 3px solid var(--sub); min-width: 0; }
.k-link { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px 8px; min-width: 0; flex: 1; color: inherit; text-decoration: none; }
.k-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.k-diff {
  flex: 0 0 auto; font-size: 10.5px; line-height: 17px; padding: 0 7px;
  border-radius: 999px; border: 1px solid var(--line); color: var(--text-3);
}
.k-gid { flex: 1; min-width: 0; font-size: 11px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.k-lv {
  flex: 0 0 auto; display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; line-height: 19px; padding: 0 8px; border-radius: 999px;
  font-variant-numeric: tabular-nums;
}
.k-lv .lv-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.k-lv.untrained { color: var(--text-3); background: color-mix(in srgb, var(--text-3) 10%, transparent); }
.k-lv.weak { color: var(--rose-ink); background: color-mix(in srgb, var(--rose) 12%, transparent); }
.k-lv.review { color: var(--amber-ink); background: color-mix(in srgb, var(--amber) 14%, transparent); }
.k-lv.firm { color: var(--mint-ink); background: color-mix(in srgb, var(--mint) 14%, transparent); }
.k-title { font-size: 16px; font-weight: 600; line-height: 1.42; color: var(--text); transition: color 0.15s var(--ease); }
body:not(.ink-pen-lock) .k-card:hover .k-title { color: var(--mint-ink); }
.k-sum { font-size: 12.5px; line-height: 1.7; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
mark { background: color-mix(in srgb, var(--mint) 28%, transparent); color: inherit; border-radius: 3px; padding: 0 1px; }
.k-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 14px 10px; border-top: 1px dashed var(--line); margin: 0 0 0 0; }
.k-facts { font-size: 11.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.k-practice {
  display: inline-flex; align-items: center; gap: 4px; flex: 0 0 auto;
  height: 26px; padding: 0 10px; border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--mint) 38%, var(--line));
  background: color-mix(in srgb, var(--mint) 8%, transparent);
  color: var(--mint-ink); font-size: 11.5px; cursor: pointer;
  transition: 0.16s var(--ease);
}
body:not(.ink-pen-lock) .k-practice:hover { background: color-mix(in srgb, var(--mint) 18%, transparent); border-color: color-mix(in srgb, var(--mint) 62%, var(--line)); }
.k-practice:active { transform: translateY(1px); }
.k-noprac { font-size: 11.5px; color: var(--text-3); padding-right: 2px; }

.empty-card { padding-top: 8px; }
.empty-actions { text-align: center; padding-bottom: 24px; }

/* ---------- 响应式 ---------- */
@media (max-width: 1080px) {
  .sub-strip { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 900px) {
  .hero { grid-template-columns: minmax(0, 1fr); }
  .hero-side { border-left: 0; border-top: 1px solid var(--line); padding: 18px 20px 20px; }
  .hero-side::before { right: -46px; top: -128px; }
  .hero-progress-row { margin-top: 8px; }
  .chapters { grid-template-columns: minmax(0, 1fr); }
  .filter-row { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
  .filter-row::-webkit-scrollbar { display: none; }
  .filter-row > * { flex: 0 0 auto; }
  .seg { flex-wrap: nowrap; }
}
@media (max-width: 760px) {
  .k-grid { grid-template-columns: minmax(0, 1fr); gap: 8px; }
}
@media (max-width: 640px) {
  .knowledge { gap: 12px; }
  .hero-main { padding: 18px 16px 16px; }
  .hero-search { height: 48px; padding: 0 12px; margin-top: 10px; }
  .hero-search input { font-size: 14.5px; }
  .hero-search .kbd { display: none; }
  .hero-side { padding: 16px 16px 18px; }
  .hero-progress-row { gap: 16px; }
  .hero-kpis dd { font-size: 16px; }
  .sub-strip { display: flex; overflow-x: auto; gap: 8px; padding-bottom: 4px; scroll-snap-type: x proximity; scrollbar-width: none; }
  .sub-strip::-webkit-scrollbar { display: none; }
  .sub-tile { flex: 0 0 auto; width: 104px; scroll-snap-align: start; }
  .list-title { font-size: 19px; }
  .chapter-head { padding: 11px 12px; gap: 8px; }
  .ch-bar { width: 52px; }
  .ch-num { width: 25px; height: 25px; border-radius: 8px; }
  .ch-title { font-size: 14.5px; }
  .chapter-body { padding: 10px 10px 10px; }
  .k-link { padding: 11px 12px 7px; }
  .k-title { font-size: 15px; }
  .k-foot { padding: 7px 12px 9px; }
}
</style>