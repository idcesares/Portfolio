import { SOCIAL_LINKS } from '../utils/seo';
import type { MembraneArtwork } from '../utils/membrane-artwork';

export interface TechItem {
	name: string;
}

export type DevProjectCategory =
	| 'creative'
	| 'product'
	| 'system'
	| 'research'
	| 'education'
	| 'experiment';

export type DevProjectStatus =
	| 'live'
	| 'development'
	| 'published'
	| 'reference'
	| 'archived';

export type DevProjectArtwork = MembraneArtwork;

export interface DevProject {
	id: string;
	title: string;
	description: string;
	longDescription?: string;
	img?: string;
	imgAlt?: string;
	artwork?: DevProjectArtwork;
	techStack: TechItem[];
	demoUrl?: string;
	repoUrl?: string;
	primaryActionLabel?: string;
	repoActionLabel?: string;
	availability?: string;
	status: DevProjectStatus;
	category: DevProjectCategory;
	featuredQuestion?: string;
	year: number;
}

export interface ProjectCategoryMeta {
	id: DevProjectCategory;
	title: string;
	description: string;
}

export const projectCategories: ProjectCategoryMeta[] = [
	{
		id: 'creative',
		title: 'Área criativa',
		description: 'Projetos de arte e criação visual.',
	},
	{
		id: 'product',
		title: 'Produtos e ferramentas',
		description:
			'Coisas que começaram com uma fricção concreta e terminaram como software que alguém pode abrir e usar.',
	},
	{
		id: 'system',
		title: 'Sistemas e métodos',
		description:
			'Infraestruturas para dar coerência ao que costuma ficar disperso: memória, identidade visual, escrita e decisão.',
	},
	{
		id: 'research',
		title: 'Pesquisa que vira sistema',
		description:
			'Hipóteses que não ficaram apenas no texto: ganharam regras, dados, interfaces e uma trilha que outras pessoas podem examinar.',
	},
	{
		id: 'education',
		title: 'Aprender construindo',
		description:
			'Notebooks, protótipos e acervos feitos para aproximar ideias técnicas de estudantes, educadores e comunidades.',
	},
	{
		id: 'experiment',
		title: 'Playground',
		description:
			'Projetos menores, provas de conceito e algumas ideias que simplesmente precisavam existir para eu descobrir aonde levavam.',
	},
];

export const categoryLabels: Record<DevProjectCategory, string> = {
	creative: 'Arte',
	product: 'Produto',
	system: 'Sistema',
	research: 'Pesquisa',
	education: 'Educação',
	experiment: 'Experimento',
};

export const categoryArtwork: Record<DevProjectCategory, DevProjectArtwork> = {
	creative: 'confluence',
	product: 'passage',
	system: 'confluence',
	research: 'field-notes',
	education: 'learning-loop',
	experiment: 'learning-loop',
};

export const statusLabels: Record<DevProjectStatus, string> = {
	live: 'Online',
	development: 'Em construção',
	published: 'Publicado',
	reference: 'Acervo',
	archived: 'Arquivado',
};

/** Membrane badge tone per status: the dot and label share a gate-checked pair. */
export const statusTones: Record<DevProjectStatus, 'success' | 'warning' | 'human' | 'digital' | undefined> = {
	live: 'success',
	development: 'warning',
	published: 'human',
	reference: 'digital',
	archived: undefined,
};

export const artProject = {
	id: 'art',
	title: "Fotografias de Isaac D'Césares",
	description:
		'Na série sobre a Saúde, no Rio de Janeiro, fotografei as ruas do bairro e a roda de samba do Largo da Prainha. Em art.dcesares.dev, você pode explorar as fotos em sequência ou colocar duas lado a lado.',
	img: '/assets/art-gallery.webp',
	imgAlt: 'Galeria com uma roda de samba entre duas cenas de rua da Saúde, no Rio de Janeiro.',
	techStack: [{ name: 'Astro' }, { name: 'TypeScript' }],
	demoUrl: SOCIAL_LINKS.photography,
	primaryActionLabel: 'Abrir galeria',
	status: 'published',
	category: 'creative',
	year: 2026,
} satisfies DevProject;

