<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  value: { type: Number, default: 0 },
  duration: { type: Number, default: 400 },
  decimals: { type: Number, default: 0 }
})

const shown = ref(0)
let raf = 0
let from = 0
let start = 0
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function run(target) {
  cancelAnimationFrame(raf)
  const end = Number.isFinite(target) ? target : 0
  if (reduce) { shown.value = end; return }
  from = shown.value
  start = performance.now()
  const step = (now) => {
    const p = Math.min(1, (now - start) / props.duration)
    const e = 1 - Math.pow(1 - p, 3)
    shown.value = from + (end - from) * e
    if (p < 1) raf = requestAnimationFrame(step)
    else shown.value = end
  }
  raf = requestAnimationFrame(step)
}

watch(() => props.value, (v) => run(v), { immediate: true })
onBeforeUnmount(() => cancelAnimationFrame(raf))

const formatted = computed(() => {
  const n = shown.value
  if (props.decimals > 0) return n.toFixed(props.decimals)
  return String(Math.round(n))
})
</script>

<template>
  <span class="num-anim">{{ formatted }}</span>
</template>

<style scoped>
.num-anim { font-variant-numeric: tabular-nums; }
</style>