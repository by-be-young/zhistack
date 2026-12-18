<script setup>
import { computed } from 'vue'
import katex from 'katex'
import { parseTermPair, splitTerms } from '../core/terms.js'

const props = defineProps({
  text: { type: String, default: '' },
  query: { type: String, default: '' },
  allowMath: { type: Boolean, default: true },
  // 书库题目的图片来源：正文里写 img/xxx.png，按 <imgBase>/img/ 补全路径
  imgBase: { type: String, default: '' }
})

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\^\{[^}]+\}|_\{[^}]+\}|\[\[[^\]]+\]\]|~~[^~]+~~)/g
const MATH = /(\$\$[\s\S]*?\$\$|\$[^\$\n]+?\$)/g
// 题图：书稿里的 ![图6.x …](img/fig6-29.png)
const IMAGE = /!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g

function imageSrc(src) {
  const s = String(src || '')
  if (!s || /^(?:https?:)?\/\//.test(s) || /^(?:data|blob):/.test(s)) return s
  const base = import.meta.env.BASE_URL || '/'
  if (s.startsWith('img/') && props.imgBase) return `${base}${props.imgBase}/img/${s.slice(4)}`
  if (base !== '/' && s.startsWith(base)) return s
  return s.startsWith('/') ? `${base}${s.slice(1)}` : `${base}${s}`
}

function renderMath(src, display) {
  try {
    return katex.renderToString(src, {
      displayMode: display,
      throwOnError: false,
      strict: false,
      trust: false,
      output: 'html'
    })
  } catch {
    return `<code>${src.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`
  }
}

function parseInline(line, nodes) {
  let last = 0
  let m
  IMAGE.lastIndex = 0
  while ((m = IMAGE.exec(line)) !== null) {
    if (m.index > last) parseMarks(line.slice(last, m.index), nodes)
    nodes.push({ type: 'image', src: m[2], alt: m[1] })
    last = m.index + m[0].length
  }
  if (last < line.length) parseMarks(line.slice(last), nodes)
}

function parseMarks(line, nodes) {
  let last = 0
  let m
  INLINE.lastIndex = 0
  while ((m = INLINE.exec(line)) !== null) {
    if (m.index > last) nodes.push({ type: 'text', text: line.slice(last, m.index) })
    const raw = m[0]
    if (raw.startsWith('**')) nodes.push({ type: 'bold', text: raw.slice(2, -2) })
    else if (raw.startsWith('`')) nodes.push({ type: 'code', text: raw.slice(1, -1) })
    else if (raw.startsWith('^{')) nodes.push({ type: 'sup', text: raw.slice(2, -1) })
    else if (raw.startsWith('_{')) nodes.push({ type: 'sub', text: raw.slice(2, -1) })
    else if (raw.startsWith('[[')) nodes.push({ type: 'link', text: raw.slice(2, -2) })
    else if (raw.startsWith('~~')) nodes.push({ type: 'strike', text: raw.slice(2, -2) })
    last = m.index + raw.length
  }
  if (last < line.length) nodes.push({ type: 'text', text: line.slice(last) })
}

function parseText(chunk, nodes) {
  if (!props.allowMath) {
    splitLines(chunk, nodes)
    return
  }
  let last = 0
  let m
  MATH.lastIndex = 0
  while ((m = MATH.exec(chunk)) !== null) {
    if (m.index > last) splitLines(chunk.slice(last, m.index), nodes)
    const raw = m[0]
    const display = raw.startsWith('$$')
    const body = display ? raw.slice(2, -2) : raw.slice(1, -1)
    nodes.push({ type: 'math', html: renderMath(body.trim(), display), display })
    last = m.index + raw.length
  }
  if (last < chunk.length) splitLines(chunk.slice(last), nodes)
}

function splitLines(chunk, nodes) {
  const parts = chunk.split('\n')
  parts.forEach((line, li) => {
    if (li > 0) nodes.push({ type: 'br' })
    parseInline(line, nodes)
  })
}

const TABLE_SEP = /^\|(?:\s*:?-{3,}:?\s*\|)+$/

function splitRow(line) {
  return line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((s) => s.trim())
}

function parseLines(src, nodes) {
  const lines = src.split('\n')
  let buf = []
  const flush = () => {
    if (buf.length) {
      parseText(buf.join('\n'), nodes)
      buf = []
    }
  }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    const next = (lines[i + 1] || '').trim()
    if (line.startsWith('|') && TABLE_SEP.test(next) && next.split('|').length === line.split('|').length) {
      flush()
      const head = splitRow(line)
      const rows = []
      i += 2
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i].trim()))
        i++
      }
      i--
      nodes.push({ type: 'table', head, rows })
    } else {
      buf.push(lines[i])
    }
  }
  flush()
}

