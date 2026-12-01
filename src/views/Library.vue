<script setup>
import { computed, ref } from 'vue'
import { books, subjectMap, subjects, chapterKnowledge, chapterQuestions } from '../data/index.js'
import { favoriteBooks, toggleFavorite } from '../core/library.js'
import { toast } from '../core/toast.js'
import AppIcon from '../components/AppIcon.vue'

const filter = ref('')
const mountedBooks = computed(() => books.filter(b => b.text))
const availableSubjects = computed(() => subjects.filter(s => mountedBooks.value.some(b => b.subject === s.id)))

const favorites = computed(() => favoriteBooks())
const favoriteSet = computed(() => new Set(favorites.value.map(b => b.id)))

const visible = computed(() => {
  const list = filter.value ? mountedBooks.value.filter(b => b.subject === filter.value) : mountedBooks.value
  return [...list].sort((a, b) => Number(favoriteSet.value.has(b.id)) - Number(favoriteSet.value.has(a.id)))
})

const listTitle = computed(() => (filter.value ? (subjectMap[filter.value]?.name || '书目') : '全部书目'))

function countOf(book) {
  let points = 0
  let questions = 0
  for (const ch of book.chapters) {
    points += chapterKnowledge[ch.id]?.length || 0
    questions += chapterQuestions[ch.id]?.length || 0
  }
  return { points, questions }
}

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
  <div class="page">
    <div class="page-head">
      <div>
        <div class="eyebrow">LIBRARY</div>
        <h1 class="page-title">书库与章节索引</h1>
        <div class="head-stats">
          <span><b>{{ mountedBooks.length }}</b> 本</span>
          <span><b>{{ mountedBooks.reduce((n, b) => n + b.chapters.length, 0) }}</b> 章</span>
          <span v-if="favorites.length"><b>{{ favorites.length }}</b> 本收藏</span>
        </div>
      </div>
      <div style="flex: 1" />
      <div class="pill-tabs">
        <button class="chip clickable" :class="{ active: !filter }" @click="filter = ''">全部</button>
        <button
          v-for="s in availableSubjects" :key="s.id"
          class="chip clickable"
          :class="{ active: filter === s.id }"
          @click="filter = filter === s.id ? '' : s.id"
        >{{ s.short }}</button>
      </div>
    </div>

    <section class="shelf card" aria-labelledby="shelf-title">
      <div class="shelf-head">
        <div class="shelf-intro">
          <div class="eyebrow">FAVORITES</div>
          <h2 id="shelf-title" class="shelf-title">收藏书架</h2>
          <p class="shelf-note">常读的书留在手边；点亮书卡右上角的星标即可上架，收藏的书籍自动置顶。</p>
        </div>
        <div class="shelf-side">
          <span class="shelf-badge" :class="{ hollow: !favorites.length }">
            <AppIcon :name="favorites.length ? 'star-fill' : 'star'" :size="12" />
            {{ favorites.length }} 本
          </span>
          <span class="shelf-plate">EX LIBRIS</span>
        </div>
      </div>

      <div v-if="favorites.length" class="shelf-stage">
        <div class="shelf-books" :class="{ centered: favorites.length <= 4 }">
          <div
            v-for="(b, i) in favorites" :key="b.id"
            class="shelf-slot"
            :style="shelfStyle(b, i)"
          >
            <router-link :to="`/library/${b.id}`" class="shelf-book" :title="`${b.title} · ${b.author}`">
              <div class="cover">
                <span class="cover-spine" />
                <div class="cover-top">
                  <span class="cover-sub">{{ subjectMap[b.subject]?.short }}</span>
                </div>
                <div class="cover-title">{{ b.title }}</div>
                <span class="cover-rule" aria-hidden="true" />
                <div class="cover-foot">
                  <span class="cover-author">{{ b.author }}</span>
                  <span class="cover-seal">知栈</span>
                </div>
              </div>
            </router-link>
            <button
              class="shelf-star"
              :aria-label="`将《${b.title}》移出收藏书架`"
              title="移出收藏书架"
              @click="toggle(b)"
            ><AppIcon name="star-fill" :size="13" /></button>
          </div>
        </div>
        <div class="shelf-plank" aria-hidden="true" />
      </div>

      <div v-else class="shelf-stage shelf-empty">
        <div class="ghost-books" aria-hidden="true">
          <span class="ghost-book" style="--tilt: -1.2" />
          <span class="ghost-book" style="--tilt: 0.6" />
          <span class="ghost-book" style="--tilt: 1.3" />
          <span class="ghost-book" style="--tilt: -0.4" />
        </div>
        <div class="shelf-plank" aria-hidden="true" />
        <div class="shelf-empty-copy">
          <span>书架还空着</span>
          <span class="tiny dim">在书目卡右上角点亮 ★，常读的书就会摆到这里</span>
        </div>
      </div>
    </section>

    <div class="list-head">
      <div>
        <div class="eyebrow">ALL BOOKS</div>
        <h2 class="list-title">{{ listTitle }}</h2>
      </div>
      <span class="list-note tiny dim">
        {{ favorites.length ? '收藏的书籍优先置顶' : '点亮书卡星标即可收藏' }} · 共 {{ visible.length }} 本
      </span>
    </div>

    <div class="grid g-2">
      <div
        v-for="b in visible" :key="b.id"
        class="book-shell card card-hover"
        :class="{ 'is-fav': favoriteSet.has(b.id) }"
      >
        <router-link :to="`/library/${b.id}`" class="book-card">
          <div class="spine" :style="{ background: `var(--sub-${b.subject})` }" />
          <div class="book-body">
            <div class="row">
              <span class="chip sub-chip" :style="{ '--sub': `var(--sub-${b.subject})` }">
                <span class="dot" />{{ subjectMap[b.subject]?.short }}
              </span>
            </div>
            <h2 class="book-title">{{ b.title }}</h2>
            <div class="tiny dim">{{ b.author }} · {{ b.edition }} · {{ b.publisher }}</div>
            <div class="book-meta">
              <span><b>{{ b.chapters.length }}</b> 章</span>
              <span><b>{{ countOf(b).points }}</b> 知识点</span>
              <span><b>{{ countOf(b).questions }}</b> 题</span>
            </div>
          </div>
        </router-link>
        <button
          class="book-star"
          :class="{ on: favoriteSet.has(b.id) }"
          :aria-label="favoriteSet.has(b.id) ? `将《${b.title}》移出收藏书架` : `将《${b.title}》加入收藏书架`"
          :aria-pressed="favoriteSet.has(b.id)"
          :title="favoriteSet.has(b.id) ? '移出收藏书架' : '加入收藏书架'"
          @click="toggle(b)"
        ><AppIcon :name="favoriteSet.has(b.id) ? 'star-fill' : 'star'" :size="15" /></button>
      </div>
    </div>

  </div>
