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
  'nit-itacoatiara': [
    'Itacoatiara fica na Região Oceânica de Niterói, entre costões de pedra e a mata do Parque Estadual da Serra da Tiririca. É uma praia curta, de areia grossa e fundo que cai rápido, famosa pela onda pesada que quebra perto da areia. É um dos templos do bodyboard brasileiro e recebe há anos campeonatos de ondas grandes.',
    'A praia olha para o sul e recebe em cheio os swells de sul e sudoeste das frentes frias, por isso o outono e o inverno são a melhor época. O terral é o vento de norte. Com swell pequeno já existe onda; com swell grande, a arrebentação fecha a praia inteira e a onda vira um shorebreak muito forte.',
    'Não é lugar para iniciante quando o mar sobe: a onda quebra no raso, a correnteza é forte e os costões ficam perigosos. Nos dias grandes, observe de fora antes de entrar e respeite quem conhece o pico. Nos fins de semana de sol a praia lota, e o acesso de carro pela Região Oceânica pode ficar demorado.',
  ],
  'rio-barra': [
    'A Barra da Tijuca é uma das praias mais longas do Rio de Janeiro, e por isso tem vários picos ao longo da orla: o Quebra-Mar, junto ao canal da Joatinga, o Pepê e os postos em direção ao Recreio. O fundo é de areia e os bancos mudam de lugar depois de cada ressaca, então o melhor pico do mês nem sempre é o do mês anterior.',
    'A praia olha para o sul e funciona com swells de sul, sudoeste e sudeste. O terral é o vento de norte e noroeste, comum de manhã cedo; o nordeste que entra nas tardes de verão deixa o mar mexido. No Quebra-Mar o molhe ajuda a segurar a areia e forma bancos que costumam render ondas mais bem desenhadas que no resto da orla.',
    'Com acesso fácil e muita gente morando perto, o crowd é grande, principalmente no Quebra-Mar e no Pepê. Nos dias menores, os trechos entre os postos são mais tranquilos e servem para quem está aprendendo. Com mar grande, as valas entre os bancos formam correntes de retorno fortes, e os postos de salva-vidas são a referência para entrar.',
  ],
  'rio-macumba': [
    'A Macumba fica entre o Recreio dos Bandeirantes e a Prainha, na zona oeste do Rio. É um beach break de fundo de areia, um dos picos mais consistentes da cidade, e por isso concentra escolas de surf e muitos surfistas de todos os níveis.',
    'Olha para o sul-sudeste e recebe bem os swells de sul e sudeste. O terral é o vento de norte e noroeste; o nordeste das tardes de verão estraga o mar. Como pega quase toda ondulação, costuma ter onda quando outras praias da cidade estão flat, e funciona em várias marés, com os bancos definindo onde a onda abre melhor.',
    'Nos dias pequenos é uma boa praia para aprender, com escolas na areia. Quando o swell cresce, a onda fica forte e as correntes aparecem entre os bancos. O crowd é grande nos fins de semana e fica mais leve cedo, nos dias de semana.',
  ],
  'rio-grumari': [
    'Grumari fica numa área de proteção ambiental na zona oeste do Rio, depois da Prainha, sem prédios nem quiosques fixos na orla e cercada de morros com mata. A areia é grossa e avermelhada, e o fundo cai rápido, o que deixa a onda forte e cavada.',
    'A praia olha para o sul e recebe os swells de sul, sudoeste e sudeste. O terral é o vento de norte. Com mar pequeno, a onda quebra perto da areia; com mar maior, abre em picos ao longo da praia. O nordeste das tardes de verão costuma bagunçar o mar, então as manhãs são a melhor hora.',
    'Por ser mais afastada e com acesso por uma estrada estreita, Grumari tem menos crowd que a Macumba e a Prainha, mas também menos estrutura: leve água e não conte com salva-vidas em todos os trechos. O shorebreak e as correntes pedem experiência nos dias de swell.',
  ],
  'gar-ferrugem': [
    'A Ferrugem é a praia mais movimentada de Garopaba no verão, conhecida tanto pelo surf quanto pelo movimento de jovens na alta temporada. É um beach break de fundo de areia, entre costões, com esquerdas e direitas que mudam com a posição dos bancos.',
    'Olha para o sudeste e recebe bem os swells de sul, sudeste e leste. O terral é o vento de noroeste e oeste. Os cantos, junto aos costões, costumam ter ondas mais organizadas e alguma proteção do vento, enquanto o meio da praia pega mais ondulação. A melhor época vai do outono à primavera, com as frentes frias.',
    'Na temporada de verão o crowd é grande e a praia lota. Fora dela, o pico fica bem mais tranquilo. Nos dias pequenos, o meio da praia serve para iniciantes; com mar grande, atenção às correntes que se formam ao longo dos costões.',
  ],
  'fln-santinho': [
    'O Santinho fica no norte da Ilha de Santa Catarina, entre os Ingleses e o Moçambique. É um beach break de fundo de areia, exposto e consistente. No costão do canto sul existem inscrições rupestres feitas por povos que viveram na ilha há milhares de anos, um dos sítios arqueológicos conhecidos de Florianópolis.',
    'A praia olha para o leste e recebe swells de leste, sudeste e nordeste. O terral é o vento de oeste. Por ser aberta, pega onda em dias em que as praias mais protegidas do norte da ilha estão sem nada, e o vento sul das frentes frias entra de lado, o que às vezes ainda deixa o mar surfável.',
    'Tem menos crowd que a Joaquina e a Mole, mas a onda pode ser forte e as correntes de retorno aparecem com o mar maior. Nos dias pequenos, a parte central da praia é a mais tranquila.',
  ],
  'fln-barradalagoa': [
    'A Barra da Lagoa é uma vila de pescadores no leste de Florianópolis, onde o canal da Lagoa da Conceição encontra o mar entre molhes de pedra. A praia é uma das mais procuradas para aprender a surfar na ilha, com várias escolas e ondas geralmente mais calmas que nas praias vizinhas.',
    'Olha para o nordeste e fica protegida dos swells de sul, que chegam bem menores aqui. Funciona melhor com swell de leste e nordeste, e o vento de sul e sudoeste, que estraga as praias abertas ao sul, costuma deixar a Barra mais arrumada. Quando o mar está grande no resto da ilha, a Barra é uma opção mais segura.',
    'Nos dias pequenos é uma das melhores praias de Florianópolis para iniciantes. Atenção perto dos molhes e da saída do canal, onde a correnteza puxa com a maré vazando e passam barcos de pesca.',
  ],
  'uba-vermelhanorte': [
    'A Vermelha do Norte é uma das praias de surf mais conhecidas de Ubatuba, ao norte do centro, cercada de mata e com acesso por uma trilha curta a partir da estrada. É um beach break de fundo de areia famoso pelas ondas cavadas e tubulares, e já recebeu campeonatos.',
    'Olha para o sudeste e funciona com swells de sul, sudeste e leste. O terral é o vento de norte e noroeste. A onda quebra forte e rápida, e a maré muda bastante o desenho: com maré muito cheia a onda tende a fechar mais perto da areia.',
    'É um pico para quem já tem experiência, principalmente nos dias de swell. O crowd local é grande e conhece bem a onda, então respeito à preferência é essencial. Leve o que precisar, porque a estrutura na praia é pequena.',
  ],
  'gua-tombo-forte': [
    'A praia do Tombo, no Guarujá, é a praia de surf mais conhecida da cidade e foi uma das primeiras do Brasil a receber a certificação internacional Bandeira Azul, de qualidade ambiental. O Canto do Forte é o lado da praia junto ao costão, onde a onda costuma abrir com mais forma.',
    'A praia olha para o sudeste e recebe bem os swells de sul, sudeste e leste. O terral é o vento de norte e noroeste. Por ser exposta, o Tombo costuma ter onda quando as praias centrais do Guarujá estão pequenas, e a onda é mais forte e cavada que na vizinha Pitangueiras.',
    'O crowd é grande e cheio de surfistas experientes, principalmente nos fins de semana. Com mar grande a onda é pesada e as correntes perto do costão são fortes. Iniciantes aproveitam melhor os dias menores, longe do canto.',
  ],
  'sga-taiba': [
    'A Taíba, em São Gonçalo do Amarante, a cerca de uma hora de Fortaleza, é mais famosa pelo kitesurf, mas também tem surf. A praia tem fundo de areia com trechos de pedra e fica numa vila de pescadores cercada de dunas e falésias baixas.',
    'Olha para o norte, então as melhores ondas vêm com os swells de norte e nordeste que chegam ao litoral cearense entre dezembro e abril. O vento alísio de leste sopra forte quase o ano todo, principalmente à tarde e no segundo semestre, então a manhã é a melhor hora para surfar.',
    'Fora da temporada de swell de norte o mar costuma ser pequeno e dominado pelo vento, ótimo para o kite e menos para o surf. Fique atento às pedras no fundo e às áreas usadas pelos kitesurfistas na água.',
  ],
  'jij-jericoacoara': [
    'Jericoacoara, no litoral oeste do Ceará e dentro de um parque nacional, é conhecida pelo vento, pelo kitesurf e pelo pôr do sol na Duna do Pôr do Sol. O surf acontece principalmente na Malhada, uma direita de ponta que abre ao longo da ponta de pedra a leste da vila.',
    'A onda depende dos swells de norte, que chegam ao Ceará de dezembro a abril. Nessa época, com swell bom, a Malhada forma direitas longas. O vento alísio de leste sopra forte quase o ano todo e, por ser de lado na ponta, as manhãs costumam ser mais lisas. No segundo semestre o vento domina e as ondas são menores.',
    'O fundo tem pedras, então é bom entrar e sair pelos canais de areia e usar o leash. Na temporada de swell a vila recebe muitos visitantes, e o pico fica disputado nos melhores dias.',
  ],
  'gua-pit-ilha': [
    'Pitangueiras é a praia central do Guarujá, junto à avenida e aos prédios do centro, e um dos picos de surf mais movimentados da Baixada Santista. A praia tem quatro picos principais: Sobre as Ondas, Canal, Ilha e Maluf. O pico da Ilha fica em frente à Ilha das Pitangueiras, que ajuda a organizar a ondulação.',
    'O fundo é de areia, com direitas e esquerdas. Funciona com swell de sul, sudeste e leste, a partir de menos de um metro, e aguenta até mais de dois metros. A maré não costuma atrapalhar.',
    'O acesso é fácil, a poucos minutos do centro, e por isso o crowd é grande nos dias de semana e muito grande nos fins de semana. As ondas são divertidas e servem para todos os níveis nos dias menores.',
  ],
}

/** Pico com texto próprio (pode ter anúncio). */
export const hasPicoText = (id: string) => (PICO_TEXTS[id]?.length ?? 0) > 0
