// Fatos de trajetória do Isaac para a página Sobre, o JSON-LD e o llms.txt.
//
// O PROFILE.md da Membrane continua sendo a autoridade sobre cargo, vínculo com
// a UFRJ e identidade pública. Este arquivo acrescenta o que o PROFILE.md não
// cobre (formação, identificadores acadêmicos, trajetória, publicações). A fonte
// é o Currículo Lattes público do Isaac, atualizado por ele em 23/12/2026
// (lattes.cnpq.br/7316333885330908). Uma linha só entra aqui com fonte. Ao mudar
// algo, a página, o JSON-LD e o llms.txt mudam juntos.
//
// Sem imports de `astro:*` nem `?raw`: os testes de tests/unit leem este módulo
// direto no Node.

export interface Identifier {
  /** Nome do registro, como aparece para o leitor e em `propertyID`. */
  name: string;
  value: string;
  url: string;
}

/** Os dois registros que o Lattes mostra no cabeçalho; o ORCID também está no GitHub. */
export const ACADEMIC_IDS: Identifier[] = [
  { name: 'ORCID', value: '0000-0002-4048-1561', url: 'https://orcid.org/0000-0002-4048-1561' },
  { name: 'Lattes', value: '7316333885330908', url: 'https://lattes.cnpq.br/7316333885330908' },
];

export const HOME_LOCATION = 'Rio de Janeiro, Brasil';

/** Lattes: português e inglês "bem" nas quatro habilidades; espanhol "razoavelmente". */
export const LANGUAGES = [
  { code: 'pt-BR', label: 'português' },
  { code: 'en', label: 'inglês' },
  { code: 'es', label: 'espanhol intermediário' },
] as const;

/** Nome completo e formas de citação do Lattes, para casar o site com registros acadêmicos. */
export const ALTERNATE_NAMES = ['idcesares', "Isaac D'Césares de Carvalho Lima", "D'CÉSARES, ISAAC", 'LIMA, I. D. C.'];

/**
 * Frase única de pesquisa: a ficha, o capítulo "Onde trabalho e o que investigo",
 * a página de pesquisa, o JSON-LD e o llms.txt repetem esta mesma linha. O Isaac
 * corrigiu em 23/12/2026: o mestrado segue só a linha do GreenRisk, de IA
 * explicável aplicada à verificação de impacto socioambiental. Ela vale mais que
 * as palavras-chave antigas do Lattes. Fica em nível público, sem detalhe interno.
 */
export const RESEARCH_LINE =
  'inteligência artificial explicável para verificar impacto socioambiental, como o risco de greenwashing em relatórios climáticos';
/** O que o Isaac começou a montar (palavras dele, 23/12/2026). Fica ao lado da pesquisa, sem virar linha do mestrado. */
export const BUILDING_NOW = 'sistemas multiagentes';

export const ADVISORS = 'Maria Luiza Machado Campos e coorientação de Sérgio Manuel Serra da Cruz';

export const TEACHING = 'Professor de Engenharia de Software no ensino superior, na Estácio';

/**
 * Temas do perfil inteiro, na ficha (como tags) e em `knowsAbout`. Escolhidos
 * pelo que aparece no Lattes, nos trabalhos do site e nas buscas que trazem
 * gente para cá, com o termo mais usado em português para cada um. O tom marca o
 * registro: humano (pedagogia), digital (tecnologia) ou passagem (os dois).
 */
export const TOPICS: { name: string; tone: 'human' | 'digital' | 'passage' }[] = [
  { name: 'IA na educação', tone: 'passage' },
  { name: 'Letramento de dados', tone: 'passage' },
  { name: 'Impacto socioambiental', tone: 'passage' },
  { name: 'Tecnologia educacional', tone: 'human' },
  { name: 'Aprendizagem criativa', tone: 'human' },
  { name: 'Educação maker e STEAM', tone: 'human' },
  { name: 'Ciência de dados', tone: 'digital' },
  { name: 'IA explicável', tone: 'digital' },
  { name: 'Sistemas multiagentes', tone: 'digital' },
  { name: 'Blockchain na educação', tone: 'digital' },
  { name: 'Engenharia de software', tone: 'digital' },
];

