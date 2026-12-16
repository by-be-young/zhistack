<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { archive } from '../storage/archive.js'
import { loadLastResult, createSession } from '../stores/practice.js'
import { questionById, subjectMap, loadPaperQuestions, loadBookQuestions } from '../data/index.js'
import { subjectBreakdown } from '../core/grade.js'
import { secondsToClock } from '../core/time.js'
import { hasAnswer } from '../core/answers.js'
import QuestionCard from '../components/QuestionCard.vue'
import AppIcon from '../components/AppIcon.vue'
import EmptyState from '../components/EmptyState.vue'
import SkeletonBlock from '../components/SkeletonBlock.vue'
import ProgressRing from '../components/ProgressRing.vue'
import AnimatedNumber from '../components/AnimatedNumber.vue'

const route = useRoute()
const router = useRouter()
const ready = ref(false)

const full = computed(() => {
  const r = loadLastResult()
  return r && r.id === route.params.sid ? r : null
})
const summary = computed(() => archive.sessions.find(x => x.id === route.params.sid) || null)
const totalGained = computed(() => (full.value?.summary?.gained || 0) + (full.value?.summary?.bonus || 0))
const graded = computed(() => full.value?.graded || null)
const breakdown = computed(() => graded.value ? subjectBreakdown(graded.value.items) : {})

const itemAnswered = i => i.answered ?? (i.type === 'subjective' ? hasAnswer(i.text) : hasAnswer(i.keys))
const answeredWrongItems = computed(() => (graded.value?.items || []).filter(i => itemAnswered(i) && i.type !== 'subjective' && !i.correct))
const unansweredItems = computed(() => (graded.value?.items || []).filter(i => !itemAnswered(i)))
const scored = computed(() => full.value?.graded?.score ?? summary.value?.score ?? 0)
const rawPoints = computed(() => full.value?.graded?.rawPoints ?? summary.value?.rawPoints ?? null)
const totalPoints = computed(() => full.value?.graded?.totalPoints ?? summary.value?.totalPoints ?? null)
const isPaper = computed(() => !!(full.value?.paperId || summary.value?.paperId))
const accuracy = computed(() => graded.value?.accuracy ?? summary.value?.accuracy ?? 0)
const accTone = computed(() => (accuracy.value >= 85 ? 'mint' : accuracy.value >= 60 ? 'amber' : 'rose'))
const verdictIcon = computed(() => (accuracy.value >= 85 ? 'sparkle' : accuracy.value >= 60 ? 'target' : 'alert'))
const duration = computed(() => {
  const sec = full.value?.durationSecUsed ?? summary.value?.durationSec ?? 0
  return secondsToClock(sec)
})

const reviewFilter = ref('all')
const openMap = ref({})

const reviewTabs = computed(() => {
  const list = []
  if (answeredWrongItems.value.length) list.push({ id: 'wrong', label: '错题', n: answeredWrongItems.value.length })
  if (unansweredItems.value.length) list.push({ id: 'unanswered', label: '未答', n: unansweredItems.value.length })
  list.push({ id: 'all', label: '全部', n: graded.value?.items?.length || 0 })
  return list
})

const filteredReview = computed(() => {
  const list = (graded.value?.items || []).map((it, idx) => ({ it, idx }))
  if (reviewFilter.value === 'wrong') return list.filter(({ it }) => itemAnswered(it) && it.type !== 'subjective' && !it.correct)
  if (reviewFilter.value === 'unanswered') return list.filter(({ it }) => !itemAnswered(it))
  return list
})

function resetOpen() {
  const m = {}
  // 错题 / 未答题少且必须看，默认展开；「全部」默认折叠成摘要行，避免长页面
  if (reviewFilter.value !== 'all') filteredReview.value.forEach(({ it }) => { m[it.qid] = true })
  openMap.value = m
}
watch(reviewFilter, resetOpen)

function toggleOpen(qid) {
  openMap.value = { ...openMap.value, [qid]: !openMap.value[qid] }
}

const allOpen = computed(() => filteredReview.value.length > 0 && filteredReview.value.every(({ it }) => openMap.value[it.qid]))
function toggleAll() {
  const m = {}
  if (!allOpen.value) filteredReview.value.forEach(({ it }) => { m[it.qid] = true })
  openMap.value = m
}

