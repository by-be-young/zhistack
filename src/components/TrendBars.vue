<script setup>
import { computed } from 'vue'
import { dayKey } from '../core/time.js'

const props = defineProps({
  days: { type: Array, default: () => [] },
  goal: { type: Number, default: 20 }
})

const WD = ['日', '一', '二', '三', '四', '五', '六']
const today = dayKey()

function weekdayOf(key) {
  const [y, m, d] = key.split('-').map(Number)
  return WD[new Date(y, m - 1, d).getDay()]
}

// 顶部留 12% 余量：达标那天的柱子也能高过目标线，目标线不会贴顶
const max = computed(() => {
  const peak = props.days.reduce((m, d) => Math.max(m, d.answered || 0), 0)
  return Math.max(props.goal * 1.25, peak * 1.08, 1)
})
const goalPct = computed(() => (props.goal / max.value) * 100)

const rows = computed(() => props.days.map(d => ({
  ...d,
  wd: weekdayOf(d.key),
  isToday: d.key === today,
  met: (d.answered || 0) >= props.goal,
  h: d.answered ? Math.max(4, (d.answered / max.value) * 100) : 0
})))

const total = computed(() => props.days.reduce((s, d) => s + (d.answered || 0), 0))
const aria = computed(() => `近 ${props.days.length} 天共做 ${total.value} 题，虚线为每日目标 ${props.goal} 题`)
</script>

<template>
  <div class="tb" role="img" :aria-label="aria">
    <div class="tb-plot">
      <div class="tb-goal" :style="{ bottom: goalPct + '%' }" aria-hidden="true" />
      <div class="tb-cols">
        <div
          v-for="d in rows" :key="d.key"
          class="tb-col" :class="{ today: d.isToday }"
        >
          <div class="tb-bar-col" :style="{ height: d.h + '%' }">
            <i class="tb-bar" :class="{ met: d.met }" />
            <div class="tb-tip">
              <b>{{ d.label }} · 周{{ d.wd }}</b>
              <span>{{ d.answered }} 题{{ d.answered ? ` · 正确率 ${d.accuracy}%` : '' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="tb-axis" aria-hidden="true">
      <span v-for="d in rows" :key="d.key" :class="{ today: d.isToday }">{{ d.isToday ? '今' : d.wd }}</span>
    </div>
  </div>
</template>

<style scoped>
.tb { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.tb-plot {
  position: relative; flex: 1; min-height: 152px;
  border-bottom: 1px solid var(--line);
  margin-top: 4px;
}
.tb-goal {
  position: absolute; left: 0; right: 0; height: 0; z-index: 1;
  border-top: 1px dashed color-mix(in srgb, var(--amber) 72%, transparent);
  pointer-events: none;
}
.tb-cols { position: absolute; inset: 0; display: flex; align-items: flex-end; gap: 6px; }
.tb-col { flex: 1 1 0; height: 100%; position: relative; display: flex; align-items: flex-end; }
.tb-col.today { background: color-mix(in srgb, var(--mint) 7%, transparent); border-radius: 6px 6px 0 0; margin: 0 -2px; }
.tb-bar-col { position: relative; width: 100%; }
.tb-bar {
  display: block; width: 100%; height: 100%;
  border-radius: 6px 6px 2px 2px;
  background: color-mix(in srgb, var(--mint) 34%, var(--bg-1));
  transition: background 0.14s var(--ease);
}
.tb-bar.met { background: color-mix(in srgb, var(--mint) 78%, var(--bg-1)); }
.tb-col.today .tb-bar { background: linear-gradient(180deg, var(--mint), var(--mint-deep)); }
.tb-col:hover .tb-bar { background: var(--mint); }

.tb-tip {
  position: absolute; left: 50%; bottom: 100%; margin-bottom: 8px;
  transform: translateX(-50%) translateY(4px);
  display: flex; flex-direction: column; gap: 1px; white-space: nowrap;
  padding: 6px 10px; border-radius: 8px;
  background: var(--bg-3); border: 1px solid var(--line-strong);
  color: var(--text); font-size: 11px; line-height: 1.5;
  box-shadow: var(--elev-1); z-index: 6; pointer-events: none;
  opacity: 0; transition: opacity 0.14s var(--ease), transform 0.14s var(--ease);
}
.tb-tip b { font-weight: 600; }
.tb-tip span { color: var(--text-2); font-variant-numeric: tabular-nums; }
.tb-col:hover .tb-tip { opacity: 1; transform: translateX(-50%) translateY(0); }
/* 首尾列气泡贴边对齐，避免被卡片 overflow:hidden 裁掉 */
.tb-col:first-child .tb-tip { left: 0; transform: translateY(4px); }
.tb-col:first-child:hover .tb-tip { transform: translateY(0); }
.tb-col:last-child .tb-tip { left: auto; right: 0; transform: translateY(4px); }
.tb-col:last-child:hover .tb-tip { transform: translateY(0); }

.tb-axis { display: flex; gap: 6px; margin-top: 6px; }
.tb-axis span { flex: 1 1 0; text-align: center; font-family: var(--font-mono); font-size: 10px; color: var(--text-3); line-height: 1.2; }
.tb-axis span.today { color: var(--mint-ink); font-weight: 600; }

@media (max-width: 640px) {
  .tb-cols, .tb-axis { gap: 3px; }
  .tb-plot { min-height: 132px; }
  .tb-axis span { font-size: 9.5px; }
}
</style>