export type TrajectoryKind = 'formação' | 'trabalho' | 'rede';

export interface TrajectoryItem {
  /** Rótulo de tempo como o leitor vê. */
  when: string;
  kind: TrajectoryKind;
  title: string;
  place: string;
  /** Em andamento: o mestrado e os vínculos atuais. */
  current?: boolean;
  /** Formação concluída que vira `hasCredential` no JSON-LD. */
  credential?: 'Graduação' | 'Especialização' | 'Curso';
}

/** Ordem cronológica, como no Lattes (formação acadêmica e atuação profissional). */
export const TRAJECTORY: TrajectoryItem[] = [
  {
    when: '2013–2022',
    kind: 'trabalho',
    title: 'Analista de Tecnologias Educacionais',
    place: 'Polo Educacional Sesc',
  },
  {
    when: '2015–2018',
    kind: 'formação',
    title: 'Graduação em Análise e Desenvolvimento de Sistemas',
    place: 'Universidade Estácio de Sá',
    credential: 'Graduação',
  },
  {
    when: '2018',
    kind: 'formação',
    title: 'Planejamento, design e implementação de programas educacionais maker',
    place: 'Universidade de Stanford',
    credential: 'Curso',
  },
  {
    when: '2019–2020',
    kind: 'formação',
    title: 'Especialização em Inovação em Engenharia de Software',
    place: 'Universidade Federal do Rio de Janeiro (UFRJ)',
    credential: 'Especialização',
  },
  {
    when: 'desde 2022',
    kind: 'trabalho',
    title: 'Coordenador de Tecnologias Educacionais',
    place: 'Departamento Nacional do Sesc',
    current: true,
  },
  {
    when: '2023–2025',
    kind: 'trabalho',
    title: 'Professor tutor de tecnologia',
    place: 'Descomplica Faculdade Digital',
  },
  {
    when: 'desde 2024',
    kind: 'rede',
    title: 'Articulador do Núcleo Rio',
    place: 'Rede Brasileira de Aprendizagem Criativa',
    current: true,
  },
  {
    when: 'desde 2026',
    kind: 'trabalho',
    title: 'Professor de Engenharia de Software',
    place: 'Universidade Estácio de Sá',
    current: true,
  },
  {
    when: 'desde 2026',
    kind: 'formação',
    title: 'Mestrado no PPGI/UFRJ, em andamento',
    place: 'Programa de Pós-Graduação em Informática, UFRJ',
    current: true,
  },
];

/** Seleção da formação complementar do Lattes, da mais recente à mais antiga. */
export const COMPLEMENTARY_COURSES = [
  { title: 'IA Aplicada aos Negócios', place: 'Insper, 2026' },
  { title: 'AI for Business', place: 'Ibmec, 2026', lang: 'en' },
  { title: 'Innovation Leadership Program', place: 'The Hebrew University of Jerusalem, 2025', lang: 'en' },
  { title: 'Web3 Bootcamp', place: 'Chainlink, 2024', lang: 'en' },
  { title: 'Business Intelligence e Business Analytics', place: 'FGV, 2022' },
  { title: 'Transformação Digital', place: 'Fundação Dom Cabral, 2021' },
  { title: 'Analista de Machine Learning', place: 'IGTI, 2020' },
];

/** "Prêmios e títulos" e biografia do Lattes. */
export const CERTIFICATIONS = [
  { name: 'Microsoft Educator Trainer, 2023', lang: 'en' },
  { name: 'Google Professional Workspace Administrator, 2022', lang: 'en' },
  { name: 'Microsoft Innovative Educator, 2020', lang: 'en' },
  { name: 'Cisco Networking Academy Instructor, 2020', lang: 'en' },
  { name: 'Educador Inovador Google' },
];

export const NETWORK = [
  'Membro fundador do Herdeiros de Turing Hack Club, desde 2022.',
  'Organizei o International Girls in ICT Day no Polo Educacional Sesc, em 2022.',
  'Coordenei o projeto Líder Docente STEM 2030, da UNESCO no Brasil, em 2022.',
  'Trabalhei com educadores e estudantes em projetos alinhados à BNCC Computação e à Política Nacional de Educação Digital.',
  'Voluntário em projetos socioeducativos.',
];

