<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { archive, save } from '../storage/archive.js'
import { useApp } from '../stores/app.js'
import { createSession } from '../stores/practice.js'
import { diagnose, coldStartPath } from '../core/diagnose.js'
import { buildReviewQueue } from '../core/review.js'
import { ensurePeriods, claim } from '../core/tasks.js'
import { questionById, subjectMap, paperById, loadPaperQuestions, loadBookQuestions } from '../data/index.js'
import { dayKey, relativeDay } from '../core/time.js'
import { answeredCountOf } from '../core/answers.js'
import { toast } from '../core/toast.js'
import { POINTS } from '../core/config.js'
import AppIcon from '../components/AppIcon.vue'
import Heatmap from '../components/Heatmap.vue'
import ProgressRing from '../components/ProgressRing.vue'
import AnimatedNumber from '../components/AnimatedNumber.vue'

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
const todayPct = computed(() => Math.min(100, Math.round((today.value.answered / 20) * 100)))
const todayPoints = computed(() => {
  const dp = archive.profile.dailyPoints
  return dp?.date === dayKey() ? dp.value || 0 : 0
})

function spread(list, n = 4) {
  if (list.length <= n) return list
  const step = (list.length - 1) / (n - 1)
  return Array.from({ length: n }, (_, i) => list[Math.round(i * step)])
}

const weakItems = computed(() => {
  const d = weak.value
  if (d.coldStart) {
    const path = coldStartPath().map(x => ({ knowledge: x.knowledge, mastery: { mastery: null, label: '未练' }, reasons: x.reason, pool: 1 }))
    return spread(path, 4)
  }
  return spread(d.items, 4)
})

const weakEmpty = computed(() => !weak.value.coldStart && !weak.value.items.length)


function start(subjects, count = 10, mode = 'mock') {
  const s = createSession({ subjects, count, mode, durationMin: 0 })
  if (s) router.push(`/practice/session/${s.id}`)
}

