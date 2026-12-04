---
title: "Padline: um endereço para escrever junto"
description: "Do Dontpad na graduação ao Padline, um bloco de notas colaborativo de código aberto, com Markdown, edição offline e uma URL para escrever junto em tempo real."
publishDate: 2026-12-04T09:00:00-03:00
updatedDate: 2026-12-04T09:00:00-03:00
img: ../../assets/covers/padline.webp
img_alt: "Editor do Padline com uma anotação de aula em Markdown à esquerda e a prévia formatada à direita."
tags:
  - Desenvolvimento web
  - Código aberto
  - Colaboração
  - Cloudflare Workers
---

Na graduação, quando alguém precisava me passar um trecho de código durante a aula, muitas vezes a gente resolvia com o Dontpad. Bastava combinar um endereço, abrir no navegador e colar o código. Quem abria o mesmo endereço conseguia ver o texto e editar ali mesmo. Descobri o Dontpad nessa época e acabei usando bastante. Para uma troca tão pequena, fazia todo sentido que a ferramenta também fosse simples.

Com o tempo, comecei a sentir falta de algumas coisas. Queria poder organizar uma nota com títulos, listas e blocos de código em Markdown. Também queria continuar escrevendo se a conexão caísse e ter um jeito de lidar com abuso em um espaço aberto. Quando comecei a experimentar com agentes de código, voltei a essa ideia. Dava para revisitar o que eu gostava no Dontpad com as ferramentas que tenho hoje?

Foi dessa pergunta que nasceu o **Padline**, um bloco de notas colaborativo de código aberto. Você abre um endereço, começa a escrever e quem estiver ali vê o texto mudar em tempo real. Sem conta, sem configuração. [Conheça o Padline](https://padline.page/).

## O endereço já é o bloco de notas

Você pode abrir um endereço como `padline.page/anotacoes-da-aula` direto no navegador. A página já está disponível para escrever, e o documento só começa a ser salvo quando alguém digita. É o tipo de espaço que eu usaria para compartilhar um comando durante uma aula, montar uma lista com alguém ou passar adiante um rascunho que pode ser descartado depois.

Na captura que abre o post, a mesma anotação aparece em texto simples de um lado e na prévia de Markdown do outro. Dá para misturar títulos, tarefas e blocos de código no mesmo documento. Se você quiser guardar uma cópia, pode baixar o conteúdo em `.md` ou `.txt`. A interface tem temas claro, escuro e do sistema, com versões em português, inglês, espanhol, francês, alemão e italiano. [Guia de uso do Padline](https://github.com/idcesares/padline/blob/main/docs/user-guide.md).

**Todo pad é público.** Qualquer pessoa que conheça o endereço pode ler e editar. Use para textos que você ficaria à vontade em compartilhar publicamente e mantenha fora do pad senhas, chaves, arquivos `.env`, hashes de credenciais e arquivos internos ou confidenciais.

Como eu hospedo a instância pública, lidar com abuso faz parte de manter o projeto no ar. Dá para denunciar um pad pelo próprio aplicativo. No painel de moderação, protegido pelo Cloudflare Access, eu posso revisar a denúncia, limpar o conteúdo ou bloquear o endereço. [Decisão de arquitetura sobre moderação](https://github.com/idcesares/padline/blob/main/docs/adr/0002-lean-moderation.md).

## O que acontece enquanto a gente escreve

Escolhi a Cloudflare porque a arquitetura se encaixava bem na ideia de que cada endereço tem um documento próprio. Um Worker serve os arquivos da aplicação, atende às rotas HTTP e encaminha as conexões WebSocket. Cada pad tem uma sala, implementada como um **Durable Object** com armazenamento em SQLite. É ali que ficam o documento e as conexões de quem está com aquele endereço aberto.

No navegador, a aplicação usa TypeScript e Vite, com CodeMirror 6 no editor e Yjs na sincronização. Quando duas pessoas digitam ao mesmo tempo, o Yjs combina as alterações. Na gravação abaixo, abri o mesmo pad em duas janelas de uma instância local. Primeiro, escrevi “Testar em dupla” na janela da esquerda. Depois, acrescentei “Comparar resultados” na da direita. Em ambos os casos, o texto apareceu do outro lado enquanto eu escrevia.

<figure>
  <video controls playsinline preload="none" width="1440" height="432" poster="/assets/blog_imgs/padline-video-poster.webp" aria-label="Demonstração do Padline com edição sincronizada entre duas janelas">
    <source src="/assets/blog_imgs/padline-edicao-ao-vivo.mp4" type="video/mp4">
    <a href="/assets/blog_imgs/padline-edicao-ao-vivo.mp4">Baixar o vídeo da edição ao vivo</a>
  </video>
  <figcaption>Edição ao vivo em duas janelas do Padline. Vídeo sem áudio.</figcaption>
</figure>

Cada pad visitado também fica em uma cópia local no IndexedDB. Se a conexão cair enquanto você está escrevendo, dá para continuar. Quando ela volta, o Yjs integra o que ficou no seu navegador com as alterações que chegaram à sala nesse intervalo. [Arquitetura do Padline](https://github.com/idcesares/padline/blob/main/docs/architecture.md).


<figure>
  <img src="/assets/blog_imgs/padline-offline.webp" alt="Editor com o aviso Sem conexão e a nova linha Revisar quando a conexão voltar no final da nota." width="1160" height="460" loading="lazy" decoding="async">
  <figcaption>O aviso de conexão aparece enquanto acrescento uma nova linha à anotação.</figcaption>
</figure>

## Construir com agentes e abrir o código

Usei agentes de código na implementação, na refatoração e nos testes. Fiquei com as decisões de produto e de arquitetura, a escrita das especificações e a revisão do trabalho. Essa experiência me fez dedicar mais atenção a descrever o comportamento que eu queria. O que deve acontecer se duas pessoas editarem ao mesmo tempo? E se uma delas ficar offline no meio da edição? O editor e a sincronização funcionam sem chamadas a modelos. [Como o projeto é desenvolvido](https://github.com/idcesares/padline#how-this-is-built).

Tenho orgulho de colocar o Padline no ar porque consigo imaginar a gente usando essa ferramenta na mesma situação em que conheci o Dontpad. Se quiser testar, abra um pad em duas abas e escreva em uma delas. Depois, experimente mandar o link para alguém. [Abrir o Padline](https://padline.page/).

O Padline também está na [vitrine de projetos do portfólio](/dev/#project-padline). O código está no GitHub sob licença MIT. O repositório tem instruções para rodar localmente, publicar sua própria instância na Cloudflare com o Wrangler e contribuir com o projeto. Se você usar o Padline numa aula ou encontrar outro uso para ele, vou gostar de saber como foi. [Repositório no GitHub](https://github.com/idcesares/padline) · [Como contribuir](https://github.com/idcesares/padline/blob/main/CONTRIBUTING.md).
