/**
 * Guia do OlhaOnda: artigos de conteúdo próprio sobre como ler a previsão de ondas.
 * Texto original, sem dependência de dados ao vivo (por isso pode ser indexado e lido por buscadores e pelo AdSense).
 */
export type GuiaSection = { h: string; p?: string[]; list?: string[] }
export type GuiaArticle = {
  slug: string
  title: string
  /** frase curta para a lista do guia e para a meta description */
  description: string
  intro: string
  sections: GuiaSection[]
  /** slugs de artigos relacionados */
  related: string[]
}

export const GUIA: GuiaArticle[] = [
  {
    slug: 'como-ler-a-previsao',
    title: 'Como ler a previsão de ondas do OlhaOnda',
    description: 'Um passeio pela página de cada pico: o número grande, o swell, o período, a força em kJ, o vento terral ou maral e a maré.',
    intro:
      'Abrir uma previsão de ondas e ver dezenas de números pode confundir. A boa notícia é que poucos deles decidem se o dia vale a pena. Este guia mostra, na ordem em que aparecem na página de cada pico, o que cada informação quer dizer e como usá-la para decidir quando e onde entrar no mar.',
    sections: [
      {
        h: 'O número grande: a altura na arrebentação',
        p: [
          'O número em destaque é o tamanho que a onda deve ter quando quebra no pico, mostrado como uma faixa (por exemplo, 1,2 a 1,7 m). O começo da faixa é a onda comum do dia e o fim é o tamanho das séries, as ondas maiores que chegam em grupos. Esse valor não é a altura do mar aberto: ele já considera para onde a praia está virada e como o período do swell faz a onda crescer no raso. Entender essa conta é o assunto do artigo sobre altura na arrebentação.',
        ],
      },
      {
        h: 'Swell, período e direção',
        p: [
          'Logo abaixo aparecem os trens de onda que chegam ao pico. Cada swell tem altura, período (os segundos entre uma onda e a seguinte) e direção em graus, indicando de onde ele vem. O período é o dado mais importante depois da altura: quanto maior, mais energia e mais organizada tende a ser a onda. A direção diz se o swell entra de frente na praia ou passa de lado.',
        ],
      },
      {
        h: 'A força da onda em quilojoules',
        p: [
          'Altura sozinha engana: uma onda de um metro com período longo empurra muito mais que uma de um metro com período curto. A força da onda junta altura e período em um número só, a energia de uma onda por metro de crista, em quilojoules (kJ). Até 100 kJ é fraca; de 100 a 400, moderada; de 400 a 1.000, forte; de 1.000 a 2.500, muito forte; acima disso, pesada.',
        ],
      },
      {
        h: 'Vento: terral ou maral',
        p: [
          'O vento é mostrado em quilômetros por hora e em graus, junto com uma classificação em relação à praia: terral (sopra da terra para o mar e deixa a face da onda lisa), maral (sopra do mar e bagunça) e lateral. Como cada praia olha para um lado, o mesmo vento pode ser terral em um pico e maral em outro. Acima de 20 km/h o vento conta como forte.',
        ],
      },
      {
        h: 'Maré e tempo',
        p: [
          'A maré mostra a altura da água ao longo do dia com os horários de preamar e baixa-mar, no padrão das tábuas da Marinha. Alguns picos só funcionam em uma fase da maré. O painel de tempo traz temperatura, chuva, nuvens, índice UV, nascer e pôr do sol, e a fase da lua ajuda a prever marés maiores ou menores.',
        ],
      },
      {
        h: 'Hora a hora e até 14 dias',
        p: [
          'Toque em qualquer dia ou hora para ver como a previsão muda. Os primeiros dias são mais confiáveis; depois de uma semana, a previsão é uma tendência: serve para saber se vem swell, não para marcar o horário exato. Quanto mais perto do dia, mais vale conferir de novo.',
          'Toda previsão é uma estimativa. Olhe o mar antes de entrar e respeite os seus limites.',
        ],
      },
    ],
    related: ['swell-periodo-direcao', 'altura-na-arrebentacao', 'vento-terral-e-maral'],
  },
  {
    slug: 'swell-periodo-direcao',
    title: 'Swell, período e direção: o que cada número quer dizer',
    description: 'Como o swell nasce em tempestades distantes, por que o período importa tanto e como a direção decide se a onda entra no seu pico.',
    intro:
      'Swell é a palavra que os surfistas usam para a ondulação: ondas geradas pelo vento em tempestades que podem estar a milhares de quilômetros e que viajam pelo oceano até chegar à costa. É o ingrediente principal de um bom dia de surf, e três números o descrevem: altura, período e direção.',
    sections: [
      {
        h: 'De onde vem o swell',
        p: [
          'Quando o vento sopra forte e por muito tempo sobre uma grande área do oceano, ele transfere energia para a água e forma ondas. Ao sair da área da tempestade, essas ondas se alinham e ganham espaçamento regular: viram swell. No Sul e no Sudeste do Brasil, os principais swells vêm de frentes frias e ciclones no Atlântico Sul, entrando de sul e sudeste. No Nordeste, swells de norte e nordeste chegam no inverno do hemisfério norte.',
          'Já o mar de vento é o oposto: ondas curtas e bagunçadas geradas pelo vento local, perto da praia. Ele cresce e some rápido e costuma estragar a qualidade da onda.',
        ],
      },
      {
        h: 'Altura',
        p: [
          'É a altura do swell no mar aberto, medida da cava à crista (na verdade, a altura significativa, a média do terço maior das ondas). Ela não é o tamanho da onda que quebra na praia: no raso, a onda pode crescer ou perder altura, dependendo do período e do ângulo de chegada.',
        ],
      },
      {
        h: 'Período',
        p: [
          'O período é o tempo, em segundos, entre uma crista e a seguinte passando pelo mesmo ponto. Ele revela a distância percorrida e a energia do swell. Em águas profundas, a velocidade da onda é de cerca de 1,56 metro por segundo para cada segundo de período, e o comprimento de onda é de cerca de 1,56 vezes o período ao quadrado, em metros.',
          'Na prática: um swell de 7 segundos tem comprimento de onda de uns 76 metros e viaja a uns 40 km/h; um de 14 segundos tem uns 305 metros e viaja a uns 79 km/h. O de período longo carrega muito mais energia, chega mais organizado, forma linhas definidas e empina mais ao encontrar o fundo, o que dá ondas maiores, mais fortes e com mais parede.',
        ],
        list: [
          'Até 8 segundos: swell curto, ondas mais fracas e menos organizadas.',
          'De 9 a 12 segundos: swell médio, o que mais aparece e já dá bom surf.',
          'Acima de 13 segundos: swell longo, ondas potentes e séries bem marcadas.',
        ],
      },
      {
        h: 'Direção',
        p: [
          'A direção é dada em graus e diz de onde o swell vem: 0° é norte, 90° é leste, 180° é sul e 270° é oeste. Um swell de 180° vem do sul. O que importa é a relação com a praia: se ela olha para o sul e o swell chega de sul, a onda entra de frente e a energia chega toda. Se o swell chega muito de lado, parte da energia se perde e a onda perde tamanho. Praias abrigadas atrás de pontas, ilhas ou lajes só recebem swells de uma janela de direções.',
          'Por isso cada pico tem uma direção de swell ideal, e o mesmo swell pode estar perfeito em uma praia e quase sem onda na vizinha.',
        ],
      },
      {
        h: 'Mais de um swell ao mesmo tempo',
        p: [
          'É comum chegarem dois ou três swells juntos, de direções e períodos diferentes. O OlhaOnda mostra o Swell 1 e o Swell 2 e considera os dois no cálculo: um swell secundário de período longo, vindo de outra direção, pode levantar uma onda grande onde o principal não chegaria. No mapa de ondulação você escolhe ver os dois, só o Swell 1 ou só o Swell 2.',
        ],
      },
    ],
    related: ['altura-na-arrebentacao', 'forca-da-onda-kj', 'glossario'],
  },
  {
    slug: 'altura-na-arrebentacao',
    title: 'Por que a altura do modelo não é a altura da onda no pico',
    description: 'Como o OlhaOnda leva cada swell do mar aberto até a arrebentação: orientação da praia, refração e o crescimento no raso, com um exemplo numérico.',
    intro:
      'Os modelos de onda do mundo inteiro dão a altura do mar em pontos a alguns quilômetros da praia. Esse número é útil, mas não é o tamanho da onda que o surfista vê quebrando. Entre o mar aberto e a arrebentação, a onda muda de direção, perde parte da energia e cresce. O OlhaOnda faz essa viagem por conta, com física, em cada um dos picos.',
    sections: [
      {
        h: 'O que os modelos entregam',
        p: [
          'Usamos a altura, o período e a direção de cada trem de ondas (swell 1, swell 2 e o mar de vento) dos modelos ECMWF WAM, Météo-France MFWAM e NOAA GFS-Wave, combinados pela Open-Meteo, no ponto de mar mais próximo de cada pico. O que eles medem é a altura significativa: a média do terço maior das ondas.',
        ],
      },
      {
        h: 'Passo 1: para onde a praia olha',
        p: [
          'Cada pico tem posição e orientação conferidas no mapa. A onda que chega com um ângulo em relação à frente da praia espalha sua energia em um trecho maior de costa, e o fluxo de energia que chega a cada metro de praia cai com o cosseno desse ângulo. Em ângulo zero (de frente), chega tudo; a 90° ou mais (vindo de trás), não chega nada. Como um swell nunca vem de uma direção só, consideramos um pequeno espalhamento: mais estreito em período longo e mais largo no mar de vento.',
        ],
      },
      {
        h: 'Passo 2: o crescimento no raso',
        p: [
          'Quando a onda entra em águas rasas, ela desacelera e a energia se concentra: a onda fica mais alta e mais curta até quebrar. Usamos a relação de Komar e Gaughan, de 1972, que calcula a altura de quebra a partir da altura e do período no mar aberto e do ângulo de chegada:',
          'Hb = 0,39 · g^(1/5) · (T · H₀² · cos θ)^(2/5)',
          'Nela, Hb é a altura de quebra, H₀ a altura no mar aberto, T o período, g a gravidade e θ o ângulo em relação à praia. O período entra na conta: um metro de swell com 14 segundos quebra com cerca de 1,8 m, enquanto um metro com 7 segundos quebra com cerca de 1,3 m.',
        ],
      },
      {
        h: 'Passo 3: somar os swells pela energia',
        p: [
          'Cada trem de ondas faz a viagem separadamente e os resultados se somam pela energia, e não pela altura: Hb = √(Hb₁² + Hb₂² + Hb₃²). Assim um swell pequeno e fraco quase não muda o total, enquanto dois swells de tamanho parecido se reforçam.',
        ],
      },
      {
        h: 'Um exemplo',
        p: [
          'Em Maresias, no litoral norte de São Paulo, a praia olha para 190°. Numa previsão, o swell 1 tinha 1,46 m, 8,8 s e vinha de 179° (11° de diferença): aproveita cerca de 91% da energia e quebra com 1,92 m. O swell 2 tinha 0,42 m, 4,4 s e vinha de 121° (69° de diferença): aproveita 38% e quebra com 0,38 m. A soma pela energia é √(1,92² + 0,38²) ≈ 1,95 m.',
          'A faixa mostrada vai de 70% desse valor (a onda comum) até 100% (as séries): de 1,4 a 2,0 m.',
        ],
      },
      {
        h: 'Os limites da conta',
        p: [
          'É uma estimativa física, ajustada por pico para fundos que concentram ou espalham a onda (bancadas, lajes e recifes). Ela não vê o formato exato do fundo, a corrente nem as variações de maré. Por isso a previsão deve ser tratada como uma boa indicação, e conferir o mar antes de entrar continua sendo parte do surf.',
        ],
      },
    ],
    related: ['swell-periodo-direcao', 'forca-da-onda-kj', 'como-ler-a-previsao'],
  },
  {
    slug: 'vento-terral-e-maral',
    title: 'Vento terral e maral: como o vento muda a onda',
    description: 'O que são terral, maral e lateral, por que a orientação da praia decide tudo e como o vento forte e a virada da brisa afetam o surf.',
    intro:
      'O vento é o segundo fator mais importante depois do swell. Ele não muda o tamanho da onda que chega, mas muda completamente a qualidade da superfície: o mesmo mar pode estar liso e perfeito ou todo mexido, só por causa de uma mudança de direção do vento.',
    sections: [
      {
        h: 'Terral, maral e lateral',
        p: [
          'O terral sopra da terra em direção ao mar, ou seja, de frente para quem olha a onda da praia. Ele segura a face da onda, deixa a superfície lisa e faz a crista soltar espuma para trás, o que dá ondas mais ocas e limpas. O maral faz o contrário: sopra do mar para a terra, empurra a crista, achata a onda e a faz quebrar de uma vez, mexendo a superfície. O vento lateral sopra paralelo à praia e fica no meio do caminho.',
        ],
      },
      {
        h: 'A orientação da praia decide',
        p: [
          'Terral e maral não são direções do mapa: são relações com a praia. Um vento de nordeste é terral em uma praia virada para sudoeste e maral em uma virada para nordeste. Por isso o OlhaOnda mostra a classificação do vento já em relação ao pico escolhido, usando a orientação conferida de cada praia.',
          'A conta é feita pelo ângulo entre a direção de onde o vento vem e a direção para a qual a praia olha: perto de 180° de diferença é terral; perto de 0° é maral; por volta de 90° é lateral, com as faixas intermediárias classificadas como terral lateral e maral lateral.',
        ],
      },
      {
        h: 'A força do vento',
        p: [
          'Vento fraco, de até uns 10 ou 15 km/h, deixa a superfície bem lisa até no maral. Acima de 20 km/h o vento conta como forte: no terral muito forte a onda pode ficar tão segurada que atrasa a quebra, e no maral forte a superfície vira uma mexida só. As rajadas também aparecem na previsão e explicam por que o mar pode piorar de repente.',
        ],
      },
      {
        h: 'O ciclo do dia',
        p: [
          'No litoral brasileiro é comum o terral fraco de manhã cedo e a virada para a brisa do mar (maral) no meio ou no fim da manhã, quando a terra esquenta e puxa o ar do mar. Por isso muita gente surfa de madrugada e logo depois do nascer do sol. A previsão hora a hora mostra o momento em que o vento vira, e a passagem de frentes frias costuma trazer vento forte e mudança de direção em poucas horas.',
        ],
      },
      {
        h: 'Como usar na prática',
        list: [
          'Compare o vento com o swell: um swell bom com vento maral forte pode ficar pior que um swell menor com terral leve.',
          'Procure janelas de terral ou vento calmo e olhe a hora em que ele vira.',
          'Em praias abrigadas, o vento lateral muitas vezes pouco incomoda.',
        ],
      },
    ],
    related: ['como-ler-a-previsao', 'mare-e-surf', 'glossario'],
  },
  {
    slug: 'mare-e-surf',
    title: 'Maré e surf: preamar, baixa-mar e como cada pico reage',
    description: 'Como funciona a maré, o que é o nível de redução das tábuas da Marinha e por que alguns picos só funcionam em certas fases.',
    intro:
      'A maré é a subida e a descida do nível do mar causadas principalmente pela atração da Lua e do Sol. Ela muda a profundidade sobre bancos de areia, lajes e recifes e, com isso, a forma como a onda quebra. Entender a maré do seu pico pode ser a diferença entre um dia bom e uma espera à toa.',
    sections: [
      {
        h: 'Preamar e baixa-mar',
        p: [
          'Em boa parte do litoral brasileiro há duas preamares (maré cheia) e duas baixa-mares (maré seca) por dia, com cerca de 6 horas entre uma e outra e uma pequena diferença de horário a cada dia. A altura entre a baixa e a preamar é a amplitude da maré, que varia bastante pela costa: no Sul e no Sudeste costuma ficar em torno de 1 metro ou menos, enquanto no Norte e em partes do Nordeste chega a vários metros.',
        ],
      },
      {
        h: 'Sizígia e quadratura',
        p: [
          'Na lua nova e na lua cheia, Sol, Terra e Lua ficam alinhados e as marés têm a maior amplitude: são as marés de sizígia, com preamares mais altas e baixa-mares mais secas. Nas luas quarto crescente e minguante, as marés têm a menor amplitude: quadratura. A previsão mostra a fase da lua justamente para que você saiba se a maré do dia deve ser mais forte ou mais fraca.',
        ],
      },
      {
        h: 'O nível de redução e as tábuas da Marinha',
        p: [
          'A altura da maré nas tábuas da Marinha do Brasil (DHN) é medida a partir do nível de redução de cada porto de referência, um nível muito baixo que a água raramente fica abaixo. Por isso as alturas das tábuas são sempre positivas e não são o nível do mar absoluto. O OlhaOnda mostra a altura da maré em metros acima do nível de redução do porto de referência de cada pico, com o horário de cada preamar e baixa-mar, e destaca a hora que você está olhando.',
        ],
      },
      {
        h: 'Como a maré muda a onda',
        list: [
          'Pico de fundo de areia: com maré baixa a onda pode quebrar mais perto da praia e mais forte (e fechar); com maré cheia, quebrar mais fraca e longe.',
          'Laje, recife e pontas: em geral só funcionam numa faixa de maré. Com pouca água a onda fica rasa e perigosa; com muita, não quebra.',
          'Praias com muita amplitude: o pico pode funcionar só perto da meia maré, enchendo ou secando.',
          'Correntes: a maré enchendo ou vazando cria correnteza em canais e barras, que muda onde a galera fica no mar.',
        ],
      },
      {
        h: 'Como usar',
        p: [
          'Guarde o que aprendeu em cada pico: a faixa de maré em que ele funciona melhor. Depois, olhe no OlhaOnda a janela em que a maré e o vento batem com o swell. Quem salva os picos favoritos na área de convidados pode pedir aviso justamente quando essa combinação acontece.',
        ],
      },
    ],
    related: ['como-ler-a-previsao', 'vento-terral-e-maral', 'glossario'],
  },
  {
    slug: 'forca-da-onda-kj',
    title: 'Força da onda em quilojoules: o que o número mostra',
    description: 'Por que altura e período juntos importam mais que a altura sozinha e como a energia de uma onda por metro de crista vira uma escala de fraca a pesada.',
    intro:
      'Uma onda de um metro com período de 7 segundos e outra de um metro com 14 segundos têm a mesma altura, mas não a mesma força. A segunda empurra, empina e quebra com muito mais energia. A força da onda do OlhaOnda resume altura e período em um único número.',
    sections: [
      {
        h: 'O que é',
        p: [
          'É a energia de uma onda típica por metro de crista, em quilojoules (kJ). Para um trem de ondas, ela vem de E = ρ · g · H² · L / 8, onde ρ é a densidade da água do mar, g a gravidade, H a altura e L o comprimento de onda em águas profundas, que depende do período. Em uma forma simplificada, E ≈ 1,96 · H² · Te², com a altura em metros e o período de energia Te em segundos.',
        ],
      },
      {
        h: 'Altura ao quadrado, período ao quadrado',
        p: [
          'Os dois números entram elevados ao quadrado: dobrar a altura quadruplica a energia, e dobrar o período também. Por isso o período pesa tanto. Com H = 1 m, um período de energia de 8,8 s (cerca de 8 s de período médio) dá uns 150 kJ; com período médio de 14 s (período de energia de 15,4 s), a energia vai a cerca de 465 kJ, mais de três vezes mais com a mesma altura.',
        ],
      },
      {
        h: 'Várias ondas juntas',
        p: [
          'O OlhaOnda soma a energia de cada trem de ondas, cada um com o seu período: até três swells e o mar de vento. Isso evita um erro comum de misturar a altura total com o período de um deles. Quando há dois modelos disponíveis, a energia é calculada com cada um e tiramos a média; juntar modelos reduz o erro de cada um.',
        ],
      },
      {
        h: 'A escala',
        list: [
          'Fraca: até 100 kJ.',
          'Moderada: de 100 a 400 kJ.',
          'Forte: de 400 a 1.000 kJ.',
          'Muito forte: de 1.000 a 2.500 kJ.',
          'Pesada: acima de 2.500 kJ.',
        ],
      },
      {
        h: 'Como usar',
        p: [
          'Use a força para comparar dias e picos com o seu nível e a sua prancha. Um dia de 1,2 m com 150 kJ pede outro material e outro cuidado que um dia de 1,2 m com 450 kJ. A faixa de altura diz o tamanho da onda; a força diz o quanto ela empurra. Lembre que é uma estimativa e que a quebra real depende do fundo de cada pico.',
        ],
      },
    ],
    related: ['swell-periodo-direcao', 'altura-na-arrebentacao', 'glossario'],
  },
  {
    slug: 'glossario',
    title: 'Glossário de previsão de ondas e surf',
    description: 'Os termos mais usados em previsões de ondas e no surf, explicados de forma simples.',
    intro: 'Termos que aparecem nas previsões e nas conversas no pico, em ordem alfabética.',
    sections: [
      {
        h: 'De A a M',
        list: [
          'Arrebentação: a região onde a onda quebra e o tamanho da onda que o surfista enfrenta.',
          'Baixa-mar: maré seca, o nível mais baixo do ciclo.',
          'Barra: banco de areia na foz de um rio ou canal onde a onda costuma quebrar.',
          'Beach break: pico de fundo de areia, onde o banco muda com as marés e as ressacas.',
          'Brisa do mar: vento que sopra do mar para a terra com o aquecimento do dia; vira maral.',
          'Cava: a parte baixa da onda, de onde se mede a altura até a crista.',
          'Crista: a parte mais alta da onda, onde ela quebra.',
          'Direção do swell: de onde a ondulação vem, em graus (180° é sul).',
          'Frente fria: massa de ar frio que traz vento forte e costuma gerar swell de sul e sudeste.',
          'Janela de swell: faixa de direções que chega a uma praia sem ser bloqueada por pontas ou ilhas.',
          'Kilojoule (kJ): unidade da força da onda no OlhaOnda.',
          'Lateral: vento paralelo à praia, entre o terral e o maral.',
          'Laje: fundo de pedra chato onde a onda quebra; o pico depende bastante da maré.',
          'Maral: vento que sopra do mar para a terra e mexe a superfície da onda.',
          'Mar de vento: ondas curtas e bagunçadas geradas pelo vento local.',
          'Maré de sizígia: maré de maior amplitude, em lua nova e lua cheia.',
        ],
      },
      {
        h: 'De N a Z',
        list: [
          'Nível de redução: referência das tábuas de maré; abaixo dele a água quase nunca fica.',
          'Período: segundos entre uma onda e a seguinte; período longo, onda mais forte.',
          'Point break: onda que quebra ao longo de uma ponta ou costão, geralmente mais regular.',
          'Preamar: maré cheia, o nível mais alto do ciclo.',
          'Quadratura: maré de menor amplitude, nos quartos de lua.',
          'Recife (reef): fundo de coral ou pedra onde a onda quebra de forma regular.',
          'Refração: mudança de direção da onda ao entrar em águas rasas.',
          'Série: grupo de ondas maiores que chega em intervalos.',
          'Swell: ondulação formada por tempestades distantes, com ondas regulares.',
          'Tábua de maré: tabela de horários e alturas da maré de um porto de referência.',
          'Terral: vento que sopra da terra para o mar e deixa a onda lisa.',
          'Tendência: previsão de vários dias à frente, boa para ver se vem swell, mas sem horário exato.',
          'Trem de ondas: conjunto de ondas de mesma origem, com altura, período e direção parecidos.',
        ],
      },
    ],
    related: ['como-ler-a-previsao', 'swell-periodo-direcao'],
  },
]

export const GUIA_SLUGS = GUIA.map((a) => a.slug)
