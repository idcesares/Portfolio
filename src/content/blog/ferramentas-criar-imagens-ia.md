---
title: "Qual IA usar para criar e editar imagens? Um comparativo prático"
publishDate: 2026-05-14 08:00:00
updatedDate: 2026-12-13 00:00:00
img: ../../assets/covers/tool_ai_art.webp
img_alt: Ilustração de uma mão robótica tocando formas luminosas em azul e rosa.
description: "Compare ChatGPT, Gemini, Midjourney, Firefly, FLUX, Ideogram e Recraft para criar imagens com IA. Veja uma edição real e aprenda a testar as ferramentas."
tags:
    - IA Generativa
    - Geração de Imagens
    - Comparativo IA
    - Design Visual
---

Eu precisava encurtar uma manga.

No [guia de criação de imagens com IA](/blog/guia-pratico-criar-imagens-ia/), propus uma atividade em que a turma vê primeiro duas mãos segurando uma laranja e depois a cena inteira de uma feira. A menina que aparece de manga curta na feira ganhou uma manga comprida quando a gente chegou perto da fruta.

Qual IA você usaria para resolver isso?

Se você já tem a imagem aberta no ChatGPT ou no Gemini, eu começaria por ali. Só que, antes de aceitar o resultado, vale olhar para a mulher que está segurando a sacola. Ela vai ajudar a decidir se a ferramenta serviu para o trabalho.

## O que mudou quando pedi para corrigir a manga

<figure>
  <img src="/assets/blog_imgs/feira-enquadramentos.webp" width="1774" height="887" loading="lazy" decoding="async" alt="Na ilustração original, a manga amarela chega ao punho da criança no detalhe à esquerda. Na cena aberta à direita, a menina usa uma camiseta de manga curta." />
  <figcaption>Antes. Repare no punho da menina à esquerda e na sacola de pano à direita.</figcaption>
</figure>

Usei o gerador de imagens da OpenAI com o arquivo original e o pedido abaixo. Fiz uma tentativa, sem marcar uma área de edição.

```
No quadro da esquerda, substitua o tecido amarelo junto ao punho da criança pelo antebraço descoberto, como no quadro da direita. Preserve a posição dos dedos, a folha da laranja e a textura do guache. Mantenha o quadro da direita inteiro como está.
```

<figure>
  <img src="/assets/blog_imgs/feira-edicao.webp" width="1774" height="887" loading="lazy" decoding="async" alt="Na edição, o antebraço da menina aparece descoberto à esquerda. À direita, mudaram as dobras da sacola e a disposição das laranjas dentro dela." />
  <figcaption>Depois. A manga saiu. Na sacola, dá para ver uma folha verde entre as frutas.</figcaption>
</figure>

Para a aula, eu usaria essa versão tranquilamente. A relação entre as duas imagens continua clara. Agora imagine que a atividade fosse de memória visual e a turma precisasse identificar **a única coisa que mudou**. Eu teria um problema com o gabarito.

Se quiser conferir, abra o [original em PNG](/assets/blog_imgs/feira-original.png) e a [edição em PNG](/assets/blog_imgs/feira-edicao.png) em duas abas. Alterne entre elas com o mesmo nível de zoom. Olhe a sacola, depois o avental da feirante e, por fim, as pessoas ao fundo.

Fiquei curioso com o tamanho dessa diferença. Comparei a metade direita dos dois arquivos, justamente a que pedi para manter intacta. Em **64,7% dos pixels** houve uma diferença superior a 10 em pelo menos um dos três canais de cor, numa escala de 0 a 255.

Isso quer dizer que quase dois terços da cena mudaram de sentido? A sacola continua sendo uma sacola. Basta uma pincelada se deslocar um pouco para vários pixels entrarem na conta. Se a exigência era manter uma cópia exata do quadro da direita, o teste já deu a resposta.

Para esse caso, o caminho mais curto é abrir os dois arquivos como camadas, recortar o lado esquerdo da edição e colocá-lo sobre o original. Você já tem a metade direita que queria preservar.

## Qual ferramenta eu escolheria para cada tarefa?

A comparação abaixo parte dos recursos documentados em **13 de dezembro de 2026**. O teste da manga foi feito com uma ferramenta. As outras são sugestões de onde eu começaria a experimentar, com um critério para decidir se vale a pena continuar.

