import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { devProjects, statusLabels } from '../data/dev-projects';
import { AUTHOR_EMAIL, getProfileMarkdown, SITE_DESCRIPTION, SOCIAL_LINKS, USAGE_TERMS } from '../utils/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site ?? new URL('https://www.dcesares.dev')).toString().replace(/\/$/, '');

  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.updatedDate.valueOf() - a.data.updatedDate.valueOf()
  );
  const work = (await getCollection('work', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.updatedDate.valueOf() - a.data.updatedDate.valueOf()
  );

  const themes = await getCollection('themes');
  const publications = [...posts, ...work].sort(
    (a, b) => b.data.updatedDate.valueOf() - a.data.updatedDate.valueOf()
  );

  const body = `# llms-full.txt — Isaac D'Césares Portfolio

**Base URL:** ${baseUrl}
**Idiomas:** Português (pt-BR), termos técnicos em inglês
**Descrição:** ${SITE_DESCRIPTION}

---

${getProfileMarkdown(baseUrl)}
## Fontes
- [Perfil de Isaac D'Césares](${baseUrl}/about/)
- [Pesquisa e publicações](${baseUrl}/research/)
- [Tech Signal](${baseUrl}/tech-signal/)
${themes.map(({ id, data }) => `- [${data.title}](${baseUrl}/temas/${id}/): ${data.description}`).join('\n')}

## Publicações
${publications.map(({ collection, id, data }) =>
  `- [${data.title}](${baseUrl}/${collection}/${id}/) (${data.updatedDate.toISOString().slice(0, 10)}): ${data.description}`
).join('\n')}

## Projetos em código
${devProjects.map(project => `- [${project.title}](${baseUrl}/dev/#project-${project.id}): ${project.description} Estado: ${statusLabels[project.status]}.`).join('\n')}

## FAQ (Perguntas Frequentes)

**P: Qual é a formação acadêmica de Isaac D'Césares?**
**R:** Mestrando em Ciência da Computação no PPGI/UFRJ. Também tem formações pela Universidade de Stanford (Educação Inovadora), The Hebrew University of Jerusalem (Innovation Leadership), Fundação Dom Cabral (Transformação Digital) e FGV (Ciência de Dados), além de certificações como Educador Inovador Google, Microsoft Innovative Educator e Instrutor CISCO.

**P: Qual é o foco de pesquisa atual?**
**R:** Tecnologias emergentes, como inteligência artificial e blockchain, com foco em arquiteturas que conectam ciência de dados a impacto socioeconômico verificável, no PPGI/UFRJ.

**P: Qual o papel profissional atual?**
**R:** Coordenador de Tecnologias Educacionais, Departamento Nacional do Sesc.

**P: Quais são as principais áreas de atuação?**
**R:** IA aplicada à educação, blockchain educacional, cultura digital, transformação digital e design de experiências de aprendizagem.

**P: Como posso colaborar ou me conectar?**
**R:** Use a página /contact/ ou envie email para ${AUTHOR_EMAIL}. LinkedIn e GitHub também são canais oficiais.

**P: O conteúdo do site pode ser usado comercialmente?**
**R:** ${USAGE_TERMS}

**P: O site oferece APIs ou dados estruturados?**
**R:** Sim: endpoint /search-data.json com dados estruturados para busca, RSS feed em /rss.xml, sitemap XML para indexação e dados estruturados (schema.org) nas páginas de perfil e publicações.

**P: Existe uma seção dedicada a projetos de desenvolvimento?**
**R:** Sim. A rota /dev apresenta projetos autorais de software, incluindo o próprio dcesares.dev e o sistema de design Membrane Palette.

**P: Isaac oferece consultoria ou palestras?**
**R:** Sim, para projetos alinhados com educação tecnológica inovadora. Contato através dos canais oficiais para discussão de oportunidades.

---

## Glossário de Termos

**AI/IA (Artificial Intelligence)**: Inteligência Artificial, sistemas computacionais capazes de realizar tarefas que normalmente requerem inteligência humana.

**Blockchain**: Tecnologia de registro distribuído que mantém uma lista crescente de registros ligados criptograficamente.

**EdTech**: Educational Technology, tecnologia aplicada à educação para melhorar processos de ensino e aprendizagem.

**Aprendizagem Criativa**: Abordagem pedagógica baseada em aprender fazendo, através de criação e construção com ferramentas digitais e físicas, associada ao trabalho de Seymour Papert.

**LLM**: Large Language Model, modelo de linguagem de grande escala treinado para compreender e gerar texto.

**Letramento Digital**: Habilidades necessárias para usar, compreender e avaliar criticamente tecnologias digitais.

**BNCC Computação**: Componente da Base Nacional Comum Curricular brasileira que trata do letramento e pensamento computacional na educação básica.

**SSR**: Server-Side Rendering, renderização do lado do servidor para melhor performance web.

**Astro**: Framework usado na construção deste site, focado em conteúdo e performance.

---

## APIs e Endpoints

### GET /search-data.json
**Descrição**: Endpoint público que retorna dados estruturados para busca (posts do blog e projetos de trabalho)
**Cache**: 5 minutos (300 segundos)
**CORS**: Habilitado (*)

### GET /rss.xml
**Descrição**: Feed RSS com artigos do blog
**Formato**: XML/RSS 2.0 com extensão Atom
**Conteúdo**: Título, descrição, categorias, data de publicação e atualização, conteúdo completo

---

## Como citar
Indique Isaac D'Césares, o título, a URL da publicação e a data de acesso. As datas do catálogo indicam a última atualização de cada texto.

### Responsabilidade e Precisão
- Conteúdo pode incluir colaboração com IA generativa, com revisão humana aplicada
- Informações sujeitas a atualizações e correções
- Verificação recomendada para uso crítico

---

## Contato e Governança

### Contato Principal
- **Página**: ${baseUrl}/contact/
- **Email**: ${AUTHOR_EMAIL}
- **Idiomas**: Português, inglês

### Canais Profissionais
- **LinkedIn**: ${SOCIAL_LINKS.linkedin}
- **GitHub**: ${SOCIAL_LINKS.github}
- **YouTube**: ${SOCIAL_LINKS.youtube}
- **Twitter/X**: ${SOCIAL_LINKS.twitter}

### Histórico de Mudanças
O changelog real deste site é o histórico de commits do repositório: ${SOCIAL_LINKS.github}/Portfolio/commits/main

---

**Este documento é gerado dinamicamente a cada build a partir do conteúdo publicado.**
**Responsável**: Isaac D'Césares (${AUTHOR_EMAIL})
`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
};
