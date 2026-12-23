// Fatos de trajetória do Isaac para a página Sobre, o JSON-LD e o llms.txt.
//
// O PROFILE.md da Membrane continua sendo a autoridade sobre cargo, vínculo com
// a UFRJ e identidade pública. Este arquivo acrescenta o que o PROFILE.md não
// cobre (formação, identificadores acadêmicos, trajetória), tirado do currículo
// do Isaac (nov/2024), do perfil público do GitHub e dos textos do próprio site.
// Uma linha só entra aqui com fonte. Ao mudar algo, a página, o JSON-LD e o
// llms.txt mudam juntos.
//
// Sem imports de `astro:*` nem `?raw`: os testes de tests/unit leem este módulo
// direto no Node.

export interface Identifier {
  /** Nome do registro, como aparece para o leitor e em `propertyID`. */
  name: string;
  value: string;
  url: string;
}

/** ORCID declarado no perfil público do GitHub; Lattes no currículo e no material do LearnChain. */
export const ACADEMIC_IDS: Identifier[] = [
  { name: 'ORCID', value: '0000-0002-4048-1561', url: 'https://orcid.org/0000-0002-4048-1561' },
  { name: 'Lattes', value: '7316333885330908', url: 'https://lattes.cnpq.br/7316333885330908' },
];

export const HOME_LOCATION = 'Rio de Janeiro, Brasil';

export const LANGUAGES = [
  { code: 'pt-BR', label: 'português' },
  { code: 'en', label: 'inglês' },
] as const;

/** Mesma formulação do capítulo "Onde trabalho e o que investigo". */
export const RESEARCH_LINE = 'inteligência artificial, blockchain e ciência de dados';
export const ADVISORS = 'Maria Luiza Campos e Sergio Serra da Cruz';

export const TEACHING = 'Professor do ensino superior em computação, na Estácio';

/** Temas que aparecem na ficha e em `knowsAbout`. */
export const TOPICS = [
  'Inteligência Artificial na Educação',
  'Blockchain Educacional',
  'Ciência de Dados',
  'Aprendizagem Criativa',
  'Tecnologia Educacional',
  'Transformação Digital',
  'Desenvolvimento de Software',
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

/** Ordem cronológica. Datas do currículo de nov/2024; Insper pelo post de dez/2026. */
export const TRAJECTORY: TrajectoryItem[] = [
  {
    when: '2015–2018',
    kind: 'formação',
    title: 'Graduação em Análise e Desenvolvimento de Sistemas',
    place: 'Universidade Estácio de Sá',
    credential: 'Graduação',
  },
  {
    when: '2016–2022',
    kind: 'trabalho',
    title: 'Analista de Tecnologias Educacionais e Inovação',
    place: 'Polo Educacional Sesc',
  },
  {
    when: '2018',
    kind: 'formação',
    title: 'Programas educacionais maker, com a abordagem FabLearn',
    place: 'Universidade de Stanford',
    credential: 'Curso',
  },
  {
    when: '2019–2021',
    kind: 'formação',
    title: 'MBA em Engenharia de Software',
    place: 'Universidade Federal do Rio de Janeiro (UFRJ)',
    credential: 'Especialização',
  },
  {
    when: '2021',
    kind: 'formação',
    title: 'Especialização em Ciência de Dados',
    place: 'PUC-Rio',
    credential: 'Especialização',
  },
  {
    when: '2021',
    kind: 'formação',
    title: 'Especialização em Transformação Digital',
    place: 'Fundação Dom Cabral',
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
    when: 'desde 2023',
    kind: 'trabalho',
    title: 'Professor do ensino superior em computação',
    place: 'Hoje na Estácio',
    current: true,
  },
  {
    when: 'desde 2024',
    kind: 'rede',
    title: 'Articulador do Núcleo Rio',
    place: 'Rede Brasileira de Aprendizagem Criativa',
    current: true,
  },
  {
    when: '2026',
    kind: 'formação',
    title: 'IA Aplicada aos Negócios, educação executiva',
    place: 'Insper',
    credential: 'Curso',
  },
  {
    when: 'agora',
    kind: 'formação',
    title: 'Mestrado em Ciência da Computação, em andamento',
    place: 'PPGI/UFRJ',
    current: true,
  },
];

export const COMPLEMENTARY_COURSES = [
  { title: 'Innovation Leadership', place: 'The Hebrew University of Jerusalem', lang: 'en' },
  { title: 'Business Intelligence e Business Analytics', place: 'FGV, 2022' },
  { title: 'Novas Tecnologias para Novas Pedagogias', place: 'PUCRS, 2021' },
];

export const CERTIFICATIONS = [
  { name: 'Educador Inovador Google' },
  { name: 'Microsoft Innovative Educator', lang: 'en' },
  { name: 'Instrutor Cisco Networking Academy' },
  { name: 'Google Workspace Administrator', lang: 'en' },
];

export const NETWORK = [
  'Membro fundador do Herdeiros de Turing Hack Club, desde 2022.',
  'Voluntário em projetos socioeducativos.',
  'Trabalhei com educadores e estudantes em projetos alinhados à BNCC Computação e à Política Nacional de Educação Digital.',
];

/** Trabalhos do /work/ que entram em "Onde já falei", do mais recente ao mais antigo. O local vem da descrição de cada um. */
export const SELECTED_TALKS = [
  { slug: 'refi-transformando-financas-para-um-futuro-sustentavel', venue: '8ª Semana da Computação da UFRJ' },
  { slug: 'aprendizagem-criativa-3-encontro-educadores-firjan', venue: 'Encontro de Educadores do Século XXI, Casa Firjan' },
  { slug: 'impacto-da-blockchain-na-educacao', venue: 'Congresso do Senac Pernambuco' },
  { slug: 'learnchain-educacao-festival-ufrj-2024', venue: 'Festival do Conhecimento da UFRJ' },
  { slug: 'aumentar-produtividade-com-ia-40', venue: 'Aula inaugural 2024.1, Descomplica' },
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
export const PROFILE_REVIEWED = { iso: '2026-12-23', label: 'dezembro de 2026' } as const;
