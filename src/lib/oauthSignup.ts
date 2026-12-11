/**
 * Cadastro feito pelo Google (OAuth): não passa pelo formulário de cadastro, então a origem (UTMs) e o
 * CompleteRegistration do Pixel são registrados quando a pessoa volta logada pela primeira vez.
 * Sem dependências, para rodar também nos testes.
 */
type Store = Pick<Storage, 'getItem' | 'setItem'>

export type OAuthUser = {
  id: string
  created_at?: string | null
  app_metadata?: { provider?: string | null } | null
}

/** Janela para considerar a conta recém-criada: a volta do Google leva segundos. */
export const FRESH_MS = 10 * 60_000
const KEY = (id: string) => `olhaonda:oauth-signup:${id}`

/**
 * true uma vez só por conta e por navegador, para quem acabou de criar a conta por um provedor externo.
 * Marca no storage antes de devolver true, para não repetir em outra aba ou ao recarregar.
 */
export function claimFreshOAuthSignup(user: OAuthUser | null | undefined, store: Store, now = Date.now()): boolean {
  if (!user?.id) return false
  const provider = user.app_metadata?.provider
  if (!provider || provider === 'email') return false
  const created = Date.parse(user.created_at ?? '')
  if (!Number.isFinite(created) || now - created > FRESH_MS || now - created < -60_000) return false
  try {
    if (store.getItem(KEY(user.id))) return false
    store.setItem(KEY(user.id), '1')
    return true
  } catch {
    return false
  }
}
