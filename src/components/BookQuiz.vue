<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import MarkdownIt from 'markdown-it'
import AppIcon from './AppIcon.vue'
import RichText from './RichText.vue'
import { mathPlugin } from '../core/mdMath.js'
import { clearItem, judge, judgeBlank, judgeBlanks, flattenBlanks, record, resetSection, sectionItems, stats } from '../core/bookquiz.js'
import { stripFootnoteBodies } from '../core/reading.js'
import { decorateTermsHtml, splitTerms } from '../core/terms.js'
import { tidyTables } from '../core/mdtext.js'
import { SELF_LEVELS, selfPctOfItem } from '../core/selfGrade.js'
import { bookMap } from '../data/index.js'

const props = defineProps({
  quiz: { type: Object, required: true },
  sectionId: { type: String, required: true },
  bookKey: { type: String, required: true },
})
const emit = defineEmits(['answered'])

const md = new MarkdownIt({ html: true, linkify: false, breaks: true })
md.use(mathPlugin) // 数学书库题（1000 题）的题干/解析里是 $…$ / $$…$$，按书目 text.math 决定是否编译
// 答案/解析里同样有 img/xxx.png 插图，按书库资源前缀改写，规则与 BookReader 一致
const imgBase = computed(() => bookMap[props.bookKey]?.text?.base || '')
const mathOn = computed(() => !!bookMap[props.bookKey]?.text?.math)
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
const PAGE_SIZE = 6
const open = ref(false)
const page = ref(1)
const quizEl = ref(null)
const filter = ref('all')
const confirmReset = ref(false)
const toast = ref('')

// 缓存命中或组件复用时不会重新 setup；切小节必须同步换成本节的作答记录。
watch(
  () => [props.bookKey, props.sectionId],
  ([bookKey, sectionId]) => {
    for (const key of Object.keys(items)) delete items[key]
    Object.assign(items, bookKey && sectionId ? sectionItems(bookKey, sectionId) : {})
    seedLegacyBlanks()
    filter.value = 'all'
    open.value = false
    page.value = 1
    confirmReset.value = false
  }
)

// 题库题 id（bq-…）全局唯一；阅读页作答记录仍按书内题号（s01…）存，保证旧进度不丢。
// 多空题在题库里按空拆成多题、共用同一个 bookQuizId，必须再补 -bN 后缀，否则几张卡会共用一条记录。
const questions = computed(() => {
  const list = props.quiz.questions || []
  const counts = new Map()
  for (const q of list) {
    const base = q.bookQuizId || q.id
    counts.set(base, (counts.get(base) || 0) + 1)
  }
  const seen = new Map()
  return list.map(q => {
    const base = q.bookQuizId || q.id
    if (counts.get(base) === 1) return base !== q.id ? { ...q, id: base } : q
    const n = (seen.get(base) || 0) + 1
    seen.set(base, n)
    return { ...q, id: `${base}-b${n}` }
  })
})

/** 多空题拆分前，旧记录是「一个 sXX + blanks 对象」；按空序把旧选择迁到拆分后的题卡上（只读展示，不写回）。 */
function seedLegacyBlanks() {
  const groups = new Map()
  for (const q of questions.value) {
    const base = q.bookQuizId || q.id
    if (!groups.has(base)) groups.set(base, [])
    groups.get(base).push(q)
  }
  for (const [base, list] of groups) {
    if (list.length < 2) continue
    const old = items[base]
    if (!old || !old.blanks) continue
    const labels = Object.keys(old.blanks)
    list.forEach((q, i) => {
      if (items[q.id]) return
      const pick = old.blanks[labels[i]]?.pick
      if (!pick) return
      const arr = Array.isArray(pick) ? pick : [pick]
      items[q.id] = {
        pick: arr,
        correct: judge({ answer: q.answer }, arr),
        firstAt: old.firstAt,
        lastAt: old.lastAt,
      }
    })
  }
}
seedLegacyBlanks()
const stat = computed(() => stats(questions.value, items))
const visible = computed(() => {
  if (filter.value === 'todo') return questions.value.filter(q => !items[q.id])
  if (filter.value === 'wrong') return questions.value.filter(q => items[q.id] && items[q.id].correct === false)
  return questions.value
})
const pageCount = computed(() => Math.max(1, Math.ceil(visible.value.length / PAGE_SIZE)))
const paged = computed(() => visible.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE))
const pageStart = computed(() => (visible.value.length ? (page.value - 1) * PAGE_SIZE + 1 : 0))
const pageEnd = computed(() => Math.min(visible.value.length, page.value * PAGE_SIZE))
const answeredPct = computed(() => (stat.value.total ? Math.round((stat.value.answered / stat.value.total) * 100) : 0))

