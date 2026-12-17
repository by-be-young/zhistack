<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { archive, save } from '../storage/archive.js'
import { useApp } from '../stores/app.js'
import { createSession } from '../stores/practice.js'
import { coldStartPath } from '../core/diagnose.js'
import { buildReviewQueue } from '../core/review.js'
import { ensurePeriods, claim } from '../core/tasks.js'
import { questionById, subjectMap, paperById, loadPaperQuestions, loadBookQuestions } from '../data/index.js'
import { dayKey } from '../core/time.js'
import { answeredCountOf } from '../core/answers.js'
import { toast } from '../core/toast.js'
import { POINTS } from '../core/config.js'
import AppIcon from '../components/AppIcon.vue'
import Heatmap from '../components/Heatmap.vue'
import ProgressRing from '../components/ProgressRing.vue'
import TrendBars from '../components/TrendBars.vue'

// 每日 20 题的目标线在进度环与趋势图里复用，避免两处口径漂移
const DAILY_GOAL = 20

const router = useRouter()
const app = useApp()
const { today, weak, tasks } = app

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '夜里还在推进'
  if (h < 11) return '早上好'
  if (h < 14) return '中午好'
  if (h < 19) return '下午好'
  return '晚上好'
})

const draft = computed(() => archive.draft)
const draftInfo = computed(() => {
  const d = draft.value?.session
  if (!d) return null
  return { ...d, answered: answeredCountOf(d.answers), at: draft.value.at }
})

const isNewbie = computed(() => !archive.sessions.length && !draftInfo.value)

const reviewQueue = computed(() => buildReviewQueue(archive, 10))

const lastSession = computed(() => archive.sessions[0] || null)
const todayPct = computed(() => Math.min(100, Math.round((today.value.answered / DAILY_GOAL) * 100)))
const todayPoints = computed(() => {
  const dp = archive.profile.dailyPoints
  return dp?.date === dayKey() ? dp.value || 0 : 0
})

const trendDays = computed(() => app.trend(14))

// 错题/薄弱点都为空时，复习队列只是兜底抽题，不能叫“今日复习”
const openMistakes = computed(() =>
  Object.values(archive.mistakes || {}).filter(m => m && m.qid && m.stage && m.stage !== 'mastered').length
)
const hasRealReview = computed(() => reviewQueue.value.length > 0 && (openMistakes.value > 0 || weak.value.items.length > 0))
const trendSummary = computed(() => {
  const days = trendDays.value
  const total = days.reduce((s, d) => s + (d.answered || 0), 0)
  const avg = Math.round((total / (days.length || 1)) * 10) / 10
  const met = days.filter(d => (d.answered || 0) >= DAILY_GOAL).length
  return { total, avg, met }
})

