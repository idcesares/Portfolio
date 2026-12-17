import type { CollectionEntry } from 'astro:content';

export const SITE_NAME = "Isaac D'Césares";
export const SITE_TITLE = "Isaac D'Césares: pesquisa, educação e tecnologia";
export const SITE_DESCRIPTION =
  'Sou pesquisador, educador e desenvolvedor. Compartilho projetos, textos e atividades para experimentar em sala de aula, da leitura crítica de notícias ao uso de IA.';
export const SITE_LANGUAGE = 'pt-BR';
export const SITE_LOCALE = SITE_LANGUAGE.replace('-', '_');

export const AUTHOR_NAME = SITE_NAME;
export const AUTHOR_JOB_TITLE =
  'Coordenador de Tecnologias Educacionais, Departamento Nacional do Sesc';
export const AUTHOR_ORG = 'Departamento Nacional do Sesc';
export const AUTHOR_PROFILE_PATH = '/about/';
export const CONTENT_LICENSE = 'https://creativecommons.org/licenses/by-nc/4.0/';
export const USAGE_TERMS = `Código sob a licença MIT. Textos, imagens e mídias de autoria de Isaac D'Césares sob [CC BY-NC 4.0](${CONTENT_LICENSE}). Para reutilizar, cite o autor e a página original, inclua o link da licença e indique alterações. Para uso comercial desse conteúdo, solicite autorização. Materiais de terceiros seguem suas próprias licenças.`;
export const AUTHOR_EMAIL = 'isaac.dcesares@gmail.com';

export const SOCIAL_LINKS = {
  github: 'https://github.com/idcesares',
  linkedin: 'https://www.linkedin.com/in/isaacdcesares',
  youtube: 'https://www.youtube.com/@idcesares/',
  twitter: 'https://twitter.com/idcesares',
  photography: 'https://art.dcesares.dev/',
  instagram: 'https://www.instagram.com/idcesares/',
  instagramArt: 'https://www.instagram.com/dcesares.art/',
};

export interface SocialImage {
  src: string;
  alt: string;
  type: 'image/png' | 'image/jpeg';
}

export const SOCIAL_IMAGE_WIDTH = 1200;
export const SOCIAL_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE: SocialImage = {
  src: '/assets/og-default.png',
  alt: "Retrato de Isaac D'Césares ao ar livre",
  type: 'image/png',
};

const getSiteHref = (site: URL) => site.href;
export const getPersonId = (site: URL) => new URL(`${AUTHOR_PROFILE_PATH}#person`, site).toString();

export const getAuthor = (site: URL) => ({
  '@type': 'Person',
  '@id': getPersonId(site),
  name: AUTHOR_NAME,
  url: new URL(AUTHOR_PROFILE_PATH, site).toString(),
});

/** Cover images are either a local ImageMetadata (from the image() schema helper) or a remote URL string. */
export const resolveImageSrc = (img: string | { src: string }) =>
  typeof img === 'string' ? img : img.src;

export const getSiteStructuredData = (site: URL) => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: getSiteHref(site),
    description: SITE_DESCRIPTION,
    inLanguage: SITE_LANGUAGE,
    publisher: { '@id': getPersonId(site) },
  },
  {
    '@context': 'https://schema.org',
    ...getAuthor(site),
    image: new URL('/assets/portrait.webp', site).toString(),
    email: AUTHOR_EMAIL,
    jobTitle: AUTHOR_JOB_TITLE,
    worksFor: {
      '@type': 'Organization',
      name: AUTHOR_ORG,
    },
    knowsAbout: [
      'Inteligência Artificial na Educação',
      'Blockchain Educacional',
      'Tecnologia Educacional',
      'Aprendizagem Criativa',
      'Transformação Digital',
    ],
    sameAs: Object.values(SOCIAL_LINKS),
  },
];

export const getBreadcrumbStructuredData = (
  site: URL,
  items: { name: string; path: string }[]
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: new URL(path, site).toString(),
  })),
});

export const getBlogPostingStructuredData = (
  entry: CollectionEntry<'blog'>,
  site: URL
) => {
  const pageUrl = new URL(`/blog/${entry.id}/`, site).toString();
  const imageUrl = new URL(resolveImageSrc(entry.data.img), site).toString();
  const updatedDate = entry.data.updatedDate ?? entry.data.publishDate;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    url: pageUrl,
    headline: entry.data.title,
    description: entry.data.description,
    image: imageUrl,
    author: getAuthor(site),
    license: CONTENT_LICENSE,
    publisher: { '@id': getPersonId(site) },
    datePublished: entry.data.publishDate.toISOString(),
    dateModified: updatedDate.toISOString(),
    mainEntityOfPage: pageUrl,
    inLanguage: SITE_LANGUAGE,
    keywords: entry.data.tags.join(', '),
  };
};

export const getWorkStructuredData = (
  entry: CollectionEntry<'work'>,
  site: URL
) => {
  const pageUrl = new URL(`/work/${entry.id}/`, site).toString();
  const imageUrl = new URL(resolveImageSrc(entry.data.img), site).toString();
  const updatedDate = entry.data.updatedDate ?? entry.data.publishDate;

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: entry.data.title,
    description: entry.data.description,
    image: imageUrl,
    url: pageUrl,
    author: getAuthor(site),
    license: CONTENT_LICENSE,
    publisher: { '@id': getPersonId(site) },
    datePublished: entry.data.publishDate.toISOString(),
    dateModified: updatedDate.toISOString(),
    inLanguage: SITE_LANGUAGE,
    keywords: entry.data.tags.join(', '),
  };
};

/**
 * FAQPage a partir do campo `faq` do frontmatter. Só emitir quando as mesmas
 * perguntas e respostas aparecem no corpo do conteúdo: markup que não bate com
 * o texto visível é motivo de penalização, não de rich result.
 */
export const getFaqStructuredData = (
  faq: { question: string; answer: string }[]
) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: SITE_LANGUAGE,
  mainEntity: faq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
});
