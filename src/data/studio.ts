export interface GameStat {
  value: string;
  label: string;
  detail: string;
}

export interface GameTab {
  id: string;
  label: string;
  code: string;
  headline: string;
  body: string;
  highlights: string[];
}

export interface GalleryFrame {
  id: string;
  label: string;
  code: string;
  caption: string;
  src?: string;
  isLiveCover?: boolean;
  pixelated?: boolean;
}

export interface StudioPillar {
  index: string;
  code: string;
  title: string;
  description: string;
}

export interface CassetteTrack {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  bpm: number;
  notes: number[];
  bass: number[];
  wave: OscillatorType;
}

export const STUDIO_CONTACT = {
  email: 'flaviojmendes@gmail.com',
  location: 'BRASÍLIA · DF · BRASIL',
  coords: '15°47′S 47°52′W',
  version: 'VER 2.0.26',
  links: [
    { label: 'GitHub', handle: '@flaviojmendes', href: 'https://github.com/flaviojmendes' },
    { label: 'LinkedIn', handle: '/in/flaviojmendes', href: 'https://linkedin.com/in/flaviojmendes' },
    { label: 'X / Twitter', handle: '@flaviojmendes', href: 'https://x.com/flaviojmendes' },
    { label: 'YouTube', handle: '@flaviojmendes', href: 'https://youtube.com/@flaviojmendes' },
  ],
};

