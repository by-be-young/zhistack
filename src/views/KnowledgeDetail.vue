<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { knowledge, knowledgeById, knowledgeByChapter, subjectMap, questionsByKnowledge, books } from '../data/index.js'
import { masteryOf, knowledgeStats, reasonList } from '../core/diagnose.js'
import { archive, save } from '../storage/archive.js'
import { recordKnowledgeView } from '../core/record.js'
import { createSession } from '../stores/practice.js'
import { toast } from '../core/toast.js'
import RichText from '../components/RichText.vue'
import ProgressRing from '../components/ProgressRing.vue'
import AppIcon from '../components/AppIcon.vue'
import EmptyState from '../components/EmptyState.vue'
import { knowledgeNotes } from '../data/knowledge/notes.js'
import { noteById } from '../data/notes/index.js'

const route = useRoute()
const router = useRouter()
const k = computed(() => knowledgeById[route.params.kid])
const m = computed(() => k.value ? masteryOf(archive, k.value.id) : null)
const stats = computed(() => k.value ? knowledgeStats(archive, k.value.id) : null)
const qs = computed(() => k.value ? (questionsByKnowledge[k.value.id] || []) : [])
const related = computed(() => (k.value?.related || []).map(id => knowledgeById[id]).filter(Boolean))
const noteLinks = computed(() => ((k.value && knowledgeNotes[k.value.id]) || []).map(id => noteById[id]).filter(Boolean).slice(0, 3))
const reasons = computed(() => {
  if (!k.value || !m.value) return []
  const open = Object.values(archive.mistakes).filter(x => {
    const q = questionsByKnowledge[k.value.id]?.find(qq => qq.id === x.qid)
    return q && x.stage !== 'mastered'
  }).length
  return reasonList(k.value, stats.value || {}, { ...m.value, pool: qs.value.length, openMistakes: open })
})

const diffText = computed(() => ['', '基础', '进阶', '综合'][k.value?.difficulty] || '基础')

/* ---------- 同科考点顺序（与知识点列表一致的教材顺序） ---------- */
const nav = computed(() => {
  if (!k.value) return { prev: null, next: null, idx: 0, total: 0 }
  const subj = k.value.subject
  const list = []
  const seen = new Set()
  const byGid = (a, b) => a.gid.localeCompare(b.gid, undefined, { numeric: true })
  for (const b of books) {
    if (b.subject !== subj) continue
    for (const ch of b.chapters) {
      for (const id of [ch.id, ...(ch.children || []).map(c => c.id)]) {
        const arr = (knowledgeByChapter[id] || []).slice().sort(byGid)
        for (const item of arr) {
          if (seen.has(item.id)) continue
          seen.add(item.id)
          list.push(item)
        }
      }
    }
  }
  for (const item of knowledge) {
    if (item.subject === subj && !seen.has(item.id)) { seen.add(item.id); list.push(item) }
  }
  const i = list.findIndex(x => x.id === k.value.id)
  return {
    prev: i > 0 ? list[i - 1] : null,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : null,
    idx: i + 1,
    total: list.length
  }
})

/* ---------- 题目展开 / 分页 / 练题数量 ---------- */
const visibleCount = ref(6)
const expanded = ref(new Set())
const practiceCount = ref(10)
const visibleQs = computed(() => qs.value.slice(0, visibleCount.value))

const practiceChoices = computed(() => {
  const total = qs.value.length
  if (!total) return []
  const list = []
  for (const n of [5, 10, 20]) if (n < total) list.push({ n, label: `${n} 题` })
  if (total <= 40) list.push({ n: total, label: total > 20 ? `全部 ${total}` : `${total} 题` })
  return list
})

function resetPracticeCount() {
  const choices = practiceChoices.value
  if (!choices.length) return
  const want = Math.min(10, Math.max(qs.value.length, 1))
  practiceCount.value = choices.some(c => c.n === want) ? want : choices[0].n
}

function resetView() {
  expanded.value = new Set()
  visibleCount.value = 6
  resetPracticeCount()
}