watch(filter, () => { page.value = 1 })
watch(pageCount, (n) => { if (page.value > n) page.value = Math.max(1, n) })

function gotoPage(p) {
  const target = Math.min(pageCount.value, Math.max(1, p))
  if (target === page.value) return
  page.value = target
  nextTick(() => {
    const el = quizEl.value
    if (!el) return
    const topbar = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h'), 10) || 56
    const y = window.scrollY + el.getBoundingClientRect().top - topbar - 78
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' })
  })
}

/** 原书解析按行排（单换行由 breaks 保留成换行）；独占一行的 $$…$$ 前后补空行独立成段，
 *  否则块级公式前后的 <br> 会和 katex-display 叠加出多余空行 */
function isolateDisplayMath(src) {
  const out = []
  for (const line of src.split('\n')) {
    if (/^\s*\$\$[\s\S]+\$\$\s*$/.test(line)) {
      if (out.length && out[out.length - 1].trim() !== '') out.push('')
      out.push(line.trim(), '')
    } else out.push(line)
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n')
}

/** 题干/解析来自书稿抽取，行间可能被插了空行；表格块内部不能有空行，表前需要一行空行，否则会被当成普通文字 */
function render(text) {
  const src = isolateDisplayMath(tidyTables(stripFootnoteBodies(String(text || ''))))
  return decorateTermsHtml(md.render(src, { math: mathOn.value }))
}

/** 选项是纯文本（不走 Markdown），只拆「名词（English）」成术语片段；数学书库题的选项含 $…$，改由 RichText 渲染 */
const optParts = (text) => splitTerms(String(text || ''))

/** 选项按钮里的术语气泡：点术语只看英文，不顺手把选项选了 */
const hitTerm = (e) => !!(e.target?.closest?.('.term'))
function onOptClick(e, q, key) {
  if (hitTerm(e) || isLocked(q) || !(q.answer || []).length) return
  choose(q, key)
}
function onBlankClick(e, q, blank, key) {
  if (hitTerm(e) || blankDone(q, blank.label) || !(blank.answer || []).length || !(q.answer || []).length) return
  chooseBlank(q, blank, key)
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
  <section ref="quizEl" class="bookquiz">
    <header class="bq-head" :class="{ open }">
      <div class="bq-summary">
        <div class="bq-title">
          <span class="bq-badge"><AppIcon name="check" :size="14" /></span>
          <span>本节习题</span>
          <span class="bq-total mono">{{ stat.total }} 题</span>
        </div>
        <div class="bq-meta">
          <span>已答 <b class="mono">{{ stat.answered }}</b> / {{ stat.total }}</span>
          <span class="bq-dot">·</span>
          <span>正确 <b class="mono">{{ stat.correct }}</b></span>
          <span class="bq-dot">·</span>
          <span>正确率 <b class="mono">{{ stat.rate }}%</b></span>
        </div>
      </div>
      <div class="bq-progress" aria-hidden="true"><i :style="{ width: answeredPct + '%' }" /></div>
      <button type="button" class="btn btn-ghost btn-sm bq-toggle" :aria-expanded="open" @click="open = !open">
        {{ open ? '收起' : (stat.answered ? '继续做题' : '展开做题') }}
        <AppIcon name="chevron-down" :size="14" class="bq-chev" :class="{ flip: open }" />
      </button>
    </header>

    <div v-if="open" class="bq-body">
      <div class="bq-actions">
        <div class="bq-tabs">
          <button :class="{ on: filter === 'all' }" @click="filter = 'all'">全部</button>
          <button :class="{ on: filter === 'todo' }" @click="filter = 'todo'">未答 {{ stat.total - stat.answered }}</button>
          <button :class="{ on: filter === 'wrong' }" @click="filter = 'wrong'">错题 {{ stat.wrong }}</button>
        </div>
        <span class="spacer" />
        <button class="btn btn-text btn-sm bq-reset" @click="confirmReset = true">重置本节</button>
      </div>

      <div v-if="confirmReset" class="bq-confirm">
        清空本节全部作答记录？<button class="btn btn-sm" @click="doReset">确认清空</button>
        <button class="btn btn-ghost btn-sm" @click="confirmReset = false">取消</button>
      </div>
      <div v-if="toast" class="bq-toast">{{ toast }}</div>

      <article v-for="q in paged" :key="q.id" class="bq-q" :class="{ done: !!items[q.id] && items[q.id].pick != null }">
      <div class="bq-stem">
        <span class="bq-no mono">{{ q.no }}</span>
        <span class="bq-text" v-html="render(q.stem)" />
      </div>

      <div v-if="q.type !== 'subjective' && !isBlanks(q)" class="bq-opts" :class="{ single: q.options.length <= 3 }">
        <button
          v-for="o in q.options" :key="o.key"
          class="bq-opt" :class="optClass(q, o.key)"
          :aria-disabled="isLocked(q) || !q.answer?.length"
          @click="onOptClick($event, q, o.key)"
        >
          <span class="bq-key mono">{{ o.key }}</span>
          <span class="bq-opt-text"><RichText v-if="mathOn" :text="o.text" /><template v-else><template v-for="(p, pi) in optParts(o.text)" :key="pi"><span v-if="p.en" class="term" :data-en="p.en">{{ p.text }}</span><template v-else>{{ p.text }}</template></template></template></span>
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
              :aria-disabled="blankDone(q, b.label) || !b.answer?.length || !q.answer?.length"
              @click="onBlankClick($event, q, b, o.key)"
            >
              <span class="bq-key mono">{{ o.key }}</span>
              <span class="bq-opt-text"><RichText v-if="mathOn" :text="o.text" /><template v-else><template v-for="(p, pi) in optParts(o.text)" :key="pi"><span v-if="p.en" class="term" :data-en="p.en">{{ p.text }}</span><template v-else>{{ p.text }}</template></template></template></span>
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
        <details v-if="q.explain" class="bq-sol" :open="!!items[q.id]?.pick">
          <summary>查看参考答案</summary>
          <div class="bq-expl" v-html="render(q.explain)" />
        </details>
      </div>

      <div v-if="q.type !== 'subjective' && isLocked(q)" class="bq-result">
        <div class="bq-result-head">
          <span class="bq-flag" :class="items[q.id].correct ? 'ok' : 'no'">
            {{ items[q.id].correct ? '✓ 正确' : '✗ 错误' }}{{ q.answer?.length ? ' · 正确答案 ' + (isBlanks(q) ? blankAnswerText(q) : q.answer.join('')) : '' }}
          </span>
          <button class="btn btn-ghost btn-sm" @click="redo(q)">重做本题</button>
        </div>
        <details v-if="q.explain" class="bq-sol" :open="!items[q.id].correct">
          <summary>解析</summary>
          <div class="bq-expl" v-html="render(q.explain)" />
        </details>
      </div>
    </article>

      <p v-if="!visible.length" class="bq-empty">没有符合条件的题目。</p>

      <div v-if="pageCount > 1" class="bq-pager">
        <button type="button" class="btn btn-ghost btn-sm" :disabled="page <= 1" @click="gotoPage(page - 1)">
          <AppIcon name="chevron-left" :size="14" /> 上一页
        </button>
        <span class="bq-pageinfo">
          第 <b>{{ page }}</b> / {{ pageCount }} 页<span class="bq-range"> · {{ pageStart }}–{{ pageEnd }} / {{ visible.length }} 题</span>
        </span>
        <button type="button" class="btn btn-ghost btn-sm" :disabled="page >= pageCount" @click="gotoPage(page + 1)">
          下一页 <AppIcon name="chevron-right" :size="14" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bookquiz { margin: 0; scroll-margin-top: 126px; }
.bq-head {
  position: relative; display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
  padding: 14px 16px; border: 1px solid var(--doc-rule); border-radius: 14px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--mint) 9%, var(--bg-2)), var(--bg-2) 62%);
  overflow: hidden;
}
.bq-summary { flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.bq-title { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.95em; }
.bq-badge {
  width: 24px; height: 24px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
  background: color-mix(in srgb, var(--mint) 16%, transparent); color: var(--mint-ink);
}
.bq-total { padding: 1px 7px; border-radius: 999px; border: 1px solid var(--doc-rule); background: var(--bg); font-size: 11px; font-weight: 500; color: var(--text-3); }
.bq-meta { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 0.78em; color: var(--text-dim); }
.bq-meta b { color: var(--text); font-weight: 600; }
.bq-dot { color: var(--doc-ink-faint); }
.bq-progress { flex: 0 0 96px; height: 5px; border-radius: 999px; background: var(--bg); border: 1px solid var(--doc-rule); overflow: hidden; }
.bq-progress i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--mint), var(--lilac)); transition: width .25s var(--ease); }
.bq-toggle { flex: none; height: 34px; min-height: 34px; padding: 0 12px; gap: 4px; border: 1px solid var(--doc-rule); border-radius: 9px; background: var(--bg); font-size: 12.5px; }
.bq-toggle:hover { border-color: var(--mint); color: var(--mint-ink); }
.bq-chev { transition: transform .2s var(--ease); }
.bq-chev.flip { transform: rotate(180deg); }
.bq-body { animation: bqIn .2s var(--ease); }
.bq-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 12px; }
.bq-reset { font-size: 12px; color: var(--text-3); }
.bq-tabs { display: inline-flex; border: 1px solid var(--doc-rule); border-radius: 10px; overflow: hidden; background: var(--bg-2); }
.bq-tabs button { border: 0; background: transparent; padding: 5px 10px; font-size: 0.78em; color: var(--text-dim); cursor: pointer; }
.bq-tabs button.on { background: var(--mint); color: #fff; }
.bq-q { margin-top: 14px; padding: 14px 16px; border: 1px solid var(--doc-rule); border-radius: 14px; background: var(--bg-2); }
.bq-q.done { border-color: color-mix(in srgb, var(--mint) 45%, var(--doc-rule)); }
.bq-stem { display: flex; gap: 8px; font-size: 0.95em; line-height: 1.9; }
.bq-no { color: var(--doc-ink-faint); font-size: 0.85em; padding-top: 2px; }
.bq-text :deep(p) { margin: 0; }
.bq-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
.bq-opts.single { grid-template-columns: 1fr; }
.bq-opt { display: flex; gap: 8px; align-items: flex-start; text-align: left; padding: 9px 12px; border: 1px solid var(--doc-rule); border-radius: 10px; background: var(--bg); color: var(--text); font-size: 0.9em; line-height: 1.7; cursor: pointer; transition: border-color .15s, background .15s; }
.bq-opt:hover:not(:disabled) { border-color: var(--mint); }
.bq-opt:disabled, .bq-opt[aria-disabled='true'] { cursor: default; opacity: 1; }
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
.bq-result { margin-top: 12px; display: flex; flex-direction: column; align-items: stretch; gap: 8px; }
.bq-result-head { display: flex; align-items: center; justify-content: space-between; gap: 10px 12px; flex-wrap: wrap; }
.bq-flag { font-size: 0.85em; font-weight: 700; }
.bq-flag.ok { color: #3fa66b; }
.bq-flag.no { color: #d4687a; }
.bq-sol { width: 100%; }
.bq-sol summary { display: inline-block; cursor: pointer; font-size: 0.82em; color: var(--doc-ink-faint); }
.bq-expl { margin-top: 8px; padding: 12px 16px; border-radius: 10px; background: var(--bg); font-size: 0.9em; line-height: 1.9; color: var(--doc-ink-soft); overflow-x: auto; }
.bq-expl :deep(p) { margin: 0 0 0.55em; }
.bq-expl :deep(p:last-child) { margin-bottom: 0; }
.bq-expl :deep(.katex-display) { margin: 0.6em 0; overflow-x: auto; overflow-y: hidden; }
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
.bq-self .on { border-color: var(--mint); color: var(--mint-ink); }
.bq-self-hint { flex-basis: 100%; font-size: 0.75em; color: var(--doc-ink-faint); }
.bq-confirm { margin-top: 10px; padding: 10px 12px; border: 1px dashed var(--doc-rule); border-radius: 10px; font-size: 0.85em; display: flex; gap: 10px; align-items: center; }
.bq-toast { margin-top: 8px; font-size: 0.8em; color: var(--amber-ink); }
.bq-empty { padding: 16px 0 4px; font-size: 13px; color: var(--text-2); }
.bq-pager { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 16px; padding: 12px 2px 0; border-top: 1px dashed var(--doc-rule); }
.bq-pageinfo { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-dim); text-align: center; }
.bq-pageinfo b { color: var(--text); font-weight: 600; }
.bq-pager .btn { height: 34px; min-height: 34px; padding: 0 10px; gap: 3px; font-size: 12.5px; border: 1px solid var(--doc-rule); background: var(--bg-2); }
.bq-pager .btn:disabled { opacity: .4; cursor: not-allowed; }
@keyframes bqIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@media (max-width: 720px) {
  .bq-head { padding: 12px; gap: 8px 10px; }
  .bq-summary { gap: 8px 12px; }
  .bq-progress { flex: 1 1 100%; order: 3; }
  .bq-toggle { height: 32px; min-height: 32px; padding: 0 10px; }
  .bq-range { display: none; }
  .bq-opts { grid-template-columns: 1fr; }
  .bq-opt { min-height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .bq-body { animation: none; }
  .bq-progress i, .bq-chev { transition: none; }
}
@media print {
  .bq-head, .bq-confirm, .bq-toast, .bq-pager { display: none; }
  .bq-sol { display: block; }
}
</style>
