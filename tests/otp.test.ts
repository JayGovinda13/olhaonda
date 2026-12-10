import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sendAccessLink } from '../src/backend/otp.ts'

function fakeAuth(error: { code?: string; message: string } | null) {
  const calls: unknown[] = []
  return {
    calls,
    async signInWithOtp(args: unknown) {
      calls.push(args)
      return { error }
    },
  }
}

test('link de acesso nunca cria conta', async () => {
  const auth = fakeAuth(null)
  await sendAccessLink(auth, 'a@exemplo.com', 'https://olhaonda.com/')
  assert.deepEqual(auth.calls, [
    { email: 'a@exemplo.com', options: { shouldCreateUser: false, emailRedirectTo: 'https://olhaonda.com/' } },
  ])
})

test('e-mail sem conta não é revelado: resolve sem erro', async () => {
  const auth = fakeAuth({ code: 'otp_disabled', message: 'Signups not allowed for otp' })
  await sendAccessLink(auth, 'x@exemplo.com', '/')
})

test('pedido repetido de quem tem conta também não é revelado', async () => {
  const auth = fakeAuth({ code: 'over_email_send_rate_limit', message: 'For security purposes, you can only request this after 42 seconds.' })
  await sendAccessLink(auth, 'a@exemplo.com', '/')
})

test('outros erros continuam aparecendo', async () => {
  const auth = fakeAuth({ code: 'over_email_send_rate_limit', message: 'email rate limit exceeded' })
  await assert.rejects(sendAccessLink(auth, 'a@exemplo.com', '/'), { message: 'email rate limit exceeded' })
})