function isQOpen(id) { return expanded.value.has(id) }
function toggleAnswer(id) {
  const s = new Set(expanded.value)
  if (s.has(id)) s.delete(id)
  else s.add(id)
  expanded.value = s
}
const visibleAllOpen = computed(() => visibleQs.value.length > 0 && visibleQs.value.every(q => expanded.value.has(q.id)))
function toggleAllAnswers() {
  const s = new Set(expanded.value)
  if (visibleAllOpen.value) visibleQs.value.forEach(q => s.delete(q.id))
  else visibleQs.value.forEach(q => s.add(q.id))
  expanded.value = s
}

const TYPE_LABEL = { single: '单选', multiple: '多选', judge: '判断' }
const SUBTYPE_LABEL = { essay: '解答/论述', fill: '填空', short: '简答' }
function typeLabel(q) {
  if (TYPE_LABEL[q.type]) return TYPE_LABEL[q.type]
  return SUBTYPE_LABEL[q.subtype] || '主观题'
}
function answerText(q) {
  const arr = Array.isArray(q.answer) ? q.answer : (q.answer ? [q.answer] : [])
  if (!arr.length) return '见解析'
  if (q.type === 'judge') return arr.map(x => (x === 'T' ? '正确' : x === 'F' ? '错误' : x)).join(' ')
  return arr.join(' ')
}

function practice(count = practiceCount.value) {
  const n = Math.min(count, qs.value.length || count)
  const s = createSession({ mode: 'weak', subjects: [k.value.subject], count: n, knowledgeIds: [k.value.id], title: `${k.value.title} · 专项` })
  if (s) router.push(`/practice/session/${s.id}`)
}

function setManual(v) {
  const st = archive.knowledge[k.value.id] || (archive.knowledge[k.value.id] = { attempts: 0, correct: 0, views: 0, lastAt: null })
  st.manual = st.manual === v ? null : v
  save(true)
  toast(st.manual ? '已标记' : '已取消标记', 'info')
}

function chapterTitle() {
  for (const b of books) {
    for (const ch of b.chapters) {
      if (ch.id === k.value.chapterId) return ch.title
      const sub = (ch.children || []).find(c => c.id === k.value.chapterId)
      if (sub) return `${ch.title} / ${sub.title}`
    }
  }
  return k.value.chapterId
}

function goBack() {
  if (window.history.state?.back) router.back()
  else router.push({ path: '/knowledge', query: k.value ? { subject: k.value.subject } : {} })
}

function markViewed() {
  if (!k.value) return
  recordKnowledgeView(archive, k.value.id)
  save()
}

onMounted(() => {
  resetView()
  markViewed()
})

watch(() => route.params.kid, () => {
  resetView()
  markViewed()
  window.scrollTo({ top: 0 })
})
</script>

