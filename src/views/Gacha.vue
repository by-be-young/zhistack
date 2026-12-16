<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { archive, save } from '../storage/archive.js'
import { cards, cardsBySubject, cardById, rarityMeta, rarityOrder } from '../data/cards.js'
import { subjects, subjectMap, knowledgeById } from '../data/index.js'
import { GACHA } from '../core/config.js'
import { masteryOf } from '../core/diagnose.js'
import { createSession } from '../stores/practice.js'
import { pull, exchangeCard, stampStates } from '../core/gacha.js'
import { relativeDay } from '../core/time.js'
import { toast } from '../core/toast.js'
import CardFace from '../components/CardFace.vue'
import ModalDialog from '../components/ModalDialog.vue'
import EmptyState from '../components/EmptyState.vue'
import AppIcon from '../components/AppIcon.vue'
import { cardArtFor } from '../data/cardArt.js'
import { cardTheme } from '../core/theme.js'

const router = useRouter()
const tab = ref('ds')
const cardFilter = ref('all')
const reveal = ref(null)
const revealKey = ref(0)
const confirmCard = ref(null)
const detailCard = ref(null)
const showHistory = ref(false)
const busy = ref(false)

const owned = computed(() => archive.cards?.owned || {})
const shards = computed(() => archive.cards?.shards || 0)
const points = computed(() => archive.profile.points || 0)
const pitySsr = computed(() => archive.cards?.pitySsr || 0)
const pityR = computed(() => archive.cards?.pityR || 0)
const pityLeft = computed(() => Math.max(0, GACHA.pitySsr - pitySsr.value))
const stamps = computed(() => stampStates(owned.value))
const history = computed(() => (archive.cards?.history || []).slice(0, 20))

const pool = computed(() => {
  const all = cardsBySubject[tab.value] || []
  let list = all
  if (cardFilter.value === 'owned') list = all.filter(c => owned.value[c.id])
  if (cardFilter.value === 'missing') list = all.filter(c => !owned.value[c.id])
  return [...list].sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity))
})
const tabMissing = computed(() => (cardsBySubject[tab.value] || []).filter(c => !owned.value[c.id]).length)
const collected = computed(() => cards.filter(c => owned.value[c.id]).length)
const heroDeck = computed(() => ['c-ds-12', 'c-math-12', 'c-en-12'].map((id, i) => ({
  id,
  cls: `d${i + 1}`,
  src: cardArtFor(cardTheme.value, id, 'thumb')
})))

function doPull(n) {
  if (busy.value) return
  busy.value = true
  const r = pull(archive, n)
  busy.value = false
  if (!r.ok) {
    toast(`积分不足，还差 ${r.short ?? r.cost - points.value}`, 'warn')
    return
  }
  save(true)
  reveal.value = r
  revealKey.value++
}

const revealCards = computed(() => (reveal.value?.results || []).map(x => ({ ...x, card: cardById[x.cardId] })).filter(x => x.card))

function closeReveal() {
  reveal.value = null
}

function openCard(card) {
  detailCard.value = card
}

function knowledgeOf(card) {
  return card?.knowledgeId ? knowledgeById[card.knowledgeId] : null
}

function masteryText(card) {
  const k = knowledgeOf(card)
  if (!k) return ''
  const m = masteryOf(archive, k.id)
  return m.mastery == null ? '尚未练习' : `掌握度 ${m.mastery}%`
}

function practicePoint(card) {
  const k = knowledgeOf(card)
  if (!k) return
  detailCard.value = null
  const s = createSession({ mode: 'weak', subjects: [k.subject], count: 8, knowledgeIds: [k.id], title: '薄弱专项' })
  if (s) router.push(`/practice/session/${s.id}`)
}

function tryExchange(card) {
  if (!card) return
  if (owned.value[card.id]) return
  if (card.rarity !== 'N' && card.rarity !== 'R') { toast('SR / SSR 只能靠抽取获得', 'info'); return }
  confirmCard.value = card
}

function exchangeFromDetail() {
  const c = detailCard.value
  if (!c) return
  detailCard.value = null
  tryExchange(c)
}

function doExchange() {
  const c = confirmCard.value
  if (!c) return
  const r = exchangeCard(archive, c.id)
  if (!r.ok) {
    toast(r.reason === 'shards' ? `碎片不足，需要 ${r.cost}` : '兑换失败', 'warn')
    return
  }
  save(true)
  confirmCard.value = null
  toast(`已兑换「${c.name}」，消耗 ${r.cost} 碎片`, 'info')
}

