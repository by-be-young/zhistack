<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { practice, resumeDraft, pickAnswer, setTextAnswer, clearAnswer, toggleMark, goTo, next, prev, tick, submitSession, discardDraft, persistDraft, setSelfGrades } from '../stores/practice.js'
import { archive } from '../storage/archive.js'
import { questionById, subjectMap, paperById, loadPaperQuestions, loadBookQuestions } from '../data/index.js'
import { toast } from '../core/toast.js'
import { answeredCountOf } from '../core/answers.js'
import { SELF_LEVELS } from '../core/selfGrade.js'
import QuestionCard from '../components/QuestionCard.vue'
import QuestionNav from '../components/QuestionNav.vue'
import TimerRing from '../components/TimerRing.vue'
import ModalDialog from '../components/ModalDialog.vue'
import AppIcon from '../components/AppIcon.vue'
import EmptyState from '../components/EmptyState.vue'
import RichText from '../components/RichText.vue'
import MaterialPane from '../components/MaterialPane.vue'
import InkPad from '../components/InkPad.vue'
import SkeletonBlock from '../components/SkeletonBlock.vue'
import { loadPaperHtml } from '../data/mathHtml.js'
import renderMathInElement from 'katex/contrib/auto-render'

const route = useRoute()
const router = useRouter()

const error = ref('')
const showSubmit = ref(false)
const showGrade = ref(false)
const showCard = ref(false)
const cardFilter = ref('all')
const showQuit = ref(false)
const showHelp = ref(false)
const lastSaved = ref('')
const autoSubmitting = ref(false)
const selfGrades = ref({})
const materialOpen = ref(true)
const paperHtml = ref({})
const gradeRoot = ref(null)
const dataReady = ref(false)

const s = computed(() => practice.session)
const titleShort = computed(() => {
  const cur = s.value
  if (!cur) return ''
  const raw = (cur.paperId && paperById[cur.paperId]?.short) || cur.title || '练习'
  return raw.replace(' 原卷', '')
    .replace(/数学（[一二三]）|数学[一二三]/g, '数学')
    .replace(/英语（[一二]）|英语[一二]/g, '英语')
})
const qid = computed(() => s.value?.qids[s.value.index])
const current = computed(() => (dataReady.value && qid.value) ? questionById[qid.value] : null)
const inkKey = computed(() => {
  if (!s.value) return ''
  const cur = current.value
  if (!cur) return ''
  const pid = cur.paperId || s.value.paperId || 'practice'
  // 共用同一材料的小题共用一张草稿；材料不同（含无材料题目）各自一张
  return cur.material?.key ? `${pid}:m:${cur.material.key}` : `${pid}:q:${cur.id}`
})
const inkDisabled = computed(() => showSubmit.value || showGrade.value || showQuit.value || showCard.value)
const selected = computed(() => (qid.value && s.value?.answers[qid.value]) || [])
const subjectiveList = computed(() => dataReady.value ? (s.value?.qids || []).map(id => questionById[id]).filter(q => q?.type === 'subjective') : [])
const answeredCount = computed(() => s.value ? answeredCountOf(s.value.answers) : 0)
const unanswered = computed(() => (s.value?.count || 0) - answeredCount.value)
const hasCurrentAnswer = computed(() => {
  const cur = current.value
  if (!cur) return false
  const v = s.value?.answers[cur.id]
  if (cur.type === 'subjective') return typeof v === 'string' && v.trim().length > 0
  return Array.isArray(v) && v.length > 0
})

function stampNow() {
  const d = new Date()
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0')).join(':')
}
watch(() => s.value?.answers, () => { lastSaved.value = stampNow() }, { deep: true })

watch(() => current.value?.material?.key || qid.value, () => { materialOpen.value = true })

watch(() => s.value?.paperId, async id => {
  paperHtml.value = {}
  if (!id || !/^paper-\d{4}-math\d$/.test(id)) return
  const map = await loadPaperHtml(id)
  if (s.value?.paperId === id) paperHtml.value = map
}, { immediate: true })

watch([paperHtml, showGrade], async () => {
  await nextTick()
  if (!gradeRoot.value) return
  renderMathInElement(gradeRoot.value, {
    delimiters: [
      { left: String.raw`\(`, right: String.raw`\)`, display: false },
      { left: String.raw`\[`, right: String.raw`\]`, display: true }
    ],
    throwOnError: false,
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
  })
})

