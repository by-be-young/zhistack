<script setup>
import { computed, ref } from 'vue'
import { books, subjectMap, subjects, chapterKnowledge, chapterQuestions } from '../data/index.js'

const filter = ref('')
const mountedBooks = computed(() => books.filter(b => b.text))
const availableSubjects = computed(() => subjects.filter(s => mountedBooks.value.some(b => b.subject === s.id)))

const visible = computed(() => filter.value ? mountedBooks.value.filter(b => b.subject === filter.value) : mountedBooks.value)

function countOf(book) {
  let points = 0
  let questions = 0
  for (const ch of book.chapters) {
    points += chapterKnowledge[ch.id]?.length || 0
    questions += chapterQuestions[ch.id]?.length || 0
  }
  return { points, questions }
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <div class="eyebrow">LIBRARY</div>
        <h1 class="page-title">书库与章节索引</h1>
        <div class="head-stats"><span><b>{{ mountedBooks.length }}</b> 本</span><span><b>{{ mountedBooks.reduce((n, b) => n + b.chapters.length, 0) }}</b> 章</span></div>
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

    <div class="grid g-2">
      <router-link
        v-for="b in visible" :key="b.id"
        :to="`/library/${b.id}`"
        class="book-card card card-hover"
      >
        <div class="spine" :style="{ background: `var(--sub-${b.subject})` }" />
        <div class="book-body">
          <div class="row" style="justify-content: space-between">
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
    </div>

  </div>
</template>

<style scoped>
.book-card { display: flex; overflow: hidden; padding: 0; min-height: 168px; }
.spine { width: 6px; flex: 0 0 6px; opacity: 0.85; }
.book-body { padding: 18px 20px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
.book-title { font-size: 19px; margin: 6px 0 2px; }
.book-meta { display: flex; gap: 18px; margin-top: auto; padding-top: 12px; border-top: 1px dashed var(--line); font-size: 12px; color: var(--text-3); }
.book-meta b { color: var(--text); font-weight: 600; margin-right: 3px; font-variant-numeric: tabular-nums; }
.tip-icon { display: none; }
@media (max-width: 640px) {
  .book-card { min-height: 0; }
  .book-body { padding: 14px; gap: 4px; }
  .book-title { font-size: 16px; margin: 4px 0 0; }
  .book-meta { gap: 10px; padding-top: 8px; font-size: 11px; }
  .pill-tabs { flex-wrap: wrap; gap: 6px; }
}
</style>

