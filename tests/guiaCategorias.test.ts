import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { GUIA_CATEGORIAS, GUIA_DESTAQUES } from '../src/content/guiaCategorias.ts'

// os artigos ficam em guia.ts e guiaBodyboard.ts (que o node não carrega direto, por causa dos imports sem extensão):
// lê os slugs do texto das duas listas.
const slugsDosArtigos = ['guia.ts', 'guiaBodyboard.ts'].flatMap((f) =>
  [...readFileSync(new URL(`../src/content/${f}`, import.meta.url), 'utf8').matchAll(/^ {4}slug: '([^']+)'/gm)].map((m) => m[1]),
)

test('todo artigo do guia está em exatamente um tema', () => {
  const nosTemas = GUIA_CATEGORIAS.flatMap((c) => c.slugs)
  assert.ok(slugsDosArtigos.length > 20)
  assert.deepEqual([...nosTemas].sort(), [...slugsDosArtigos].sort())
  assert.equal(new Set(nosTemas).size, nosTemas.length)
})

test('destaques são artigos que existem', () => {
  for (const s of GUIA_DESTAQUES) assert.ok(slugsDosArtigos.includes(s), s)
})