</template>

<style scoped>
/* ---------- 收藏书架 ---------- */
.shelf {
  padding: 22px 22px 10px;
  margin-bottom: 26px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--amber) 4%, var(--bg-1)) 0%, var(--bg-1) 52%);
}
.shelf-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; flex-wrap: wrap; }
.shelf-intro { min-width: 0; }
.shelf-title { font-size: 21px; line-height: 1.3; }
.shelf-note { margin: 5px 0 0; max-width: 460px; font-size: 12.5px; line-height: 1.7; color: var(--text-3); }
.shelf-side { display: flex; flex-direction: column; align-items: flex-end; gap: 9px; padding-top: 4px; }
.shelf-badge {
  display: inline-flex; align-items: center; gap: 6px;
  height: 26px; padding: 0 11px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--amber) 38%, var(--line));
  background: color-mix(in srgb, var(--amber) 8%, transparent);
  color: var(--amber);
  font-family: var(--font-mono); font-size: 11px; font-variant-numeric: tabular-nums;
}
.shelf-badge.hollow { border-color: var(--line); background: transparent; color: var(--text-3); }
.shelf-plate {
  font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.2em;
  color: var(--text-3); border-bottom: 1px solid var(--line); padding-bottom: 2px;
}

.shelf-stage {
  position: relative;
  margin-top: 4px;
  background: radial-gradient(62% 96% at 50% 0%, color-mix(in srgb, var(--amber) 5%, transparent), transparent 68%);
}
.shelf-books {
  display: flex; align-items: flex-end; gap: 22px;
  padding: 18px 24px 0;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}
