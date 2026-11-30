<script setup>
import { computed, reactive, ref, watch } from 'vue'
import MarkdownIt from 'markdown-it'
import AppIcon from './AppIcon.vue'
import { clearItem, judge, judgeBlank, judgeBlanks, flattenBlanks, record, resetSection, sectionItems, stats } from '../core/bookquiz.js'
import { stripFootnoteBodies } from '../core/reading.js'
import { SELF_LEVELS, selfPctOfItem } from '../core/selfGrade.js'
import { bookMap } from '../data/index.js'

const props = defineProps({
  quiz: { type: Object, required: true },
  sectionId: { type: String, required: true },
  bookKey: { type: String, required: true },
})
const emit = defineEmits(['answered'])

const md = new MarkdownIt({ html: true, linkify: false })
// 答案/解析里同样有 img/xxx.png 插图，按书库资源前缀改写，规则与 BookReader 一致
const imgBase = computed(() => bookMap[props.bookKey]?.text?.base || '')
const defaultImage = md.renderer.rules.image || ((t, i, o, e, s) => s.renderToken(t, i, o))
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const src = tokens[idx].attrGet('src') || ''
  if (src.startsWith('img/') && imgBase.value) {
    tokens[idx].attrSet('src', `${import.meta.env.BASE_URL}${imgBase.value}/img/${src.slice(4)}`)
  }
  tokens[idx].attrSet('loading', 'lazy')
  return defaultImage(tokens, idx, options, env, self)
}
const items = reactive({ ...sectionItems(props.bookKey, props.sectionId) })

// 缓存命中或组件复用时不会重新 setup；切小节必须同步换成本节的作答记录。
watch(
  () => [props.bookKey, props.sectionId],
  ([bookKey, sectionId]) => {
    for (const key of Object.keys(items)) delete items[key]
    Object.assign(items, bookKey && sectionId ? sectionItems(bookKey, sectionId) : {})
    filter.value = 'all'
    confirmReset.value = false
  }
)
const filter = ref('all')
const confirmReset = ref(false)
const toast = ref('')

const questions = computed(() => props.quiz.questions || [])
const stat = computed(() => stats(questions.value, items))
const visible = computed(() => {
  if (filter.value === 'todo') return questions.value.filter(q => !items[q.id])
  if (filter.value === 'wrong') return questions.value.filter(q => items[q.id] && items[q.id].correct === false)
  return questions.value
})

/** 题干/解析来自书稿抽取，行间可能被插了空行；表格块内部不能有空行，表前需要一行空行，否则会被当成普通文字 */
function tidyTables(text) {
  const out = []
  let inRow = false
  for (const raw of String(text || '').split('\n')) {
    const t = raw.trim()
    if (!t) {
      if (!inRow) out.push('')
      continue
    }
    if (t.startsWith('|')) {
      if (!inRow && out.length && out[out.length - 1].trim()) out.push('')
      out.push(t)
      inRow = true
    } else {
      if (inRow) {
        out.push('')
        inRow = false
      }
      out.push(raw)
    }
  }
  return out.join('\n')
}

function render(text) {
  return md.render(tidyTables(stripFootnoteBodies(String(text || ''))))
}

function pickOf(q) {
  const it = items[q.id]
  if (!it) return []
  return Array.isArray(it.pick) ? it.pick : it.pick ? [it.pick] : []
}

function isRightKey(q, key) {
  return (q.answer || []).includes(key)
}

const isMulti = q => q.type === 'multiple' || (q.answer || []).length > 1

/** 已判定（单选/多选提交后）；多选题勾选中 correct 为 null，不算锁定 */
const isLocked = q => {
  if (q.type === 'blanks') return blanksDone(q)
  const it = items[q.id]
  return !!it && typeof it.correct === 'boolean'
}

/* ---------- 多空题（type: blanks）：每空一组选项，按空判分 ---------- */
const isBlanks = q => q.type === 'blanks'
const blanksOf = q => q.blanks || []
const blankAnswerText = q => blanksOf(q).map(b => `${b.label}${(b.answer || []).join('')}`).join(' ')

