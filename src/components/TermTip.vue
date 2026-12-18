<script setup>
/* 术语英文字泡：全站单例。
   桌面：悬停 90ms 后浮出英文，移开 120ms 后收起；点击可钉住，再点同一术语或点空白处关闭。
   触屏：点按术语切换显示，点别处 / 滚动 / 旋转屏幕时收起。
   统一用 document 事件委托，正文由 v-html 渲染也能直接生效，不用每个页面重复接线。 */
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const GAP = 10
const EDGE = 10

const tip = ref(null)
const tipEl = ref(null)
let currentEl = null
let pinned = false
let showTimer = 0
let hideTimer = 0

function findTerm(target) {
  const el = target && target.closest ? target.closest('.term') : null
  return el && el.dataset.en ? el : null
}

function clearTimers() {
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
  showTimer = 0
  hideTimer = 0
}

function releaseEl() {
  if (currentEl) currentEl.classList.remove('is-open')
  currentEl = null
}

function hide(force = false) {
  if (pinned && !force) return
  clearTimers()
  releaseEl()
  pinned = false
  tip.value = null
}

function show(el, pin = false) {
  clearTimers()
  if (currentEl && currentEl !== el) currentEl.classList.remove('is-open')
  currentEl = el
  el.classList.add('is-open')
  pinned = pin
  const en = el.dataset.en || ''
  // 先放到屏幕外量宽高，下一帧再定位，避免长英文在边缘溢出
  tip.value = { en, left: -9999, top: -9999, place: 'top', arrow: 40, ready: false }
  nextTick(() => {
    if (currentEl !== el || !tipEl.value) return
    const r = el.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const w = tipEl.value.offsetWidth
    const h = tipEl.value.offsetHeight
    const cx = r.left + r.width / 2
    const place = r.top - GAP - h >= EDGE ? 'top' : 'bottom'
    const top = place === 'top' ? r.top - GAP - h : r.bottom + GAP
    const half = w / 2
    const min = EDGE + half
    const max = Math.max(min, vw - EDGE - half)
    const left = Math.min(Math.max(cx, min), max)
    const arrow = Math.round(Math.min(Math.max(cx - (left - half), 14), Math.max(14, w - 14)))
    // 极端情况下气泡会顶出视口上下沿，把它拉回来
    const clampedTop = Math.min(Math.max(top, EDGE), Math.max(EDGE, vh - EDGE - h))
    tip.value = { en, left, top: clampedTop, place, arrow, ready: true }
  })
}

function onOver(e) {
  const el = findTerm(e.target)
  if (!el) return
  if (e.relatedTarget && el.contains(e.relatedTarget)) return
  if (pinned) return
  if (el === currentEl) { clearTimeout(hideTimer); return }
  clearTimeout(showTimer)
  showTimer = setTimeout(() => show(el, false), 90)
}

function onOut(e) {
  const el = findTerm(e.target)
  if (!el) return
  if (e.relatedTarget && el.contains(e.relatedTarget)) return
  clearTimeout(showTimer)
  if (pinned) return
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => hide(), 120)
}

function onClick(e) {
  const el = findTerm(e.target)
  if (!el) {
    if (pinned) hide(true)
    return
  }
  if (pinned && currentEl === el) { hide(true); return }
  show(el, true)
}

function onKey(e) {
  if (e.key === 'Escape') hide(true)
}

function onScroll() {
  if (currentEl) hide(true)
}

function onResize() {
  if (currentEl) hide(true)
}

onMounted(() => {
  document.addEventListener('mouseover', onOver)
  document.addEventListener('mouseout', onOut)
  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKey)
  window.addEventListener('scroll', onScroll, true)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  clearTimers()
  releaseEl()
  document.removeEventListener('mouseover', onOver)
  document.removeEventListener('mouseout', onOut)
  document.removeEventListener('click', onClick)
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', onScroll, true)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="tip"
      ref="tipEl"
      class="term-tip"
      :class="[tip.place, { ready: tip.ready }]"
      role="tooltip"
      :style="{ left: tip.left + 'px', top: tip.top + 'px', '--dx': tip.arrow + 'px' }"
    >{{ tip.en }}</div>
  </Teleport>
</template>