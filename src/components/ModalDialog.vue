<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  open: Boolean,
  title: { type: String, default: '' },
  width: { type: Number, default: 560 },
  closable: { type: Boolean, default: true },
})
const emit = defineEmits(['close'])

const panel = ref(null)
let titleSeq = 0
const titleId = `modal-title-${Math.random().toString(36).slice(2, 8)}${titleSeq}`
let lastActive = null

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function focusFirst() {
  const root = panel.value
  if (!root) return
  const list = [...root.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null || el === document.activeElement)
  ;(list[0] || root).focus({ preventScroll: true })
}

function close() {
  if (props.closable) emit('close')
}

function onKey(e) {
  if (!props.open) return
  if (e.key === 'Escape') {
    if (props.closable) { e.stopPropagation(); emit('close') }
    return
  }
  if (e.key !== 'Tab' || !panel.value) return
  const list = [...panel.value.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null)
  if (!list.length) { e.preventDefault(); panel.value.focus(); return }
  const first = list[0]
  const last = list[list.length - 1]
  if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.value)) {
    e.preventDefault(); last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus()
  }
}

let lockCount = 0
function lockScroll() { lockCount++; document.body.classList.add('modal-open') }
function unlockScroll() { lockCount = Math.max(0, lockCount - 1); if (!lockCount) document.body.classList.remove('modal-open') }

watch(() => props.open, async (open) => {
  if (open) {
    lastActive = document.activeElement
    lockScroll()
    await nextTick()
    focusFirst()
  } else {
    unlockScroll()
    if (lastActive?.focus) lastActive.focus({ preventScroll: true })
    lastActive = null
  }
})

onMounted(() => window.addEventListener('keydown', onKey, true))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey, true)
  if (props.open) unlockScroll()
})
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="overlay" @click.self="close">
      <div
        ref="panel" class="modal" tabindex="-1"
        :style="{ width: `min(${width}px, 100%)` }"
        role="dialog" aria-modal="true" :aria-labelledby="title ? titleId : undefined"
      >
        <div class="modal-head">
          <h3 :id="titleId">{{ title }}</h3>
          <button v-if="closable" class="icon-btn" aria-label="关闭" @click="emit('close')"><AppIcon name="x" :size="15" /></button>
        </div>
        <div class="modal-body"><slot /></div>
        <div v-if="$slots.footer" class="modal-foot"><slot name="footer" /></div>
      </div>
    </div>
  </teleport>
</template>