.shelf-books.centered { justify-content: safe center; }
.shelf-books::-webkit-scrollbar { height: 0; }
.shelf-slot {
  position: relative;
  flex: 0 0 auto;
  width: 116px;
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

.cover {
  position: relative;
  display: flex; flex-direction: column;
  aspect-ratio: 1 / 1.414;
  padding: 11px 11px 10px 15px;
  border-radius: 3px 8px 8px 3px;
  border: 1px solid var(--line-strong);
  background: linear-gradient(165deg, color-mix(in srgb, var(--bg-1) 92%, #fff 8%) 0%, var(--bg-2) 74%, color-mix(in srgb, var(--bg-2) 88%, #000 12%) 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, #fff 8%, transparent),
    0 14px 20px -8px rgba(0, 0, 0, 0.34),
    0 3px 6px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}
.cover::before {
  content: '';
  position: absolute; left: 5px; top: 0; bottom: 0; width: 7px;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.14), transparent);
  pointer-events: none;
}
.cover::after {
  content: '';
  position: absolute; inset: 0;
  background-image: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.035) 0 1px, transparent 1px 4px);
  opacity: 0.5;
  pointer-events: none;
}
.cover-spine {
  position: absolute; left: 0; top: 0; bottom: 0; width: 5px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--sub) 62%, transparent), color-mix(in srgb, var(--sub) 28%, transparent));
  z-index: 1;
}
.cover-top { position: relative; display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
.cover-sub {
  font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--sub);
}
.cover-title {
  position: relative;
  margin-top: 12px;
  font-family: var(--font-display);
  font-size: 16px;
  line-height: 1.45;
  color: var(--text);
  letter-spacing: 0.01em;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.cover-rule {
  width: 24px; height: 1px; margin-top: 12px;
  background: color-mix(in srgb, var(--sub) 52%, transparent);
}
.cover-foot { position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: 6px; margin-top: auto; padding-top: 8px; }
.cover-author {
  font-size: 9px; line-height: 1.45; color: var(--text-3);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.cover-seal {
  flex: 0 0 auto; width: 20px; height: 20px;
  display: grid; place-items: center;
  border: 1px solid color-mix(in srgb, var(--rose) 55%, transparent);
  border-radius: 3px;
  color: var(--rose);
  font-family: var(--font-display); font-size: 7.5px; line-height: 1;
  transform: rotate(-4deg); opacity: 0.85;
}

.shelf-star {
  position: absolute; top: 7px; right: 5px; z-index: 2;
  width: 26px; height: 26px;
  display: grid; place-items: center;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--amber) 34%, var(--line));
  background: color-mix(in srgb, var(--bg-1) 74%, transparent);
  color: var(--amber);
  cursor: pointer;
  transition: 0.16s var(--ease);
}
body:not(.ink-pen-lock) .shelf-star:hover {
  background: color-mix(in srgb, var(--amber) 16%, var(--bg-1));
  border-color: color-mix(in srgb, var(--amber) 62%, transparent);
}

.shelf-plank { position: relative; height: 14px; margin: 0 -22px; }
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
.shelf-empty .shelf-plank { margin-top: 0; }

