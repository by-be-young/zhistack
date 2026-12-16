<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { archive, save } from '../storage/archive.js'
import { subjects, subjectMap, knowledgeById, questions, papers, paperQuestions, bookQuestions, bookQuizBooks, questionById, loadPaperQuestions, loadBookQuestions, isPaperQuestionsLoaded, isBookQuestionsLoaded } from '../data/index.js'
import { diagnose } from '../core/diagnose.js'
import { createSession, discardDraft, practice } from '../stores/practice.js'
import { relativeDay } from '../core/time.js'
import { toast } from '../core/toast.js'
import { answeredCountOf } from '../core/answers.js'
import AppIcon from '../components/AppIcon.vue'
import ProgressRing from '../components/ProgressRing.vue'
import EmptyState from '../components/EmptyState.vue'

const router = useRouter()
const mode = ref('mock')
const picked = ref([...archive.settings.subjects])
const count = ref(10)
const duration = ref(0)
const includePaper = ref(Boolean(archive.settings.includePaper))
const includeBook = ref(Boolean(archive.settings.includeBookQuiz))
const paperLoading = ref(false)
const bookLoading = ref(false)
// 书库题数组是普通数组（数据层不依赖 Vue），装载完成后 +1 触发相关 computed 重算
const bookTick = ref(0)
const weak = ref(diagnose(archive))

const modes = [
  { id: 'mock', icon: 'layers', name: '模拟组卷', desc: '分桶抽题' },
  { id: 'paper', icon: 'trophy', name: '真题原卷', desc: '整套计时' },
  { id: 'weak', icon: 'target', name: '薄弱专项', desc: '定向补缺' },
  { id: 'mistake', icon: 'alert', name: '错题重练', desc: '错题优先' }
]

const draft = computed(() => archive.draft?.session || null)
const openMistakes = computed(() => Object.values(archive.mistakes).filter(m => m.stage !== 'mastered'))

const weakList = computed(() => weak.value.coldStart ? [] : weak.value.items.slice(0, 4))

const counts = computed(() => {
  const out = {}
  for (const s of subjects) {
    out[s.id] = questions.filter(q => !q.retired && !q.paperOnly && q.subject === s.id).length
  }
  return out
})

const paperCounts = computed(() => {
  const out = {}
  for (const s of subjects) {
    out[s.id] = paperQuestions.filter(q => !q.retired && q.paperOnly && q.subject === s.id).length
  }
  return out
})

const bookCounts = computed(() => {
  void bookTick.value
  const out = {}
  for (const s of subjects) {
    out[s.id] = bookQuestions.filter(q => !q.retired && q.bookOnly && q.subject === s.id).length
  }
  return out
})

const mistakeCounts = computed(() => {
  const out = Object.fromEntries(subjects.map(s => [s.id, 0]))
  for (const m of openMistakes.value) {
    const sid = knowledgeById[m.knowledgeId]?.subject
    if (sid && out[sid] != null) out[sid] += 1
  }
  return out
})

const selectedMistakes = computed(() => openMistakes.value
  .filter(m => picked.value.includes(knowledgeById[m.knowledgeId]?.subject))
  .sort((a, b) => String(a.lastAt || '').localeCompare(String(b.lastAt || ''))))

const weakKids = computed(() => weak.value.coldStart ? [] : weak.value.items
  .filter(w => picked.value.includes(w.knowledge.subject))
  .map(w => w.knowledge.id))

const weakPool = computed(() => {
  void bookTick.value
  if (!weakKids.value.length) return 0
  const source = [
    ...questions,
    ...(includePaper.value ? paperQuestions : []),
    ...(includeBook.value ? bookQuestions : [])
  ]
  return source.filter(q => !q.retired
    && (includePaper.value || !q.paperOnly)
    && (includeBook.value || !q.bookOnly)
    && weakKids.value.includes(q.knowledgeId)).length
})

const pool = computed(() => picked.value.reduce((n, s) => n
  + (counts.value[s] || 0)
  + (includePaper.value ? (paperCounts.value[s] || 0) : 0)
  + (includeBook.value ? (bookCounts.value[s] || 0) : 0), 0))
