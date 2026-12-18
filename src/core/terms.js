/* 术语英文折叠：把正文里的「中文名词（English）」显示为灰色虚线下划的名词，
   英文收进 data-en，由 TermTip.vue 在桌面悬停 / 移动端点按时用气泡展示。

   判定分两步：
   1) 括号内必须像英文名称（纯英文词组 / 缩写，排除公式与程序片段：O(n)、P(mutex)、n+1、R6 之类）；
   2) 括号前的连续字串必须是「以汉字结尾的名词」—— 去掉常见的引导动词 / 虚词后，
      剩余词长 1–10 个字符，且不能是「的 / 是 / 设」这类功能字。

   这里只做字符串层的变换，不依赖 DOM，Vue 模板、v-html、单测都能复用。 */

const CJK = '\\u4e00-\\u9fff'
// 名词候选：汉字、字母、数字与少量词内连接符（B+树、0-1背包、I/O 之类）
const RUN_CHARS = `A-Za-z0-9+·\\-/${CJK}`
const TERM_RE = new RegExp(`([${RUN_CHARS}]+)[ \\t\\u3000]?[（(]([^（）()\\n]{1,60})[）)]`, 'g')
// 粗体内「名词（English）」整体包住时，按整段校验（允许词内空格：1 位校验位）
const TERM_SHAPE_RE = new RegExp(`^[${RUN_CHARS} ]+$`)

const MAX_TERM_LEN = 10
const MAX_EN_LEN = 48