/** "a, b e c", para listas em texto corrido. */
export const joinPt = (items: readonly string[]) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items.at(-1)}`;

export interface Publication {
  kind: 'artigo' | 'resumo';
  /** Autores como aparecem na citação, Isaac incluído. */
  authors: string;
  title: string;
  venue: string;
  year: number;
  doi?: string;
  /** Página do próprio site sobre o trabalho, quando existe. */
  href?: string;
  lang?: string;
  /** Referência copiada do Lattes, para o botão de citar. */
  reference: string;
}

/** Produção bibliográfica do Lattes: trabalhos completos e resumos em anais. */
export const PUBLICATIONS: Publication[] = [
  {
    kind: 'artigo',
    authors: "D'Césares, I.; Campos, M. L. M.; Cruz, S. M. S.",
    title: 'LearnChain: Building the next generation of the Knowledge-Based Economy',
    venue: 'II Colóquio em Blockchain e Web Descentralizada (CBlockchain 2024)',
    year: 2024,
    doi: '10.5753/cblockchain.2024.3113',
    href: '/work/learnchain-educacao-festival-ufrj-2024/',
    lang: 'en',
    reference:
      "D'CÉSARES, ISAAC; CAMPOS, MARIA LUIZA MACHADO; CRUZ, SÉRGIO MANUEL SERRA DA. LearnChain: Building the next generation of the Knowledge-Based Economy. In: Colóquio em Blockchain e Web Descentralizada, 2024, Brasil. Anais do II Colóquio em Blockchain e Web Descentralizada (CBlockchain 2024), 2024. p. 38. DOI: 10.5753/cblockchain.2024.3113.",
  },
  {
    kind: 'artigo',
    authors: "D'Césares, I.; Pimentel, C.",
    title: 'Clube de Matemática do Polo Educacional Sesc: uma implementação extracurricular da abordagem STEM',
    venue: 'II Congresso Mundial de Educação Sesc RJ: Essa Escola Chamada Vida, Rio de Janeiro',
    year: 2021,
    reference:
      "D'CÉSARES, ISAAC; PIMENTEL, CHARLES. Clube de Matemática do Polo Educacional Sesc: uma implementação extracurricular da abordagem STEM. In: II Congresso Mundial de Educação Sesc RJ: Essa Escola Chamada Vida, 2021, Rio de Janeiro.",
  },
  {
    kind: 'resumo',
    authors: "D'Césares, I.; Pimentel, C.",
    title: 'Clube de STEM + IA',
    venue: 'Painel Rede.S, Ensino Híbrido e os novos caminhos da Educação, v. 2, Rio de Janeiro',
    year: 2021,
    href: '/dev/#project-clube-stem-ia',
    reference:
      "D'CÉSARES, ISAAC; PIMENTEL, CHARLES. Clube de STEM + IA. In: Painel Rede.S, 2021, Rio de Janeiro. Ensino Híbrido e os novos caminhos da Educação, 2021. v. 2. p. 1-90.",
  },
  {
    kind: 'artigo',
    authors: "Ceotto, P.; D'Césares, I.; Laranja, F.",
    title: 'Active Learning',
    venue: 'FabLearn 2019, Nova York. Proceedings of FabLearn 2019',
    year: 2019,
    doi: '10.1145/3311890.3311899',
    lang: 'en',
    reference:
      "CEOTTO, PAULO; D'CÉSARES, ISAAC; LARANJA, FELIPE. Active Learning. In: FabLearn 2019, 2019, New York. Proceedings of FabLearn 2019 on - FL2019, 2019. p. 65. DOI: 10.1145/3311890.3311899.",
  },
];

export interface ResearchFront {
  /** Âncora estável em /research/. */
  id: string;
  name: string;
  /** O que a frente investiga ou constrói, em uma ou duas frases. */
  summary: string;
  /** Onde ela acontece e com quem. */
  context: string;
  status: 'Em andamento' | 'Coordenação' | 'Exploração';
  tone: 'human' | 'digital' | 'passage';
  /** Trabalhos do site que contam o caminho até aqui. */
  related?: { label: string; href: string }[];
}

/**
 * Pesquisas ativas, para /research/. Só entra o que é público e que o Isaac quer
 * mostrar (pedido dele em 23/12/2026: "manter também a discrição"). O mestrado
 * aparece pela linha pública do GreenRisk, sem nome de arquitetura, plano ou
 * resultado ainda não publicado. O Minerv@s Digitais tem perfil público
 * (instagram.com/minervasdigitaisufrj, listado pelo Meninas Digitais da SBC).
 * Fonte do que está ativo: o banco Projects da base de contexto dele no Notion.
 */
export const RESEARCH_FRONTS: ResearchFront[] = [
  {
    id: 'mestrado',
    name: 'IA explicável e impacto socioambiental',
    summary:
      'Investigo como a inteligência artificial explicável pode ajudar a verificar promessas de impacto socioambiental, com evidência que outras pessoas consigam conferir. O GreenRisk, que estima o risco de greenwashing em relatórios climáticos, é o primeiro instrumento dessa linha.',
    context: `Mestrado em Ciência da Computação no PPGI/UFRJ, com orientação de ${ADVISORS}`,
    status: 'Em andamento',
    tone: 'passage',
    related: [
      { label: 'GreenRisk, artigo e código', href: '/dev/#project-greenrisk' },
      { label: 'Palestra sobre ReFi', href: '/work/refi-transformando-financas-para-um-futuro-sustentavel/' },
    ],
  },
  {
    id: 'minervas-blockchain',
    name: 'Minerv@s Digitais, frente de Blockchain',
    summary:
      'Coordeno a frente de Blockchain do Minerv@s Digitais, projeto de extensão da UFRJ. Estudamos a tecnologia e construímos projetos com ela.',
    context: 'Extensão universitária na UFRJ',
    status: 'Coordenação',
    tone: 'human',
    related: [{ label: 'Minerv@s Digitais no Instagram', href: 'https://www.instagram.com/minervasdigitaisufrj/' }],
  },
  {
    id: 'sistemas-multiagentes',
    name: 'Sistemas multiagentes',
    summary:
      'Comecei a montar sistemas em que vários agentes de IA dividem tarefas entre si e trabalham sobre um contexto compartilhado.',
    context: 'Projeto pessoal, fora do mestrado',
    status: 'Exploração',
    tone: 'digital',
  },
];

export interface Presentation {
  year: number;
  title: string;
  /** Natureza como o Lattes registra. */
  kind: 'Congresso' | 'Conferência ou palestra' | 'Simpósio' | 'Outra';
  coauthors?: string;
  href?: string;
}

/** Apresentações de trabalho do Lattes, da mais recente à mais antiga. */
export const PRESENTATIONS: Presentation[] = [
  { year: 2026, title: 'ReFi: Transformando Finanças para um Futuro Sustentável', kind: 'Outra', href: '/work/refi-transformando-financas-para-um-futuro-sustentavel/' },
  { year: 2025, title: 'Aprendizagem Criativa para o Impacto Social', kind: 'Congresso', coauthors: 'com C. R. A. Machado' },
  { year: 2025, title: 'Web3 para um Futuro Sustentável: Modelos de Negócio Descentralizados e Equitativos', kind: 'Conferência ou palestra', coauthors: 'com M. L. M. Campos e S. M. S. Cruz' },
  { year: 2024, title: 'A utilização da inteligência artificial (IA) na construção do saber em escolas de governo', kind: 'Conferência ou palestra' },
  { year: 2024, title: 'A inteligência artificial como instrumento de ensino', kind: 'Outra' },
  { year: 2024, title: 'Design Thinking e Inteligência Artificial aplicadas à inclusão', kind: 'Conferência ou palestra' },
  { year: 2024, title: 'Learnchain: Educação Descentralizada', kind: 'Conferência ou palestra', href: '/work/learnchain-educacao-festival-ufrj-2024/' },
  { year: 2024, title: 'Blockchain na Educação: Potencialidades e Desafios para o Futuro do Ensino', kind: 'Congresso' },
  { year: 2024, title: 'Habilidades Digitais e a Inteligência Artificial na Educação', kind: 'Simpósio', href: '/work/habilidades-digitais-e-ia-na-educacao/' },
  { year: 2023, title: 'Máquinas podem pensar? Como a inteligência artificial está mudando a maneira como pensamos sobre a criatividade', kind: 'Congresso' },
  { year: 2023, title: 'Como a Inteligência Artificial está mudando a maneira como pensamos sobre a criatividade', kind: 'Conferência ou palestra' },
  { year: 2021, title: 'Oficina Arduíno, IoT e IA: protótipos inteligentes e reativos, Arduino Day Rio de Janeiro', kind: 'Conferência ou palestra', href: '/dev/#project-arduino-iot-ia' },
  { year: 2021, title: 'Matemática e Robótica: uma investigação realizada por meio de um programa de iniciação científica na educação básica', kind: 'Congresso' },
  { year: 2021, title: 'A implementação de ações virtuais extracurriculares: os clubes de matemática do Polo Educacional Sesc', kind: 'Congresso', coauthors: 'com C. Pimentel' },
];

/** Programas de computador sem registro, do Lattes, com o card de cada um em /dev/. */
export const SOFTWARE = [
  { year: 2026, name: 'GreenRisk', note: 'Pontuação explicável de risco de greenwashing em relatórios climáticos', href: '/dev/#project-greenrisk' },
  { year: 2026, name: 'The Membrane Palette', note: 'Design system que dá forma a este site', href: '/dev/#project-membrane-design-system' },
  { year: 2026, name: 'Padline', note: 'Blocos de texto colaborativos em Markdown, abertos por um endereço', href: '/dev/#project-padline' },
  { year: 2024, name: 'Base64 Encoder/Decoder', note: 'Ferramenta web para codificar e decodificar Base64', href: '/dev/#project-base64-encoder-decoder' },
  { year: 2020, name: 'Sistema de Sorteio Eletrônico', note: 'Sorteio web reproduzível para distribuir vagas', href: '/dev/#project-sistema-de-sorteio' },
];

/**
 * "Onde já falei", do mais recente ao mais antigo. Com `slug`, o título vem do
 * trabalho em /work/; sem ele, do Lattes. O local vem da descrição ou do Lattes.
 */
export const SELECTED_TALKS: { slug?: string; title?: string; venue: string; year?: number }[] = [
  { slug: 'refi-transformando-financas-para-um-futuro-sustentavel', venue: '8ª Semana da Computação da UFRJ' },
  { slug: 'aprendizagem-criativa-3-encontro-educadores-firjan', venue: 'Encontro de Educadores do Século XXI, Casa Firjan' },
  {
    title: 'Navigating the Future: The Impact of AI on Education',
    venue: 'WLSA Global Educators Conference, como convidado',
    year: 2024,
  },
  { slug: 'impacto-da-blockchain-na-educacao', venue: 'Congresso do Senac Pernambuco' },
  { slug: 'learnchain-educacao-festival-ufrj-2024', venue: 'Festival do Conhecimento da UFRJ' },
];

/**
 * Bios curtas aprovadas, copiadas sem edição de design-system/PROFILE.md
 * ("Approved bio building blocks"). O teste profile-seo confere a cópia.
 */
export const BIOS = {
  'pt-BR':
    "Isaac D'Césares é pesquisador, educador e desenvolvedor, mestrando em Ciência da Computação no PPGI/UFRJ. Atua como Coordenador de Tecnologias Educacionais, Departamento Nacional do Sesc, na interseção entre educação, tecnologia, inteligência artificial, transformação digital e desenvolvimento de software.",
  en: "Isaac D'Césares is a researcher, educator and developer, and a master's student in Computer Science at PPGI/UFRJ. He works as Educational Technology Coordinator, Sesc National Department, across education technology, AI, digital transformation and software development.",
} as const;

/** Última revisão humana da ficha: vira `dateModified` do ProfilePage e aparece na página. */
export const PROFILE_REVIEWED = { iso: '2026-12-23', label: 'dezembro de 2026, a partir do Lattes' } as const;