const paperPool = computed(() => picked.value.reduce((n, s) => n + (paperCounts.value[s] || 0), 0))
const bookPool = computed(() => picked.value.reduce((n, s) => n + (bookCounts.value[s] || 0), 0))
// 所选科目里有没有配书库读本（数学/英语/政治目前没有读本习题）
const bookAvailable = computed(() => bookQuizBooks.some(b => picked.value.includes(b.subject)))
const paperScopeLabel = computed(() => {
  if (paperLoading.value) return '正在加载原卷题库…'
  if (!includePaper.value) return '仅站内题'
  if (!paperQuestions.length) return '原卷题按需加载'
  return `原卷题 ${paperPool.value} 道入池`
})
const bookScopeLabel = computed(() => {
  void bookTick.value
  if (!bookAvailable.value) return '所选科目没有书库习题'
  if (bookLoading.value) return '正在加载书库习题…'
  if (!includeBook.value) return '只在书库阅读页作答'
  if (!bookQuestions.length) return '书库习题按需加载'
  return `书库题 ${bookPool.value} 道入池`
})
const paperQuestionCount = computed(() => papers.reduce((n, p) => n + (p.questionCount || 0), 0))

const canStart = computed(() => {
  if (mode.value === 'paper') return true
  if (mode.value === 'mistake') return picked.value.length > 0 && selectedMistakes.value.length > 0
  return picked.value.length > 0
})
const startLabel = computed(() => {
  if (mode.value === 'paper') return '去真题库选题'
  if (mode.value === 'mistake') return `错题重练 · ${selectedMistakes.value.length} 题`
  if (mode.value === 'weak') return `薄弱专项 · ${Math.min(Number(count.value), weakPool.value)} 题`
  return `开始 · ${Math.min(Number(count.value), pool.value)} 题`
})
const startHint = computed(() => {
  if (mode.value === 'paper') return '整套发放'
  if (mode.value === 'mistake') {
    return selectedMistakes.value.length
      ? `当前科目待清 ${selectedMistakes.value.length} 道，一次全部练`
      : '当前科目没有待清错题'
  }
  if (mode.value === 'weak') {
    if (!weakKids.value.length) return '所选科目暂无薄弱考点'
    return `定向 ${weakKids.value.length} 个薄弱考点抽题`
  }
  const extra = [includePaper.value ? '原卷题' : '', includeBook.value ? '书库题' : ''].filter(Boolean)
  return extra.length ? `站内题 + ${extra.join(' + ')}` : '仅站内题，近期题后置'
})
const sourceSummary = computed(() => `站内题${includePaper.value ? ' + 原卷题' : ''}${includeBook.value ? ' + 书库题' : ''}`)

async function ensurePaperLoaded() {
  if (isPaperQuestionsLoaded()) return true
  if (paperLoading.value) return false
  paperLoading.value = true
  try {
    await loadPaperQuestions()
    return true
  } catch (e) {
    toast('真题题库加载失败，请重试或保持仅站内题', 'warn')
    return false
  } finally {
    paperLoading.value = false
  }
}

async function toggleIncludePaper() {
  if (paperLoading.value) return
  if (!includePaper.value) {
    const ok = await ensurePaperLoaded()
    if (!ok) return
  }
  includePaper.value = !includePaper.value
  archive.settings.includePaper = includePaper.value
  save()
}

/** 书库习题按科目从 public/booktext/<base>/quiz/ 拉取；只装载当前勾选的科目，减少一次性请求量。 */
async function ensureBookLoaded() {
  if (isBookQuestionsLoaded(picked.value)) return true
  bookLoading.value = true
  try {
    await loadBookQuestions(picked.value)
    bookTick.value += 1
    return true
  } catch (e) {
    toast('书库习题加载失败，请重试或关闭书库题抽题', 'warn')
    return false
  } finally {
    bookLoading.value = false
  }
}

async function toggleIncludeBook() {
  if (bookLoading.value) return
  if (!bookAvailable.value) { toast('所选科目没有书库习题，换到 408 科目再试', 'info'); return }
  if (!includeBook.value) {
    const ok = await ensureBookLoaded()
    if (!ok) return
  }
  includeBook.value = !includeBook.value
  archive.settings.includeBookQuiz = includeBook.value
  save()
}

function toggleSubject(id) {
  const i = picked.value.indexOf(id)
  if (i >= 0) {
    if (picked.value.length === 1) { toast('至少保留一个科目', 'warn'); return }
    picked.value.splice(i, 1)
  } else {
    picked.value.push(id)
  }
  archive.settings.subjects = [...picked.value]
  save()
  if (includeBook.value) ensureBookLoaded()
}

