<script setup>
import { computed, ref } from 'vue'
import { books, bookMap, subjectMap, subjects, chapterKnowledge, chapterQuestions } from '../data/index.js'
import { favoriteBooks, toggleFavorite } from '../core/library.js'
import { archive } from '../storage/archive.js'
import { masteryOf } from '../core/diagnose.js'
import { useApp } from '../stores/app.js'
import { toast } from '../core/toast.js'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'
import ProgressRing from '../components/ProgressRing.vue'

// 与总览页「薄弱考点」同一口径：掌握度 ≥ 75 记为已掌握
const FIRM_LINE = 75

const filter = ref('')
const { weak } = useApp()

const mountedBooks = computed(() => books.filter(b => b.text))
const availableSubjects = computed(() => subjects.filter(s => mountedBooks.value.some(b => b.subject === s.id)))

const favorites = computed(() => favoriteBooks())
const favoriteSet = computed(() => new Set(favorites.value.map(b => b.id)))

// 收藏置顶，其余按 408 科目顺序（数据结构 → 计组 → 操作系统 → 计网）
const visible = computed(() => {
  const list = filter.value ? mountedBooks.value.filter(b => b.subject === filter.value) : mountedBooks.value
  return [...list].sort((a, b) =>
    Number(favoriteSet.value.has(b.id)) - Number(favoriteSet.value.has(a.id))
    || (subjectMap[a.subject]?.order || 0) - (subjectMap[b.subject]?.order || 0))
})

const listTitle = computed(() => (filter.value ? `${subjectMap[filter.value]?.name || ''}读本` : '全部读本'))

function countOf(book) {
  let points = 0
  let questions = 0
  for (const ch of book.chapters) {
    points += chapterKnowledge[ch.id]?.length || 0
    questions += chapterQuestions[ch.id]?.length || 0
  }
  return { points, questions }
}

function pointsOfBook(book) {
  const ids = new Set()
  for (const ch of book.chapters) for (const k of chapterKnowledge[ch.id] || []) ids.add(k.id)
  return ids
}

// 每本书的掌握情况算一次：书卡进度条、读本总览进度环共用
const booksView = computed(() => {
  const map = new Map()
  for (const b of mountedBooks.value) {
    const ids = pointsOfBook(b)
    let firm = 0
    let learning = 0
    for (const kid of ids) {
      const m = masteryOf(archive, kid)
      if (m.mastery == null) continue
      if (m.mastery >= FIRM_LINE) firm++
      else learning++
    }
    const c = countOf(b)
    map.set(b.id, {
      total: ids.size,
      firm,
      learning,
      pct: ids.size ? Math.round((firm / ids.size) * 100) : 0,
      chapters: b.chapters.length,
      sections: b.text.sections || 0,
      questions: c.questions
    })
  }
  return map
})

const overview = computed(() => {
  let total = 0
  let firm = 0
  let learning = 0
  for (const st of booksView.value.values()) {
    total += st.total
    firm += st.firm
    learning += st.learning
  }
  const covered = firm + learning
  return { total, covered, firm, learning, pct: total ? Math.round((covered / total) * 100) : 0 }
})

const visibleCards = computed(() => visible.value.map(book => ({ book, stat: booksView.value.get(book.id) })))

const openMistakes = computed(() =>
  Object.values(archive.mistakes || {}).filter(m => m && m.qid && m.stage && m.stage !== 'mastered').length
)

const totalChapters = computed(() => mountedBooks.value.reduce((n, b) => n + b.chapters.length, 0))
const totalQuestions = computed(() => mountedBooks.value.reduce((n, b) => n + countOf(b).questions, 0))

// 知识点 → 所在小节：薄弱起读时直接落到具体那一节
const sectionIndex = computed(() => {
  const map = new Map()
  for (const b of mountedBooks.value) {
    for (const ch of b.chapters) {
      for (const sub of ch.children || []) {
        for (const k of chapterKnowledge[sub.id] || []) {
          if (!map.has(k.id)) map.set(k.id, { book: b, sectionId: sub.id, sectionTitle: sub.title, chapterTitle: ch.title })
        }
      }
    }
  }
  return map
})

