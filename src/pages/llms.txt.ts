import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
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

  const latestPost = posts[0];
  const latestWork = work[0];

  const body = `# Isaac D'Césares Portfolio

> Portfólio profissional de Isaac D'Césares, Coordenador de Tecnologias Educacionais, Departamento Nacional do Sesc, e mestrando em Ciência da Computação no PPGI/UFRJ. Foco em pesquisa, desenvolvimento e aplicações de IA na educação.

Base URL: ${baseUrl}
Idiomas: Português (pt-BR), termos técnicos em inglês
Descrição: ${SITE_DESCRIPTION}

${getProfileMarkdown(baseUrl)}
## Navegação Essencial
- [Início](${baseUrl}/): Visão geral e destaques profissionais
- [Trabalhos](${baseUrl}/work/): Portfolio de projetos em tecnologia educacional
- [Pesquisa e publicações](${baseUrl}/research/): Pesquisas ativas, artigos em anais com DOI, apresentações de trabalho e software, com referência para citar
- [Blog](${baseUrl}/blog/): Artigos sobre IA, educação e tecnologia
- [Projetos](${baseUrl}/dev/): Projetos de desenvolvimento, design system e software autoral
- [Sobre](${baseUrl}/about/): Trajetória profissional e formação acadêmica
- [Contato](${baseUrl}/contact/): Canal principal para projetos, palestras, pesquisa e parcerias
- [Temas](${baseUrl}/temas/): Trilhas de leitura e experimentos
- [Tech Signal](${baseUrl}/tech-signal/): Curadoria de fontes de tecnologia
- [Ofertas](${baseUrl}/deals/): Links e códigos exclusivos para ferramentas

## Publicações atualizadas recentemente
${latestWork ? `- [${latestWork.data.title}](${baseUrl}/work/${latestWork.id}/): ${latestWork.data.description}\n` : ''}${latestPost ? `- [${latestPost.data.title}](${baseUrl}/blog/${latestPost.id}/): ${latestPost.data.description}\n` : ''}
## Atribuição e uso
${USAGE_TERMS}

## Metadados
- Sitemap: ${baseUrl}/sitemap-index.xml
- RSS: ${baseUrl}/rss.xml
- Contato principal: ${AUTHOR_EMAIL}
- Página de contato: ${baseUrl}/contact/
- GitHub: ${SOCIAL_LINKS.github}
- LinkedIn: ${SOCIAL_LINKS.linkedin}

## Como citar
D'Césares, Isaac. *[Título do conteúdo]*. Isaac D'Césares Portfolio, [data de acesso]. Disponível em: ${baseUrl}/[url-específica]

## Optional
- [llms-full.txt](${baseUrl}/llms-full.txt): catálogo de publicações, projetos, FAQ e licenças

`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
};
