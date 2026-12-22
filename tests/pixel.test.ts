import assert from 'node:assert/strict'
import test from 'node:test'
import { createPixel, excludedPath, PIXEL_SRC, sensitiveUrl, validPixelId } from '../src/lib/pixelCore.ts'

const ID = '123456789012345'

function setup({ id = ID, consent = true, href = 'https://olhaonda.com/' } = {}) {
  const scripts: { src?: string }[] = []
  const url = new URL(href)
  const win: Parameters<typeof createPixel>[0]['window'] = { location: { href, pathname: url.pathname } }
  const state = { consent }
  const pixel = createPixel({
    id,
    consented: () => state.consent,
    window: win,
    document: {
      createElement: () => ({}),
      head: { appendChild: (s: { src?: string }) => scripts.push(s) },
    } as unknown as Document,
  })
  const calls = () => (win.fbq as { queue: unknown[][] } | undefined)?.queue ?? []
  const events = () => calls().filter((c) => c[0] === 'track')
  return { pixel, scripts, win, state, calls, events }
}

const fireAll = (p: ReturnType<typeof setup>['pixel']) => {
  p.pageView('/')
  p.viewContent('joaquina')
  p.completeRegistration()
}

test('não carrega nada sem consentimento', () => {
  const t = setup({ consent: false })
  fireAll(t.pixel)
  assert.equal(t.scripts.length, 0)
  assert.equal(t.win.fbq, undefined)
  assert.equal(t.pixel.loaded(), false)
})

test('não faz nada sem o ID', () => {
  assert.equal(validPixelId(undefined), '')
  assert.equal(validPixelId(''), '')
  assert.equal(validPixelId('<id>'), '')
  assert.equal(validPixelId(` ${ID} `), ID)
  const t = setup({ id: '' })
  fireAll(t.pixel)
  assert.equal(t.scripts.length, 0)
  assert.equal(t.win.fbq, undefined)
})

test('com ID e consentimento: um script só, sem captura automática, e PageView a cada rota', () => {
  const t = setup()
  t.pixel.pageView('/')
  t.pixel.pageView('/')
  t.pixel.pageView('/pico/joaquina')
  t.pixel.pageView('/')
  assert.deepEqual(
    t.scripts.map((s) => s.src),
    [PIXEL_SRC],
  )
  assert.deepEqual(t.calls().slice(0, 2), [
    ['set', 'autoConfig', false, ID],
    ['init', ID],
  ])
  assert.equal(t.events().length, 3)
  const fbq = t.win.fbq as { disablePushState: boolean; allowDuplicatePageViews: boolean }
  assert.equal(fbq.disablePushState, true)
  assert.equal(fbq.allowDuplicatePageViews, true)
})

test('ViewContent leva só o pico; CompleteRegistration não leva dado nenhum e dispara uma vez', () => {
  const t = setup()
  t.pixel.viewContent('joaquina')
  t.pixel.completeRegistration()
  t.pixel.completeRegistration()
  assert.deepEqual(t.events(), [
    ['track', 'ViewContent', { content_ids: ['joaquina'], content_type: 'pico' }],
    ['track', 'CompleteRegistration'],
  ])
})

test('retirar o consentimento para os eventos; aceitar de novo volta', () => {
  const t = setup()
  t.pixel.pageView('/')
  t.state.consent = false
  t.pixel.revoke()
  t.pixel.pageView('/sobre')
  assert.deepEqual(t.calls().at(-1), ['consent', 'revoke'])
  t.state.consent = true
  t.pixel.pageView('/sobre')
  assert.deepEqual(t.calls().slice(-2), [
    ['consent', 'grant'],
    ['track', 'PageView'],
  ])
})

test('nunca mede endereços com credenciais nem telas de senha e administração', () => {
  for (const href of [
    'https://olhaonda.com/#access_token=abc&type=signup',
    'https://olhaonda.com/pico/joaquina?code=abc',
    'https://olhaonda.com/cadastro?email=a%40b.com',
    'https://olhaonda.com/redefinir-senha',
    'https://olhaonda.com/admin',
  ]) {
    const t = setup({ href })
    fireAll(t.pixel)
    assert.equal(t.scripts.length, 0, href)
  }
  assert.equal(sensitiveUrl('https://olhaonda.com/?utm_source=meta&fbclid=x'), false)
  assert.equal(excludedPath('/en/redefinir-senha'), true)
  assert.equal(excludedPath('/descadastrar'), true)
  assert.equal(excludedPath('/en/pico/joaquina'), false)
})