| Preciso de… | Começaria por… | O que eu conferiria |
| --- | --- | --- |
| Uma ilustração para a aula de amanhã | ChatGPT ou Gemini | Consigo corrigir um detalhe sem refazer o slide? |
| Uma série de capas com a mesma linguagem visual | Midjourney | As capas parecem da mesma coleção quando vistas juntas? |
| Uma imagem que caiba num espaço já definido | Adobe Firefly | A área reservada para o título ficou livre? |
| Uma placa escrita à mão dentro da cena | Ideogram | O texto sobreviveu à edição, inclusive os acentos? |
| Ícones que outra pessoa vai editar | Recraft | Dá para trocar a cor de uma peça no arquivo SVG? |
| A mesma correção em várias imagens de um sistema | FLUX via API | Consigo delimitar a área de edição e verificar o que ficou de fora? |

### ChatGPT ou Gemini para editar uma imagem?

No [ChatGPT Images 2.6](https://deploymentsafety.openai.com/chatgpt-images-2-6), eu começaria pela conversa quando ainda estou decidindo o que quero mudar. Se já sei onde está o problema, usaria a [seleção de área do editor](https://help.openai.com/en/articles/11084440-images-in-chatgpt). Na feira, tentaria selecionar só o tecido amarelo do primeiro quadro. A palavra *manga*, aliás, é uma escolha curiosa para usar num pedido feito no meio de uma banca de frutas.

No Gemini, o [Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/), anunciado em 8 de dezembro, permite separar objetos da cena e trabalhar com eles em camadas. Meu primeiro teste seria tocar na sacola. O que a ferramenta entende que faz parte dela? As alças? As laranjas? Os dedos da mulher que está segurando tudo?

Se a sua conta ainda não mostra esse controle, confira qual modelo e qual interface estão disponíveis antes de tentar reproduzir um tutorial. A mesma pergunta vale para quem desenvolve software. Na [API da OpenAI](https://developers.openai.com/api/docs/guides/image-generation), por exemplo, o GPT Image 2.6 tem as variantes *Flare*, voltada à rapidez nas iterações, e *Sunburst*, voltada a trabalhos com mais detalhe. O nome do aplicativo sozinho diz pouco sobre como repetir uma geração.

### Midjourney ou Firefly para uma série de materiais?

Vamos supor que a feira seja o primeiro capítulo de um caderno de atividades sobre o bairro. Os próximos serão a praça, a biblioteca e o ponto de ônibus.

Para explorar a aparência da coleção, eu levaria a ilustração da feira como referência de estilo para o [Midjourney V9](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version), versão padrão desde 9 de dezembro. Começaria pela biblioteca, que tem pouca coisa em comum com uma banca de frutas.

```
Interior de uma biblioteca de bairro numa manhã de sábado. Uma criança está deitada de barriga para baixo num tapete, com um livro aberto. Na altura dos olhos da criança, vemos os pés de quem passa entre as estantes. Ilustração em guache sobre papel, com pinceladas largas e luz entrando pela janela.
```

Coloque as duas capas lado a lado, pequenas, como apareceriam no sumário. O que aproxima uma da outra? Se a resposta for “tem uma menina de amarelo nas duas”, tente de novo com uma biblioteca vazia. A ideia é descobrir o quanto da identidade da coleção está nas cores, na luz e na textura do desenho.

Agora imagine que a equipe já diagramou o caderno e todas as capas têm um título de três linhas à esquerda. Eu começaria pelo **Firefly**. Desenhe num slide a posição da estante, do tapete e da janela. Exporte o esboço e use a [referência de composição](https://helpx.adobe.com/firefly/web/work-with-images/generate-images/match-image-composition-to-reference-image.html) para orientar a distribuição dos elementos. Depois, coloque o título de verdade sobre a imagem. Use o mais comprido da coleção.

O [seletor do Firefly](https://helpx.adobe.com/firefly/web/work-with-images/generate-images/generate-images-from-text-descriptions.html) reúne modelos da Adobe, como o Firefly Image 5, e de parceiros. Anote qual estava selecionado e confira os controles disponíveis para ele.

### Ideogram ou Recraft para um cartaz?

Depende de quem vai mudar o preço da laranja.

Se a placa faz parte da ilustração, eu experimentaria o [Ideogram 4.6](https://ideogram.ai/models/4.6/). Vale usar um pedido que dê algum trabalho ao gerador em português.

```
Mostre uma placa de papelão presa a um caixote de laranjas numa feira livre. Escreva à mão, com pincel atômico azul, exatamente estas duas linhas:
OFERTA DO MÊS
LARANJA A R$ 5,90 O QUILO
A placa está levemente inclinada e aparece inteira.
```

Confira o circunflexo, a vírgula e o preço. Agora peça para trocar 5,90 por 6,50. Quanto do desenho você precisou conferir outra vez?

Se a escola vai reaproveitar o cartaz toda semana, eu pediria ao [Recraft V4.1](https://www.recraft.ai/ai-vector-generator) só o desenho da laranja em SVG. Deixaria o nome e o preço em caixas de texto no editor que a equipe já usa. Para testar a entrega, abra o SVG no Inkscape, selecione a folha e tente mudar só o verde. É o tipo de coisa que eu prefiro descobrir antes de encomendar outras vinte frutas.

### Quando faz sentido usar uma API?

Se você está desenvolvendo um aplicativo em que o professor marca uma parte da ilustração para o aluno completar, precisa guardar a seleção e reaplicá-la em outra versão da atividade. Aí faz sentido olhar o [FLUX 3.1 Image](https://bfl.ai/blog/flux-3-1/), da Black Forest Labs, que oferece edição com máscara. A máscara é uma imagem que indica a região onde a alteração pode acontecer.

Eu começaria com três casos. Uma placa cercada de espaço vazio, uma alça de sacola entre os dedos de uma pessoa e uma folha que encosta na borda da imagem. Se o sistema conseguir lidar com a alça sem mexer nos dedos, você aprendeu algo que dificilmente descobriria com a placa sozinha.

## Como comparar duas ferramentas antes de pagar

1. **Separe um arquivo seu.** Pode usar o PNG da feira. Guarde o original e anote o que precisa permanecer igual.
2. **Faça a mesma solicitação nas duas ferramentas.** Na primeira rodada, use só o texto. Na segunda, aproveite a seleção, a máscara ou as camadas que cada uma oferece. Guarde os dois resultados.
3. **Termine a peça.** Monte o slide, imprima a ficha ou entregue o SVG para outra pessoa editar. Marque quanto tempo passou desde que abriu o arquivo até conseguir usá-lo.
4. **Anote o custo da entrega.** Se você gastou 30 créditos para gerar dez versões e aproveitou duas, cada imagem aproveitada custou 15 créditos. Para comparar serviços com moedas diferentes, converta o consumo para reais com o valor do seu plano e registre o tempo de edição à parte.

Esta é a ficha que eu usaria numa oficina. Cada dupla pode preencher uma cópia e passar o arquivo final para outra dupla conferir.

```
Ferramenta, modelo e data:
Arquivo de partida:
O que precisa mudar:
O que precisa permanecer igual:
Recurso usado na segunda rodada:
O que mudou sem eu pedir:
Tentativas, créditos e tempo até a entrega:
O que a outra dupla conseguiu editar:
Em que situação eu usaria essa ferramenta de novo?
```

Uma última sugestão para quem vai experimentar isso com uma turma. Antes de revelar o pedido, mostre as duas versões da feira e pergunte o que a pessoa que editou a imagem queria mudar. Se alguém disser que a ideia era colocar mais uma folha na sacola, peça que explique como chegou a essa conclusão. Acho que a segunda aula começa aí.

---

**Como foi feita a comparação da feira.** Os dois PNGs têm 1.774 × 887 pixels. A contagem foi feita antes da conversão para WebP, nas últimas 887 colunas de cada arquivo. Para cada posição, comparei os valores de vermelho, verde e azul. Em 509.350 das 786.769 posições, a diferença absoluta passou de 10 em pelo menos um canal. Escolhi esse limite para descontar pequenas variações de cor. O resultado descreve essa edição específica, sem máscara. A ferramenta usada aqui não informou a variante do modelo.

*Este artigo teve apoio de IA generativa na redação, na produção das imagens e na análise dos arquivos.*
