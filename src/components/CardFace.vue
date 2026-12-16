<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { knowledgeById, subjectMap } from '../data/index.js'
import { rarityMeta } from '../data/cards.js'
import { cardArtFor, cardArtSrcSet } from '../data/cardArt.js'
import { cardTheme } from '../core/theme.js'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  card: { type: Object, required: true },
  owned: { type: Boolean, default: false },
  count: { type: Number, default: 0 },
  small: Boolean,
  priority: Boolean
})

const subject = computed(() => subjectMap[props.card.subject])
const knowledge = computed(() => knowledgeById[props.card.knowledgeId])
const rarity = computed(() => rarityMeta[props.card.rarity] || {})
const accent = computed(() => `var(--sub-${props.card.subject})`)

const failed = ref(false)
const loaded = ref(false)
const imgEl = ref(null)

const artSrc = computed(() => cardArtFor(cardTheme.value, props.card.id, 'large'))
const artSrcSet = computed(() => cardArtSrcSet(cardTheme.value, props.card.id))
const imgSizes = computed(() => (
  props.small
    ? '(max-width: 480px) 44vw, (max-width: 1100px) 30vw, 600px'
    : '(max-width: 900px) 90vw, 600px'
))
const showArt = computed(() => props.owned && !failed.value && !!artSrc.value)
const artAlt = computed(() => {
  const sub = subject.value?.name || ''
  const rar = rarity.value?.name || ''
  return `${props.card.name}，${sub}${rar}知识卡`
})

function onLoad() {
  loaded.value = true
}

function onError() {
  failed.value = true
}

// 复盘：抽卡弹窗里的图常常已在挂载前解码完成，load 事件不会再补发，
// 只靠 @load 会让骨架层一直盖在卡面上。挂载/换主题后主动核对 complete。
function syncLoaded() {
  const img = imgEl.value
  if (img && img.complete && img.naturalWidth > 0) loaded.value = true
}

onMounted(() => nextTick(syncLoaded))

watch([artSrc, () => props.owned], async () => {
  loaded.value = false
  failed.value = false
  await nextTick()
  syncLoaded()
})
</script>

<template>
  <div
    class="cardface"
    :class="[
      card.rarity.toLowerCase(),
      { small, locked: !owned, 'has-art': showArt }
    ]"
    :style="{ '--accent': accent }"
  >
    <template v-if="showArt">
      <img
        ref="imgEl"
        class="cf-art"
        :class="{ loaded }"
        :src="artSrc"
        :srcset="artSrcSet"
        :sizes="imgSizes"
        :alt="artAlt"
        width="600"
        height="800"
        decoding="async"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : 'auto'"
        draggable="false"
        @load="onLoad"
        @error="onError"
      />
      <span class="cf-skeleton" :class="{ loaded }" aria-hidden="true" />
      <span v-if="count > 1" class="cf-count has-art-count mono">×{{ count }}</span>
    </template>

    <template v-else>
      <div class="motif" :data-motif="card.motif" />
      <div class="glow" v-if="card.rarity === 'SSR'" />
      <div class="cf-top">
        <span class="mono cf-id">{{ subject?.short }} · {{ card.id.slice(-2) }}</span>
        <span class="rail" :class="card.rarity.toLowerCase()">{{ card.rarity }}</span>
      </div>
      <div class="cf-mid">
        <div v-if="!owned" class="cf-lock"><AppIcon name="lock" :size="18" /></div>
        <div class="cf-name">{{ owned ? card.name : '???' }}</div>
        <div v-if="owned" class="cf-line">{{ card.line }}</div>
      </div>
      <div class="cf-bottom">
        <span class="cf-kn">{{ owned ? knowledge?.title : '???' }}</span>
        <span v-if="count > 1" class="cf-count mono">×{{ count }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.cardface {
  aspect-ratio: 3 / 4;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: linear-gradient(160deg, var(--bg-2), var(--bg-1) 60%);
  position: relative;
  overflow: hidden;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 6px 16px rgba(0,0,0,0.18);
  isolation: isolate;
}
.cardface.small { padding: 8px; border-radius: 10px; }
.cardface.r { border-color: color-mix(in srgb, var(--sky) 40%, transparent); }
.cardface.sr { border-color: color-mix(in srgb, var(--lilac) 50%, transparent); }
.cardface.ssr { border-color: color-mix(in srgb, var(--amber) 60%, transparent); }
.cardface.locked {
  filter: saturate(0.18);
  opacity: .82;
  border-style: dashed;
  background-image: repeating-linear-gradient(135deg, color-mix(in srgb, var(--bg-2) 88%, transparent) 0 8px, var(--bg-1) 8px 16px);
}
.cardface.locked .motif { opacity: .22; }
.cardface.locked::before {
  content: '';
  position: absolute;
  left: 22%;
  top: 18%;
  width: 56%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--text-3) 34%, transparent);
  pointer-events: none;
}
.cardface.locked::after {
  content: '';
  position: absolute;
  left: 30%;
  top: 25%;
  width: 40%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--text-3) 18%, transparent);
  pointer-events: none;
}
.cf-lock { width: 34px; height: 34px; border-radius: 50%; border: 1px dashed var(--line-strong); display: grid; place-items: center; color: var(--text-3); margin-bottom: 10px; background: color-mix(in srgb, var(--bg-2) 60%, transparent); }
.cardface.small .cf-lock { width: 28px; height: 28px; margin-bottom: 6px; }

