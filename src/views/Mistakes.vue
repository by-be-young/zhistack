<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { archive, save } from '../storage/archive.js'
import { questionById, subjectMap, subjects, knowledgeById, loadPaperQuestions, loadBookQuestions } from '../data/index.js'
import { createSession } from '../stores/practice.js'
import { relativeDay, nowISO } from '../core/time.js'
import { toast } from '../core/toast.js'
import QuestionCard from '../components/QuestionCard.vue'
import EmptyState from '../components/EmptyState.vue'
import AppIcon from '../components/AppIcon.vue'
import SkeletonBlock from '../components/SkeletonBlock.vue'

const router = useRouter()
const stageTab = ref('open')
const subject = ref('')
const expanded = ref(null)
const ready = ref(false)

onMounted(async () => {
  if (Object.keys(archive.mistakes).some(qid => !questionById[qid])) {
    try { await loadPaperQuestions() } catch (e) { /* 再试书库题 */ }
  }
  if (Object.keys(archive.mistakes).some(qid => !questionById[qid])) {
    try { await loadBookQuestions() } catch (e) { toast('部分题目加载失败', 'warn') }
  }
  ready.value = true
})

/** 错题可能来自原卷或书库，加载失败就提示重试。 */
async function ensureQuestion(qids) {
  if (qids.some(id => !questionById[id])) {
    try { await loadPaperQuestions() } catch (e) { /* 再试书库题 */ }
  }
  if (qids.some(id => !questionById[id])) {
    try { await loadBookQuestions() } catch (e) { return false }
  }
  return qids.every(id => questionById[id])
}

const stageMeta = {
  new: { label: '待重做', color: 'rose' },
  reviewing: { label: '复习中', color: 'amber' },
  mastered: { label: '已出本', color: 'mint' }
}

const all = computed(() => Object.values(archive.mistakes).map(m => ({
  ...m,
  q: ready.value ? questionById[m.qid] : null,
  knowledge: knowledgeById[m.knowledgeId]
})).filter(m => m.q))

const openList = computed(() => all.value.filter(m => m.stage !== 'mastered'))
const masteredList = computed(() => all.value.filter(m => m.stage === 'mastered'))

const list = computed(() => {
  let arr = stageTab.value === 'open' ? openList.value : masteredList.value
  if (subject.value) arr = arr.filter(m => m.q.subject === subject.value)
  return arr.sort((a, b) => new Date(b.lastAt) - new Date(a.lastAt))
})

const counts = computed(() => {
  const c = { open: openList.value.length, mastered: masteredList.value.length }
  for (const m of openList.value) c[m.stage] = (c[m.stage] || 0) + 1
  return c
})

function toggle(qid) {
  expanded.value = expanded.value === qid ? null : qid
}

async function practiceOne(m) {
  if (!questionById[m.qid] && !(await ensureQuestion([m.qid]))) {
    toast('题目加载失败，请重试', 'warn')
    return
  }
  const s = createSession({ mode: 'mistake', subjects: [m.q.subject], count: 1, questionIds: [m.qid], title: '单题重练' })
  if (s) router.push(`/practice/session/${s.id}`)
}

const openForPractice = computed(() => (subject.value ? openList.value.filter(m => m.q.subject === subject.value) : openList.value))

async function practiceAll() {
  const qids = openForPractice.value.map(m => m.qid)
  if (!qids.length) return
  if (!(await ensureQuestion(qids))) { toast('题目加载失败，请重试', 'warn'); return }
  const s = createSession({
    mode: 'mistake', subjects: subject.value ? [subject.value] : archive.settings.subjects,
    count: qids.length, questionIds: qids, title: '错题重练'
  })
  if (s) router.push(`/practice/session/${s.id}`)
}

function markMastered(m) {
  const rec = archive.mistakes[m.qid]
  if (!rec) return
  const prev = { stage: rec.stage, releasedAt: rec.releasedAt, rightStreak: rec.rightStreak }
  rec.stage = 'mastered'
  rec.releasedAt = nowISO()
  rec.rightStreak = Math.max(2, rec.rightStreak || 0)
  archive.profile.clearedCount = (archive.profile.clearedCount || 0) + 1
  save(true)
  toast('已移出练习队列，可在「已出本」里找回', 'info', 6000, {
    label: '撤销',
    fn: () => {
      const r = archive.mistakes[m.qid]
      if (!r) return
      Object.assign(r, prev)
      archive.profile.clearedCount = Math.max(0, (archive.profile.clearedCount || 1) - 1)
      save(true)
    },
  })
}

function restore(m) {
  const rec = archive.mistakes[m.qid]
  if (!rec) return
  rec.stage = 'new'
  rec.rightStreak = 0
  rec.releasedAt = null
  save(true)
  toast('已放回错题队列', 'info')
}