async function start() {
  if (mode.value === 'paper') { router.push('/papers'); return }
  if (!canStart.value) {
    toast(mode.value === 'mistake' ? '当前科目没有待清错题' : '至少保留一个科目', 'warn')
    return
  }
  if (mode.value === 'mistake') { startMistake(); return }
  if (mode.value === 'weak') { startWeakMode(); return }
  if (includePaper.value) {
    const ok = await ensurePaperLoaded()
    if (!ok) return
  }
  if (includeBook.value) {
    const ok = await ensureBookLoaded()
    if (!ok) return
  }
  const n = Number(count.value)
  const extra = [includePaper.value ? '原卷题' : '', includeBook.value ? '书库题' : ''].filter(Boolean)
  const s = createSession({
    mode: mode.value, subjects: picked.value, count: n,
    durationMin: Number(duration.value) || 0,
    includePaper: includePaper.value && mode.value === 'mock',
    includeBook: includeBook.value && mode.value === 'mock',
    title: extra.length ? `模拟组卷 · 含${extra.join('+')}` : ''
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

async function startWeak(kid) {
  if (includePaper.value) {
    const ok = await ensurePaperLoaded()
    if (!ok) return
  }
  if (includeBook.value) {
    const ok = await ensureBookLoaded()
    if (!ok) return
  }
  const s = createSession({
    mode: 'weak', subjects: [knowledgeById[kid].subject], count: 8,
    knowledgeIds: [kid], title: '薄弱专项',
    includePaper: includePaper.value, includeBook: includeBook.value
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

async function startWeakMode() {
  const kids = weakKids.value.slice(0, 6)
  if (!kids.length) {
    toast(weak.value.coldStart ? '先完成一次综合练习，才能诊断出薄弱考点' : '所选科目暂无薄弱考点，直接综合练习即可', 'info')
    return
  }
  if (includePaper.value) {
    const ok = await ensurePaperLoaded()
    if (!ok) return
  }
  if (includeBook.value) {
    const ok = await ensureBookLoaded()
    if (!ok) return
  }
  const s = createSession({
    mode: 'weak', subjects: picked.value, count: Number(count.value),
    durationMin: 0, knowledgeIds: kids, title: '薄弱专项',
    includePaper: includePaper.value, includeBook: includeBook.value
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

async function startMistake() {
  const qids = selectedMistakes.value.map(m => m.qid)
  if (!qids.length) {
    toast(openMistakes.value.length ? '当前科目没有待清错题，换个科目或清空筛选试试' : '错题本已清空，去综合练习吧', 'info')
    return
  }
  if (qids.some(id => !questionById[id])) {
    try { await loadPaperQuestions() } catch (e) { /* 原卷题加载失败再试书库题 */ }
  }
  if (qids.some(id => !questionById[id])) {
    try { await loadBookQuestions() } catch (e) { toast('题库题目加载失败，请重试', 'warn'); return }
  }
  const valid = qids.filter(id => questionById[id])
  if (!valid.length) { toast('错题题目已失效，请刷新重试', 'warn'); return }
  const s = createSession({
    mode: 'mistake', subjects: picked.value, count: valid.length,
    questionIds: valid, title: '错题重练'
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

function resume() {
  router.push(`/practice/session/${archive.draft.session.id}`)
}

function discard() {
  const draftSnap = archive.draft ? JSON.parse(JSON.stringify(archive.draft)) : null
  const sessionSnap = archive.draft?.session ? JSON.parse(JSON.stringify(archive.draft.session)) : null
  discardDraft()
  if (!draftSnap) return
  toast('已丢弃未交卷草稿', 'info', 8000, {
    label: '撤销',
    fn: () => {
      archive.draft = draftSnap
      if (sessionSnap) { practice.session = sessionSnap; practice.result = null }
      save(true)
    },
  })
}

onMounted(async () => {
  if (!picked.value.length) picked.value = subjects.map(s => s.id)
  if (includeBook.value) await ensureBookLoaded()
})
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <div class="eyebrow">PRACTICE</div>
        <h1 class="page-title">练习中心</h1>
        <div class="head-stats">
          <span><b>{{ questions.length }}</b> 站内题</span>
          <span><b>{{ paperQuestionCount }}</b> 原卷题</span>
          <span v-if="bookQuestions.length"><b>{{ bookQuestions.length }}</b> 书库题</span>
          <span><b>{{ subjects.length }}</b> 科</span>
          <span><b>{{ archive.sessions.length }}</b> 次练习</span>
        </div>
      </div>
    </div>

    <div v-if="draft" class="card card-pad draft-banner">
      <div class="draft-main">
        <div class="draft-icon"><AppIcon name="play" :size="18" /></div>
        <div class="draft-info">
          <div class="draft-title">{{ draft.title }}</div>
          <div class="tiny dim">{{ draft.count }} 题 · 已答 {{ answeredCountOf(draft.answers) }} 题</div>
        </div>
      </div>
      <div class="draft-actions">
        <button class="btn btn-primary btn-sm" @click="resume">继续</button>
        <button class="btn btn-text btn-sm" @click="discard">丢弃</button>
      </div>
    </div>

    <div class="mode-grid">
      <button
        v-for="m in modes" :key="m.id"
        class="mode-card card card-hover" :class="{ active: mode === m.id }"
        :aria-pressed="mode === m.id"
        @click="mode = m.id"
      >
        <div class="mode-icon"><AppIcon :name="m.icon" :size="18" /></div>
        <div>
          <div class="mode-name">{{ m.name }}</div>
          <div class="tiny dim mode-desc">{{ m.desc }}</div>
        </div>
        <AppIcon name="check" :size="14" class="mode-check" v-if="mode === m.id" />
      </button>
    </div>

    <div class="grid g-main" style="align-items: start">
      <section class="card card-pad">
        <div class="card-label">练习配置</div>
        <h2 style="font-size: 20px; margin: 4px 0 16px">
          {{ modes.find(m => m.id === mode)?.name }}
        </h2>

        <div v-if="mode !== 'paper'" class="field">
          <div class="spread">
            <label class="label">科目</label>
            <span class="tiny dim">
              已选 {{ picked.length }} 科 ·
              {{ mode === 'mistake' ? `待清 ${selectedMistakes.length} 题` : `题库 ${pool} 题` }}
            </span>
          </div>
          <div class="row" style="margin-top: 8px">
            <button
              v-for="s in subjects" :key="s.id"
              class="sub-toggle" :class="{ active: picked.includes(s.id) }" :aria-pressed="picked.includes(s.id)"
              :style="{ '--sub': `var(--sub-${s.id})` }"
              @click="toggleSubject(s.id)"
            >
              <span class="dot" />{{ s.name }}
              <span class="mono tiny">{{ mode === 'mistake' ? mistakeCounts[s.id] : counts[s.id] + (includeBook ? (bookCounts[s.id] || 0) : 0) }}</span>
            </button>
          </div>
        </div>

        <div v-if="mode === 'mock' || mode === 'weak'" class="field">
          <div class="label">题量</div>
          <div class="row" style="margin-top: 8px">
            <button
              v-for="n in [5, 10, 20, 30]" :key="n"
              class="chip clickable" :class="{ active: count === n }" :aria-pressed="count === n"
              @click="count = n"
            >{{ n }} 题</button>
          </div>
        </div>

        <details v-if="mode === 'mock' || mode === 'weak'" class="adv-sources field">
          <summary>
            <span class="label">更多题源</span>
            <span class="tiny dim">{{ sourceSummary }}</span>
            <AppIcon name="chevron-down" :size="14" class="adv-chev" />
          </summary>
          <div class="adv-body">
            <div class="spread">
              <span class="tiny dim">{{ paperScopeLabel }}</span>
            </div>
            <button
              class="paper-toggle" :class="{ active: includePaper, loading: paperLoading }"
              :aria-pressed="includePaper" :disabled="paperLoading"
              @click="toggleIncludePaper"
            >
              <span class="switch"><i /></span>
              <span class="paper-toggle-text">真题原卷题<small>与站内题按同一组卷规则混合抽取</small></span>
              <AppIcon v-if="includePaper" name="check" :size="14" />
            </button>
            <div class="spread" style="margin-top: 10px">
              <span class="tiny dim">{{ bookScopeLabel }}</span>
            </div>
            <button
              class="paper-toggle" :class="{ active: includeBook, loading: bookLoading }"
              :aria-pressed="includeBook" :disabled="bookLoading || !bookAvailable"
              @click="toggleIncludeBook"
            >
              <span class="switch"><i /></span>
              <span class="paper-toggle-text">书库「本节习题」<small>关闭时只在阅读页作答，开启后混入抽题池</small></span>
              <AppIcon v-if="includeBook" name="check" :size="14" />
            </button>
          </div>
        </details>

        <div v-if="mode === 'mock'" class="field">
          <div class="label">限时</div>
          <div class="row" style="margin-top: 8px">
            <button class="chip clickable" :class="{ active: duration === 0 }" :aria-pressed="duration === 0" @click="duration = 0">不限时</button>
            <button class="chip clickable" :class="{ active: duration === 45 }" :aria-pressed="duration === 45" @click="duration = 45">45 分钟</button>
            <button class="chip clickable" :class="{ active: duration === 90 }" :aria-pressed="duration === 90" @click="duration = 90">90 分钟</button>
            <button class="chip clickable" :class="{ active: duration === 180 }" :aria-pressed="duration === 180" @click="duration = 180">3 小时</button>
          </div>
        </div>

        <div v-if="mode === 'paper'" class="paper-mini">
          <span><b>{{ papers.length }}</b> 套</span>
          <span><b>{{ paperQuestionCount }}</b> 题</span>
          <span><b>{{ papers.reduce((n, p) => n + p.durationMin, 0) }}</b> 分钟</span>
        </div>

        <div class="row start-row" style="margin-top: 22px">
          <button class="btn btn-primary start-btn" :disabled="!canStart && mode !== 'paper'" @click="start">
            <AppIcon :name="mode === 'paper' ? 'trophy' : 'play'" :size="15" />
            {{ startLabel }}
          </button>
          <span class="tiny dim">{{ startHint }}</span>
        </div>
      </section>

      <div class="stack">
        <section class="card card-pad">
          <div class="spread">
            <router-link to="/stats" class="btn btn-text btn-sm">诊断 →</router-link>
          </div>
          <h2 style="font-size: 18px; margin: 4px 0 8px">薄弱推荐</h2>
          <div v-if="weakList.length" class="rec-list">
            <div v-for="w in weakList" :key="w.knowledge.id" class="rec-row">
              <div style="flex: 1; min-width: 0">
                <div class="rec-title">{{ w.knowledge.title }}</div>
                <div class="tiny dim">{{ w.reasons[0] }}</div>
              </div>
              <ProgressRing :value="w.mastery.mastery" :size="40" :stroke="3" :color="w.mastery.mastery < 45 ? 'rose' : 'amber'" />
              <button class="btn btn-ghost btn-sm" @click="startWeak(w.knowledge.id)">练 8 题</button>
            </div>
          </div>
          <EmptyState v-else icon="target" title="暂无诊断" text="先练一轮。" />
        </section>

        <section class="card card-pad">
          <div class="spread">
            <div class="card-label">练习记录</div>
            <span class="tiny dim">{{ archive.sessions.length }} 次</span>
          </div>
          <div v-if="archive.sessions.length" class="hist-list">
            <router-link
              v-for="s in archive.sessions.slice(0, 5)" :key="s.id"
              :to="`/practice/result/${s.id}`" class="hist-row"
            >
              <div>
                <div class="tiny">{{ s.count }} 题 · {{ s.subjects.map(x => subjectMap[x]?.short).join('/') }}</div>
                <div class="mono tiny dim">{{ relativeDay(s.endedAt) }}</div>
              </div>
              <div class="mono" :style="{ color: s.accuracy >= 70 ? 'var(--mint-ink)' : s.accuracy >= 45 ? 'var(--amber-ink)' : 'var(--rose-ink)' }">{{ s.accuracy }}%</div>
            </router-link>
          </div>
          <div v-else class="tiny dim" style="padding: 14px 0">暂无记录</div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.draft-banner { border-color: color-mix(in srgb, var(--amber) 40%, var(--line)); background: color-mix(in srgb, var(--amber) 5%, var(--bg-1)); margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.head-stats { display: flex; gap: 16px; margin-top: 4px; color: var(--text-3); font-size: 12px; }
.head-stats b { font-family: var(--font-mono); font-size: 15px; color: var(--text); font-weight: 500; }
.draft-main { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; }
.draft-info { min-width: 0; }
.draft-title { font-weight: 600; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.draft-actions { display: flex; gap: 4px; flex: 0 0 auto; }
.draft-icon { width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; background: var(--bg-2); color: var(--amber-ink); flex: 0 0 auto; }
.mode-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }
.mode-card { display: flex; align-items: center; gap: 9px; padding: 12px 12px; text-align: left; position: relative; min-width: 0; }
.mode-card.active { border-color: var(--mint); background: color-mix(in srgb, var(--mint) 6%, var(--bg-1)); }
.mode-icon { width: 34px; height: 34px; border-radius: 10px; background: var(--bg-2); display: grid; place-items: center; color: var(--text-2); flex: 0 0 auto; }
.mode-name { font-size: 14px; font-weight: 600; }
.mode-check { position: absolute; top: 10px; right: 10px; color: var(--mint-ink); }
.field { margin-bottom: 18px; }
.paper-toggle {
  display: flex; align-items: center; gap: 10px; width: 100%; margin-top: 8px;
  padding: 10px 12px; border: 1px solid var(--line); border-radius: 10px;
  background: var(--bg-2); color: var(--text-2); text-align: left; cursor: pointer;
}
.paper-toggle.active { border-color: var(--mint); background: color-mix(in srgb, var(--mint) 6%, var(--bg-1)); color: var(--text); }
.paper-toggle:disabled { opacity: .65; cursor: wait; }
.paper-toggle-text { flex: 1; min-width: 0; font-size: 13px; }
.paper-toggle-text small { display: block; margin-top: 2px; color: var(--text-3); font-size: 11.5px; line-height: 1.5; }
.adv-sources { margin-top: 2px; }
.adv-sources > summary {
  display: flex; align-items: center; gap: 8px; padding: 9px 12px;
  border: 1px dashed var(--line); border-radius: 10px; background: var(--bg-1);
  cursor: pointer; list-style: none; user-select: none;
}
.adv-sources > summary::-webkit-details-marker { display: none; }
.adv-sources > summary:hover { border-color: var(--line-strong); }
.adv-sources > summary .tiny { flex: 1; min-width: 0; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.adv-chev { color: var(--text-3); transition: transform .2s var(--ease); flex: 0 0 auto; }
.adv-sources[open] .adv-chev { transform: rotate(180deg); }
.adv-body { padding: 10px 4px 0; }
.adv-body .paper-toggle { margin-top: 6px; }
.switch { width: 42px; height: 24px; padding: 3px; border-radius: 999px; background: var(--line-strong); flex: 0 0 auto; transition: background .18s var(--ease); box-sizing: border-box; display: block; }
.switch i { display: block; width: 18px; height: 18px; border-radius: 50%; background: var(--bg-1); transition: transform .18s var(--ease); }
.paper-toggle.active .switch { background: var(--mint); }
.paper-toggle.active .switch i { transform: translateX(18px); }
.label { font-size: 12px; color: var(--text-2); }
.sub-toggle { display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px; border-radius: 10px; border: 1px solid var(--line); background: transparent; color: var(--text-2); cursor: pointer; font-size: 13px; }
.sub-toggle.active { border-color: var(--sub); color: var(--text); background: color-mix(in srgb, var(--sub) 8%, transparent); }
.sub-toggle .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--sub); }
.paper-mini { display: flex; gap: 18px; padding: 10px 0 0; color: var(--text-3); font-size: 12px; }
.paper-mini b { font-family: var(--font-mono); font-size: 16px; color: var(--text); font-weight: 500; }
.rec-list, .hist-list { display: flex; flex-direction: column; }
.rec-row { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px dashed var(--line); }
.rec-row:last-child { border-bottom: 0; }
.rec-title { font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hist-row { display: flex; align-items: center; justify-content: space-between; padding: 9px 0; border-bottom: 1px dashed var(--line); color: var(--text-2); }
.hist-row:last-child { border-bottom: 0; }
body:not(.ink-pen-lock) .hist-row:hover { color: var(--text); }
@media (max-width: 700px) {
  .mode-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
  .mode-card { flex-direction: column; align-items: flex-start; gap: 6px; padding: 10px 8px; }
  .mode-icon { width: 30px; height: 30px; border-radius: 10px; }
  .mode-name { font-size: 12px; white-space: nowrap; }
  .mode-desc { display: none; }
  .mode-check { top: 6px; right: 6px; }
  .draft-title { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
  .draft-banner { align-items: center; gap: 8px; padding: 12px 12px; }
  .draft-actions { flex-direction: row; gap: 2px; }
  .draft-actions .btn { padding-left: 10px; padding-right: 10px; }
  .head-stats { gap: 12px; }
  .head-stats b { font-size: 13px; }
  .sub-toggle { flex: 1 1 46%; justify-content: center; }
}
@media (max-width: 520px) {
  .mode-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mode-card { flex-direction: row; align-items: center; padding: 11px 10px; }
  .mode-name { font-size: 13px; }
  .head-stats { flex-wrap: wrap; gap: 8px 12px; }
  .start-row .start-btn { width: 100%; }
  .start-row .tiny { width: 100%; text-align: center; }
  .sub-toggle { padding: 7px 8px; gap: 5px; font-size: 12.5px; white-space: nowrap; }
}
@media (max-width: 360px) {
  .sub-toggle { flex-basis: 100%; }
}
</style>