// 最近一次读到哪：由阅读器写入 archive.library.reading
const reading = computed(() => {
  const r = archive.library?.reading
  if (!r?.bookId) return null
  const book = bookMap[r.bookId]
  if (!book?.text) return null
  const total = r.total || book.text.sections || 0
  const index = typeof r.index === 'number' ? r.index : 0
  return {
    book,
    sectionId: r.sectionId || '',
    title: r.title || '',
    index,
    total,
    pct: total ? Math.min(100, Math.round(((index + 1) / total) * 100)) : 0
  }
})

// 薄弱排行里第一处能落到具体小节的知识点
const weakSpot = computed(() => {
  const d = weak.value
  if (!d || d.coldStart) return null
  for (const w of d.items || []) {
    const loc = sectionIndex.value.get(w.knowledge.id)
    if (loc && w.mastery?.mastery != null) {
      return { ...loc, knowledge: w.knowledge, mastery: w.mastery.mastery, open: w.mastery.openMistakes || 0 }
    }
  }
  return null
})

/** 首屏只回答一个问题：现在从哪一页读起。最近阅读 > 薄弱小节 > 从第一章开始 */
const focus = computed(() => {
  const r = reading.value
  if (r) {
    return {
      label: '继续阅读',
      title: r.book.title,
      meta: r.title ? `${r.title} · 第 ${r.index + 1} / ${r.total} 节` : `第 ${r.index + 1} / ${r.total} 节`,
      pct: r.pct,
      icon: 'book',
      primary: '继续阅读',
      to: r.sectionId ? `/library/${r.book.id}/read/${r.sectionId}` : `/library/${r.book.id}/read`,
      sub: weakSpot.value
        ? { text: '从薄弱处读起 →', to: `/library/${weakSpot.value.book.id}/read/${weakSpot.value.sectionId}` }
        : { text: '回到目录 →', to: `/library/${r.book.id}` }
    }
  }
  const w = weakSpot.value
  if (w) {
    return {
      label: '从薄弱处读起',
      title: w.sectionTitle,
      meta: `《${w.book.title}》· 掌握 ${w.mastery}%${w.open ? ` · ${w.open} 道错题未出本` : ''}`,
      pct: null,
      icon: 'book',
      primary: '读这一节',
      to: `/library/${w.book.id}/read/${w.sectionId}`,
      sub: { text: '看整本目录 →', to: `/library/${w.book.id}` }
    }
  }
  const first = mountedBooks.value.find(b => b.id === 'book-ds-wd2025') || mountedBooks.value[0]
  if (!first) {
    return { label: '开始阅读', title: '书库正在整理', meta: '读本即将上架', pct: null, icon: 'book', primary: '逛逛知识点', to: '/knowledge', sub: null }
  }
  const c = countOf(first)
  const subjectName = subjectMap[first.subject]?.name || '第一本'
  return {
    label: '开始阅读',
    title: `从${subjectName}读起`,
    meta: `《${first.title}》· 全书 ${first.chapters.length} 章 · ${c.points} 个知识点 · ${c.questions} 道题`,
    pct: null,
    icon: 'book',
    primary: '开始阅读',
    to: `/library/${first.id}/read`,
    sub: { text: '看整本目录 →', to: `/library/${first.id}` }
  }
})

const TILTS = [-1.5, 0.9, -0.6, 1.4, -1.1, 0.7, -0.9, 1.2]

function shelfStyle(book, i) {
  return {
    '--tilt': TILTS[i % TILTS.length],
    '--i': i,
    '--sub': `var(--sub-${book.subject})`
  }
}

function toggle(book) {
  const added = toggleFavorite(book.id)
  if (added === null) return
  toast(added ? `已把《${book.title}》摆上收藏书架` : `已把《${book.title}》移出收藏书架`, 'info')
}
</script>

