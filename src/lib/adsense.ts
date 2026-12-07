import { useEffect } from 'react'
import { ADSENSE_CLIENT } from '../config/ads'
import { hasPicoText } from '../content/picos'
import { useConsent, type Consent } from './consent'

/**
 * Só páginas com texto próprio de verdade podem mostrar anúncios:
 *  - artigos do guia (/guia/<slug>)
 *  - picos que têm texto escrito à mão em src/content/picos.ts (a previsão sozinha, com o parágrafo de modelo
 *    que se repete em todos os picos, conta como conteúdo de baixo valor para o AdSense)
 * Home (escolha do pico), lista do guia, fórum, cadastro, entrada, perfil, admin, erros, avisos e "página não
 * encontrada" NUNCA têm anúncio: o AdSense não permite anúncios em telas sem conteúdo do editor, de navegação ou de fluxo.
 */
export function adsAllowed(pathname: string) {
  if (/^\/guia\/[^/]+\/?$/.test(pathname)) return true
  const pico = pathname.match(/^\/pico\/([^/]+)\/?$/)
  return Boolean(pico && hasPicoText(pico[1]))
}

type AdsQueue = unknown[] & { requestNonPersonalizedAds?: number }

let adsenseLoaded = false
/** O script do AdSense já está na página (num site de uma página só ele continua ativo ao trocar de tela). */
export const adsenseIsLoaded = () => adsenseLoaded
/** Carrega o AdSense só depois da escolha de cookies; "recusar" pede anúncios não personalizados. */
export function loadAdsense(consent: Exclude<Consent, null>) {
  if (adsenseLoaded || !ADSENSE_CLIENT) return
  adsenseLoaded = true
  const w = window as unknown as { adsbygoogle?: AdsQueue }
  w.adsbygoogle = w.adsbygoogle || ([] as AdsQueue)
  if (consent === 'denied') w.adsbygoogle.requestNonPersonalizedAds = 1
  const s = document.createElement('script')
  s.async = true
  s.crossOrigin = 'anonymous'
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
  document.head.appendChild(s)
}

/**
 * Carrega o AdSense (inclusive os anúncios automáticos) só quando a tela já mostra o conteúdo de verdade:
 * nunca durante o carregamento, em telas de erro ou antes da escolha de cookies.
 */
export function useAdsenseWhenReady(ready: boolean) {
  const consent = useConsent()
  useEffect(() => {
    if (ready && consent && ADSENSE_CLIENT && adsAllowed(location.pathname)) loadAdsense(consent)
  }, [ready, consent])
}
