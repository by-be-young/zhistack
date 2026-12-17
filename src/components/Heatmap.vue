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
      <div v-if="showWeekday" class="wk" aria-hidden="true">
        <span v-for="(w, i) in WEEK" :key="w">{{ i % 2 === 0 ? w : '' }}</span>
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
/* 流式格子：列宽按容器等分（上限 30px），宽屏把卡片撑满，窄屏自动缩到 11px 保底 */
.heat-body { display: flex; align-items: stretch; gap: 8px; overflow-x: auto; padding: 2px 2px 4px; }
.wk { flex: 0 0 auto; width: 10px; display: grid; grid-template-rows: repeat(7, 1fr); gap: 4px; }
.wk span { font-size: 9px; color: var(--text-3); display: flex; align-items: center; justify-content: flex-end; line-height: 1; }
.cols {
  flex: 1 1 auto; min-width: 0;
  display: grid; grid-auto-flow: column; grid-auto-columns: minmax(11px, 30px);
  justify-content: space-between; gap: 4px;
}
.col { display: grid; grid-template-rows: repeat(7, auto); gap: 4px; min-width: 0; }
.cell { width: 100%; aspect-ratio: 1 / 1; border-radius: 4px; display: block; transition: transform .12s var(--ease); }
.cell.l0 { background: var(--line); }
.cell.l1 { background: color-mix(in srgb, var(--mint) 24%, var(--bg-1)); }
.cell.l2 { background: color-mix(in srgb, var(--mint) 46%, var(--bg-1)); }
.cell.l3 { background: color-mix(in srgb, var(--mint) 68%, var(--bg-1)); }
.cell.l4 { background: var(--mint); }
.cols .cell:hover { position: relative; z-index: 1; transform: scale(1.22); outline: 1.5px solid var(--mint); outline-offset: 1px; }
.legend { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; flex-wrap: wrap; gap: 6px; }
.scale { display: flex; align-items: center; gap: 4px; }
.scale .cell { width: 11px; height: 11px; aspect-ratio: auto; }
.heat-tip {
  position: fixed; z-index: 80; transform: translate(-50%, -100%);
  padding: 5px 9px; border-radius: 6px; pointer-events: none;
  background: var(--bg-3); border: 1px solid var(--line-strong);
  color: var(--text); font-size: 11px; white-space: nowrap;
  box-shadow: var(--elev-1); font-variant-numeric: tabular-nums;
}
/* 320–380px 窄屏收紧间距，20 周热力也能一屏放下 */
@media (max-width: 380px) {
  .heat-body { gap: 6px; }
  .wk, .col { gap: 3px; }
  .cols { grid-auto-columns: minmax(10px, 30px); gap: 3px; }
  .cell { border-radius: 3px; }
  .scale .cell { width: 10px; height: 10px; }
}
</style>