function parse(src) {
  const nodes = []
  const blocks = src.split(/```/)
  blocks.forEach((chunk, i) => {
    if (i % 2 === 1) {
      nodes.push({ type: 'codeblock', text: chunk.replace(/^\n/, '').replace(/\n$/, '') })
      return
    }
    parseLines(chunk, nodes)
  })
  return nodes
}

const BRACKET_HEAD = /^[ \t\u3000]?[（(]([^（）()\n]{1,60})[）)]/

const plainParts = (text) => splitTerms(text).map(p => (p.en ? { type: 'term', text: p.text, en: p.en } : { type: 'text', text: p.text }))

/** 把正文节点里的「名词（English）」拆成术语节点；粗体 + 紧邻括号英文合并成带字重的术语。 */
function withTerms(nodes) {
  const out = []
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i]
    if (n.type === 'text') {
      out.push(...plainParts(n.text))
      continue
    }
    if (n.type === 'bold') {
      const next = nodes[i + 1]
      const m = next && next.type === 'text' ? BRACKET_HEAD.exec(next.text) : null
      const inner = n.text.trim()
      const hit = m ? parseTermPair(inner, m[1]) : null
      if (hit && hit.term === inner) {
        out.push({ type: 'term', text: inner, en: hit.en, bold: true })
        const rest = next.text.slice(m[0].length)
        if (rest) out.push(...plainParts(rest))
        i += 1
        continue
      }
      const parts = splitTerms(n.text)
      out.push(parts.some(p => p.en) ? { type: 'bold', parts } : n)
      continue
    }
    if (n.type === 'table') {
      out.push({
        type: 'table',
        head: n.head.map(splitTerms),
        rows: n.rows.map(row => row.map(splitTerms))
      })
      continue
    }
    out.push(n)
  }
  return out
}

const nodes = computed(() => withTerms(parse(props.text || '')))
</script>

<template>
  <span class="rich">
    <template v-for="(n, i) in nodes" :key="i">
      <br v-if="n.type === 'br'" />
      <code v-else-if="n.type === 'code'" class="inline-code">{{ n.text }}</code>
      <b v-else-if="n.type === 'bold' && n.parts">
        <template v-for="(p, pi) in n.parts" :key="pi"><span v-if="p.en" class="term" :data-en="p.en">{{ p.text }}</span><template v-else>{{ p.text }}</template></template>
      </b>
      <b v-else-if="n.type === 'bold'">{{ n.text }}</b>
      <b v-else-if="n.type === 'term' && n.bold"><span class="term" :data-en="n.en">{{ n.text }}</span></b>
      <span v-else-if="n.type === 'term'" class="term" :data-en="n.en">{{ n.text }}</span>
      <sup v-else-if="n.type === 'sup'">{{ n.text }}</sup>
      <sub v-else-if="n.type === 'sub'">{{ n.text }}</sub>
      <s v-else-if="n.type === 'strike'" class="dim">{{ n.text }}</s>
      <router-link v-else-if="n.type === 'link'" :to="`/knowledge/${n.text}`" class="inline-link">{{ n.text }}</router-link>
      <pre v-else-if="n.type === 'codeblock'" class="codeblock">{{ n.text }}</pre>
      <span v-else-if="n.type === 'table'" class="md-table-wrap">
        <table class="md-table">
          <thead>
            <tr>
              <th v-for="(h, hi) in n.head" :key="hi">
                <template v-for="(p, pi) in h" :key="pi"><span v-if="p.en" class="term" :data-en="p.en">{{ p.text }}</span><template v-else>{{ p.text }}</template></template>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, ri) in n.rows" :key="ri">
              <td v-for="(cell, ci) in row" :key="ci">
                <template v-for="(p, pi) in cell" :key="pi"><span v-if="p.en" class="term" :data-en="p.en">{{ p.text }}</span><template v-else>{{ p.text }}</template></template>
              </td>
            </tr>
          </tbody>
        </table>
      </span>
      <span v-else-if="n.type === 'math'" class="math" :class="{ display: n.display }" v-html="n.html" />
      <img v-else-if="n.type === 'image'" class="rich-img" :src="imageSrc(n.src)" :alt="n.alt || '题图'" loading="lazy" />
      <span v-else>{{ n.text }}</span>
    </template>
  </span>
</template>

<style scoped>
.rich { white-space: pre-wrap; }
.inline-code {
  font-family: var(--font-code); font-size: 0.88em; padding: 0.08em 0.36em; border-radius: 6px;
  border: 1px solid var(--doc-rule); background: var(--doc-mark); color: var(--mint-ink);
}
.codeblock {
  margin: 8px 0; padding: 12px 14px; white-space: pre-wrap; overflow-wrap: anywhere; overflow-x: auto;
  background: var(--doc-code-bg); border: 1px solid var(--doc-code-line); border-radius: 10px;
  font-family: var(--font-code); font-size: 12.5px; line-height: 1.7; color: var(--doc-code-ink);
}
.inline-link { font-family: var(--font-mono); font-size: 11.5px; border-bottom: 1px dashed var(--doc-rule-mid); }
.math { white-space: normal; }
.math.display { display: block; margin: 10px 0; padding: 6px 0; overflow-x: auto; overflow-y: hidden; }
.rich-img {
  display: block; max-width: 100%; height: auto; margin: 10px 0;
  border-radius: 10px; border: 1px solid var(--doc-rule-mid); background: var(--bg-2);
}
.md-table-wrap {
  display: block; margin: 10px 0; overflow-x: auto;
  border: 1px solid var(--doc-rule-mid); border-radius: 10px; background: var(--bg-1);
}
.md-table { width: 100%; border-collapse: collapse; font-size: 12.5px; white-space: normal; background: transparent; }
.md-table th, .md-table td { border: 0; border-bottom: 1px solid var(--doc-rule); padding: 6px 9px; text-align: center; }
.md-table th {
  background: var(--doc-table-head); font-family: var(--font-display); font-weight: 400; font-synthesis: none;
  letter-spacing: 0.02em; color: var(--doc-ink); border-bottom-color: var(--doc-rule-mid);
}
.md-table td { color: var(--doc-ink-soft); }
.md-table tbody tr:nth-child(even) td { background: var(--doc-table-zebra); }
.md-table tbody tr:last-child td { border-bottom: 0; }
.math :deep(.katex) { font-size: 1.02em; }
.math.display :deep(.katex-display) { margin: 0; text-align: center; }
</style>
