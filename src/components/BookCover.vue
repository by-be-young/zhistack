<script setup>
import { subjectMap } from '../data/index.js'

defineProps({
  book: { type: Object, required: true }
})
</script>

<template>
  <div class="cover" :style="{ '--sub': `var(--sub-${book.subject})` }">
    <span class="cover-spine" />
    <div class="cover-top">
      <span class="cover-sub">{{ subjectMap[book.subject]?.short }}</span>
    </div>
    <div class="cover-title">{{ book.title }}</div>
    <span class="cover-rule" aria-hidden="true" />
    <div class="cover-foot">
      <span class="cover-author">{{ book.author }}</span>
      <span class="cover-seal">知栈</span>
    </div>
  </div>
</template>

<style scoped>
/* 书封按容器宽度自适应：收藏书架大封面（≥113px）与书卡缩略封面（≈96px）共用 */
.cover {
  container-type: inline-size;
  position: relative;
  display: flex; flex-direction: column;
  width: 100%;
  aspect-ratio: 1 / 1.414;
  padding: 11px 11px 10px 15px;
  border-radius: 3px 10px 10px 3px;
  border: 1px solid var(--line-strong);
  background: linear-gradient(165deg, color-mix(in srgb, var(--bg-1) 92%, #fff 8%) 0%, var(--bg-2) 74%, color-mix(in srgb, var(--bg-2) 88%, #000 12%) 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, #fff 8%, transparent),
    0 14px 20px -8px rgba(0, 0, 0, 0.34),
    0 3px 6px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}
.cover::before {
  content: '';
  position: absolute; left: 5px; top: 0; bottom: 0; width: 7px;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.14), transparent);
  pointer-events: none;
}
.cover::after {
  content: '';
  position: absolute; inset: 0;
  background-image: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.035) 0 1px, transparent 1px 4px);
  opacity: 0.5;
  pointer-events: none;
}
.cover-spine {
  position: absolute; left: 0; top: 0; bottom: 0; width: 5px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--sub) 62%, transparent), color-mix(in srgb, var(--sub) 28%, transparent));
  z-index: 1;
}
.cover-top { position: relative; flex: 0 0 auto; display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
.cover-sub {
  font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--sub);
}
.cover-title {
  position: relative;
  flex: 0 0 auto;
  margin-top: 12px;
  font-family: var(--font-display);
  font-size: 16px;
  line-height: 1.45;
  color: var(--text);
  letter-spacing: 0.01em;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.cover-rule {
  width: 24px; height: 1px; margin-top: 12px;
  background: color-mix(in srgb, var(--sub) 52%, transparent);
}
.cover-foot { position: relative; flex: 0 0 auto; display: flex; align-items: flex-end; justify-content: space-between; gap: 6px; margin-top: auto; padding-top: 8px; }
.cover-author {
  font-size: 9px; line-height: 1.45; color: var(--text-3);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.cover-seal {
  flex: 0 0 auto; width: 20px; height: 20px;
  display: grid; place-items: center;
  border: 1px solid color-mix(in srgb, var(--rose) 55%, transparent);
  border-radius: 3px;
  color: var(--rose-ink);
  font-family: var(--font-display); font-size: 7.5px; line-height: 1;
  transform: rotate(-4deg); opacity: 0.85;
}

@container (max-width: 112px) {
  .cover { padding: 10px 9px 9px 13px; }
  .cover-title { margin-top: 9px; font-size: 13.5px; line-height: 1.42; }
  .cover-sub { font-size: 8px; }
  .cover-rule { width: 20px; margin-top: 9px; }
  .cover-author { font-size: 8px; }
  .cover-seal { width: 17px; height: 17px; font-size: 6.5px; }
}

@container (max-width: 96px) {
  .cover { padding: 8px 7px 7px 11px; }
  .cover-sub { font-size: 7.5px; }
  .cover-title { margin-top: 6px; font-size: 11px; line-height: 1.42; letter-spacing: 0; }
  .cover-rule { display: none; }
  .cover-foot { padding-top: 5px; }
  .cover-author {
    font-size: 7px; white-space: nowrap;
    display: block; text-overflow: ellipsis;
  }
  .cover-seal { width: 14px; height: 14px; font-size: 5.5px; }
}
</style>