function blankRecord(q) {
  const it = items[q.id]
  return (it && it.blanks) || {}
}

function blankPickOf(q, label) {
  const st = blankRecord(q)[label]
  if (!st) return []
  return Array.isArray(st.pick) ? st.pick : st.pick ? [st.pick] : []
}

function blankDone(q, label) {
  const st = blankRecord(q)[label]
  return !!st && typeof st.correct === 'boolean'
}

function blanksDone(q) {
  const bs = blanksOf(q)
  return bs.length > 0 && bs.every(b => blankDone(q, b.label))
}

/** 合并单空状态并落盘；整题 correct 只在全部空都判定后才给布尔值 */
function commitBlanks(q, state) {
  const labels = blanksOf(q).map(b => b.label)
  const complete = labels.every(l => state[l] && typeof state[l].correct === 'boolean')
  const all = complete && labels.every(l => state[l].correct)
  const r = record(props.bookKey, props.sectionId, q.id,
    { blanks: state, pick: flattenBlanks(q, state), correct: complete ? all : null })
  items[q.id] = r.item
  if (!r.ok) toast.value = '记录未能写入本地存储，本次作答仅保留在当前页面'
  emit('answered')
}

function chooseBlank(q, blank, key) {
  if (blankDone(q, blank.label) || !(blank.answer || []).length) return
  let pick = blankPickOf(q, blank.label)
  if (blank.mode === 'multi') {
    pick = pick.includes(key) ? pick.filter(k => k !== key) : [...pick, key]
    commitBlanks(q, { ...blankRecord(q), [blank.label]: { pick, correct: null } })
    return
  }
  pick = [key]
  commitBlanks(q, { ...blankRecord(q), [blank.label]: { pick, correct: judgeBlank(blank, pick) } })
}

function submitBlank(q, blank) {
  const pick = blankPickOf(q, blank.label)
  if (!pick.length || blankDone(q, blank.label)) return
  commitBlanks(q, { ...blankRecord(q), [blank.label]: { pick, correct: judgeBlank(blank, pick) } })
}

const blankOptClass = (q, blank, key) => {
  const st = blankRecord(q)[blank.label]
  if (!st) return ''
  const picked = blankPickOf(q, blank.label).includes(key)
  if (typeof st.correct !== 'boolean') return picked ? 'is-pick' : ''
  const right = (blank.answer || []).includes(key)
  if (right && st.correct === false) return 'is-right'
  if (picked && st.correct) return 'is-right'
  if (picked && st.correct === false) return 'is-wrong'
  return ''
}

function choose(q, key) {
  if (isLocked(q) || !(q.answer || []).length) return
  let pick = pickOf(q)
  if (isMulti(q)) {
    pick = pick.includes(key) ? pick.filter(k => k !== key) : [...pick, key]
    const r = record(props.bookKey, props.sectionId, q.id, { pick, correct: null })
    items[q.id] = r.item
    return
  }
  pick = [key]
  const correct = judge(q, pick)
  const r = record(props.bookKey, props.sectionId, q.id, { pick, correct })
  items[q.id] = r.item
  if (!r.ok) toast.value = '记录未能写入本地存储，本次作答仅保留在当前页面'
  emit('answered')
}

function submitMulti(q) {
  const pick = pickOf(q)
  if (!pick.length) return
  const correct = judge(q, pick)
  const r = record(props.bookKey, props.sectionId, q.id, { pick, correct })
  items[q.id] = r.item
  if (!r.ok) toast.value = '记录未能写入本地存储，本次作答仅保留在当前页面'
  emit('answered')
}

function toggleMulti(q, key) { choose(q, key) }

function selfPct(q) {
  return selfPctOfItem(items[q.id])
}

function selfCheck(q, pct) {
  const n = Number(pct)
  const r = record(props.bookKey, props.sectionId, q.id, {
    pick: `self-${n}`,
    selfRatio: n / 100,
    correct: null
  })
  items[q.id] = r.item
  if (!r.ok) toast.value = '记录未能写入本地存储，本次作答仅保留在当前页面'
  emit('answered')
}

