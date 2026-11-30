<script setup>
import { computed, ref } from 'vue'
import { archive } from '../storage/archive.js'
import { useAuth } from '../composables/useAuth'
import { useCloud } from '../cloud/sync.js'
import { toast } from '../core/toast.js'
import AppIcon from './AppIcon.vue'

defineEmits(['login'])

const auth = useAuth()
const cloud = useCloud()
const confirmMode = ref(null)

const configured = computed(() => auth.isConfigured())
const status = computed(() => {
  const map = {
    'local-only': ['未登录', '登录后可把本机真实存档上传到数据库', '未连接'],
    ready: ['等待首次上传', '云端暂无存档，可把当前本机数据写入数据库', '待上传'],
    remote: ['云端已有存档', '可恢复到本机，或用本机数据覆盖云端', '可恢复'],
    linked: ['已连接', '本机存档已与云端建立同步', '已同步'],
    syncing: ['同步中', '正在与云端交换数据，请稍候', '同步中'],
    conflict: ['需要处理', '云端有更新，先恢复云端或确认覆盖', '冲突'],
    error: ['同步失败', '请查看下方错误信息后重试', '异常']
  }
  return map[cloud.state.status] || map.error
})
const badgeClass = computed(() => `badge-${cloud.state.status === 'linked' ? 'ok' : cloud.state.status === 'conflict' || cloud.state.status === 'error' ? 'bad' : cloud.state.status === 'syncing' ? 'wait' : 'idle'}`)
const localSummary = computed(() => ({
  answered: archive.profile?.totals?.answered || 0,
  points: archive.profile?.points || 0,
  sessions: archive.sessions?.length || 0
}))
const lastSync = computed(() => {
  const raw = cloud.state.lastSyncedAt
  if (!raw) return '从未'
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return '从未'
  return d.toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
})
const usageText = computed(() => {
  const u = cloud.state.usage
  if (!u) return ''
  return `云端存档 ${fmtBytes(u.archive_bytes)} · 历史 ${u.versions_count || 0} 版`
})