export const ENTRE_QUADRAS = {
  id: 'entrequadras',
  channel: 'CH-01',
  code: 'KAT-001',
  name: 'ENTRE QUADRAS',
  tagline: 'Brasília inteira em mundo aberto — do Bloco A da AOS 2 ao helicóptero da Federal.',
  genre: 'MUNDO ABERTO 3D · CORRIDA & HISTÓRIA',
  status: 'JOGÁVEL NO NAVEGADOR',
  url: 'https://turbo-vale.vercel.app',
  badges: ['WEBGL 3D', 'OFFLINE PWA', 'VOZES PT-BR', '60–120 FPS'],
  stats: [
    { value: '128 km²', label: 'Mapa real de Brasília', detail: 'Plano Piloto, Octogonais, Sudoeste, Cruzeiro e 29 km² de Lago Paranoá' },
    { value: '25.800+', label: 'Prédios georreferenciados', detail: 'SEDUH-DF + OpenStreetMap + cores de satélite CBERS-4A (INPE)' },
    { value: '122 mil', label: 'Árvores individuais', detail: 'Copas posicionadas por mapa de altura orbital Meta & WRI' },
    { value: '68 + 8', label: 'Missões e circuitos', detail: 'História falada em 10 páginas + 8 pistas oficiais com relevo Copernicus' },
  ] as GameStat[],
  views: [
    {
      id: 'cover',
      code: 'CAM-01',
      label: 'Capa 3D',
      caption: 'AOS 02 ao entardecer — arte em 3 camadas gerada no próprio motor do jogo (mova o cursor).',
      isLiveCover: true,
    },
    {
      id: 'aos02',
      code: 'MAP-02',
      label: 'AOS 02 · Magister',
      caption: 'Os sete blocos em Y da Octogonal 2 com pilotis abertos, parquinhos e quadras esportivas.',
      src: '/assets/entrequadras/aos02.jpg',
    },
    {
      id: 'octogonal',
      code: 'TRK-03',
      label: 'Circuito Octogonal',
      caption: 'Volta de 1,96 km contornando o Terraço Shopping e o anel residencial da AOS 02.',
      src: '/assets/entrequadras/circuit-octogonal.jpg',
    },
    {
      id: 'lagosul',
      code: 'TRK-04',
      label: 'Lago Sul · Pontes',
      caption: 'Cruzando o Lago Paranoá pelas pontes JK e Costa e Silva, com 33 m de variação real de relevo.',
      src: '/assets/entrequadras/circuit-lagosul.jpg',
    },
    {
      id: 'autodromo',
      code: 'TRK-05',
      label: 'Autódromo Nelson Piquet',
      caption: 'Traçado completo do Autódromo Internacional de Brasília, com boxes, brita e torre.',
      src: '/assets/entrequadras/circuit-autodromo.jpg',
    },
    {
      id: 'parque',
      code: 'TRK-06',
      label: 'Parque da Cidade',
      caption: 'Anel viário da SRPS passando por Nicolândia, Ana Lídia, Praça das Fontes e Carrera Kart.',
      src: '/assets/entrequadras/circuit-parque.jpg',
    },
  ] as GalleryFrame[],
  tabs: [
    {
      id: 'cidade',
      code: '01',
      label: 'A Cidade',
      headline: 'Arquitetura viva de verdade — sob pilotis, em dois pisos e sobre o lago.',
      body: 'Você acorda no seu quarto no Bloco A da AOS 2 e sai a pé, de patins, bicicleta, carro ou barco por 1.794 km de vias reais. Mais de 2.600 blocos têm pilotis abertos para atravessar entre colunas; Rodoviária, Torre de TV e 14 shoppings são exploráveis por dentro.',
      highlights: [
        'Câmera alternável na hora (tecla V): visão superior clássica ou terceira pessoa atrás do personagem',
        'Relevo real de 1 m da Terracap/SEDUH — do alto do Eixo (1.173 m) à beira do Lago Paranoá',
        'Trânsito com 23 modelos próprios, faixas de pedestre respeitadas e 500+ lojas funcionais',
        'Celular estilo Android no bolso: chame Octotáxi no Uátsapp ou peça entregas no MercadoBife',
      ],
    },
    {
      id: 'liga',
      code: '02',
      label: 'Liga das Quadras',
      headline: 'Oito circuitos georreferenciados e seis carros com personalidade própria.',
      body: 'Depois de tirar a CNH com o Seu Aldo e passar na prova da Dona Norma, o Bochecha abre a Liga das Quadras: provas em Brasília, Cidade de Goiás e Pirenópolis — onde o calçamento de pedra muda aderência, som e desgaste de pneu.',
      highlights: [
        '6 pilotos e máquinas: Escort do Bochecha, Blazer do Beavis, Chevette do Ricardo, Golf, Uno Mille e Gol AP',
        'Suspensão independente por roda, transferência de peso na curva e subida real de meio-fio',
        'Paralelepípedos físicos em Goiás Velho e Pirenópolis com 18% menos aderência e vibração',
        'Bots com estilos distintos, fantasmas de volta e recordes salvos localmente no navegador',
      ],
    },
    {
      id: 'historia',
      code: '03',
      label: 'História & Fuga',
      headline: 'Dez páginas faladas, rixa entre quadras e cinco estrelas de perseguição.',
      body: 'De magrelo do Bloco A a lenda das superquadras: treine Força, Fôlego, Velocidade, Mira e Direção; enfrente a invasão da Octogonal 1 ao lado da Turma da 2 e investigue o misterioso Item 24 do Plano Piloto — até a Federal descer de helicóptero.',
      highlights: [
        'PMDF, PCDF e Polícia Federal de helicóptero com holofote noturno que perde visão sob pilotis',
        'Passa pela Vila Amaury submersa, seca com ipês floridos, Eixão do Lazer e 21 de abril na Esplanada',
        '13 bicos remunerados (do táxi ao barco de pesca), 40 candanguinhos e minigame de guitarra',
        'Arquivo autônomo completo com vozes sintetizadas em PT-BR e zero instalação',
      ],
    },
  ] as GameTab[],
};