function redo(q) {
  clearItem(props.bookKey, props.sectionId, q.id)
  delete items[q.id]
}

function doReset() {
  resetSection(props.bookKey, props.sectionId)
  Object.keys(items).forEach(k => delete items[k])
  confirmReset.value = false
  emit('answered')
}

const optClass = (q, key) => {
  const it = items[q.id]
  if (!it || (it.pick == null || (Array.isArray(it.pick) && !it.pick.length))) return ''
  const picked = pickOf(q).includes(key)
  if (q.type === 'subjective') return ''
  const graded = typeof it.correct === 'boolean'
  if (!graded) return picked ? 'is-pick' : ''
  if (isRightKey(q, key) && it.correct === false) return 'is-right'
  if (picked && it.correct) return 'is-right'
  if (picked && it.correct === false) return 'is-wrong'
  return ''
}
</script>

<template>
  <section class="bookquiz">
    <header class="bq-head">
      <div class="bq-title">
        <AppIcon name="check" :size="16" />
        <span>本节习题</span>
        <span class="mono dim">{{ stat.answered }}/{{ stat.total }} 已答 · 正确 {{ stat.correct }} · {{ stat.rate }}%</span>
      </div>
      <div class="bq-actions">
        <div class="bq-tabs">
          <button :class="{ on: filter === 'all' }" @click="filter = 'all'">全部</button>
          <button :class="{ on: filter === 'todo' }" @click="filter = 'todo'">未答 {{ stat.total - stat.answered }}</button>
          <button :class="{ on: filter === 'wrong' }" @click="filter = 'wrong'">错题 {{ stat.wrong }}</button>
        </div>
        <button class="btn btn-ghost btn-sm" @click="confirmReset = true">重置本节</button>
      </div>
    </header>

    <div v-if="confirmReset" class="bq-confirm">
      清空本节全部作答记录？<button class="btn btn-sm" @click="doReset">确认清空</button>
      <button class="btn btn-ghost btn-sm" @click="confirmReset = false">取消</button>
    </div>
    <div v-if="toast" class="bq-toast">{{ toast }}</div>

    <article v-for="q in visible" :key="q.id" class="bq-q" :class="{ done: !!items[q.id] && items[q.id].pick != null }">
      <div class="bq-stem">
        <span class="bq-no mono">{{ q.no }}</span>
        <span class="bq-text" v-html="render(q.stem)" />
      </div>

      <div v-if="q.type !== 'subjective' && !isBlanks(q)" class="bq-opts" :class="{ single: q.options.length <= 3 }">
        <button
          v-for="o in q.options" :key="o.key"
          class="bq-opt" :class="optClass(q, o.key)"
          :disabled="isLocked(q) || !q.answer?.length"
          @click="choose(q, o.key)"
        >
          <span class="bq-key mono">{{ o.key }}</span>
          <span class="bq-opt-text">{{ o.text }}</span>
        </button>
        <p v-if="!q.answer?.length" class="bq-note">
          {{ q.options.length ? '本题暂无参考答案，暂不参与统计。' : '题干或选项暂未完整识别，暂不参与统计。' }}
        </p>
      </div>
      <div
        v-if="q.type !== 'subjective' && !isBlanks(q) && isMulti(q) && !isLocked(q)"
        class="bq-submit"
      >
        <button class="btn btn-sm" :disabled="!pickOf(q).length" @click="submitMulti(q)">
          提交答案（{{ pickOf(q).length }}/{{ q.answer.length }}）
        </button>
      </div>

      <div v-if="isBlanks(q)" class="bq-blanks">
        <div
          v-for="b in blanksOf(q)" :key="b.label"
          class="bq-blank" :class="{ done: blankDone(q, b.label) }"
        >
          <div class="bq-blank-head">
            <span class="bq-blank-label mono">{{ b.label }}</span>
            <span class="bq-blank-mode dim">{{ b.mode === 'multi' ? '多选' : '单选' }}</span>
            <span v-if="blankDone(q, b.label)" class="bq-blank-flag" :class="blankRecord(q)[b.label].correct ? 'ok' : 'no'">
              {{ blankRecord(q)[b.label].correct ? '✓' : '✗' }}
            </span>
          </div>
          <div class="bq-opts" :class="{ single: b.options.length <= 3 }">
            <button
              v-for="o in b.options" :key="o.key"
              class="bq-opt" :class="blankOptClass(q, b, o.key)"
              :disabled="blankDone(q, b.label) || !b.answer?.length || !q.answer?.length"
              @click="chooseBlank(q, b, o.key)"
            >
              <span class="bq-key mono">{{ o.key }}</span>
              <span class="bq-opt-text">{{ o.text }}</span>
            </button>
          </div>
          <div v-if="b.mode === 'multi' && !blankDone(q, b.label) && b.answer?.length" class="bq-submit">
            <button class="btn btn-sm" :disabled="!blankPickOf(q, b.label).length" @click="submitBlank(q, b)">
              提交本空（{{ blankPickOf(q, b.label).length }}/{{ b.answer.length }}）
            </button>
          </div>
        </div>
        <p v-if="!q.answer?.length" class="bq-note">本题暂无参考答案，暂不参与统计。</p>
      </div>

      <div v-if="q.type === 'subjective'" class="bq-subjective">
        <div class="bq-self">
          <span class="dim">自评：</span>
          <button
            v-for="l in SELF_LEVELS" :key="l.pct"
            class="btn btn-ghost btn-sm" :class="{ on: selfPct(q) === l.pct }"
            :title="l.label" @click="selfCheck(q, l.pct)"
          >{{ l.pct }}%</button>
          <span class="bq-self-hint">最高档 100% 计满分；主观题不计入正确率与成就</span>
        </div>
        <details class="bq-sol" :open="!!items[q.id]?.pick">
          <summary>查看参考答案</summary>
          <div class="bq-expl" v-html="render(q.explanation)" />
        </details>
      </div>

      <div v-if="q.type !== 'subjective' && isLocked(q)" class="bq-result">
        <span class="bq-flag" :class="items[q.id].correct ? 'ok' : 'no'">
          {{ items[q.id].correct ? '✓ 正确' : '✗ 错误' }}{{ q.answer?.length ? ' · 正确答案 ' + (isBlanks(q) ? blankAnswerText(q) : q.answer.join('')) : '' }}
        </span>
        <details class="bq-sol" :open="!items[q.id].correct">
          <summary>解析</summary>
          <div class="bq-expl" v-html="render(q.explanation)" />
        </details>
        <button class="btn btn-ghost btn-sm" @click="redo(q)">重做本题</button>
      </div>
    </article>

    <p v-if="!visible.length" class="dim" style="padding: 8px 0">没有符合条件的题目。</p>
  </section>
