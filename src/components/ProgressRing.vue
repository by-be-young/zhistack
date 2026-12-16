<script setup>
import { computed, onMounted, ref } from 'vue'

const props = defineProps({
  value: { type: Number, default: null },
  size: { type: Number, default: 64 },
  stroke: { type: Number, default: 4 },
  label: { type: String, default: '' },
  color: { type: String, default: 'mint' },
  gradient: { type: Boolean, default: false },
  hideValue: { type: Boolean, default: false }
})

const r = computed(() => (props.size - props.stroke) / 2)
const c = computed(() => 2 * Math.PI * r.value)
const pct = computed(() => Math.max(0, Math.min(100, props.value ?? 0)))
const target = computed(() => (c.value * pct.value) / 100)
const mounted = ref(false)
const gid = `ring-${Math.random().toString(36).slice(2, 9)}`
onMounted(() => { requestAnimationFrame(() => { mounted.value = true }) })

const colorVar = computed(() => ({
  mint: 'var(--mint)', amber: 'var(--amber)', rose: 'var(--rose)',
  lilac: 'var(--lilac)', sky: 'var(--sky)'
}[props.color] || 'var(--mint)'))
// 环内字号随环径缩放：40px 小环约 11px，100px 以上大环约 24–35px
const innerFont = computed(() => Math.max(11, Math.round(props.size * 0.24)) + 'px')
</script>

<template>
  <div class="ring" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :width="size" :height="size">
      <defs v-if="gradient">
        <linearGradient :id="gid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--mint)" />
          <stop offset="100%" stop-color="var(--lilac)" />
        </linearGradient>
      </defs>
      <circle :cx="size / 2" :cy="size / 2" :r="r" fill="none" stroke="var(--line)" :stroke-width="stroke" />
      <circle
        class="ring-fg"
        :cx="size / 2" :cy="size / 2" :r="r" fill="none"
        :stroke="gradient ? `url(#${gid})` : colorVar" :stroke-width="stroke" stroke-linecap="round"
        :stroke-dasharray="c"
        :stroke-dashoffset="mounted ? c - target : c"
        :transform="`rotate(-90 ${size / 2} ${size / 2})`"
      />
    </svg>
    <div class="ring-inner" :style="{ fontSize: innerFont }">
      <slot>
        <b v-if="!hideValue && value !== null">{{ value }}<small>%</small></b>
        <b v-else-if="!hideValue" class="dim">—</b>
        <span v-if="label">{{ label }}</span>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.ring { position: relative; display: grid; place-items: center; flex: 0 0 auto; }
.ring svg { position: absolute; inset: 0; }
.ring-fg { transition: stroke-dashoffset 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); }
.ring-inner { text-align: center; line-height: 1.1; }
.ring-inner b { font-size: 1em; font-variant-numeric: tabular-nums; display: block; }
.ring-inner b small { font-size: 0.55em; font-weight: 400; opacity: 0.6; }
.ring-inner span { font-size: 10px; color: var(--text-3); }
</style>