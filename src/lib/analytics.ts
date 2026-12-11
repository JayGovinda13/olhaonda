import { backend, type PageView } from '../backend'
import { APP_ENV } from '../config/env'
import { adsAllowed, adsenseIsLoaded } from './adsense'

/**
 * Medidor de acessos próprio (aparece em /admin → Acessos).
 * Sem cookies e sem localStorage: manda só o caminho da página, o domínio de onde a pessoa veio, o tipo de aparelho,
 * o navegador e o sistema. O servidor conta visitantes únicos por dia com um código que muda todo dia e não guarda o IP.
 */

const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless|mediapartners/i

function device(ua: string): PageView['device'] {
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) return 'tablet'
  if (/mobi|iphone|ipod|android/i.test(ua)) return 'mobile'
  return 'desktop'
}

function browser(ua: string) {
  if (/edg\//i.test(ua)) return 'Edge'
  if (/samsungbrowser/i.test(ua)) return 'Samsung Internet'
  if (/opr\/|opera/i.test(ua)) return 'Opera'
  if (/instagram/i.test(ua)) return 'Instagram'
  if (/fban|fbav/i.test(ua)) return 'Facebook'
  if (/firefox|fxios/i.test(ua)) return 'Firefox'
  if (/chrome|crios/i.test(ua)) return 'Chrome'
  if (/safari/i.test(ua)) return 'Safari'
  return 'Outro'
}

function os(ua: string) {
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS'
  if (/android/i.test(ua)) return 'Android'
  if (/windows/i.test(ua)) return 'Windows'
  if (/mac os x|macintosh/i.test(ua)) return 'macOS'
  if (/cros/i.test(ua)) return 'ChromeOS'
  if (/linux/i.test(ua)) return 'Linux'
  return 'Outro'
}

/** Só o domínio de quem mandou a visita (sem caminho nem parâmetros); null quando veio direto ou do próprio site. */
function referrerHost() {
  try {
    if (!document.referrer) return null
    const host = new URL(document.referrer).hostname.replace(/^www\./, '').replace(/^m\./, '')
    return host && host !== location.hostname.replace(/^www\./, '') ? host : null
  } catch {
    return null
  }
}

/** Recarregar a página (inclusive o recarregamento automático ao sair de uma tela com anúncio) não é visita nova. */
function isReload() {
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    return nav?.type === 'reload'
  } catch {
    return false
  }
}

let first = typeof window !== 'undefined' && !isReload()
let last = ''

let timer: ReturnType<typeof setTimeout> | undefined

/**
 * Registra a página vista. Chamado pelo Layout a cada troca de tela.
 * Espera um instante: um endereço antigo que redireciona (ex.: apelido de pico) conta uma vez só, no destino.
 */
export function trackPageView(pathname: string) {
  if (typeof window === 'undefined') return
  clearTimeout(timer)
  timer = setTimeout(() => send(pathname), 400)
}

function send(pathname: string) {
  if (pathname === last) return
  // o Layout vai recarregar a página (saindo de uma tela com anúncio): conta depois do recarregamento
  if (adsenseIsLoaded() && !adsAllowed(pathname)) return
  // a área de administração não entra nos números
  if (/^\/admin/.test(pathname)) return
  const ua = navigator.userAgent
  if (navigator.webdriver || BOT.test(ua)) return
  last = pathname
  const entry = first
  first = false
  const q = entry ? new URLSearchParams(location.search) : null
  const utm = q?.get('utm_source') ?? null
  void backend.analytics.track({
    env: APP_ENV,
    path: pathname,
    referrer: entry ? referrerHost() : null,
    utm,
    utmMedium: q?.get('utm_medium') ?? null,
    utmCampaign: q?.get('utm_campaign') ?? null,
    device: device(ua),
    browser: browser(ua),
    os: os(ua),
    entry,
  })
}