</template>

<style scoped>
.bookquiz { margin: 6px 0 18px; }
.bq-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 10px 14px; border: 1px solid var(--doc-rule); border-radius: 10px; background: var(--bg-2); }
.bq-title { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.92em; }
.bq-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.bq-tabs { display: inline-flex; border: 1px solid var(--doc-rule); border-radius: 8px; overflow: hidden; }
.bq-tabs button { border: 0; background: transparent; padding: 5px 10px; font-size: 0.78em; color: var(--text-dim); cursor: pointer; }
.bq-tabs button.on { background: var(--mint); color: #fff; }
.bq-q { margin-top: 14px; padding: 14px 16px; border: 1px solid var(--doc-rule); border-radius: 12px; background: var(--bg-2); }
.bq-q.done { border-color: color-mix(in srgb, var(--mint) 45%, var(--doc-rule)); }
.bq-stem { display: flex; gap: 8px; font-size: 0.95em; line-height: 1.9; }
.bq-no { color: var(--doc-ink-faint); font-size: 0.85em; padding-top: 2px; }
.bq-text :deep(p) { margin: 0; }
.bq-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
.bq-opts.single { grid-template-columns: 1fr; }
.bq-opt { display: flex; gap: 8px; align-items: flex-start; text-align: left; padding: 9px 12px; border: 1px solid var(--doc-rule); border-radius: 9px; background: var(--bg); color: var(--text); font-size: 0.9em; line-height: 1.7; cursor: pointer; transition: border-color .15s, background .15s; }
.bq-opt:hover:not(:disabled) { border-color: var(--mint); }
.bq-opt:disabled { cursor: default; opacity: 1; }
.bq-key { font-weight: 700; color: var(--doc-ink-faint); }
.bq-opt.is-pick { border-color: var(--mint); background: color-mix(in srgb, var(--mint) 12%, var(--bg)); }
.bq-opt.is-right { border-color: #3fa66b; background: color-mix(in srgb, #3fa66b 14%, var(--bg)); }
.bq-opt.is-wrong { border-color: #d4687a; background: color-mix(in srgb, #d4687a 14%, var(--bg)); }
.bq-note { grid-column: 1 / -1; margin: 4px 0 0; font-size: 0.78em; color: var(--doc-ink-faint); }
/* 多空题：每空一组选项，空与空之间用虚线卡片分隔 */
.bq-blanks { margin-top: 10px; display: flex; flex-direction: column; gap: 10px; }
.bq-blank { padding: 10px 12px; border: 1px dashed var(--doc-rule); border-radius: 10px; }
.bq-blank.done { border-style: solid; border-color: color-mix(in srgb, var(--mint) 35%, var(--doc-rule)); }
.bq-blank-head { display: flex; align-items: center; gap: 8px; font-size: 0.84em; }
.bq-blank-label { font-weight: 700; color: var(--doc-ink-soft); }
.bq-blank-flag { font-weight: 700; }
.bq-blank-flag.ok { color: #3fa66b; }
.bq-blank-flag.no { color: #d4687a; }
.bq-submit { margin-top: 10px; }
.bq-result { margin-top: 10px; display: flex; align-items: flex-start; gap: 12px; flex-wrap: wrap; }
.bq-flag { font-size: 0.85em; font-weight: 700; }
.bq-flag.ok { color: #3fa66b; }
.bq-flag.no { color: #d4687a; }
.bq-sol { flex: 1 1 260px; }
.bq-sol summary { cursor: pointer; font-size: 0.82em; color: var(--doc-ink-faint); }
.bq-expl { margin-top: 8px; padding: 10px 12px; border-radius: 9px; background: var(--bg); font-size: 0.88em; line-height: 1.85; color: var(--doc-ink-soft); }
.bq-expl :deep(p) { margin: 0 0 0.5em; }
/* 解析里的 ```c 围栏代码块：沿用正文同样的等宽衬底，避免裸 pre 挤成一段散文 */
.bq-expl :deep(pre),
.bq-text :deep(pre) {
  margin: 0.7em 0;
  padding: 0.85em 1em;
  border: 1px solid var(--doc-code-line);
  border-radius: 10px;
  background: var(--doc-code-bg);
  color: var(--doc-code-ink);
  font-family: var(--font-code);
  font-size: 0.92em;
  line-height: 1.72;
  tab-size: 4;
  overflow-x: auto;
}
.bq-expl :deep(pre code),
.bq-text :deep(pre code) {
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: inherit;
  font-size: inherit;
  line-height: inherit;
  white-space: pre;
}
.bq-self { display: flex; align-items: center; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
.bq-self .on { border-color: var(--mint); color: var(--mint); }
.bq-self-hint { flex-basis: 100%; font-size: 0.75em; color: var(--doc-ink-faint); }
.bq-confirm { margin-top: 10px; padding: 10px 12px; border: 1px dashed var(--doc-rule); border-radius: 9px; font-size: 0.85em; display: flex; gap: 10px; align-items: center; }
.bq-toast { margin-top: 8px; font-size: 0.8em; color: var(--amber); }
@media (max-width: 720px) {
  .bq-opts { grid-template-columns: 1fr; }
  .bq-opt { min-height: 44px; }
}
@media print {
  .bq-head, .bq-confirm, .bq-toast { display: none; }
  .bq-sol { display: block; }
}
</style>
