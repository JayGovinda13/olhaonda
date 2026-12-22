import { hasPicoText } from '../content/picos'

/** Páginas com conteúdo próprio para os buscadores; o resto (conta, fórum fechado, admin, avisos) fica fora do índice. */
const INDEXABLE = /^\/($|forum(\/[^/]+)?\/?$|pico\/[^/]+(\/forum)?\/?$|guia(\/[^/]+)?\/?$|sobre\/?$|regras\/?$|privacidade\/?$)/

/**
 * Diretiva de robots de cada endereço (null = pode indexar).
 *
 * Picos sem texto próprio (src/content/picos.ts) ficam fora do índice, mas com os links seguidos: a página continua
 * útil para quem abre a previsão, só que é o mesmo modelo de texto repetido em centenas de picos, e um site com
 * centenas de páginas quase iguais no Google é exatamente o "conteúdo de baixo valor" que o AdSense reprova.
 * Quando um pico ganha texto próprio, ele volta sozinho para o índice e para o sitemap.
 */
export function robotsFor(pathname: string): string | null {
  const pico = pathname.match(/^\/pico\/([^/]+)(\/forum)?\/?$/)
  if (pico && !hasPicoText(pico[1])) return 'noindex, follow'
  return INDEXABLE.test(pathname) ? null : 'noindex, nofollow'
}