function costOf(card) {
  return GACHA.exchange[card.rarity] || 0
}

// hero 卡堆随鼠标轻微倾斜（最大 ±3°）
function onHeroMove(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  el.style.setProperty('--ty', (-py * 3).toFixed(2) + 'deg')
  el.style.setProperty('--tx', (px * 3).toFixed(2) + 'deg')
}
function onHeroLeave(e) {
  e.currentTarget.style.setProperty('--ty', '0deg')
  e.currentTarget.style.setProperty('--tx', '0deg')
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <div class="eyebrow">COLLECTION</div>
        <h1 class="page-title">知识卡册</h1>
        <div class="head-stats">
          <span><b>{{ collected }}</b>/{{ cards.length }} 张</span>
          <span><b>{{ shards }}</b> 碎片</span>
        </div>
      </div>
      <div class="spacer" />
      <button class="btn btn-ghost btn-sm" @click="showHistory = true">抽卡记录</button>
    </div>

    <section class="gacha-hero card" @pointermove="onHeroMove" @pointerleave="onHeroLeave">
      <div class="gh-left">
        <div class="gh-balance">
          <span class="coin-orb"><AppIcon name="coin" :size="15" /></span>
          <b>{{ points }}</b>
          <span class="tiny dim">积分</span>
        </div>
        <div class="gh-chips">
          <span class="chip"><AppIcon name="cards" :size="12" /> {{ collected }}/{{ cards.length }}</span>
          <span class="chip lilac"><AppIcon name="sparkle" :size="12" /> {{ shards }}</span>
        </div>
        <div class="pity-mini" :title="pityLeft ? 'SSR 保底还差 ' + pityLeft + ' 抽' : '下一抽必出 SSR'">
          <span class="tiny dim">SSR</span>
          <div class="bar thin"><i :style="{ width: (pitySsr / GACHA.pitySsr * 100) + '%', background: 'var(--lilac)' }" /></div>
          <b class="mono tiny">{{ pityLeft ? pityLeft + ' 抽' : '必出' }}</b>
        </div>
      </div>

      <div class="gh-visual" aria-hidden="true">
        <div class="deck">
          <div v-for="c in heroDeck" :key="c.id" class="deck-card" :class="c.cls">
            <img :src="c.src" alt="" width="360" height="480" decoding="async" loading="eager" fetchpriority="low" draggable="false" />
          </div>
        </div>
      </div>

      <div class="gh-actions">
        <button class="btn btn-primary pull-btn" :disabled="busy" @click="doPull(1)">
          <span>单抽</span><span class="mono tiny">{{ GACHA.singleCost }}</span>
        </button>
        <button class="btn btn-ghost pull-btn ten" :disabled="busy" @click="doPull(10)">
          <span>十连</span><span class="mono tiny">{{ GACHA.tenCost }}</span>
        </button>
      </div>

      <div class="rate-line">
        <span v-for="r in ['SSR', 'SR', 'R', 'N']" :key="r">
          <i :class="'dot-' + r.toLowerCase()" />{{ r }} {{ Math.round(GACHA.rates[r] * 1000) / 10 }}%
        </span>
      </div>
    </section>

    <section class="stamps">
      <div class="stamps-row">
        <div v-for="s in stamps" :key="s.subject.id" class="stamp" :class="{ done: s.done }">
          <div class="stamp-ring" :style="{ '--sub': `var(--sub-${s.subject.id})` }">
            <span v-if="s.done">章</span>
            <span v-else class="mono">{{ s.got }}/{{ s.total }}</span>
          </div>
          <div class="tiny">{{ s.subject.short }}章</div>
        </div>
      </div>
      <div class="stamp-bars" aria-label="各科收集进度">
        <span
          v-for="s in stamps" :key="s.subject.id"
          class="sb-seg" :style="{ flex: s.total, '--sub': `var(--sub-${s.subject.id})` }"
          :title="`${s.subject.name} ${s.got}/${s.total}`"
        ><i :style="{ width: (s.got / s.total * 100) + '%' }" /></span>
      </div>
    </section>

    <div class="row gacha-filter" style="margin: 18px 0 12px">
      <div class="pill-tabs">
        <button
          v-for="s in subjects" :key="s.id"
          class="chip clickable" :class="{ active: tab === s.id }" :aria-pressed="tab === s.id"
          @click="tab = s.id"
        >{{ s.short }} <span class="mono tiny">{{ (cardsBySubject[s.id] || []).filter(c => owned[c.id]).length }}/{{ (cardsBySubject[s.id] || []).length }}</span></button>
      </div>
      <div class="spacer" />
      <div class="row" style="gap: 5px">
        <button class="chip clickable" :class="{ active: cardFilter === 'all' }" :aria-pressed="cardFilter === 'all'" @click="cardFilter = 'all'">全部</button>
        <button class="chip clickable" :class="{ active: cardFilter === 'missing' }" :aria-pressed="cardFilter === 'missing'" @click="cardFilter = 'missing'">未收集 {{ tabMissing }}</button>
        <button class="chip clickable" :class="{ active: cardFilter === 'owned' }" :aria-pressed="cardFilter === 'owned'" @click="cardFilter = 'owned'">已收集</button>
      </div>
    </div>

    <div class="card-grid">
      <button v-for="c in pool" :key="c.id" type="button" class="cell-wrap" :class="'r-' + c.rarity.toLowerCase()" :aria-label="`查看「${c.name}」`" @click="openCard(c)">
        <CardFace :card="c" :owned="!!owned[c.id]" :count="owned[c.id]?.count || 0" small />
        <div v-if="!owned[c.id] && (c.rarity === 'N' || c.rarity === 'R')" class="ex-tag mono tiny">
          碎片 {{ costOf(c) }}
        </div>
        <div v-else-if="!owned[c.id]" class="ex-tag lock-tag mono tiny">抽取获得</div>
      </button>
    </div>

    <ModalDialog :open="!!reveal" title="抽取结果" :width="720" @close="closeReveal">
      <div :key="revealKey" class="reveal-grid" :class="{ ten: revealCards.length > 1 }">
        <div
          v-for="(r, i) in revealCards" :key="i"
          class="reveal-item" :class="{ ssr: r.rarity === 'SSR', sr: r.rarity === 'SR' }" :style="{ animationDelay: (i * 70) + 'ms' }"
        >
          <CardFace :card="r.card" owned :priority="true" :count="archive.cards.owned[r.card.id]?.count || 0" :small="revealCards.length > 1" />
          <div class="tiny" style="margin-top: 6px; text-align: center">
            <span class="rail" :class="r.rarity.toLowerCase()">{{ r.rarity }}</span>
            <span v-if="r.dup" class="dim"> ×{{ archive.cards.owned[r.card.id]?.count }} · +{{ r.shards }} 碎片</span>
            <span v-else style="color: var(--mint-ink)"> 新</span>
          </div>
        </div>
      </div>
      <div class="tiny dim" style="margin-top: 14px">消耗 {{ reveal?.cost }} 积分，SSR 保底进度 {{ reveal?.pitySsr }} / {{ GACHA.pitySsr }}</div>
      <template #footer>
        <button class="btn btn-ghost" @click="closeReveal(); doPull(10)">再来十连</button>
        <button class="btn btn-primary" @click="closeReveal">收下</button>
      </template>
    </ModalDialog>

    <ModalDialog :open="!!detailCard" :title="detailCard?.name || '卡片详情'" :width="420" @close="detailCard = null">
      <div v-if="detailCard" class="cd">
        <div class="cd-face">
          <CardFace :card="detailCard" :owned="!!owned[detailCard.id]" :count="owned[detailCard.id]?.count || 0" />
        </div>
        <div class="row" style="gap: 8px; flex-wrap: wrap; margin-top: 14px">
          <span class="rail" :class="detailCard.rarity.toLowerCase()">{{ detailCard.rarity }} · {{ rarityMeta[detailCard.rarity]?.name }}</span>
          <span class="chip">{{ subjectMap[detailCard.subject]?.name }}</span>
          <span v-if="owned[detailCard.id]" class="chip mint">已拥有 ×{{ owned[detailCard.id].count || 1 }}</span>
          <span v-else class="chip amber">未拥有</span>
        </div>
        <p class="small muted" style="margin-top: 10px">{{ detailCard.line }}</p>
        <div v-if="knowledgeOf(detailCard)" class="cd-kp">
          <div class="tiny dim">对应考点</div>
          <router-link :to="`/knowledge/${knowledgeOf(detailCard).id}`" class="cd-kp-title" @click="detailCard = null">{{ knowledgeOf(detailCard).title }}</router-link>
          <div class="tiny dim">{{ masteryText(detailCard) }}</div>
        </div>
      </div>
      <template #footer>
        <template v-if="detailCard">
          <span v-if="!owned[detailCard.id] && (detailCard.rarity === 'N' || detailCard.rarity === 'R')" class="cd-foot-btn">
            <button class="btn btn-primary" :disabled="shards < costOf(detailCard)" @click="exchangeFromDetail">碎片兑换 · {{ costOf(detailCard) }}</button>
          </span>
          <span v-else-if="!owned[detailCard.id]" class="tiny dim" style="margin-right: auto">SR / SSR 只能通过抽卡或保底获得</span>
          <button v-if="knowledgeOf(detailCard)" class="btn btn-ghost" @click="practicePoint(detailCard)">练这个考点</button>
          <button class="btn btn-text" @click="detailCard = null">关闭</button>
        </template>
      </template>
    </ModalDialog>

    <ModalDialog :open="!!confirmCard" title="碎片兑换" :width="380" @close="confirmCard = null">
      <div v-if="confirmCard">
        <p class="small">用 <b class="mono">{{ costOf(confirmCard) }}</b> 碎片兑换「{{ confirmCard.name }}」？</p>
        <p class="tiny dim" style="margin-top: 8px">当前碎片 {{ shards }}，兑换后剩余 {{ shards - costOf(confirmCard) }}。</p>
      </div>
      <template #footer>
        <button class="btn btn-text" @click="confirmCard = null">取消</button>
        <button class="btn btn-primary" :disabled="shards < costOf(confirmCard)" @click="doExchange">确认兑换</button>
      </template>
    </ModalDialog>

    <ModalDialog :open="showHistory" title="抽卡记录" :width="520" @close="showHistory = false">
      <div v-if="history.length" class="hist">
        <div v-for="(h, i) in history" :key="i" class="h-row">
          <span class="rail" :class="h.rarity.toLowerCase()">{{ h.rarity }}</span>
          <span style="flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{ cardById[h.cardId]?.name || h.cardId }}</span>
          <span class="tiny dim">{{ h.forcedSsr ? '保底' : h.forcedR ? '十连保底' : h.dup ? `+${h.shards} 碎片` : '新卡' }}</span>
          <span class="mono tiny dim">{{ relativeDay(h.at) }}</span>
        </div>
      </div>
      <EmptyState v-else icon="cards" title="还没有抽卡记录" text="做题攒积分，回来抽第一张。" />
    </ModalDialog>
  </div>
</template>

<style scoped>
.head-stats { display: flex; gap: 16px; margin-top: 4px; color: var(--text-3); font-size: 12px; }
.head-stats b { font-family: var(--font-mono); font-size: 15px; color: var(--text); font-weight: 500; }
.gacha-hero {
  display: grid; grid-template-columns: minmax(0, 1fr) 128px 210px; gap: 20px;
  padding: 20px 22px; align-items: center;
  background: radial-gradient(90% 140% at 80% 0%, color-mix(in srgb, var(--lilac) 10%, transparent), transparent 60%), var(--bg-1);
  overflow: hidden;
}
.gh-left { min-width: 0; }
.gh-balance { display: flex; align-items: baseline; gap: 7px; }
.gh-balance b { font-family: var(--font-display); font-size: 36px; line-height: 1; letter-spacing: 0.01em; }
.coin-orb { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; color: var(--amber-ink); background: color-mix(in srgb, var(--amber) 12%, var(--bg-2)); align-self: center; }
.gh-chips { display: flex; gap: 6px; margin-top: 10px; }
.chip.lilac { color: var(--lilac-ink); border-color: color-mix(in srgb, var(--lilac) 30%, var(--line)); }
.pity-mini { display: flex; align-items: center; gap: 8px; margin-top: 12px; max-width: 240px; }
.pity-mini .bar { flex: 1; }
.gh-visual { display: grid; place-items: center; }
.deck {
  position: relative; width: 108px; height: 100px;
  transform: perspective(500px) rotateX(var(--ty, 0deg)) rotateY(var(--tx, 0deg));
  transform-style: preserve-3d;
  transition: transform 0.25s var(--ease);
}
.deck-card { position: absolute; width: 54px; height: 72px; border-radius: 10px; border: 1px solid var(--line-strong); background: var(--bg-2); box-shadow: 0 8px 16px rgba(0,0,0,.18); overflow: hidden; }
.deck-card img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; user-select: none; -webkit-user-drag: none; }
.deck-card::before { content: ''; position: absolute; inset: 7px; border-radius: 6px; border: 1px solid color-mix(in srgb, var(--lilac) 26%, transparent); z-index: 2; pointer-events: none; }
.d1 { left: 2px; top: 16px; transform: rotate(-12deg); }
.d2 { left: 27px; top: 8px; transform: rotate(1deg); }
.d3 { left: 52px; top: 14px; transform: rotate(12deg); border-color: color-mix(in srgb, var(--amber) 50%, var(--line)); }
.d3::before { border-color: color-mix(in srgb, var(--amber) 45%, transparent); box-shadow: 0 0 14px color-mix(in srgb, var(--amber) 16%, transparent); }
.gh-actions { display: flex; flex-direction: column; gap: 8px; }
.pull-btn { display: flex; justify-content: space-between; align-items: center; gap: 14px; }
.pull-btn.ten { border-color: color-mix(in srgb, var(--amber) 35%, var(--line)); }
.rate-line { grid-column: 1 / -1; display: flex; gap: 14px; flex-wrap: wrap; padding-top: 4px; color: var(--text-3); font-size: 10.5px; font-family: var(--font-mono); }
.rate-line span { display: inline-flex; align-items: center; gap: 4px; }
.rate-line i { width: 5px; height: 5px; border-radius: 50%; background: var(--text-3); }
.rate-line .dot-ssr { background: var(--amber); }
.rate-line .dot-sr { background: var(--lilac); }
.rate-line .dot-r { background: var(--sky); }
.stamps { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.stamps-row { display: flex; gap: 14px; flex-wrap: wrap; }
.stamp { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.stamp-bars { display: flex; gap: 4px; max-width: 520px; }
.sb-seg { height: 6px; border-radius: 999px; background: color-mix(in srgb, var(--sub) 16%, var(--bg-2)); overflow: hidden; position: relative; min-width: 24px; }
.sb-seg i { position: absolute; inset: 0 auto 0 0; background: var(--sub); border-radius: inherit; transition: width 0.5s var(--ease); }
.stamp-ring { width: 52px; height: 52px; border-radius: 50%; border: 1px dashed var(--line-strong); display: grid; place-items: center; color: var(--text-3); font-size: 11px; }
.stamp.done .stamp-ring { border: 1px solid var(--sub); color: var(--sub); background: color-mix(in srgb, var(--sub) 8%, transparent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--sub) 10%, transparent); font-family: var(--font-display); font-size: 18px; }
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 18px; }
.cell-wrap { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 14px; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; transition: transform .18s var(--ease); }
.cell-wrap:hover { transform: translateY(-2px); }
.cell-wrap.r-ssr:hover :deep(.cardface) { box-shadow: 0 12px 30px color-mix(in srgb, var(--amber) 28%, transparent), 0 0 0 1px color-mix(in srgb, var(--amber) 46%, transparent); }
.cell-wrap.r-sr:hover :deep(.cardface) { box-shadow: 0 10px 26px color-mix(in srgb, var(--lilac) 26%, transparent), 0 0 0 1px color-mix(in srgb, var(--lilac) 42%, transparent); }
.cell-wrap.r-r:hover :deep(.cardface) { box-shadow: 0 8px 22px color-mix(in srgb, var(--sky) 22%, transparent); }
.ex-tag { position: absolute; right: 8px; bottom: 8px; padding: 2px 6px; border-radius: 6px; background: color-mix(in srgb, var(--lilac) 20%, var(--bg-1)); border: 1px solid var(--line); color: var(--text-2); }
.lock-tag { background: color-mix(in srgb, var(--amber) 14%, var(--bg-1)); color: var(--amber-ink); }
.cd { display: flex; flex-direction: column; align-items: stretch; }
.cd-face { display: flex; justify-content: center; }
.cd-face :deep(.cardface) { width: 220px; max-width: 100%; }
.cd-kp { margin-top: 12px; padding: 10px 12px; border: 1px dashed var(--line); border-radius: 10px; background: var(--bg-0); display: flex; flex-direction: column; gap: 4px; }
.cd-kp-title { font-size: 14px; font-weight: 600; color: var(--mint-ink); }
.rail { display: inline-block; padding: 1px 7px; border-radius: 6px; font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; border: 1px solid var(--line-strong); }
.rail.ssr { color: var(--amber-ink); border-color: color-mix(in srgb, var(--amber) 50%, transparent); background: color-mix(in srgb, var(--amber) 10%, transparent); }
.rail.sr { color: var(--lilac-ink); border-color: color-mix(in srgb, var(--lilac) 45%, transparent); background: color-mix(in srgb, var(--lilac) 10%, transparent); }
.rail.r { color: var(--sky-ink); border-color: color-mix(in srgb, var(--sky) 45%, transparent); }
.reveal-item.ssr { position: relative; }
.reveal-item.ssr::before {
  content: ''; position: absolute; inset: -18px -14px; border-radius: 24px; z-index: 0; pointer-events: none;
  background: radial-gradient(circle at 50% 46%, color-mix(in srgb, var(--amber) 34%, transparent), transparent 70%);
  animation: ssrBurst 0.9s ease-out both;
}
.reveal-item.ssr::after {
  content: ''; position: absolute; left: 0; right: 0; top: 0; bottom: 26px; border-radius: 14px; z-index: 3; pointer-events: none;
  background: linear-gradient(105deg, transparent 32%, rgba(255, 255, 255, 0.5) 48%, transparent 62%);
  transform: translateX(-130%);
  animation: cardSheen 1s ease-out 0.45s 1 both;
  mix-blend-mode: screen;
}
.reveal-item > * { position: relative; z-index: 1; }
@keyframes ssrBurst { from { opacity: 0; transform: scale(0.85); } 55% { opacity: 1; } to { opacity: 0.85; transform: scale(1); } }
@keyframes cardSheen { to { transform: translateX(130%); } }
.reveal-item.ssr :deep(.cardface) { box-shadow: 0 0 0 1px color-mix(in srgb, var(--amber) 65%, transparent), 0 0 32px color-mix(in srgb, var(--amber) 48%, transparent); animation: flip .3s var(--ease) both, ssr-glow 1.8s ease-in-out .5s infinite alternate; }
.reveal-item.sr :deep(.cardface) { box-shadow: 0 0 22px color-mix(in srgb, var(--lilac) 36%, transparent); }
@keyframes ssr-glow {
  from { filter: brightness(1); }
  to { filter: brightness(1.12); }
}
.reveal-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.reveal-grid:not(.ten) { grid-template-columns: minmax(0, 280px); justify-content: center; }
.reveal-item { animation: pop .42s var(--ease) both; }
.reveal-item :deep(.cardface) { animation: flip .3s var(--ease) both; }
@keyframes pop { from { opacity: 0; transform: translateY(10px) scale(.96); } }
@keyframes flip { from { transform: rotateY(80deg); opacity: .4; } }
.hist { display: flex; flex-direction: column; max-height: 420px; overflow: auto; }
.h-row { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px dashed var(--line); font-size: 12.5px; }
@media (max-width: 1100px) {
  .card-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
}
@media (max-width: 900px) {
  .gacha-hero { grid-template-columns: minmax(0, 1fr) 110px; gap: 12px 14px; padding: 16px; }
  .gh-actions { grid-column: 1 / -1; flex-direction: row; }
  .gh-actions .pull-btn { flex: 1; }
  .rate-line { gap: 10px; }
  .reveal-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 900px) {
  .stamps-row { flex-wrap: nowrap; overflow-x: auto; gap: 8px; padding-bottom: 4px; scrollbar-width: none; }
  .stamps-row::-webkit-scrollbar { display: none; }
  .stamp { flex: 0 0 auto; }
  .gacha-filter { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
  .gacha-filter::-webkit-scrollbar { display: none; }
  .gacha-filter > .spacer, .gacha-filter label { display: none; }
  .gacha-filter .pill-tabs { flex-wrap: nowrap; }
}
@media (max-width: 480px) {
  /* 窄屏改为单列并收起源卡堆装饰，避免左侧余额与按钮被挤窄 */
  .gacha-hero { grid-template-columns: minmax(0, 1fr); }
  .gh-visual { display: none; }
  .gh-actions .pull-btn { padding: 0 12px; }
  .gh-balance b { font-size: 30px; }
  .gh-chips { margin-top: 7px; }
  .pity-mini { margin-top: 8px; max-width: none; }
  .deck { width: 88px; height: 86px; transform: scale(.9); }
  .stamps-row { gap: 10px; }
  .stamp-ring { width: 46px; height: 46px; }
  .card-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .head-stats { gap: 12px; }
  /* 十连结果两列展示，卡面保持 3:4 不再挤成小缩略图 */
  .reveal-grid.ten { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .reveal-grid:not(.ten) { grid-template-columns: minmax(0, 240px); }
}
</style>

