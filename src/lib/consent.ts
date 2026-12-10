import { useSyncExternalStore } from 'react'

/**
 * Consentimento de cookies (LGPD).
 *  - granted: anúncios personalizados
 *  - denied:  só anúncios não personalizados (sem perfil de interesses)
 *  - null:    ainda não respondeu; nenhum script de anúncio é carregado
 * O Meta Pixel só roda com 'granted' escolhido num aviso que já citava a Meta (metaInformed).
 */
export type Consent = 'granted' | 'denied' | null

const KEY = 'olhaonda:consent:v1'
const META_KEY = 'olhaonda:consent:meta:v1'

function read(): Consent {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

let value: Consent = read()
let meta = (() => {
  try {
    return localStorage.getItem(META_KEY) === '1'
  } catch {
    return false
  }
})()
const subs = new Set<() => void>()

export const consentStore = {
  get: () => value,
  metaInformed: () => meta,
  /** includesMeta: o aviso respondido citava o Pixel da Meta. */
  set(v: Consent, includesMeta = false) {
    value = v
    meta = v !== null && includesMeta
    try {
      if (v) localStorage.setItem(KEY, v)
      else localStorage.removeItem(KEY)
      if (meta) localStorage.setItem(META_KEY, '1')
      else localStorage.removeItem(META_KEY)
    } catch {
      /* storage bloqueado: vale só nesta visita */
    }
    subs.forEach((f) => f())
  },
  subscribe(f: () => void) {
    subs.add(f)
    return () => {
      subs.delete(f)
    }
  },
}

export function useConsent() {
  return useSyncExternalStore(consentStore.subscribe, consentStore.get, () => null)
}

export function useMetaInformed() {
  return useSyncExternalStore(consentStore.subscribe, consentStore.metaInformed, () => false)
}
