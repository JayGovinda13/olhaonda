/**
 * Markdown básico do fórum: negrito, itálico, código, links, listas, títulos e quebras de linha.
 *
 * Seguro por construção: o texto vira uma árvore de nós que o React desenha como elementos,
 * nunca como HTML (sem innerHTML). Links só aceitam http(s); qualquer outra coisa fica como texto.
 */

export type Inline =
  | { t: 'text'; text: string }
  | { t: 'strong' | 'em'; children: Inline[] }
  | { t: 'code'; text: string }
  | { t: 'link'; href: string; children: Inline[] }

export type Block =
  | { t: 'p'; lines: Inline[][] }
  | { t: 'h'; level: 1 | 2 | 3; children: Inline[] }
  | { t: 'ul' | 'ol'; start?: number; items: Inline[][][] }

const UL_RE = /^\s{0,3}[-*•]\s+(.*)$/
const OL_RE = /^\s{0,3}(\d{1,3})[.)]\s+(.*)$/
const H_RE = /^\s{0,3}(#{1,3})\s+(.+?)\s*#*\s*$/

/** quebra o texto em blocos (parágrafos, listas, títulos) */
export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n?/g, '\n').split('\n')
  const blocks: Block[] = []
  let para: string[] = []
  let list: { t: 'ul' | 'ol'; start?: number; items: string[][] } | null = null

  const flushPara = () => {
    if (para.length) blocks.push({ t: 'p', lines: para.map(parseInline) })
    para = []
  }
  const flushList = () => {
    if (list) blocks.push({ t: list.t, start: list.start, items: list.items.map((it) => it.map(parseInline)) })
    list = null
  }

  for (const line of lines) {
    const ul = UL_RE.exec(line)
    const ol = ul ? null : OL_RE.exec(line)
    const h = ul || ol ? null : H_RE.exec(line)
    if (ul || ol) {
      flushPara()
      const kind = ul ? 'ul' : 'ol'
      if (!list || list.t !== kind) {
        flushList()
        list = { t: kind, start: ol ? Number(ol[1]) : undefined, items: [] }
      }
      list.items.push([ul ? ul[1] : ol![2]])
    } else if (h) {
      flushPara()
      flushList()
      blocks.push({ t: 'h', level: h[1].length as 1 | 2 | 3, children: parseInline(h[2]) })
    } else if (!line.trim()) {
      flushPara()
      flushList()
    } else if (list && /^\s+\S/.test(line)) {
      // linha recuada logo depois de um item: continua o item
      list.items[list.items.length - 1].push(line.trim())
    } else {
      flushList()
      para.push(line)
    }
  }
  flushPara()
  flushList()
  return blocks
}

type Rule = { re: RegExp; make: (m: RegExpExecArray) => { node: Inline; lead?: string } }

const URL_TAIL = String.raw`[^\s<>]*[^\s<>.,;:!?)\]'"]`
const RULES: Rule[] = [
  // \* \_ etc.: o caractere aparece como está
  { re: /\\([\\`*_[\]#()\-.!>])/, make: (m) => ({ node: { t: 'text', text: m[1] } }) },
  { re: /`([^`\n]+)`/, make: (m) => ({ node: { t: 'code', text: m[1] } }) },
  {
    re: new RegExp(String.raw`\[([^\]\n]+)\]\((https?:\/\/${URL_TAIL})\)`, 'i'),
    make: (m) => ({ node: { t: 'link', href: m[2], children: parseInline(m[1]) } }),
  },
  { re: new RegExp(String.raw`https?:\/\/${URL_TAIL}`, 'i'), make: (m) => ({ node: { t: 'link', href: m[0], children: [{ t: 'text', text: m[0] }] } }) },
  { re: /\*\*\*(?=\S)([^\n]*?\S)\*\*\*/, make: (m) => ({ node: { t: 'strong', children: [{ t: 'em', children: parseInline(m[1]) }] } }) },
  { re: /\*\*(?=\S)([^\n]*?\S)\*\*/, make: (m) => ({ node: { t: 'strong', children: parseInline(m[1]) } }) },
  { re: /(^|[^\w])__(?=\S)([^\n]*?\S)__(?!\w)/, make: (m) => ({ lead: m[1], node: { t: 'strong', children: parseInline(m[2]) } }) },
  { re: /(^|[^\w*])\*(?=[^\s*])([^*\n]*?[^\s*])?\*(?![\w*])/, make: (m) => ({ lead: m[1], node: { t: 'em', children: parseInline(m[0].slice(m[1].length + 1, -1)) } }) },
  { re: /(^|[^\w])_(?=[^\s_])([^_\n]*?[^\s_])?_(?!\w)/, make: (m) => ({ lead: m[1], node: { t: 'em', children: parseInline(m[0].slice(m[1].length + 1, -1)) } }) },
]

/** negrito, itálico, código e links dentro de uma linha */
export function parseInline(src: string): Inline[] {
  const out: Inline[] = []
  const pushText = (text: string) => {
    if (!text) return
    const last = out[out.length - 1]
    if (last?.t === 'text') last.text += text
    else out.push({ t: 'text', text })
  }
  let rest = src
  while (rest) {
    let best: { m: RegExpExecArray; rule: Rule; at: number } | null = null
    for (const rule of RULES) {
      const m = rule.re.exec(rest)
      if (!m) continue
      const lead = rule.make(m).lead ?? ''
      const at = m.index + lead.length
      if (!best || at < best.at) best = { m, rule, at }
    }
    if (!best) {
      pushText(rest)
      break
    }
    const { node, lead = '' } = best.rule.make(best.m)
    pushText(rest.slice(0, best.m.index) + lead)
    if (node.t === 'text') pushText(node.text)
    else out.push(node)
    rest = rest.slice(best.m.index + best.m[0].length)
  }
  return out
}

/** texto puro, sem as marcas do Markdown (para descrição da página, prévias etc.) */
export function stripMarkdown(src: string): string {
  const flat = (xs: Inline[]): string => xs.map((x) => (x.t === 'text' || x.t === 'code' ? x.text : flat(x.children))).join('')
  return parseMarkdown(src)
    .map((b) => (b.t === 'p' ? b.lines.map(flat).join('\n') : b.t === 'h' ? flat(b.children) : b.items.map((it) => it.map(flat).join(' ')).join('\n')))
    .join('\n\n')
}
