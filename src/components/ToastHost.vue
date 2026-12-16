<script setup>
import { toasts, dismissToast, runToastAction, pauseToast, resumeToast } from '../core/toast.js'
import AppIcon from './AppIcon.vue'

const ICONS = { success: 'check', error: 'alert', warn: 'alert', info: 'info' }
</script>

<template>
  <div class="toast-host" aria-live="polite">
    <div
      v-for="t in toasts" :key="t.id"
      class="toast" :class="t.type"
      @click="dismissToast(t.id)"
      @mouseenter="pauseToast(t)"
      @mouseleave="resumeToast(t)"
    >
      <AppIcon :name="ICONS[t.type] || 'info'" :size="14" class="t-ico" />
      <span class="t-text">{{ t.text }}</span>
      <button v-if="t.action" type="button" class="t-action" @click.stop="runToastAction(t)">{{ t.action.label }}</button>
      <span class="t-progress" :style="{ animationDuration: t.ttl + 'ms', animationPlayState: t.paused ? 'paused' : 'running' }" aria-hidden="true" />
    </div>
  </div>
</template>