// 名词前的引导词：出现时只保留其后的部分。全部取多字词或不会出现在术语内部的单字。
const CUT_WORDS = [
  '通常称为', '可以称为', '被称为', '称之为', '定义为', '是一种', '一个是', '是一个',
  '称为', '叫做', '称作', '简称', '又称', '也称', '又叫', '也叫', '名为', '是指', '指的是', '也就是', '就是说',
  '用于', '用来', '采用', '使用', '通过', '利用', '需要', '具有', '包括', '例如', '比如', '其中', '有关',
  '发生', '执行', '实现', '遵循', '减去', '增大', '提高', '减少', '可通过', '更适合', '对于', '关于',
  '以及', '或者', '并且', '然后', '因此', '所以', '但是', '而是', '就是', '也是', '都是', '于是', '这是', '那是', '即指',
  '这个', '这种', '这些', '那个', '那种', '某个', '一个', '一种', '一块', '一条', '一棵', '一台', '一张', '一套',
  '一组', '一项', '一段', '一层', '一批', '一类', '一位', '一篇', '一次',
  '是', '的', '和', '而', '则', '也', '都', '就', '仅', '从', '把', '将', '被', '让', '给', '于', '其', '该', '此',
  '这', '那', '每', '各', '某', '又', '再', '还', '但', '且', '到', '及', '在'
]
// 兜底去掉词首残留的虚词（「为写回」→「写回」）；只在剩余仍 ≥2 字时才剥，
// 避免把「在线」这类本身以虚词字开头的两字词削成单字
const LEAD_NOISE = /^[为是和而则也都就仅从把将被让给于其该此这那每各某又再还但却且到及在]/
// 单字名词里排除功能字；「栈 / 堆 / 页 / 帧 / 域」这类实词保留
const SINGLE_BLOCK = new Set('即是为的在与或当则如等都就而及其该此个种到由从向对把将被让使于以之中上下内外前后时地得了着过吗呢吧啊这那若但并且又再还只更最很可能要会应须需有无不一二三四五六七八九十每各某设和读写转'.split(''))
// 罗马数字属于题号 / 序号，不是英文名称
const ROMAN = new Set(['II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'XI', 'XII', 'ii', 'iii', 'iv', 'vi', 'vii', 'viii', 'ix', 'xi', 'xii'])

const hasCjk = (s) => new RegExp(`[${CJK}]`).test(s)
const endsCjk = (s) => new RegExp(`[${CJK}]$`).test(s)

/** 括号内是否像「英文名称」：字母词 / 缩写 / 词组，排除公式与标识符。 */
export function isEnglishGloss(en) {
  const s = String(en || '').trim()
  if (s.length < 2 || s.length > MAX_EN_LEN) return false
  if (!/^[A-Za-z][A-Za-z0-9 .,'’\-/–—]*$/.test(s)) return false
  if (ROMAN.has(s)) return false
  if ((s.match(/[A-Za-z]/g) || []).length < 2) return false
  // 去掉缩写点（e.g. / i.e.）后再按词检查
  const norm = s.replace(/([A-Za-z])\.(?=[A-Za-z])/g, '$1')
  const tokens = norm.split(/[\s/,–—-]+/).filter(Boolean)
  if (!tokens.length) return false
  let singles = 0
  for (const tk of tokens) {
    const clean = tk.replace(/^[.’']+|[.’']+$/g, '')
    if (!clean) continue
    if (/^\d/.test(clean)) return false // 1.0 / 802.11 / 3G：以数字开头的不是英文名称
    if (/[A-Za-z]\d+[A-Za-z]/.test(clean)) return false // A10A5 这类地址位串
    if (/[A-Za-z]{2,}/.test(clean)) continue
    // 单个字母：只允许出现在多词短语里（Go-Back-N 的 N），多个单字母视为变量列表
    if (/^[A-Za-z]$/.test(clean)) { singles += 1; continue }
    return false
  }
  if (singles >= 2) return false
  if (singles === 1 && tokens.length === 1) return false
  return /[A-Za-z]{2,}/.test(norm)
}

/** 从「括号前的连续字串」里截出名词：反复取最后一个引导词之后的部分，剩余不足 2 字时不截。 */
export function cutTermLead(run) {
  let t = String(run || '').trim()
  for (let guard = 0; guard < 6; guard++) {
    let best = -1
    for (const w of CUT_WORDS) {
      let from = 0
      while (from <= t.length) {
        const i = t.indexOf(w, from)
        if (i < 0) break
        // 「目的地址 / 目的端口」里的「的」不是助词，不切
        if (w === '的' && t[i - 1] === '目') { from = i + 1; continue }
        const end = i + w.length
        if (end < t.length && t.length - end >= 2 && end > best) best = end
        from = i + 1
      }
    }
    if (best < 0) break
    t = t.slice(best)
  }
  t = t.trim()
  while (t.length >= 3 && LEAD_NOISE.test(t)) t = t.replace(LEAD_NOISE, '').trim()
  return t
}

/**
 * 校验并解析一对「名词 + 括号英文」。不是术语英文时返回 null（调用方保留原文）。
 * @param {string} run 括号前紧邻的连续字串
 * @param {string} en 括号内文本
 */
export function parseTermPair(run, en) {
  const rawRun = String(run || '').trim()
  const rawEn = String(en || '').trim()
  if (!rawRun || !TERM_SHAPE_RE.test(rawRun)) return null
  if (!hasCjk(rawRun) || !endsCjk(rawRun)) return null
  if (!isEnglishGloss(rawEn)) return null
  const term = cutTermLead(rawRun)
  if (!term || term.length > MAX_TERM_LEN) return null
  if (!hasCjk(term) || !endsCjk(term) || !TERM_SHAPE_RE.test(term)) return null
  if (term.length === 1 && SINGLE_BLOCK.has(term)) return null
  return { term, en: rawEn }
}

const escapeAttr = (s) => String(s).replace(/[&"<>]/g, ch => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[ch]))

const termSpan = (term, en) => `<span class="term" data-en="${escapeAttr(en)}">${term}</span>`

/** 纯文本 → [{ text, en? }]，供 RichText 等模板按节点渲染。 */
export function splitTerms(text) {
  const src = String(text || '')
  if (!src || (src.indexOf('（') < 0 && src.indexOf('(') < 0)) return [{ text: src }]
  const parts = []
  let last = 0
  let m
  TERM_RE.lastIndex = 0
  while ((m = TERM_RE.exec(src)) !== null) {
    const hit = parseTermPair(m[1], m[2])
    if (!hit) continue
    const lead = m[1].slice(0, m[1].length - hit.term.length)
    if (m.index + lead.length > last) parts.push({ text: src.slice(last, m.index) + lead })
    parts.push({ text: hit.term, en: hit.en })
    last = m.index + m[0].length
  }
  TERM_RE.lastIndex = 0
  if (!parts.length) return [{ text: src }]
  if (last < src.length) parts.push({ text: src.slice(last) })
  return parts
}

/* ---------------- HTML 字符串版（v-html 管线） ---------------- */

// 这些容器里不做替换：标题（与目录 / 锚点一致）、代码、数学公式、图注、脚注、带锚下划线的考点、折叠块
const SKIP_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code', 'pre', 'kbd', 'samp', 'script', 'style', 'textarea',
  'button', 'a', 'sup', 'sub', 'svg', 'math', 'annotation', 'figure', 'figcaption'
])
const SKIP_CLASS_RE = /(?:^|\s)(?:katex|katex-display|fig-body|doc-fig|fn-body|anchored-text|kp-fold|mermaid|highlight)(?:\s|$)/
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'])
// 一整块包在粗体 / 斜体里的「名词（English）」：<strong>顶级域名（TLD）</strong>
const BOLD_WRAP_TAGS = new Set(['strong', 'b', 'em'])
const TOKEN_RE = /<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+|</g

function skipForTag(token, tag) {
  if (SKIP_TAGS.has(tag)) return true
  const cm = /\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(token)
  const cls = cm ? (cm[1] ?? cm[2] ?? '') : ''
  return SKIP_CLASS_RE.test(cls)
}

function decorateTextToken(text) {
  if (!text || (text.indexOf('（') < 0 && text.indexOf('(') < 0)) return text
  return text.replace(TERM_RE, (full, run, en) => {
    const hit = parseTermPair(run, en)
    if (!hit) return full
    const lead = run.slice(0, run.length - hit.term.length)
    return lead + termSpan(hit.term, hit.en)
  })
}

/**
 * 对一段 HTML 文本节点做「名词（English）」折叠，输出可直接 v-html 的字符串。
 * 只改文本节点，不碰标签与属性；幂等（已折叠的 span 不会被再次命中）。
 */
export function decorateTermsHtml(html) {
  const src = String(html || '')
  if (!src || (src.indexOf('（') < 0 && src.indexOf('(') < 0)) return src
  let out = ''
  const stack = [] // [{ tag, skip }]
  let pos = 0
  while (pos < src.length) {
    TOKEN_RE.lastIndex = pos
    const m = TOKEN_RE.exec(src)
    if (!m) { out += src.slice(pos); break }
    if (m.index > pos) { out += src.slice(pos, m.index); pos = m.index; continue }
    const token = m[0]
    let next = m.index + token.length

    if (token.startsWith('<!--') || token === '<') {
      out += token
      pos = next
      continue
    }
    if (token[0] !== '<') {
      // 文本节点
      const skip = stack.length > 0 && stack[stack.length - 1].skip
      out += skip ? token : decorateTextToken(token)
      pos = next
      continue
    }

    const tm = /^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)/.exec(token)
    if (!tm) { out += token; pos = next; continue }
    const closing = tm[1] === '/'
    const tag = tm[2].toLowerCase()

    if (closing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag) { stack.length = i; break }
      }
      out += token
      pos = next
      continue
    }

    const inheritedSkip = stack.length > 0 && stack[stack.length - 1].skip
    const skip = inheritedSkip || skipForTag(token, tag)
    const selfClosing = /\/>$/.test(token) || VOID_TAGS.has(tag)

    // 粗体 / 斜体整块包住名词，括号在标签外：<strong>顶级域名</strong>（TLD）
    if (!skip && BOLD_WRAP_TAGS.has(tag) && !selfClosing) {
      const rest = src.slice(next)
      const bm = new RegExp(`^([^<>]+)</${tag}>[ \\t\\u3000]?[（(]([^（）()<>\\n]{1,60})[）)]`).exec(rest)
      if (bm) {
        const inner = bm[1].trim()
        const hit = parseTermPair(inner, bm[2])
        // 只有粗体文字本身就是完整名词时才折叠；若还需裁剪（引导词在粗体外另说）就保持原样
        if (hit && hit.term === inner) {
          out += `${token}${termSpan(hit.term, hit.en)}</${tag}>`
          pos = next + bm[0].length
          continue
        }
      }
    }

    out += token
    if (!selfClosing) stack.push({ tag, skip })
    pos = next
  }
  return out
}