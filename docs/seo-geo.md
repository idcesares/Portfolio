# Busca, respostas de IA e autoria

Auditoria de 13 de dezembro de 2026 · [www.dcesares.dev](https://www.dcesares.dev/)

## O que a produção já entrega

Consultei o sitemap e as 45 páginas listadas. Todas responderam com HTTP 200, um H1, URL canônica correspondente e títulos e descrições exclusivos. Os 34 endereços distintos de imagem no JSON-LD responderam como imagens. O domínio sem www e a rota sem barra convergiram para a versão canônica no teste de /about/. Uma rota inexistente e /about.html devolveram 404. RSS, robots, os dois guias de IA e o índice de sitemaps responderam com 200. São testes de acesso público. A cobertura real do índice depende dos consoles dos buscadores.

O [perfil público do GitHub](https://github.com/idcesares) já informa https://dcesares.dev como site. A consulta pública de TXT foi inconclusiva. Não foi possível confirmar a titularidade nos consoles, as métricas de campo ou a cobertura de citações por assistentes.

A única URL do sitemap sem link interno encontrado foi /meme/, uma surpresa compartilhável. Mantive seu comportamento. Se a intenção for escondê-la da busca, retirar do sitemap e emitir noindex em conjunto.

## Correções no código

- Os 14 posts e 19 trabalhos apontavam para um identificador de pessoa sem nome e perfil no próprio documento. Agora o leitor vê a assinatura e o JSON-LD identifica a mesma pessoa em /about/#person, inclusive no Tech Signal. O perfil e os links sociais usam as mesmas URLs. [Orientação para autores](https://developers.google.com/search/docs/appearance/structured-data/article)
- O guia curto permitia uso comercial e o longo trazia instruções conflitantes. Ambos seguem a [licença do projeto](../LICENSE). A página, o feed e os metadados indicam [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) para conteúdo autoral. Código permanece MIT. Conferir créditos e permissões de material de terceiros ao publicar.
- O guia longo listava quatro itens de cada coleção na árvore. Agora relaciona todas as publicações públicas, com descrição, data e URL. O guia curto aponta para temas, curadoria e catálogo. Datas de build deixaram de aparecer como atualização editorial.
- As publicações permitem [prévias grandes](https://developers.google.com/search/docs/appearance/google-discover) com as imagens sociais existentes. Marquei os quatro convites de /deals/ como [links promocionais](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links). O RSS identifica o criador em cada item e aponta para si mesmo. Corrigi um link interno sem barra final.

## Validação local

O build da Vercel gerou 45 páginas no sitemap, com 45 títulos e descrições distintos. As 33 publicações têm lastmod no sitemap, autoria, licença e correspondência no catálogo completo. As 34 imagens sociais distintas existem no build. Os 14 itens do RSS têm criador e URL canônica. O comando pnpm check inclui a validação Astro, assets, Membrane, testes unitários e build. Os testes de regressão estão em [metadata.spec.ts](../tests/browser/metadata.spec.ts).

## Prioridades após o deploy

1. Conferir os proprietários da [propriedade de domínio no Search Console](https://support.google.com/webmasters/answer/9008080) e do [Bing Webmaster Tools](https://www.bing.com/webmasters/). Usar o TXT fornecido pelo console se a verificação ainda faltar. Conferir renovação do domínio, recuperação de acesso e autenticação em dois fatores no registrador, DNS, GitHub e Vercel. Guardar cópia da zona DNS e testar restauração do site a partir do Git.
2. Confirmar o envio de https://www.dcesares.dev/sitemap-index.xml nos dois consoles. Inspecionar /about/, /blog/base64-encoder-decoder/ e /work/5-ias-para-estudantes-universitarios-em-2025/. Comparar a canônica escolhida com a declarada e conferir o HTML rastreado. Usar o [teste de resultados avançados](https://search.google.com/test/rich-results) para perfil e artigo e o [validador Schema.org](https://validator.schema.org/) para CreativeWork. Não há garantia de destaque.
3. (23/12/2026: ORCID e Lattes entraram em `sameAs`, `identifier` e no rodapé com rel=me, a partir de `src/data/profile.ts`; a página Sobre ganhou um painel de blocos, um índice fixo de capítulos, trajetória e bios, e o `llms.txt` repete a ficha. A página `/research/`, Pesquisa e publicações, reúne as pesquisas ativas como `ResearchProject` e o arquivo por ano, com filtro por tipo feito só com CSS, e cada artigo é um `ScholarlyArticle` com DOI.) Confirmar que os perfis externos apontam de volta para o site. O atributo rel=me declara a relação deste lado. A [verificação recíproca](https://docs.joinmastodon.org/user/profile/) depende do serviço. Acrescentar ORCID, Lattes ou páginas institucionais somente após confirmar a identidade e a URL pública. Ao registrar palestras e pesquisa, incluir página do evento, coautores, material original e DOI quando houver.
4. Registrar a linha de base dos 28 dias anteriores à publicação e comparar com os 28 seguintes. Separar consultas pelo nome de Isaac das demais. Anotar datas de publicação, mudanças de título e campanhas para explicar variações.

| Pergunta | Indicador e fonte |
| --- | --- |
| Quais páginas chegam ao público? | Indexação, impressões, cliques e CTR por página e consulta no Search Console. |
| Onde o Google mostra o site em respostas? | Impressões e cliques no [relatório de IA generativa](https://support.google.com/webmasters/answer/16984139?hl=en). Esses dados já entram no total de busca. |
| Quais fontes são citadas? | Páginas citadas, temas e consultas no [AI Performance do Bing](https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/). Uma citação pode ocorrer sem visita. |
| Quem chega ao site? | Comparar referências de chatgpt.com, perplexity.ai, gemini.google.com e copilot.microsoft.com com páginas de entrada e contatos, respeitando o consentimento. Referência ausente limita a atribuição. |
| A experiência continua boa? | [Core Web Vitals](https://web.dev/articles/vitals) no percentil 75 por dispositivo. Metas de LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1. Usar Speed Insights e dados de campo quando houver amostra. |

## Decisões editoriais e experimentos

O [guia de IA do Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) prioriza páginas acessíveis, úteis e originais. O Google dispensa arquivos especiais para IA. Retirei a meta ai-citation e mantive os guias como índices opcionais. [Um estudo observacional de 2026](https://arxiv.org/abs/2610.15033) encontrou associação entre a correspondência com perguntas e citações em consultas comerciais. A amostra limita a extrapolação para educação em português.

Começar pelos textos sobre IA nos estudos e pesquisa com Perplexity. Para cada consulta real com impressões e poucos cliques, conferir se o título descreve a dúvida, responder no trecho pertinente, mostrar um exemplo próprio reproduzível e apontar a fonte primária. Registrar contexto, método, limites e data da revisão. Manter as perguntas frequentes quando forem úteis ao leitor e coincidirem com o conteúdo visível. Comparar com textos semelhantes sem edição. Não inferir causalidade de uma resposta isolada de um assistente.

- **Rastreadores.** Mantive a política aberta. [OAI-SearchBot e GPTBot](https://developers.openai.com/api/docs/bots) controlam busca e treinamento separadamente. Rever essa escolha com o titular se desejar restringir treinamento. Conferir bloqueios no CDN pelos logs antes de alterar regras.
- **IndexNow.** Considerar se houver atraso recorrente no Bing. [Exige comprovação por chave](https://www.indexnow.org/documentation.html). Enviar apenas URLs criadas, alteradas ou removidas após um deploy bem-sucedido. Não enviar previews.
- **Identidade e procedência.** [WebFinger](https://www.rfc-editor.org/rfc/rfc7033.html) faz sentido ao operar um identificador federado. [DID](https://www.w3.org/TR/did-core/) requer um caso de uso e gestão de chaves. Avaliar [C2PA](https://spec.c2pa.org/specifications/) para originais fotográficos quando houver assinatura na origem e teste de preservação após a otimização. Nenhum desses serviços foi ativado.
