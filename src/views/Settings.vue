<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { archive, exportJSON, importArchive, inspectImport, applyImport, backupList, restoreBackup, resetArchive, usage, save } from '../storage/archive.js'
import { subjects, dataVersion, knowledge, questions, cards, papers } from '../data/index.js'
import { useApp } from '../stores/app.js'
import { useAuth } from '../composables/useAuth'
import { useProfile, NICKNAME_MAX, SIGNATURE_MAX } from '../cloud/profile.js'
import { dayKey } from '../core/time.js'
import { toast } from '../core/toast.js'
import ModalDialog from '../components/ModalDialog.vue'
import AuthModal from '../components/AuthModal.vue'
import AuthBrands from '../components/AuthBrands.vue'
import CloudPanel from '../components/CloudPanel.vue'
import AppIcon from '../components/AppIcon.vue'

const appVersion = '1.0.0'

const app = useApp()
const auth = useAuth()
const profile = useProfile()
const authOpen = ref(false)
const editOpen = ref(false)
const nickDraft = ref('')
const signatureDraft = ref('')
const profileError = ref('')

const displayName = computed(() => profile.state.nickname || (auth.state.user?.email || '').split('@')[0] || '考生')
const avatarChar = computed(() => Array.from(displayName.value || '?').slice(0, 1).join('').toUpperCase())
const avatarUrl = computed(() => (/^https?:\/\//.test(profile.state.avatarSeed || '') ? profile.state.avatarSeed : ''))
const signatureText = computed(() => profile.state.signature || '还没有个性签名')
const theme = computed(() => archive.settings.theme || 'light')
const partial = computed({
  get: () => archive.settings.partialCredit !== false,
  set: v => { archive.settings.partialCredit = v; save(true) }
})
// 书库「本节习题」是否进入练习中心抽题池；默认关闭，只在阅读页作答
const bookQuiz = computed({
  get: () => archive.settings.includeBookQuiz === true,
  set: v => { archive.settings.includeBookQuiz = v; save(true) }
})
const subjectsSel = computed(() => archive.settings.subjects)

const bytes = computed(() => usage())
const backups = ref([])
const pending = ref(null)
const showReset = ref(false)
const resetWord = ref('')
const fileInput = ref(null)
const importing = ref(false)
const paperTotal = computed(() => papers.reduce((n, p) => n + (p.questionCount || 0), 0))

const themes = [
  { id: 'dark', name: '深色', desc: '低亮度环境更稳' },
  { id: 'light', name: '浅色', desc: '默认，白纸感适合白天' },
  { id: 'system', name: '跟随系统', desc: '按系统外观自动切换' }
]

function setTheme(id) { app.setTheme(id) }

function download() {
  const blob = new Blob([exportJSON()], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `知栈-考研-备份-${dayKey()}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  toast('已导出 JSON 备份', 'info')
}

function onFile(e) {
  const f = e.target.files?.[0]
  if (!f) return
  const reader = new FileReader()
  reader.onload = () => {
    try {
      const info = inspectImport(String(reader.result))
      pending.value = info
    } catch (err) {
      const map = { E_PARSE: '文件不是合法 JSON', E_IMPORT_INVALID: '缺少必要字段，不是本应用的备份', E_VERSION_NEW: '备份来自更高版本，请升级后再导入' }
      toast(map[err.message] || '无法识别该文件', 'error')
    }
  }
  reader.readAsText(f)
  e.target.value = ''
}

function confirmImport() {
  if (!pending.value) return
  if (!pending.value.checksumOk) { toast('校验和不匹配，文件可能被修改', 'error'); return }
  importing.value = true
  applyImport(pending.value.payload)
  importing.value = false
  app.applyTheme(theme.value)
  pending.value = null
  toast('导入完成，页面数据已刷新', 'info')
  refreshBackups()
}

function refreshBackups() { backups.value = backupList() }

function doRestore(b) {
  const r = restoreBackup(b.index)
  if (!r.ok) { toast('备份不可用', 'error'); return }
  app.applyTheme(theme.value)
  toast(`已恢复到 ${b.at ? b.at.slice(0, 16).replace('T', ' ') : '备份点'}`, 'info')
  refreshBackups()
}

function doReset() {
  if (resetWord.value !== '重置') return
  resetArchive({ keepSettings: true })
  showReset.value = false
  resetWord.value = ''
  toast('学习数据已清空，设置保留', 'info')
  refreshBackups()
}

function fmtBytes(n) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / 1024 / 1024).toFixed(2)} MB`
}

function openProfileEditor() {
  if (!auth.state.user) return
  nickDraft.value = profile.state.nickname || displayName.value
  signatureDraft.value = profile.state.signature || ''
  profileError.value = ''
  editOpen.value = true
}

async function saveProfile() {
  profileError.value = ''
  const nick = nickDraft.value
  if (!nick.trim()) {
    profileError.value = '昵称不能为空'
    return
  }
  if (nick.trim().length > NICKNAME_MAX) {
    profileError.value = `昵称最多 ${NICKNAME_MAX} 个字符`
    return
  }
  if (signatureDraft.value.length > SIGNATURE_MAX) {
    profileError.value = `个性签名最多 ${SIGNATURE_MAX} 个字符`
    return
  }
  try {
    await profile.save({ nickname: nick, signature: signatureDraft.value })
    editOpen.value = false
    toast('昵称与个性签名已更新', 'info')
  } catch (e) {
    profileError.value = e.message || '保存失败'
  }
}

watch(() => auth.state.user?.id, id => {
  if (!id) {
    editOpen.value = false
    profileError.value = ''
  }
})

onMounted(() => {
  app.applyTheme(theme.value)
  refreshBackups()
  if (auth.state.user) profile.refresh()
})
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <div class="eyebrow">SETTINGS</div>
        <h1 class="page-title">设置</h1>

      </div>
    </div>

    <div class="stack" style="max-width: 880px">
      <section class="card card-pad">
        <div class="card-label">APPEARANCE</div>
        <h2 class="set-h">外观</h2>
        <div class="theme-grid">
          <button
            v-for="t in themes" :key="t.id"
            class="theme-card" :class="{ active: theme === t.id }"
            @click="setTheme(t.id)"
          >
            <div class="preview" :data-theme="t.id === 'system' ? undefined : t.id">
              <span class="pv-1" /><span class="pv-2" /><span class="pv-3" />
            </div>
            <div class="tiny" style="font-weight: 600">{{ t.name }}</div>
            <div class="tiny dim">{{ t.desc }}</div>
          </button>
        </div>
      </section>

      <section class="card card-pad">
        <div class="card-label">PRACTICE</div>
        <h2 class="set-h">练习偏好</h2>
        <div class="set-row">
          <div>
            <div class="tiny" style="font-weight: 600">默认科目</div>
            <div class="tiny dim">组卷时默认勾选的科目，至少保留一科</div>
          </div>
          <div class="row">
            <button
              v-for="s in subjects" :key="s.id"
              class="chip clickable" :class="{ active: subjectsSel.includes(s.id) }"
              @click="app.toggleSubject(s.id)"
            >{{ s.short }}</button>
          </div>
        </div>
        <div class="set-row">
          <div>
            <div class="tiny" style="font-weight: 600">多选题漏选给半分</div>
            <div class="tiny dim">关闭后多选必须全部选对才得分</div>
          </div>
          <button class="switch" :class="{ on: partial }" role="switch" :aria-checked="partial" @click="partial = !partial"><i /></button>
        </div>
        <div class="set-row">
          <div>
            <div class="tiny" style="font-weight: 600">书库习题参与抽题</div>
            <div class="tiny dim">打开后练习中心抽题会混入书库「本节习题」；关闭时只在阅读页作答，不影响错题重练</div>
          </div>
          <button class="switch" :class="{ on: bookQuiz }" role="switch" :aria-checked="bookQuiz" @click="bookQuiz = !bookQuiz"><i /></button>
        </div>
        <div class="set-row">
          <div>
            <div class="tiny" style="font-weight: 600">重置引导</div>
            <div class="tiny dim">下次回到总览时再次显示三步提示</div>
          </div>
          <button class="btn btn-ghost btn-sm" @click="archive.settings.guideDone = false; save(true); toast('已重置引导', 'info')">重置</button>
        </div>
      </section>

      <section class="card card-pad">
        <div class="card-label">ACCOUNT</div>
        <h2 class="set-h">账号</h2>
        <div v-if="auth.state.user" class="account-row">
          <div class="account-avatar" aria-hidden="true">
            <img v-if="avatarUrl" :src="avatarUrl" alt="" referrerpolicy="no-referrer" />
            <template v-else>{{ avatarChar }}</template>
          </div>
          <div class="account-meta">
            <div class="account-line">
              <span class="account-name">{{ displayName }}</span>
              <span class="account-badge">已登录</span>
            </div>
            <div class="account-sign tiny" :class="{ dim: !profile.state.signature }">{{ signatureText }}</div>
            <div class="tiny dim mono account-email">{{ auth.state.user.email || '已登录' }}</div>
          </div>
          <div class="account-actions">
            <button class="btn btn-ghost btn-sm" @click="openProfileEditor">编辑资料</button>
            <button class="btn btn-text btn-sm" @click="authOpen = true">管理账号</button>
          </div>
        </div>
        <div v-else class="account-row">
          <div class="account-meta">
            <div class="tiny" style="font-weight: 600">还没有登录</div>
            <div class="tiny dim">登录后可设置昵称与个性签名；白浪旗下各平台账号互通，支持 GitHub 或邮箱登录。</div>
          </div>
          <button class="btn btn-primary btn-sm" @click="authOpen = true">登录 / 注册</button>
        </div>
        <div v-if="auth.state.user && profile.state.loading" class="tiny dim profile-note">正在同步账号资料…</div>
        <div v-if="profile.state.error" class="tiny profile-error">{{ profile.state.error }}</div>
        <AuthBrands />
      </section>

      <CloudPanel @login="authOpen = true" />

      <section class="card card-pad">
        <div class="card-label">DATA</div>
        <h2 class="set-h">数据与备份</h2>
        <div class="usage">
          <div class="spread tiny"><span>存档占用</span><span class="mono">{{ fmtBytes(bytes.bytes) }} / {{ fmtBytes(bytes.quota) }}</span></div>
          <div class="bar thin" style="margin-top: 6px"><i :style="{ width: (bytes.ratio * 100) + '%' }" /></div>
        </div>
        <div class="row" style="margin: 14px 0; flex-wrap: wrap">
          <button class="btn btn-ghost btn-sm" @click="download"><AppIcon name="download" :size="14" /> 导出 JSON</button>
          <button class="btn btn-ghost btn-sm" @click="fileInput?.click()"><AppIcon name="upload" :size="14" /> 导入备份</button>
          <button class="btn btn-text btn-sm" style="color: var(--rose)" @click="showReset = true">清空学习数据</button>
        </div>

        <div class="backup-list">
          <div v-for="b in backups" :key="b.index" class="bk-row">
            <span class="mono tiny dim">#{{ b.index + 1 }}</span>
            <span class="tiny" style="flex: 1">{{ b.at ? b.at.slice(0, 16).replace('T', ' ') : '空' }}</span>
            <span class="tiny dim">{{ b.answered }} 题 · {{ b.points }} 积分</span>
            <button class="btn btn-text btn-sm" @click="doRestore(b)">恢复</button>
          </div>
          <div v-if="!backups.length" class="tiny dim" style="padding: 10px 0">还没有自动备份，首次改动后生成。</div>
        </div>
      </section>

      <section class="card card-pad">
        <div class="card-label">ABOUT</div>
        <h2 class="set-h">关于</h2>
        <div class="about">
          <div><span class="dim tiny">应用版本</span><span class="mono tiny">{{ appVersion }}</span></div>
          <div><span class="dim tiny">数据版本</span><span class="mono tiny">{{ dataVersion }}</span></div>
          <div><span class="dim tiny">存档结构</span><span class="mono tiny">v{{ archive.schemaVersion }}</span></div>
          <div><span class="dim tiny">题库规模</span><span class="tiny">站内题 {{ questions.length }} · 原卷题 {{ paperTotal }} · {{ knowledge.length }} 考点 · {{ cards.length }} 卡</span></div>
        </div>
      </section>
    </div>

    <input ref="fileInput" type="file" accept="application/json,.json" style="display: none" @change="onFile" />

    <AuthModal v-model:visible="authOpen" />

    <ModalDialog :open="editOpen" title="编辑资料" width="440" @close="editOpen = false">
      <div class="profile-form">
        <div class="profile-preview">
          <div class="account-avatar" aria-hidden="true">
            <img v-if="avatarUrl" :src="avatarUrl" alt="" referrerpolicy="no-referrer" />
            <template v-else>{{ avatarChar }}</template>
          </div>
          <div class="profile-preview-meta">
            <div class="profile-preview-name">{{ nickDraft.trim() || '考生' }}</div>
            <div class="profile-preview-sign tiny dim">{{ signatureDraft.trim() || '还没有个性签名' }}</div>
          </div>
        </div>

        <label class="profile-label" for="profile-nickname">昵称</label>
        <div class="profile-field">
          <input
            id="profile-nickname" v-model="nickDraft" class="input" type="text"
            :maxlength="NICKNAME_MAX" placeholder="给自己起个名字" autocomplete="nickname"
          />
          <span class="tiny dim mono profile-count">{{ nickDraft.trim().length }}/{{ NICKNAME_MAX }}</span>
        </div>

        <label class="profile-label" for="profile-signature">个性签名</label>
        <div class="profile-field is-textarea">
          <textarea
            id="profile-signature" v-model="signatureDraft" class="input" rows="3"
            :maxlength="SIGNATURE_MAX" placeholder="一句话介绍自己（可留空）"
          />
          <span class="tiny dim mono profile-count">{{ signatureDraft.length }}/{{ SIGNATURE_MAX }}</span>
        </div>

        <p class="tiny dim profile-hint">昵称只用于展示，不占账号主键，随时可以修改；签名可随时清空。</p>
        <div v-if="profileError" class="tiny profile-error" role="alert">{{ profileError }}</div>
      </div>
      <template #footer>
        <button class="btn btn-text" @click="editOpen = false">取消</button>
        <button class="btn btn-primary" :disabled="profile.state.saving || !nickDraft.trim()" @click="saveProfile">
          {{ profile.state.saving ? '保存中…' : '保存' }}
        </button>
      </template>
    </ModalDialog>

    <ModalDialog :open="!!pending" title="导入备份" width="440" @close="pending = null">
      <div v-if="pending" class="tiny" style="line-height: 2">
        <div>来自版本 v{{ pending.version }}，校验 {{ pending.checksumOk ? '通过' : '失败' }}</div>
        <div>积分 {{ pending.summary.points }} · 累计 {{ pending.summary.answered }} 题 · {{ pending.summary.sessions }} 套</div>
        <div>卡片 {{ pending.summary.cards }} 张 · 错题 {{ pending.summary.mistakes }} 条</div>
        <div class="dim" style="margin-top: 8px">导入会覆盖当前存档，建议先导出当前数据。</div>
      </div>
      <template #footer>
        <button class="btn btn-text" @click="pending = null">取消</button>
        <button class="btn btn-primary" :disabled="importing" @click="confirmImport">覆盖并导入</button>
      </template>
    </ModalDialog>

    <ModalDialog :open="showReset" title="清空学习数据" width="420" @close="showReset = false">
      <p class="small">这会删除练习记录、错题、积分、卡片与任务进度，设置与书目偏移保留。</p>
      <p class="tiny dim" style="margin-top: 8px">输入「重置」以确认。</p>
      <input v-model="resetWord" class="input" style="margin-top: 8px" placeholder="重置" />
      <template #footer>
        <button class="btn btn-text" @click="showReset = false">取消</button>
        <button class="btn btn-primary" :disabled="resetWord !== '重置'" @click="doReset">确认清空</button>
      </template>
    </ModalDialog>
  </div>
</template>

<style scoped>
.stack { display: flex; flex-direction: column; gap: 14px; }
.set-h { font-size: 18px; margin: 4px 0 14px; }
.theme-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.theme-card { text-align: left; padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg-2); cursor: pointer; display: flex; flex-direction: column; gap: 3px; }
.theme-card.active { border-color: var(--mint); }
.preview { height: 54px; border-radius: 7px; border: 1px solid var(--line); margin-bottom: 8px; background: #12141a; display: flex; gap: 4px; padding: 8px; }
.preview[data-theme="light"] { background: #f4f1ea; }
.pv-1 { width: 30%; border-radius: 4px; background: rgba(127,127,127,.25); }
.pv-2 { flex: 1; border-radius: 4px; background: rgba(127,127,127,.12); }
.pv-3 { width: 10px; border-radius: 4px; background: rgba(127,127,127,.2); }
.set-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 0; border-top: 1px dashed var(--line); }
.set-row:first-of-type { border-top: 0; }
.switch { width: 42px; height: 24px; border-radius: 12px; background: var(--bg-3); border: 1px solid var(--line-strong); position: relative; cursor: pointer; }
.switch i { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--text-2); transition: .2s var(--ease); }
.switch.on { background: color-mix(in srgb, var(--mint) 22%, transparent); border-color: var(--mint); }
.switch.on i { left: 20px; background: var(--mint); }
.usage { padding: 4px 0 6px; }
.account-row { display: flex; align-items: center; gap: 12px; padding: 4px 0; }
.account-avatar { width: 38px; height: 38px; flex: 0 0 38px; display: grid; place-items: center; border-radius: 50%; background: var(--mint); color: #0B0D10; font-family: var(--font-mono); font-weight: 700; font-size: 16px; overflow: hidden; }
.account-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.account-meta { flex: 1; min-width: 0; }
.account-meta .mono { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-line { display: flex; align-items: center; gap: 8px; min-width: 0; }
.account-name { font-size: 14.5px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-badge { flex: 0 0 auto; padding: 1px 7px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--mint) 35%, var(--line)); color: var(--mint); font-size: 10.5px; font-weight: 700; }
.account-sign { margin-top: 2px; line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-email { margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
.profile-note { margin-top: 8px; }
.profile-error { margin-top: 8px; padding: 8px 10px; border-radius: 8px; border: 1px solid color-mix(in srgb, var(--rose) 30%, var(--line)); background: color-mix(in srgb, var(--rose) 8%, transparent); color: var(--rose); }
.profile-form { display: flex; flex-direction: column; }
.profile-preview { display: flex; align-items: center; gap: 12px; padding: 12px; margin-bottom: 16px; border: 1px solid var(--line); border-radius: 12px; background: var(--bg-2); }
.profile-preview-meta { min-width: 0; }
.profile-preview-name { font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.profile-preview-sign { margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.profile-label { margin: 4px 0 6px; font-size: 12px; font-weight: 600; color: var(--text-2); }
.profile-field { position: relative; }
.profile-field > .input { padding-right: 70px; }
.profile-field.is-textarea > .input { min-height: 76px; padding-bottom: 24px; line-height: 1.6; resize: vertical; }
.profile-count { position: absolute; right: 11px; bottom: 8px; pointer-events: none; }
.profile-hint { margin: 12px 0 0; line-height: 1.6; }
.backup-list { border-top: 1px dashed var(--line); padding-top: 6px; }
.bk-row { display: flex; align-items: center; gap: 12px; padding: 6px 0; font-size: 12.5px; }
.about { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 24px; }
.about > div { display: flex; justify-content: space-between; border-bottom: 1px dashed var(--line); padding: 4px 0; }
@media (max-width: 760px) {
  .theme-grid { grid-template-columns: minmax(0, 1fr); }
  .about { grid-template-columns: minmax(0, 1fr); }
  .account-row { flex-wrap: wrap; }
  .account-actions { width: 100%; justify-content: flex-start; padding-left: 50px; }
}
</style>
