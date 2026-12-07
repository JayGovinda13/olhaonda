/**
 * Texto próprio de cada pico, escrito por quem conhece o lugar (não gerado a partir dos dados).
 *
 * Por que importa: a página de um pico sem texto próprio é a previsão (números) mais um parágrafo de modelo que se repete
 * igual nos 700 picos. Para o AdSense isso é "conteúdo de baixo valor", então essas páginas NÃO mostram anúncio.
 * Quando um pico ganha texto aqui (2 a 4 parágrafos originais: como é a onda, fundo, melhor swell, vento e maré,
 * crowd, perigos, acesso), a página passa a mostrar o texto em "Sobre" e pode ter anúncio.
 *
 * Chave = id do pico (o final do endereço /pico/<id>).
 */
export const PICO_TEXTS: Record<string, string[]> = {
  // 'gua-pit-ilha': [
  //   'Primeiro parágrafo sobre o pico...',
  //   'Segundo parágrafo...',
  // ],
}

/** Pico com texto próprio (pode ter anúncio). */
export const hasPicoText = (id: string) => (PICO_TEXTS[id]?.length ?? 0) > 0