function clearAllMastered() {
  const snapshot = masteredList.value.map(m => [m.qid, { ...archive.mistakes[m.qid] }]).filter(([, r]) => r)
  if (!snapshot.length) return
  for (const [qid] of snapshot) delete archive.mistakes[qid]
  save(true)
  toast(`已清空 ${snapshot.length} 条出本记录`, 'info', 8000, {
    label: '撤销',
    fn: () => {
      for (const [qid, rec] of snapshot) archive.mistakes[qid] = rec
      save(true)
    },
  })
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <div class="eyebrow">MISTAKES</div>
        <h1 class="page-title">错题本</h1>

      </div>
      <div class="spacer" />
      <button class="btn btn-primary" :disabled="!openForPractice.length" @click="practiceAll">
        <AppIcon name="play" :size="14" /> {{ subject ? `练「${subjectMap[subject]?.short}」待清（${openForPractice.length}）` : `练全部待清（${openList.length}）` }}
      </button>
    </div>

    <div class="stat-strip">
      <div class="ss"><span class="mono tiny dim">待重做</span><b>{{ counts.new || 0 }}</b></div>
      <div class="ss"><span class="mono tiny dim">复习中</span><b>{{ counts.reviewing || 0 }}</b></div>
      <div class="ss"><span class="mono tiny dim">已出本</span><b>{{ counts.mastered }}</b></div>
      <div class="ss"><span class="mono tiny dim">累计出本</span><b>{{ archive.profile.clearedCount || 0 }}</b></div>
    </div>

    <div class="row filter-row" style="margin: 14px 0">
      <button class="chip clickable" :class="{ active: stageTab === 'open' }" :aria-pressed="stageTab === 'open'" @click="stageTab = 'open'">待清 {{ counts.open }}</button>
      <button class="chip clickable" :class="{ active: stageTab === 'mastered' }" :aria-pressed="stageTab === 'mastered'" @click="stageTab = 'mastered'">已出本 {{ counts.mastered }}</button>
      <span style="width: 1px; height: 18px; background: var(--line)" />
      <button class="chip clickable" :class="{ active: !subject }" :aria-pressed="!subject" @click="subject = ''">全部科目</button>
      <button
        v-for="s in subjects" :key="s.id"
        class="chip clickable" :class="{ active: subject === s.id }" :aria-pressed="subject === s.id"
        @click="subject = subject === s.id ? '' : s.id"
      >{{ s.short }}</button>
      <div class="spacer" />
      <button v-if="stageTab === 'mastered' && counts.mastered" class="btn btn-text btn-sm" @click="clearAllMastered">清空出本记录</button>
    </div>

    <div v-if="!ready" class="card card-pad"><SkeletonBlock :lines="5" tall /></div>
    <div v-else-if="list.length" class="m-list">
      <article v-for="m in list" :key="m.qid" class="card card-pad m-card">
        <div class="spread" style="gap: 10px">
          <div class="row" style="gap: 8px">
            <span class="chip sub-chip" :style="{ '--sub': `var(--sub-${m.q.subject})` }"><span class="dot" />{{ subjectMap[m.q.subject]?.short }}</span>
            <span class="chip" :class="stageMeta[m.stage]?.color">{{ stageMeta[m.stage]?.label }}</span>
            <span class="mono tiny dim">{{ m.qid.toUpperCase() }}</span>
          </div>
          <div class="tiny dim">错 {{ m.count }} 次 · {{ relativeDay(m.lastAt) }} <span v-if="m.rightStreak">· 连对 {{ m.rightStreak }}/2</span></div>
        </div>

        <div class="m-stem-row">
          <router-link v-if="m.knowledge" :to="`/knowledge/${m.knowledge.id}`" class="tiny m-kn">{{ m.knowledge.title }}</router-link>
          <button class="m-stem" :aria-expanded="expanded === m.qid" @click="toggle(m.qid)">
            <span class="m-stem-text">{{ m.q.stem }}</span>
            <AppIcon name="chevron-down" :size="14" class="m-chev" :class="{ open: expanded === m.qid }" />
          </button>
        </div>

        <div v-if="expanded === m.qid" style="margin-top: 12px">
          <QuestionCard :q="m.q" :selected="m.lastKeys || []" show-result :result="{ keys: m.lastKeys || [], correct: false, answered: true }" />
        </div>

        <div class="m-actions">
          <button class="btn btn-ghost btn-sm" @click="toggle(m.qid)">{{ expanded === m.qid ? '收起复盘' : '展开复盘' }}</button>
          <button class="btn btn-primary btn-sm" @click="practiceOne(m)">再练一次</button>
          <button v-if="m.stage !== 'mastered'" class="btn btn-text btn-sm" @click="markMastered(m)">我记住了</button>
          <button v-else class="btn btn-text btn-sm" @click="restore(m)">放回队列</button>
        </div>
      </article>
    </div>
    <div v-else class="card">
      <EmptyState
        icon="check" :title="stageTab === 'open' ? '错题本已清空' : '还没有出本记录'"
        :text="stageTab === 'open' ? '去练一套。' : '连对两次自动出本。'"
      />
    </div>
  </div>
</template>

<style scoped>
.stat-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.ss { border: 1px solid var(--line); border-radius: 10px; padding: 12px 16px; display: flex; flex-direction: column; gap: 4px; background: var(--bg-1); }
.ss b { font-size: 24px; font-variant-numeric: tabular-nums; }
.m-list { display: flex; flex-direction: column; gap: 10px; }
.m-stem-row { margin-top: 12px; }
.m-kn { display: inline-block; margin-bottom: 6px; color: var(--mint-ink); }
.m-stem {
  width: calc(100% + 16px); margin: 0 -8px; padding: 6px 8px; border: 0; border-radius: 10px;
  display: flex; align-items: flex-start; gap: 8px;
  background: transparent; color: var(--text-2); cursor: pointer; text-align: left;
  font: inherit; font-size: 14px; line-height: 1.7;
}
.m-stem:hover { background: var(--bg-2); color: var(--text); }
.m-stem-text { flex: 1; min-width: 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.m-chev { flex: 0 0 auto; margin-top: 4px; color: var(--text-3); transition: transform .2s var(--ease); }
.m-chev.open { transform: rotate(180deg); }
.m-actions { display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap; }
@media (max-width: 640px) {
  .stat-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .ss { padding: 9px 12px; }
  .ss b { font-size: 20px; }
  .filter-row { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
  .filter-row::-webkit-scrollbar { display: none; }
  .filter-row > * { flex: 0 0 auto; }
  .filter-row > .spacer { display: none; }
  .m-stem { font-size: 13px; }
  .m-actions .btn { flex: 1; justify-content: center; }
}
</style>
