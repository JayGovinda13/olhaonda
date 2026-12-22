/**
 * Meta Pixel, sem ligação com o app (para testar fora do navegador). A regra:
 *  - sem ID, ou sem consentimento, não faz nada: nenhum script, nenhuma chamada;
 *  - só os eventos que o site chama (sem rastreio automático de cliques, formulários ou histórico);
 *  - nunca em endereços com credenciais (links de e-mail do login) nem em telas de senha e administração.
 */
type Fbq = {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[]) => void
  queue: unknown[][]
  push: Fbq
  loaded: boolean
  version: string
  disablePushState: boolean
  allowDuplicatePageViews: boolean
}

export type PixelDeps = {
  id: string
  consented: () => boolean
  window: { fbq?: unknown; _fbq?: unknown; location: { href: string; pathname: string } }
  document: Pick<Document, 'createElement' | 'head'>
}

export const PIXEL_SRC = 'https://connect.facebook.net/en_US/fbevents.js'

/** O ID do Pixel é só números; qualquer outra coisa (vazio, "undefined", texto) deixa o Pixel desligado. */
export const validPixelId = (raw: string | undefined) => (/^\d{5,20}$/.test(raw?.trim() ?? '') ? raw!.trim() : '')

/** O Pixel manda o endereço completo da página: links de login trazem credenciais que não podem ir junto. */
export function sensitiveUrl(href: string) {
  let s = href
  try {
    s = decodeURIComponent(href)
  } catch {
    /* mantém como está */
  }
  return /[?#&](access_token|refresh_token|provider_token|token_hash|token|code|email|phone)=/i.test(s) || /[?#].*@/.test(s)
}

/** Telas que não são medidas (com ou sem o prefixo de idioma). */
export const excludedPath = (path: string) => /^(\/en)?\/(admin|redefinir-senha|descadastrar)(\/|$)/.test(path)

export function createPixel({ id, consented, window: win, document: doc }: PixelDeps) {
  let fbq: Fbq | undefined
  let revoked = false
  let lastPath: string | null = null
  let registered = false

  /** Snippet oficial da Meta: cria a fila do fbq e injeta o fbevents.js. */
  function install() {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod.apply(n, args)
      else n.queue.push(args)
    } as Fbq
    n.push = n
    n.loaded = true
    n.version = '2.0'
    n.queue = []
    // o site é de página única: quem conta as trocas de tela somos nós. Sem a primeira linha cada troca contaria
    // em dobro; sem a segunda, o fbevents.js descarta todo PageView depois do primeiro.
    n.disablePushState = true
    n.allowDuplicatePageViews = true
    win.fbq = n
    win._fbq ??= n
    const s = doc.createElement('script')
    s.async = true
    s.src = PIXEL_SRC
    doc.head.appendChild(s)
    // sem captura automática de botões e dados da página (o cadastro tem nome e e-mail)
    n('set', 'autoConfig', false, id)
    n('init', id)
    return n
  }

  /** O fbq pronto para receber um evento agora, ou null quando não pode haver medição. */
  function ready() {
    if (!id || !consented() || sensitiveUrl(win.location.href) || excludedPath(win.location.pathname)) return null
    fbq ??= install()
    if (revoked) {
      fbq('consent', 'grant')
      revoked = false
    }
    return fbq
  }

  return {
    loaded: () => Boolean(fbq),
    /** A pessoa retirou o consentimento com o script já na página. */
    revoke() {
      if (!fbq || revoked) return
      fbq('consent', 'revoke')
      revoked = true
      lastPath = null
    },
    /** Devolve false quando não pôde medir agora (quem chama pode tentar de novo). */
    pageView(path: string) {
      if (path === lastPath) return true
      const f = ready()
      if (!f) return false
      lastPath = path
      f('track', 'PageView')
      return true
    },
    viewContent(spotId: string) {
      const f = ready()
      f?.('track', 'ViewContent', { content_ids: [spotId], content_type: 'pico' })
      return Boolean(f)
    },
    /** Cadastro concluído: uma vez só e sem nenhum parâmetro (nada de nome, e-mail ou telefone). */
    completeRegistration() {
      if (registered) return
      const f = ready()
      if (!f) return
      registered = true
      f('track', 'CompleteRegistration')
    },
  }
}
