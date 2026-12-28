# Instructions to AI Agents for Portfolio Website

## Visão Geral

Este é o **portfólio profissional de tecnologia educacional** do Isaac D'Césares, construído com **Astro 7** em `output: 'server'`, prerender nas páginas públicas e deploy na **Vercel**. O site combina collections de conteúdo (blog/work), uma vitrine `/dev`, busca interativa e filtragem, servindo como plataforma para mostrar pesquisas, palestras, projetos e expertise em tecnologia educacional.

**Contexto**: Site pessoal de um pesquisador e coordenador de tecnologia educacional no Sesc Nacional, com foco em inovação educacional, IA na educação e transformação digital.

**Quando usar este agente**: Para desenvolver features, corrigir bugs, adicionar conteúdo, otimizar performance, ou manter a arquitetura do portfólio. **Não-objetivos**: Mudanças que comprometam a identidade visual, performance ou acessibilidade.

## Hard rules

Valem para todo agente, em toda tarefa. Mudar uma delas é decisão do Isaac.

### O site vive ligado à The Membrane

O portfólio é uma das grandes representações do que o Isaac constrói, e o design system em que ele roda faz parte disso. Por isso os dois andam ligados.

1. **O que é do sistema nasce na Membrane.** Token, componente, opção, fonte, marca ou comportamento que serviria a outra peça entra primeiro em [The-Membrane](https://github.com/idcesares/The-Membrane), sai numa versão e só então chega aqui, com `pnpm sync:membrane --ref <tag>`.
2. **A distribuição não se edita aqui.** `design-system/` e `public/assets/membrane-visuals/` só mudam pelo sync. A exceção é `design-system/PROFILE.md`, que o portfólio mantém como fonte factual aprovada.
3. **No site fica o que é do site:** conteúdo, composição das páginas e ajustes locais feitos com tokens semânticos e com as variáveis `--mp-*` dos componentes.
4. **Faltou algo no sistema?** Pare e proponha ao Isaac a mudança na Membrane. Não crie uma versão local para seguir em frente.
5. **Cópia adiantada é temporária.** Só vale para código que já está na Membrane e espera a próxima versão. O topo do arquivo diz a origem, o commit e quando ele sai, e ninguém o edita aqui. Hoje existe uma, `src/utils/osmosis.mjs`: quando uma versão trouxer a Osmose, inclua o arquivo no sync e apague a cópia.

**O que `pnpm check:membrane` barra**, no `pnpm check` e na CI: classe `mp-*` ou `type-*` que não existe, opção `data-*` fixa fora do manifest e, no CSS do site, cor crua, token primitivo, depreciado ou desconhecido.

**O que ele não vê e depende de você:**

- edição manual na distribuição ou na cópia da Osmose;
- componente ou token criado no site que deveria nascer na Membrane;
- classe `mp-*` redesenhada no CSS do site, além de um ajuste local;
- cor crua em `style=""`, SVG ou JavaScript, e medida, duração ou fonte solta no CSS;
- versão da Membrane atrás da última publicada.

## Layout do Repositório

```
├── src/
│   ├── assets/             # Imagens importadas via Astro (ex: portrait.webp)
│   ├── components/          # Componentes Astro reutilizáveis (PascalCase)
│   ├── content/            # Collections (blog/, work/) com schemas Zod
│   ├── data/               # Dados tipados para superfícies como /dev
│   ├── layouts/            # Layouts base (BaseLayout.astro)
│   ├── pages/              # Rotas e API endpoints (kebab-case)
│   ├── styles/             # global.css: importa design-system/membrane.css + tema Tailwind da Membrane
│   ├── utils/              # Utilitários TypeScript
│   ├── content.config.ts   # Schema das collections
│   └── env.d.ts
├── public/
│   ├── assets/             # Imagens estáticas otimizadas
│   │   ├── blog_imgs/      # Imagens de posts do blog
│   │   └── backgrounds/    # Backgrounds responsivos
│   ├── favicon.svg
│   ├── llms.txt            # Instruções para LLMs
│   ├── llms-full.txt       # Instruções completas para LLMs
│   └── robots.txt
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/          # CI (astro check + build) e Docker test
├── design-system/          # Distribuição da Membrane v3.3.0 (membrane.css, components/, tokens/, fonts/, brand/, specs) — gerada por `pnpm sync:membrane`, não editar
├── docker/                 # Docs e scripts Docker
├── astro.config.mjs        # Configuração Astro + integrações
├── docker-compose.yml      # Compose dev
├── docker-compose.prod.yml # Compose preview de produção
├── Dockerfile              # Imagem dev/prod
├── remark-reading-time.mjs # Plugin custom de reading time (PT-BR)
├── rehype-membrane-code.mjs # Blocos de código → mp-code-block (cabeçalho, copiar, tema Shiki via tokens)
├── tailwind.config.cjs     # Tailwind content scan fallback
├── vercel.json             # Deploy config + security headers + caching
└── tsconfig.json           # TypeScript strict mode
```

## Ambiente e Pré-requisitos

### Opção 1: Docker (Recomendado - Machine Agnostic)

**Versões**:
- Docker Desktop (qualquer versão recente)
- Docker Compose (incluído no Docker Desktop)

**Setup Rápido**:
```bash
# Windows PowerShell
.\docker.ps1 up

# Linux/macOS ou terminal padrão
docker compose up -d
```

**Documentação**:
- Ver [docker/QUICKSTART.md](./docker/QUICKSTART.md) para início rápido
- Ver [docker/GUIDE.md](./docker/GUIDE.md) para guia completo
- Ver [docker/TROUBLESHOOTING.md](./docker/TROUBLESHOOTING.md) para problemas

**Dev Container**: VSCode Dev Containers configurado (`.devcontainer/devcontainer.json`)

### Opção 2: Instalação Local

**Versões**:
- Node.js >= 24.0.0 <25
- pnpm >= 10 <11 (package manager obrigatório)
- TypeScript strict mode habilitado

Use `pnpm@10.34.9`, fixado em `packageManager` e no Dockerfile. Se necessário, use `corepack pnpm` para evitar conflitos com o pnpm global. Mantenha o `pnpm-workspace.yaml` local: ele isola instalações e auditorias de workspaces ancestrais. `@astrojs/check` e TypeScript são dependências de desenvolvimento explícitas.

**Variáveis de Ambiente** (opcional):
- Não há secrets críticos (analytics são públicos)
- Vercel injeta automaticamente `VERCEL_URL` em production

## Comandos Essenciais

### Com Docker

**Comandos PowerShell (Windows)**:
```powershell
.\docker.ps1 up       # Iniciar desenvolvimento
.\docker.ps1 down     # Parar containers
.\docker.ps1 logs     # Ver logs
.\docker.ps1 build    # Rebuild da imagem
.\docker.ps1 restart  # Reiniciar containers
.\docker.ps1 clean    # Limpar containers/volumes
.\docker.ps1 prod     # Preview de produção
.\docker.ps1 check    # Validar código
.\docker.ps1 shell    # Acessar shell do container
```

**Comandos Make (Linux/macOS/Windows com make)**:
```bash
make up       # Iniciar desenvolvimento
make down     # Parar containers
make logs     # Ver logs
make build    # Rebuild da imagem
make restart  # Reiniciar containers
make clean    # Limpar containers/volumes
make prod     # Preview de produção
make check    # Validar código
make shell    # Acessar shell do container
```

**Docker Compose direto**:
```bash
docker compose up -d          # Iniciar
docker compose down           # Parar
docker compose logs -f        # Ver logs
docker compose exec portfolio-dev sh  # Shell
```

### Instalação Local (sem Docker)

**Instalação**:
```bash
pnpm install
```

**Desenvolvimento** (hot reload em http://localhost:4321):
```bash
pnpm dev
```

**Build** (SSR para Vercel):
```bash
pnpm build
```

**Preview** (testar build localmente):
```bash
pnpm build:preview
pnpm preview
```

O preview usa o adapter Node standalone e `dist-preview/`; `pnpm build` continua
gerando o deploy Vercel em `dist/`. O container de produção inicia diretamente
`node dist-preview/server/entry.mjs` e a CI verifica seu funcionamento real.

**Validação TypeScript + Content**:
```bash
pnpm astro check
```

**Checagem completa antes do commit**:
```bash
pnpm check
```

**Auditoria de dependências**:
```bash
pnpm audit
```

## Padrões de Código

**TypeScript**: Configuração `strict` obrigatória. Todos os componentes devem usar `interface Props { }`.

**Naming Conventions**:
- Componentes: `PascalCase.astro` (ex: `PostPreview.astro`)
- Pages: `kebab-case.astro` (ex: `about.astro`)
- Content slugs: `lowercase-hyphenated`
- Dynamic routes: `[...slug].astro` com `getStaticPaths()` e `prerender = true`

**Styling**: 
- Tailwind v4 via `@tailwindcss/vite`
- O site é uma execução da Membrane: use os componentes `mp-*` da biblioteca (catálogo em `design-system/components/manifest.json`) antes de escrever CSS. Layout com `mp-container`, `mp-stack`, `mp-cluster`, `mp-grid`, `mp-section` (`data-gap` na escala 0–16).
- Opções como `data-*` com valores do manifest; estado só por atributos nativos/ARIA. CSS próprio consome tokens semânticos (nunca primitivos como `--color-teal`).
- Tailwind só com o tema da Membrane (`design-system/tokens/membrane-tailwind.css`): utilitários `mp-` (ex.: `bg-mp-surface`, `text-mp-fg`); a paleta padrão do Tailwind não existe.
- `pnpm check:membrane` valida tudo isso.

**Component Variants**: Use prop `variant?: 'default' | 'compact'` em componentes como `PostPreviewEnhanced.astro` e `PortfolioPreviewEnhanced.astro`.

## Testes e Qualidade

**Validação Automática**:
- CI Docker: valida Compose em Linux/Windows; builds e execução dos containers Linux usam runners Ubuntu.
- `astro check` valida TypeScript + content collections
- `pnpm check:membrane` valida conformidade com a Membrane (classes, opções, tokens)
- `pnpm test:browser` roda axe-core em todas as páginas nos dois temas, overflow em 390px, teclado, busca, tema, fontes e consentimento
- Build sem erros é gate obrigatório para deploy
- Vercel executa `pnpm build` automaticamente

**Content Validation**: Collections têm schemas Zod rigorosos (título, descrição, datas, tags, imagem obrigatórios).

**Performance Gates**:
- Vercel Analytics monitora Core Web Vitals
- Images lazy loading obrigatório
- Search endpoint cached (5min) via `vercel.json` + headers no endpoint

## Segurança, Dados e Segredos

**Segredos**: 
- ✅ **PODE** usar analytics públicos (Google Analytics, Vercel Analytics)
- ❌ **NUNCA** commitar tokens/keys privados
- Vercel injeta variáveis de ambiente automaticamente

**Dados Sensíveis**: 
- Conteúdo é público (portfólio/blog)
- Imagens devem ser otimizadas antes do upload
- **Evitar**: Arquivos > 5MB em `public/assets/`

**Execução Segura**:
- ✅ **PODE** rodar: `pnpm dev`, `pnpm build`, `pnpm astro check`
- ❌ **EVITAR**: comandos que modifiquem `package.json` sem revisão
- ❌ **NUNCA** instalar dependências não auditadas

## Fluxo de Contribuição

**Branches**: `main` é production, features via PRs curtos.

**Commits**: Mensagens em inglês, descritivas:
```
feat: add search filtering by tags
fix: mobile navigation accessibility
docs: update content collection schema
```

**PR Checks**:
- [ ] `pnpm astro check` passa sem erros
- [ ] `pnpm build` executa com sucesso
- [ ] Novos components têm interface Props tipada
- [ ] Imagens otimizadas (WebP quando possível)
- [ ] Content segue schema das collections

## Operação e Depuração

**Desenvolvimento Local**:
```bash
pnpm dev --host 0.0.0.0    # Acesso remoto na rede
pnpm dev --port 3000        # Porta customizada
```

**Debug de Build**:
```bash
pnpm build --verbose        # Output detalhado
pnpm build:preview && pnpm preview # Testar o build Node localmente
```

**Health Checks**:
- `http://localhost:4321/` - Homepage
- `http://localhost:4321/search-data.json` - API de busca
- `http://localhost:4321/rss.xml` - Feed RSS

**Logs**: Vercel Functions logs disponíveis no dashboard para debugging de SSR.

## Áreas Sensíveis e "Gotchas"

**Content Collections**:
- ❌ **ERRO COMUM**: Esquecer campos obrigatórios (title, description, publishDate, updatedDate, tags, img)
- ✅ **SOLUÇÃO**: Sempre validar com `pnpm astro check` antes do commit

**Caching**:
- `/search-data.json` cached por 5min (definido em `vercel.json` e no endpoint; manter em sync)
- Build time cache pode causar stale content - limpar `.astro/` se necessário   

**Images**:
- ❌ **ERRO**: Referencias relativas em markdown (ex: `./image.jpg`)
- ✅ **CORRETO**: Paths absolutos (ex: `/assets/blog_imgs/image.webp`)
- Usar `loading="lazy" decoding="async"` obrigatoriamente

**Dynamic Routes**:
- Sempre implementar `getStaticPaths()` com `prerender = true`
- Slugs devem seguir padrão `lowercase-hyphenated`

**Windows + Vercel Adapter**:
- `pnpm build` pode falhar com `EPERM: operation not permitted, symlink` ao gerar `.vercel/output`
- Solução: habilitar Developer Mode, rodar terminal como Admin ou usar WSL/Docker/Linux
- Se o deploy é via Git na Vercel, o build em produção ocorre em Linux e o erro local pode ser ignorado

## Content Management

**Blog Posts** (`src/content/blog/`):
```yaml
# Frontmatter obrigatório
title: "Título em Português"
description: "Descrição SEO (150-160 chars)"
publishDate: 2025-01-15
updatedDate: 2025-01-15
tags: ["ai", "educacao", "inovacao"]
img: "/assets/blog_imgs/nome-otimizado.webp"
img_alt: "Alt text descritivo" # opcional, mas recomendado
```

**Work Portfolio** (`src/content/work/`):
- Schema idêntico ao blog
- Foco em projetos profissionais e pesquisas
- Usar tags técnicas relevantes

**Search System**:
- Endpoint `/search-data.json` gera dados para Fuse.js
- Filtros por tags, termo de busca, ordenação (newest/oldest/alphabetical)
- Client-side JS usa `data-filterable-item` attributes

## Performance e SEO

**Rendering Mode**: Hybrid SSR com páginas estáticas prerendered. Todas as páginas usam `export const prerender = true` para geração estática no build.

**Navigation**: MPA (Multi-Page Application) com prefetch nativo do Astro. View transitions removidas para evitar FOUC.

**Core Web Vitals**: Monitorados via Vercel Analytics + Speed Insights.

**Image Optimization**: 
- Imagens servidas de `public/` ou importadas de `src/assets/`
- Preferir WebP/AVIF
- Usar `loading="lazy"` + `decoding="async"` (exceto hero)
- Vercel Image Service habilitado
- Responsive images com `layout: 'constrained'`

**Animations**: 
- Scroll reveal via `data-animate` attributes (`fade-up`, `scale-up`)
- CSS-only animations (sem JavaScript view transitions)
- Respeita `prefers-reduced-motion`

**Bundle Size**: 
- Tailwind purged automaticamente
- Componentes tree-shaken
- Fuse.js em chunk separado (`manualChunks`)
- Experimental SVGO optimization para SVGs

**Font Loading**: 
- Fontes da Membrane, auto-hospedadas em `design-system/fonts/` e carregadas por `membrane.css`, com fallbacks métricos
- `MainHead.astro` faz preload das duas faces do topo da página
- Nada de Google Fonts nem de outra origem externa

**SEO**: 
- Meta tags via `astro-seo`
- Sitemap auto-gerado
- RSS feed em `/rss.xml` (prerendered)
- JSON-LD structured data (quando aplicável)

## Deploy e CI/CD

**Vercel Integration**:
- Deploy automático via Git push
- Vercel Functions (SSR via adapter)
- Analytics + Speed Insights habilitados
- Security headers (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, etc.)
- Immutable cache (1 year) para assets em `/_astro/*`
- Custom headers para CORS (search endpoint)

**Build Process**:
1. `pnpm install` (ignoredBuiltDependencies: esbuild)
2. `pnpm build` (output: server, format: file, trailingSlash: ignore)
3. Deploy para Vercel (SSR)

**Environment**:
- Production: https://dcesares.dev
- Preview: URLs automáticos via Vercel PRs

## Licença, Contato e Atualização

**Licença**: Veja `LICENSE` (conteúdo pessoal, código open source típico)

**Contato**: 
- Maintainer: Isaac D'Césares (@idcesares)
- Issues: GitHub Issues neste repositório
- Email: Disponível no site/perfil

**Atualização deste arquivo**: 
- Revisar quando há mudanças na arquitetura
- Manter sincronizado com `README.md` 
- PRs que alteram workflow devem atualizar seções relevantes

_Atualizado em: 28/12/2026 — Este `AGENTS.md` é documentação viva; mantenha-o coeso com README/CI._
