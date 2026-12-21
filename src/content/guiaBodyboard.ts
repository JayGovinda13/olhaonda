import type { GuiaArticle } from './guia'

/**
 * Artigos do guia sobre bodyboard. Ficam num arquivo próprio e entram no fim da lista GUIA (ver guia.ts),
 * com topic: 'bodyboard' para aparecerem num grupo separado na página do guia.
 */
export const GUIA_BODYBOARD: GuiaArticle[] = [
  {
    slug: 'bodyboard-e-a-previsao',
    published: '2026-12-11',
    topic: 'bodyboard',
    title: 'Bodyboard e a previsão: que mar é bom para pegar onda deitado',
    description: 'Por que o bodyboard aproveita ondas que não servem para o surf, quais números da previsão olhar e como swell, vento e maré mudam a sessão.',
    intro:
      'O bodyboard pega onda de um jeito diferente do surf: a prancha é curta, o corpo fica deitado ou com um joelho apoiado e o pé de pato dá a remada. Por isso o bodyboarder entra em ondas que o surfista evita, como a que quebra de uma vez no raso, e também se diverte em dias pequenos. A previsão é a mesma; o que muda é a forma de ler os números.',
    sections: [
      {
        h: 'Onda oca e rápida é a onda do bodyboard',
        p: [
          'Ondas que quebram com força, ficam ocas e fecham rápido costumam ser ruins para o surf, porque não dão tempo de ficar de pé nem parede para correr. No bodyboard, a entrada é quase imediata: o pé de pato ajuda a pegar a onda cedo e a prancha deitada aguenta a queda vertical. Por isso picos de shorebreak (a onda que quebra direto na areia) e lajes rasas, onde a onda empina de repente sobre a pedra, são famosos entre bodyboarders.',
          'O bodyboard também funciona em ondas pequenas e cheias, em que uma prancha de surf mal anda. Em dia de mar fraco, o bodyboard costuma ser a opção mais divertida da praia.',
        ],
      },
      {
        h: 'Período e força da onda',
        p: [
          'O período é o número que mais diz sobre o tipo de onda. Swell de período longo, acima de uns 12 segundos, chega com mais energia e empina mais ao encontrar o fundo, formando as ondas ocas que o bodyboard procura, principalmente em shorebreak e laje. Swell curto dá ondas mais moles, boas para aprender e treinar manobras na espuma e na parede.',
          'A força da onda em quilojoules ajuda a medir o risco. No shorebreak, uma onda de pouco mais de um metro com força alta pode jogar o corpo contra a areia com muita violência. Use as faixas do OlhaOnda como referência: até 100 kJ é fraca; de 100 a 400, moderada; acima de 400, forte.',
        ],
      },
      {
        h: 'Vento',
        p: [
          'O terral é o melhor amigo do bodyboard, como do surf: ele segura a face da onda e faz o tubo abrir em vez de desabar. Muitos bodyboarders gostam do terral um pouco mais forte, que levanta a crista e ajuda a sair no ar nas manobras aéreas. Com maral forte, a onda fica mexida e quebra em sessões desencontradas; aí vale procurar um pico abrigado ou esperar a hora em que o vento vira.',
        ],
      },
      {
        h: 'Maré',
        p: [
          'A maré decide muita coisa no bodyboard. Em muitas praias de tombo, o shorebreak fica mais pesado perto da preamar, quando a onda chega até a parte mais inclinada da areia. Nas lajes, a maré baixa deixa a pedra perto demais da superfície, e a mesma onda que é boa na meia maré pode ficar perigosa. Antes de ir, veja na previsão os horários de preamar e baixa-mar e descubra com quem conhece o pico em qual fase ele funciona.',
        ],
      },
      {
        h: 'Um roteiro rápido',
        list: [
          'Para aprender: ondas pequenas, força fraca, praia de areia sem pedra e com guarda-vidas.',
          'Para manobras: ondas de meio metro a um metro e pouco, parede definida e terral fraco.',
          'Para tubo em shorebreak ou laje: período longo, terral e a fase certa da maré, só para quem já tem experiência.',
          'Em qualquer caso, olhe o mar alguns minutos antes de entrar e conte quanto tempo passa entre as séries.',
        ],
      },
    ],
    related: ['escolher-o-bodyboard', 'seguranca-no-bodyboard', 'forca-da-onda-kj'],
  },
  {
    slug: 'escolher-o-bodyboard',
    published: '2026-12-11',
    topic: 'bodyboard',
    title: 'Como escolher o bodyboard: tamanho, núcleo, rabeta e rails',
    description: 'Como achar o tamanho da prancha pela sua altura, as diferenças entre os núcleos PE, PP e NRG, o formato da rabeta e o que mais pesa na compra.',
    intro:
      'Uma prancha de bodyboard parece simples, mas tamanho, material e formato mudam bastante a sensação na água. A boa notícia é que poucas escolhas fazem a maior diferença, e a principal delas é o tamanho. Este guia passa pelos itens na ordem em que vale a pena pensar neles.',
    sections: [
      {
        h: 'Tamanho: comece pela altura',
        p: [
          'O tamanho do bodyboard é dado em polegadas, quase sempre entre 36 e 46. Uma regra prática: com a prancha em pé, apoiada na rabeta, o bico deve chegar mais ou menos à altura do umbigo; um pouco abaixo também serve. A altura pesa mais que o peso na escolha do comprimento, e quem é mais pesado pode compensar com uma prancha mais grossa ou mais larga.',
          'Os fabricantes publicam tabelas parecidas com esta, que serve como ponto de partida:',
        ],
        list: [
          'Até 1,50 m: 36 a 38 polegadas.',
          'De 1,40 m a 1,60 m: 39 polegadas.',
          'De 1,60 m a 1,70 m: 40 polegadas.',
          'De 1,70 m a 1,80 m: 41 a 41,5 polegadas.',
          'De 1,80 m a 1,90 m: 42 a 43 polegadas.',
          'Acima de 1,90 m: 44 a 46 polegadas.',
        ],
      },
      {
        h: 'Núcleo: PE, PP ou NRG',
        p: [
          'O núcleo é a espuma de dentro da prancha e define a flexibilidade e o peso. O PE (polietileno) é o mais flexível e costuma ser o mais barato; é confortável e fácil de controlar, mas mais pesado. O PP (polipropileno) é mais leve e mais duro, responde mais rápido e dura mais, e é o preferido de quem já pega onda bem em água quente. O NRG é um polipropileno de densidade menor, que fica no meio do caminho entre os dois.',
          'A temperatura da água importa: a espuma fica mais dura no frio. Por isso o PP é mais indicado para água acima de uns 20 °C, como no Nordeste e no verão do Sudeste, e o PE vai bem em água mais fria, como no inverno de Santa Catarina. Pranchas de isopor (EPS) vendidas como brinquedo de praia quebram fácil e não servem para quem quer evoluir.',
        ],
      },
      {
        h: 'Rabeta: crescent ou bat tail',
        p: [
          'A rabeta crescent, em forma de meia-lua, é a mais comum e a mais versátil: segura bem na parede da onda e funciona deitado e de drop knee. A bat tail, com o recorte em forma de asa de morcego, tem mais área na rabeta, dá mais sustentação em onda menor e facilita os giros, e é pensada para quem pega deitado.',
        ],
      },
      {
        h: 'Rails, canaletas e stringer',
        p: [
          'Rails são as bordas da prancha. A proporção entre a parte de cima e a de baixo da borda (60/40, 55/45, 50/50) muda a pegada na parede; a 55/45 é a mais comum e versátil, e quem está começando não precisa perder tempo com essa escolha.',
          'As canaletas no fundo, perto da rabeta, aumentam a pegada da prancha na água, com um pouco menos de liberdade para girar. O stringer é uma ou mais hastes de carbono ou fibra dentro do núcleo, que deixam a prancha mais firme e ajudam a evitar que ela dobre ou quebre.',
        ],
      },
      {
        h: 'Fundo e superfície',
        p: [
          'O fundo da prancha, que fica em contato com a água, é chamado de slick. O mais comum é de polietileno de alta densidade (HDPE), rígido e rápido, uma boa escolha para iniciantes e intermediários. Os modelos de ponta usam materiais mais caros, mais resistentes a amassados e a mudanças de temperatura. Em cima fica o deck, de espuma mais macia, onde o corpo se apoia.',
        ],
      },
      {
        h: 'Para a primeira prancha',
        list: [
          'Escolha pelo tamanho certo antes de qualquer outro detalhe.',
          'Núcleo de PE ou NRG, rabeta crescent e pelo menos um stringer.',
          'Prefira uma prancha que já venha com o plug para o leash.',
          'Uma prancha usada em bom estado é um ótimo começo: confira se não há bolhas, dobras ou o slick descolando.',
        ],
      },
    ],
    related: ['equipamento-do-bodyboard', 'bodyboard-para-iniciantes', 'roupa-de-borracha-e-temperatura-da-agua'],
  },
  {
    slug: 'equipamento-do-bodyboard',
    published: '2026-12-11',
    topic: 'bodyboard',
    title: 'Pé de pato, leash e parafina: o equipamento do bodyboard',
    description: 'Como escolher o pé de pato e a meia, a diferença entre o leash de pulso e o de braço, onde passar parafina e como cuidar do equipamento.',
    intro:
      'Além da prancha, o bodyboard depende de um pé de pato bem ajustado, de um leash que não atrapalhe e de alguns cuidados simples. Um pé de pato que escapa ou machuca estraga a sessão mais do que uma prancha mediana. Este artigo cobre o que vai junto com a prancha.',
    sections: [
      {
        h: 'Pé de pato',
        p: [
          'O pé de pato do bodyboard é curto e de borracha, bem diferente do usado em mergulho, que é longo e atrapalharia na onda. Ele é o motor do bodyboard: dá velocidade na remada, ajuda a entrar cedo na onda e a sair da zona de arrebentação.',
          'O ajuste deve ser firme, sem apertar a ponto de doer. Um pé de pato frouxo escapa na primeira vaca; um apertado demais dá câimbra e bolha. As numerações variam entre marcas, então experimente antes de comprar. Modelos mais macios cansam menos e são melhores para começar; os mais duros dão mais força, mas exigem mais da perna.',
        ],
      },
      {
        h: 'Meia de neoprene e cordinha',
        p: [
          'A meia de neoprene, usada por baixo do pé de pato, evita bolhas e assaduras, ajuda a ajustar quando você está entre dois tamanhos e esquenta o pé em água fria. Já a cordinha do pé de pato, que prende cada nadadeira ao tornozelo, evita que uma vaca leve o equipamento embora. Ela é barata e poupa muitas buscas pela areia.',
        ],
      },
      {
        h: 'Leash de pulso ou de braço',
        p: [
          'O leash do bodyboard é em espiral, para não arrastar na água, e prende a prancha ao braço. O de pulso é o que vem com muitas pranchas de entrada e é o mais usado por iniciantes. O de braço (bicep), que surgiu no começo dos anos 1990, fica preso acima do cotovelo, fora do caminho da mão na remada e nas manobras, e é o preferido de quem já pega onda há algum tempo.',
          'O leash de braço deve ficar firme: aperte com o cotovelo dobrado, senão ele escorrega. O plug fica no bico da prancha, do lado do braço que leva o leash. Troque o leash quando o cabo estiver ressecado, com cortes ou com a espiral desfeita.',
        ],
      },
      {
        h: 'Parafina',
        p: [
          'A parafina dá aderência onde o corpo encosta: os cantos do bico, onde vão as mãos, a região dos cotovelos e, para quem pega de drop knee, os pontos do joelho e do pé. Não exagere no peito e na barriga, porque você precisa conseguir escorregar o corpo para frente e para trás na prancha durante a onda. Use a parafina adequada à temperatura da água, como no surf.',
        ],
      },
      {
        h: 'Roupa e proteção',
        p: [
          'Em água quente, lycra e bermuda bastam; em água fria, a roupa de borracha segue as mesmas faixas do surf. Muitos bodyboarders usam um colete ou uma lycra mais grossa, porque o peito fica o tempo todo em atrito com a prancha. Em lajes rasas, há quem use sapatilha por baixo do pé de pato para proteger os pés na pedra.',
        ],
      },
      {
        h: 'Como cuidar do equipamento',
        list: [
          'Lave prancha, pé de pato e leash com água doce depois da sessão.',
          'Não deixe a prancha no sol nem dentro do carro fechado: o calor faz bolhas e descola o slick.',
          'Guarde a prancha deitada ou em pé, sem peso em cima, de preferência numa capa.',
          'Não sente nem apoie o joelho na prancha fora da água: a espuma marca e perde a forma.',
        ],
      },
    ],
    related: ['escolher-o-bodyboard', 'roupa-de-borracha-e-temperatura-da-agua', 'bodyboard-para-iniciantes'],
  },
  {
    slug: 'bodyboard-para-iniciantes',
    published: '2026-12-11',
    topic: 'bodyboard',
    title: 'Bodyboard para iniciantes: posição, remada, furar a onda e as primeiras manobras',
    description: 'Onde deitar na prancha, como bater o pé de pato, como passar a arrebentação, pegar a primeira onda na parede e a ordem das manobras para evoluir.',
    intro:
      'O bodyboard é uma das formas mais rápidas de começar a pegar onda: na primeira sessão já dá para descer algumas espumas. Para sair da espuma e começar a correr a parede, alguns detalhes de posição e de remada fazem toda a diferença. Este guia segue a ordem em que esses passos costumam acontecer.',
    sections: [
      {
        h: 'Onde e quando começar',
        p: [
          'Escolha uma praia de areia, sem pedras, com guarda-vidas e ondas pequenas. Comece na espuma, em água onde você ainda dá pé, e evite o shorebreak forte: a onda que quebra direto na areia é justamente a mais perigosa para quem ainda não sabe cair. Na previsão, procure força fraca, abaixo de 100 kJ, e vento fraco.',
        ],
      },
      {
        h: 'A posição na prancha',
        p: [
          'Deite com a rabeta mais ou menos na altura do quadril e as mãos segurando os dois cantos do bico, com os cotovelos apoiados na prancha. As pernas ficam para fora da rabeta, e os pés de pato, dentro da água. Se o bico afunda, você está muito para frente; se a prancha empina e freia, está muito para trás.',
          'Bata as pernas com os pés de pato sempre debaixo da água: chutar a superfície gasta energia e não empurra. Os braços ajudam com braçadas curtas, uma de cada vez.',
        ],
      },
      {
        h: 'Passando a arrebentação',
        p: [
          'Em espumas pequenas, basta segurar firme o bico, levantar o peito e deixar a espuma passar por baixo. Para ondas maiores existe o furo, a versão do bodyboard do joelhinho: reme forte em direção à onda; a uns dois metros dela, segure as bordas a cerca de um palmo do bico, empurre o bico para baixo da água, apoie um joelho na rabeta para afundar a prancha inteira e continue batendo o pé de pato enquanto a onda passa por cima. Depois, olhe para cima e volte à superfície.',
          'Use o canal, onde a onda quebra menos, para chegar ao outside, como explica o artigo sobre correntes de retorno.',
        ],
      },
      {
        h: 'Pegando a onda na parede',
        p: [
          'Quando a onda vier, vire a prancha para a praia, deslize um pouco para trás, bata o pé de pato com força e dê braçadas até sentir a onda levantar a rabeta. Nesse momento, jogue o peso para frente e desça. Em vez de ir reto para a areia, entre já na diagonal, para o lado em que a onda está abrindo.',
          'Para correr a parede, a mão do lado da onda segura o canto do bico, com o antebraço apoiado na borda; a outra mão desce pela borda de fora, mais ou menos a um terço do comprimento, e ajuda a dirigir. Escorregar o corpo para frente dá velocidade; para trás dá controle. Inclinar o corpo para o lado da onda faz a borda morder a parede.',
        ],
      },
      {
        h: 'A ordem das manobras',
        list: [
          'Cavada (bottom turn): a curva na base da onda depois da descida, que leva a velocidade de volta para a parede. É a base de quase tudo.',
          'Batida e rasgada: depois da cavada, subir até a crista e voltar, ou virar de volta em direção à espuma.',
          '360: um giro completo da prancha sobre a parede, mantendo o corpo deitado.',
          'El rollo: usar o lábio da onda para dar uma volta completa no ar, de barriga para cima e de volta. É creditado a Pat Caldwell e Mike Stewart.',
          'Aéreos como o ARS (air roll spin), que junta o el rollo com um giro de 360 no ar.',
        ],
      },
      {
        h: 'Drop knee e em pé',
        p: [
          'Além de deitado, o bodyboard tem dois estilos. No drop knee, o pé da frente fica apoiado perto do bico e o joelho de trás, na rabeta, e o bodyboarder anda na onda meio de pé, com mais estilo na linha. Pegar em pé, como no surf, é o estilo mais raro. Ambos vêm depois de dominar o deitado, e o drop knee costuma pedir rabeta crescent e um leash que não atrapalhe.',
        ],
      },
    ],
    related: ['bodyboard-e-a-previsao', 'seguranca-no-bodyboard', 'etiqueta-no-pico'],
  },
  {
    slug: 'seguranca-no-bodyboard',
    published: '2026-12-11',
    topic: 'bodyboard',
    title: 'Segurança no bodyboard: shorebreak, lajes rasas e o cuidado com a cabeça',
    description: 'Os riscos que são mais comuns no bodyboard, como cair no shorebreak sem bater a cabeça, como ler uma laje pela maré e o que levar em conta antes de entrar.',
    intro:
      'O bodyboard leva as pessoas para ondas que quebram no raso, e é aí que estão os seus principais riscos: a areia do shorebreak e a pedra da laje. A maioria dos acidentes pode ser evitada sabendo cair, conhecendo o pico e respeitando a maré. Nada aqui substitui a orientação dos guarda-vidas do lugar.',
    sections: [
      {
        h: 'Shorebreak: o perigo está na areia',
        p: [
          'No shorebreak, a onda quebra em pouca água, às vezes com a areia logo abaixo do lábio. Ser jogado de cabeça pela onda contra o fundo pode causar lesões graves no pescoço e na coluna, e não só em quem pega onda: banhistas que mergulham ou ficam de costas para o mar também se machucam assim.',
          'Por isso, em dias de shorebreak forte, observe de onde a onda está quebrando e quanta água sobra depois. Se a onda bate direto na areia seca, o dia é só para quem conhece muito bem o pico, e mesmo assim com cuidado.',
        ],
      },
      {
        h: 'Como cair',
        list: [
          'Nunca caia de cabeça para frente em água rasa. Se perder a onda, tente cair de lado ou de costas, deitado e com o corpo esticado.',
          'Proteja a cabeça com os braços ao tomar uma vaca.',
          'Se der para ficar na prancha, segure firme nela: ela flutua e amortece.',
          'Ao voltar à superfície, olhe para o mar e para onde está a prancha, que vem presa pelo leash.',
        ],
      },
      {
        h: 'Lajes e fundo de pedra',
        p: [
          'A laje dá algumas das melhores ondas do bodyboard, e também cortes, batidas e prancha quebrada. A maré decide tudo: uma laje boa na meia maré pode ficar com a pedra quase seca na baixa. Antes de entrar, descubra com quem conhece o lugar em qual maré o pico funciona, por onde se entra e por onde se sai, e olhe na previsão o horário da preamar e da baixa-mar. Ao cair, fique o mais na superfície possível, de corpo esticado, e não tente pôr o pé no fundo.',
          'Lajes e shorebreak pesado não são lugares para ir sozinho. Combine com alguém e diga em terra aonde você vai.',
        ],
      },
      {
        h: 'Correntes e outros banhistas',
        p: [
          'Muitos picos de bodyboard ficam perto de canais, costões e desembocaduras, onde as correntes de retorno são fortes. Se a corrente te puxar, não solte a prancha e reme na diagonal, para o lado, como explica o artigo sobre correntes de retorno.',
          'O bodyboarder costuma pegar onda perto da areia, onde estão os banhistas. Respeite as áreas de banho sinalizadas e não desça a onda em direção a quem está na água: uma prancha descendo com o pé de pato é pesada para quem está na frente.',
        ],
      },
      {
        h: 'Antes de entrar',
        list: [
          'Veja na previsão a força da onda, o período e a maré, e compare com o seu nível.',
          'Passe alguns minutos olhando o mar: o tamanho das séries, onde a onda quebra e por onde a água volta.',
          'Calce o pé de pato perto da água e entre andando de costas, para não tropeçar.',
          'Respeite as bandeiras e os avisos dos guarda-vidas e da Defesa Civil.',
          'Em caso de acidente, chame o guarda-vidas ou ligue 193, para o Corpo de Bombeiros. Se houver suspeita de lesão no pescoço, mantenha a cabeça e o pescoço da pessoa alinhados e espere o resgate.',
        ],
      },
    ],
    related: ['correntes-de-retorno', 'como-observar-o-mar', 'bodyboard-e-a-previsao'],
  },
  {
    slug: 'historia-do-bodyboard',
    published: '2026-12-11',
    topic: 'bodyboard',
    title: 'A história do bodyboard e os campeões brasileiros',
    description: 'Da prancha de espuma que Tom Morey cortou no Havaí em 1971 aos títulos mundiais de Guilherme Tâmega, Neymara Carvalho, Isabela Sousa e outros brasileiros.',
    intro:
      'O bodyboard moderno tem pouco mais de 50 anos e uma origem bem conhecida: uma prancha de espuma feita em casa, no Havaí. Em poucas décadas ele virou esporte profissional, e o Brasil se tornou um dos países com mais títulos mundiais na modalidade.',
    sections: [
      {
        h: 'A prancha de Tom Morey',
        p: [
          'Em julho de 1971, o surfista e inventor norte-americano Tom Morey cortou um pedaço de espuma de polietileno, de embalagem, na casa onde morava na Ilha Grande do Havaí, e testou a prancha nas ondas da costa oeste da ilha. O primeiro nome foi S.N.A.K.E., uma sigla em inglês para as partes do corpo usadas para pilotar a prancha: lado, umbigo, braço, joelho e cotovelo. Pouco depois ele registrou a marca Morey Boogie, e o nome boogie board ficou popular no mundo inteiro.',
          'Pegar onda deitado já existia muito antes disso no Havaí e em outros lugares, em pranchas de madeira. A novidade de Morey foi a espuma macia e flexível, barata e segura, que tornou o esporte acessível a qualquer pessoa.',
        ],
      },
      {
        h: 'Do brinquedo de praia ao esporte profissional',
        p: [
          'Nos anos 1980, o bodyboard ganhou circuito mundial. O havaiano Mike Stewart dominou a modalidade com nove títulos mundiais e ajudou a criar manobras como o el rollo e a levar o bodyboard para ondas pesadas como Pipeline, no Havaí. Nos anos 1990 ganharam força as manobras aéreas, como o ARS, popularizado pelo australiano Michael Eppelstun.',
        ],
      },
      {
        h: 'O Brasil no topo',
        p: [
          'O Brasil foi a grande potência do bodyboard feminino. De 1987, quando Glenda Kozlowski foi campeã mundial pela primeira vez, até 2004, quase todos os títulos femininos ficaram com brasileiras, como Stephanie Pettersen, Mariana Nogueira, Daniela Freitas, Karla Costa Taylor e Soraia Rocha. Depois vieram Neymara Carvalho, com cinco títulos entre 2003 e 2009, e Isabela Sousa, com títulos em 2010, 2012, 2013, 2016 e 2022.',
          'No masculino, o carioca Guilherme Tâmega foi seis vezes campeão mundial, em 1994, 1995, 1996, 1997, 2001 e 2002. Paulo Barcellos venceu em 2000, e o baiano Uri Valadão foi campeão em 2008 e voltou a ganhar o título em 2025, 17 anos depois do primeiro.',
        ],
      },
      {
        h: 'O bodyboard hoje',
        p: [
          'O bodyboard segue forte no litoral brasileiro, com circuitos estaduais e nacionais e etapas do circuito mundial no país. É também uma das portas de entrada mais comuns para o mar: muita gente que hoje surfa começou numa prancha de bodyboard, e muitos bodyboarders nunca trocaram de prancha.',
        ],
      },
    ],
    related: ['bodyboard-e-a-previsao', 'bodyboard-para-iniciantes', 'temporadas-do-surf-no-brasil'],
  },
]
