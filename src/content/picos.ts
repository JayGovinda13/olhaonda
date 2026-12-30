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
  'fn-cacimba': [
    'A Cacimba do Padre, em Fernando de Noronha, é a praia de surf mais famosa do arquipélago e uma das ondas mais conhecidas do Brasil, com o Morro Dois Irmãos no canto. Já recebeu etapas de campeonatos internacionais, e nos dias bons a onda é forte, rápida e tubular, quebrando sobre bancos de areia.',
    'A praia olha para o noroeste, então depende dos swells de norte e noroeste gerados no Atlântico Norte, que chegam de dezembro a março. Fora dessa época o mar do lado de dentro da ilha costuma ficar calmo. O vento alísio de sudeste, que sopra quase o ano todo, vem de trás da praia e penteia a onda.',
    'Com swell grande, a Cacimba é para surfistas experientes: a onda quebra perto da areia e com muita força. A praia fica dentro da área de proteção ambiental da ilha, então respeite as regras do parque e leve seu lixo de volta. Na temporada de swell o pico recebe surfistas do Brasil inteiro.',
  ],
  'fn-boldro': [
    'O Boldró fica no lado de dentro de Fernando de Noronha, perto da Cacimba do Padre, e é outro pico conhecido da ilha. Acima da praia, o mirante do Boldró é um dos lugares mais procurados para ver o pôr do sol.',
    'Como as vizinhas, a praia olha para o noroeste e depende dos swells de norte e noroeste que chegam de dezembro a março. Nessa época, com o alísio de sudeste soprando por trás da praia, as ondas costumam ficar lisas, principalmente de manhã.',
    'Fora da temporada de swell o mar costuma ficar calmo. Com mar grande, a onda é forte e há pedras em partes da praia, então observe antes de entrar. Respeite as regras da área de proteção ambiental da ilha.',
  ],
  'imb-vila': [
    'A Praia da Vila, em Imbituba, é uma das ondas mais fortes do sul do Brasil e recebeu etapas do circuito mundial de surf nos anos 2000. O Castelinho é o pico junto ao costão, onde a onda costuma abrir com mais forma e tamanho.',
    'A praia olha para o leste-sudeste e funciona com swells de sul, sudeste e leste. O terral é o vento de oeste e noroeste. É uma praia muito exposta e consistente, que segura ondas grandes quando as frentes frias passam, principalmente do outono à primavera.',
    'Com swell grande a onda é pesada e as correntes junto ao costão são fortes, então é pico para quem tem experiência. O crowd local é forte nos melhores dias. Nos dias pequenos, o meio da praia é mais tranquilo.',
  ],
  'imb-ibiraquera': [
    'Ibiraquera, em Imbituba, entre a Praia do Rosa e a Praia da Vila, é conhecida também pela lagoa de Ibiraquera, muito usada para kitesurf e windsurf. A praia de mar aberto é um beach break de fundo de areia, longo e com vários picos.',
    'Olha para o leste-sudeste e recebe bem os swells de sul, sudeste e leste. O terral é o vento de oeste. Por ser comprida, a praia permite fugir do crowd andando um pouco, e os bancos mudam de lugar depois das ressacas.',
    'Tem menos movimento que o Rosa e a Vila, mas também menos estrutura na areia. Com mar grande, atenção às correntes de retorno entre os bancos e perto da saída da lagoa, quando ela está aberta para o mar.',
  ],
  'jag-farol': [
    'O Farol de Santa Marta, no sul de Santa Catarina, é uma vila de pescadores em volta de um dos faróis mais antigos e altos do litoral brasileiro, inaugurado no fim do século 19. A ponta tem praias viradas para lados diferentes, o que dá opções de onda com vários swells e ventos.',
    'A praia principal olha para o sudeste e recebe bem os swells de sul, sudeste e leste, com terral de noroeste. Como a ponta tem praias para outros lados, quando o vento estraga uma delas costuma valer a pena olhar a do outro lado do morro.',
    'É um lugar afastado, com estrutura simples de vila. O mar ali pega muita energia: com frente fria e swell grande, as ondas e as correntes são fortes. Respeite os pescadores e as áreas de pesca na praia.',
  ],
  'fln-campeche': [
    'O Campeche, no sul da Ilha de Santa Catarina, é uma praia longa e aberta, com a Ilha do Campeche à frente, conhecida pelas inscrições rupestres e pela água clara. O nome da avenida principal, Pequeno Príncipe, lembra Saint-Exupéry, que passava por ali nos tempos dos voos do correio aéreo francês.',
    'É um beach break de fundo de areia que olha para o leste-sudeste e recebe bem os swells de sul, sudeste e leste. O terral é o vento de oeste e noroeste. A ilha em frente muda um pouco como a onda chega em cada trecho, e os bancos se reorganizam depois das ressacas.',
    'Por ser longa, a praia tem picos para todos os níveis e o crowd se espalha. Nos dias grandes, as correntes de retorno são fortes; os postos de salva-vidas são a referência para entrar nos meses de verão.',
  ],
  'fln-matadeiro': [
    'O Matadeiro fica no sul da Ilha de Santa Catarina, ao lado da Armação, e só se chega a pé, atravessando o rio e seguindo por uma trilha curta. A praia é pequena, cercada de morros com mata, e mantém um ar mais rústico que as vizinhas.',
    'Olha para o leste-nordeste e recebe melhor os swells de leste. Com swell de sul grande a onda entra mais fraca, porque a praia fica protegida pela ponta. O terral é o vento de oeste e sudoeste, o que faz do Matadeiro uma opção quando o vento sul estraga as praias abertas.',
    'O acesso a pé limita o crowd, mas também a estrutura: leve o que precisar. Atenção à saída do rio, que muda o fundo e forma correnteza com a maré vazando.',
  ],
  'fln-lagoinhaleste': [
    'A Lagoinha do Leste é uma das praias mais selvagens de Florianópolis, dentro de um parque municipal e acessível só por trilha, a partir do Pântano do Sul ou do Matadeiro. Atrás da areia fica uma lagoa, e o Morro da Coroa fecha um dos cantos.',
    'É um beach break exposto, que olha para o sudeste e recebe em cheio os swells de sul, sudeste e leste. O terral é o vento de noroeste. A onda costuma ser forte, e com frente fria o mar fica grande rápido.',
    'Não há salva-vidas fixos nem estrutura, e a trilha leva de 40 minutos a mais de uma hora. Só entre no mar se tiver experiência, avise alguém do seu plano e leve água e o seu lixo de volta.',
  ],
  'san-josemenino': [
    'O José Menino, no canto da praia de Santos junto a São Vicente, é ligado à história do surf no Brasil: foi em Santos que as primeiras pranchas apareceram no país, ainda na década de 1930. O Quebra-Mar é o pico junto à estrutura de pedra, que ajuda a segurar a areia e formar os bancos.',
    'A praia olha para o sul e fica dentro da baía, então só tem onda com swell de sul e sudoeste com tamanho. Nos dias bons, o Quebra-Mar forma ondas mais organizadas que o resto da orla. O terral é o vento de norte.',
    'O mar costuma ser pequeno, o que faz do José Menino um pico bom para aprender, com escolas de surf. Antes de entrar, confira a balneabilidade da praia nos boletins da Cetesb, principalmente depois de chuva forte.',
  ],
  'sv-itarare': [
    'O Itararé é a praia de surf de São Vicente, ao lado da Ilha Porchat e junto da divisa com Santos. É um dos lugares mais procurados para aprender a surfar na Baixada Santista, com escolas na areia e ondas geralmente pequenas.',
    'A praia olha para o sul e fica dentro da baía de Santos, então só recebe onda com swell de sul e sudoeste. O terral é o vento de norte. A Ilha Porchat protege um dos cantos, e o tamanho da onda muda bastante ao longo da praia.',
    'Nos dias normais o mar é tranquilo e bom para iniciantes. Antes de entrar, confira a balneabilidade da praia nos boletins da Cetesb, principalmente depois de chuva forte.',
  ],
  'uba-grande': [
    'A Praia Grande de Ubatuba fica perto do centro da cidade e é uma das praias mais movimentadas da região, com quiosques, prédios e muitas escolas de surf. É um beach break de fundo de areia com ondas para todos os níveis.',
    'Olha para o sudeste e recebe swells de sul, sudeste e leste. O terral é o vento de noroeste e oeste. Nos dias pequenos a onda é mais fraca e boa para aprender; com swell, os picos dos cantos costumam ficar mais bem formados.',
    'O acesso é fácil e o crowd é grande, principalmente no verão e nos feriados. Com mar grande, atenção às correntes entre os bancos.',
  ],
  'rio-recreio': [
    'O Recreio dos Bandeirantes fica na zona oeste do Rio, entre a Barra e a Macumba. O canto junto à Pedra do Pontal é o trecho mais conhecido para o surf, e o resto da praia tem picos que mudam com a posição dos bancos.',
    'A praia olha para o sul-sudeste e recebe bem os swells de sul e sudeste. O terral é o vento de norte e noroeste, mais comum de manhã; o nordeste das tardes de verão estraga o mar. A pedra protege um pouco do vento e do swell no canto, o que às vezes deixa a onda mais arrumada ali.',
    'É um pico com escolas e surfistas de todos os níveis. Com mar grande, as correntes entre os bancos são fortes, e perto da pedra é preciso atenção. O crowd é maior nos fins de semana.',
  ],
  'rio-pepino': [
    'O Pepino é o canto da praia de São Conrado onde pousam as asas-deltas e os parapentes que saltam da Pedra Bonita, com a Pedra da Gávea ao fundo. É um beach break de fundo de areia, conhecido pela onda forte e pelo shorebreak.',
    'Olha para o sul e recebe os swells de sul e sudoeste das frentes frias. O terral é o vento de norte. O fundo cai rápido, então a onda tende a quebrar perto da areia, principalmente na maré cheia.',
    'Com mar grande, o Pepino é para quem já tem experiência: a onda é pesada e as correntes são fortes. Nos fins de semana a praia lota, e é bom ficar longe da área de pouso dos voos livres.',
  ],
  'rio-leme': [
    'O Leme é o canto leste da orla de Copacabana, junto à Pedra do Leme e ao forte que fica no alto dela. O canto é o lugar onde a orla costuma juntar os surfistas quando entra onda.',
    'A praia olha para o sudeste e só tem onda boa com swell de sul e sudeste com tamanho, porque fica mais protegida que as praias abertas da zona oeste. O terral é o vento de noroeste e norte, mais comum de manhã.',
    'Nos dias normais o mar é pequeno e calmo, bom para quem está começando. Com swell grande, a onda junto à pedra fica mais forte e é preciso atenção às pedras e às correntes do canto.',
  ],
  'for-titanzinho': [
    'O Titanzinho fica no Serviluz, em Fortaleza, ao lado do espigão de pedras perto do farol do Mucuripe. É um dos picos mais tradicionais da cidade, com uma comunidade de surf forte e uma escola de surf que formou muitos atletas.',
    'A onda depende dos swells de norte e nordeste, que chegam com mais força de dezembro a abril, e quebra junto ao espigão. O vento alísio de leste sopra quase o ano todo e mais forte à tarde, por isso as manhãs costumam ter o mar mais arrumado.',
    'O pico é da comunidade local, então respeito é fundamental. Há pedras perto do espigão: entre e saia pela areia. Fora da temporada de swell de norte, a onda costuma ser pequena e mexida pelo vento.',
  ],
  'ssa-stellamaris': [
    'Stella Maris fica no norte da orla de Salvador, perto do aeroporto, e é um dos picos mais conhecidos da cidade. A onda quebra sobre fundo de pedra e recife em vários trechos, e a praia é cheia de barracas e movimento.',
    'Olha para o sudeste e recebe bem os swells de sul, sudeste e leste, principalmente no outono e no inverno. O terral é o vento de noroeste e oeste. A maré muda bastante a onda por causa do fundo de pedra: na maré muito seca, algumas partes ficam rasas demais.',
    'É um pico com crowd local forte e surfistas experientes. Conheça a posição das pedras antes de entrar e use o leash. Para iniciantes, os dias pequenos e os trechos de areia são a melhor opção.',
  ],
  'mdd-frances': [
    'A Praia do Francês, em Marechal Deodoro, a cerca de 20 km de Maceió, é conhecida pelas piscinas naturais formadas pela barreira de recifes. O surf acontece no trecho de mar aberto, fora da proteção do recife, onde há escolas de surf.',
    'O swell que funciona vem de sudeste e leste, mais forte de abril a setembro. O vento alísio de sudeste e leste sopra quase o ano todo, então as manhãs costumam ser melhores. A maré muda muito a onda em cima do recife.',
    'O fundo tem recife em boa parte da praia, então é importante conhecer os canais de entrada e saída e usar o leash. A praia é muito movimentada no verão e nos feriados.',
  ],
  'itc-engenhoca': [
    'A Engenhoca é uma das praias de surf de Itacaré, acessível por uma trilha curta na mata a partir da rodovia que liga Itacaré a Ilhéus. É uma praia pequena e bonita, cercada de mata atlântica, com ondas fortes.',
    'Olha para o sudeste e recebe bem os swells de sul, sudeste e leste. O terral é o vento de oeste e noroeste. É um beach break de fundo de areia com direitas e esquerdas, e costuma ter onda maior que as praias perto da vila.',
    'Não tem estrutura na areia, então leve água e o que precisar. Com mar grande, a onda é forte e as correntes também: é um pico para quem tem experiência.',
  ],
  'sqr-vila': [
    'A Praia da Vila fica no centro de Saquarema, ao pé do morro da igreja de Nossa Senhora de Nazareth, ao lado de Itaúna. Perto dela fica a barra da lagoa de Saquarema, onde a água da lagoa encontra o mar.',
    'Olha para o sul e recebe os swells de sul e sudoeste das frentes frias, como Itaúna, mas costuma ter ondas um pouco menores e menos crowd. O terral é o vento de norte. A saída da lagoa muda o fundo e, com o tempo, a posição dos bancos.',
    'É uma alternativa para quem quer fugir do crowd de Itaúna nos dias bons ou para quem está ganhando experiência. Com mar grande a onda também fica forte, e há correnteza perto da barra da lagoa, principalmente com a maré vazando.',
  ],
  'arc-grande': [
    'A Praia Grande de Arraial do Cabo é uma praia longa, de areia branca, que começa junto ao centro da cidade e segue em direção a Figueira. A água é famosa por ser fria: a ressurgência típica da região traz água do fundo do mar para a superfície, principalmente com o vento nordeste.',
    'Ao contrário da maior parte do litoral fluminense, a praia olha para o sudoeste. Por isso recebe bem os swells de sudoeste e sul, e o vento nordeste, que estraga tantas praias da região, aqui é terral e deixa a onda lisa. É uma das ondas mais fortes da Região dos Lagos.',
    'Com swell grande a onda quebra pesada e perto da areia, e as correntes ficam fortes: é pico para quem tem experiência. Leve roupa de borracha mesmo no verão, porque a água pode ficar bem gelada.',
  ],
  'cbf-forte': [
    'A Praia do Forte é a praia mais conhecida de Cabo Frio, no centro da cidade, com o Forte São Mateus no canto. É uma praia longa, de areia branca e fina, muito cheia no verão.',
    'Olha para o sudeste e recebe swells de sul, sudeste e leste. O terral é o vento de noroeste. O nordeste, frequente na região, entra de lado e costuma deixar o mar mexido, então as manhãs são a melhor hora. Como em Arraial, a água pode ficar fria por causa da ressurgência.',
    'A onda costuma ser mais tranquila que nas praias abertas da região, o que faz da Praia do Forte um bom lugar para aprender nos dias pequenos. No verão a praia lota, e é bom ficar atento aos banhistas e às áreas sinalizadas pelos salva-vidas.',
  ],
  'bzs-brava': [
    'A Praia Brava é a principal praia de surf de Búzios, na ponta leste da península, com acesso por uma estrada de terra. É menor e mais rústica que as praias do centro, cercada de morros com vegetação.',
    'Olha para o leste e recebe bem os swells de leste e sudeste, e com swell de sul grande também entra onda. O terral é o vento de oeste e sudoeste. Como a maioria das praias de Búzios é abrigada, a Brava costuma ser a que tem onda quando o resto da península está flat.',
    'A onda pode ser forte, e as pedras dos cantos pedem atenção. Nos fins de semana de mar bom o crowd local é grande. A estrutura na praia é pequena, então leve o que precisar.',
  ],
  'for-futuro': [
    'A Praia do Futuro é a praia mais conhecida de Fortaleza para o banho de mar, com uma longa fila de barracas na areia. É um beach break longo, de fundo de areia, aberto ao mar.',
    'O mar de Fortaleza é movido principalmente pelo vento alísio de leste, que forma ondas de vento quase o ano todo. Os melhores dias de surf vêm com os swells de norte, de dezembro a abril. O vento costuma ficar mais forte à tarde, então as manhãs são melhores.',
    'É uma praia movimentada, com escolas de surf e muitos banhistas nos fins de semana. Com mar mexido, as correntes de retorno aparecem entre os bancos; entre perto dos postos de salva-vidas.',
  ],
  'cau-icarai': [
    'O Icaraí fica em Caucaia, na região metropolitana de Fortaleza. A praia sofre com a erosão há anos, e parte da orla é protegida por estruturas de contenção, o que muda bastante o fundo e o desenho da onda de um ano para outro.',
    'Olha para o norte e funciona melhor com os swells de norte que chegam ao Ceará de dezembro a abril. O vento alísio de leste sopra quase o ano todo, mais forte à tarde, então as manhãs costumam ser mais lisas.',
    'Há pedras e estruturas de contenção na beira em alguns trechos, então observe o mar e escolha bem onde entrar e sair. Fora da temporada de swell de norte, o mar costuma ficar pequeno e mexido pelo vento.',
  ],
  'msj-praiadoforte': [
    'A Praia do Forte, em Mata de São João, a cerca de 80 km de Salvador, é conhecida pela base do Projeto Tamar, de proteção das tartarugas marinhas, e pelas ruínas do Castelo Garcia d’Ávila. Na maré baixa, os recifes formam piscinas naturais perto da vila.',
    'O surf acontece nos trechos de mar aberto, fora da proteção dos recifes. Funciona com swells de sudeste e leste, mais fortes de abril a setembro, e o vento alísio de leste e sudeste deixa as manhãs como a melhor hora.',
    'O fundo tem recife em boa parte da praia, então conheça os canais de entrada e saída e use o leash. Respeite as áreas de desova das tartarugas, sinalizadas na areia, principalmente entre setembro e março.',
  ],
  'itc-ribeira': [
    'A Ribeira é a praia mais perto da vila de Itacaré, no fim da estrada que passa pelas outras praias urbanas. Pequena e cercada de mata, recebe um rio que forma piscinas e pequenas cachoeiras um pouco acima da praia.',
    'Olha para o leste e fica mais protegida que as praias da trilha. Funciona com swells de leste e sudeste, e com mar grande ela costuma ficar com ondas mais controladas que as vizinhas. O terral é o vento de oeste.',
    'É uma das praias mais usadas para aprender a surfar em Itacaré, com escolas de surf. Nos dias de mar grande, atenção às pedras nos cantos e à correnteza perto do rio.',
  ],
  'itc-havaizinho': [
    'O Havaizinho é uma das praias da trilha ao sul de Itacaré, entre a Engenhoca e Itacarezinho, acessível a pé a partir da rodovia que liga Itacaré a Ilhéus. O nome vem das ondas fortes, que lembram as do Havaí nos dias bons.',
    'Olha para o leste e recebe bem os swells de leste e sudeste. O terral é o vento de oeste. É uma praia exposta, que costuma ter mais onda que as praias perto da vila.',
    'Não há estrutura na areia, então leve água e o que precisar. Com mar grande a onda é forte, e é pico para quem tem experiência. Combine a volta antes de escurecer, porque a trilha passa pela mata.',
  ],
  'ipj-pontalmaracaipe': [
    'O Pontal de Maracaípe fica no encontro do rio Maracaípe com o mar, em Ipojuca, ao lado da praia de Maracaípe. O manguezal do rio é conhecido pelos passeios de jangada para ver cavalos-marinhos.',
    'O surf acontece nos bancos de areia perto da boca do rio. Funciona com swells de sudeste e leste, e o terral é o vento de oeste a noroeste. A maré e a saída do rio mudam muito o fundo, então o melhor pico varia de semana para semana.',
    'A correnteza na boca do rio é forte, principalmente com a maré vazando. É bom observar o mar antes de entrar e ficar longe do canal por onde passam as jangadas.',
  ],
  'itj-brava': [
    'A Praia Brava fica entre Itajaí e Balneário Camboriú e é a praia de surf mais conhecida dessa parte do litoral catarinense. Já recebeu campeonatos e, nos últimos anos, ganhou prédios e muito movimento na orla.',
    'Olha para o leste e recebe swells de leste, sudeste e sul. O terral é o vento de oeste. Por ser mais aberta que as praias vizinhas, é a mais consistente da região e costuma ter onda quando Balneário Camboriú está flat.',
    'O crowd é grande nos fins de semana e no verão. Com mar grande as correntes de retorno aparecem entre os bancos; para iniciantes, os dias menores e o meio da praia são a melhor opção.',
  ],
  'uba-sununga': [
    'A Sununga fica no sul de Ubatuba, perto da Lagoinha, e é conhecida pela Gruta que Chora, uma caverna no costão onde a água pinga do teto. A praia é pequena e de tombo, com areia grossa e o fundo caindo rápido.',
    'Diferente da maioria das praias de Ubatuba, olha para o sul-sudoeste e recebe bem os swells de sul e sudoeste. O terral é o vento de nordeste. A onda quebra forte e perto da areia, um shorebreak que atrai bodyboarders.',
    'Com mar grande a Sununga é perigosa: a onda é pesada e a correnteza junto à areia é forte. Não é lugar para iniciantes nem para banho de mar nesses dias.',
  ],
  'sse-brava': [
    'A Praia Brava de São Sebastião fica entre Boiçucanga e Maresias e só se chega por trilha, a partir do canto de Boiçucanga. É uma praia deserta, cercada de mata atlântica e sem construções.',
    'Olha para o sul e recebe em cheio os swells de sul e sudoeste. O terral é o vento de norte. Como é bem exposta, costuma ter mais onda que Boiçucanga e Camburi, e a onda é forte.',
    'Não há estrutura nem salva-vidas, e a trilha leva cerca de meia hora. Só entre no mar se tiver experiência, avise alguém do seu plano e leve o seu lixo de volta.',
  ],
  'fln-mocambique': [
    'O Moçambique é a praia mais longa da Ilha de Santa Catarina, com mais de 8 km entre a Barra da Lagoa e o Santinho. Fica dentro do Parque Estadual do Rio Vermelho, sem prédios na orla, com restinga e mata atrás da areia.',
    'É um beach break exposto, que olha para o leste e recebe swells de leste, sudeste e nordeste. O terral é o vento de oeste. Por ser tão longa, a praia tem picos diferentes ao longo da areia, e quase sempre dá para surfar com pouca gente.',
    'Longe dos acessos não há estrutura nem salva-vidas. Com mar grande as correntes de retorno são fortes, então escolha bem o trecho e não entre sozinho.',
  ],
  'fln-ingleses': [
    'Os Ingleses ficam no norte da Ilha de Santa Catarina e formam uma das praias mais movimentadas de Florianópolis no verão, com muitos prédios e pousadas. As dunas dos Ingleses, no canto sul, ligam a praia ao Santinho.',
    'A praia olha para o nordeste e fica protegida dos swells de sul, que chegam bem menores. Funciona melhor com swell de leste e nordeste, e o vento sul e sudoeste costuma ser terral. Quando o mar está grande no sul da ilha, os Ingleses ficam mais calmos.',
    'Nos dias normais as ondas são pequenas, boas para aprender, e há escolas de surf. No verão a praia lota de banhistas, então surfe longe das áreas de banho.',
  ],
  'rio-ipanema': [
    'Ipanema vai do Arpoador ao Leblon e é uma das praias mais famosas do mundo. Para o surf, os picos mudam ao longo da orla conforme os bancos de areia, e o trecho perto do Posto 9 e do Arpoador costuma juntar mais surfistas.',
    'A praia olha para o sul e recebe bem os swells de sul e sudoeste das frentes frias. O terral é o vento de norte, mais comum de manhã cedo; o nordeste das tardes de verão deixa o mar mexido. Com swell grande, a onda fecha em vários trechos e é preciso escolher bem o banco.',
    'A praia lota de banhistas no verão e nos fins de semana, então surfe longe das áreas de banho e respeite as bandeiras dos salva-vidas. Com mar grande, as correntes de retorno entre os bancos são fortes.',
  ],
  'rio-copacabana': [
    'Copacabana tem cerca de 4 km entre o Leme e o Forte de Copacabana. É mais conhecida pelo calçadão, pelo vôlei e pelo réveillon do que pelo surf, mas tem onda nos dias de swell, principalmente no canto do Posto 6, perto do forte.',
    'A praia olha para o sudeste e fica mais protegida que Ipanema, então precisa de swell de sul e sudeste com tamanho para ter onda boa. O terral é o vento de noroeste e norte. Nos dias normais o mar é pequeno e calmo.',
    'Nos dias pequenos é um bom lugar para iniciantes. A praia é cheia de banhistas quase o ano todo, então surfe longe das áreas de banho. Com ressaca, a arrebentação fica forte e chega perto do calçadão.',
  ],
  'rio-leblon': [
    'O Leblon é a continuação de Ipanema, depois do canal do Jardim de Alah, até o Morro Dois Irmãos. O canto junto ao morro costuma ter as ondas mais organizadas da praia, com fundo de areia.',
    'Olha para o sul e recebe os swells de sul e sudoeste, como Ipanema. O terral é o vento de norte. O canto do Leblon fica um pouco protegido do vento sul pelo morro, o que às vezes deixa a onda mais arrumada ali.',
    'Perto do canal do Jardim de Alah a qualidade da água piora depois de chuva: confira os boletins de balneabilidade do Inea antes de entrar. O crowd é grande nos dias bons, principalmente no canto.',
  ],
  'nit-piratininga': [
    'Piratininga fica na Região Oceânica de Niterói, com a lagoa de Piratininga atrás da praia. É uma praia longa, de fundo de areia, com vários picos ao longo da areia; a leste vêm a praia do Sossego e, depois, Camboinhas.',
    'Olha para o sul e recebe os swells de sul e sudoeste das frentes frias. O terral é o vento de norte. A onda costuma ser mais fraca que a de Itacoatiara, o que faz de Piratininga uma boa opção para quem está ganhando experiência.',
    'Nos fins de semana de sol a praia lota de banhistas. Com mar grande, atenção às correntes de retorno entre os bancos.',
  ],
  'nit-itaipu': [
    'Itaipu fica na Região Oceânica de Niterói, entre Camboinhas e Itacoatiara, ao lado do canal que liga a lagoa de Itaipu ao mar. Tem uma colônia de pescadores tradicional e, nas ruínas do antigo Recolhimento de Santa Teresa, o Museu de Arqueologia de Itaipu.',
    'A praia olha para o sul-sudoeste e fica parcialmente protegida pelas ilhas em frente, então as ondas costumam ser menores que em Itacoatiara. Funciona com swells de sul e sudoeste, e o terral é o vento de norte e nordeste.',
    'Nos dias normais é uma praia boa para aprender e para o stand up paddle. Atenção à correnteza no canal, principalmente com a maré vazando, e aos barcos de pesca que saem da colônia.',
  ],
  'cbf-pero': [
    'O Peró fica ao norte do centro de Cabo Frio, uma praia longa de areia branca com dunas atrás, muito procurada também pelo kitesurf. É um beach break de fundo de areia com bastante espaço na água.',
    'Olha para o leste-sudeste e recebe swells de leste, sudeste e sul. O terral é o vento de oeste. O nordeste, muito frequente na região, sopra de lado e costuma ficar forte à tarde, então as manhãs são a melhor hora para surfar.',
    'Como em toda a Região dos Lagos, a água pode ficar fria por causa da ressurgência. Respeite as áreas de kitesurf quando o vento entra.',
  ],
  'sse-juquehy': [
    'Juquehy é uma das praias mais procuradas por famílias em São Sebastião, com areia larga e condomínios na orla. É um beach break de fundo de areia com ondas geralmente mais tranquilas que as de Maresias.',
    'Olha para o sul e recebe os swells de sul e sudoeste das frentes frias. O terral é o vento de norte. Com swell pequeno o mar fica calmo, bom para aprender; com swell maior, a onda abre ao longo da praia.',
    'No verão e nos feriados a praia lota, então surfe longe das áreas de banho. Com mar grande, atenção às correntes de retorno.',
  ],
  'sse-boicucanga': [
    'Boiçucanga é uma vila de São Sebastião entre Camburi e Maresias, com comércio e escolas de surf. Do canto da praia sai a trilha para a Praia Brava, uma das ondas mais fortes da região.',
    'A praia olha para o sul-sudoeste e recebe os swells de sul e sudoeste. O terral é o vento de norte e nordeste. As ondas costumam ser menores e mais fáceis que as de Maresias e da Brava, o que faz de Boiçucanga um bom lugar para iniciantes.',
    'É uma praia movimentada no verão. Com mar grande, as correntes aparecem entre os bancos e perto do rio que deságua na praia.',
  ],
  'ber-itaguare': [
    'Itaguaré fica em Bertioga, na área do Parque Estadual Restinga de Bertioga, e é uma das praias mais preservadas do litoral paulista. O rio Itaguaré deságua num dos cantos, e a praia tem pouca construção.',
    'Olha para o sul-sudeste e recebe bem os swells de sul e sudeste. O terral é o vento de norte e noroeste. A saída do rio forma bancos de areia que mudam com o tempo e com as chuvas.',
    'A estrutura é pequena e a praia fica vazia fora da temporada. Atenção à correnteza na boca do rio, principalmente com a maré vazando, e respeite as regras do parque.',
  ],
  'gua-branca': [
    'A Praia Branca fica no extremo norte do Guarujá, perto da balsa para Bertioga, e só se chega por trilha. É uma praia rústica, com uma comunidade caiçara e cercada de mata atlântica.',
    'Olha para o sudeste e recebe swells de sul, sudeste e leste. O terral é o vento de noroeste. Por ser mais exposta que as praias vizinhas, costuma ter onda em dias de swell.',
    'A trilha leva cerca de meia hora e não há estrutura grande na praia. Respeite a comunidade local e leve o seu lixo de volta.',
  ],
  'fln-armacao': [
    'A Armação, no sul da Ilha de Santa Catarina, tem esse nome por causa da antiga armação baleeira que funcionou ali, e a igreja de Sant’Ana, do século 18, ainda fica junto à praia. É de lá que saem os barcos para a Ilha do Campeche.',
    'Olha para o leste e recebe swells de leste e sudeste. O terral é o vento de oeste. O canto sul, perto do Matadeiro, fica mais protegido do vento sul, e o resto da praia pega mais ondulação.',
    'A praia sofre com a erosão nas ressacas, e parte da orla tem pedras de contenção na beira. Escolha bem onde entrar e sair nos dias de mar grande.',
  ],
  'fln-morrodaspedras': [
    'O Morro das Pedras fica entre o Campeche e a Armação, no sul da Ilha de Santa Catarina, e leva o nome do morro de pedras que avança no mar. É uma das ondas mais fortes do sul da ilha.',
    'Olha para o leste-sudeste e recebe em cheio os swells de sul, sudeste e leste. O terral é o vento de oeste e noroeste. A onda quebra perto das pedras e com força, principalmente com as frentes frias.',
    'É um pico para quem tem experiência: as pedras e as correntes junto ao morro são perigosas com mar grande. Observe antes de entrar e não surfe sozinho.',
  ],
  'sfs-prainha': [
    'A Prainha fica na Ilha de São Francisco do Sul, no norte de Santa Catarina, e é a onda mais conhecida da região. Já recebeu muitos campeonatos e tem uma comunidade de surf forte.',
    'Olha para o leste-sudeste e recebe bem os swells de leste, sudeste e sul. O terral é o vento de oeste. É uma praia pequena, entre costões, e os cantos costumam ter as ondas mais bem formadas.',
    'O crowd local é forte nos melhores dias, e respeito à preferência é essencial. Com mar grande, as correntes junto aos costões são fortes.',
  ],
  'pdt-molhes': [
    'Os Molhes ficam na boca do rio Mampituba, na divisa entre Passo de Torres, em Santa Catarina, e Torres, no Rio Grande do Sul. A onda quebra junto aos molhes de pedra e é uma das mais conhecidas do extremo sul do Brasil.',
    'Olha para o sudeste e recebe bem os swells de sul, sudeste e leste. O terral é o vento de oeste e noroeste. Os molhes seguram a areia e formam bancos que deixam a onda mais organizada que no resto da praia.',
    'Fique longe das pedras dos molhes, principalmente com mar grande, e atenção à correnteza na boca do rio. O crowd é grande nos dias bons e na temporada de verão.',
  ],
  'rec-boaviagem': [
    'Boa Viagem é a principal praia de Recife, com uma linha de recifes que forma piscinas naturais na maré baixa. É também uma das áreas com mais incidentes com tubarão no Brasil.',
    'Por causa desses incidentes, um decreto estadual (nº 21.402/1999) proíbe o surf, o bodyboard e outras atividades aquáticas no trecho entre Olinda e o Cabo de Santo Agostinho, que inclui Boa Viagem, com exceção dos locais protegidos indicados pelo Corpo de Bombeiros. Mostramos a previsão do mar para quem acompanha as condições, mas ela não é um convite para surfar aqui.',
    'Para banho, siga as placas e as orientações dos salva-vidas: evite entrar com maré cheia, depois de chuva, fora da área dos recifes ou em águas mais fundas. Quem quer surfar em Pernambuco costuma ir para o litoral sul, como Maracaípe.',
  ],
  'ssa-farol': [
    'A praia do Farol da Barra fica junto ao Forte de Santo Antônio da Barra, onde está o farol mais famoso de Salvador, no encontro da Baía de Todos-os-Santos com o mar aberto. O pôr do sol visto do farol é um dos cartões-postais da cidade.',
    'A praia olha para o sul e só tem onda boa com swell de sul e sudoeste, que entra nas frentes frias, principalmente de abril a setembro. A onda quebra sobre fundo de pedra e areia, e a maré muda bastante o desenho.',
    'Há pedras em boa parte do fundo, então conheça os canais de entrada e use o leash. A praia é muito movimentada, e nos dias de mar calmo é dominada pelos banhistas.',
  ],
  'ssa-itapoa': [
    'Itapuã fica no norte da orla de Salvador, em volta do farol de Itapuã, e ficou famosa na música de Vinicius de Moraes e Toquinho. A praia tem recifes, coqueiros e barracas.',
    'A praia fica a oeste da ponta do farol, que a abriga em parte, e por isso olha mais para o sul-sudoeste que as vizinhas Stella Maris e Flamengo. Recebe melhor os swells de sul. A onda quebra sobre recifes e areia, e a maré é decisiva: na maré seca algumas partes ficam rasas demais. O vento alísio de leste e sudeste deixa as manhãs como a melhor hora.',
    'Conheça a posição dos recifes antes de entrar e use o leash. A praia é cheia de banhistas, principalmente nos fins de semana.',
  ],
  'msj-imbassai': [
    'Imbassaí fica em Mata de São João, entre a Praia do Forte e a Costa do Sauípe. O rio Imbassaí corre paralelo ao mar, separado dele por uma faixa de dunas e areia, e é um dos cartões-postais da vila.',
    'A praia olha para o leste-sudeste e recebe swells de sudeste e leste, mais fortes de abril a setembro. É um beach break de fundo de areia, e o vento alísio de leste e sudeste faz das manhãs a melhor hora.',
    'É uma praia mais tranquila que a Praia do Forte, com pouca estrutura na areia. Com mar grande, atenção às correntes de retorno e ao encontro do rio com o mar.',
  ],
  'cau-cumbuco': [
    'O Cumbuco, em Caucaia, a cerca de 30 km de Fortaleza, é um dos destinos de kitesurf mais famosos do mundo, com dunas, passeios de buggy e jangadas na praia. O surf divide o mar com o kite.',
    'Olha para o norte e tem as melhores ondas com os swells de norte, de dezembro a abril. O vento alísio de leste sopra forte quase o ano todo, principalmente à tarde e no segundo semestre, então surfe de manhã cedo.',
    'Quando o vento entra, a água fica cheia de kitesurfistas: mantenha distância das linhas. Fora da temporada de swell de norte, o mar costuma ficar pequeno e mexido.',
  ],
  'itc-itacarezinho': [
    'Itacarezinho é a praia mais longa da costa de Itacaré, com cerca de 4 km de areia, coqueiral e um rio que deságua no canto. Fica ao sul das praias da trilha, com acesso pela rodovia que liga Itacaré a Ilhéus.',
    'Olha para o leste-sudeste e recebe bem os swells de sul, sudeste e leste. O terral é o vento de oeste. Por ser longa e exposta, tem vários picos e costuma ter onda quando as praias perto da vila estão pequenas.',
    'A praia é mais vazia que as de Itacaré e tem pouca estrutura. Com mar grande, as correntes são fortes, então não entre sozinho.',
  ],
  'gua-pit-ilha': [
    'Pitangueiras é a praia central do Guarujá, junto à avenida e aos prédios do centro, e um dos picos de surf mais movimentados da Baixada Santista. A praia tem quatro picos principais: Sobre as Ondas, Canal, Ilha e Maluf. O pico da Ilha fica em frente à Ilha das Pitangueiras, que ajuda a organizar a ondulação.',
    'O fundo é de areia, com direitas e esquerdas. Funciona com swell de sul, sudeste e leste, a partir de menos de um metro, e aguenta até mais de dois metros. A maré não costuma atrapalhar.',
    'O acesso é fácil, a poucos minutos do centro, e por isso o crowd é grande nos dias de semana e muito grande nos fins de semana. As ondas são divertidas e servem para todos os níveis nos dias menores.',
  ],
}

/** Pico com texto próprio (pode ter anúncio). */
export const hasPicoText = (id: string) => (PICO_TEXTS[id]?.length ?? 0) > 0