<template>
  <div class="page library">
    <div class="page-head lib-head">
      <div>
        <div class="eyebrow">LIBRARY</div>
        <h1 class="page-title">书库</h1>
        <div class="head-stats">
          <span><b>{{ mountedBooks.length }}</b> 本读本</span>
          <span><b>{{ totalChapters }}</b> 章</span>
          <span><b>{{ overview.total }}</b> 个知识点</span>
          <span><b>{{ totalQuestions }}</b> 题</span>
        </div>
      </div>
    </div>

    <!-- ① 首屏焦点：现在读哪一页 + 读本总览 -->
    <section class="hero card">
      <div class="hero-main">
        <div class="hero-top">
          <span class="card-label">{{ focus.label }}</span>
        </div>
        <h2 class="hero-title">{{ focus.title }}</h2>
        <p class="hero-meta">{{ focus.meta }}</p>
        <div v-if="focus.pct != null" class="bar hero-bar"><i :style="{ width: focus.pct + '%' }" /></div>
        <div class="hero-actions">
          <router-link :to="focus.to" class="btn btn-primary hero-cta">
            <AppIcon :name="focus.icon" :size="15" /> {{ focus.primary }} <span class="arrow" aria-hidden="true">→</span>
          </router-link>
          <router-link v-if="focus.sub" :to="focus.sub.to" class="btn btn-text">{{ focus.sub.text }}</router-link>
        </div>
      </div>

      <aside class="hero-side" aria-label="读本总览">
        <div class="card-label">读本总览</div>
        <div class="hero-progress-row">
          <ProgressRing :value="overview.pct" :size="122" :stroke="7" gradient>
            <div class="ring-copy">
              <b>{{ overview.covered }}<small>/ {{ overview.total }}</small></b>
              <span>已学</span>
            </div>
          </ProgressRing>
          <dl class="hero-kpis">
            <div>
              <dt>已掌握</dt>
              <dd>{{ overview.firm }}<small>点</small></dd>
            </div>
            <div>
              <dt>在学</dt>
              <dd>{{ overview.learning }}<small>点</small></dd>
            </div>
            <div>
              <dt>待清错题</dt>
              <dd>{{ openMistakes }}<small>道</small></dd>
            </div>
          </dl>
        </div>
      </aside>
    </section>

    <!-- ② 读本列表：标题与科目筛选同一行，卡片带封面与掌握进度（首屏直接看到全部读本） -->
    <div class="list-head">
      <div class="list-title-wrap">
        <h2 class="list-title">{{ listTitle }}</h2>
        <span class="list-count">共 {{ visible.length }} 本</span>
      </div>
      <div class="pill-tabs" role="group" aria-label="按科目筛选">
        <button class="chip clickable" :class="{ active: !filter }" :aria-pressed="!filter" @click="filter = ''">全部</button>
        <button
          v-for="s in availableSubjects" :key="s.id"
          class="chip clickable sub-pill"
          :class="{ active: filter === s.id }"
          :style="{ '--sub': `var(--sub-${s.id})` }"
          :aria-pressed="filter === s.id"
          @click="filter = filter === s.id ? '' : s.id"
        ><span class="dot" />{{ s.short }}</button>
      </div>
    </div>

    <div class="grid g-2 books-grid">
      <div v-for="c in visibleCards" :key="c.book.id" class="book-shell card card-hover" :class="{ 'is-fav': favoriteSet.has(c.book.id) }">
        <router-link :to="`/library/${c.book.id}`" class="book-card">
          <div class="book-cover"><BookCover :book="c.book" /></div>
          <div class="book-body">
            <div class="book-tags">
              <span class="chip sub-chip" :style="{ '--sub': `var(--sub-${c.book.subject})` }"><span class="dot" />{{ subjectMap[c.book.subject]?.short }}</span>
              <span v-if="reading?.book.id === c.book.id" class="chip amber">在读</span>
            </div>
            <h3 class="book-title">{{ c.book.title }}</h3>
            <div class="book-by tiny dim">{{ c.book.author }} · {{ c.book.edition }} · {{ c.book.publisher }}</div>
            <div class="book-progress">
              <div class="bp-line">
                <span>已掌握 <b>{{ c.stat.firm }}</b> / {{ c.stat.total }} 个知识点</span>
                <span class="bp-pct" :class="{ zero: !c.stat.firm }">{{ c.stat.pct }}%</span>
              </div>
              <div class="bp-bar" aria-hidden="true"><i :style="{ width: c.stat.pct + '%' }" /></div>
            </div>
            <div class="book-meta">
              <span><b>{{ c.stat.chapters }}</b> 章</span>
              <span><b>{{ c.stat.sections }}</b> 节</span>
              <span><b>{{ c.stat.questions }}</b> 题</span>
            </div>
          </div>
        </router-link>
        <button
          class="book-star"
          :class="{ on: favoriteSet.has(c.book.id) }"
          :aria-label="favoriteSet.has(c.book.id) ? `将《${c.book.title}》移出收藏书架` : `将《${c.book.title}》加入收藏书架`"
          :aria-pressed="favoriteSet.has(c.book.id)"
          :title="favoriteSet.has(c.book.id) ? '移出收藏书架' : '加入收藏书架'"
          @click="toggle(c.book)"
        ><AppIcon :name="favoriteSet.has(c.book.id) ? 'star-fill' : 'star'" :size="15" /></button>
      </div>
    </div>

    <!-- ③ 收藏书架：有收藏才出现，空书架不再占半屏；收藏书同时置顶在列表最前 -->
    <section v-if="favorites.length" class="shelf card" aria-labelledby="shelf-title">
      <div class="shelf-head">
        <h2 id="shelf-title" class="shelf-title">收藏书架<span class="shelf-count">{{ favorites.length }} 本</span></h2>
      </div>
      <div class="shelf-stage">
        <div class="shelf-books" :class="{ centered: favorites.length <= 4 }">
          <div v-for="(b, i) in favorites" :key="b.id" class="shelf-slot" :style="shelfStyle(b, i)">
            <router-link :to="`/library/${b.id}`" class="shelf-book" :title="`${b.title} · ${b.author}`">
              <BookCover :book="b" />
            </router-link>
            <button
              class="shelf-star"
              :aria-label="`将《${b.title}》移出收藏书架`"
              title="移出收藏书架"
              @click="toggle(b)"
            ><AppIcon name="star-fill" :size="12" /></button>
          </div>
        </div>
        <div class="shelf-plank" aria-hidden="true" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.library { display: flex; flex-direction: column; gap: 16px; }
