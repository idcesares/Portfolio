# Portfolio Isaac D'Césares

Portfólio profissional, blog técnico e vitrine de projetos de Isaac D'Césares, pesquisador, educador e coordenador de tecnologia educacional. O site reúne produção autoral sobre IA, educação, segurança digital e desenvolvimento, com foco em performance, acessibilidade e uma identidade visual própria baseada no design system The Membrane.

[![Website](https://img.shields.io/badge/Website-www.dcesares.dev-blue?style=for-the-badge)](https://www.dcesares.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-isaacdcesares-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/isaacdcesares)
[![GitHub](https://img.shields.io/badge/GitHub-idcesares-181717?style=for-the-badge&logo=github)](https://github.com/idcesares)

[Projetos e pesquisas](https://www.dcesares.dev/work/) · [Blog](https://www.dcesares.dev/blog/) · [Software e design system](https://www.dcesares.dev/dev/)

## Visão Geral

O projeto está atualmente em **Astro 7** com `output: 'server'`, deploy na **Vercel** e páginas públicas prerenderizadas no build. A navegação é MPA, com prefetch nativo do Astro e superfícies interativas pontuais para filtros, busca, toggle de visualização, troca de tema e cards com microinterações.

Além do conteúdo editorial, o repositório também documenta:

- um fluxo Docker completo para desenvolvimento machine-agnostic;
- um design system próprio em `design-system/`;
- instruções para agentes e copilots alinhadas com a arquitetura atual;
- pipelines de validação com `astro check`, build e auditoria de dependências.

O estado atual e as prioridades do site estão em [docs/roadmap.md](./docs/roadmap.md).

## Estado Atual do Repositório

No snapshot atual do projeto, o site expõe:

- página inicial em `/`;
- páginas estáticas em `/about`, `/blog`, `/work`, `/dev` e `/deals`;
- rotas dinâmicas em `/blog/[...slug]` e `/work/[...slug]`;
- feed RSS em `/rss.xml`;
- índice de busca em `/search-data.json`.

Principais entregas já implementadas:

- listagens de blog e work com filtros por tags, busca textual, ordenação e toggle de visualização;
- página `/dev` dedicada a projetos de software e design system;
- The Membrane aplicado em toda a interface;
- animações CSS com scroll reveal e respeito a `prefers-reduced-motion`;
- SEO com `astro-seo`, sitemap, JSON-LD e RSS;
- Google Analytics via Partytown e Speed Insights da Vercel;
- busca global com Fuse.js carregado sob demanda.

## Stack Atual

### Core

- **Astro 7**
- **Astro components + TypeScript**
- **TypeScript strict**
- **Tailwind CSS v4**

### Conteúdo e rendering

- **Astro Content Collections** com schema Zod
- **MDX** para conteúdo enriquecido
- **rehype-pretty-code** + botão de cópia
- **remark-reading-time** customizado em PT-BR

### Busca, SEO e observabilidade

- **Fuse.js** para busca client-side
- **astro-seo**
- **@astrojs/rss**
- **@astrojs/sitemap**
- **@astrojs/partytown**
- **@vercel/speed-insights**

### Infraestrutura

- **Vercel adapter**
- **Docker / Docker Compose**
- **GitHub Actions**

## Arquitetura

### Rendering e navegação

- `output: 'server'` para preservar integrações da Vercel, image service e analytics.
- Páginas e endpoints públicos usam `export const prerender = true`.
- `prefetchAll: true` com `defaultStrategy: 'hover'`.
- `trailingSlash: 'always'` + `build.format: 'file'` no deploy Vercel para URLs consistentes.

### Conteúdo

As collections `blog` e `work` vivem em `src/content/` e compartilham o mesmo schema:

```ts
title: string
description: string
publishDate: Date
updatedDate: Date
tags: string[]
img: string
img_alt?: string
```

Formatos suportados:

- `.md`
- `.mdx`

### Busca e filtragem

O endpoint [`src/pages/search-data.json.ts`](./src/pages/search-data.json.ts) gera um JSON com dados consolidados de `blog` e `work`, incluindo:

- título;
- descrição;
- conteúdo sanitizado para indexação;
- tags;
- tipo (`blog` ou `work`);
- datas;
- URL pública.

Esse índice alimenta a experiência client-side com Fuse.js e é entregue com cache de 5 minutos e CORS aberto.

### Design system

O site é uma execução do **[The Membrane](https://github.com/idcesares/The-Membrane)** v3.3.0. A distribuição da biblioteca fica em [`design-system/`](./design-system/) (versão e commit em `membrane.lock.json`) e é atualizada com `pnpm sync:membrane`:

- `membrane.css`: fontes auto-hospedadas com fallbacks métricos, tokens, base e os componentes `mp-*`, importado por `src/styles/global.css` como camada global única;
- `components/membrane.js`: comportamentos (dialog da busca, toasts);
- `tokens/membrane-tailwind.css`: tema Tailwind v4 só com utilitários da marca;
- `components/manifest.json`: catálogo de componentes, usado também por `pnpm check:membrane`;
- `brand/`: marcas outline usadas no cabeçalho, rodapé e favicon.

O mesmo comando atualiza as ilustrações usadas na abertura e nos projetos em `public/assets/membrane-visuals/`, com arquivos claros e escuros da mesma revisão.
O registro `data-tone="passage"` sinaliza uma mudança que o leitor pode acompanhar. Na página inicial, a escolha de material altera uma atividade de leitura e segue para o simulador pelo parâmetro `recurso`. Sem JavaScript, as três propostas ficam disponíveis para comparação. Ver [princípios de composição da versão 3](https://github.com/idcesares/The-Membrane/blob/v3.3.0/docs/composition/creative-latitude.md).

Na home, os projetos em destaque usam a Figure da Membrane (`src/components/ProjectQuestions.astro`): cada pergunta tem um desenho. Em Sobre, `src/components/PhotoOsmosis.astro` desenha, no build, as cores que duas fotografias têm em comum. Ele usa a Osmosis, o motor generativo da Membrane, copiada em `src/utils/osmosis.mjs` porque ainda não faz parte da distribuição 3.3.0. Quando uma versão trouxer o arquivo, inclua-o em `scripts/sync-membrane.mjs` e apague a cópia.

O portfólio mantém a versão aprovada de `design-system/PROFILE.md` para as informações biográficas e o SEO.

Documentação:

- [`design-system/DESIGN-SYSTEM.md`](./design-system/DESIGN-SYSTEM.md)
- [`design-system/BRAND-VOICE.md`](./design-system/BRAND-VOICE.md)

Tipografia atual:

- **Fraunces** para títulos;
- **Instrument Sans** para interface e texto corrido;
- **JetBrains Mono** para código.

### SEO e distribuição

Consulte a [auditoria de busca, respostas de IA e autoria](./docs/seo-geo.md) para validação e acompanhamento após o deploy.

- meta tags e Open Graph via `astro-seo`;
- JSON-LD via `src/utils/seo.ts`;
- sitemap automático;
- RSS para o blog;
- headers de segurança e caching em [`vercel.json`](./vercel.json).

## Estrutura do Projeto

```text
Portfolio/
├── src/
│   ├── assets/               # Assets importados pelo Astro
│   ├── components/           # Componentes Astro e React reutilizáveis
│   ├── content/              # Collections blog/ e work/
│   ├── data/                 # Dados tipados para superfícies como /dev
│   ├── layouts/              # Layouts base
│   ├── pages/                # Rotas, endpoints e guias llms.txt e llms-full.txt
│   ├── styles/               # Tokens e CSS global
│   ├── utils/                # Helpers de SEO, busca e utilidades
│   └── content.config.ts     # Schema das collections
├── public/
│   ├── assets/               # Imagens estáticas otimizadas
│   └── certificates/         # PDFs públicos
├── design-system/            # The Membrane
├── docker/                   # Documentação e scripts Docker
├── .github/workflows/        # CI
├── astro.config.mjs
├── docker-compose.yml
├── docker-compose.prod.yml
├── Dockerfile
├── package.json
└── vercel.json
```

## Desenvolvimento Local

### Pré-requisitos

- **Node.js** `>=24.0.0 <25`
- **pnpm** `>=10 <11`

Use a versão fixada em `packageManager` (`pnpm@10.34.9`). Se o `pnpm` global for de outra versão, execute `corepack pnpm install` e `corepack pnpm check`. O `pnpm-workspace.yaml` delimita este repositório para evitar que um workspace ancestral controle o lockfile e a auditoria. Docker e CI usam a mesma versão de pnpm.

Instalação e uso:

```bash
pnpm install
pnpm dev
```

Site local:

- [http://localhost:4321](http://localhost:4321)

### Scripts principais

```bash
pnpm dev          # Desenvolvimento
pnpm build        # Build de produção
pnpm build:preview # Build Node standalone em dist-preview/
pnpm preview      # Servir o build Node local (após build:preview)
pnpm astro check  # TypeScript + content collections
pnpm check        # Astro, assets, Membrane, testes unitários e build
pnpm audit        # Auditoria high/critical
pnpm audit:full   # Auditoria moderate+
pnpm test:browser # Acessibilidade, navegação, imagens, metadados e consentimento no Chromium
```

Para os testes de navegador, instale o Chromium do Playwright uma vez:

```bash
pnpm exec playwright install chromium
pnpm test:browser
```

Os testes iniciam um servidor isolado na porta 4322 e substituem o script do
Google Analytics para validar o Partytown sem enviar visitas de teste ao Google.
É possível usar um Chromium já instalado definindo
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` com o caminho do executável.
A CI executa esses testes e bloqueia alertas de segurança high/critical.

### Observação para Windows

O CI valida os arquivos Compose em Linux e Windows. Os builds e testes dos containers Linux rodam em Ubuntu; o runner Windows não executa as imagens Alpine/BuildKit usadas pelo projeto.

Em máquinas Windows, `pnpm build` pode falhar com erro de symlink ao gerar `.vercel/output`. Isso acontece por restrições do sistema em torno de links simbólicos. As alternativas recomendadas são:

- habilitar **Developer Mode**;
- rodar o terminal como administrador;
- usar **WSL**;
- usar **Docker**;
- confiar no build Linux da Vercel em deploys via Git.

## Desenvolvimento com Docker

O repositório inclui ambiente Docker multi-stage para desenvolvimento e preview de produção.

O deploy usa `pnpm build` com o adapter Vercel. Para uma prévia local, execute
`pnpm build:preview` e depois `pnpm preview`. Esse build usa o adapter Node e
grava em `dist-preview/`, preservando o artefato Vercel em `dist/`.
Nas listagens, o preview Node reutiliza a imagem de compartilhamento das capas remotas
ou uma ilustração local quando a origem está indisponível. Na Vercel, as capas continuam
passando pelo otimizador de imagens. Para conferir o preview em execução na porta 4321,
rode `node scripts/check-preview.mjs` em outro terminal.
O container de produção também usa esse servidor Node standalone; a CI inicia
o container e verifica rotas, busca, 404 e imagens otimizadas.

### Início rápido

```powershell
.\docker.ps1 up
```

```bash
docker compose up -d
```

Comandos úteis:

```powershell
.\docker.ps1 up
.\docker.ps1 down
.\docker.ps1 logs
.\docker.ps1 check
.\docker.ps1 shell
.\docker.ps1 prod
```

```bash
make up
make down
make logs
make check
make shell
make prod
```

Documentação relacionada:

- [`docker/QUICKSTART.md`](./docker/QUICKSTART.md)
- [`docker/GUIDE.md`](./docker/GUIDE.md)
- [`docker/TROUBLESHOOTING.md`](./docker/TROUBLESHOOTING.md)
- [`docker/INDEX.md`](./docker/INDEX.md)

## Conteúdo

### Novo post de blog

Crie um arquivo em `src/content/blog/`:

```md
---
title: "Título do post"
description: "Descrição curta para SEO"
publishDate: 2026-04-02
updatedDate: 2026-04-02
tags: ["ia", "educacao", "inovacao"]
img: "/assets/blog_imgs/exemplo.webp"
img_alt: "Descrição da imagem"
---
```

### Novo trabalho

Crie um arquivo em `src/content/work/`:

```md
---
title: "Título do trabalho"
description: "Resumo do projeto"
publishDate: 2026-04-02
updatedDate: 2026-04-02
tags: ["pesquisa", "ia", "educacao"]
img: "/assets/blog_imgs/exemplo.webp"
img_alt: "Descrição da imagem"
---
```

Regras importantes:

- use caminhos absolutos em imagens, como `/assets/blog_imgs/nome.webp`;
- mantenha slugs em lowercase-hyphenated;
- valide com `pnpm astro check` antes de abrir PR;
- prefira WebP/AVIF e mantenha assets públicos abaixo de 5 MB.

## Qualidade, CI e Deploy

### CI

O workflow em [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) executa:

- `pnpm install --frozen-lockfile`
- `pnpm run audit` (gate obrigatório para high/critical)
- `pnpm astro check`
- `pnpm run check:assets` e `pnpm run check:membrane`
- `pnpm run test:unit`
- `pnpm run test:browser` com Chromium
- `pnpm build`

### Vercel

O deploy usa:

- `pnpm install`
- `pnpm build`
- headers de segurança globais;
- cache dedicado para `/search-data.json`, `/_astro/*`, `/rss.xml` e `/favicon.svg`.

## Documentação do Repositório

- [`AGENTS.md`](./AGENTS.md): instruções para agentes e automação
- [`CLAUDE.md`](./CLAUDE.md): guia operacional para Claude Code
- [`.github/copilot-instructions.md`](./.github/copilot-instructions.md): contexto para GitHub Copilot
- [`design-system/DESIGN-SYSTEM.md`](./design-system/DESIGN-SYSTEM.md): tokens, princípios e semântica visual
- [`docker/INDEX.md`](./docker/INDEX.md): hub da documentação Docker

## Licença

O código está sob a licença MIT. Textos, imagens e mídias autorais usam CC BY-NC 4.0. Consulte [`LICENSE`](./LICENSE).

## Contato

- Website: [www.dcesares.dev](https://www.dcesares.dev)
- LinkedIn: [Isaac D'Césares](https://www.linkedin.com/in/isaacdcesares)
- GitHub: [@idcesares](https://github.com/idcesares)
- RSS: [www.dcesares.dev/rss.xml](https://www.dcesares.dev/rss.xml)

