// 书内习题作答的端到端检查（真实 Chrome + CDP）
// 前置：npm run build && vite preview --port 4175；再带 --remote-debugging-port=9333 启动 chrome
import assert from 'node:assert/strict'

const DBG = 'http://127.0.0.1:9333/json'
const PAGE = process.argv[2] || 'http://localhost:4175/zhistack/#/library/book-os-wd2025/read/osw-1-1'

const sleep = ms => new Promise(r => setTimeout(r, ms))
const targets = await (await fetch(DBG)).json()
const t = targets.find(x => x.type === 'page')
assert.ok(t, '没有可调试的页面')
const ws = new WebSocket(t.webSocketDebuggerUrl)
await new Promise(r => ws.addEventListener('open', r, { once: true }))

let seq = 0
const pending = new Map()
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
})
function cmd(method, params = {}) {
  const id = ++seq
  ws.send(JSON.stringify({ id, method, params }))
  return new Promise((res, rej) => {
    pending.set(id, m => (m.error ? rej(new Error(m.error.message)) : res(m.result)))
    setTimeout(() => rej(new Error('CDP 超时: ' + method)), 15000)
  })
}
async function ev(expression) {
  const r = await cmd('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'JS 异常')
  return r.result.value
}

await cmd('Page.enable')
await cmd('Runtime.enable')
await cmd('Page.navigate', { url: PAGE })
await sleep(500)
await ev(`location.reload()`)  // hash 路由同文档导航不会重新加载，强制刷一次
await sleep(600)

for (let i = 0; i < 60; i++) {
  const n = await ev(`document.querySelectorAll('.bq-q').length`)
  if (n > 0) break
  await sleep(250)
}

// 从干净存档开始
await ev(`localStorage.removeItem('zhizhan.bookquiz.v1')`)
await cmd('Page.reload')
await sleep(600)
for (let i = 0; i < 60; i++) {
  const n = await ev(`document.querySelectorAll('.bq-q').length`)
  if (n > 0) break
  await sleep(250)
}

const qTotal = await ev(`document.querySelectorAll('.bq-q').length`)
assert.ok(qTotal > 10, '题目卡没渲染出来')

// 1. 初始态：没有判定、没有解析、没有自评
assert.equal(await ev(`document.querySelectorAll('.bq-result').length`), 0, '未作答就出现了判定块')
assert.equal(await ev(`[...document.querySelectorAll('details')].filter(d=>d.open && d.querySelector('.bq-expl')).length`), 0, '未作答就展开了解析')
assert.equal(await ev(`[...document.querySelectorAll('.bq-q')].filter(c=>c.querySelector('.bq-self') && c.querySelector('.bq-opt')).length`), 0, '选择题出现了自评')
if (await ev(`document.querySelectorAll('.bq-submit').length>0`)) {
  assert.ok(await ev(`document.querySelectorAll('.bq-submit button').length>0`), '多选题没有提交按钮')
}

// 2. 找一道单选错答，点击
const wrongIdx = await ev(`(() => {
  const cards = [...document.querySelectorAll('.bq-q')]
  return cards.findIndex(c => {
    const opts = [...c.querySelectorAll('.bq-opt')]
    return opts.length === 4 && !c.querySelector('.bq-submit')
  })
})()`)
assert.ok(wrongIdx >= 0, '找不到四选一题')

const clicked = await ev(`(() => {
  const c = document.querySelectorAll('.bq-q')[${wrongIdx}]
  const opts = [...c.querySelectorAll('.bq-opt')]
  opts[opts.length - 1].click()   // 点最后一个选项（多数题库里不是答案）
  return c.querySelector('.bq-opt').className
})()`)
await sleep(120)

assert.equal(await ev(`document.querySelectorAll('.bq-result').length`), 1, '答一题却出现多个判定块')
assert.equal(await ev(`document.querySelectorAll('.bq-expl').length >= 1`), true, '答后没有解析块')
const flag = await ev(`document.querySelectorAll('.bq-result .bq-flag')[0].textContent.trim()`)
const isWrong = flag.includes('错误')
const opened = await ev(`[...document.querySelectorAll('.bq-sol')].some(d => d.open && d.querySelector('.bq-expl'))`)
if (isWrong) assert.equal(opened, true, '答错解析未自动展开')

// 3. 其余题仍未被判定
assert.equal(await ev(`[...document.querySelectorAll('.bq-q')].filter(c=>c.querySelector('.bq-result')).length`), 1, '其他题被连带判定')

// 4. 重做本题：只清这一题
await ev(`document.querySelectorAll('.bq-result .btn-ghost.btn-sm')[0]?.click() || [...document.querySelectorAll('.bq-result button')].find(b=>b.textContent.includes('重做')).click()`)
await sleep(120)
assert.equal(await ev(`document.querySelectorAll('.bq-result').length`), 0, '重做没有清掉判定')
assert.equal(await ev(`document.querySelectorAll('.bq-q.done').length`), 0, '重做把其他题也清了')

// 5. 多选：勾选不判定，提交才判定
if (await ev(`document.querySelectorAll('.bq-submit').length>0`)) {
  await ev(`(() => {
    const c = [...document.querySelectorAll('.bq-q')].find(x=>x.querySelector('.bq-submit'))
    const opts=[...c.querySelectorAll('.bq-opt')]; opts[0].click(); opts[1].click()
  })()`)
  await sleep(120)
  assert.equal(await ev(`document.querySelectorAll('.bq-result').length`), 0, '多选勾选后提前判定')
  await ev(`document.querySelector('.bq-submit button').click()`)
  await sleep(120)
  assert.equal(await ev(`document.querySelectorAll('.bq-result').length`), 1, '多选提交后没有判定')
}

// 6. 综合题：解析默认收起，自评后才展开
const subIdx = await ev(`(() => {
  const cards=[...document.querySelectorAll('.bq-q')]
  return cards.findIndex(c=>c.querySelector('.bq-self'))
})()`)
if (subIdx >= 0) {
  assert.equal(await ev(`document.querySelectorAll('.bq-q')[${subIdx}].querySelector('details').open`), false, '综合题解析默认展开')
  await ev(`document.querySelectorAll('.bq-q')[${subIdx}].querySelector('.bq-self button').click()`)
  await sleep(120)
  assert.equal(await ev(`document.querySelectorAll('.bq-q')[${subIdx}].querySelector('details').open`), true, '自评后解析没展开')
}

// 7. 刷新后记录仍在，且数量正确
const before = await ev(`document.querySelectorAll('.bq-q.done').length`)
await cmd('Page.reload')
await sleep(800)
for (let i = 0; i < 40; i++) {
  if (await ev(`document.querySelectorAll('.bq-q').length>0`)) break
  await sleep(250)
}
assert.equal(await ev(`document.querySelectorAll('.bq-q.done').length`), before, '刷新后作答记录丢失/串题')

console.log(JSON.stringify({ qTotal, wrongIdx, flag, answeredAfterReload: before }, null, 1))
ws.close()