.lib-head { margin-bottom: 0; }

/* ---------- 首屏：读哪一页 + 读本总览 ---------- */
.hero {
  display: grid; grid-template-columns: minmax(0, 1fr) clamp(292px, 31%, 376px);
  background: var(--grad-hero), var(--bg-1);
  box-shadow: var(--elev-1);
}
.hero-main { padding: 26px 28px 24px; min-width: 0; }
.hero-top { display: flex; align-items: center; gap: 10px; min-height: 22px; }
.hero-title { margin-top: 14px; font-family: var(--font-display); font-weight: 400; font-size: clamp(26px, 3vw, 36px); line-height: 1.22; letter-spacing: 0; }
.hero-meta { margin: 8px 0 0; font-size: 13.5px; color: var(--text-2); line-height: 1.6; }
.hero-bar { margin-top: 14px; max-width: 420px; }
.hero-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 18px; }
.hero-cta { height: 46px; padding: 0 22px; font-size: 14.5px; }
.hero-cta .arrow { font-family: var(--font-mono); font-weight: 400; margin-left: 2px; }

.hero-side {
  position: relative; min-width: 0; padding: 26px 26px 22px;
  border-left: 1px solid var(--line);
  display: flex; flex-direction: column;
}
.hero-side::before {
  content: ''; position: absolute; right: -78px; top: -88px; width: 248px; height: 248px;
  border-radius: 50%; border: 1px dashed color-mix(in srgb, var(--mint) 26%, transparent);
  pointer-events: none;
}
.hero-progress-row { flex: 1; display: flex; align-items: center; gap: 20px; margin-top: 10px; }
.hero-kpis { margin: 0; flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.hero-kpis > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.hero-kpis dt { font-size: 12px; color: var(--text-3); white-space: nowrap; }
.hero-kpis dd {
  margin: 0; font-weight: 600; font-size: 19px; line-height: 1.15;
  font-variant-numeric: tabular-nums; letter-spacing: -0.01em; white-space: nowrap;
}
.hero-kpis dd small { margin-left: 3px; font-family: var(--font-mono); font-size: 11px; font-weight: 400; color: var(--text-3); letter-spacing: 0; }
.ring-copy { line-height: 1.08; }
.ring-copy b { display: block; font-size: 1em; font-weight: 600; font-variant-numeric: tabular-nums; }
.ring-copy b small { margin-left: 3px; font-size: 0.52em; font-weight: 400; color: var(--text-3); letter-spacing: 0; }
.ring-copy span { display: block; margin-top: 3px; font-size: 10px; color: var(--text-3); line-height: 1.2; }

/* ---------- 收藏书架（紧凑版） ---------- */
.shelf {
  padding: 16px 22px 8px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--amber) 4%, var(--bg-1)) 0%, var(--bg-1) 60%);
}
.shelf-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.shelf-title { font-family: var(--font-display); font-weight: 400; font-size: 18px; line-height: 1.3; letter-spacing: 0; }
.shelf-count { margin-left: 8px; font-family: var(--font-mono); font-size: 11px; font-weight: 400; color: var(--text-3); letter-spacing: 0.02em; }
.shelf-stage {
  position: relative;
  margin-top: 2px;
  background: radial-gradient(62% 96% at 50% 0%, color-mix(in srgb, var(--amber) 5%, transparent), transparent 68%);
}
.shelf-books {
  display: flex; align-items: flex-end; gap: 22px;
  padding: 12px 24px 0;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}
