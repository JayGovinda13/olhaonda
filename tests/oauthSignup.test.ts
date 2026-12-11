import assert from 'node:assert/strict'
import test from 'node:test'
import { claimFreshOAuthSignup, FRESH_MS } from '../src/lib/oauthSignup.ts'

const store = () => {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
}
const NOW = Date.parse('2026-12-11T12:00:00Z')
const google = (createdAt: string) => ({ id: 'u1', created_at: createdAt, app_metadata: { provider: 'google' } })

test('conta do Google recém-criada conta uma vez só', () => {
  const s = store()
  assert.equal(claimFreshOAuthSignup(google('2026-12-11T11:59:30Z'), s, NOW), true)
  assert.equal(claimFreshOAuthSignup(google('2026-12-11T11:59:30Z'), s, NOW), false)
})

test('conta antiga do Google (só entrou de novo) não conta', () => {
  const old = new Date(NOW - FRESH_MS - 1000).toISOString()
  assert.equal(claimFreshOAuthSignup(google(old), store(), NOW), false)
})

test('cadastro por e-mail não conta aqui (já é registrado no formulário)', () => {
  const u = { id: 'u2', created_at: '2026-12-11T11:59:30Z', app_metadata: { provider: 'email' } }
  assert.equal(claimFreshOAuthSignup(u, store(), NOW), false)
})

test('sem usuário, sem provedor ou sem data: não conta', () => {
  assert.equal(claimFreshOAuthSignup(null, store(), NOW), false)
  assert.equal(claimFreshOAuthSignup({ id: 'u3', created_at: '2026-12-11T11:59:30Z' }, store(), NOW), false)
  assert.equal(claimFreshOAuthSignup({ id: 'u4', app_metadata: { provider: 'google' } }, store(), NOW), false)
})

test('storage bloqueado: não conta (evita repetir a cada carga)', () => {
  const blocked = { getItem: () => { throw new Error('x') }, setItem: () => { throw new Error('x') } }
  assert.equal(claimFreshOAuthSignup(google('2026-12-11T11:59:30Z'), blocked, NOW), false)
})
