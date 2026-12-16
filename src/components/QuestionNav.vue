<script setup>
import { computed } from 'vue'
import { hasAnswer, answeredCountOf } from '../core/answers.js'

const props = defineProps({
  qids: { type: Array, default: () => [] },
  answers: { type: Object, default: () => ({}) },
  marked: { type: Object, default: () => ({}) },
  index: { type: Number, default: 0 },
  filter: { type: String, default: 'all' }
})
const emit = defineEmits(['go', 'update:filter'])

const items = computed(() => props.qids.map((qid, i) => ({
  i,
  qid,
  answered: hasAnswer(props.answers[qid]),
  marked: !!props.marked[qid]
})))

const counts = computed(() => ({
  all: items.value.length,
  unanswered: items.value.filter(it => !it.answered).length,
  marked: items.value.filter(it => it.marked).length
}))

const visible = computed(() => {
  if (props.filter === 'unanswered') return items.value.filter(it => !it.answered)
  if (props.filter === 'marked') return items.value.filter(it => it.marked)
  return items.value
})

function setFilter(f) {
  emit('update:filter', f)
}
</script>

<template>
  <div class="qnav">
    <div class="qnav-head mono tiny dim">
      <span>答题卡</span>
      <span>{{ answeredCountOf(answers) }} / {{ qids.length }}</span>
    </div>
    <div class="qnav-filters" role="group" aria-label="答题卡筛选">
      <button class="qnav-filter" :class="{ on: filter === 'all' }" :aria-pressed="filter === 'all'" @click="setFilter('all')">
        全部 <b>{{ counts.all }}</b>
      </button>
      <button class="qnav-filter" :class="{ on: filter === 'unanswered' }" :aria-pressed="filter === 'unanswered'" @click="setFilter('unanswered')">
        未答 <b>{{ counts.unanswered }}</b>
      </button>
      <button class="qnav-filter" :class="{ on: filter === 'marked' }" :aria-pressed="filter === 'marked'" @click="setFilter('marked')">
        标记 <b>{{ counts.marked }}</b>
      </button>
    </div>
    <div class="qnav-grid">
      <button
        v-for="it in visible" :key="it.qid"
        class="cell" :class="{ answered: it.answered, current: it.i === index, marked: it.marked }"
        :aria-label="`第 ${it.i + 1} 题${it.answered ? ' 已答' : ' 未答'}${it.marked ? '，已标记' : ''}`"
        @click="emit('go', it.i)"
      >
        {{ it.i + 1 }}
        <i v-if="it.marked" class="flag" />
      </button>
    </div>
    <div v-if="!visible.length" class="qnav-empty tiny dim">
      {{ filter === 'marked' ? '还没有标记题' : '没有未答题' }}
    </div>
  </div>
</template>

<style scoped>
.qnav-head { display: flex; justify-content: space-between; margin-bottom: 8px; font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-3); }
.qnav-filters { display: flex; gap: 4px; margin-bottom: 9px; }
.qnav-filter {
  flex: 1; border: 1px solid var(--line); background: transparent; color: var(--text-3);
  border-radius: 6px; padding: 5px 4px; font-size: 10.5px; cursor: pointer;
}
.qnav-filter b { font-family: var(--font-mono); font-weight: 600; color: var(--text-2); }
.qnav-filter.on { border-color: var(--line-strong); color: var(--text); background: var(--bg-2); }
.qnav-filter.on b { color: var(--mint-ink); }
.qnav-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.cell {
  height: 34px; border-radius: 6px; border: 1px solid var(--line);
  background: transparent; color: var(--text-2); font-family: var(--font-mono); font-size: 12px;
  position: relative; cursor: pointer; transition: 0.15s var(--ease);
}
body:not(.ink-pen-lock) .cell:hover { border-color: var(--line-strong); color: var(--text); }
.cell.answered { background: color-mix(in srgb, var(--mint) 16%, transparent); border-color: color-mix(in srgb, var(--mint) 35%, transparent); color: var(--mint-ink); }
.cell.current { box-shadow: 0 0 0 2px var(--bg-1), 0 0 0 3px var(--mint); border-color: var(--mint); }
.flag { position: absolute; top: 3px; right: 3px; width: 5px; height: 5px; border-radius: 2px; background: var(--amber); }
.qnav-empty { padding: 14px 0 6px; text-align: center; }
@media (max-width: 900px) {
  .cell { height: 42px; font-size: 13px; }
  .qnav-filter { padding: 9px 4px; font-size: 12px; }
}
</style>