const refHtml = q => paperHtml.value[q.id]?.referenceHtml || ''

let timer = null
let warned5 = false
let warned1 = false

function onSelect(key) {
  if (!current.value) return
  pickAnswer(current.value.id, key, current.value.type)
}

function onText(text) {
  if (!current.value) return
  setTextAnswer(current.value.id, text)
}

function beginSubmit() {
  showSubmit.value = false
  if (!subjectiveList.value.length) { doSubmit(false); return }
  const init = {}
  for (const q of subjectiveList.value) {
    init[q.id] = s.value.selfGrades?.[q.id] ?? 0
  }
  selfGrades.value = init
  showGrade.value = true
}

function openCard(filter = 'all') {
  cardFilter.value = filter
  showSubmit.value = false
  showCard.value = true
}

function gradeRatio(qid) {
  const v = Number(selfGrades.value[qid])
  return Number.isFinite(v) ? v : 0
}

function setRatio(qid, pct) {
  selfGrades.value[qid] = pct / 100
  setSelfGrades(selfGrades.value)
}

function confirmGrades() {
  setSelfGrades(selfGrades.value)
  showGrade.value = false
  doSubmit(false)
}

function doSubmit(auto = false) {
  if (!s.value) return
  showSubmit.value = false
  autoSubmitting.value = true
  const r = submitSession({ auto })
  if (!r) { autoSubmitting.value = false; return }
  router.replace(`/practice/result/${r.id}`)
}

function clearCurrent() {
  if (!current.value) return
  const id = current.value.id
  const q = current.value
  const prev = s.value?.answers[id]
  const empty = prev == null || (Array.isArray(prev) ? !prev.length : !String(prev).trim())
  if (empty) return
  clearAnswer(id)
  toast('已清除本题作答', 'info', 6000, {
    label: '撤销',
    fn: () => {
      if (Array.isArray(prev)) prev.forEach(k => pickAnswer(id, k, q.type))
      else setTextAnswer(id, prev)
    },
  })
}

function requestQuit() {
  showQuit.value = true
}

function quit() {
  discardDraft()
  showQuit.value = false
  router.push('/practice')
}

