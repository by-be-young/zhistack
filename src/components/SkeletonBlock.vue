<script setup>
// 轻量骨架屏：替代纯文字「正在加载…」，避免布局在加载完成瞬间跳动
defineProps({
  lines: { type: Number, default: 4 },
  tall: Boolean,
})
</script>

<template>
  <div class="skeleton" :class="{ tall }" role="status" aria-label="正在加载">
    <i
      v-for="n in lines" :key="n" class="sk-line"
      :style="{ width: (n === lines ? 58 : 82 + ((n * 13) % 14)) + '%' }"
    />
  </div>
</template>

<style scoped>
.skeleton { display: flex; flex-direction: column; gap: 12px; padding: 6px 0; }
.skeleton.tall { gap: 16px; padding: 16px 0; }
.sk-line {
  display: block; height: 13px; border-radius: 6px;
  background: linear-gradient(90deg, var(--bg-2) 25%, color-mix(in srgb, var(--bg-2) 40%, var(--line)) 50%, var(--bg-2) 75%);
  background-size: 200% 100%;
  animation: sk-shimmer 1.4s ease-in-out infinite;
}
.skeleton.tall .sk-line { height: 18px; }
.skeleton.tall .sk-line:first-child { height: 26px; width: 44% !important; }
@keyframes sk-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-line { animation: none; }
}
</style>