<template>
  <div class="page" v-if="k">
    <nav class="crumbs" aria-label="位置路径">
      <button type="button" class="crumb-link crumb-back" @click="goBack"><AppIcon name="arrow-left" :size="14" /> 知识点</button>
      <AppIcon name="chevron-right" :size="12" class="crumb-sep" />
      <router-link class="crumb-link" :to="{ path: '/knowledge', query: { subject: k.subject } }">{{ subjectMap[k.subject]?.name }}</router-link>
      <AppIcon name="chevron-right" :size="12" class="crumb-sep" />
      <span class="crumb-cur" :title="chapterTitle()">{{ chapterTitle() }}</span>
      <span class="mono tiny dim crumb-gid">{{ k.gid }}</span>
    </nav>

    <div class="grid g-main" style="align-items: start">
      <div class="stack">
        <section class="card card-pad">
          <div class="row" style="gap: 8px; margin-bottom: 12px; flex-wrap: wrap">
            <span class="chip sub-chip" :style="{ '--sub': `var(--sub-${k.subject})` }"><span class="dot" />{{ subjectMap[k.subject]?.name }}</span>
            <span class="chip">{{ diffText }}</span>
            <span class="chip">约 {{ k.estMin }} 分钟</span>
            <span class="chip">{{ qs.length }} 题</span>
            <span v-for="t in k.tags" :key="t" class="chip">{{ t }}</span>
          </div>
          <h1 class="page-title detail-title">{{ k.title }}</h1>
          <p class="k-summary">{{ k.summary }}</p>

          <h2 class="sec-h">要点</h2>
          <ul class="points">
            <li v-for="(p, i) in k.points" :key="i">
              <span class="idx mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <RichText :text="p" />
            </li>
          </ul>

          <div v-if="k.pitfalls?.length" class="pitfall">
            <div class="row" style="gap: 8px; color: var(--rose-ink)">
              <AppIcon name="alert" :size="15" /><b class="tiny">易错点</b>
            </div>
            <ul>
              <li v-for="(p, i) in k.pitfalls" :key="i">{{ p }}</li>
            </ul>
          </div>
        </section>

        <section v-if="noteLinks.length" class="card card-pad">
          <h2 style="font-size: 18px; margin-bottom: 10px">相关讲义</h2>
          <div class="rel-grid">
            <router-link v-for="n in noteLinks" :key="n.id" :to="`/notes/${n.id}`" class="rel-card">
              <div class="tiny dim">{{ n.section || '资料库' }} · 约 {{ n.minutes }} 分钟</div>
              <div style="font-size: 14px; margin-top: 3px">{{ n.title }}</div>
            </router-link>
          </div>
        </section>

        <section class="card card-pad">
          <div class="q-head-bar">
            <div class="q-head-title">
              <h2>相关题目 <span class="q-count">{{ qs.length }} 道</span></h2>
              <div class="tiny dim q-subtip">均按本考点归类，点「答案与解析」可当场自查</div>
            </div>
            <div v-if="qs.length" class="q-ops">
              <button type="button" class="btn btn-text btn-sm" @click="toggleAllAnswers">{{ visibleAllOpen ? '收起解析' : '展开解析' }}</button>
              <div class="count-seg" role="group" aria-label="练习数量">
                <button
                  v-for="c in practiceChoices" :key="c.n" type="button"
                  class="count-btn" :class="{ active: practiceCount === c.n }" :aria-pressed="practiceCount === c.n"
                  @click="practiceCount = c.n"
                >{{ c.label }}</button>
              </div>
              <button type="button" class="btn btn-primary btn-sm" @click="practice()">
                <AppIcon name="play" :size="12" /> 开始练习 · {{ practiceCount }} 题
              </button>
            </div>
          </div>

          <div v-if="qs.length" class="q-list">
            <article
              v-for="q in visibleQs" :key="q.id"
              class="q-row" :class="{ open: isQOpen(q.id) }"
            >
              <div class="q-meta-row">
                <div class="q-meta">
                  <span class="mono tiny dim">{{ q.id.toUpperCase() }}</span>
                  <span class="chip tiny">{{ typeLabel(q) }}</span>
                  <span class="q-diff">难度 {{ q.difficulty }}</span>
                </div>
                <button
                  type="button" class="q-toggle" :aria-expanded="isQOpen(q.id)"
                  @click="toggleAnswer(q.id)"
                >
                  {{ isQOpen(q.id) ? '收起' : '答案与解析' }}
                  <AppIcon name="chevron-down" :size="13" />
                </button>
              </div>
              <div class="q-stem">
                <RichText :text="q.stem" :allow-math="q.subject !== 'en'" :img-base="q.bookBase || ''" />
              </div>

              <div v-if="isQOpen(q.id)" class="q-answer">
                <template v-if="q.type === 'subjective'">
                  <div class="ans-label">参考答案</div>
                  <div class="ans-body">
                    <RichText :text="q.referenceAnswer || '暂无参考答案'" :allow-math="q.subject !== 'en'" :img-base="q.bookBase || ''" />
                  </div>
                  <template v-if="q.rubric?.length">
                    <div class="ans-label">评分要点</div>
                    <div v-for="(r, i) in q.rubric" :key="i" class="rubric-row">
                      <span class="mono tiny dim">{{ r.points }} 分</span>
                      <span class="small">{{ r.text }}</span>
                    </div>
                  </template>
                  <div v-if="q.explain" class="q-explain small muted">
                    <RichText :text="q.explain" :allow-math="q.subject !== 'en'" />
                  </div>
                </template>
                <template v-else>
                  <ul v-if="q.options?.length" class="q-opts">
                    <li
                      v-for="o in q.options" :key="o.key"
                      :class="{ correct: (q.answer || []).includes(o.key) }"
                    >
                      <span class="opt-key mono">{{ o.key }}</span>
                      <span class="opt-text"><RichText :text="o.text" :allow-math="q.subject !== 'en'" /></span>
                    </li>
                  </ul>
                  <div class="q-ansline">
                    <span class="ans-label">答案</span>
                    <b class="ans-value">{{ answerText(q) }}</b>
                  </div>
                  <div v-if="q.explain" class="q-explain small muted">
                    <RichText :text="q.explain" :allow-math="q.subject !== 'en'" :img-base="q.bookBase || ''" />
                  </div>
                </template>
              </div>
            </article>
          </div>

          <div v-if="qs.length > 6" class="q-more">
            <button v-if="visibleCount < qs.length" type="button" class="btn btn-ghost btn-sm" @click="visibleCount = qs.length">
              显示全部 {{ qs.length }} 道
            </button>
            <button v-else type="button" class="btn btn-text btn-sm" @click="visibleCount = 6">
              收起，只看前 6 道
            </button>
          </div>

          <EmptyState v-if="!qs.length" icon="list" title="本节暂无题" text="可以先做综合卷，或在题库中反馈补题。" />
        </section>

        <nav v-if="nav.prev || nav.next" class="kp-nav" aria-label="考点导航">
          <router-link v-if="nav.prev" :to="`/knowledge/${nav.prev.id}`" class="kp-nav-card prev">
            <span class="tiny dim kp-nav-dir"><AppIcon name="arrow-left" :size="12" /> 上一考点</span>
            <span class="kp-nav-title">{{ nav.prev.title }}</span>
          </router-link>
          <span v-else class="kp-nav-gap" />
          <router-link v-if="nav.next" :to="`/knowledge/${nav.next.id}`" class="kp-nav-card next">
            <span class="tiny dim kp-nav-dir">下一考点 <AppIcon name="arrow-right" :size="12" /></span>
            <span class="kp-nav-title">{{ nav.next.title }}</span>
          </router-link>
        </nav>

        <section v-if="related.length" class="card card-pad">
          <h2 style="font-size: 18px; margin-bottom: 10px">相邻考点</h2>
          <div class="rel-grid">
            <router-link v-for="r in related" :key="r.id" :to="`/knowledge/${r.id}`" class="rel-card">
              <div class="tiny dim">{{ r.gid }}</div>
              <div style="font-size: 14px; margin-top: 3px">{{ r.title }}</div>
            </router-link>
          </div>
        </section>
      </div>

      <div class="stack side">
        <section class="card card-pad">
          <div class="card-label">掌握度</div>
          <div class="row" style="gap: 16px; margin: 10px 0 14px">
            <ProgressRing
              :value="m.mastery" :size="86" :stroke="5"
              :color="m.mastery == null ? 'sky' : m.mastery < 45 ? 'rose' : m.mastery < 75 ? 'amber' : 'mint'"
            />
            <div>
              <div class="mono" style="font-size: 11px; color: var(--text-3)">掌握度</div>
              <div style="font-size: 20px; font-weight: 600">{{ m.label }}</div>
              <div class="tiny dim mt-8">{{ m.mastery == null ? '还没有练习数据' : `置信度 ${Math.round(m.confidence * 100)}%` }}</div>
            </div>
          </div>
          <div v-if="m.parts" class="parts">
            <div v-for="(v, key) in m.parts" :key="key" class="part">
              <div class="spread tiny"><span class="dim">{{ { accuracy: '正确率', recency: '近因', mistakes: '错题', coverage: '覆盖' }[key] }}</span><span class="mono">{{ v }}</span></div>
              <div class="bar thin"><i :style="{ width: v + '%' }" /></div>
            </div>
          </div>
          <div v-if="reasons.length" class="reasons-box">
            <div v-for="(r, i) in reasons" :key="i" class="tiny dim">· {{ r }}</div>
          </div>
          <div class="row" style="gap: 6px; margin-top: 14px">
            <button class="btn btn-sm" :class="stats?.manual === 'mastered' ? 'btn-primary' : 'btn-ghost'" @click="setManual('mastered')">标记掌握</button>
            <button class="btn btn-sm" :class="stats?.manual === 'review' ? 'btn-primary' : 'btn-ghost'" @click="setManual('review')">需复习</button>
          </div>
          <div class="side-meta">
            <div class="side-meta-row"><span class="dim">所属科目</span><span>{{ subjectMap[k.subject]?.name }}</span></div>
            <div class="side-meta-row"><span class="dim">本科考点</span><span>第 {{ nav.idx }} / {{ nav.total }} 个</span></div>
            <div class="side-meta-row"><span class="dim">本节题目</span><span>{{ qs.length }} 道</span></div>
          </div>
        </section>
      </div>
    </div>
  </div>
  <div v-else class="page"><EmptyState title="知识点不存在" text="返回检索页重新选择。" /></div>