export const PIXEL_GAIA = {
  id: 'pixelgaia',
  channel: 'CH-02',
  code: 'KAT-002',
  name: 'PIXELGAIA',
  tagline: 'Você tem 30 segundos. Eles têm 4 bilhões de anos. Um simulador planetário vivo em 16-bit.',
  genre: 'GOD GAME · SIMULADOR PLANETÁRIO 16-BIT',
  status: 'V1.0 · ALÉM DAS ESTRELAS',
  url: 'https://pixelgaia.vercel.app',
  badges: ['CANVAS 2D', 'WEB AUDIO 8-BIT', 'ARQUIVO ÚNICO', 'MOBILE-FIRST'],
  stats: [
    { value: '39', label: 'Traços planetários', detail: 'De mundos oceânicos e luas duplas a planetas travados em noite eterna' },
    { value: '49', label: 'Espécies no Álbum', detail: '21 planos corporais procedurais, laboratório de DNA e Árvore da Vida' },
    { value: '23', label: 'Combos de poderes', detail: 'Raio em cidades, sol em nuvens de chuva, monólitos e revelações' },
    { value: '15', label: 'Destinos finais', detail: '17 leis do mundo, 25 profecias, 6 desafios + Desafio Diário global' },
  ] as GameStat[],
  eras: [
    {
      id: 'keyart',
      code: 'ERA 00',
      label: 'PixelGaia',
      caption: 'O tempo está nas suas mãos — molde continentes, semeie vida e guie civilizações até as estrelas.',
      src: '/assets/pixelgaia/keyart.jpg',
    },
    {
      id: 'primordial',
      code: 'ERA 01',
      label: 'Mar Primitivo',
      caption: 'O oceano desperta: correntes térmicas, plâncton bioluminescente e os primeiros organismos aquáticos.',
      src: '/assets/pixelgaia/primordial.jpg',
      pixelated: true,
    },
    {
      id: 'fauna',
      code: 'ERA 02',
      label: 'Fauna Terrestre',
      caption: 'Radiação adaptativa: herbívoros e predadores evoluem com 21 planos corporais e faixas climáticas próprias.',
      src: '/assets/pixelgaia/fauna.jpg',
      pixelated: true,
    },
    {
      id: 'civilization',
      code: 'ERA 03',
      label: 'Civilização',
      caption: 'Cidades vivas com andaimes, guindastes, estradas e arquiteturas culturais — pacíficas, bélicas ou místicas.',
      src: '/assets/pixelgaia/civilization.jpg',
      pixelated: true,
    },
    {
      id: 'megacity',
      code: 'ERA 04',
      label: 'Megalópole',
      caption: 'Impérios gerenciam ciência, diplomacia, monumentos, frotas de transporte e rivalidades históricas.',
      src: '/assets/pixelgaia/megacity.jpg',
      pixelated: true,
    },
    {
      id: 'space-age',
      code: 'ERA 05',
      label: 'Além das Estrelas',
      caption: 'Foguetes partem rumo a Marte, Europa, Titã e novos sistemas solares — construa a Arca para o Êxodo Estelar.',
      src: '/assets/pixelgaia/space-age.jpg',
    },
    {
      id: 'planets',
      code: 'ATLAS',
      label: 'Sistema Solar',
      caption: 'Escolha Terra, Marte, Vênus, Europa, Titã ou gere um planeta inédito com leis e profecias únicas.',
      src: '/assets/pixelgaia/live-picker.jpg',
    },
  ] as GalleryFrame[],
  tabs: [
    {
      id: 'planeta',
      code: '01',
      label: 'Planeta Vivo',
      headline: 'Autômato climático, placas tectônicas, erosão e loops reais de feedback.',
      body: 'Inspirado por SimEarth e WorldBox, cada planeta simula elevação, temperatura, umidade, rios que escavam sedimentos e correntes oceânicas. Vulcões aquecem o globo, florestas resfriam a atmosfera e poeira de meteoros dispara invernos nucleares.',
      highlights: [
        'Zoom fluido de até 16x: do mapa orbital às sprites procedurais detalhadas de cada criatura',
        'Modo Fé (poderes alimentados por templos e descobertas) ou Modo Livre ilimitado',
        'Memórias de Gaia: volte no tempo pelos últimos 100 quadros e crie universos paralelos em checkpoints',
        'Ciclo dia e noite dinâmico com janelas iluminadas nas cidades e auroras polares',
      ],
    },
    {
      id: 'vida',
      code: '02',
      label: 'Evolução & Impérios',
      headline: 'Árvore da Vida interativa, laboratório genético e geopolítica emergente.',
      body: 'Acompanhe linhagens inteiras — de peixes e saurópodes a humanoides que herdam chifres, antenas ou asas dos ancestrais. Edite DNA no laboratório, observe monólitos carregando revelações e assista impérios erguerem pirâmides e torres.',
      highlights: [
        'Impérios com 5 culturas (pacífica, bélica, mercantil, científica e mística), alianças, embargos e tréguas',
        'Arquivo completo de espécies vivas e extintas com causa da última morte e picos populacionais',
        'Rivalidades históricas com heróis lendários e Livro dos Mundos que registra seus 15 destinos finais',
        'Síntese sonora 8-bit via Web Audio API e zero dependências externas',
      ],
    },
    {
      id: 'espaco',
      code: '03',
      label: 'Além das Estrelas',
      headline: 'Colonização espacial, terraformação e seis cenários de desafio.',
      body: 'Quando uma civilização atinge maturidade científica, lança foguetes para colonizar outros mundos levando cultura, governo e tecnologia. Opere espelhos orbitais, enfrente a Sexta Extinção ou dispute a sequência do Desafio Diário.',
      highlights: [
        'Colônias em Marte, Europa e Titã com vida nativa exótica e gestão de energia da frota',
        '6 Desafios dedicados: Marte Verde, Última Esperança, Mundo Pacífico, Dilúvio, Deus Ausente e Sexta Extinção',
        'Relíquias desbloqueadas na Era Espacial que alteram as regras do próximo planeta',
        'Controles mobile-first (pinça, uma mão, onboarding interativo) e salvamento local em IndexedDB',
      ],
    },
  ] as GameTab[],
};

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    index: '01',
    code: 'SYS // ZERO-FRICTION',
    title: 'Clique e jogue — sem loja, sem 80 GB',
    description:
      'Acreditamos que jogos profundos devem abrir em um link. Empacotamos mundos inteiros, áudio e física para rodar instantaneamente no navegador — online ou offline, no celular ou no PC.',
  },
  {
    index: '02',
    code: 'SYS // REAL-SIM',
    title: 'Simulação de verdade sob o capô',
    description:
      'Não fazemos cenários de papelão. Usamos dados de satélite CBERS-4A, relevo orbital Copernicus, correntes oceânicas, cadeias alimentares e física de suspensão para criar sistemas que surpreendem.',
  },
  {
    index: '03',
    code: 'SYS // CRT-SOUL',
    title: 'Caráter tátil, som próprio e 60 fps',
    description:
      'Cada título nasce com linguagem própria — das superquadras ao entardecer em 3D estilizado ao pixel art 16-bit de alta densidade — sempre com interface afiada e resposta imediata.',
  },
  {
    index: '04',
    code: 'SYS // INDIE-CRAFT',
    title: 'Engenharia artesanal feita no Brasil',
    description:
      'Nascido em Brasília, o Katode Studio une código sob medida, shaders escritos à mão e cultura local com ambição universal. Menos ruído, mais voltagem criativa.',
  },
];