.shelf-books.centered { justify-content: safe center; }
.shelf-books::-webkit-scrollbar { height: 0; }
.shelf-slot {
  position: relative;
  flex: 0 0 auto;
  width: 108px;
  scroll-snap-align: start;
  animation: shelfIn 0.42s var(--ease) both;
  animation-delay: calc(var(--i) * 45ms);
}
@keyframes shelfIn { from { transform: translateY(12px); } }
.shelf-book {
  display: block;
  width: 100%;
  transform-origin: 50% 100%;
  transform: rotate(calc(var(--tilt) * 1deg));
  transition: transform 0.25s var(--ease);
}
body:not(.ink-pen-lock) .shelf-book:hover { transform: translateY(-7px) rotate(calc(var(--tilt) * 0.25deg)); }
.shelf-star {
  position: absolute; top: 6px; right: 2px; z-index: 2;
  width: 24px; height: 24px;
  display: grid; place-items: center;
  border-radius: 9px;
  border: 1px solid color-mix(in srgb, var(--amber) 34%, var(--line));
  background: color-mix(in srgb, var(--bg-1) 78%, transparent);
  color: var(--amber-ink);
  cursor: pointer;
  transition: 0.16s var(--ease);
}
body:not(.ink-pen-lock) .shelf-star:hover {
  background: color-mix(in srgb, var(--amber) 16%, var(--bg-1));
  border-color: color-mix(in srgb, var(--amber) 62%, transparent);
}
.shelf-plank { position: relative; height: 13px; margin: 0 -22px; }
.shelf-plank::before {
  content: '';
  position: absolute; left: 0; right: 0; top: 0; height: 5px;
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--amber) 44%, var(--bg-2)) 0%,
    color-mix(in srgb, var(--amber) 24%, var(--bg-2)) 52%,
    color-mix(in srgb, var(--amber) 10%, var(--bg-2)) 100%);
  border-top: 1px solid color-mix(in srgb, var(--amber) 58%, var(--line-strong));
  border-radius: 1px 1px 3px 3px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.12);
}
.shelf-plank::after {
  content: '';
  position: absolute; left: 4%; right: 4%; top: 5px; height: 8px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.14), transparent 92%);
  filter: blur(2px);
  opacity: 0.5;
}

/* ---------- 读本列表 ---------- */
.list-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 4px; flex-wrap: wrap; }
.list-title-wrap { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.list-title { font-family: var(--font-display); font-weight: 400; font-size: 21px; line-height: 1.3; letter-spacing: 0; }
.list-count { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-3); }
.sub-pill .dot { background: var(--sub); }

