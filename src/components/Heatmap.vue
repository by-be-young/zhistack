<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  columns: { type: Array, default: () => [] },
  showWeekday: { type: Boolean, default: true }
})

const WEEK = ['一', '二', '三', '四', '五', '六', '日']
const total = computed(() => props.columns.flat().reduce((s, c) => s + c.count, 0))
const tip = ref(null)

function showTip(e, cell) {
  const r = e.target.getBoundingClientRect()
  const vw = window.innerWidth || 1024
  // 首尾列靠近屏幕边缘时把气泡收回视口内，避免被裁切
  tip.value = {
    x: Math.min(vw - 68, Math.max(68, r.left + r.width / 2)),
    y: Math.max(44, r.top - 6),
    text: `${cell.key} · ${cell.count} 题`
  }
}
function hideTip() { tip.value = null }
</script>

<template>
  <div class="heat">
    <div class="heat-body">
      <div v-if="showWeekday" class="wk">
        <span v-for="(w, i) in WEEK" :key="w" :class="{ odd: i % 2 === 0 }">{{ i % 2 === 0 ? w : '' }}</span>
      </div>
      <div class="cols">
        <div v-for="(col, i) in columns" :key="i" class="col">
          <div
            v-for="cell in col" :key="cell.key"
            class="cell" :class="`l${cell.level}`"
            @mouseenter="showTip($event, cell)"
            @mouseleave="hideTip"
          />
        </div>
      </div>
    </div>
    <div class="legend">
      <span class="tiny dim">近 {{ columns.length }} 周 · 共 {{ total }} 题</span>
      <span class="scale tiny dim">少 <i class="cell l0" /><i class="cell l1" /><i class="cell l2" /><i class="cell l3" /><i class="cell l4" /> 多</span>
    </div>
    <div v-if="tip" class="heat-tip" :style="{ left: tip.x + 'px', top: tip.y + 'px' }">{{ tip.text }}</div>
  </div>
</template>

<style scoped>
.heat { width: 100%; }
.heat-body { display: flex; gap: 6px; overflow-x: auto; padding: 2px 2px 6px; }
.wk { display: grid; grid-template-rows: repeat(7, 14px); gap: 3px; }
.wk span { font-size: 9px; color: var(--text-3); line-height: 14px; text-align: right; }
.cols { display: flex; gap: 3px; }
.col { display: grid; grid-template-rows: repeat(7, 14px); gap: 3px; }
.cell { width: 14px; height: 14px; border-radius: 3px; display: inline-block; transition: transform .12s var(--ease); }
.cell.l0 { background: var(--line); }
.cell.l1 { background: color-mix(in srgb, var(--mint) 24%, var(--bg-1)); }
.cell.l2 { background: color-mix(in srgb, var(--mint) 46%, var(--bg-1)); }
.cell.l3 { background: color-mix(in srgb, var(--mint) 68%, var(--bg-1)); }
.cell.l4 { background: var(--mint); }
.cols .cell:hover { position: relative; z-index: 1; transform: scale(1.28); outline: 1.5px solid var(--mint); outline-offset: 1px; }
.legend { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; flex-wrap: wrap; gap: 6px; }
.scale { display: flex; align-items: center; gap: 4px; }
.scale .cell { width: 11px; height: 11px; }
.heat-tip {
  position: fixed; z-index: 80; transform: translate(-50%, -100%);
  padding: 5px 9px; border-radius: 6px; pointer-events: none;
  background: var(--bg-3); border: 1px solid var(--line-strong);
  color: var(--text); font-size: 11px; white-space: nowrap;
  box-shadow: var(--elev-1); font-variant-numeric: tabular-nums;
}
/* 320–360px 窄屏缩小方块，16 周热力也能一屏放下 */
@media (max-width: 380px) {
  .heat-body { gap: 4px; }
  .wk, .col { grid-template-rows: repeat(7, 12px); gap: 2px; }
  .wk span { font-size: 8px; line-height: 12px; }
  .cols { gap: 2px; }
  .cell { width: 12px; height: 12px; border-radius: 2.5px; }
  .scale .cell { width: 10px; height: 10px; }
}
</style>