export const CASSETTE_TRACKS: CassetteTrack[] = [
  {
    id: 0,
    code: 'SIDE A · 01',
    title: 'SINAL DE BRASÍLIA',
    subtitle: 'Arpejo analógico quente · 108 BPM',
    bpm: 108,
    notes: [220, 261.63, 329.63, 392, 329.63, 293.66, 329.63, 440],
    bass: [110, 110, 87.31, 87.31, 98, 98, 82.41, 82.41],
    wave: 'sawtooth',
  },
  {
    id: 1,
    code: 'SIDE A · 02',
    title: 'PULSO DE GAIA',
    subtitle: 'Chiptune orbital 8-bit · 122 BPM',
    bpm: 122,
    notes: [293.66, 349.23, 440, 523.25, 587.33, 523.25, 440, 392],
    bass: [146.83, 146.83, 116.54, 116.54, 130.81, 130.81, 110, 110],
    wave: 'square',
  },
  {
    id: 2,
    code: 'SIDE B · 03',
    title: '100M VOLTAGE',
    subtitle: 'Oscilador catódico industrial · 96 BPM',
    bpm: 96,
    notes: [164.81, 196, 246.94, 293.66, 246.94, 196, 220, 164.81],
    bass: [82.41, 82.41, 65.41, 65.41, 73.42, 73.42, 61.74, 82.41],
    wave: 'triangle',
  },
];
