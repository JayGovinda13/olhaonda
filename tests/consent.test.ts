import assert from 'node:assert/strict'
import test from 'node:test'
import { consentStore } from '../src/lib/consent.ts'

test('aceite antigo (aviso sem a Meta) não conta como aceite do Pixel', () => {
  consentStore.set('granted')
  assert.equal(consentStore.metaInformed(), false)
  consentStore.set('granted', true)
  assert.equal(consentStore.metaInformed(), true)
  consentStore.set(null, true)
  assert.equal(consentStore.metaInformed(), false)
})
