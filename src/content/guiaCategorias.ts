/**
 * Organização do guia em temas. Cada artigo de GUIA (guia.ts + guiaBodyboard.ts) está em exatamente um tema;
 * a ordem dos slugs é a ordem em que aparecem na página do guia. Um teste (tests/guiaCategorias.test.ts) confere isso.
 */
export type GuiaCategoriaKey = 'ler-a-previsao' | 'vento-e-mare' | 'swell-pelo-brasil' | 'seguranca' | 'iniciantes' | 'bodyboard'

export type GuiaCategoria = {
  key: GuiaCategoriaKey
  title: string
  /** frase curta que aparece abaixo do título do tema */
  description: string
  slugs: string[]
}

export const GUIA_CATEGORIAS: GuiaCategoria[] = [
  {
    key: 'ler-a-previsao',
    title: 'Como ler a previsão',
    description: 'Swell, período, direção, a altura no pico e a força da onda: o que cada número da previsão quer dizer.',
    slugs: ['como-ler-a-previsao', 'swell-periodo-direcao', 'altura-na-arrebentacao', 'forca-da-onda-kj', 'por-que-a-previsao-erra', 'glossario'],
  },
  {
    key: 'vento-e-mare',
    title: 'Vento e maré',
    description: 'Terral, maral, a virada do vento no verão e como cada pico reage à maré.',
    slugs: ['vento-terral-e-maral', 'vento-no-verao', 'mare-e-surf'],
  },
  {
    key: 'swell-pelo-brasil',
    title: 'Swell e picos pelo Brasil',
    description: 'De onde vem a onda do Sul ao Nordeste, quando cada região funciona e como o fundo molda o pico.',
    slugs: ['frente-fria-e-ciclone', 'temporadas-do-surf-no-brasil', 'tipos-de-fundo'],
  },
  {
    key: 'seguranca',
    title: 'Segurança e convivência',
    description: 'Correntes de retorno, como observar o mar antes de entrar e a etiqueta no pico.',
    slugs: ['correntes-de-retorno', 'como-observar-o-mar', 'etiqueta-no-pico'],
  },
  {
    key: 'iniciantes',
    title: 'Iniciantes e equipamento',
    description: 'Qual mar é bom para o seu nível, onde aprender em cada estado, como escolher a prancha e o que vestir em cada época.',
    slugs: ['previsao-para-o-seu-nivel', 'onde-aprender-surf-no-brasil', 'escolher-prancha', 'roupa-de-borracha-e-temperatura-da-agua'],
  },
  {
    key: 'bodyboard',
    title: 'Bodyboard',
    description: 'Que mar é bom para pegar onda deitado, prancha e pé de pato, primeiros passos, segurança e história.',
    slugs: [
      'bodyboard-e-a-previsao',
      'bodyboard-para-iniciantes',
      'escolher-o-bodyboard',
      'equipamento-do-bodyboard',
      'seguranca-no-bodyboard',
      'historia-do-bodyboard',
    ],
  },
]

/** Artigos de entrada, em destaque no topo do guia e na página inicial. */
export const GUIA_DESTAQUES = ['como-ler-a-previsao', 'vento-no-verao', 'previsao-para-o-seu-nivel', 'correntes-de-retorno']

export function categoriaDoArtigo(slug: string): GuiaCategoria | undefined {
  return GUIA_CATEGORIAS.find((c) => c.slugs.includes(slug))
}