/** 首屏只回答一个问题：现在该做什么。草稿 > 新用户摸底 > 到期复习 > 上次练习 */
const focus = computed(() => {
  const d = draftInfo.value
  if (d) {
    const total = d.qids?.length || d.count || 0
    const subs = (d.subjects || []).map(x => subjectMap[x]?.name).filter(Boolean).join(' / ') || '综合'
    return {
      chip: '草稿未交卷',
      title: shortTitle(d),
      meta: `${d.answered} / ${total} 题已答 · ${subs}${d.durationMin ? ` · 限时 ${d.durationMin} 分钟` : ''}`,
      pct: total ? Math.round((d.answered / total) * 100) : 0,
      icon: 'play',
      primary: '继续答题',
      action: resume,
      sub: hasRealReview.value ? { text: `或做今日复习（${reviewQueue.value.length}）`, action: startReview } : null
    }
  }
  if (isNewbie.value) {
    return {
      title: '先做一套摸底',
      meta: '10 题 · 不限时 · 交卷即出分，错题自动入本',
      icon: 'play',
      primary: '开始摸底 10 题',
      action: () => start(archive.settings.subjects, 10),
      sub: { text: '调整科目 →', to: '/practice' }
    }
  }
  if (hasRealReview.value) {
    return {
      title: '今日复习',
      meta: `${reviewQueue.value.length} 道待复习 · ${openMistakes.value ? '错题优先' : '薄弱点优先'}`,
      icon: 'repeat',
      primary: '开始今日复习',
      action: startReview,
      sub: { text: '错题本 →', to: '/mistakes' }
    }
  }
  if (lastSession.value) {
    const s = lastSession.value
    const subs = (s.subjects || []).map(x => subjectMap[x]?.short).filter(Boolean).join(' / ')
    return {
      title: '再练 10 题',
      meta: `上次 ${s.count} 题，正确率 ${s.accuracy}%${subs ? ` · ${subs}` : ''}`,
      icon: 'play',
      primary: '开始练习',
      action: () => start(archive.settings.subjects, 10),
      sub: { text: '看上次复盘 →', to: `/practice/result/${s.id}` }
    }
  }
  return {
    title: '先做一套摸底',
    meta: '10 题 · 不限时 · 交卷即出分，错题自动入本',
    icon: 'play',
    primary: '开始摸底 10 题',
    action: () => start(archive.settings.subjects, 10),
    sub: { text: '调整科目 →', to: '/practice' }
  }
})

function spread(list, n = 3) {
  if (list.length <= n) return list
  const step = (list.length - 1) / (n - 1)
  return Array.from({ length: n }, (_, i) => list[Math.round(i * step)])
}

const weakItems = computed(() => {
  const d = weak.value
  if (d.coldStart) {
    const path = coldStartPath().map(x => ({ knowledge: x.knowledge, mastery: { mastery: null, label: '未练' }, reasons: x.reason, pool: 1 }))
    return spread(path, 3)
  }
  return spread(d.items, 3)
})

const weakEmpty = computed(() => !weak.value.coldStart && !weak.value.items.length)
const weakTopIds = computed(() => (weak.value.coldStart ? [] : weak.value.items.slice(0, 3).map(w => w.knowledge.id)))

function toneOf(m) {
  if (m == null) return 'muted'
  if (m < 45) return 'rose'
  if (m < 75) return 'amber'
  return 'mint'
}

function start(subjects, count = 10, mode = 'mock') {
  const s = createSession({ subjects, count, mode, durationMin: 0 })
  if (s) router.push(`/practice/session/${s.id}`)
}

