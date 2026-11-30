<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { bookMap, subjectMap, chapterKnowledge, chapterQuestions } from '../data/index.js'
import AppIcon from '../components/AppIcon.vue'
import EmptyState from '../components/EmptyState.vue'

const route = useRoute()
const router = useRouter()
const book = computed(() => bookMap[route.params.bookId])
const expanded = ref(new Set())
const selected = ref(null)

const ERRATUM = {
  'book-cn-wd2025': 'docs/22-原书勘误.md',
}
const erratumUrl = computed(() => {
  const path = ERRATUM[route.params.bookId]
  if (!path) return ''
  return `https://github.com/by-be-young/zhistack/blob/main/${encodeURI(path)}`
})

function pointsOf(ch) {
  return chapterKnowledge[ch.id] || []
}

function questionsOf(ch) {
  return chapterQuestions[ch.id] || []
}

function toggle(chId) {
  const s = new Set(expanded.value)
  if (s.has(chId)) s.delete(chId)
  else s.add(chId)
  expanded.value = s
}

function pick(ch) {
  selected.value = ch.id
}

function initBook() {
  const first = book.value?.chapters[0]?.id
  if (first) {
    expanded.value = new Set([first])
    selected.value = first
  } else {
    expanded.value = new Set()
    selected.value = null
  }
}

onMounted(initBook)
watch(() => route.params.bookId, initBook)
</script>

<template>
  <div class="page" v-if="book && book.text">
    <div class="row" style="margin-bottom: 18px">
      <button class="btn btn-text btn-sm" @click="router.push('/library')"><AppIcon name="arrow-left" :size="14" /> 书库</button>
    </div>

    <div class="page-head">
      <div>
        <div class="eyebrow">{{ subjectMap[book.subject]?.name }} · {{ book.edition }}</div>
        <h1 class="page-title">{{ book.title }}</h1>
        <div class="head-stats"><span>{{ book.author }}</span><span>{{ book.publisher }}</span></div>
      </div>
      <div style="flex: 1" />
      <a
        v-if="erratumUrl"
        class="btn btn-text btn-sm"
        :href="erratumUrl"
        target="_blank"
        rel="noopener"
        title="原书印刷错误与编号异常登记"
      >原书勘误</a>
      <button class="btn btn-primary" @click="router.push(`/library/${book.id}/read`)">
        <AppIcon name="book" :size="15" /> 在线阅读
      </button>
    </div>

    <div class="grid split-book" style="margin-top: 16px">
      <aside class="card card-pad">
        <div class="card-label" style="margin-bottom: 6px">CHAPTERS</div>
        <div class="tree">
          <div v-for="ch in book.chapters" :key="ch.id" class="chapter">
            <button class="ch-row" :class="{ active: selected === ch.id }" @click="toggle(ch.id); pick(ch)">
              <AppIcon :name="expanded.has(ch.id) ? 'chevron-down' : 'chevron-right'" :size="14" />
              <span class="ch-title">{{ ch.title }}</span>
            </button>
            <div v-if="expanded.has(ch.id) && ch.children" class="children">
              <button
                v-for="sub in ch.children" :key="sub.id"
                class="sub-row" :class="{ active: selected === sub.id }"
                @click="router.push(`/library/${book.id}/read/${sub.id}`)"
              >
                <span>{{ sub.title }}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      <section class="card card-pad" v-if="selected">
        <div class="spread">
          <div>
            <div class="card-label">SECTION</div>
            <h2 style="font-size: 20px; margin-top: 4px">
              {{ (book.chapters.flatMap(c => [c, ...(c.children || [])]).find(c => c.id === selected)?.title) }}
            </h2>
          </div>
          <button class="btn btn-primary btn-sm" @click="router.push(`/library/${book.id}/read/${selected}`)">
            <AppIcon name="book" :size="14" /> 阅读本节
          </button>
        </div>

        <div class="row tiny dim" style="margin: 10px 0 18px">
          <span>{{ pointsOf(book.chapters.find(c => c.id === selected) || { id: selected }).length }} 个知识点</span>
          <span>·</span>
          <span>{{ questionsOf(book.chapters.find(c => c.id === selected) || { id: selected }).length }} 道题</span>
        </div>

        <div v-if="pointsOf(book.chapters.find(c => c.id === selected) || { id: selected }).length" class="k-list">
          <div
            v-for="k in pointsOf(book.chapters.find(c => c.id === selected) || { id: selected })" :key="k.id"
            class="k-row"
          >
            <div class="k-main">
              <router-link :to="`/knowledge/${k.id}`" class="k-title">{{ k.title }}</router-link>
              <div class="tiny dim" style="margin-top: 2px">{{ k.summary }}</div>
            </div>
            <div class="row" style="gap: 6px">
              <span class="chip">{{ k.difficulty === 1 ? '基础' : k.difficulty === 2 ? '进阶' : '综合' }}</span>
            </div>
          </div>
        </div>
        <EmptyState v-else icon="book" title="本章暂无知识点索引" text="可以回到知识点页按考点编号检索。" />
      </section>
    </div>
  </div>
  <div v-else class="page"><EmptyState title="书目不存在或未上线" text="返回书库重新选择。" /></div>
</template>

<style scoped>
.tree { display: flex; flex-direction: column; gap: 2px; }
.chapter { }
.ch-row {
  width: 100%; display: flex; align-items: center; gap: 8px;
  padding: 9px 8px; border-radius: 8px; border: 1px solid transparent;
  background: transparent; color: var(--text); cursor: pointer; text-align: left;
}
body:not(.ink-pen-lock) .ch-row:hover { background: var(--bg-2); }
.ch-row.active { border-color: var(--line); background: var(--bg-2); }
.ch-title { flex: 1; font-size: 14px; }
.children { margin-left: 18px; border-left: 1px dashed var(--line); padding-left: 8px; }
.sub-row {
  width: 100%; display: flex; justify-content: space-between; gap: 8px;
  padding: 7px 8px; border-radius: 6px; background: transparent; border: 0;
  color: var(--text-2); font-size: 12.5px; cursor: pointer; text-align: left;
}
body:not(.ink-pen-lock) .sub-row:hover { background: var(--bg-2); color: var(--text); }
.sub-row.active { color: var(--mint); }
.k-list { display: flex; flex-direction: column; gap: 4px; }
.k-row { display: flex; align-items: center; gap: 12px; padding: 12px 4px; border-bottom: 1px dashed var(--line); }
.k-row:last-child { border-bottom: 0; }
.k-main { flex: 1; min-width: 0; }
.k-title { font-size: 14.5px; color: var(--text); }
body:not(.ink-pen-lock) .k-title:hover { color: var(--mint); }
@media (max-width: 900px) {
  .split-book { grid-template-columns: minmax(0, 1fr) !important; }
}
</style>