function onKey(e) {
  if (!s.value || showSubmit.value || showQuit.value || showGrade.value || showCard.value || showHelp.value) return
  const tag = document.activeElement?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  if (e.ctrlKey || e.metaKey) return
  if (e.key === '?') { showHelp.value = true; e.preventDefault(); return }
  if (e.altKey && e.key.toLowerCase() === 'm' && current.value?.material) {
    materialOpen.value = !materialOpen.value
    e.preventDefault()
    return
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { next(); return }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { prev(); return }
  if (/^[1-8]$/.test(e.key) && current.value) {
    const opts = current.value.type === 'judge' ? ['T', 'F'] : (current.value.options || []).map(o => o.key)
    const k = opts[Number(e.key) - 1]
    if (k) onSelect(k)
  } else if (/^[a-hA-H]$/.test(e.key) && current.value && current.value.type !== 'judge') {
    const key = e.key.toUpperCase()
    const keys = (current.value.options || []).map(o => String(o.key).toUpperCase())
    if (keys.includes(key)) onSelect((current.value.options || []).find(o => String(o.key).toUpperCase() === key).key)
  } else if (e.key.toLowerCase() === 'm') {
    if (qid.value) toggleMark(qid.value)
  }
}

onMounted(async () => {
  if (!practice.session || practice.session.id !== route.params.sid) {
    const d = resumeDraft()
    if (!d || d.id !== route.params.sid) {
      if (archive.lastResult?.id === route.params.sid) {
        router.replace(`/practice/result/${route.params.sid}`)
        return
      }
      error.value = '这套练习已结束或草稿已过期'
      return
    }
  }
  try {
    const missing = () => (practice.session?.qids || []).some(id => !questionById[id])
    if (missing()) {
      try { await loadPaperQuestions() } catch (e) { /* 原卷题加载失败再试书库题 */ }
    }
    if (missing()) {
      try { await loadBookQuestions(practice.session?.subjects || []) } catch (e) { /* 再退回全量书库 */ }
    }
    if (missing()) {
      try { await loadBookQuestions() } catch (e) { /* 两处都失败则判为题目缺失 */ }
    }
    if (missing()) {
      throw new Error('missing questions')
    }
    dataReady.value = true
  } catch (e) {
    error.value = '题目加载失败，请刷新重试'
    return
  }
  timer = setInterval(() => {
    if (!practice.session || practice.session.finished) return
    const r = tick(1)
    const left = practice.session?.leftSec
    if (practice.session?.durationMin && typeof left === 'number') {
      if (!warned5 && left <= 300 && left > 60) {
        warned5 = true
        toast('还剩 5 分钟，检查一下标记题', 'warn', 4000)
      }
      if (!warned1 && left <= 60 && left > 0) {
        warned1 = true
        toast('还剩 1 分钟，准备交卷', 'warn', 4000)
      }
    }
    if (r === 'timeout') {
      clearInterval(timer)
      toast('时间到，已自动交卷', 'warn')
      doSubmit(true)
    }
  }, 1000)
  lastSaved.value = stampNow()
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  clearInterval(timer)
  window.removeEventListener('keydown', onKey)
  persistDraft(true)
})
</script>

<template>
  <div v-if="s && dataReady" class="session-page">
    <header class="s-top">
      <div class="row" style="gap: 10px; min-width: 0">
        <button class="icon-btn" aria-label="退出" @click="requestQuit"><AppIcon name="arrow-left" :size="16" /></button>
        <div class="s-title-wrap">
          <div class="s-title">{{ titleShort }}</div>
          <div class="s-top-sub mono tiny dim">{{ s.count }} 题 · {{ s.subjects.map(x => subjectMap[x]?.short).join(' / ') }} · 已答 {{ answeredCount }}<template v-if="lastSaved"> · 草稿已保存 {{ lastSaved }}</template></div>
        </div>
      </div>
      <div class="row" style="gap: 14px">
        <TimerRing :left-sec="s.leftSec" :total-sec="s.durationMin * 60" :unlimited="!s.durationMin" />
        <button class="icon-btn top-help" aria-label="快捷键说明" title="快捷键说明（按 ?）" @click="showHelp = true"><span aria-hidden="true" class="help-q">?</span></button>
        <button v-if="current?.material" class="btn btn-ghost btn-sm top-icon-btn" @click="materialOpen = !materialOpen">
          <AppIcon name="bookopen" :size="14" /><span>{{ materialOpen ? '收起' : '材料' }}</span>
        </button>
        <button class="btn btn-ghost btn-sm answer-card-btn top-icon-btn" @click="openCard('all')">
          <AppIcon name="grid" :size="14" /><span>答题卡</span>
        </button>
        <button class="btn btn-primary btn-sm top-submit" :disabled="autoSubmitting" @click="showSubmit = true">
          {{ autoSubmitting ? '提交中…' : '交卷' }}
        </button>
      </div>
    </header>

    <div class="s-progress"><i :style="{ width: ((s.index + 1) / s.count * 100) + '%' }" /></div>

    <main class="s-main" :class="{ 'has-material': current?.material && materialOpen, 'material-wide': current?.material?.wide }">
      <MaterialPane
        v-if="current?.material && materialOpen"
        class="s-material"
        :material="current.material"
        :reset-key="current.material.key || qid"
        :focus="current.material.autoFocus ? current.number : 0"
        :allow-math="current.subject !== 'en'"
        @close="materialOpen = false"
      />

      <div class="s-question" v-if="current">
        <div v-if="current.material && !materialOpen" class="material-strip">
          <span class="tiny dim">材料已收起</span>
          <button class="btn btn-text btn-sm" @click="materialOpen = true">展开材料 <AppIcon name="arrow-right" :size="13" /></button>
        </div>

        <QuestionCard
          :q="current" :selected="current.type === 'subjective' ? (s.answers[qid] || '') : selected" :index="s.index" :total="s.count"
          @select="onSelect" @text="onText"
        />
        <div class="s-actions">
          <button class="btn btn-ghost btn-sm" :disabled="s.index === 0" @click="prev">
            <AppIcon name="chevron-left" :size="15" /> 上一题
          </button>
          <button class="btn btn-text btn-sm s-clear" :disabled="!hasCurrentAnswer" @click="clearCurrent">清除本题</button>
          <button
            class="btn btn-sm" :class="s.marked[qid] ? 'btn-primary' : 'btn-ghost'"
            @click="toggleMark(qid)"
          >
            <AppIcon name="flag" :size="14" /> {{ s.marked[qid] ? '已标记' : '标记' }}
          </button>
          <div class="spacer" />
          <button v-if="s.index < s.count - 1" class="btn btn-primary btn-sm" @click="next">
            下一题 <AppIcon name="chevron-right" :size="15" />
          </button>
          <button v-else class="btn btn-primary btn-sm" @click="showSubmit = true">完成并交卷</button>
        </div>
      </div>

      <aside class="s-side card card-pad">
        <QuestionNav v-model:filter="cardFilter" :qids="s.qids" :answers="s.answers" :marked="s.marked" :index="s.index" @go="goTo" />
        <div class="side-legend tiny dim">
          <span><i class="lg done" />已答</span>
          <span><i class="lg" />未答</span>
          <span><i class="lg flag" />标记</span>
        </div>
        <button class="btn btn-primary btn-block btn-sm" style="margin-top: 12px" @click="showSubmit = true">交卷</button>
      </aside>
    </main>

    <InkPad :layer-key="inkKey" :disabled="inkDisabled" />

    <ModalDialog :open="showSubmit" title="确认交卷" width="420" @close="showSubmit = false">
      <div class="tiny dim" style="line-height: 1.9">
        <div>共 {{ s.count }} 题，已答 {{ answeredCount }} 题。</div>
        <div v-if="unanswered" style="color: var(--amber-ink)">还有 {{ unanswered }} 题未答，未答按 0 分计，不进入错题本。</div>
        <div v-else style="color: var(--mint-ink)">全部作答完毕。</div>
      </div>
      <template #footer>
        <button v-if="unanswered" class="btn btn-text" @click="openCard('unanswered')">查看未答</button>
        <button class="btn btn-text" @click="showSubmit = false">继续答题</button>
        <button class="btn btn-primary" @click="beginSubmit">确认交卷</button>
      </template>
    </ModalDialog>

    <ModalDialog :open="showGrade" title="主观题自评" width="760" @close="showGrade = false">
      <p class="small muted" style="margin-bottom: 10px">
        对照参考答案，为每道主观题选择档位。系统按“满分 × 档位比例”计分，最高档 100% 为满分；60% 及以上计入答对，但主观题不计入成就，也不计入“做对题”任务。
      </p>
      <div class="grade-scale tiny dim">
        <span v-for="l in SELF_LEVELS" :key="l.pct">{{ l.pct }}% {{ l.label }}</span>
      </div>
      <div ref="gradeRoot" class="grade-list">
        <div v-for="q in subjectiveList" :key="q.id" class="grade-item">
          <div class="spread" style="align-items: flex-start; gap: 12px">
            <div>
              <div class="mono tiny dim">第 {{ q.number }} 题 · 满分 {{ q.score }} 分</div>
              <div style="font-weight: 600; margin-top: 2px">{{ q.title || (q.subtype === 'fill' ? '填空题' : '解答题') }}</div>
            </div>
            <span class="chip" :class="gradeRatio(q.id) >= 0.6 ? 'active' : 'rose'">{{ Math.round(gradeRatio(q.id) * 100) }}%</span>
          </div>
          <div v-if="refHtml(q)" class="grade-ref katex-html-block" v-html="refHtml(q)" />
          <div v-else class="grade-ref"><RichText :text="q.referenceAnswer" :allow-math="q.subject !== 'en'" /></div>
          <div class="grade-actions">
            <button
              v-for="l in SELF_LEVELS" :key="l.pct"
              class="chip clickable" :class="{ active: Math.round(gradeRatio(q.id) * 100) === l.pct }"
              :title="l.label"
              @click="setRatio(q.id, l.pct)"
            >{{ l.pct }}%</button>
            <span class="tiny dim">本题得分 {{ Math.round(q.score * gradeRatio(q.id) * 10) / 10 }} / {{ q.score }}</span>
          </div>
        </div>
      </div>
      <template #footer>
        <button class="btn btn-text" @click="showGrade = false">返回修改</button>
        <button class="btn btn-primary" @click="confirmGrades">完成自评并交卷</button>
      </template>
    </ModalDialog>

    <ModalDialog :open="showQuit" title="退出本次练习" width="420" @close="showQuit = false">
      <p class="small muted">退出会丢弃草稿，已答不计入统计。</p>
      <template #footer>
        <button class="btn btn-text" @click="showQuit = false">留下继续</button>
        <button class="btn btn-ghost" @click="showQuit = false; router.push('/practice')">稍后继续</button>
        <button class="btn btn-primary" @click="quit">丢弃并退出</button>
      </template>
    </ModalDialog>

    <ModalDialog :open="showCard" title="答题卡" width="420" @close="showCard = false">
      <QuestionNav v-model:filter="cardFilter" :qids="s.qids" :answers="s.answers" :marked="s.marked" :index="s.index" @go="i => { goTo(i); showCard = false }" />
      <template #footer>
        <button v-if="hasCurrentAnswer" class="btn btn-text" @click="clearCurrent(); showCard = false">清除本题</button>
        <button v-if="unanswered" class="btn btn-text" @click="cardFilter = 'unanswered'">只看未答</button>
        <button class="btn btn-primary" @click="showCard = false">继续答题</button>
      </template>
    </ModalDialog>

    <ModalDialog :open="showHelp" title="快捷键" width="420" @close="showHelp = false">
      <ul class="shortcut-list">
        <li><span>上一题 / 下一题</span><span class="kbd-group"><kbd class="kbd">←</kbd><kbd class="kbd">→</kbd></span></li>
        <li><span>选择选项</span><span class="kbd-group"><kbd class="kbd">1</kbd>–<kbd class="kbd">8</kbd> 或 <kbd class="kbd">A</kbd>–<kbd class="kbd">D</kbd></span></li>
        <li><span>标记本题</span><kbd class="kbd">M</kbd></li>
        <li><span>展开 / 收起材料</span><span class="kbd-group"><kbd class="kbd">Alt</kbd>+<kbd class="kbd">M</kbd></span></li>
        <li><span>打开快捷键说明</span><kbd class="kbd">?</kbd></li>
        <li><span>关闭弹窗 / 题图</span><kbd class="kbd">Esc</kbd></li>
      </ul>
      <template #footer>
        <button class="btn btn-primary" @click="showHelp = false">知道了</button>
      </template>
    </ModalDialog>
  </div>

  <div v-else-if="s && !dataReady && !error" class="page">
    <div class="card card-pad"><SkeletonBlock :lines="6" tall /></div>
  </div>

  <div v-else class="page">
    <EmptyState v-if="error" icon="alert" title="练习不可用" :text="error">
      <button class="btn btn-primary btn-sm" @click="router.push('/practice')">返回练习中心</button>
    </EmptyState>
  </div>
</template>

<style scoped>
.session-page { min-height: 100vh; background: var(--bg-0); }
.s-top {
  position: sticky; top: 0; z-index: 20; height: 64px;
  display: flex; align-items: center; gap: 16px;
  padding: 0 20px; border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-0) 88%, transparent);
  backdrop-filter: blur(14px);
}
.s-title { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.s-top > .row:first-child { flex: 1; min-width: 0; flex-wrap: nowrap; }
.s-title-wrap { flex: 1; min-width: 0; }
.s-top > .row:last-child { flex: 0 0 auto; flex-wrap: nowrap; }
.s-question { min-width: 0; }
.s-progress { height: 2px; background: var(--line); }
.s-progress i { display: block; height: 2px; background: var(--mint); transition: width .3s var(--ease); }
.s-main {
  max-width: 1180px; margin: 0 auto; padding: 24px 20px 60px;
  display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 20px; align-items: start;
}
.s-main.has-material {
  max-width: 1440px;
  grid-template-columns: minmax(300px, .84fr) minmax(440px, 1.16fr) 220px;
}
.s-main.has-material.material-wide {
  grid-template-columns: minmax(420px, 1.12fr) minmax(400px, .88fr) 220px;
}
.s-material { min-width: 0; }
.material-strip {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  margin-bottom: 10px; padding: 8px 12px;
  border: 1px dashed var(--line); border-radius: 10px; background: var(--bg-1);
}
.s-question { position: relative; }
.s-actions { display: flex; align-items: center; gap: 8px; margin-top: 14px; flex-wrap: wrap; }
.grade-list { display: flex; flex-direction: column; gap: 14px; max-height: 58vh; overflow-y: auto; padding-right: 4px; }
.grade-item { padding: 12px 14px; border: 1px solid var(--line); border-radius: 14px; background: var(--bg-0); }
.grade-ref { margin-top: 10px; padding: 10px 12px; border-radius: 10px; background: var(--bg-2); font-size: 12.5px; line-height: 1.7; max-height: 180px; overflow-y: auto; }
.katex-html-block { line-height: 1.9; overflow-x: auto; }
.katex-html-block :deep(.katex) { font-size: 1.04em; }
.katex-html-block :deep(img) { display: block; max-width: 100%; height: auto; margin: 8px 0; }
.grade-scale { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 12px; padding: 8px 10px; border: 1px dashed var(--line); border-radius: 10px; background: var(--bg-1); }
.grade-scale span { white-space: nowrap; }
.grade-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
.s-side { position: sticky; top: 84px; }
.side-legend { display: flex; gap: 12px; margin-top: 12px; }
.side-legend span { display: inline-flex; align-items: center; gap: 4px; }
.lg { width: 8px; height: 8px; border-radius: 2px; border: 1px solid var(--line-strong); display: inline-block; }
.lg.done { background: color-mix(in srgb, var(--mint) 40%, transparent); border-color: var(--mint); }
.lg.flag { background: var(--amber); border-color: var(--amber); }
.help-q { font-family: var(--font-mono); font-size: 13px; font-weight: 600; }
.top-help { border: 1px solid var(--line); }
.shortcut-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.shortcut-list li { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 13px; color: var(--text-2); }
.kbd-group { display: inline-flex; align-items: center; gap: 4px; }
@media (max-width: 1200px) {
  .s-main.has-material, .s-main.has-material.material-wide { grid-template-columns: minmax(0, 1fr) 220px; }
  .s-material { grid-column: 1 / -1; position: relative; top: 0; max-height: 40vh; }
}
@media (max-width: 900px) {
  .s-top { height: 52px; padding: 0 10px; gap: 8px; }
  .s-top > .row:first-child { gap: 6px; }
  .s-top > .row:last-child { gap: 4px; }
  .s-top .icon-btn { width: 38px; height: 38px; }
  .s-title { font-size: 13px; max-width: 100%; }
  .s-top-sub { display: none; }
  .top-icon-btn { width: 30px; height: 30px; padding: 0 !important; justify-content: center; border-radius: 10px; }
  .top-icon-btn span { display: none; }
  .top-submit { display: none !important; }
  .s-main, .s-main.has-material, .s-main.has-material.material-wide {
    grid-template-columns: minmax(0, 1fr);
    padding: 10px 12px calc(76px + env(safe-area-inset-bottom));
    gap: 10px;
  }
  .s-side { display: none; }
  .s-material { position: static !important; height: 36vh !important; max-height: 36vh !important; border-radius: 10px; }
  .s-top :deep(.timer) { gap: 4px; }
  .s-top :deep(.timer svg) { width: 34px; height: 34px; }
  .s-top :deep(.timer .t span) { font-size: 13px; }
  .s-top :deep(.timer .t small) { display: none; }
  .s-actions {
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 25;
    margin: 0; padding: 8px 10px calc(8px + env(safe-area-inset-bottom));
    display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, .9fr) minmax(0, 1.3fr); gap: 8px;
    background: color-mix(in srgb, var(--bg-1) 94%, transparent);
    backdrop-filter: blur(14px);
    border-top: 1px solid var(--line);
  }
  .s-actions > .spacer { display: none; }
  .s-actions .s-clear { display: none; }
  .s-actions .btn { width: 100%; justify-content: center; padding: 8px 4px; font-size: 12px; min-height: 42px; white-space: nowrap; gap: 4px; }
  .answer-card-btn { display: inline-flex !important; }
}
</style>
