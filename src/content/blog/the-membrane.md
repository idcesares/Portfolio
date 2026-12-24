---
title: "The Membrane: o mesmo critério para texto, imagem e código"
description: "Como The Membrane, o design system de código aberto que mantenho desde janeiro e que antes se chamava The Membrane Palette, organiza este portfólio, a minha escrita e o trabalho com agentes de IA."
publishDate: 2026-12-23T18:00:00-03:00
updatedDate: 2026-12-23T18:00:00-03:00
img: ../../assets/covers/the-membrane.webp
img_alt: "Três peças da Membrane lado a lado: um arco aberto com a pergunta O que você vê?, o mesmo arco como um sol sobre ondas e, por fim, como um guarda-chuva na chuva."
tags:
  - Design system
  - Código aberto
  - Agentes de IA
  - Desenvolvimento web
---

O mesmo arco pode virar um pôr do sol ou um guarda-chuva. Basta colocar ondas embaixo dele, ou chuva em volta. Gosto dessa sequência porque ela cabe em três quadros e resume uma pergunta que atravessa quase tudo o que eu faço. O que precisa vir junto para que outra pessoa consiga ver o que eu vi?

**The Membrane** é o jeito que encontrei de responder a essa pergunta com alguma organização. Eu queria dar forma ao modo como organizo as ideias, que é criativo e sistemático ao mesmo tempo. Na prática, isso significava sistematizar a criatividade: uma estrutura que deixasse a criação solta, sem prender cada peça a um formato, e que ainda assim mantivesse um fluxo visual inevitavelmente meu. Também queria que os agentes com quem trabalho pudessem pôr a expertise técnica deles dentro desse critério.

Até aqui, ela se chamava The Membrane Palette. O nome fazia sentido quando o projeto era uma paleta de cores, mas hoje ela é o design system por trás deste portfólio: componentes, fontes, cores e também as regras de escrita que uso em texto, imagem e software. Uma paleta é só uma parte disso, então o nome ficou com a parte que explica o resto. O código é aberto, sob licença MIT.

<p><a class="mp-button" href="https://membrane-palette.dcesares.dev/">Explorar a Membrane</a></p>

## O que passa pela membrana

Na versão atual, a membrana é a passagem entre o que eu percebo e o que outra pessoa pode experimentar por conta própria. Às vezes isso é só o espaço em volta de uma fotografia. Em outras, é o motivo de recomendar uma ferramenta, ou a possibilidade de desfazer uma escolha numa interface.

O sistema trabalha com dois registros sobre uma base neutra. O registro humano usa terracota, âmbar e bordô, com a Fraunces nos títulos. O registro digital usa o verde-azulado e o grafite, com a JetBrains Mono no código. Entre os dois fica a base em creme e cinza quente, com a Instrument Sans no texto corrido. Quando uma leitura vira outra, um terceiro registro marca a travessia com uma borda que vai da terracota ao verde-azulado. Ele não acrescenta cor nova, só mostra onde a passagem aconteceu.

## De uma paleta a um sistema

Tudo começou com a paleta, numa tentativa de criar designs reproduzíveis. A virada não aconteceu num momento só. Conforme fui estudando design systems e observando o que os agentes tornavam possível, fui entendendo como a proposta podia evoluir. As versões contam esse caminho:

- **1.0, em janeiro:** os primeiros tokens de cor, tipografia, espaçamento e movimento.
- **2.0, em julho:** todos os valores passaram a sair de um único arquivo JSON, no formato DTCG. O CSS virou resultado do build, com cores em OKLCH e modo escuro resolvido em cada token.
- **2.2, em outubro:** a camada verbal ganhou três arquivos separados, um para fatos sobre mim, um para o jeito como escrevo e um para a aplicação pública da marca.
- **3.0, em dezembro:** a definição da própria membrana mudou, e o showcase passou a ser algo que se faz, além de algo que se lê.
- **3.2, também em dezembro:** o sistema passou a se chamar The Membrane, sem mudar nenhuma classe nem token.

A 2.2 nasceu de um problema bem concreto. Biografia, voz e exemplos fictícios moravam no mesmo lugar, e um agente que lesse o repositório podia tomar um exemplo ilustrativo como fato sobre mim. Separar `PROFILE.md`, `VOICE.md` e `BRAND-VOICE.md` resolveu isso. O primeiro diz o que é verdade, o segundo descreve como eu escrevo e o terceiro trata de como essa voz aparece em público.

A 3.0 mexeu na ideia. Até ali, eu descrevia a membrana como uma zona de tradução entre um lado humano e um lado digital. Na versão 3, ela passou a ser a passagem de uma percepção para outra pessoa. A mudança parece pequena no texto, mas trocou os exemplos do sistema inteiro. Os componentes, que antes mostravam cursos e turmas, hoje mostram passeios, desenhos, fotografias e coleções.