</template>

<style scoped>
/* ---------- 面包屑 ---------- */
.crumbs { display: flex; align-items: center; gap: 6px; margin-bottom: 14px; flex-wrap: wrap; min-width: 0; font-size: 12px; color: var(--text-3); }
.crumb-link {
  display: inline-flex; align-items: center; gap: 4px;
  border: 0; background: transparent; padding: 2px 4px; border-radius: 6px;
  color: var(--text-3); font: inherit; cursor: pointer; text-decoration: none;
  transition: color 0.15s var(--ease), background 0.15s var(--ease);
}
.crumb-link:hover { color: var(--mint-ink); background: color-mix(in srgb, var(--mint) 8%, transparent); }
.crumb-sep { flex: 0 0 auto; color: var(--text-3); opacity: 0.6; }
.crumb-cur { min-width: 0; max-width: 340px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-2); }
.crumb-gid { margin-left: auto; }

/* ---------- 正文 ---------- */
.k-summary { font-family: var(--font-read); font-size: 15px; line-height: 1.9; letter-spacing: 0.01em; color: var(--doc-ink-soft); margin: 10px 0 0; }
.sec-h { font-size: 13px; letter-spacing: .08em; color: var(--text-3); margin: 26px 0 10px; font-weight: 500; }
.points { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
.points li { display: flex; gap: 12px; font-family: var(--font-read); font-size: 14.5px; line-height: 1.9; letter-spacing: 0.01em; color: var(--doc-ink); overflow-wrap: anywhere; }
.idx { color: var(--mint-ink); font-size: 11px; padding-top: 3px; flex: 0 0 auto; }
.pitfall { margin-top: 22px; padding: 14px 16px; border: 1px solid color-mix(in srgb, var(--rose) 26%, var(--line)); border-radius: 10px; background: color-mix(in srgb, var(--rose) 5%, transparent); }
.pitfall ul { margin: 8px 0 0; padding-left: 18px; font-size: 13px; line-height: 1.7; color: var(--text-2); }

/* ---------- 相关题目 ---------- */
.q-head-bar { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.q-head-title h2 { font-size: 18px; margin: 0; }
.q-count { font-family: var(--font-mono); font-size: 12px; font-weight: 400; color: var(--text-3); margin-left: 4px; }
.q-subtip { margin-top: 4px; }
.q-ops { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.count-seg { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border: 1px solid var(--line); border-radius: 999px; background: var(--bg-2); }
.count-btn {
  height: 28px; padding: 0 10px; border: 0; border-radius: 999px;
  background: transparent; color: var(--text-3); font-size: 12px; cursor: pointer;
  font-variant-numeric: tabular-nums; white-space: nowrap;
  transition: color 0.15s var(--ease), background 0.15s var(--ease);
}
.count-btn:hover { color: var(--text); }
.count-btn.active { background: color-mix(in srgb, var(--mint) 16%, var(--bg-1)); color: var(--mint-ink); font-weight: 500; }

.q-list { margin-top: 12px; }
.q-row { padding: 12px 4px; border-bottom: 1px dashed var(--line); border-left: 2px solid transparent; transition: border-color 0.16s var(--ease), background 0.16s var(--ease); }
.q-row:last-child { border-bottom: 0; }
.q-row.open { border-left-color: color-mix(in srgb, var(--mint) 55%, transparent); padding-left: 10px; background: color-mix(in srgb, var(--mint) 3%, transparent); border-radius: 0 8px 8px 0; }
.q-meta-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 6px; }
.q-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
.q-diff { font-size: 10.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.q-toggle {
  flex: 0 0 auto; display: inline-flex; align-items: center; gap: 3px;
  border: 0; background: transparent; padding: 2px 4px; border-radius: 6px;
  color: var(--mint-ink); font-size: 12px; cursor: pointer; white-space: nowrap;
  transition: background 0.15s var(--ease);
}
.q-toggle:hover { background: color-mix(in srgb, var(--mint) 10%, transparent); }
.q-toggle :deep(svg) { transition: transform 0.18s var(--ease); }
.q-row.open .q-toggle :deep(svg) { transform: rotate(180deg); }
.q-stem { font-size: 13.5px; line-height: 1.7; color: var(--text-2); }

.q-answer { margin-top: 10px; padding: 12px 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg-1); animation: ansIn 0.18s var(--ease) both; }
@keyframes ansIn { from { opacity: 0; transform: translateY(-3px); } }
.ans-label { font-size: 11px; letter-spacing: .06em; color: var(--text-3); font-weight: 500; margin-bottom: 5px; }
.ans-body { font-family: var(--font-read); font-size: 13.5px; line-height: 1.85; color: var(--doc-ink); overflow-wrap: anywhere; }
.q-opts { list-style: none; padding: 0; margin: 0 0 10px; display: flex; flex-direction: column; gap: 4px; }
.q-opts li { display: flex; gap: 8px; align-items: flex-start; padding: 5px 8px; border-radius: 8px; font-size: 13px; line-height: 1.65; color: var(--text-2); }
.q-opts li.correct { background: color-mix(in srgb, var(--mint) 12%, transparent); color: var(--text); }
.opt-key { flex: 0 0 auto; width: 18px; height: 18px; margin-top: 1px; display: grid; place-items: center; border-radius: 50%; border: 1px solid var(--line); font-size: 10.5px; color: var(--text-3); }
.q-opts li.correct .opt-key { border-color: var(--mint); color: var(--mint-ink); font-weight: 600; }
.opt-text { min-width: 0; flex: 1; }
.q-ansline { display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px; }
.q-ansline .ans-label { margin-bottom: 0; }
.ans-value { font-family: var(--font-mono); font-size: 14px; color: var(--mint-ink); font-weight: 600; letter-spacing: 0.02em; }
.q-explain { margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--line); line-height: 1.75; overflow-wrap: anywhere; }
.rubric-row { display: flex; gap: 10px; align-items: baseline; padding: 4px 0; }
.q-more { display: flex; justify-content: center; padding-top: 12px; }

/* ---------- 上一 / 下一考点 ---------- */
.kp-nav { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.kp-nav-card {
  display: flex; flex-direction: column; gap: 4px; padding: 12px 14px;
  border: 1px solid var(--line); border-radius: var(--radius-sm); background: var(--bg-1);
  color: var(--text-2); text-decoration: none; min-width: 0;
  transition: border-color 0.16s var(--ease), background 0.16s var(--ease);
}
.kp-nav-card.next { text-align: right; align-items: flex-end; }
.kp-nav-dir { display: inline-flex; align-items: center; gap: 4px; }
.kp-nav-title { font-size: 13.5px; font-weight: 500; line-height: 1.45; color: var(--text); overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
body:not(.ink-pen-lock) .kp-nav-card:hover { border-color: color-mix(in srgb, var(--mint) 50%, var(--line)); background: color-mix(in srgb, var(--mint) 4%, var(--bg-1)); }
.kp-nav-gap { min-width: 0; }

.rel-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.rel-card { padding: 10px 12px; border: 1px solid var(--line); border-radius: 10px; color: var(--text-2); }
body:not(.ink-pen-lock) .rel-card:hover { border-color: var(--line-strong); color: var(--text); }
.parts { display: flex; flex-direction: column; gap: 9px; }
.reasons-box { margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--line); display: flex; flex-direction: column; gap: 4px; }
.side { position: sticky; top: 72px; }
.side-meta { margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--line); display: flex; flex-direction: column; gap: 6px; }
.side-meta-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; font-size: 12px; color: var(--text-2); }
.side-meta-row .dim { color: var(--text-3); white-space: nowrap; }
.side-meta-row > span:last-child { text-align: right; min-width: 0; }
.detail-title { font-size: clamp(22px, 4vw, 30px); line-height: 1.3; }

@media (max-width: 1200px) {
  .side { position: static; }
}
@media (max-width: 640px) {
  .rel-grid { grid-template-columns: minmax(0, 1fr); }
  .crumb-cur { max-width: 150px; }
  .crumb-gid { display: none; }
  .q-ops { width: 100%; }
  .q-ops .btn-primary { margin-left: auto; }
  .kp-nav { grid-template-columns: minmax(0, 1fr); }
  .kp-nav-card.next { text-align: left; align-items: flex-start; }
  .kp-nav-gap { display: none; }
  .q-row.open { padding-left: 8px; }
  .q-answer { padding: 10px 12px; }
}
</style>