.ghost-books { display: flex; align-items: flex-end; justify-content: center; gap: 16px; height: 82px; }
.ghost-book {
  width: 54px; aspect-ratio: 1 / 1.414;
  border: 1px dashed color-mix(in srgb, var(--text-3) 62%, transparent);
  border-radius: 3px 7px 7px 3px;
  background: repeating-linear-gradient(135deg,
    color-mix(in srgb, var(--text-3) 5%, transparent) 0 6px,
    transparent 6px 12px);
  transform-origin: 50% 100%;
  transform: rotate(calc(var(--tilt) * 1deg));
}
.shelf-empty-copy { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 14px 0 18px; text-align: center; }
.shelf-empty-copy > span:first-child { font-family: var(--font-display); font-size: 16px; letter-spacing: 0.04em; }

/* ---------- 书目列表 ---------- */
.list-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; margin: 4px 0 14px; flex-wrap: wrap; }
.list-title { font-size: 20px; line-height: 1.3; }
.list-note { padding-bottom: 2px; }

.book-shell { position: relative; min-height: 168px; display: flex; }
.book-shell.is-fav { border-color: color-mix(in srgb, var(--amber) 26%, var(--line)); }
.book-card { display: flex; flex: 1; overflow: hidden; padding: 0; min-width: 0; }
.spine { width: 6px; flex: 0 0 6px; opacity: 0.85; }
.book-body { padding: 18px 20px; display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 0; }
.book-title { font-size: 19px; margin: 6px 0 2px; padding-right: 30px; }
.book-meta { display: flex; gap: 18px; margin-top: auto; padding-top: 12px; border-top: 1px dashed var(--line); font-size: 12px; color: var(--text-3); }
.book-meta b { color: var(--text); font-weight: 600; margin-right: 3px; font-variant-numeric: tabular-nums; }

.book-star {
  position: absolute; top: 11px; right: 11px;
  width: 30px; height: 30px;
  display: grid; place-items: center;
  border-radius: 9px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-1) 72%, transparent);
  color: var(--text-3);
  cursor: pointer;
  transition: 0.16s var(--ease);
  backdrop-filter: blur(4px);
}
body:not(.ink-pen-lock) .book-star:hover { color: var(--amber); border-color: color-mix(in srgb, var(--amber) 48%, transparent); background: color-mix(in srgb, var(--amber) 10%, var(--bg-1)); }
.book-star.on { color: var(--amber); border-color: color-mix(in srgb, var(--amber) 42%, transparent); background: color-mix(in srgb, var(--amber) 11%, var(--bg-1)); }

@media (max-width: 900px) {
  .shelf { padding: 18px 16px 8px; }
  .shelf-books { gap: 18px; padding: 18px 8px 0; }
  .shelf-slot { width: 96px; }
  .cover { padding: 10px 9px 9px 13px; }
  .cover-title { margin-top: 10px; font-size: 13.5px; }
  .cover-rule { margin-top: 9px; }
  .cover-author { font-size: 8.5px; }
  .shelf-plank { margin: 0 -16px; }
  .shelf-plank::before, .shelf-plank::after { left: 0; right: 0; }
}

@media (max-width: 640px) {
  .shelf { padding: 16px 14px 6px; }
  .shelf-side { flex-direction: row; align-items: center; gap: 10px; }
  .shelf-note { font-size: 12px; }
  .shelf-books { padding: 16px 2px 0; }
  .shelf-slot { width: 88px; }
  .cover-title { margin-top: 8px; font-size: 12px; line-height: 1.42; letter-spacing: 0; }
  .cover-rule { display: none; }
  .shelf-star { width: 24px; height: 24px; top: 6px; right: 3px; }
  .ghost-books { gap: 12px; height: 70px; }
  .ghost-book { width: 46px; }
  .shelf-empty-copy > span:first-child { font-size: 15px; }
  .book-shell { min-height: 0; }
  .book-body { padding: 14px; gap: 4px; }
  .book-title { font-size: 16px; margin: 4px 0 0; }
  .book-meta { gap: 10px; padding-top: 8px; font-size: 11px; }
  .book-star { top: 9px; right: 9px; width: 28px; height: 28px; }
  .pill-tabs { flex-wrap: wrap; gap: 6px; }
}
</style>
