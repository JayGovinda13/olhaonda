import assert from 'node:assert/strict'
import { test } from 'node:test'
import { comebackEmail } from '../supabase/functions/_shared/core/emails.ts'

const base = { site: 'https://olhaonda.com', unsubscribeUrl: 'https://olhaonda.com/descadastrar?t=abc' }

test('volta pro mar: assunto e chamada usam o primeiro pico favorito', () => {
  const m = comebackEmail({
    ...base,
    name: 'Ana Souza',
    spots: [
      { name: 'Joaquina', url: 'https://olhaonda.com/pico/fln-joaquina', summary: { title: 'Joaquina hoje', body: 'Manhã: 1 m, vento terral.' } },
      { name: 'Itaúna', url: 'https://olhaonda.com/pico/sqr-itauna' },
    ],
  })
  assert.equal(m.subject, 'Como está Joaquina hoje? 🌊')
  assert.match(m.text, /^Fala, Ana!/)
  assert.match(m.text, /Manhã: 1 m, vento terral\./)
  assert.match(m.text, /• Itaúna: https:\/\/olhaonda.com\/pico\/sqr-itauna/)
  assert.match(m.html, /href="https:\/\/olhaonda.com\/pico\/fln-joaquina"/)
})

test('volta pro mar: sem picos nem nome continua fazendo sentido', () => {
  const m = comebackEmail({ ...base, name: null, spots: [] })
  assert.equal(m.subject, 'O mar mudou desde a sua última visita 🌊')
  assert.match(m.text, /^Fala!/)
  assert.match(m.html, /href="https:\/\/olhaonda.com"/)
})

test('volta pro mar: sempre tem o link de descadastro e escapa o nome', () => {
  const m = comebackEmail({ ...base, name: '<b>Zé</b>', spots: [] })
  assert.ok(m.text.includes(base.unsubscribeUrl))
  assert.ok(m.html.includes(base.unsubscribeUrl))
  assert.ok(!m.html.includes('<b>Zé</b>'))
  assert.ok(m.html.includes('&lt;b&gt;Zé&lt;/b&gt;'))
})