/* 已拥有：整张卡面就是生成好的 SVG 画面，组件只负责装载与裁切。 */
.cardface.has-art {
  display: block;
  padding: 0;
  border: 0;
  background: var(--bg-2);
  box-shadow: var(--card-shadow);
}
.cardface.has-art.small { border-radius: 10px; }
.cf-art,
.cf-skeleton {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.cf-art {
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity .34s var(--ease);
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
.cf-art.loaded { opacity: 1; }
.cf-skeleton {
  background: linear-gradient(118deg, var(--bg-3), var(--bg-1) 44%, var(--bg-3));
  opacity: 1;
  transition: opacity .34s var(--ease);
  pointer-events: none;
}
.cf-skeleton.loaded { opacity: 0; }
.has-art-count {
  position: absolute;
  right: 8px;
  bottom: 8px;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  background: color-mix(in srgb, var(--bg-1) 84%, transparent);
  color: var(--amber-ink);
  backdrop-filter: blur(6px);
}
.cardface.small .has-art-count { right: 6px; bottom: 6px; font-size: 9px; padding: 1px 5px; }

.motif {
  position: absolute; inset: 0; opacity: 0.5; z-index: -1;
  background-image:
    radial-gradient(circle at 78% 18%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 55%),
    repeating-linear-gradient(45deg, color-mix(in srgb, var(--accent) 6%, transparent) 0 1px, transparent 1px 9px);
}
.motif[data-motif='grid'] { background-image: linear-gradient(color-mix(in srgb, var(--accent) 10%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--accent) 10%, transparent) 1px, transparent 1px), radial-gradient(circle at 30% 80%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%); background-size: 12px 12px, 12px 12px, auto; }
.motif[data-motif='orbit'] { background-image: repeating-radial-gradient(circle at 50% 50%, transparent 0 12px, color-mix(in srgb, var(--accent) 12%, transparent) 12px 13px), radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--accent) 25%, transparent), transparent 65%); }
.motif[data-motif='wave'] { background-image: repeating-linear-gradient(-20deg, color-mix(in srgb, var(--accent) 9%, transparent) 0 2px, transparent 2px 14px), radial-gradient(circle at 20% 30%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%); }
.motif[data-motif='circuit'] { background-image: radial-gradient(color-mix(in srgb, var(--accent) 18%, transparent) 1px, transparent 1.5px), repeating-linear-gradient(90deg, color-mix(in srgb, var(--accent) 7%, transparent) 0 1px, transparent 1px 20px); background-size: 16px 16px, auto; }
.motif[data-motif='lattice'] { background-image: repeating-linear-gradient(60deg, color-mix(in srgb, var(--accent) 8%, transparent) 0 1px, transparent 1px 12px), repeating-linear-gradient(-60deg, color-mix(in srgb, var(--accent) 8%, transparent) 0 1px, transparent 1px 12px); }
.motif[data-motif='stack'] { background-image: repeating-linear-gradient(0deg, transparent 0 10px, color-mix(in srgb, var(--accent) 12%, transparent) 10px 12px), radial-gradient(circle at 80% 85%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 55%); }
.motif[data-motif='prism'] { background-image: conic-gradient(from 210deg at 70% 25%, transparent, color-mix(in srgb, var(--accent) 18%, transparent), transparent 55%); }
.motif[data-motif='tower'] { background-image: linear-gradient(180deg, color-mix(in srgb, var(--accent) 18%, transparent), transparent 40%), repeating-linear-gradient(90deg, transparent 0 14px, color-mix(in srgb, var(--accent) 8%, transparent) 14px 15px); }
.motif[data-motif='halo'] { background-image: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent) 34%, transparent), transparent 62%), radial-gradient(circle at 50% 42%, transparent 0 34%, color-mix(in srgb, var(--accent) 12%, transparent) 35% 36%, transparent 37%); }
.motif[data-motif='branch'] { background-image: repeating-linear-gradient(120deg, color-mix(in srgb, var(--accent) 8%, transparent) 0 1px, transparent 1px 16px); }
.motif[data-motif='graph'] { background-image: radial-gradient(color-mix(in srgb, var(--accent) 20%, transparent) 1.5px, transparent 2px); background-size: 22px 22px; }

.glow { position: absolute; inset: -40%; background: conic-gradient(from 0deg, transparent 0 60%, color-mix(in srgb, var(--amber) 30%, transparent) 72%, transparent 82%); animation: sweep 6s linear infinite; z-index: -1; }
@keyframes sweep { to { transform: rotate(360deg); } }

.cf-top { display: flex; justify-content: space-between; align-items: center; }
.cf-id { font-size: 9.5px; letter-spacing: 0.08em; color: var(--text-3); }
.rail { font-family: var(--font-mono); font-size: 9.5px; padding: 1px 5px; border-radius: 6px; border: 1px solid var(--line-strong); color: var(--text-2); }
.rail.r { color: var(--sky-ink); border-color: color-mix(in srgb, var(--sky) 45%, transparent); }
.rail.sr { color: var(--lilac-ink); border-color: color-mix(in srgb, var(--lilac) 45%, transparent); }
.rail.ssr { color: var(--amber-ink); border-color: color-mix(in srgb, var(--amber) 55%, transparent); }
.cf-mid { margin-top: auto; margin-bottom: auto; }
.cf-name { font-size: 19px; font-weight: 600; letter-spacing: 0.02em; margin-bottom: 6px; text-shadow: 0 2px 8px rgba(0,0,0,0.3); }
.cardface.small .cf-name { font-size: 14px; margin-bottom: 3px; }
.cf-line { font-size: 11px; line-height: 1.6; color: var(--text-2); }
.cardface.small .cf-line { font-size: 9.5px; }
.cf-bottom { display: flex; justify-content: space-between; align-items: flex-end; gap: 6px; border-top: 1px solid var(--line); padding-top: 7px; }
.cf-kn { font-size: 10px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cardface.locked .cf-kn { letter-spacing: .1em; }
.cf-count { font-size: 10px; color: var(--amber-ink); }
</style>


