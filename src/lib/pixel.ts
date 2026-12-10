import { useEffect } from 'react'
import { PIXEL_ID } from '../config/pixel'
import { consentStore, useConsent } from './consent'
import { createPixel } from './pixelCore'

export const pixel =
  PIXEL_ID && typeof window !== 'undefined'
    ? createPixel({
        id: PIXEL_ID,
        // quem aceitou antes de o aviso citar a Meta precisa responder de novo
        consented: () => consentStore.get() === 'granted' && consentStore.metaInformed(),
        window,
        document,
      })
    : null

if (pixel)
  consentStore.subscribe(() => {
    if (consentStore.get() !== 'granted') pixel.revoke()
  })

/**
 * Espera um instante antes de medir (como o medidor próprio): endereço antigo que redireciona conta uma vez só.
 * Se não der para medir (link de login do e-mail ainda com o token no endereço), tenta mais uma vez depois.
 */
function useSettled(send: () => boolean, key: string) {
  const consent = useConsent()
  useEffect(() => {
    if (!pixel || !key) return
    let timer = setTimeout(() => {
      if (!send()) timer = setTimeout(send, 2000)
    }, 400)
    return () => clearTimeout(timer)
    // send muda a cada render; o que decide é a chave (tela ou pico) e o consentimento
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, consent])
}

/** PageView na carga e a cada troca de rota (chamado pelo Layout). */
export function usePixelPageView(pathname: string) {
  useSettled(() => pixel?.pageView(pathname) ?? false, pathname)
}

/** ViewContent da previsão de um pico (só pico que existe). */
export function usePixelViewContent(spotId: string | undefined) {
  useSettled(() => pixel?.viewContent(spotId!) ?? false, spotId ?? '')
}
