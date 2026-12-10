import assert from 'node:assert/strict'
import test from 'node:test'
import { captureUtm, readUtm, UTM_KEY, utmMetadata } from '../src/lib/utm.ts'

const store = (initial?: string) => {
  const m = new Map<string, string>(initial === undefined ? [] : [[UTM_KEY, initial]])
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
}
const NOW = new Date('2026-12-10T12:00:00Z')

test('guarda as cinco UTMs e a data da primeira visita', () => {
  const s = store()
  captureUtm('?utm_source=meta&utm_medium=paid_social&utm_campaign=c2&utm_content=reel57_v1&utm_term=surf&fbclid=abc', s, NOW)
  assert.deepEqual(readUtm(s), {
    utm_source: 'meta',
    utm_medium: 'paid_social',
    utm_campaign: 'c2',
    utm_content: 'reel57_v1',
    utm_term: 'surf',
    first_seen_at: '2026-12-10T12:00:00.000Z',
  })
})

test('primeiro contato: uma segunda campanha não sobrescreve', () => {
  const s = store()
  captureUtm('?utm_source=instagram&utm_medium=bio', s, NOW)
  captureUtm('?utm_source=meta&utm_campaign=c3', s, new Date('2026-12-15T00:00:00Z'))
  assert.equal(readUtm(s)?.utm_source, 'instagram')
  assert.equal(readUtm(s)?.utm_campaign, undefined)
})

test('sem UTM não grava nada, e a visita seguinte com UTM vale', () => {
  const s = store()
  captureUtm('?fbclid=abc&utm_source=', s, NOW)
  assert.equal(s.getItem(UTM_KEY), null)
  captureUtm('?utm_source=meta', s, NOW)
  assert.equal(readUtm(s)?.utm_source, 'meta')
})

test('não guarda e-mail vindo no link e corta valores longos', () => {
  const s = store()
  captureUtm(`?utm_source=meta&utm_term=alguem%40exemplo.com&utm_content=${'a'.repeat(300)}`, s, NOW)
  assert.equal(readUtm(s)?.utm_term, undefined)
  assert.equal(readUtm(s)?.utm_content?.length, 100)
})

test('storage corrompido ou bloqueado não quebra', () => {
  const broken = store('{oi')
  assert.equal(readUtm(broken), null)
  captureUtm('?utm_source=meta', broken, NOW)
  assert.equal(readUtm(broken)?.utm_source, 'meta')
  const blocked = {
    getItem: () => {
      throw new Error('bloqueado')
    },
    setItem: () => {
      throw new Error('bloqueado')
    },
  }
  assert.doesNotThrow(() => captureUtm('?utm_source=meta', blocked, NOW))
})

test('metadados do cadastro usam os nomes que o gatilho do banco lê', () => {
  assert.deepEqual(utmMetadata(null), {})
  assert.deepEqual(utmMetadata({ utm_source: 'meta', first_seen_at: NOW.toISOString() }), {
    utm_source: 'meta',
    utm_first_seen_at: NOW.toISOString(),
  })
})