.books-grid { align-items: stretch; }
.book-shell { position: relative; display: flex; }
.book-shell.is-fav { border-color: color-mix(in srgb, var(--amber) 26%, var(--line)); }
.book-card { display: flex; flex: 1; min-width: 0; padding: 18px; gap: 16px; align-items: flex-start; }
.book-cover {
  flex: 0 0 96px; width: 96px;
  transform-origin: 50% 100%;
  transform: rotate(-1.6deg);
  transition: transform 0.25s var(--ease);
}
body:not(.ink-pen-lock) .book-card:hover .book-cover { transform: rotate(0deg) translateY(-3px); }
.book-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; min-height: 136px; }
.book-tags { display: flex; align-items: center; gap: 6px; padding-right: 32px; }
.book-tags .chip { height: 22px; min-height: 0; padding: 0 8px; font-size: 10.5px; gap: 5px; }
.book-title {
  margin: 4px 0 0;
  font-family: var(--font-display); font-weight: 400;
  font-size: 19px; line-height: 1.35; color: var(--text); letter-spacing: 0;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  transition: color 0.15s var(--ease);
}
body:not(.ink-pen-lock) .book-card:hover .book-title { color: var(--mint-ink); }
.book-by { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.book-progress { margin-top: auto; padding-top: 8px; }
.bp-line { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: 12px; color: var(--text-2); }
.bp-line b { color: var(--text); font-weight: 600; font-variant-numeric: tabular-nums; }
.bp-pct { font-family: var(--font-mono); font-size: 12px; font-weight: 500; color: var(--mint-ink); font-variant-numeric: tabular-nums; }
.bp-pct.zero { color: var(--text-3); }
.bp-bar { height: 5px; margin-top: 5px; border-radius: 999px; background: var(--line); overflow: hidden; }
.bp-bar > i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--mint-deep), var(--mint)); transition: width 0.32s var(--ease); }
.book-meta {
  display: flex; gap: 14px; margin-top: 8px; padding-top: 8px;
  border-top: 1px dashed var(--line);
  font-size: 11.5px; color: var(--text-3);
}
.book-meta b { color: var(--text); font-family: var(--font-mono); font-weight: 500; font-size: 13px; margin-right: 3px; font-variant-numeric: tabular-nums; }

.book-star {
  position: absolute; top: 12px; right: 12px; z-index: 2;
  width: 30px; height: 30px;
  display: grid; place-items: center;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-1) 72%, transparent);
  color: var(--text-3);
  cursor: pointer;
  transition: 0.16s var(--ease);
  backdrop-filter: blur(4px);
}
body:not(.ink-pen-lock) .book-star:hover { color: var(--amber-ink); border-color: color-mix(in srgb, var(--amber) 48%, transparent); background: color-mix(in srgb, var(--amber) 10%, var(--bg-1)); }
.book-star.on { color: var(--amber-ink); border-color: color-mix(in srgb, var(--amber) 42%, transparent); background: color-mix(in srgb, var(--amber) 11%, var(--bg-1)); }

/* ---------- 响应式 ---------- */
@media (max-width: 1000px) {
  .hero { grid-template-columns: minmax(0, 1fr) 300px; }
}
@media (max-width: 900px) {
  .hero { grid-template-columns: minmax(0, 1fr); }
  .hero-side { border-left: 0; border-top: 1px solid var(--line); padding: 18px 20px 20px; }
  .hero-side::before { right: -46px; top: -128px; }
  .hero-progress-row { margin-top: 8px; }
  .shelf { padding: 14px 16px 8px; }
  .shelf-books { gap: 18px; padding: 12px 8px 0; }
  .shelf-slot { width: 92px; }
  .shelf-plank { margin: 0 -16px; }
  .shelf-plank::before, .shelf-plank::after { left: 0; right: 0; }
}
@media (max-width: 640px) {
  .library { gap: 12px; }
  .hero-main { padding: 18px 16px 16px; }
  .hero-title { font-size: 25px; }
  .hero-meta { font-size: 13px; }
  .hero-cta { height: 44px; padding: 0 18px; }
  .hero-side { padding: 16px 16px 18px; }
  .hero-progress-row { gap: 16px; }
  .hero-kpis { gap: 8px; }
  .hero-kpis dd { font-size: 17px; }
  .shelf-title { font-size: 17px; }
  .shelf-books { gap: 14px; padding: 12px 2px 0; }
  .shelf-slot { width: 84px; }
  .shelf-star { width: 22px; height: 22px; top: 5px; right: 0; }
  .list-head { gap: 8px; }
  .pill-tabs { flex-wrap: wrap; gap: 6px; }
  .book-card { padding: 14px; gap: 12px; }
  .book-cover { flex-basis: 78px; width: 78px; }
  .book-body { min-height: 110px; gap: 3px; }
  .book-title { font-size: 16.5px; }
  .book-by { font-size: 11px; }
  .book-meta { gap: 10px; font-size: 11px; }
  .book-meta b { font-size: 12px; }
  .book-tags { padding-right: 28px; }
  .book-star { top: 10px; right: 10px; width: 28px; height: 28px; }
}
</style>