function startWeak(knowledgeIds) {
  const s = createSession({
    mode: 'weak', subjects: archive.settings.subjects, count: 8,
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
  <div class="page">
    <section class="home-hero card">
      <div class="hh-main">
        <div class="eyebrow">TODAY · {{ dayKey() }}</div>
        <h1 class="hh-title">{{ greeting }}，今天补哪一块</h1>
        <div class="head-meta">
          <span class="chip flame"><AppIcon name="flame" :size="12" /> {{ archive.profile.streak.current }} 天</span>
          <span class="chip">{{ archive.profile.totals.answered }} 题</span>
        </div>
        <div class="row hh-actions">
          <router-link v-if="!isNewbie" to="/practice" class="btn btn-ghost"><AppIcon name="play" :size="15" /> 开始练习</router-link>
          <router-link to="/knowledge" class="btn btn-ghost"><AppIcon name="search" :size="15" /> 查知识点</router-link>
        </div>
      </div>
      <div class="hh-ring">
        <ProgressRing :value="todayPct" :size="104" :stroke="5" gradient />
        <span class="tiny dim">今日目标 20 题</span>
      </div>
    </section>

    <div class="home-stats">
      <div class="card card-pad stat-main">
        <div class="card-label">今日题量</div>
        <div class="stat-row"><b class="display display-lg"><AnimatedNumber :value="today.answered" /></b><span class="dim tiny">题</span></div>
        <div class="bar thin mt-8"><i :style="{ width: todayPct + '%' }" /></div>
      </div>
      <div class="card card-pad stat-side">
        <div class="card-label">今日正确率</div>
        <div class="stat-row">
          <b class="display">{{ today.answered ? today.accuracy : '—' }}</b><span v-if="today.answered" class="dim tiny">%</span>
        </div>
        <div class="tiny dim mt-8 stat-detail">{{ today.correct }} / {{ today.answered }}</div>
      </div>
      <div class="card card-pad stat-side">
        <div class="card-label">本日积分</div>
        <div class="stat-row"><b class="display"><AnimatedNumber :value="todayPoints" /></b><span class="dim tiny">/ {{ POINTS.dailyCap }}</span></div>
        <div class="bar thin amber mt-8"><i :style="{ width: Math.min(100, todayPoints / POINTS.dailyCap * 100) + '%' }" /></div>
      </div>
    </div>

    <section v-if="isNewbie" class="card card-pad onboard">
      <div class="card-label">新手上路</div>
      <div class="onboard-steps">
        <div class="ob-step">
          <span class="ob-no mono">01</span>
          <div><b>选科目</b><p class="tiny dim">默认 408 四科，可在练习中心按目标院校增减。</p></div>
        </div>
        <div class="ob-step">
          <span class="ob-no mono">02</span>
          <div><b>练 10 题摸底</b><p class="tiny dim">不限时，交卷即出分，错题自动进错题本。</p></div>
        </div>
        <div class="ob-step">
          <span class="ob-no mono">03</span>
          <div><b>复盘与定向补弱</b><p class="tiny dim">逐题复盘，再按薄弱考点练专项。</p></div>
        </div>
      </div>
    </section>

    <div class="grid g-main">
      <div class="stack">
        <section class="card card-pad focus-card">
          <div class="spread">
            <div class="card-label">今日主线</div>
            <span v-if="draftInfo" class="chip amber">草稿未交卷</span>
            <span v-else-if="reviewQueue.length" class="chip mint">{{ reviewQueue.length }} 道待复习</span>
            <span v-else-if="lastSession" class="chip">最近一次 · {{ relativeDay(lastSession.endedAt) }}</span>
          </div>
          <template v-if="draftInfo">
            <h2 class="focus-title">{{ shortTitle(draftInfo) }}</h2>
            <div class="row tiny dim" style="margin: 8px 0 14px">
              <span>{{ draftInfo.answered }} / {{ draftInfo.qids.length }} 题已答</span>
              <span>·</span>
              <span>{{ subjectMap[draftInfo.subjects?.[0]]?.name || '综合' }}</span>
              <span v-if="draftInfo.durationMin">· 限时 {{ draftInfo.durationMin }} 分钟</span>
            </div>
            <div class="bar" style="margin-bottom: 16px"><i :style="{ width: (draftInfo.answered / draftInfo.qids.length * 100) + '%' }" /></div>
            <div class="row focus-actions">
              <button class="btn btn-primary" @click="resume">继续上次 →</button>
              <button v-if="reviewQueue.length" class="btn btn-text" @click="startReview">或做今日复习</button>
            </div>
          </template>
          <template v-else-if="reviewQueue.length">
            <h2 class="focus-title">今日复习</h2>
            <div class="tiny dim" style="line-height: 1.8">错题优先，再按薄弱考点补齐，先把该还的账还掉。</div>
            <div class="row focus-actions">
              <button class="btn btn-primary" @click="startReview">
                <AppIcon name="repeat" :size="14" /> 开始今日复习
              </button>
              <router-link to="/mistakes" class="btn btn-text">错题本 →</router-link>
            </div>
          </template>
          <template v-else-if="lastSession">
            <h2 class="focus-title">{{ lastSession.count }} 题 · 正确率 {{ lastSession.accuracy }}%</h2>
            <div class="row tiny dim" style="margin: 8px 0 14px">
              <span>{{ lastSession.correct }} / {{ lastSession.count }} 正确</span>
              <span>·</span>
              <span>{{ Math.round(lastSession.durationSec / 60) }} 分钟</span>
              <span>·</span>
              <span>{{ lastSession.subjects.map(s => subjectMap[s]?.short).join(' / ') }}</span>
            </div>
            <div class="row focus-actions">
              <button class="btn btn-primary" @click="start(archive.settings.subjects, 10)">再练 10 题</button>
              <router-link :to="`/practice/result/${lastSession.id}`" class="btn btn-text">看复盘 →</router-link>
            </div>
          </template>
          <template v-else>
            <h2 class="focus-title">从一套摸底开始</h2>
            <div class="tiny dim" style="line-height: 1.8">先做 10 题看看底子，后面会按薄弱点帮你排复习。</div>
            <div class="row focus-actions">
              <button class="btn btn-primary" @click="start(archive.settings.subjects, 10)">开始摸底 10 题</button>
            </div>
          </template>
        </section>
      </div>

      <div class="stack">
        <section class="card card-pad">
          <div class="spread">
            <div class="card-label">今日任务</div>
            <span class="tiny dim">{{ app.claimedCount('daily') }} / 4</span>
          </div>
          <div class="task-list">
            <div v-for="t in tasks.daily" :key="t.def.id" class="task-item">
              <div class="task-icon"><AppIcon :name="t.def.icon" :size="16" /></div>
              <div class="task-body">
                <div class="spread" style="gap: 6px">
                  <span class="task-title">{{ t.def.title }}</span>
                  <span class="mono tiny dim">{{ t.state.progress }}/{{ t.def.target }}</span>
                </div>
                <div class="bar thin" style="margin-top: 6px">
                  <i :style="{ width: Math.min(100, t.state.progress / t.def.target * 100) + '%' }" />
                </div>
              </div>
              <button
                class="btn btn-sm" :class="t.state.claimed ? 'btn-text' : t.state.progress >= t.def.target ? 'btn-claim' : 'btn-ghost'"
                :disabled="t.state.claimed || t.state.progress < t.def.target"
                @click="claimTask(t.def.id)"
              >
                {{ t.state.claimed ? '已领' : `+${t.def.reward}` }}
              </button>
            </div>
          </div>
          <router-link to="/tasks" class="btn btn-text btn-sm" style="margin-top: 10px">全部任务与成就 →</router-link>
        </section>
      </div>
    </div>

    <section v-if="!isNewbie" class="card card-pad" style="margin-top: 16px">
      <div class="spread" style="margin-bottom: 4px">
        <div>
          <div class="card-label">薄弱考点</div>
          <h2 style="font-size: 18px">今日优先四块</h2>
        </div>
        <router-link to="/stats" class="btn btn-text btn-sm">完整诊断 →</router-link>
      </div>

      <div v-if="weakItems.length" class="weak-list">
        <div v-for="w in weakItems" :key="w.knowledge.id" class="weak-row">
          <div class="weak-main">
            <div class="row" style="gap: 8px">
              <span class="chip sub-chip" :style="{ '--sub': `var(--sub-${w.knowledge.subject})` }">
                <span class="dot" />{{ subjectMap[w.knowledge.subject]?.short }}
              </span>
              <router-link :to="`/knowledge/${w.knowledge.id}`" class="weak-title">{{ w.knowledge.title }}</router-link>
            </div>
            <div class="row reasons">
              <span v-for="(r, i) in w.reasons.slice(0, 2)" :key="i" class="tiny dim">{{ r }}</span>
            </div>
          </div>
          <div class="weak-side">
            <ProgressRing
              :value="w.mastery.mastery" :size="52" :stroke="3"
              :color="w.mastery.mastery == null ? 'sky' : w.mastery.mastery < 45 ? 'rose' : w.mastery.mastery < 75 ? 'amber' : 'mint'"
            />
            <button class="btn btn-ghost btn-sm" @click="startWeak([w.knowledge.id])">练 8 题</button>
          </div>
        </div>
      </div>
      <div v-else-if="weakEmpty" class="empty" style="padding: 24px 0">
        <h4>暂无薄弱点</h4>
        <button class="btn btn-ghost btn-sm" @click="start(archive.settings.subjects, 10)">挑战 10 题</button>
      </div>
      <div v-else class="tiny dim" style="padding: 20px 0">正在计算诊断结果…</div>
    </section>

    <section class="card card-pad" style="margin-top: 16px">
      <div class="spread" style="margin-bottom: 14px">
        <div>
          <h2 style="font-size: 18px">近 12 周学习热力</h2>
        </div>
        <router-link to="/stats" class="btn btn-text btn-sm">统计详情 →</router-link>
      </div>
      <Heatmap :columns="app.heatmap(12).columns" />
    </section>

  </div>
</template>

<style scoped>
.home-hero {
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
  padding: 24px 26px; margin-bottom: 16px;
  background: var(--grad-hero), var(--bg-1);
  box-shadow: var(--elev-1);
}
.hh-main { min-width: 0; }
.hh-title { font-family: var(--font-display); font-weight: 400; font-size: clamp(24px, 3.4vw, 36px); line-height: 1.25; letter-spacing: 0; }
.hh-actions { margin-top: 14px; }
.hh-ring { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 0 0 auto; }
.home-stats { display: grid; grid-template-columns: 1.45fr 1fr; grid-template-rows: auto auto; gap: 12px; margin-bottom: 16px; }
.stat-main { grid-row: 1 / span 2; display: flex; flex-direction: column; justify-content: space-between; }
.stat-side { display: flex; flex-direction: column; justify-content: center; }
.display-lg { font-size: 46px; line-height: 1; }
.head-meta { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.chip.flame { color: var(--amber-ink); border-color: color-mix(in srgb, var(--amber) 30%, var(--line)); }
.stat-row { display: flex; align-items: baseline; gap: 6px; margin-top: 4px; }
.display { font-family: var(--font-display); font-weight: 400; font-size: 32px; line-height: 1.1; font-variant-numeric: tabular-nums; }
.focus-card { background: linear-gradient(150deg, var(--bg-1), color-mix(in srgb, var(--mint) 5%, var(--bg-1))); }
.focus-title { font-size: 20px; margin-top: 8px; font-family: var(--font-display); font-weight: 400; }
.focus-actions { margin-top: 14px; flex-wrap: wrap; gap: 8px; }
.btn-claim {
  color: var(--amber-ink); border: 1px solid color-mix(in srgb, var(--amber) 52%, transparent);
  background: color-mix(in srgb, var(--amber) 8%, transparent);
}
.btn-claim:hover { background: color-mix(in srgb, var(--amber) 16%, transparent); color: var(--amber-ink); }
.weak-list { display: flex; flex-direction: column; }
.weak-row { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px dashed var(--line); }
.weak-row:last-child { border-bottom: 0; padding-bottom: 0; }
.weak-row:first-child { padding-top: 10px; }
.weak-main { flex: 1; min-width: 0; }
.weak-title { font-size: 15px; color: var(--text); font-weight: 500; }
body:not(.ink-pen-lock) .weak-title:hover { color: var(--mint-ink); }
.reasons { margin-top: 5px; gap: 10px; }
.reasons span::before { content: '·'; margin-right: 6px; color: var(--text-3); }
.weak-side { display: flex; align-items: center; gap: 10px; }
.task-list { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.task-item { display: flex; align-items: center; gap: 10px; }
.task-icon { width: 30px; height: 30px; border-radius: 10px; background: var(--bg-2); display: grid; place-items: center; color: var(--text-2); flex: 0 0 auto; }
.task-body { flex: 1; min-width: 0; }
.task-title { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.level-badge { width: 48px; height: 48px; border-radius: 10px; border: 1px solid var(--line-strong); display: grid; place-items: center; font-family: var(--font-mono); font-size: 12px; color: var(--mint-ink); background: var(--bg-2); }
.onboard { margin-bottom: 16px; }
.onboard-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 10px; }
.ob-step { display: flex; gap: 10px; padding: 12px; border: 1px dashed var(--line); border-radius: var(--radius-sm); background: var(--bg-0); }
.ob-no { font-size: 16px; color: var(--mint-ink); line-height: 1.2; }
.ob-step b { font-size: 14px; }
.ob-step p { margin: 4px 0 0; line-height: 1.65; }
@media (max-width: 900px) {
  .onboard-steps { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .home-hero { padding: 16px 16px; gap: 12px; }
  .hh-ring { display: none; }
  .hh-title { font-size: 23px; }
  .home-stats { grid-template-columns: minmax(0, 1fr); }
  .stat-main { grid-row: auto; }
  .home-stats .card { padding: 12px 13px; }
  .home-stats .display { font-size: 26px; }
  .home-stats .display-lg { font-size: 34px; }
  .home-stats .card-label { font-size: 10px; letter-spacing: .1em; }
  .home-stats .stat-row { margin-top: 2px; }
  .home-stats .bar, .home-stats .stat-detail { display: none; }
  .home-stats .card { min-height: 86px; }
  .focus-card { padding: 14px; }
  .focus-title { font-size: 17px; margin-top: 6px; line-height: 1.35; }
  .focus-card .bar { margin-bottom: 12px !important; }
  .focus-card .btn { padding: 7px 12px; }
}
</style>

