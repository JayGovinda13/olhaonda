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
  'sse-maresias': [
    'Maresias é o pico mais famoso de São Sebastião e um dos mais disputados do litoral paulista. É um beach break exposto, com fundo de areia, que forma esquerdas e direitas ao longo de toda a praia. A qualidade muda bastante com a posição dos bancos: depois de uma ressaca os picos se reorganizam, e vale andar pela areia para achar o melhor canto.',
    'A praia olha para o sul, então recebe bem os swells de sul e sudoeste que chegam com as frentes frias, o que faz do outono e do inverno a melhor época. O vento terral é o de norte; o nordeste, comum nas tardes de verão, deixa o mar mexido. Funciona em todas as marés.',
    'Com onda boa o crowd é pesado, principalmente nos fins de semana e feriados, e a disputa pelo pico pede atenção e respeito à preferência. Em dias grandes a arrebentação fica forte e as correntes de retorno aparecem entre os bancos: para quem está começando, os dias menores e o meio da praia são mais tranquilos.',
  ],
  'uba-itamambuca': [
    'Itamambuca, no norte de Ubatuba, é um dos picos mais conhecidos da cidade. O rio Itamambuca deságua na praia, e a areia trazida pela água ajuda a formar bancos que favorecem as direitas.',
    'O swell que mais funciona vem do sul e do sudeste, e o vento terral é o de norte e noroeste. Por ser uma das praias mais consistentes de Ubatuba, costuma ter onda quando o resto da região está pequeno. A maré não costuma atrapalhar, mas a saída do rio muda o desenho do fundo com o tempo.',
    'O crowd aparece rápido quando o mar entra, e a disputa no canto do rio é grande. Nos dias pequenos a parte central da praia serve bem para quem está aprendendo. Atenção às correntes perto da boca do rio, que puxam para fora com a maré vazando.',
  ],
  'fln-joaquina': [
    'A Joaquina, no leste da Ilha de Santa Catarina, é um dos nomes mais ligados à história do surf em Florianópolis e já recebeu campeonatos. É um beach break exposto, de fundo de areia, com as dunas da Joaquina atrás da praia.',
    'O melhor swell vem do sudeste, com período longo, e o terral é o vento de noroeste. O nordeste, frequente no verão, bagunça o mar; o vento sul que chega com as frentes frias costuma vir junto com o swell e pode exigir esperar a virada para o terral. Predominam as esquerdas, e a melhor época é o inverno.',
    'Com mar grande, as correntes de retorno da Joaquina são fortes e merecem respeito: entre os bancos se formam canais que puxam para fora. O crowd é grande na temporada. Para quem está começando, os dias pequenos e o meio da praia, longe do costão, são a melhor opção.',
  ],
  'fln-mole': [
    'A Praia Mole fica entre a Lagoa da Conceição e a Barra da Lagoa, em Florianópolis, cercada por costões e morros. É um beach break de fundo de areia com esquerdas e direitas, e o canto esquerdo, junto às pedras, costuma concentrar as ondas mais bem formadas.',
    'Funciona melhor com swell de leste a sudeste e vento de oeste a noroeste, que é o terral da praia. Por ser mais aberta que as vizinhas, pega bastante ondulação, e no inverno a consistência é maior.',
    'As correntes de retorno são fortes. É um pico para quem já tem alguma experiência; nos dias grandes, preste atenção nas correntes junto aos costões.',
  ],
  'imb-rosa': [
    'A Praia do Rosa, em Imbituba, fica numa enseada cercada de morros verdes e é conhecida tanto pelo surf quanto pela paisagem. É um beach break exposto, de fundo de areia, com esquerdas e direitas, e os cantos junto às pedras costumam ter as ondas mais organizadas.',
    'O melhor swell vem do sudeste, e o terral é o vento de oeste. Funciona em todas as marés, e o inverno é a melhor época, quando as frentes frias trazem ondulação com mais frequência. Entre julho e novembro é comum avistar baleias-francas na enseada, já que a região faz parte da área de proteção da espécie.',
    'Os perigos são as pedras dos cantos e as correntes de retorno que se formam com mar grande. O crowd aparece nos fins de semana e na temporada.',
  ],
  'gar-silveira': [
    'A Silveira, em Garopaba, é uma das direitas mais respeitadas do sul do Brasil. A onda quebra junto ao costão do canto sul, sobre fundo de pedras com areia, e em dias bons forma paredes longas e fortes.',
    'Funciona com swell de sul e sudeste, e a melhor maré é a meia, enchendo ou secando. Por ficar protegida pelo costão, aguenta vários tipos de vento, mas o terral e o vento fraco deixam a onda mais limpa.',
    'Não é um pico para iniciantes: a onda é pesada, há pedras na bancada e o crowd é grande, com localismo, principalmente nos fins de semana. Quem não conhece deve observar antes de entrar e respeitar os locais. O acesso é pelo morro a partir do centro de Garopaba, com uma caminhada curta até a praia.',
  ],
  'plo-guarda': [
    'A Guarda do Embaú, em Palhoça, é reconhecida como Reserva Mundial de Surfe, título que protege a onda e o ambiente em volta. Para chegar à praia é preciso atravessar o Rio da Madre, a pé ou de barco, dependendo da maré; a vila e a praia são cercadas de mata e dunas.',
    'A onda mais famosa é a esquerda que se forma na boca do rio, onde a areia trazida pela água monta bancadas bem desenhadas. Funciona melhor com swell de sudeste e vento de oeste a noroeste, e a maré baixa costuma favorecer. Quando a bancada está boa, a esquerda pode ser longa e tubular.',
    'O crowd é grande com mar bom, e a disputa na bancada do rio pede atenção. A correnteza do Rio da Madre na maré vazante é forte: atravesse com cuidado e evite remar perto da saída do rio nesses momentos.',
  ],
  'rio-arpoador': [
    'O Arpoador, entre Ipanema e Copacabana, é um dos picos mais tradicionais do Rio de Janeiro. A pedra do Arpoador segura a ondulação e forma esquerdas que podem chegar a mais de dois metros nos melhores dias, quebrando junto às rochas.',
    'Como a praia olha para o sul, o pico recebe bem os swells de sul e sudeste que chegam com as frentes frias. A corrente que corre ao longo da pedra ajuda a voltar ao outside, mas também puxa com força em dias grandes. No verão, perto do pôr do sol, o Arpoador é um dos poucos lugares do litoral em que se vê o sol se pôr no mar, e a pedra enche de gente para aplaudir.',
    'O pico de entrada é pequeno e o crowd é intenso e competitivo, com surfistas de todos os níveis. Quem está começando deve ficar longe da pedra e escolher os dias menores.',
  ],
  'rio-prainha': [
    'A Prainha, na zona oeste do Rio, fica entre morros cobertos de mata, num parque municipal que mantém a praia sem prédios em volta. É um dos picos mais consistentes da cidade, com ondas de praia e de fundo misto, esquerdas e direitas.',
    'Recebe bem os swells de longa distância, principalmente de sul, e o terral é o vento de noroeste. A maré não costuma mudar muito a qualidade da onda. O outono é a melhor época; no verão o mar fica pequeno com mais frequência.',
    'Com mar bom o crowd é grande e há localismo. As correntes de retorno junto aos cantos são fortes. O acesso é pela estrada entre o Recreio e Grumari, e o estacionamento lota nos fins de semana de sol.',
  ],
  'sqr-itauna': [
    'Itaúna, em Saquarema, é chamada de capital do surf brasileiro e recebe a etapa brasileira do circuito mundial da WSL desde 2017. A igreja de Nossa Senhora de Nazareth, no alto do morro, é o cartão-postal da cidade.',
    'A onda é conhecida pela força e pela consistência. A praia olha para o sul e recebe em cheio os swells de sul e sudoeste trazidos pelas frentes frias, formando ondas longas e cavadas, boas para manobras. O terral é o vento de norte a noroeste.',
    'Com mar grande, Itaúna é para surfistas experientes: a arrebentação é pesada e as correntes são fortes. O crowd é grande e cheio de surfistas de alto nível. Nos dias pequenos, a parte da praia mais longe do canto é mais tranquila.',
  ],
  'bzs-geriba': [
    'Geribá é a principal praia de surf de Búzios e uma das primeiras que se encontra ao chegar à cidade. É um beach break de fundo de areia com esquerdas e direitas, ondas divertidas e menos pesadas que as de outros picos da Região dos Lagos.',
    'Funciona com swell de sul e sudeste a partir de cerca de um metro, e aguenta até três metros nos dias grandes. A maré não costuma atrapalhar.',
    'Por ser uma onda mais tranquila, é um bom lugar para aprender. Nos dias de semana o mar fica vazio, mas nos fins de semana e feriados o crowd é muito grande, e há localismo nos melhores picos.',
  ],
  'lin-regencia': [
    'Regência, em Linhares, fica na foz do Rio Doce e tem algumas das ondas tubulares mais valorizadas do surf brasileiro. Em 2024 uma lei municipal reconheceu a onda como ente especialmente protegido, e em 2025 a praia recebeu o título de Reserva Nacional de Surfe.',
    'A areia trazida pelo rio forma bancadas que mudam ao longo do ano, e a qualidade da onda depende delas. A praia recebe bem os swells de sul e sudeste, e o terral é o vento de oeste a noroeste. Perto da foz, a água costuma ficar escura por causa do rio.',
    'Com mar grande, a onda é pesada e rápida, e as correntes na saída do rio são fortes. A vila de Regência é pequena, ligada à pesca e à proteção das tartarugas marinhas, e mantém o clima de comunidade tradicional.',
  ],
  'itc-tiririca': [
    'A Tiririca é a praia de surf mais famosa de Itacaré e fica a poucos minutos a pé do centro da vila. É um beach break de fundo de areia com direitas e esquerdas, cercado de coqueiros e pedras, e recebe etapas de campeonatos baianos e brasileiros.',
    'Funciona com swell de leste e sudeste, de cerca de um metro até mais de dois metros, e o terral é o vento de oeste a noroeste. A maré média, enchendo ou secando, costuma ser a melhor. A praia tem onda em boa parte do ano.',
    'O crowd é grande, principalmente nos fins de semana e na alta temporada. Há pedras nos cantos da praia, e é bom conhecer a posição delas antes de entrar. É uma onda para todos os níveis nos dias menores.',
  ],
  'ipj-maracaipe': [
    'Maracaípe, em Ipojuca, ao lado de Porto de Galinhas, é a praia de surf mais conhecida de Pernambuco e já recebeu campeonatos. As ondas quebram sobre bancos de areia e formam direitas e esquerdas rápidas, cavadas e fortes.',
    'Funciona com swell de sudeste e leste, a partir de menos de um metro, e aguenta mais de dois metros. O terral é o vento de oeste a noroeste. A onda funciona em todas as marés, com preferência pela maré enchendo ou secando.',
    'É um pico para surfistas com experiência, por causa da força da onda. Nos dias de semana o mar costuma estar tranquilo, mas lota nos fins de semana. No Pontal de Maracaípe, onde o rio encontra o mar, há mangue e passeios para ver cavalos-marinhos.',
  ],
  'gua-pit-ilha': [
    'Pitangueiras é a praia central do Guarujá, junto à avenida e aos prédios do centro, e um dos picos de surf mais movimentados da Baixada Santista. A praia tem quatro picos principais: Sobre as Ondas, Canal, Ilha e Maluf. O pico da Ilha fica em frente à Ilha das Pitangueiras, que ajuda a organizar a ondulação.',
    'O fundo é de areia, com direitas e esquerdas. Funciona com swell de sul, sudeste e leste, a partir de menos de um metro, e aguenta até mais de dois metros. A maré não costuma atrapalhar.',
    'O acesso é fácil, a poucos minutos do centro, e por isso o crowd é grande nos dias de semana e muito grande nos fins de semana. As ondas são divertidas e servem para todos os níveis nos dias menores.',
  ],
}

/** Pico com texto próprio (pode ter anúncio). */
export const hasPicoText = (id: string) => (PICO_TEXTS[id]?.length ?? 0) > 0
