<script setup>
import { readerPrefs, setReaderPref } from '../core/readerPrefs.js'

const props = defineProps({
  sizeKey: { type: String, default: 'fontSize' },
  min: { type: Number, default: 15 },
  max: { type: Number, default: 23 },
  sizeStep: { type: Number, default: 1 },
  showLine: Boolean,
  lineMin: { type: Number, default: 1.7 },
  lineMax: { type: Number, default: 2.4 },
  lineStep: { type: Number, default: 0.15 },
})

const prefs = readerPrefs()
function bumpLine(d) {
  setReaderPref('lineHeight', prefs.lineHeight + d, { min: props.lineMin, max: props.lineMax })
}
function bumpSize(d) {
  setReaderPref(props.sizeKey, prefs[props.sizeKey] + d, { min: props.min, max: props.max })
}
</script>

<template>
  <div class="rc">
    <div v-if="showLine" class="rc-group" title="行距">
      <button type="button" class="icon-btn rc-btn" aria-label="减小行距" :disabled="prefs.lineHeight <= lineMin" @click="bumpLine(-lineStep)">−</button>
      <span class="tiny dim mono rc-val">行距</span>
      <button type="button" class="icon-btn rc-btn" aria-label="增大行距" :disabled="prefs.lineHeight >= lineMax" @click="bumpLine(lineStep)">+</button>
    </div>
    <div class="rc-group" title="字号">
      <button type="button" class="icon-btn rc-btn" aria-label="缩小字号" :disabled="prefs[sizeKey] <= min" @click="bumpSize(-sizeStep)">A−</button>
      <span class="tiny dim mono rc-val">{{ prefs[sizeKey] }}</span>
      <button type="button" class="icon-btn rc-btn" aria-label="放大字号" :disabled="prefs[sizeKey] >= max" @click="bumpSize(sizeStep)">A+</button>
    </div>
  </div>
</template>

<style scoped>
.rc { display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.rc-group { display: inline-flex; align-items: center; gap: 2px; padding: 0 3px; border-left: 1px dashed var(--line); }
.rc-group:first-child { border-left: 0; }
.rc-btn { width: 28px; height: 28px; font-size: 11px; border-radius: 6px; }
.rc-btn:disabled { opacity: .4; cursor: default; }
.rc-val { min-width: 24px; text-align: center; }
@media (max-width: 900px) {
  .rc { gap: 2px; flex-wrap: nowrap; }
  .rc-group { gap: 1px; padding: 0 2px; }
  .rc-btn { width: 36px; height: 36px; font-size: 11.5px; }
  .rc-val { min-width: 22px; }
}
</style>