## Como ela organiza este portfólio

Este site é uma execução da Membrane. A pasta `design-system/` do repositório traz a biblioteca exatamente como ela é publicada, com a versão fixada num arquivo de trava. Quando a Membrane muda, o portfólio recebe a mudança por um comando de sincronização, e não por edição manual. Os cards da [página de projetos](/dev/), a curadoria do [Tech Signal](/tech-signal/) e este post usam os mesmos componentes, como `mp-card`, `mp-tag` e `mp-button`. O meu site de fotografia, o [art.dcesares.dev](https://art.dcesares.dev/), também instala a Membrane direto do repositório.

Antes de cada build, o `pnpm check:membrane` confere o código do site contra o catálogo da biblioteca. Uma classe que não existe, uma opção fora da lista permitida ou uma cor escrita direto no CSS fazem a verificação falhar. Assim, uma decisão visual nova precisa entrar primeiro na Membrane para depois aparecer aqui.

Os arquivos de perfil e de voz viajam na mesma pasta. Quem escreve neste site, seja eu ou um agente, parte dos mesmos fatos e das mesmas regras de escrita.

## Começar pela conversa

Quase tudo o que faço hoje começa como uma conversa com agentes. A ideia é construir espaços e produtos colaborativos em que pessoas e agentes trabalhem sobre a mesma base. Para isso funcionar, um agente precisa da mesma referência que eu daria a uma pessoa da equipe, só que num formato que ele consiga ler e conferir.

Por isso a Membrane tem uma camada pensada para agentes. O `llms.txt` funciona como índice e reúne as regras da casa. O `manifest.json` descreve a API exata de cada componente: as classes válidas, as opções aceitas, os estados e exemplos de HTML prontos para copiar. O build falha se um exemplo da documentação usar uma classe, uma opção ou um token que o CSS não implementa.

A camada verbal também é verificada. Na 3.0, o showcase ainda trazia um exemplo com meu nome ao lado de um curso fictício e de um número de pessoas formadas que nunca existiu. Era conteúdo de exemplo, mas estava perto demais do meu nome para ser lido como exemplo. Hoje o `check:verbal` reprova quando o nome aparece ao lado de um curso, de um público ou de uma métrica, e um teste prova que essa regra falha quando é quebrada.

## Por que mostrar agora

No caminho, a Membrane me ajudou a entender como a minha própria cabeça funciona. Hoje consigo criar com ela interfaces criativas e orgânicas, que servem a quem usa e carregam um pouco da minha identidade. Ela também me dá um jeito de orientar sistemas inteligentes para que reflitam o que está na minha cabeça.

A mesma ideia também pode ganhar outras formas. Eu me organizo com mais facilidade no visual e no audiovisual, e as regras de escrita, que moram no mesmo sistema que as cores, ajudam o que eu penso a virar texto sem deixar de ser meu. Assim, uma ideia ganha mais de uma perspectiva, para quem prefere ver e para quem prefere ler.

Isso ainda está longe de pronto. Foram muitas iterações até aqui, e o processo continua, assim como a ideia que a gente faz de si mesmo.

Mesmo assim, acho que o sistema chegou a um ponto em que vale compartilhar. São 35 componentes, fontes auto-hospedadas e tokens com valores para o tema claro e o escuro. O build mede 274 pares de contraste em 14 componentes. Os testes rodam no Chromium, no Firefox e no WebKit, e cada mudança fica registrada no [histórico de versões](https://github.com/idcesares/The-Membrane/blob/master/CHANGELOG.md).

Também ficou claro o que ainda falta. Os testes manuais com leitor de tela não foram feitos, e o próprio repositório registra isso como pendente. Quatro componentes, o Combobox, o Chart, o Toast e o Menu, continuam em beta, porque a API deles ainda pode crescer.

## Experimente

No [passeio do showcase](https://membrane-palette.dcesares.dev/#drawings), você decide quais detalhes de um desenho entram no mapa: a poça, um banco ou a sombra de uma árvore. O desenho não muda. O mapa mostra o que você manteve, e a gravura que dá para baixar no final acompanha essas escolhas.

Para usar a biblioteca numa página, basta um link:

```html
<link rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/idcesares/The-Membrane@3.2.0/membrane.css">
<button class="mp-button" type="button">Salvar rascunho</button>
```

A Membrane também está na [vitrine de projetos do portfólio](/dev/#project-membrane-design-system). O código, a documentação e o guia para agentes estão no GitHub. Se você usar a Membrane num projeto seu, vou gostar de saber o que ficou de fora do mapa. [Repositório no GitHub](https://github.com/idcesares/The-Membrane) · [Referência dos componentes](https://membrane-palette.dcesares.dev/reference/).

---

*Este artigo teve apoio de IA generativa na redação. Os fatos sobre a Membrane vêm do repositório e do histórico de versões.*