/**
 * Curadoria da página /dev.
 *
 * O GitHub continua sendo o inventário completo. Esta lista destaca os
 * artefatos que ajudam a explicar como pesquisa, educação e engenharia se
 * encontram no trabalho do Isaac — sem transformar a página em um dump de
 * repositórios.
 */
export const devProjects: DevProject[] = [
	artProject,
	{
		id: 'greenrisk',
		title: 'GreenRisk',
		description:
			'Instrumento explicável para estimar risco de greenwashing em divulgações climáticas — com regras, evidências e proveniência abertas à inspeção.',
		longDescription:
			'Instrumento de pesquisa para estimar risco de greenwashing em divulgações climáticas. Combina sinais do ClimateBERT e regras fuzzy em um escore auditável, com registro das regras acionadas e da proveniência. O resultado apoia a investigação humana; não é uma certificação nem uma conclusão de fraude.',
		techStack: [
			{ name: 'Python' },
			{ name: 'ClimateBERT' },
			{ name: 'Lógica fuzzy' },
			{ name: 'W3C PROV-O' },
			{ name: 'NLP' },
		],
		demoUrl: 'https://doi.org/10.5281/zenodo.21122389',
		repoUrl: 'https://github.com/idcesares/GreenRisk',
		primaryActionLabel: 'Ler o artigo',
		repoActionLabel: 'Método e código',
		status: 'published',
		category: 'research',
		featuredQuestion: 'Que trecho de um relatório climático merece uma segunda leitura?',
		year: 2026,
	},
	{
		id: 'fetchpath',
		title: 'Fetchpath',
		description:
			'Gerenciador de downloads para Windows 11 que reúne fila, retomada após reinício e verificação SHA-256 em uma só interface.',
		longDescription:
			'Aplicativo de desktop com um motor de downloads em Rust compartilhado com a linha de comando, o terminal e a extensão para navegador. Permite pausar e retomar transferências, verificar arquivos por SHA-256, baixar vídeo e áudio e manter a fila ativa mesmo após fechar a janela.',
		techStack: [
			{ name: 'Rust' },
			{ name: 'Tauri 2' },
			{ name: 'TypeScript' },
			{ name: 'Windows 11' },
		],
		demoUrl: 'https://github.com/idcesares/fetchpath/releases/latest',
		repoUrl: 'https://github.com/idcesares/fetchpath',
		primaryActionLabel: 'Baixar para Windows',
		repoActionLabel: 'Ver código',
		status: 'published',
		category: 'product',
		year: 2026,
	},
	{
		id: 'padline',
		title: 'Padline',
		artwork: 'confluence',
		description:
			'Um pad colaborativo em tempo real no qual a própria URL já é o espaço de escrita. Sem conta, sem onboarding, sem cerimônia.',
		longDescription:
			'Editor colaborativo inspirado na simplicidade do Dontpad: abra uma URL, escreva e compartilhe. Blocos ricos, presença, histórico, resiliência offline, links somente leitura e proteção por PIN são sustentados por Yjs, Durable Objects e SQLite — sem enviar o conteúdo para modelos de IA.',
		techStack: [
			{ name: 'React 19' },
			{ name: 'TypeScript' },
			{ name: 'Yjs' },
			{ name: 'Cloudflare Workers' },
			{ name: 'Durable Objects' },
			{ name: 'SQLite' },
		],
		demoUrl: 'https://padline.page',
		repoUrl: 'https://github.com/idcesares/padline',
		primaryActionLabel: 'Abrir um pad',
		repoActionLabel: 'Ver arquitetura',
		status: 'live',
		category: 'product',
		featuredQuestion: 'Como escrever em dupla só com um link?',
		year: 2026,
	},
	{
		id: 'membrane-design-system',
		title: 'The Membrane Palette',
		description:
			'Este é o sistema de design do portfólio. No passeio interativo, você escolhe o que levar do desenho para o mapa. As escolhas mudam as dobras de uma gravura que você pode baixar.',
		longDescription:
			'Como transformar o que percebo em algo que outra pessoa possa experimentar? Na Membrane Palette 3, você decide quais detalhes de um passeio entram no mapa e pode conferir o que ficou só no desenho. Os 35 componentes, as fontes e os tokens de cor do sistema também dão forma a este portfólio.',
		img: '/assets/blog_imgs/membrane-palette.webp',
		imgAlt: 'Três peças da Membrane: um arco aberto, o mesmo arco como sol sobre ondas e como guarda-chuva na chuva.',
		techStack: [
			{ name: 'Design Tokens' },
			{ name: 'DTCG' },
			{ name: 'OKLCH' },
			{ name: 'CSS' },
			{ name: 'WCAG AA' },
		],
		demoUrl: 'https://membrane-palette.dcesares.dev/#drawings',
		repoUrl: 'https://github.com/idcesares/The-Membrane-Palette',
		primaryActionLabel: 'Explorar o passeio',
		repoActionLabel: 'Ver o sistema no GitHub',
		status: 'live',
		category: 'system',
		featuredQuestion: 'O que se perde quando um desenho vira mapa?',
		year: 2026,
	},
	{
		id: 'portfolio-dcesares',
		title: 'dcesares.dev',
		description:
			'Este portfólio: uma base editorial para reunir pesquisa, prática profissional e código sem fingir que são vidas separadas.',
		techStack: [
			{ name: 'Astro 7' },
			{ name: 'TypeScript' },
			{ name: 'Tailwind CSS' },
			{ name: 'Fuse.js' },
			{ name: 'Vercel' },
		],
		img: '/assets/blog_imgs/what-is-astro-cover-image.webp',
		imgAlt: 'Página inicial do portfólio dcesares.dev',
		demoUrl: 'https://dcesares.dev',
		repoUrl: 'https://github.com/idcesares/Portfolio',
		status: 'live',
		category: 'product',
		year: 2026,
	},
	{
		id: 'cloud-dancer',
		title: 'Cloud Dancer',
		description:
			'Template open source de portfólio com layout bento, movimento ambiental e uma arquitetura de conteúdo preparada para pessoas, buscadores e LLMs.',
		techStack: [
			{ name: 'Next.js 16' },
			{ name: 'TypeScript' },
			{ name: 'Tailwind CSS' },
			{ name: 'Framer Motion' },
			{ name: 'Playwright' },
		],
		demoUrl: 'https://cloud-dancer.dcesares.dev',
		repoUrl: 'https://github.com/idcesares/Cloud-Dancer',
		status: 'live',
		category: 'product',
		year: 2026,
	},
	{
		id: 'my-ip',
		title: "What's My IP",
		description:
			'Diagnóstico de IP e rede com explicações legíveis, exportação local e nenhum rastreador acompanhando a consulta.',
		techStack: [
			{ name: 'Next.js 16' },
			{ name: 'React 19' },
			{ name: 'TypeScript' },
			{ name: 'Vitest' },
		],
		demoUrl: 'https://myip.dcesares.dev',
		repoUrl: 'https://github.com/idcesares/my-ip',
		status: 'live',
		category: 'product',
		year: 2026,
	},
	{
		id: 'tech-signal-stack',
		title: 'Tech Signal Stack',
		artwork: 'confluence',
		description:
			'Curadoria navegável de fontes sobre tecnologia, IA, engenharia, negócios, política e educação — com espaço real para quem apura no Brasil.',
		techStack: [
			{ name: 'Astro' },
			{ name: 'TypeScript' },
			{ name: 'RSS/OPML' },
			{ name: 'SEO' },
		],
		demoUrl: '/tech-signal/',
		repoUrl: 'https://github.com/idcesares/Portfolio',
		status: 'live',
		category: 'product',
		year: 2026,
	},
	{
		id: 'aprendizagemcriativa-rio',
		title: 'aprendizagemcriativa.rio',
		artwork: 'confluence',
		description:
			'Casa digital do Núcleo Rio da Rede Brasileira de Aprendizagem Criativa, organizada para leitura, memória da comunidade e descoberta de recursos.',
		techStack: [
			{ name: 'Astro' },
			{ name: 'TypeScript' },
			{ name: 'Markdown/MDX' },
			{ name: 'Content Collections' },
			{ name: 'Vercel' },
		],
		demoUrl: 'https://aprendizagemcriativa.rio',
		status: 'live',
		category: 'product',
		year: 2026,
	},
	{
		id: 'prof-gpt',
		title: 'Prof. GPT',
		artwork: 'learning-loop',
		description:
			'Construtor de prompts pedagógicos para cocriar planos de aula com contexto, inclusão, BNCC e critérios claros de saída.',
		techStack: [
			{ name: 'SvelteKit' },
			{ name: 'Svelte' },
			{ name: 'JavaScript' },
			{ name: 'Vite' },
		],
		demoUrl: 'https://prof-gpt.vercel.app/',
		repoUrl: 'https://github.com/idcesares/Prof-GPT',
		status: 'live',
		category: 'product',
		year: 2025,
	},
	{
		id: 'base64-encoder-decoder',
		title: 'Base64 Encoder/Decoder',
		description:
			'Utilitário web para codificar e decodificar Base64 com Unicode, feedback imediato e uma API server-side pequena e direta.',
		techStack: [
			{ name: 'Next.js' },
			{ name: 'React' },
			{ name: 'JavaScript' },
			{ name: 'Tailwind CSS' },
		],
		demoUrl: 'https://base64.dcesares.dev',
		repoUrl: 'https://github.com/idcesares/Base64-Encoder-Decoder',
		status: 'live',
		category: 'product',
		year: 2024,
	},
	{
		id: 'qr-code-analyzer',
		title: 'QR Code Analyzer',
		artwork: 'field-notes',
		description:
			'Leitor de QR Code para imagem, colagem ou câmera, criado como uma experiência curta de utilidade imediata.',
		techStack: [
			{ name: 'React' },
			{ name: 'TypeScript' },
			{ name: 'Vite' },
			{ name: 'Gemini API' },
		],
		repoUrl: 'https://github.com/idcesares/QR-Code-Analyzer',
		status: 'development',
		category: 'product',
		year: 2025,
	},
	{
		id: 'predictive-mnemonic-ecology',
		title: 'Predictive Mnemonic Ecology',
		artwork: 'learning-loop',
		description:
			'Memória local-first para agentes: lembra contexto útil, lida com contradições, respeita orçamento de tokens e explica por que recuperou cada registro.',
		techStack: [
			{ name: 'Python' },
			{ name: 'MCP' },
			{ name: 'SQLite' },
			{ name: 'Svelte' },
			{ name: 'Local AI' },
		],
		availability: 'Alpha privado durante a fase de consolidação e dogfooding.',
		status: 'development',
		category: 'system',
		year: 2026,
	},
	{
		id: 'rse-design-system',
		title: 'Design System da Rede Sesc de Educação',
		description:
			'Blueprint técnico da identidade da Rede: tokens semânticos, componentes, guidelines e artefatos reutilizáveis para manter uma presença nacional coerente.',
		techStack: [
			{ name: 'Design Tokens' },
			{ name: 'DTCG' },
			{ name: 'CSS' },
			{ name: 'JavaScript' },
			{ name: 'SVG' },
		],
		demoUrl: 'https://rse-design-showcase.idcesares.chatgpt.site/showcase/',
		primaryActionLabel: 'Abrir o showcase',
		status: 'development',
		category: 'system',
		year: 2026,
	},
	{
		id: 'claude-portable',
		title: 'Claude Portable',
		artwork: 'passage',
		description:
			'Configuração do Claude Code que acompanha você entre máquinas: instruções, agentes, skills e memória por projeto, versionadas em Git e sem credenciais.',
		longDescription:
			'O diretório de configuração do Claude Code vira uma árvore Git. Um .gitignore em lista de permissão rastreia só o que foi escrito à mão (instruções, configurações, agentes, skills, memória por projeto). A sincronização roda no início e no fim de cada sessão e faz varredura de segredos antes do commit. Credenciais, sessões e caches nunca entram. Numa máquina nova, um script de bootstrap restaura a configuração e registra os servidores MCP.',
		techStack: [
			{ name: 'Git' },
			{ name: 'PowerShell' },
			{ name: 'Claude Code' },
			{ name: 'MCP' },
		],
		availability: 'Repositório privado, de uso pessoal.',
		status: 'development',
		category: 'system',
		year: 2026,
	},
	{
		id: 'codex-portable',
		title: 'Codex Portable',
		artwork: 'passage',
		description:
			'Uma fonte única para a configuração do Codex em vários PCs com Windows: modelos, autonomia, instruções e três papéis de agente, com atualização no login e reversão.',
		longDescription:
			'Pacote instalador que mescla as preferências compartilhadas na configuração de cada PC e preserva o que é local. Um contrato versionado, legível por máquina e com JSON Schema, declara o que o pacote controla. A branch stable só avança depois que a CI no Windows passa. Os PCs atualizam por fast-forward ao entrar no Windows e param diante de edição local conflitante. Há backup e rollback. Funciona com Python 3.11+ e sem dependências pip.',
		techStack: [
			{ name: 'Python' },
			{ name: 'PowerShell' },
			{ name: 'TOML' },
			{ name: 'JSON Schema' },
			{ name: 'Git' },
		],
		availability: 'Repositório privado, de uso pessoal.',
		status: 'development',
		category: 'system',
		year: 2026,
	},
	{
		id: 'remove-ai-writing-signs',
		title: 'Remove AI Writing Signs',
		artwork: 'field-notes',
		description:
			'Método de edição reconstrutiva para textos em inglês: desmonta padrões previsíveis de texto gerado por IA antes de reconstruir voz, ritmo e especificidade.',
		techStack: [
			{ name: 'Agent Skills' },
			{ name: 'Prompt Engineering' },
			{ name: 'Edição' },
			{ name: 'LLMs' },
		],
		repoUrl: 'https://github.com/idcesares/remove-ai-writing-signs',
		repoActionLabel: 'Conhecer o método',
		status: 'published',
		category: 'system',
		year: 2026,
	},
	{
		id: 'learnchain',
		title: 'LearnChain',
		description:
			'Exploração de uma infraestrutura descentralizada para aprendizagem, credenciais e circulação de valor — a origem de perguntas que ainda atravessam minha pesquisa.',
		techStack: [
			{ name: 'Next.js' },
			{ name: 'TypeScript' },
			{ name: 'Blockchain' },
			{ name: 'Vercel' },
		],
		repoUrl: 'https://github.com/idcesares/LearnChain',
		status: 'development',
		category: 'research',
		year: 2023,
	},
	{
		id: 'sparql-ipfs',
		title: 'SPARQL + IPFS',
		artwork: 'confluence',
		description:
			'Série de provas de conceito sobre consultas semânticas em dados distribuídos, reunindo SPARQL, Comunica, Next.js e IPFS.',
		techStack: [
			{ name: 'SPARQL' },
			{ name: 'IPFS' },
			{ name: 'Comunica' },
			{ name: 'Next.js' },
		],
		repoUrl: 'https://github.com/idcesares/sparql-next-ipfs',
		status: 'reference',
		category: 'research',
		year: 2023,
	},
	{
		id: 'experimentos-de-ia',
		title: 'Experimentos Práticos de IA',
		description:
			'Acervo em português com experiências de IA que podem ser testadas sem programação — revisado para continuar útil em vez de virar um cemitério de links.',
		techStack: [
			{ name: 'Markdown' },
			{ name: 'Curadoria' },
			{ name: 'IA generativa' },
			{ name: 'No-code' },
		],
		repoUrl: 'https://github.com/idcesares/Experimentos-de-IA',
		repoActionLabel: 'Explorar o acervo',
		status: 'reference',
		category: 'education',
		year: 2026,
	},
	{
		id: 'clube-stem-ia',
		title: 'Clube de IA da Escola Sesc',
		description:
			'Notebooks usados em experiências de letramento em IA, aprendizagem de máquina e robótica com estudantes do Ensino Médio.',
		techStack: [
			{ name: 'Python' },
			{ name: 'Jupyter' },
			{ name: 'Machine Learning' },
			{ name: 'Robótica' },
		],
		repoUrl: 'https://github.com/idcesares/Clube-de-STEM-IA-ESEM',
		status: 'reference',
		category: 'education',
		year: 2020,
	},
	{
		id: 'arduino-iot-ia',
		title: 'Arduino, IoT e IA',
		artwork: 'passage',
		description:
			'Prova de conceito em que protótipos conectados percebem contexto e reagem usando Arduino, sensores, serviços de nuvem e bots.',
		techStack: [
			{ name: 'Arduino' },
			{ name: 'C++' },
			{ name: 'IoT' },
			{ name: 'Cloud' },
		],
		repoUrl:
			'https://github.com/idcesares/Arduino--IoT-e-IA--prototipos-inteligentes-e-reativos',
		status: 'reference',
		category: 'education',
		year: 2021,
	},
	{
		id: 'open-digital-fabrication',
		title: 'Open Digital Fabrication Projects',
		description:
			'Repositório aberto para projetos de fabricação digital, cultura maker, modelagem 3D e corte a laser em contextos de aprendizagem.',
		techStack: [
			{ name: 'Fabricação digital' },
			{ name: 'Modelagem 3D' },
			{ name: 'Corte a laser' },
			{ name: 'Maker' },
		],
		repoUrl: 'https://github.com/idcesares/Open-Digital-Fabrication-Projects',
		status: 'reference',
		category: 'education',
		year: 2021,
	},
	{
		id: 'data-science-mini-projects',
		title: 'Data Science Mini Projects',
		artwork: 'field-notes',
		description:
			'Coleção de pequenos estudos com datasets, visualizações e algoritmos — um registro do aprendizado pela investigação dos dados.',
		techStack: [
			{ name: 'Python' },
			{ name: 'Jupyter' },
			{ name: 'Data Science' },
			{ name: 'Machine Learning' },
		],
		repoUrl: 'https://github.com/idcesares/Data-Science-Mini-Projects',
		status: 'reference',
		category: 'education',
		year: 2021,
	},
	{
		id: 'queimadas-pantanal',
		title: 'Queimadas no Pantanal',
		artwork: 'field-notes',
		description:
			'Análise exploratória de uma década de queimadas no Pantanal, transformando séries ambientais em uma narrativa visual verificável.',
		techStack: [
			{ name: 'Python' },
			{ name: 'Jupyter' },
			{ name: 'Visualização de dados' },
			{ name: 'Análise exploratória' },
		],
		repoUrl: 'https://github.com/idcesares/DS_queimadas_pantanal',
		status: 'published',
		category: 'education',
		year: 2022,
	},
	{
		id: 'disposable-pods',
		title: 'Disposable Pods',
		artwork: 'confluence',
		description:
			'Salas temporárias para compartilhar textos, links e arquivos sem conta; o conteúdo desaparece quando a sala esvazia ou após 24 horas.',
		techStack: [
			{ name: 'TypeScript' },
			{ name: 'Socket.IO' },
			{ name: 'Node.js' },
			{ name: 'Privacidade' },
		],
		repoUrl: 'https://github.com/idcesares/Disposable-Pods',
		status: 'development',
		category: 'experiment',
		year: 2026,
	},
	{
		id: 'sistema-de-sorteio',
		title: 'Sistema de Sorteio Eletrônico',
		artwork: 'passage',
		description:
			'Sorteio web reproduzível para distribuir vagas, com semente opcional, primeira chamada, lista de espera e saída pronta para conferência.',
		techStack: [
			{ name: 'JavaScript' },
			{ name: 'HTML' },
			{ name: 'Bootstrap' },
			{ name: 'SeedRandom' },
		],
		demoUrl: 'https://sistema-de-sorteio.vercel.app/',
		repoUrl: 'https://github.com/idcesares/Sistema-de-Sorteio',
		status: 'live',
		category: 'experiment',
		year: 2020,
	},
	{
		id: 'ai-quiz',
		title: 'AI Quiz',
		description:
			'Quiz sobre a história da inteligência artificial com animações, feedback contextual e compartilhamento de resultados.',
		techStack: [
			{ name: 'Next.js' },
			{ name: 'React' },
			{ name: 'Framer Motion' },
			{ name: 'Lottie' },
		],
		repoUrl: 'https://github.com/idcesares/AiQuiz',
		status: 'reference',
		category: 'experiment',
		year: 2021,
	},
	{
		id: 'isaac-or-not-isaac',
		title: 'Isaac or Not Isaac',
		artwork: 'field-notes',
		description:
			'Um classificador no navegador que responde à pergunta científica definitiva: a pessoa diante da câmera é Isaac ou não?',
		techStack: [
			{ name: 'Teachable Machine' },
			{ name: 'TensorFlow.js' },
			{ name: 'HTML' },
			{ name: 'Computer Vision' },
		],
		demoUrl: 'https://isaac-or-not-isaac.vercel.app',
		repoUrl: 'https://github.com/idcesares/ISAAC-OR-NOT-ISAAC',
		status: 'live',
		category: 'experiment',
		year: 2024,
	},
];

