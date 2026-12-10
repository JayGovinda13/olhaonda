/**
 * UTMs de primeiro contato: de qual campanha veio a primeira visita deste navegador.
 * Dado próprio (não é cookie de terceiro), guardado só no localStorage; sai do aparelho apenas no cadastro,
 * para a tabela public.signup_attribution. Sem dependências, para rodar também nos testes.
 */
export const UTM_KEY = 'olhaonda:utm:v1'
export const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type UtmField = (typeof UTM_FIELDS)[number]
export type Utm = Partial<Record<UtmField, string>> & { first_seen_at: string }

type Store = Pick<Storage, 'getItem' | 'setItem'>

const MAX = 100

/** Valor vindo do endereço: aparado, curto e nunca um e-mail (não guardamos dado pessoal que venha num link). */
function clean(v: unknown) {
  if (typeof v !== 'string') return ''
  const s = v.replace(/\p{Cc}/gu, '').trim().slice(0, MAX)
  return s.includes('@') ? '' : s
}

function pick(get: (k: UtmField) => unknown) {
  const out: Partial<Record<UtmField, string>> = {}
  for (const k of UTM_FIELDS) {
    const v = clean(get(k))
    if (v) out[k] = v
  }
  return out
}

export function readUtm(store: Store): Utm | null {
  try {
    const raw = JSON.parse(store.getItem(UTM_KEY) ?? 'null') as Record<string, unknown> | null
    if (!raw || typeof raw.first_seen_at !== 'string') return null
    const fields = pick((k) => raw[k])
    return Object.keys(fields).length ? { ...fields, first_seen_at: raw.first_seen_at } : null
  } catch {
    return null
  }
}

/** Guarda as UTMs do endereço, só se ainda não houver nenhuma guardada (primeiro contato). */
export function captureUtm(search: string, store: Store, now = new Date()) {
  const params = new URLSearchParams(search)
  const fields = pick((k) => params.get(k))
  if (!Object.keys(fields).length || readUtm(store)) return
  try {
    store.setItem(UTM_KEY, JSON.stringify({ ...fields, first_seen_at: now.toISOString() }))
  } catch {
    /* storage bloqueado: fica sem a origem */
  }
}

/** Campos que vão nos metadados do cadastro; o gatilho do banco lê exatamente estes nomes. */
export function utmMetadata(utm: Utm | null | undefined): Record<string, string> {
  if (!utm) return {}
  const { first_seen_at, ...fields } = utm
  return { ...fields, utm_first_seen_at: first_seen_at }
}

/** Primeiro contato desta visita (chamado antes de o roteador mexer no endereço). */
export function captureFirstTouch() {
  try {
    captureUtm(location.search, localStorage)
  } catch {
    /* sem acesso ao storage */
  }
}

export function firstTouch(): Utm | null {
  try {
    return readUtm(localStorage)
  } catch {
    return null
  }
}