function itemStatus(it) {
  if (!itemAnswered(it)) return { text: '未答', cls: 'amber' }
  if (it.type === 'subjective') {
    const pct = Math.round((it.selfRatio ?? 0) * 100)
    return { text: `自评 ${pct}%`, cls: pct >= 60 ? 'mint' : 'rose' }
  }
  return it.correct ? { text: '答对', cls: 'mint' } : { text: '答错', cls: 'rose' }
}
function stemBrief(it) {
  const stem = String(questionById[it.qid]?.stem || '').replace(/!\[[^\]]*\]\([^)]*\)/g, '[图]').replace(/\s+/g, ' ').trim()
  return stem.length > 60 ? stem.slice(0, 60) + '…' : stem
}

async function retry(medium, qids, title) {
  if (!qids.length) return
  await ensureLoaded(qids)
  const s = createSession({
    mode: medium,
    subjects: [...new Set(qids.map(id => questionById[id]?.subject).filter(Boolean))],
    count: qids.length, questionIds: qids, title
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

/** 复盘重练可能同时含原卷题与书库题，两处题库都按需补载。 */
async function ensureLoaded(qids) {
  if (qids.some(id => !questionById[id])) {
    try { await loadPaperQuestions() } catch (e) { /* 继续试书库题 */ }
  }
  if (qids.some(id => !questionById[id])) {
    try { await loadBookQuestions() } catch (e) { /* 缺失的题目会显示为空卡 */ }
  }
}

function retryWrong() {
  retry('mistake', answeredWrongItems.value.map(i => i.qid), '错题重练')
}

function retryUnanswered() {
  retry('review', unansweredItems.value.map(i => i.qid), '重练未答')
}

function summaryText() {
  const g = graded.value
  if (!g) return ''
  if (accuracy.value >= 85) return '这一套的状态很稳，错题质量比数量更值得看。'
  if (accuracy.value >= 60) return '基础题站住了，接下来重点处理下面标红的考点。'
  return '先别急着加量，把错题涉及的知识点各回看一遍再练。'
}

onMounted(async () => {
  const items = full.value?.graded?.items || []
  await ensureLoaded(items.map(i => i.qid))
  ready.value = true
  const w = answeredWrongItems.value.length
  const u = unansweredItems.value.length
  reviewFilter.value = w ? 'wrong' : u ? 'unanswered' : 'all'
  resetOpen()
})
</script>

<template>
  <div class="page result-page" v-if="ready && (summary || full)">
    <div class="page-head">
      <div>
        <div class="eyebrow">RESULT · {{ (summary?.mode || 'practice').toUpperCase() }}</div>
        <h1 class="page-title">{{ summary?.title || '练习复盘' }}</h1>
        <div class="head-stats">
          <span><b>{{ summary?.count }}</b> 题</span>
          <span>用时 {{ duration }}</span>
          <span>{{ summary?.subjects?.map(x => subjectMap[x]?.short).join(' / ') }}</span>
          <span v-if="isPaper">自评计分</span>
        </div>
      </div>
      <div style="flex: 1" />
      <div class="row">
        <router-link :to="isPaper ? '/papers' : '/practice'" class="btn btn-ghost">{{ isPaper ? '再选一套' : '再练一套' }}</router-link>
        <button v-if="answeredWrongItems.length" class="btn btn-primary" @click="retryWrong">
          <AppIcon name="alert" :size="14" /> 重练错题 {{ answeredWrongItems.length }}
        </button>
        <button v-if="unansweredItems.length" class="btn btn-ghost" @click="retryUnanswered">
          <AppIcon name="grid" :size="14" /> 重练未答 {{ unansweredItems.length }}
        </button>
      </div>
    </div>

    <section class="hero card" :style="{ '--hero-tone': `var(--${accTone})` }">
      <div class="hero-score">
        <div class="hero-ring">
          <ProgressRing :value="accuracy" :size="146" :stroke="5" :color="accTone" gradient hide-value>
            <div class="mono tiny dim">{{ isPaper ? '卷面得分' : '得分' }}</div>
            <div class="score-num">{{ isPaper ? rawPoints : scored }}</div>
            <div class="tiny dim">{{ isPaper ? `/ ${totalPoints} 分 · 折合 ${scored}%` : '满分 100' }}</div>
          </ProgressRing>
          <div v-if="accuracy >= 85" class="sparks" aria-hidden="true">
            <i v-for="n in 10" :key="n" :style="{ '--a': (n * 36) + 'deg', '--d': (58 + (n % 3) * 12) + 'px' }" />
          </div>
        </div>
      </div>
      <div class="hero-stats">
        <div class="hs">
          <span class="mono tiny dim">正确率</span>
          <b>{{ accuracy }}%</b>
        </div>
        <div class="hs">
          <span class="mono tiny dim">正确题</span>
          <b>{{ graded?.correctCount ?? summary?.correct }}<small>/ {{ summary?.count }}</small></b>
        </div>
        <div class="hs">
          <span class="mono tiny dim">未答</span>
          <b>{{ (graded?.total ?? summary?.count ?? 0) - (graded?.answered ?? summary?.answered ?? summary?.count ?? 0) }}</b>
        </div>
        <div class="hs" v-if="full?.summary">
          <span class="mono tiny dim">本次积分</span>
          <b style="color: var(--amber-ink)">+<AnimatedNumber :value="totalGained" /></b>
        </div>
        <div class="hs" v-if="full?.summary?.streak?.isNew">
          <span class="mono tiny dim">连续</span>
          <b style="color: var(--mint-ink)">{{ full.summary.streak.current }} 天</b>
        </div>
      </div>
    </section>

    <div class="verdict-card card" :class="accTone">
      <span class="vc-ico"><AppIcon :name="verdictIcon" :size="16" /></span>
      <p>{{ summaryText() }}</p>
    </div>

    <div v-if="graded" class="grid g-2" style="margin-bottom: 16px">
      <section class="card card-pad">
        <div class="card-label">按科目</div>
        <div class="subject-bars">
          <div v-for="(v, sid) in breakdown" :key="sid" class="sb">
            <div class="spread tiny">
              <span>{{ subjectMap[sid]?.short }}</span>
              <span class="mono">{{ v.correct }}/{{ v.total }}</span>
            </div>
            <div class="bar thin"><i :style="{ width: (v.correct / v.total * 100) + '%', background: `var(--sub-${sid})` }" /></div>
          </div>
        </div>
      </section>
      <section class="card card-pad">
        <div class="card-label">本次奖励</div>
        <div v-if="full?.summary" class="reward-list">
          <div class="tiny dim">答题 +{{ full.summary.gained }} 积分（含题目、会话、错题出本与打卡里程碑）<span v-if="full.summary.bonus"> · 成就 +{{ full.summary.bonus }}</span></div>
          <div v-for="a in full.summary.unlocked?.slice(0, 3)" :key="a.id || a" class="chip lilac">{{ a.title || a }}</div>
          <div v-if="full.summary.newMistakes?.length" class="tiny" style="color: var(--rose-ink)">
            新增 {{ full.summary.newMistakes.length }} 道错题，已进入错题本
          </div>
          <div v-if="full.summary.cleared?.length" class="tiny" style="color: var(--mint-ink)">
            {{ full.summary.cleared.length }} 道错题连续答对两次，已出本
          </div>
        </div>
        <div v-else class="tiny dim">本次为历史记录，仅保留摘要。</div>
      </section>
    </div>

    <section v-if="graded" class="card card-pad">
      <div class="spread" style="margin-bottom: 10px">
        <div>
          <h2 style="font-size: 18px">逐题复盘</h2>
        </div>
        <span class="tiny dim">共 {{ graded.items.length }} 题 · 含答案与解析</span>
      </div>
      <div class="review-tabs" role="tablist" aria-label="复盘筛选">
        <button
          v-for="t in reviewTabs" :key="t.id" role="tab"
          class="chip clickable" :class="{ active: reviewFilter === t.id }"
          :aria-selected="reviewFilter === t.id"
          @click="reviewFilter = t.id"
        >{{ t.label }} {{ t.n }}</button>
        <div style="flex: 1" />
        <button v-if="reviewFilter !== 'all' && filteredReview.length > 1" class="btn btn-text btn-sm" @click="toggleAll">
          {{ allOpen ? '全部收起' : '全部展开' }}
        </button>
      </div>
      <div v-if="unansweredItems.length && reviewFilter !== 'unanswered'" class="review-unanswered tiny dim">
        本次有 {{ unansweredItems.length }} 道未答，按 0 分计，不进入错题本。
        <button class="btn btn-text btn-sm" @click="retryUnanswered">重练未答</button>
      </div>
      <div class="review-list">
        <div v-for="{ it, idx } in filteredReview" :key="it.qid" class="review-item">
          <button class="review-head" :aria-expanded="!!openMap[it.qid]" @click="toggleOpen(it.qid)">
            <span class="mono tiny dim">#{{ idx + 1 }}</span>
            <span class="chip" :class="itemStatus(it).cls">{{ itemStatus(it).text }}</span>
            <span class="rh-stem">{{ stemBrief(it) }}</span>
            <AppIcon name="chevron-down" :size="15" class="rh-chev" :class="{ open: openMap[it.qid] }" />
          </button>
          <QuestionCard
            v-if="openMap[it.qid]"
            :q="questionById[it.qid]" :selected="it.type === 'subjective' ? it.text : it.keys" show-result :result="it" :index="idx" :total="graded.total"
          />
        </div>
        <div v-if="!filteredReview.length" class="tiny dim" style="padding: 18px 4px; text-align: center">这一类没有题目。</div>
      </div>
    </section>

    <section v-else class="card card-pad">
      <EmptyState icon="info" title="仅保留本次摘要" text="逐题复盘随下一次交卷覆盖。若需长期复盘，可在错题本中查看。" />
    </section>
  </div>
  <div v-else-if="!ready" class="page">
    <div class="card card-pad"><SkeletonBlock :lines="6" tall /></div>
  </div>
  <div v-else class="page">
    <EmptyState icon="alert" title="找不到这次练习" text="可能已被清理，或链接不完整。">
      <router-link to="/practice" class="btn btn-primary btn-sm">回到练习中心</router-link>
    </EmptyState>
  </div>
</template>

<style scoped>
.hero {
  display: flex; align-items: stretch; padding: 0; overflow: hidden;
  background: linear-gradient(125deg, color-mix(in srgb, var(--hero-tone, var(--mint)) 11%, var(--bg-1)), var(--bg-1) 62%);
}
.hero-score { padding: 22px 28px; border-right: 1px dashed var(--line); text-align: center; min-width: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.hero-ring { position: relative; display: inline-grid; place-items: center; }
.score-num { font-family: var(--font-display); font-size: 42px; line-height: 1.05; margin: 2px 0; font-variant-numeric: tabular-nums; }
.sparks { position: absolute; inset: 0; pointer-events: none; }
.sparks i {
  position: absolute; left: 50%; top: 50%; width: 5px; height: 5px; border-radius: 50%;
  background: var(--amber); opacity: 0; transform: translate(-50%, -50%);
  animation: spark 1.1s ease-out 0.15s forwards;
}
@keyframes spark {
  0% { opacity: 1; transform: translate(-50%, -50%) rotate(var(--a)) translateY(0) scale(1); }
  100% { opacity: 0; transform: translate(-50%, -50%) rotate(var(--a)) translateY(calc(-1 * var(--d))) scale(0.4); }
}
.hero-stats { display: flex; flex-wrap: wrap; gap: 34px; align-items: center; padding: 24px 32px; flex: 1; }
.hs { display: flex; flex-direction: column; gap: 4px; }
.hs b { font-size: 22px; font-variant-numeric: tabular-nums; }
.hs small { font-size: 12px; color: var(--text-3); font-weight: 400; }
.verdict-card { display: flex; align-items: center; gap: 10px; padding: 12px 16px; margin: 16px 0 18px; background: var(--surface-1); }
.verdict-card p { margin: 0; font-size: 14px; color: var(--text-2); line-height: 1.7; }
.vc-ico { flex: 0 0 auto; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; background: color-mix(in srgb, var(--tone) 14%, transparent); color: var(--tone); }
.verdict-card.mint { --tone: var(--mint-ink); }
.verdict-card.amber { --tone: var(--amber-ink); }
.verdict-card.rose { --tone: var(--rose-ink); }
.subject-bars { display: flex; flex-direction: column; gap: 14px; margin-top: 12px; }
.reward-list { display: flex; flex-direction: column; gap: 8px; margin-top: 12px; align-items: flex-start; }
.review-list { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
.review-tabs { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 4px; }
.review-item { border: 1px solid var(--line); border-radius: 14px; background: var(--bg-1); overflow: hidden; }
.review-head {
  width: 100%; display: flex; align-items: center; gap: 10px;
  padding: 12px 14px; border: 0; background: transparent; color: var(--text);
  cursor: pointer; text-align: left; font: inherit;
}
.review-head:hover { background: var(--bg-2); }
.rh-stem { flex: 1; min-width: 0; font-size: 13px; color: var(--text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rh-chev { color: var(--text-3); transition: transform .2s var(--ease); flex: 0 0 auto; }
.rh-chev.open { transform: rotate(180deg); }
.review-item :deep(.qcard) { border: 0; border-radius: 0; background: transparent; box-shadow: none; border-top: 1px dashed var(--line); }
.review-item :deep(.qcard:focus-visible) { outline-offset: -2px; }
@media (max-width: 640px) {
  .review-head { padding: 12px; gap: 8px; }
  .rh-stem { font-size: 12.5px; }
}
.review-unanswered { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 10px; padding: 8px 10px; border: 1px dashed var(--line); border-radius: 10px; background: var(--bg-1); }
@media (max-width: 900px) {
  .hero { flex-direction: column; }
  .hero-score { border-right: 0; border-bottom: 1px dashed var(--line); padding: 20px; }
  .hero-stats { padding: 18px 20px; gap: 20px; }
}
</style>