function startWeak(knowledgeIds, count = 8) {
  const s = createSession({
    mode: 'weak', subjects: archive.settings.subjects, count,
    knowledgeIds, title: '薄弱专项'
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

async function startReview() {
  const qids = reviewQueue.value.slice()
  if (!qids.length) { toast('还没有可复习的题目，先做一套练习', 'info'); return }
  if (qids.some(id => !questionById[id])) {
    try { await loadPaperQuestions() } catch (e) { /* 再试书库题 */ }
  }
  if (qids.some(id => !questionById[id])) {
    try { await loadBookQuestions() } catch (e) {
      toast('复习题中的题目加载失败，请稍后重试', 'warn')
      return
    }
  }
  const valid = qids.filter(id => questionById[id])
  if (!valid.length) { toast('复习题已失效，请刷新重试', 'warn'); return }
  const s = createSession({
    mode: 'review',
    subjects: [...new Set(valid.map(id => questionById[id].subject).filter(Boolean))],
    count: valid.length,
    questionIds: valid,
    title: '今日复习'
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

function resume() {
  if (!draftInfo.value) return
  router.push(`/practice/session/${draftInfo.value.id}`)
}

function claimTask(id) {
  const r = claim(archive, id)
  if (!r.ok) return
  toast(`+${r.reward} 积分${r.bonus ? `，全清额外 +${r.bonus}` : ''}`, 'info')
  save(true)
}

function shortTitle(s) {
  if (!s) return ''
  return (s.paperId && paperById[s.paperId]?.short) || s.title || '练习'
}

onMounted(() => {
  ensurePeriods(archive)
  save()
})
</script>

<template>
  <div class="page home">
    <!-- ① 首屏只留一个焦点：现在做什么 + 今天走到哪 -->
    <section class="hero card">
      <div class="hero-main">
        <div class="hero-top">
          <span class="card-label">今日主线</span>
          <span v-if="focus.chip" class="chip amber">{{ focus.chip }}</span>
        </div>
        <p class="hero-greet">{{ greeting }}</p>
        <h1 class="hero-title">{{ focus.title }}</h1>
        <p class="hero-meta">{{ focus.meta }}</p>
        <div v-if="focus.pct != null" class="bar hero-bar"><i :style="{ width: focus.pct + '%' }" /></div>
        <div class="hero-actions">
          <button class="btn btn-primary hero-cta" @click="focus.action">
            <AppIcon :name="focus.icon" :size="15" /> {{ focus.primary }} <span class="arrow" aria-hidden="true">→</span>
          </button>
          <router-link v-if="focus.sub?.to" :to="focus.sub.to" class="btn btn-text">{{ focus.sub.text }}</router-link>
          <button v-else-if="focus.sub" class="btn btn-text" @click="focus.sub.action">{{ focus.sub.text }}</button>
        </div>
      </div>

      <aside class="hero-side" aria-label="今日进度">
        <div class="card-label">今日进度</div>
        <div class="hero-progress-row">
          <ProgressRing :value="todayPct" :size="122" :stroke="7" gradient>
            <div class="ring-copy">
              <b>{{ today.answered }}<small>/ {{ DAILY_GOAL }}</small></b>
              <span>题</span>
            </div>
          </ProgressRing>
          <dl class="hero-kpis">
            <div>
              <dt>正确率</dt>
              <dd>{{ today.answered ? today.accuracy : '—' }}<small v-if="today.answered">%</small></dd>
            </div>
            <div>
              <dt>积分</dt>
              <dd>{{ todayPoints }}<small>/ {{ POINTS.dailyCap }}</small></dd>
            </div>
            <div>
              <dt>用时</dt>
              <dd>{{ today.minutes }}<small>分钟</small></dd>
            </div>
          </dl>
        </div>
      </aside>
    </section>

    <!-- ② 新用户：还没有数据时不摆空图表，只给三步上手 -->
    <section v-if="isNewbie" class="card card-pad onb-card">
      <div class="onb-head">
        <h2 class="sec-title">三步上手</h2>
        <router-link to="/knowledge" class="btn btn-text btn-sm">先逛逛知识点 →</router-link>
      </div>
      <ol class="onb-steps">
        <li>
          <span class="onb-no">01</span>
          <div><b>选科目</b><p>默认 408 四科，按目标院校增减。</p></div>
        </li>
        <li>
          <span class="onb-no">02</span>
          <div><b>做 10 题摸底</b><p>不限时，交卷即出分，错题自动入本。</p></div>
        </li>
        <li>
          <span class="onb-no">03</span>
          <div><b>按薄弱点补</b><p>逐题复盘，再练专项，趋势和热力会跟着长出来。</p></div>
        </li>
      </ol>
    </section>

    <template v-else>
      <!-- ③ 走势 + 薄弱：先看状态，再看该补哪 -->
      <div class="home-row a">
        <section class="card card-pad trend-card">
          <div class="card-head trend-head">
            <div>
              <h2 class="sec-title">近 14 天刷题</h2>
              <p class="sec-sub">共 <b class="num">{{ trendSummary.total }}</b> 题 · 日均 <b class="num">{{ trendSummary.avg }}</b> 题 · 达标 <b class="num">{{ trendSummary.met }}</b> 天</p>
            </div>
            <span class="tb-key"><i aria-hidden="true" />目标 {{ DAILY_GOAL }} 题</span>
          </div>
          <TrendBars :days="trendDays" :goal="DAILY_GOAL" />
        </section>

        <section v-if="!isNewbie" class="card card-pad weak-card">
          <div class="card-head">
            <h2 class="sec-title">薄弱考点</h2>
            <router-link to="/stats" class="btn btn-text btn-sm">完整诊断 →</router-link>
          </div>
          <div v-if="weakItems.length" class="weak-list">
            <router-link
              v-for="w in weakItems" :key="w.knowledge.id"
              :to="`/knowledge/${w.knowledge.id}`" class="weak-row"
            >
              <span class="weak-tag" :style="{ '--sub': `var(--sub-${w.knowledge.subject})` }">{{ subjectMap[w.knowledge.subject]?.short }}</span>
              <div class="weak-main">
                <div class="weak-head">
                  <span class="weak-title">{{ w.knowledge.title }}</span>
                  <span class="weak-pct" :class="toneOf(w.mastery.mastery)">{{ w.mastery.mastery == null ? '未练' : w.mastery.mastery + '%' }}</span>
                </div>
                <div class="weak-bar"><i :class="toneOf(w.mastery.mastery)" :style="{ width: (w.mastery.mastery ?? 0) + '%' }" /></div>
                <div class="weak-reason">{{ w.reasons?.[0] || '还没练过，先摸底' }}</div>
              </div>
            </router-link>
          </div>
          <div v-else-if="weakEmpty" class="weak-empty">
            <span class="small muted">暂无薄弱点，手感正稳。</span>
            <button class="btn btn-ghost btn-sm" @click="start(archive.settings.subjects, 10)">挑战 10 题</button>
          </div>
          <div v-else class="tiny dim" style="padding: 16px 0">正在计算诊断结果…</div>
          <button
            v-if="weakItems.length && !weak.coldStart"
            class="btn btn-ghost btn-sm weak-more"
            @click="startWeak(weakTopIds, 10)"
          >
            <AppIcon name="target" :size="14" /> 薄弱专项 · 10 题
          </button>
        </section>
      </div>

      <!-- ④ 今日任务 + 学习热力：日常打卡与长期节奏 -->
      <div class="home-row b">
        <section class="card card-pad tasks-card">
          <div class="card-head">
            <h2 class="sec-title">今日任务 <span class="sec-count">{{ app.claimedCount('daily') }} / {{ tasks.daily.length }}</span></h2>
          </div>
          <div class="task-list">
            <div v-for="t in tasks.daily" :key="t.def.id" class="task-item">
              <div class="task-icon"><AppIcon :name="t.def.icon" :size="15" /></div>
              <div class="task-body">
                <div class="task-line">
                  <span class="task-title">{{ t.def.title }}</span>
                  <span class="mono tiny dim">{{ t.state.progress }}/{{ t.def.target }}</span>
                </div>
                <div class="bar thin" style="margin-top: 5px">
                  <i :style="{ width: Math.min(100, (t.state.progress / t.def.target) * 100) + '%' }" />
                </div>
              </div>
              <span v-if="t.state.claimed" class="task-done"><AppIcon name="check" :size="13" /> 已领</span>
              <button
                v-else
                class="btn btn-sm"
                :class="t.state.progress >= t.def.target ? 'btn-claim' : 'btn-ghost'"
                :disabled="t.state.progress < t.def.target"
                @click="claimTask(t.def.id)"
              >+{{ t.def.reward }}</button>
            </div>
          </div>
          <router-link to="/tasks" class="btn btn-text btn-sm task-more">全部任务与成就 →</router-link>
        </section>

        <section class="card card-pad heat-card">
          <div class="card-head">
            <h2 class="sec-title">学习热力</h2>
            <router-link to="/stats" class="btn btn-text btn-sm">统计详情 →</router-link>
          </div>
          <Heatmap :columns="app.heatmap(20).columns" />
        </section>
      </div>
    </template>
  </div>
</template>

<style scoped>
.home { display: flex; flex-direction: column; gap: 16px; }

/* ---------- 首屏：主线 + 今日进度 ---------- */
.hero {
  display: grid; grid-template-columns: minmax(0, 1fr) clamp(292px, 31%, 376px);
  background: var(--grad-hero), var(--bg-1);
  box-shadow: var(--elev-1);
}
.hero-main { padding: 26px 28px 24px; min-width: 0; }
.hero-top { display: flex; align-items: center; gap: 10px; min-height: 22px; }
.hero-top .chip { height: 22px; min-height: 0; padding: 0 8px; font-size: 11px; gap: 4px; }
.hero-greet { margin: 16px 0 2px; font-size: 13px; color: var(--text-2); line-height: 1.4; }
.hero-title { font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3vw, 38px); line-height: 1.22; letter-spacing: 0; }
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
/* 插槽内容带的是父组件作用域，环内排版在这里写 */
.ring-copy { line-height: 1.08; }
.ring-copy b { display: block; font-size: 1em; font-weight: 600; font-variant-numeric: tabular-nums; }
.ring-copy b small { margin-left: 3px; font-size: 0.52em; font-weight: 400; color: var(--text-3); letter-spacing: 0; }
.ring-copy span { display: block; margin-top: 3px; font-size: 10px; color: var(--text-3); line-height: 1.2; }

/* ---------- 通用块标题 ---------- */
.sec-title { font-family: var(--font-display); font-weight: 400; font-size: 19px; line-height: 1.3; letter-spacing: 0; }
.sec-count { margin-left: 8px; font-family: var(--font-mono); font-size: 11px; font-weight: 400; letter-spacing: 0.02em; color: var(--text-3); }
.sec-sub { margin: 3px 0 0; font-size: 12px; color: var(--text-3); line-height: 1.5; }
.sec-sub b { color: var(--text); font-weight: 600; }

.home-row { display: grid; gap: 16px; align-items: stretch; }
.home-row.a { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); }
.home-row.b { grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr); }

/* ---------- 近 14 天趋势 ---------- */
.trend-card { display: flex; flex-direction: column; }
.trend-head { margin-bottom: 8px; }
.tb-key {
  flex: 0 0 auto; display: inline-flex; align-items: center; gap: 6px;
  font-family: var(--font-mono); font-size: 10.5px; color: var(--text-3); white-space: nowrap;
}
.tb-key i { width: 18px; height: 0; border-top: 1px dashed color-mix(in srgb, var(--amber) 80%, transparent); }

/* ---------- 薄弱考点 ---------- */
.weak-card { display: flex; flex-direction: column; }
.weak-list { display: flex; flex-direction: column; gap: 2px; margin-bottom: 12px; }
.weak-row {
  display: flex; align-items: flex-start; gap: 12px;
  padding: 10px 8px; margin: 0 -8px; border-radius: 10px; color: inherit;
  transition: background 0.15s var(--ease);
}
body:not(.ink-pen-lock) .weak-row:hover { background: var(--bg-2); color: inherit; }
.weak-tag {
  flex: 0 0 auto; width: 36px; height: 36px; border-radius: 10px;
  display: grid; place-items: center;
  font-family: var(--font-mono); font-size: 10.5px; font-weight: 500; letter-spacing: 0.02em;
  color: var(--sub);
  background: color-mix(in srgb, var(--sub) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--sub) 26%, transparent);
}
.weak-main { flex: 1; min-width: 0; }
.weak-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.weak-title { font-size: 14px; font-weight: 500; color: var(--text); line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.weak-pct { flex: 0 0 auto; font-family: var(--font-mono); font-size: 12px; line-height: 1.5; }
.weak-pct.rose { color: var(--rose-ink); }
.weak-pct.amber { color: var(--amber-ink); }
.weak-pct.mint { color: var(--mint-ink); }
.weak-pct.muted { color: var(--text-3); }
.weak-bar { height: 5px; margin-top: 8px; border-radius: 999px; background: var(--line); overflow: hidden; }
.weak-bar i { display: block; height: 100%; border-radius: inherit; background: var(--text-3); transition: width 0.32s var(--ease); }
.weak-bar i.rose { background: var(--rose); }
.weak-bar i.amber { background: var(--amber); }
.weak-bar i.mint { background: var(--mint); }
.weak-reason { margin-top: 6px; font-size: 11.5px; color: var(--text-3); line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.weak-more { margin-top: auto; width: 100%; }
.weak-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 12px 0; text-align: center; }

/* ---------- 今日任务 ---------- */
.tasks-card { display: flex; flex-direction: column; }
.task-list { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; margin: 4px 0 12px; }
.task-item { display: flex; align-items: center; gap: 10px; }
.task-icon {
  flex: 0 0 auto; width: 30px; height: 30px; border-radius: 9px;
  display: grid; place-items: center; color: var(--text-2);
  background: var(--bg-2); border: 1px solid var(--line);
}
.task-body { flex: 1; min-width: 0; }
.task-line { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.task-title { font-size: 13px; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.task-item .btn-sm { flex: 0 0 auto; min-width: 56px; height: 30px; padding: 0 10px; font-size: 12.5px; border-radius: 8px; }
.task-done { flex: 0 0 auto; width: 56px; display: inline-flex; align-items: center; justify-content: center; gap: 3px; font-size: 12px; color: var(--text-3); }
.task-done svg { color: var(--mint-ink); }
.btn-claim {
  color: var(--amber-ink); border: 1px solid color-mix(in srgb, var(--amber) 52%, transparent);
  background: color-mix(in srgb, var(--amber) 8%, transparent);
}
body:not(.ink-pen-lock) .btn-claim:hover { background: color-mix(in srgb, var(--amber) 16%, transparent); color: var(--amber-ink); }
.task-more { margin-top: auto; align-self: flex-start; }

/* ---------- 学习热力 ---------- */
.heat-card { display: flex; flex-direction: column; }
.heat-card .card-head { margin-bottom: 12px; }

/* ---------- 新用户三步 ---------- */
.onb-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.onb-steps { list-style: none; margin: 14px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.onb-steps li {
  display: flex; gap: 12px; padding: 14px;
  border: 1px dashed var(--line-strong); border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--bg-0) 60%, transparent);
}
.onb-no { flex: 0 0 auto; font-family: var(--font-mono); font-size: 15px; line-height: 1.3; color: var(--mint-ink); }
.onb-steps b { display: block; font-size: 14px; line-height: 1.5; }
.onb-steps p { margin: 3px 0 0; font-size: 12px; color: var(--text-3); line-height: 1.6; }

/* ---------- 响应式 ---------- */
@media (max-width: 1000px) {
  .home-row.a, .home-row.b { grid-template-columns: minmax(0, 1fr); }
  .hero { grid-template-columns: minmax(0, 1fr) 300px; }
}
@media (max-width: 900px) {
  .hero { grid-template-columns: minmax(0, 1fr); }
  .hero-side { border-left: 0; border-top: 1px solid var(--line); padding: 18px 20px 20px; }
  .hero-side::before { right: -46px; top: -128px; }
  .hero-progress-row { margin-top: 8px; }
  .onb-steps { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 640px) {
  .home { gap: 12px; }
  .home .card-pad { padding: 16px; }
  .hero-main { padding: 18px 16px 16px; }
  .hero-greet { margin-top: 12px; }
  .hero-title { font-size: 26px; }
  .hero-meta { font-size: 13px; }
  .hero-cta { height: 44px; padding: 0 18px; }
  .hero-side { padding: 16px 16px 18px; }
  .hero-progress-row { gap: 16px; }
  .hero-kpis { gap: 8px; }
  .hero-kpis dd { font-size: 17px; }
  .trend-head { align-items: flex-start; }
  .weak-row { padding: 10px 6px; margin: 0 -6px; }
}
</style>