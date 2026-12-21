/**
 * Guia do OlhaOnda: artigos de conteúdo próprio sobre como ler a previsão de ondas.
 * Texto original, sem dependência de dados ao vivo (por isso pode ser indexado e lido por buscadores e pelo AdSense).
 */
import { GUIA_BODYBOARD } from './guiaBodyboard'

export type GuiaSection = { h: string; p?: string[]; list?: string[] }
export type GuiaArticle = {
  slug: string
  /** data de publicação (AAAA-MM-DD), mostrada no artigo e usada no sitemap */
  published: string
  /** data da última revisão do texto (AAAA-MM-DD), quando houver */
  updated?: string
  /** assunto do artigo; sem valor é previsão e surf. Os de bodyboard aparecem num grupo próprio na página do guia. */
  topic?: 'bodyboard'
  title: string
  /** frase curta para a lista do guia e para a meta description */
  description: string
  intro: string
  sections: GuiaSection[]
  /** slugs de artigos relacionados */
  related: string[]
  /** ids de picos citados no texto; aparecem como links no fim do artigo */
  picos?: string[]
}

export const GUIA: GuiaArticle[] = [
  {
    slug: 'como-ler-a-previsao',
    published: '2026-12-03',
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
    related: ['swell-periodo-direcao', 'altura-na-arrebentacao', 'vento-terral-e-maral', 'vento-no-verao'],
  },
  {
    slug: 'swell-periodo-direcao',
    published: '2026-12-03',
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
    published: '2026-12-03',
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
    published: '2026-12-03',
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
    related: ['como-ler-a-previsao', 'mare-e-surf', 'vento-no-verao', 'glossario'],
  },
  {
    slug: 'vento-no-verao',
    published: '2026-12-15',
    title: 'Vento no verão: a melhor hora para surfar no Sul, no Sudeste e no Nordeste',
    description: 'Por que o mar fica mexido à tarde no verão, como o vento nordeste e o alísio mudam o dia em cada região e como achar a janela boa na previsão hora a hora.',
    intro:
      'No verão, quem chega na hora errada pega o mar mexido. O swell pode até ser o mesmo da manhã, mas a superfície que estava lisa às 7h vira uma mexida só no meio da tarde. Isso não é azar: é o vento, que no verão segue um ritmo bem marcado em boa parte da costa brasileira. Este guia mostra como esse ritmo costuma funcionar no Sul, no Sudeste e no Nordeste e como usar a previsão para escolher a melhor hora de entrar.',
    sections: [
      {
        h: 'Por que o vento piora à tarde no verão',
        p: [
          'Com sol forte, a areia e a terra esquentam muito mais rápido que o mar. O ar quente sobre a terra sobe, e o ar mais frio do mar entra para ocupar o lugar: é a brisa marítima, que sopra do mar para a praia e, na maioria dos picos, é maral. Ela começa fraca no fim da manhã, ganha força depois do almoço e costuma ficar mais forte no meio da tarde. À noite e de madrugada, a terra esfria mais que a água e o processo pode se inverter, com a brisa terrestre, um terral leve que alisa o mar até o começo da manhã.',
          'No verão esse ciclo é mais forte porque a diferença de temperatura entre a terra e o mar é maior. Some isso ao vento de fundo de cada região e o resultado é um padrão que se repete em muitos dias da temporada: manhã boa, tarde mexida.',
        ],
      },
      {
        h: 'Sul e Sudeste: o nordeste que entra à tarde',
        p: [
          'No verão, as frentes frias ficam mais fracas e espaçadas, e no litoral do Sul e do Sudeste o vento de nordeste e leste domina boa parte dos dias. Ele soma com a brisa marítima e por isso costuma ganhar força ao longo do dia. Na maioria das praias de mar aberto dessa faixa, que olham para o sul, o sudeste ou o leste, esse vento chega de lado ou de frente e deixa o mar mexido à tarde.',
          'Os picos do OlhaOnda mostram bem isso. Em Maresias, em São Sebastião, o terral é o vento de norte, e o nordeste das tardes de verão bagunça o mar. Na Joaquina, em Florianópolis, o terral é o noroeste, e o nordeste frequente no verão também piora a onda. Em Itamambuca, em Ubatuba, o terral vem de norte e noroeste. Em todos esses casos, a janela mais provável é a manhã cedo, antes de a brisa firmar.',
          'Duas exceções ajudam. Quando uma frente fria se aproxima, o vento costuma rondar para noroeste e oeste por algumas horas antes de virar para sul: em muitas praias do Sul e do Sudeste isso é terral, e pode render uma tarde lisa fora do padrão. E praias protegidas por costões ou viradas para outro lado podem aguentar o nordeste melhor que as vizinhas. Por isso vale olhar a classificação do vento pico a pico, e não só a direção.',
        ],
      },
      {
        h: 'Região dos Lagos: vento nordeste e água fria',
        p: [
          'Em Cabo Frio, Arraial do Cabo e Búzios, o nordeste do verão tem um efeito a mais: ele afasta a água da superfície da costa e puxa para cima a água do fundo, fria. É a ressurgência, que pode derrubar a temperatura do mar em poucas horas mesmo em dezembro e janeiro. Se a previsão mostra vários dias de nordeste firme, leve uma roupa de borracha mais grossa do que você usaria no resto do Sudeste. O artigo sobre roupa de borracha detalha cada faixa de temperatura.',
        ],
      },
      {
        h: 'Nordeste: o alísio que sopra quase o dia todo',
        p: [
          'Da Bahia ao Rio Grande do Norte, o vento que manda é o alísio, de leste e sudeste, que sopra do mar para a terra na maior parte da costa. Ele é mais constante que o nordeste do Sul e do Sudeste e pode durar o dia inteiro, com a brisa marítima reforçando à tarde. Na Tiririca, em Itacaré, e em Maracaípe, em Ipojuca, o terral é o vento de oeste a noroeste, que é justamente o contrário do alísio. Quando ele aparece, costuma ser de madrugada e nas primeiras horas da manhã, quando a terra está mais fria.',
          'No litoral norte, do Rio Grande do Norte ao Ceará, a praia olha para o norte e o nordeste, e o vento de leste costuma chegar mais de lado. O segundo semestre é a época de vento mais forte por lá, a do kitesurf. No verão o vento costuma estar mais fraco que no segundo semestre, e é também a época dos swells de norte. Mesmo assim, o começo da manhã tende a ser o horário mais limpo.',
        ],
      },
      {
        h: 'Como achar a janela boa no OlhaOnda',
        p: [
          'A página de cada pico tem a previsão hora a hora. Na linha do vento, as horas em verde são de terral ou de vento fraco, e as em vinho são de maral ou lateral. No verão, o desenho mais comum é um bloco verde de madrugada e de manhã cedo, que vai ficando vinho a partir do fim da manhã. A hora em que a cor muda é o seu limite: tente estar na água antes dela.',
        ],
        list: [
          'Abra o pico e olhe o dia todo, não só o número grande. A altura pode ser a mesma de manhã e à tarde, e o vento decide qual das duas vale.',
          'Confira a velocidade, além da cor. Maral de 8 km/h ainda deixa uma onda surfável; acima de 20 km/h o vento conta como forte e a superfície costuma ficar bem mexida.',
          'Veja se tem frente fria chegando. No Sul e no Sudeste, um dia com vento de noroeste ou oeste à tarde é uma chance rara de surfar liso depois do almoço.',
          'Compare picos vizinhos. Uma praia virada para outro lado pode estar com terral enquanto a sua está com maral.',
          'Salve os seus picos nos favoritos para abrir a previsão deles mais rápido toda manhã.',
        ],
      },
      {
        h: 'Cuidados no verão',
        p: [
          'O horário bom para o surf coincide com a manhã cedo, que também é o horário de sol mais fraco. Depois das 10h o índice UV no verão costuma estar muito alto em todo o país, e o painel de tempo de cada pico mostra esse valor. Use protetor resistente à água, lycra e chapéu na areia.',
          'Com mar cheio de banhistas, respeite as áreas de banho e as bandeiras dos guarda-vidas, e lembre que vento forte do mar junto com ondulação também aumenta as correntes de retorno. Esses padrões de vento são tendências, não regra: em qualquer dia, a previsão hora a hora e uma olhada no mar antes de entrar valem mais que o costume.',
        ],
      },
    ],
    related: ['vento-terral-e-maral', 'como-ler-a-previsao', 'temporadas-do-surf-no-brasil', 'roupa-de-borracha-e-temperatura-da-agua'],
  },
  {
    slug: 'mare-e-surf',
    published: '2026-12-03',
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
    published: '2026-12-03',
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
    slug: 'frente-fria-e-ciclone',
    published: '2026-12-06',
    title: 'Frente fria e ciclone: como nasce o swell do Sul e do Sudeste',
    description: 'Pista, duração e força do vento, o lado do ciclone que manda onda para o Brasil, quanto tempo o swell leva para chegar e como o vento muda antes e depois da frente.',
    intro:
      'Quase todo swell grande do Sul e do Sudeste do Brasil tem a mesma origem: um sistema de baixa pressão no Atlântico Sul, normalmente um ciclone extratropical ligado a uma frente fria. Entender como esse sistema gera ondas ajuda a ler a previsão com dias de antecedência e a saber o que esperar do vento quando a ondulação chegar.',
    sections: [
      {
        h: 'Os três ingredientes: força, duração e pista',
        p: [
          'O tamanho do swell depende de três coisas: a velocidade do vento, por quanto tempo ele sopra e a extensão de mar sobre a qual sopra na mesma direção, que se chama pista (em inglês, fetch). Um vento de 60 km/h que sopra por poucas horas numa área pequena gera mar agitado, mas pouco swell. O mesmo vento soprando por um ou dois dias sobre centenas de quilômetros de oceano gera ondas grandes e de período longo, que viajam milhares de quilômetros.',
          'Por isso um ciclone que fica parado ou anda devagar no oceano costuma render mais onda do que um mais forte que passa rápido: a pista dura mais tempo apontada para a costa.',
        ],
      },
      {
        h: 'O lado do ciclone que importa',
        p: [
          'No hemisfério Sul, os ventos giram em volta de uma baixa pressão no sentido horário. No lado oeste do ciclone, o vento sopra de sul para norte, ou seja, empurra o mar em direção à costa brasileira. É essa pista, geralmente entre o Uruguai, o Rio Grande do Sul e o alto-mar, que gera os swells de sul e sudeste. Quando o ciclone se forma muito longe da costa ou se afasta rápido para leste, a pista aponta para o meio do oceano e pouco swell chega aqui.',
          'Quanto mais a pista se alonga na direção norte e quanto mais tempo ela fica ativa, mais o swell cresce e mais longo fica o período.',
        ],
      },
      {
        h: 'Quanto tempo a onda leva para chegar',
        p: [
          'A energia de um swell viaja na velocidade do grupo de ondas, que em mar aberto é a metade da velocidade de cada onda: cerca de 0,78 metro por segundo para cada segundo de período. Um swell de 10 segundos anda uns 28 km/h; um de 16 segundos, uns 45 km/h. Numa tempestade a 2.000 km da costa, o swell de 16 segundos chega em umas 44 horas, enquanto o de 10 segundos leva umas 71 horas.',
          'Isso explica um padrão que aparece sempre na previsão: o swell começa com período alto e altura baixa (as primeiras ondas, as mais longas, chegam antes), depois a altura sobe e o período vai caindo aos poucos. Ver o período pular de 8 para 14 ou 15 segundos de uma hora para outra é o sinal de que o swell novo está chegando.',
        ],
      },
      {
        h: 'O vento antes, durante e depois da frente',
        p: [
          'Antes da frente fria, o vento no litoral do Sul e do Sudeste costuma soprar de nordeste, virando para norte e noroeste nas horas que antecedem a passagem: é o vento pré-frontal. Com a frente, chegam chuva e uma virada brusca para sudoeste e sul, muitas vezes forte. Depois, com a alta pressão que vem atrás, o vento vai rondando para sudeste e leste e enfraquece.',
          'Para o surf, isso significa que o melhor momento muitas vezes não é o pico do swell, e sim o dia seguinte, quando o vento sul já perdeu força e o mar ainda tem tamanho. Em praias viradas para leste e sudeste, como as de Florianópolis e Garopaba, o vento oeste e noroeste antes da frente é terral; em praias viradas para o sul, como Maresias (190°), o vento sul da passagem da frente entra de frente, como maral.',
        ],
      },
      {
        h: 'Ressaca: quando o mar passa do ponto',
        p: [
          'Ressaca é o nome popular para o mar muito grande e desorganizado que invade a faixa de areia. Ela costuma juntar três fatores: um swell grande, a maré de sizígia (lua nova ou cheia) e a maré meteorológica, a subida extra do nível do mar causada pelo vento soprando em direção à costa e pela pressão baixa. Nesses dias a Marinha emite avisos de ressaca e de mar grosso, e as defesas civis costumam pedir que ninguém entre no mar.',
          'Mesmo para quem tem experiência, ressaca quer dizer correnteza muito forte, séries que fecham a baía inteira e pouca chance de ser resgatado. Os dias bons vêm depois, quando o swell baixa e o vento acalma.',
        ],
      },
      {
        h: 'Como usar na previsão',
        list: [
          'Na previsão de até 14 dias, procure o aumento do período de um swell de sul ou sudeste: é a ondulação do ciclone a caminho.',
          'Olhe o vento hora a hora: a janela entre o fim do vento sul forte e a chegada da brisa costuma ser a melhor.',
          'Swell muito grande com vento forte maral é dia de ficar fora ou procurar um pico abrigado.',
          'A partir de uma semana, trate a previsão como tendência: a posição exata do ciclone ainda pode mudar.',
        ],
      },
    ],
    related: ['swell-periodo-direcao', 'vento-terral-e-maral', 'temporadas-do-surf-no-brasil'],
  },
  {
    slug: 'temporadas-do-surf-no-brasil',
    published: '2026-12-06',
    title: 'Temporadas do surf no Brasil: quando cada região tem onda',
    description: 'Sul, Sudeste, Nordeste e Norte: de onde vem o swell em cada época do ano, como o vento costuma se comportar e o que esperar da água em cada trecho da costa.',
    intro:
      'O Brasil tem mais de 7 mil quilômetros de costa, virada para direções muito diferentes. Por isso não existe uma temporada de surf única: o mesmo mês pode ser o melhor do ano em Santa Catarina e o mais fraco no Ceará. O que decide é a combinação entre a direção da praia, os sistemas que geram swell em cada estação e o vento típico de cada trecho.',
    sections: [
      {
        h: 'Sul: Santa Catarina, Paraná e Rio Grande do Sul',
        p: [
          'As praias de mar aberto de Santa Catarina são, em geral, viradas para leste e sudeste: Joaquina e Praia Mole, em Florianópolis, olham para uns 120° a 125°; Silveira, em Garopaba, para uns 100°. Elas recebem diretamente os swells de sul, sudeste e leste gerados por frentes frias e ciclones, que são mais frequentes e fortes entre o outono e o fim do inverno, de março a setembro. É a época de maior consistência e também de água mais fria.',
          'No verão, as frentes ficam mais fracas e espaçadas e o vento nordeste domina boa parte dos dias. Ainda entra swell de leste e sudeste, mas com menos frequência. Como o nordeste chega de lado na maioria dessas praias, as manhãs, antes de a brisa se firmar, costumam ser o melhor horário.',
        ],
      },
      {
        h: 'Sudeste: São Paulo, Rio de Janeiro e Espírito Santo',
        p: [
          'No litoral paulista e fluminense, muitas praias olham para o sul: Maresias para uns 190°, Itaúna, em Saquarema, para uns 191°, o Arpoador para uns 180°. Elas pegam de frente os swells de sul e sudoeste que sobem com as frentes frias, de novo mais fortes do outono ao começo da primavera. Praias viradas para sudeste e leste, como Itamambuca, em Ubatuba (145°), aproveitam melhor as ondulações de sudeste e leste.',
          'Na Região dos Lagos, no Rio, o vento nordeste da primavera e do verão provoca a ressurgência: a água do fundo, fria e rica em nutrientes, sobe até a superfície em Cabo Frio e Arraial do Cabo e a temperatura do mar pode cair bastante em poucas horas, mesmo no verão. No Espírito Santo, a costa é virada para leste e o vento nordeste também é frequente, o que valoriza as primeiras horas do dia e as ondulações de leste e sudeste.',
        ],
      },
      {
        h: 'Nordeste: da Bahia ao Ceará',
        p: [
          'A costa leste do Nordeste, da Bahia ao Rio Grande do Norte, recebe ondulações de leste e sudeste geradas pelos ventos alísios e, no inverno, swells de sul e sudeste das frentes que sobem pelo Atlântico. Em Itacaré, por exemplo, a Tiririca olha para uns 78°. Em Pernambuco e Alagoas há muitos fundos de recife de arenito e de coral, em que a maré define a hora certa: Maracaípe, em Ipojuca, é um bom exemplo de pico em que a maré muda tudo.',
          'Já o litoral norte, do Rio Grande do Norte ao Ceará e ao Maranhão, é virado para norte e nordeste: Taíba e Icaraí de Amontada, no Ceará, olham para uns 20° a 25°. Esse trecho e Fernando de Noronha recebem os swells de norte gerados por tempestades do Atlântico Norte durante o inverno de lá, principalmente de dezembro a março. No Ceará, os ventos de leste e sudeste ficam muito fortes no segundo semestre, a época do kitesurf, e o surf rende mais de madrugada e no começo da manhã.',
          'Em Pernambuco, há um trecho do litoral da Região Metropolitana do Recife em que o surf é proibido por norma estadual por causa do risco de incidentes com tubarões. Respeite as placas e as regras locais.',
        ],
      },
      {
        h: 'Norte: Amapá e foz do Amazonas',
        p: [
          'No litoral do Amapá, a influência do rio Amazonas e as marés de vários metros de amplitude pesam mais do que o swell. A água é barrenta, os bancos de lama e areia mudam o tempo todo e a corrente de maré é forte. Ali, a tábua de maré é a primeira coisa a olhar, e vale conhecer bem o lugar ou ir com quem conhece.',
        ],
      },
      {
        h: 'Temperatura da água ao longo da costa',
        p: [
          'Como ordem de grandeza, a água no Nordeste fica entre 26 °C e 29 °C o ano todo. No litoral de São Paulo e do Rio, varia de perto de 20 °C no inverno a 25 °C ou mais no verão, com quedas fortes nos dias de ressurgência. Em Santa Catarina, cai para perto de 16 °C a 18 °C no inverno, e no Rio Grande do Sul pode ficar abaixo de 15 °C. O artigo sobre roupa de borracha mostra o que vestir em cada faixa.',
        ],
      },
      {
        h: 'Como usar',
        list: [
          'Antes de viajar, compare a direção do swell previsto com a direção para a qual a praia olha, que aparece na página de cada pico.',
          'Swell de sul é ótimo para praias viradas para o sul e quase não chega em praias viradas para nordeste, e o contrário vale para o swell de norte.',
          'Uma temporada boa aumenta a chance, mas não garante: confira a previsão de 14 dias perto da data.',
        ],
      },
    ],
    related: ['frente-fria-e-ciclone', 'roupa-de-borracha-e-temperatura-da-agua', 'vento-terral-e-maral', 'vento-no-verao'],
  },
  {
    slug: 'tipos-de-fundo',
    published: '2026-12-06',
    title: 'Beach break, point break e fundo de pedra: como o fundo molda a onda',
    description: 'Por que o fundo decide o formato da onda, como bancos de areia, pontas, lajes e recifes reagem ao swell e à maré e o que muda na segurança em cada tipo de pico.',
    intro:
      'Dois picos podem receber exatamente o mesmo swell e ter ondas completamente diferentes. A diferença está no fundo: a forma e o material do que existe debaixo da água decidem onde a onda quebra, se ela abre para um lado ou fecha de uma vez e quanto ela cresce. Na página de cada pico, o OlhaOnda informa o tipo de fundo: beach break, point break ou fundo de pedra.',
    sections: [
      {
        h: 'Por que o fundo muda a onda',
        p: [
          'A onda começa a sentir o fundo quando a profundidade fica menor que mais ou menos a metade do seu comprimento. A partir daí ela desacelera, fica mais alta e mais curta e muda de direção, se curvando para acompanhar as linhas de profundidade: é a refração. Onde o fundo forma uma elevação, como um banco ou uma laje, a onda converge e cresce; onde há um canal mais fundo, ela se espalha e perde tamanho.',
          'A onda quebra quando fica alta demais para a profundidade, em geral quando a altura chega perto de 0,8 vez a profundidade. Se a profundidade diminui aos poucos, a onda quebra devagar e cheia; se o fundo sobe de repente, ela quebra com força e forma tubo.',
        ],
      },
      {
        h: 'Beach break: fundo de areia',
        p: [
          'É o tipo mais comum no Brasil. A onda quebra sobre bancos de areia que mudam com as marés, as ressacas e as estações. Um mesmo beach break pode passar semanas com bons bancos, que formam picos com esquerda e direita, e depois de uma ressaca ficar com a areia espalhada, fazendo as ondas fecharem em linha.',
          'Vantagens: o fundo é mais tolerante numa queda e há picos espalhados pela praia, o que divide o crowd. Atenção: os canais entre os bancos formam correntes de retorno, e na maré baixa a onda pode quebrar perto da areia com bastante força.',
        ],
      },
      {
        h: 'Point break: a onda que corre ao longo da ponta',
        p: [
          'No point break, o swell contorna uma ponta, um costão ou uma península e vai quebrando ao longo dela, sempre para o mesmo lado. Quando a direção do swell é a certa, as ondas são longas, regulares e previsíveis, e dá para surfar a mesma onda por muitos metros. O Arpoador, no Rio, e a Silveira, em Garopaba, estão classificados assim no OlhaOnda.',
          'A contrapartida é que o point break depende muito da direção do swell: se ela vem de fora da janela da ponta, a onda não entra ou fica pequena. O pico também concentra o crowd num ponto só, e a prioridade fica bem definida para quem está mais perto da ponta.',
        ],
      },
      {
        h: 'Fundo de pedra: lajes e recifes',
        p: [
          'Lajes e recifes de pedra, arenito ou coral não mudam de forma como a areia, por isso a onda costuma ser mais constante de um mês para o outro. Em compensação, eles exigem a maré certa: com pouca água a onda fica rasa, suga e pode jogar o surfista contra o fundo; com muita água, ela pode nem quebrar. No Nordeste há muitos recifes de arenito e coral, como Maracaípe, em Pernambuco, e Stella Maris, em Salvador.',
          'É o tipo de pico em que a experiência mais conta: saber por onde entrar e sair, onde ficam as pedras secas na maré baixa e como cair (de lado e raso, protegendo a cabeça). Botinha de neoprene e capacete são comuns em lajes rasas.',
        ],
      },
      {
        h: 'Fozes, barras e praias abrigadas',
        p: [
          'Na boca de rios e canais, a areia trazida pela água forma barras que podem dar ondas muito boas, mas que mudam com as chuvas e as correntes de maré. Já as praias abrigadas, atrás de ilhas, pontas ou dentro de baías, só recebem onda quando o swell é grande ou vem de uma direção bem específica. O OlhaOnda marca essas praias como abrigadas na página de cada pico.',
        ],
      },
      {
        h: 'Como a previsão leva o fundo em conta',
        p: [
          'O cálculo da altura na arrebentação usa a orientação conferida de cada praia e um ajuste por pico para fundos que concentram ou espalham a onda. Mas nenhum modelo enxerga o formato atual de um banco de areia. Se o seu beach break está fechando mesmo com previsão boa, provavelmente é o banco: vale testar o pico vizinho ou outra fase da maré.',
        ],
      },
    ],
    related: ['altura-na-arrebentacao', 'mare-e-surf', 'correntes-de-retorno'],
  },
  {
    slug: 'correntes-de-retorno',
    published: '2026-12-06',
    title: 'Correntes de retorno: como reconhecer e sair de uma',
    description: 'O que é a corrente de retorno, os sinais que ela deixa na superfície, o que fazer se ela te puxar e como os surfistas usam o canal a seu favor.',
    intro:
      'A corrente de retorno, chamada também de repuxo ou vala, é a principal causa de afogamentos no mar. Ela não puxa a pessoa para o fundo: puxa para longe da areia. Saber reconhecer uma corrente e o que fazer dentro dela é útil para qualquer pessoa que entra no mar, e para o surfista é também uma ferramenta para chegar ao outside.',
    sections: [
      {
        h: 'Como a corrente se forma',
        p: [
          'Cada onda que quebra empurra água em direção à praia. Essa água precisa voltar para o mar e procura o caminho mais fácil: os canais mais fundos entre os bancos de areia, as laterais junto a pedras e costões, píeres e desembocaduras. Ali se forma um fluxo estreito e rápido que corre para fora, atravessa a arrebentação e perde força depois dela.',
          'Quanto maior o swell, mais água chega à praia e mais forte fica o retorno. Em dias de mar grande, a corrente pode passar de 2 metros por segundo, mais rápido do que um nadador de elite consegue nadar. A maré também influencia: em muitos beach breaks, as correntes ficam mais definidas na maré secando e na baixa, quando os canais entre os bancos ficam mais marcados.',
        ],
      },
      {
        h: 'Os sinais na superfície',
        list: [
          'Uma faixa de água mais escura (mais funda) entre trechos onde a onda quebra.',
          'Um trecho em que as ondas não quebram ou quebram menos, parecendo calmo: é justamente o lugar mais perigoso para o banhista.',
          'Espuma, algas ou água barrenta se afastando da praia em linha.',
          'Superfície mais mexida e encrespada naquele trecho do que ao redor.',
        ],
      },
      {
        h: 'Se a corrente te puxar',
        list: [
          'Não tente nadar de volta direto contra a corrente: o cansaço é o que transforma o susto em afogamento.',
          'Mantenha a calma e flutue. A corrente perde força depois da arrebentação.',
          'Nade paralelo à praia, para fora da faixa da corrente, e só depois volte pela área onde as ondas estão quebrando, que empurram para a areia.',
          'Se não conseguir sair, levante um braço e acene para pedir ajuda.',
          'Se estiver com a prancha, não a solte: ela é o seu flutuador. Deite e reme na diagonal, para o lado.',
        ],
      },
      {
        h: 'Como o surfista usa o canal',
        p: [
          'O mesmo canal que é perigoso para o banhista é a passagem do surfista: ali as ondas quebram menos e a corrente ajuda a remar até o outside. Por isso, antes de entrar, vale observar por onde a água volta e por onde os surfistas locais remam. A saída costuma ser pela zona de quebra, onde as espumas empurram de volta para a areia.',
          'Ao sair do mar, preste atenção para não ser puxado de volta para o canal e, se a corrente estiver forte, reme na diagonal em vez de lutar contra ela.',
        ],
      },
      {
        h: 'Para ajudar alguém',
        p: [
          'Se vir alguém em apuros, chame o guarda-vidas ou ligue 193, para o Corpo de Bombeiros. Entrar sem flutuador para socorrer é uma das causas de afogamento duplo. Surfistas, que já estão com uma prancha, costumam ser os primeiros a chegar: aproxime-se, ofereça a prancha para a pessoa se apoiar e volte pela zona de espuma, sem pressa.',
          'Na praia, prefira os trechos com guarda-vidas e respeite as bandeiras de sinalização.',
        ],
      },
    ],
    related: ['tipos-de-fundo', 'como-observar-o-mar', 'etiqueta-no-pico'],
  },
  {
    slug: 'como-observar-o-mar',
    published: '2026-12-06',
    title: 'Como observar o mar antes de entrar',
    description: 'Um roteiro de 10 a 15 minutos na areia para conferir a previsão: contar as séries, achar o pico e o canal, ler o vento na água e marcar uma referência em terra.',
    intro:
      'A previsão diz se vale a pena ir até a praia. A decisão de entrar e onde ficar no mar se toma olhando o mar. Dez a quinze minutos de observação na areia evitam boa parte dos sustos e das sessões frustradas, e ainda mostram se a previsão acertou para aquele dia.',
    sections: [
      {
        h: 'Conte as séries',
        p: [
          'As ondas chegam em grupos. Fique alguns minutos olhando e conte quantas ondas vêm em cada série e quanto tempo passa entre uma série e a seguinte. Em swell de período longo, as séries costumam ter poucas ondas bem maiores que as do intervalo, separadas por calmarias longas. É comum alguém entrar numa calmaria, achar que o mar está pequeno e ser surpreendido pela série.',
          'A faixa de altura do OlhaOnda faz essa diferença: o começo da faixa é a onda comum e o fim é o tamanho das séries. Na areia, confira se o maior número bate com o que você vê.',
        ],
      },
      {
        h: 'Ache o pico e o canal',
        p: [
          'Procure onde as ondas começam a quebrar e para que lado elas abrem: esse é o pico. Depois procure o canal, a faixa onde a onda quebra menos e a água volta para o mar. É por ele que se rema para fora sem tomar todas as séries na cabeça. Observe também por onde os surfistas que conhecem o lugar entram e saem.',
        ],
      },
      {
        h: 'Leia o vento na superfície',
        p: [
          'A água mostra o vento melhor que a previsão. Superfície lisa e espelhada indica vento fraco ou terral; pequenas ondinhas e riscos na face das ondas indicam maral começando; espuma branca saindo das cristas para trás é terral forte. Repare também se a crista está sendo empurrada para frente, o que faz a onda fechar mais rápido.',
        ],
      },
      {
        h: 'Marque uma referência em terra',
        p: [
          'Escolha um ponto fixo na praia, como um quiosque, um poste ou uma casa, alinhado com o pico. Lá dentro, de tempos em tempos, confira se você continua na frente dele. A deriva lateral é lenta e passa despercebida: em poucos minutos a corrente pode levar o surfista para longe do pico ou para perto de pedras.',
        ],
      },
      {
        h: 'Confira perigos e a maré',
        list: [
          'Pedras, lajes ou estruturas que aparecem quando a onda recua.',
          'Correntes de retorno muito fortes e onde elas desembocam.',
          'Áreas de banhistas e sinalização dos guarda-vidas.',
          'Se a maré está enchendo ou secando: o pico pode melhorar ou piorar na próxima hora.',
          'Tamanho das séries em relação ao seu nível e ao seu equipamento.',
        ],
      },
      {
        h: 'Use a sessão para calibrar a previsão',
        p: [
          'Depois de surfar, compare o que viu com o que a previsão mostrava: altura, período, vento e maré. Anotar isso por algumas semanas mostra como o seu pico reage a cada combinação. Com o tempo, você passa a saber que, por exemplo, uma certa faixa de período e de maré é o que faz o seu pico funcionar, e a previsão vira uma ferramenta muito mais precisa.',
        ],
      },
    ],
    related: ['correntes-de-retorno', 'como-ler-a-previsao', 'previsao-para-o-seu-nivel'],
  },
  {
    slug: 'previsao-para-o-seu-nivel',
    published: '2026-12-06',
    title: 'Qual previsão é boa para o seu nível de surf',
    description: 'Faixas de altura, força da onda, período e vento que costumam combinar com quem está começando, com o surfista intermediário e com o avançado, e os sinais de que o dia é para ficar fora.',
    intro:
      'Um dia perfeito para um surfista experiente pode ser perigoso para quem está começando, e um mar ótimo para aprender pode ser chato para quem já surfa bem. A previsão tem os números para fazer essa escolha. Este artigo propõe faixas de referência, que devem ser ajustadas para o seu pico, o seu preparo físico e a sua prancha.',
    sections: [
      {
        h: 'Os números que mais importam',
        p: [
          'Para decidir se o mar combina com o seu nível, olhe principalmente quatro coisas: o tamanho das séries (o fim da faixa de altura), a força da onda em kJ, o período e o vento. A altura diz o tamanho; a força diz o quanto a onda empurra, o que pesa mais no caldo e na remada; o período diz se as séries vêm espaçadas e fortes; e o vento diz se a onda vai estar organizada ou mexida.',
        ],
      },
      {
        h: 'Começando a surfar',
        list: [
          'Séries de até cerca de 0,8 m na arrebentação, muitas vezes surfando a espuma perto da areia.',
          'Força fraca, abaixo de 100 kJ.',
          'Vento fraco: até uns 10 a 15 km/h, sem importar muito a direção.',
          'Beach break de fundo de areia, sem pedras, com guarda-vidas e longe de correntes fortes.',
          'Prancha com bastante volume: soft, funboard ou longboard.',
        ],
      },
      {
        h: 'Intermediário',
        list: [
          'Séries entre uns 0,8 m e 1,5 m.',
          'Força fraca a moderada, até uns 400 kJ.',
          'Período médio, de 9 a 12 segundos, com vento terral ou fraco.',
          'Começa a frequentar point breaks e alguns fundos de pedra com maré cheia, com cuidado e respeitando a prioridade dos locais.',
        ],
      },
      {
        h: 'Avançado',
        p: [
          'Acima de 1,5 m e com força forte (de 400 a 1.000 kJ) o mar pede boa remada, fôlego para caldos longos, conhecimento do pico e prancha adequada. Acima de 1.000 kJ, a força é muito forte ou pesada: é território de quem tem experiência em mar grande e, de preferência, conhece o lugar.',
        ],
      },
      {
        h: 'Os sinais de que o dia é para ficar fora',
        list: [
          'Swell subindo rápido ao longo do dia: o mar na hora da entrada pode não ser o mesmo uma hora depois.',
          'Período longo em dia aparentemente pequeno: séries bem maiores e espaçadas, com mais corrente.',
          'Vento maral forte, acima de 20 km/h, com mar grande: pouca qualidade e muita espuma para atravessar.',
          'Fundo de pedra na maré baixa quando você não conhece o pico.',
          'Aviso de ressaca ou de mar grosso da Marinha ou da Defesa Civil.',
        ],
      },
      {
        h: 'Evoluir com segurança',
        p: [
          'Suba de faixa aos poucos: depois de algumas sessões confortáveis num tamanho, experimente o seguinte num dia de vento bom e num pico que você conhece. Surfe acompanhado quando o mar estiver no seu limite. E lembre que os números são uma estimativa: a regra final é a observação do mar na hora.',
        ],
      },
    ],
    related: ['forca-da-onda-kj', 'como-observar-o-mar', 'escolher-prancha'],
  },
  {
    slug: 'onde-aprender-surf-no-brasil',
    published: '2026-12-17',
    title: 'Onde aprender surf no Brasil: praias para iniciantes em cada estado',
    description: 'Praias de mar mais manso para começar a surfar em Santa Catarina, São Paulo (Guarujá e Santos), Rio, Espírito Santo, Bahia, Alagoas, Pernambuco e Ceará, e a previsão que deixa cada uma boa para a primeira aula.',
    intro:
      'A primeira praia em que você surfa pesa muito: um mar manso e de fundo de areia faz as primeiras ondas virem rápido, e um mar pesado pode fazer a pessoa desistir no primeiro dia. A boa notícia é que todos os estados com picos no OlhaOnda têm pelo menos uma praia em que dá para começar. Este guia aponta algumas delas, estado por estado, e diz em que previsão cada uma costuma ficar boa para quem está aprendendo. Nenhuma praia é boa para iniciante todos os dias: o que decide é o mar do dia.',
    sections: [
      {
        h: 'O que faz uma praia ser boa para aprender',
        list: [
          'Fundo de areia, sem pedras nem recifes rasos na área em que você vai ficar.',
          'Areia com inclinação suave, para a onda quebrar devagar e formar espuma longa.',
          'Ondas pequenas: séries de até cerca de 0,8 m e força abaixo de 100 kJ, como explica o artigo sobre a previsão para o seu nível.',
          'Vento fraco ou terral, que deixa a onda mais organizada e a remada mais fácil.',
          'Guarda-vidas na praia e escolas de surf, que conhecem os canais e as correntes do lugar.',
          'Um canto da praia longe do pico principal, onde o crowd de surfistas experientes não está.',
        ],
      },
      {
        h: 'Santa Catarina',
        p: [
          'Em Florianópolis, a Barra da Lagoa é um dos lugares mais procurados para a primeira aula, e várias escolas trabalham ali. A praia é mais abrigada que as vizinhas do leste da ilha e costuma ter ondas menores. O cuidado é com o canal da Barra, onde a água da lagoa entra e sai e forma correnteza: aprenda longe dele.',
          'A Joaquina e o Santinho também servem nos dias pequenos, no meio da praia e longe dos costões. Na Joaquina, com mar grande, as correntes entre os bancos são fortes, e o dia é para quem já surfa. Mais ao sul, a Praia do Rosa, em Imbituba, tem escolas e uma enseada bonita para aprender nos dias menores, evitando as pedras dos cantos.',
          'Em SC, a melhor época para quem está começando é o verão: a água está mais quente, o mar costuma estar menor e o nordeste da tarde pede aula de manhã cedo.',
        ],
      },
      {
        h: 'São Paulo: onde aprender surf no Guarujá e em Santos',
        p: [
          'No Guarujá, a Enseada é uma das praias mais indicadas para começar: é longa, de fundo de areia e inclinação suave, e as ondas costumam ser cheias e previsíveis. Pitangueiras, no centro, também serve nos dias pequenos: a praia tem vários picos e o pico da Ilha organiza bem a ondulação. Como fica junto ao centro, o crowd é grande, então prefira os dias de semana e o horário cedo.',
          'Em Santos, a orla inteira costuma ter ondas pequenas e de fundo de areia, um bom cenário para aprender. A prefeitura mantém a Escola Radical, escola pública e gratuita de surfe criada no começo dos anos 1990 e apontada como a primeira desse tipo no país. Em Santos e em São Vicente, confira antes a balneabilidade no boletim da CETESB, principalmente depois de chuva forte.',
          'No litoral norte, Maresias e Itamambuca são picos fortes nos dias bons, mas o meio dessas praias serve para aprender quando o mar está pequeno. Em Itamambuca, fique longe da boca do rio, que puxa para fora com a maré vazando.',
        ],
      },
      {
        h: 'Rio de Janeiro',
        p: [
          'Na cidade do Rio, a Macumba, entre o Recreio e a Prainha, concentra muitas escolas e é um dos endereços clássicos para a primeira aula, com fundo de areia e ondas menores que as das praias vizinhas na maior parte dos dias. O Arpoador também tem aula, mas só nos dias pequenos e longe da pedra, por causa do crowd e da corrente junto às rochas.',
          'Em Búzios, Geribá é a escolha mais conhecida: beach break de fundo de areia, com ondas mais tranquilas que as de outros picos da Região dos Lagos. Já Itaúna, em Saquarema, e a Prainha são picos pesados com mar grande e não são lugar para começar.',
        ],
      },
      {
        h: 'Espírito Santo',
        p: [
          'Em Guarapari há escolas que dão a primeira aula com prancha grande e sem precisar levar equipamento, como acontece na Praia do Ulé. Em Vila Velha e na Serra, praias como Itaparica e Jacaraípe também têm surf o ano todo, mas a recomendação é a mesma: comece em dia pequeno e com alguém que conheça a praia.',
          'Regência, em Linhares, é uma das ondas mais valorizadas do estado, mas é rápida e pesada com mar grande, e as correntes na boca do Rio Doce são fortes: não é lugar para aprender.',
        ],
      },
      {
        h: 'Bahia',
        p: [
          'Itacaré é o grande destino de surf da Bahia, com água quente e escolas o ano todo. A Tiririca, a praia de surf mais famosa da vila, serve para todos os níveis nos dias menores, mas tem pedras nos cantos e muito crowd. A Engenhoca, protegida pelos costões, é outra praia usada para aulas; o acesso é por trilha, então vá com a escola ou com quem conheça o caminho.',
        ],
      },
      {
        h: 'Alagoas',
        p: [
          'A Praia do Francês, em Marechal Deodoro, é a praia de surf mais conhecida do estado e recebe campeonatos. Parte da praia fica protegida pelos recifes e tem água calma, boa para banho; o surf acontece no trecho de mar aberto. Por causa dos recifes rasos, a primeira aula deve ser com escola local, que sabe onde a onda quebra sobre areia e em que maré.',
        ],
      },
      {
        h: 'Pernambuco: atenção à área de tubarões',
        p: [
          'Antes de escolher a praia em Pernambuco, conheça a regra mais importante do estado: um decreto estadual de 1999 proíbe o surf, o bodyboard, a natação e atividades parecidas no trecho da orla que vai de Olinda ao Cabo de Santo Agostinho, onde há registros de incidentes com tubarões. Isso inclui praias como Boa Viagem, Piedade e Candeias. Não surfe nesse trecho, mesmo que o mar pareça bom.',
          'Fora dele, o surf de Pernambuco gira em torno de Maracaípe, em Ipojuca, ao lado de Porto de Galinhas, onde funcionam escolas. A onda de Maracaípe é rápida e forte, então a primeira aula deve ser nos dias pequenos e com instrutor local.',
        ],
      },
      {
        h: 'Ceará',
        p: [
          'O Ceará tem uma das cenas de escolinhas mais fortes do país, muitas delas comunitárias. Em Fortaleza, o Titanzinho é conhecido por formar surfistas desde criança e tem escolas no local; a Barra do Ceará costuma ter ondas mais tranquilas. No Ceará a temporada de ondas maiores vai mais ou menos de novembro a abril, com os swells de norte, e o meio do ano costuma ter mar menor, mais adequado para começar.',
          'Lembre que no Ceará o vento é forte em boa parte do ano, principalmente no segundo semestre, a época do kitesurf. O começo da manhã costuma ser o horário mais limpo para a aula.',
        ],
      },
      {
        h: 'E o Amapá?',
        p: [
          'Os picos do Amapá no OlhaOnda, a Ilha do Parazinho e o Cabo Orange, ficam em áreas remotas e de acesso difícil. São lugares para conhecer a costa do extremo norte, não para aprender a surfar.',
        ],
      },
      {
        h: 'Como usar a previsão para a primeira aula',
        list: [
          'Abra o pico no OlhaOnda e olhe o fim da faixa de altura: para começar, séries de até uns 0,8 m.',
          'Confira a força da onda: abaixo de 100 kJ é fraca, o ideal para iniciante.',
          'Prefira período curto a médio. Período longo num dia pequeno traz séries maiores e espaçadas, com mais corrente.',
          'Escolha a hora pela linha do vento: horas em verde (terral ou vento fraco) são as melhores.',
          'Veja a maré do dia e pergunte na escola qual fase funciona melhor naquela praia.',
          'Na praia, observe o mar por alguns minutos, procure os canais de corrente e siga as bandeiras dos guarda-vidas.',
        ],
        p: [
          'As indicações deste guia são um ponto de partida. Bancos de areia mudam, praias mudam de um ano para outro, e quem melhor conhece cada lugar são os surfistas e as escolas locais. Na dúvida, pergunte na areia antes de entrar.',
        ],
      },
    ],
    related: ['previsao-para-o-seu-nivel', 'escolher-prancha', 'correntes-de-retorno', 'etiqueta-no-pico'],
    picos: [
      'fln-barradalagoa',
      'fln-joaquina',
      'fln-santinho',
      'imb-rosa',
      'gua-enseada',
      'gua-pit-ilha',
      'san-pompeia',
      'sse-maresias',
      'uba-itamambuca',
      'rio-macumba',
      'rio-arpoador',
      'bzs-geriba',
      'gpr-ule',
      'vvl-itaparica',
      'itc-tiririca',
      'itc-engenhoca',
      'mdd-frances',
      'ipj-maracaipe',
      'for-titanzinho',
      'for-barradoceara',
    ],
  },
  {
    slug: 'escolher-prancha',
    published: '2026-12-06',
    title: 'Como escolher a prancha: volume, formato e a previsão do dia',
    description: 'Litragem por peso e nível, os principais modelos (longboard, funboard, fish, pranchinha e gun) e como combinar a prancha com o tamanho e a força do mar.',
    intro:
      'A prancha certa faz mais diferença na evolução do que quase qualquer outra coisa. Uma prancha pequena demais faz o surfista remar muito e pegar poucas ondas; uma grande demais fica difícil de manobrar e de passar a arrebentação em dia grande. A escolha passa por três perguntas: quanto você pesa, qual é o seu nível e que tipo de onda você costuma surfar.',
    sections: [
      {
        h: 'Volume: o número que mais importa',
        p: [
          'O volume da prancha, medido em litros, diz o quanto ela flutua. Mais volume significa remada mais fácil, mais estabilidade e entrada mais cedo na onda; menos volume significa mais sensibilidade e facilidade para afundar a borda nas manobras. Uma referência comum é calcular a litragem a partir do peso do surfista:',
        ],
        list: [
          'Começando: 1 litro por quilo ou mais (uma pessoa de 70 kg, 70 litros ou mais).',
          'Em progressão: de 0,6 a 0,8 litro por quilo.',
          'Intermediário: de 0,45 a 0,55 litro por quilo (70 kg, de 32 a 38 litros).',
          'Avançado: de 0,38 a 0,42 litro por quilo.',
        ],
      },
      {
        h: 'Ajuste pela sua realidade',
        p: [
          'A tabela é ponto de partida. Quem surfa pouco, está fora de forma ou surfa ondas fracas deve somar volume. Quem surfa todo dia em ondas fortes pode tirar. As medidas da prancha também contam: comprimento, largura e espessura em pés e polegadas, que é como as pranchas são vendidas no Brasil. Uma prancha mais larga e grossa pode ter o mesmo volume de outra mais comprida e fina, mas se comporta de outro jeito.',
        ],
      },
      {
        h: 'Os principais modelos',
        list: [
          'Soft (prancha de espuma): segura e estável, ideal para as primeiras sessões.',
          'Longboard: 9 pés ou mais, muito volume, para ondas pequenas e surf de linha, com caminhada sobre a prancha.',
          'Funboard ou evolutiva: entre 7 e 8 pés, a ponte entre o longboard e a pranchinha.',
          'Fish e híbridas: curtas, largas e com rabeta larga, para ondas pequenas e fracas sem perder manobrabilidade.',
          'Pranchinha (shortboard): em torno de 5 pés e 8 a 6 pés e 4, estreita, com mais curva (rocker), para ondas com força.',
          'Step-up e gun: mais compridas e estreitas, para remar e descer ondas grandes.',
        ],
      },
      {
        h: 'Combinando a prancha com a previsão',
        p: [
          'Dia pequeno e fraco, com força abaixo de 100 kJ e período curto: mais volume e mais área, como fish, híbrida ou longboard. Dia médio com força moderada e vento bom: a prancha do dia a dia. Dia de força forte, período longo e séries grandes: prancha com mais curva e um pouco mais comprida, que entra cedo e não trava na descida.',
          'Para quem tem uma prancha só, a melhor escolha costuma ser um modelo um pouco mais volumoso que o mínimo: ele rende nos dias pequenos, que são a maioria em boa parte do litoral, e ainda funciona nos médios.',
        ],
      },
      {
        h: 'Quilhas, leash e cuidados',
        p: [
          'O sistema de quilhas também muda a prancha: triquilha dá controle, quadriquilha dá velocidade, e monoquilha é comum no longboard. Use sempre leash do tamanho da prancha (em geral, do mesmo comprimento ou um pouco maior) e confira a cordinha e o velcro antes de entrar. Uma prancha solta no mar é perigosa para quem está ao redor.',
        ],
      },
    ],
    related: ['previsao-para-o-seu-nivel', 'forca-da-onda-kj', 'etiqueta-no-pico'],
  },
  {
    slug: 'roupa-de-borracha-e-temperatura-da-agua',
    published: '2026-12-06',
    title: 'Roupa de borracha e temperatura da água: o que vestir em cada época',
    description: 'O que significam 3/2 e 4/3, qual roupa usar em cada faixa de temperatura da água, como a ressurgência esfria o mar no verão e como o vento muda a sensação térmica.',
    intro:
      'Passar frio encurta a sessão, cansa a musculatura e tira a concentração. Uma roupa de borracha adequada à temperatura da água deixa o surfista mais tempo no mar e mais seguro. No Brasil, a diferença é grande: dá para surfar de bermuda o ano todo no Nordeste e precisar de 4/3 com botinha no inverno do Sul.',
    sections: [
      {
        h: 'O que os números da roupa querem dizer',
        p: [
          'A espessura do neoprene é dada em milímetros. Uma roupa 3/2 tem 3 mm no tronco, que precisa de mais isolamento, e 2 mm nos braços e nas pernas, que precisam de mais flexibilidade. Uma 4/3 tem 4 mm e 3 mm. Quanto mais grossa, mais quente e menos flexível.',
          'O modelo também conta: long john (sem manga), shorty (manga e perna curtas), jaqueta de neoprene e o long (manga e perna compridas), que é a roupa de inverno. Costuras coladas e seladas deixam entrar menos água do que as costuras comuns.',
        ],
      },
      {
        h: 'Uma referência por temperatura da água',
        list: [
          'Acima de 24 °C: bermuda e camiseta de lycra, para proteger do sol e das assaduras.',
          'De 21 °C a 24 °C: jaqueta, shorty ou long john de 1 a 2 mm.',
          'De 18 °C a 21 °C: long 3/2.',
          'De 15 °C a 18 °C: long 4/3, com botinha se a água ficar perto do limite de baixo.',
          'Abaixo de 15 °C: 5/4 com botinha, luva e, às vezes, capuz.',
        ],
      },
      {
        h: 'Vento, chuva e sol mudam a sensação',
        p: [
          'A mesma água parece bem mais fria num dia nublado e com vento sul do que num dia de sol e vento fraco. O vento resfria a roupa molhada a cada vez que você sai da água para remar. Quem sente muito frio, surfa sessões longas ou passa muito tempo esperando no outside pode subir um nível na tabela.',
        ],
      },
      {
        h: 'Ressurgência: água fria no verão',
        p: [
          'Em alguns trechos da costa, como Cabo Frio e Arraial do Cabo, no Rio, e em parte do litoral de Santa Catarina, o vento nordeste persistente afasta a água da superfície da costa e faz subir água fria do fundo. É a ressurgência. A temperatura pode cair vários graus de um dia para o outro, mesmo em pleno verão. Se você vai surfar nesses lugares depois de alguns dias de nordeste, leve uma roupa mais grossa do que a época sugere.',
        ],
      },
      {
        h: 'Cuidados com a roupa',
        list: [
          'Enxágue com água doce depois de cada sessão e seque à sombra, do avesso: o sol resseca o neoprene.',
          'Pendure pela cintura, dobrada sobre o cabide, para não deformar os ombros.',
          'A roupa deve ficar justa, sem bolsas de ar ou de água, mas sem prender a respiração ou a remada.',
          'Protetor solar resistente à água no rosto, nas mãos e nos pés, mesmo no inverno.',
        ],
      },
    ],
    related: ['temporadas-do-surf-no-brasil', 'escolher-prancha', 'vento-terral-e-maral'],
  },
  {
    slug: 'etiqueta-no-pico',
    published: '2026-12-06',
    title: 'Etiqueta no pico: prioridade, rabeada e convivência no mar',
    description: 'As regras não escritas que evitam acidentes e brigas no outside: quem tem a vez na onda, o que é rabear, como remar para fora sem atrapalhar e como chegar num pico novo.',
    intro:
      'No mar não há juiz nem sinal de trânsito, mas há regras que surfistas do mundo inteiro reconhecem. Elas existem principalmente por segurança: uma prancha de alguns quilos descendo uma onda é perigosa para quem está na frente. Conhecer essas regras também é o caminho mais rápido para ser bem recebido em qualquer pico.',
    sections: [
      {
        h: 'Prioridade: quem tem a vez',
        p: [
          'Tem prioridade o surfista que está mais perto do ponto em que a onda está quebrando, ou seja, mais perto da crista que se abre. Se a onda abre para os dois lados (um pico com esquerda e direita), dois surfistas podem pegá-la, cada um indo para um lado, desde que combinem ou que fique claro.',
          'Quem já está de pé surfando a onda tem prioridade sobre quem está remando. E num pico concorrido, é comum respeitar a fila: quem acabou de pegar uma onda volta para o fim da vez.',
        ],
      },
      {
        h: 'Não rabeie',
        p: [
          'Rabear (o drop in, em inglês) é descer uma onda na frente de alguém que já tem a prioridade. É a falta mais grave do surf: atrapalha a onda do outro e pode causar colisão. Se você entrou numa onda e percebeu que alguém já vinha com prioridade, saia dela o quanto antes e peça desculpas. Errar acontece; repetir é o que cria problema.',
        ],
      },
      {
        h: 'Não roube a vez remando por dentro',
        p: [
          'Remar em volta de quem está esperando para ficar mais perto do pico e pegar a prioridade é chamado de snaking. Mesmo que a regra da posição te favoreça, a manobra é vista como desrespeito. Do mesmo jeito, quem pega todas as ondas porque tem uma prancha maior e rema antes de todo mundo deve deixar algumas passarem.',
        ],
      },
      {
        h: 'Remando para fora',
        p: [
          'Use o canal para chegar ao outside, não o meio da zona de quebra. Se alguém estiver surfando na sua direção, não reme para o ombro da onda, onde a pessoa vai passar: reme para a espuma, por trás dela, e aceite tomar a onda na cabeça. É o surfista que está remando quem tem de sair da frente.',
        ],
      },
      {
        h: 'Segure a sua prancha',
        p: [
          'Largar a prancha para passar uma onda é perigoso para quem está atrás de você: o leash estica alguns metros e a prancha volta com força. Aprenda a passar a arrebentação furando a onda com o joelhinho (o duck dive) ou, no longboard, virando a prancha de cabeça para baixo e segurando firme enquanto a espuma passa. Se precisar largar, olhe antes se não há ninguém atrás.',
        ],
      },
      {
        h: 'Chegando num pico novo',
        list: [
          'Observe antes de entrar: onde fica o pico, quem está pegando as ondas, como é a dinâmica.',
          'Comece pelas beiradas e pegue as ondas que sobram antes de ir para o pico principal.',
          'Cumprimente, seja educado e não chegue em grupo grande ocupando o pico.',
          'Respeite as áreas de banhistas e a sinalização dos guarda-vidas e da prefeitura.',
          'Ajude quem estiver em apuros: no mar, isso vem antes de qualquer regra de prioridade.',
          'Leve de volta todo o lixo que trouxer, e algum que encontrar.',
        ],
      },
    ],
    related: ['correntes-de-retorno', 'como-observar-o-mar', 'tipos-de-fundo'],
  },
  {
    slug: 'por-que-a-previsao-erra',
    published: '2026-12-06',
    title: 'Por que a previsão de ondas erra e como conferir',
    description: 'Os limites dos modelos de onda e de vento, os erros mais comuns perto da costa e como usar boias, câmeras e o seu próprio histórico de sessões para confiar mais na previsão.',
    intro:
      'Toda previsão de ondas é uma estimativa feita por modelos numéricos que simulam a atmosfera e o oceano. Elas acertam o essencial na maior parte dos dias, mas têm limites conhecidos. Saber onde a previsão costuma errar ajuda a interpretar os números com o grau certo de confiança e a evitar viagens perdidas.',
    sections: [
      {
        h: 'Como a previsão é feita',
        p: [
          'Um modelo de atmosfera prevê o vento sobre o oceano; um modelo de ondas usa esse vento para calcular como as ondas nascem, crescem, viajam e perdem energia. O resultado sai numa grade de pontos que ficam a alguns ou a dezenas de quilômetros uns dos outros. O OlhaOnda usa os modelos ECMWF WAM, Météo-France MFWAM e NOAA GFS-Wave e, a partir do ponto de mar mais próximo de cada pico, calcula a onda na arrebentação com a orientação e o fundo de cada praia.',
        ],
      },
      {
        h: 'Os erros mais comuns',
        list: [
          'Horário da frente fria: uma diferença de algumas horas na passagem muda o vento do dia, mesmo com o swell certo.',
          'Vento local: a brisa do mar, o relevo da serra e os vales criam ventos que os modelos não resolvem bem, principalmente perto da costa.',
          'Ciclones que mudam de posição: alguns dias antes, um pequeno desvio na trajetória muda bastante a direção e o tamanho do swell.',
          'Bloqueios por ilhas e pontas: uma ilha menor que a grade do modelo pode fazer sombra num pico e não aparecer na conta.',
          'Fundo que muda: depois de uma ressaca, os bancos de areia de um beach break podem estar diferentes, e a onda também.',
        ],
      },
      {
        h: 'Quanto confiar em cada prazo',
        p: [
          'De modo geral, os dois ou três primeiros dias são os mais confiáveis. De três a sete dias, a previsão ainda acerta bem se vai entrar swell e de qual direção, mas o tamanho e o horário podem mudar. Depois de uma semana, os números são uma tendência. Por isso vale voltar à previsão a cada dia, e é normal que ela mude conforme o dia se aproxima.',
          'Quando os modelos concordam entre si, a confiança é maior. O OlhaOnda junta mais de um modelo justamente para diminuir o erro de cada um.',
        ],
      },
      {
        h: 'Conferindo com medições reais',
        p: [
          'As boias oceanográficas medem a altura, o período e a direção das ondas que estão passando de verdade. No Brasil, o Programa Nacional de Boias (PNBOIA), da Marinha, e o Sistema de Monitoramento da Costa Brasileira (SiMCosta) publicam dados de boias ao longo da costa. Se a boia mais próxima já mostra o período subindo, o swell está chegando.',
          'Câmeras ao vivo nas praias e as tábuas de maré da Marinha completam a conferência. E, no fim, nada substitui alguns minutos olhando o mar.',
        ],
      },
      {
        h: 'O seu histórico é a melhor correção',
        p: [
          'Cada pico tem suas manias: alguns crescem mais do que a previsão com certo período, outros precisam de uma direção bem específica. Anotar, depois de cada sessão, o que a previsão mostrava e como o mar estava de verdade é a forma mais eficiente de aprender essas manias. Depois de algumas semanas, você passa a saber ler a previsão do seu pico melhor do que qualquer modelo.',
        ],
      },
    ],
    related: ['como-ler-a-previsao', 'altura-na-arrebentacao', 'como-observar-o-mar'],
  },
  {
    slug: 'glossario',
    published: '2026-12-03',
    title: 'Glossário de previsão de ondas e surf',
    description: 'Os termos mais usados em previsões de ondas, no surf e no bodyboard, explicados de forma simples.',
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
          'Canal: faixa mais funda entre bancos ou junto a pedras, onde a onda quebra menos e a água volta para o mar; é por onde se rema para fora.',
          'Cava: a parte baixa da onda, de onde se mede a altura até a crista.',
          'Corrente de retorno: fluxo estreito e forte que leva a água de volta para o mar, também chamado de repuxo ou vala.',
          'Crista: a parte mais alta da onda, onde ela quebra.',
          'Direção do swell: de onde a ondulação vem, em graus (180° é sul).',
          'Drop in: descer uma onda na frente de quem tem a prioridade; no Brasil, rabear.',
          'Frente fria: massa de ar frio que traz vento forte e costuma gerar swell de sul e sudeste.',
          'Grupo de ondas: conjunto de ondas que viaja junto; a energia do swell anda na velocidade do grupo, a metade da velocidade de cada onda.',
          'Janela de swell: faixa de direções que chega a uma praia sem ser bloqueada por pontas ou ilhas.',
          'Joelhinho: técnica de furar a onda afundando o bico da prancha com as mãos e o rabo com o joelho (duck dive).',
          'Kilojoule (kJ): unidade da força da onda no OlhaOnda.',
          'Laje: fundo de pedra chato onde a onda quebra; o pico depende bastante da maré.',
          'Lateral: vento paralelo à praia, entre o terral e o maral.',
          'Leash: a cordinha que prende a prancha ao tornozelo, também chamada de strep.',
          'Litragem: volume da prancha em litros; quanto mais litros, mais ela flutua.',
          'Mar de vento: ondas curtas e bagunçadas geradas pelo vento local.',
          'Maral: vento que sopra do mar para a terra e mexe a superfície da onda.',
          'Maré de sizígia: maré de maior amplitude, em lua nova e lua cheia.',
        ],
      },
      {
        h: 'De N a Z',
        list: [
          'Nível de redução: referência das tábuas de maré; abaixo dele a água quase nunca fica.',
          'Período: segundos entre uma onda e a seguinte; período longo, onda mais forte.',
          'Pista (fetch): extensão de mar sobre a qual o vento sopra na mesma direção; quanto maior, maior o swell gerado.',
          'Point break: onda que quebra ao longo de uma ponta ou costão, geralmente mais regular.',
          'Preamar: maré cheia, o nível mais alto do ciclo.',
          'Quadratura: maré de menor amplitude, nos quartos de lua.',
          'Recife (reef): fundo de coral ou pedra onde a onda quebra de forma regular.',
          'Refração: mudança de direção da onda ao entrar em águas rasas.',
          'Ressaca: mar muito grande e desorganizado que avança sobre a faixa de areia, somando swell, maré alta e vento.',
          'Ressurgência: subida de água fria do fundo junto à costa, provocada por vento persistente; esfria o mar de um dia para o outro.',
          'Série: grupo de ondas maiores que chega em intervalos.',
          'Snaking: remar em volta de quem está esperando para tomar a prioridade da onda.',
          'Swell: ondulação formada por tempestades distantes, com ondas regulares.',
          'Tábua de maré: tabela de horários e alturas da maré de um porto de referência.',
          'Tendência: previsão de vários dias à frente, boa para ver se vem swell, mas sem horário exato.',
          'Terral: vento que sopra da terra para o mar e deixa a onda lisa.',
          'Trem de ondas: conjunto de ondas de mesma origem, com altura, período e direção parecidos.',
        ],
      },
      {
        h: 'Termos do bodyboard',
        list: [
          '360: giro completo da prancha sobre a parede da onda.',
          'ARS (air roll spin): manobra aérea que junta o el rollo com um giro de 360 no ar.',
          'Bat tail: rabeta com recorte em forma de asa de morcego, pensada para quem pega deitado.',
          'Crescent: rabeta em forma de meia-lua, a mais comum e versátil.',
          'Deck: a parte de cima da prancha de bodyboard, onde o corpo se apoia.',
          'Drop knee: estilo em que o pé da frente fica perto do bico e o joelho de trás na rabeta.',
          'El rollo: volta completa no ar usando o lábio da onda, de barriga para cima e de volta.',
          'Núcleo: a espuma de dentro do bodyboard (PE, PP ou NRG), que define peso e flexibilidade.',
          'Pé de pato: nadadeira curta de borracha usada no bodyboard.',
          'Rail: a borda da prancha.',
          'Shorebreak: onda que quebra direto na areia, em água rasa.',
          'Slick: o fundo do bodyboard, em contato com a água.',
          'Stringer: haste de carbono ou fibra dentro do núcleo que deixa a prancha mais firme.',
        ],
      },
    ],
    related: ['como-ler-a-previsao', 'swell-periodo-direcao', 'etiqueta-no-pico'],
  },
  ...GUIA_BODYBOARD,
]

export const GUIA_SLUGS = GUIA.map((a) => a.slug)

/** Data da última versão de cada artigo (para o lastmod do sitemap). */
export const GUIA_LASTMOD: Record<string, string> = Object.fromEntries(GUIA.map((a) => [a.slug, a.updated ?? a.published]))

/** "17 de dezembro de 2026" (sem depender do fuso de quem lê). */
export function dataPorExtenso(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
  return `${d} de ${meses[m - 1]} de ${y}`
}
