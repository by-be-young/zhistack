import { createApp } from 'vue'
import App from './App.vue'
import { initArchive } from './storage/archive.js'
import { installImageFallback } from './core/imageFallback.js'
import { initSupabase } from './composables/useAuth'
import { initCloud } from './cloud/sync.js'
import { initProfile } from './cloud/profile.js'
import 'katex/dist/katex.min.css'
import './styles/base.css'
import './styles/notes.css'
import './styles/terms.css'

async function boot() {
  initArchive()
  installImageFallback()

  // 先让 Supabase 处理 OAuth 回调的 hash，再挂载 hash 路由；
  // 否则 createWebHashHistory 会把 #access_token 改写成 #/access_token。
  await initSupabase()
  const { default: router, prefetchNavViews } = await import('./router/index.js')

  createApp(App).use(router).mount('#app')
  initCloud()
  initProfile()

  // 撤掉首屏装载层：两帧之后，避免在挂载还未绘制时就闪一下
  function dropBoot() {
    const boot = document.getElementById('boot')
    if (!boot || boot.dataset.leaving) return
    boot.dataset.leaving = '1'
    boot.style.opacity = '0'
    boot.addEventListener('transitionend', () => boot.remove(), { once: true })
    setTimeout(() => boot.remove(), 420)
  }
  requestAnimationFrame(() => requestAnimationFrame(dropBoot))
  // 后台标签页会节流 rAF，加一道兜底，别让装载层一直挡着
  setTimeout(dropBoot, 800)

  // 空闲时预取导航页的代码块：第一次点导航也基本是命中缓存
  const whenIdle = window.requestIdleCallback
    ? cb => window.requestIdleCallback(cb, { timeout: 4000 })
    : cb => setTimeout(cb, 1600)
  whenIdle(() => prefetchNavViews())
}

boot().catch(err => {
  console.error('[boot]', err)
  const boot = document.getElementById('boot')
  if (boot) {
    boot.style.opacity = '1'
    boot.textContent = '启动失败，请刷新页面重试'
  }
})