function fmtBytes(n) {
  n = Number(n) || 0
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / 1024 / 1024).toFixed(2)} MB`
}

function requestUpload() {
  if (cloud.state.busy) return
  if (cloud.state.remoteExists && !cloud.state.linked) {
    confirmMode.value = 'upload'
    return
  }
  doUpload()
}

async function doUpload({ force = false } = {}) {
  confirmMode.value = null
  try {
    const row = await cloud.upload({ force })
    if (row) toast(`已上传到云端 · revision ${row.revision}`, 'info')
  } catch (e) {
    if (e.code !== 'E_CONFLICT') toast(e.message || '上传失败', 'error')
  }
}

function requestPull() {
  if (cloud.state.busy) return
  if (!cloud.state.remoteExists) {
    toast('云端还没有存档', 'error')
    return
  }
  confirmMode.value = 'pull'
}

async function doPull() {
  confirmMode.value = null
  try {
    await cloud.pull()
    toast('已从云端恢复，当前数据已刷新', 'info')
  } catch (e) {
    toast(e.message || '恢复失败', 'error')
  }
}

async function confirmAction() {
  if (confirmMode.value === 'upload') await doUpload({ force: true })
  else if (confirmMode.value === 'pull') await doPull()
}
</script>

<template>
  <section class="card card-pad">
    <div class="card-label">CLOUD</div>
    <h2 class="set-h">云端同步</h2>

    <div v-if="!configured" class="cloud-empty tiny dim">
      云端服务尚未配置，当前只能使用本地存档。
    </div>

    <div v-else-if="!auth.state.user" class="cloud-empty">
      <div class="tiny dim">登录后可把本机真实存档上传到数据库，换设备时再恢复。</div>
      <button class="btn btn-primary btn-sm" @click="$emit('login')">登录 / 注册</button>
    </div>

    <div v-else>
      <div class="cloud-head">
        <div>
          <div class="tiny" style="font-weight: 700">{{ status[0] }}</div>
          <div class="tiny dim" style="margin-top: 3px">{{ status[1] }}</div>
        </div>
        <span class="cloud-badge" :class="badgeClass">{{ status[2] }}</span>
      </div>

      <div class="cloud-stats">
        <span>本机 {{ localSummary.answered }} 题 · {{ localSummary.points }} 积分 · {{ localSummary.sessions }} 套</span>
        <span>云端 revision {{ cloud.state.revision || '—' }}</span>
        <span>存档 {{ cloud.state.sizeBytes ? fmtBytes(cloud.state.sizeBytes) : '—' }}</span>
        <span>上次同步 {{ lastSync }}</span>
      </div>

      <div v-if="usageText" class="tiny dim cloud-usage">{{ usageText }}</div>
      <div v-if="cloud.state.error" class="cloud-error tiny">{{ cloud.state.error }}</div>

      <div v-if="confirmMode" class="cloud-confirm">
        <div class="tiny">
          {{ confirmMode === 'upload' ? '云端已有存档，上传会用本机数据覆盖云端。' : '恢复会用云端存档覆盖本机当前数据，恢复前会自动备份。' }}
        </div>
        <div class="row" style="margin-top: 10px">
          <button class="btn btn-primary btn-sm" :disabled="cloud.state.busy" @click="confirmAction">
            {{ confirmMode === 'upload' ? '确认覆盖并上传' : '确认恢复云端' }}
          </button>
          <button class="btn btn-text btn-sm" @click="confirmMode = null">取消</button>
        </div>
      </div>

      <div class="row cloud-actions">
        <button class="btn btn-primary btn-sm" :disabled="cloud.state.busy" @click="requestUpload">
          <AppIcon name="upload" :size="14" /> {{ cloud.state.busy ? '同步中…' : '上传本机数据' }}
        </button>
        <button class="btn btn-ghost btn-sm" :disabled="cloud.state.busy || !cloud.state.remoteExists" @click="requestPull">
          <AppIcon name="download" :size="14" /> 从云端恢复
        </button>
        <button class="btn btn-text btn-sm" :disabled="cloud.state.busy" @click="cloud.refresh">刷新状态</button>
      </div>

      <div class="cloud-foot">
        <div class="tiny dim">连上云端后，保存动作会自动在 10 秒内上传；冲突时不会自动覆盖。</div>
        <button class="switch" :class="{ on: cloud.state.auto }" role="switch" :aria-checked="cloud.state.auto" @click="cloud.setAuto(!cloud.state.auto)"><i /></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cloud-empty { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 6px 0 2px; }
.cloud-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; margin-top: 2px; }
.cloud-badge { flex: 0 0 auto; border: 1px solid var(--line); border-radius: 999px; padding: 3px 9px; font-size: 11px; font-weight: 700; letter-spacing: .02em; }
.badge-idle { color: var(--text-3); background: var(--bg-2); }
.badge-wait { color: var(--amber, #d19a3d); border-color: color-mix(in srgb, var(--amber, #d19a3d) 40%, var(--line)); background: color-mix(in srgb, var(--amber, #d19a3d) 10%, transparent); }
.badge-ok { color: var(--green, #58b98a); border-color: color-mix(in srgb, var(--green, #58b98a) 40%, var(--line)); background: color-mix(in srgb, var(--green, #58b98a) 10%, transparent); }
.badge-bad { color: var(--rose, #d46b7a); border-color: color-mix(in srgb, var(--rose, #d46b7a) 40%, var(--line)); background: color-mix(in srgb, var(--rose, #d46b7a) 10%, transparent); }
.cloud-stats { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 12px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg-2); font-size: 11.5px; color: var(--text-3); }
.cloud-usage { margin-top: 8px; }
.cloud-error { margin-top: 10px; padding: 8px 10px; border-radius: 9px; color: var(--rose, #d46b7a); background: color-mix(in srgb, var(--rose, #d46b7a) 8%, transparent); border: 1px solid color-mix(in srgb, var(--rose, #d46b7a) 25%, var(--line)); }
.cloud-confirm { margin-top: 12px; padding: 10px 12px; border-radius: 10px; border: 1px solid color-mix(in srgb, var(--amber, #d19a3d) 35%, var(--line)); background: color-mix(in srgb, var(--amber, #d19a3d) 8%, transparent); }
.cloud-actions { margin-top: 14px; flex-wrap: wrap; }
.cloud-foot { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); }
</style>
