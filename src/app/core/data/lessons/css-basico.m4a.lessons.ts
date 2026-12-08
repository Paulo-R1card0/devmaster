import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN, text } from './helpers';

// CSS Básico — Módulo 4: Box model e posicionamento (aulas 4.1 a 4.3)

export const MODULE_4A: CourseLessonContent = {
  'conteudo-padding-border-e-margin': {
    introduction: [
      'Para o navegador, **todo elemento é uma caixa retangular**, mesmo um link de uma palavra ou um círculo desenhado com CSS. Entender como essa caixa é formada explica por que um botão fica "apertado", por que dois cartões ficam colados e por que um elemento ocupa mais espaço do que a largura que você definiu.',
      'Nesta aula você vai identificar as quatro camadas da caixa, controlar o espaçamento interno com `padding`, a borda com `border` e o espaçamento externo com `margin`, e usar as formas abreviadas dessas propriedades.',
    ],
    objectives: [
      'Identificar as quatro camadas do box model: conteúdo, padding, borda e margem',
      'Controlar o espaçamento interno com `padding` e o externo com `margin`',
      'Aplicar bordas com `border` e cantos arredondados com `border-radius`',
      'Usar as formas abreviadas com um, dois, três e quatro valores',
      'Centralizar um bloco horizontalmente com `margin-inline: auto`',
    ],
    priorKnowledge: [
      'Usar unidades `rem` e `px` (aula 3.2).',
      'Inspecionar elementos no DevTools (aula 1.4).',
    ],
    body: [
      { type: 'heading', text: 'As quatro camadas' },
      {
        type: 'code',
        sample: text(
          `
          ┌──────────── margin (externo, transparente) ────────────┐
          │  ┌──────────── border (borda) ─────────────────────┐  │
          │  │  ┌──────── padding (interno, com o fundo) ───┐  │  │
          │  │  │            conteúdo (texto, imagem)        │  │  │
          │  │  └────────────────────────────────────────────┘  │  │
          │  └──────────────────────────────────────────────────┘  │
          └─────────────────────────────────────────────────────────┘
          `,
          'Box model',
        ),
        explanation: [
          '**Conteúdo**: onde ficam o texto e as imagens. Seu tamanho é definido por `width` e `height`, ou pelo próprio conteúdo.',
          '**Padding**: espaço entre o conteúdo e a borda. Recebe a cor de fundo do elemento.',
          '**Borda**: linha em volta do padding.',
          '**Margem**: espaço fora da borda, que afasta a caixa das vizinhas. É sempre transparente.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Veja a caixa no DevTools',
        text: 'Selecione um elemento no painel Elements. Na aba **Computed** (ou **Layout**, no Firefox), um diagrama mostra os valores de conteúdo, padding, borda e margem. Passar o mouse sobre o elemento pinta cada camada de uma cor na página.',
      },
      { type: 'heading', text: 'Padding' },
      {
        type: 'code',
        sample: css(`
          .botao {
            padding: 0.75rem 1.5rem;
          }
        `),
        explanation: [
          'Com dois valores: o primeiro vale para cima e baixo; o segundo, para esquerda e direita.',
          'Formas abreviadas: um valor (todos os lados); dois (vertical, horizontal); três (cima, horizontal, baixo); quatro (cima, direita, baixo, esquerda, no sentido horário).',
          'Também é possível declarar um lado: `padding-top`, `padding-right`, `padding-bottom`, `padding-left`.',
        ],
      },
      { type: 'heading', text: 'Borda' },
      {
        type: 'code',
        sample: css(`
          .cartao {
            border: 1px solid #cbd5e1;
            border-radius: 0.5rem;
          }

          .aviso {
            border-left: 4px solid #b91c1c;
          }
        `),
        explanation: [
          'A forma abreviada recebe espessura, estilo e cor. O estilo é obrigatório: sem `solid`, `dashed` ou `dotted`, a borda não aparece.',
          '`border-radius` arredonda os cantos. Ele também arredonda o fundo, mesmo sem borda.',
        ],
      },
      { type: 'heading', text: 'Margem' },
      {
        type: 'code',
        sample: css(`
          .cartao {
            margin-bottom: 1.5rem;
          }

          .conteudo {
            max-width: 60rem;
            margin-inline: auto;
          }
        `),
        explanation: [
          'A margem afasta o elemento dos vizinhos. Diferentemente do padding, ela pode ter valores negativos, que aproximam ou sobrepõem elementos.',
          '`margin-inline: auto` divide igualmente o espaço que sobra à esquerda e à direita, centralizando um bloco que tem largura definida. É a forma lógica de `margin-left: auto; margin-right: auto`.',
        ],
      },
      {
        type: 'example',
        title: 'Calculando o espaço total',
        text: 'Por padrão, `width` define apenas a largura do **conteúdo**. Padding e borda são somados a ela.',
        sample: css(`
          .cartao {
            width: 248px;
            padding: 24px;
            border: 2px solid #2563eb;
          }
        `),
        explanation: [
          'Largura visível: 248 + 24 + 24 + 2 + 2 = **300px**.',
          'A margem não entra na largura da caixa, mas ocupa espaço ao redor dela.',
          'Fazer essas contas a cada ajuste é trabalhoso. A próxima aula mostra como `box-sizing` muda essa regra.',
        ],
      },
      {
        type: 'comparison',
        title: 'Espaço dentro de um botão',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(
              `<button class="botao">&nbsp;&nbsp;&nbsp;Enviar&nbsp;&nbsp;&nbsp;</button>`,
            ),
            comment:
              'Espaços não separáveis simulam o espaçamento no HTML. O espaço depende da fonte, não existe acima e abaixo e mistura aparência com conteúdo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .botao {
                margin: 12px 24px;
              }
            `),
            comment:
              'O espaçamento saiu do HTML para o CSS, mas a margem afasta o botão dos vizinhos, sem aumentar a área do botão. O texto continua "colado" na borda.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .botao {
                padding: 0.75rem 1.5rem;
                border: 2px solid #1d4ed8;
                border-radius: 0.375rem;
              }
            `),
            comment:
              'O espaço interno é padding: aumenta a área clicável, recebe a cor de fundo e acompanha o texto. A margem fica reservada para afastar o botão de outros elementos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Um cartão com medidas exatas',
        steps: [
          'Crie um `div` com a classe `cartao`, um título e um parágrafo.',
          'Dê ao cartão padding de 24px, borda de 2px sólida e cantos arredondados.',
          'Calcule a `width` necessária para que a largura visível seja exatamente 300px e aplique.',
          'Centralize o cartão na página e confira as medidas no diagrama do DevTools.',
        ],
        expected:
          '`width: 248px` resulta em 300px visíveis (248 + 2 × 24 + 2 × 2). Com `margin-inline: auto`, o cartão fica centralizado. O diagrama do DevTools mostra 248 no conteúdo, 24 no padding de cada lado e 2 na borda.',
        hint: 'Some os dois lados do padding e os dois lados da borda e subtraia de 300.',
      },
    ],
    mistakes: [
      {
        title: 'Borda sem estilo',
        description: '`border: 2px #000` não aparece: falta o estilo (`solid`, `dashed`...).',
      },
      {
        title: 'Confundir padding com margin',
        description:
          'Padding fica dentro da borda e recebe o fundo; margem fica fora e é transparente. Para aumentar a área de um botão, use padding.',
      },
      {
        title: 'Ordem errada nos quatro valores',
        description:
          'A ordem é cima, direita, baixo, esquerda (sentido horário). Inverter direita e esquerda é um erro comum.',
      },
    ],
    reflection: [
      {
        question: 'Por que o padding aumenta a área clicável de um botão e a margem não?',
        answer:
          'Porque o padding faz parte da caixa do elemento, até a borda, e a área clicável é a caixa. A margem fica fora da borda e pertence ao espaço entre os elementos.',
      },
      {
        question: 'Por que `margin-inline: auto` só centraliza blocos com largura definida?',
        answer:
          'Porque um bloco sem largura definida ocupa toda a largura disponível, e não sobra espaço para distribuir entre as margens.',
      },
    ],
    summary: [
      'Toda caixa tem conteúdo, padding, borda e margem.',
      'Padding é interno e recebe o fundo; margem é externa e transparente.',
      '`border` precisa de espessura, estilo e cor; `border-radius` arredonda os cantos.',
      'Formas abreviadas seguem o sentido horário: cima, direita, baixo, esquerda.',
      'Por padrão, padding e borda são somados à `width`.',
    ],
    glossary: [
      { term: 'Box model', definition: 'Modelo de caixa com conteúdo, padding, borda e margem.' },
      { term: 'Padding', definition: 'Espaço interno entre o conteúdo e a borda.' },
      { term: 'Margem', definition: 'Espaço externo que afasta a caixa das vizinhas.' },
      {
        term: 'Forma abreviada',
        definition: 'Propriedade que define vários valores de uma vez, como `padding`.',
      },
    ],
    nextStep:
      'Somar padding e borda à largura a cada ajuste é trabalhoso e fonte de erros. A próxima aula apresenta `box-sizing`, que muda a forma como a largura é calculada.',
    selfCheck: [
      {
        question: 'Em `padding: 10px 20px 30px`, quanto vale o padding da esquerda?',
        answer: '20px: com três valores, o segundo vale para esquerda e direita.',
      },
      {
        question: 'Qual camada recebe a cor de fundo: padding ou margem?',
        answer: 'O padding.',
      },
      {
        question:
          'Com `width: 200px`, `padding: 10px` e `border: 5px solid`, qual a largura visível?',
        answer: '230px (200 + 20 + 10).',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'The box model',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Box_model`,
      },
      {
        title: 'Box Model',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/box-model',
      },
      {
        title: 'CSS Box Model Module Level 3',
        source: 'W3C',
        url: 'https://www.w3.org/TR/css-box-3/',
      },
    ],
  },

  'box-sizing-e-o-calculo-de-dimensoes': {
    introduction: [
      'Na aula anterior, para um cartão de 300px você precisou declarar `width: 248px`. Agora imagine mudar o padding: a largura visível muda junto, e o layout quebra. Esse comportamento padrão é contraintuitivo, e quase todos os projetos atuais o trocam por outro com uma única declaração: `box-sizing: border-box`.',
      'Nesta aula você vai comparar os dois modelos de cálculo, aplicar `border-box` a todo o projeto e calcular dimensões nos dois modelos.',
    ],
    objectives: [
      'Diferenciar os modelos `content-box` e `border-box`',
      'Calcular a largura visível de um elemento nos dois modelos',
      'Aplicar `box-sizing: border-box` a todos os elementos do projeto',
      'Prever o efeito de mudar o padding em cada modelo',
    ],
    priorKnowledge: ['Identificar as camadas do box model e somar suas medidas (aula 4.1).'],
    body: [
      { type: 'heading', text: '`content-box`: o padrão' },
      {
        type: 'paragraph',
        text: 'Com `box-sizing: content-box`, o valor padrão, `width` e `height` definem só o **conteúdo**. Padding e borda são somados por fora. Quanto mais padding, maior a caixa.',
      },
      { type: 'heading', text: '`border-box`: a largura que você vê' },
      {
        type: 'paragraph',
        text: 'Com `box-sizing: border-box`, `width` e `height` definem a caixa **até a borda**. Padding e borda são descontados por dentro, e o conteúdo encolhe. A largura declarada é a largura visível.',
      },
      {
        type: 'code',
        sample: css(`
          .caixa {
            width: 300px;
            padding: 24px;
            border: 2px solid #2563eb;
          }

          .content-box { box-sizing: content-box; } /* visível: 352px */
          .border-box  { box-sizing: border-box; }  /* visível: 300px; conteúdo: 248px */
        `),
        explanation: [
          'Em `content-box`: 300 + 48 + 4 = 352px visíveis.',
          'Em `border-box`: 300px visíveis; o conteúdo fica com 300 − 48 − 4 = 248px.',
          'A margem continua fora do cálculo nos dois modelos.',
        ],
      },
      { type: 'heading', text: 'Aplicando ao projeto inteiro' },
      {
        type: 'code',
        sample: css(`
          *,
          *::before,
          *::after {
            box-sizing: border-box;
          }
        `),
        explanation: [
          'O seletor universal `*` atinge todos os elementos; `::before` e `::after` incluem os pseudoelementos, que não são atingidos por `*` sozinho.',
          'Essa regra costuma ser a primeira do arquivo CSS. Por ter especificidade zero, qualquer regra posterior pode trocar o modelo de um elemento específico, se necessário.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Por que `border-box` virou padrão nos projetos',
        text: 'Com larguras em porcentagem, `content-box` torna os cálculos quase impossíveis: um bloco com `width: 50%` e `padding: 1rem` ocupa "50% mais 2rem". Em `border-box`, ele ocupa exatamente 50%, e dois blocos assim cabem lado a lado.',
      },
      {
        type: 'comparison',
        title: 'Duas colunas lado a lado',
        text: 'Dois blocos `inline-block` com 50% de largura e padding devem caber em uma linha.',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .coluna {
                display: inline-block;
                width: 50%;
                padding: 1rem;
              }
            `),
            comment:
              'Em `content-box`, cada coluna ocupa 50% mais 2rem de padding. As duas juntas passam de 100%, e a segunda cai para a linha de baixo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .coluna {
                display: inline-block;
                width: calc(50% - 2rem);
                padding: 1rem;
              }
            `),
            comment:
              '`calc()` desconta o padding à mão. Funciona, mas qualquer mudança no padding exige atualizar o cálculo, e a borda, se for acrescentada, quebra de novo.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              *,
              *::before,
              *::after {
                box-sizing: border-box;
              }

              .coluna {
                display: inline-block;
                width: 50%;
                padding: 1rem;
              }
            `),
            comment:
              'Com `border-box`, 50% é 50%, qualquer que seja o padding ou a borda. (Colunas com `inline-block` ainda têm um pequeno espaço entre si, explicado na próxima aula; o módulo 5 apresenta Flexbox e Grid, mais adequados a colunas.)',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Comparando os dois modelos',
        steps: [
          'Crie dois `div` com a classe `caixa` (`width: 300px`, `padding: 24px`, borda de 2px) e acrescente `content-box` a um e `border-box` ao outro.',
          'Antes de abrir no navegador, calcule a largura visível de cada um.',
          'Confira no diagrama do DevTools.',
          'Mude o padding para 40px e preveja as novas larguras antes de conferir.',
        ],
        expected:
          'Com padding de 24px: 352px (`content-box`) e 300px (`border-box`). Com 40px: 384px e 300px. Em `border-box`, só o conteúdo encolhe, de 248px para 216px.',
        hint: 'Em `border-box`, a pergunta é "quanto sobra para o conteúdo?": subtraia padding e borda dos dois lados.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer os pseudoelementos',
        description:
          '`* { box-sizing: border-box; }` não atinge `::before` e `::after`. Inclua-os na regra.',
      },
      {
        title: 'Incluir a margem no cálculo',
        description: 'Nos dois modelos, a margem fica fora da largura do elemento.',
      },
      {
        title: 'Padding maior que a largura',
        description:
          'Em `border-box`, se padding e borda somarem mais que a `width`, o conteúdo fica com largura zero e a caixa cresce além do declarado.',
      },
    ],
    reflection: [
      {
        question: 'Por que `border-box` facilita layouts com porcentagens?',
        answer:
          'Porque a porcentagem passa a representar o espaço visível do elemento. Não é preciso descontar padding e borda, e mudar esses valores não altera quanto o elemento ocupa.',
      },
      {
        question:
          'Por que a regra de `border-box` é colocada no início do CSS, com o seletor universal?',
        answer:
          'Para valer para todos os elementos desde o começo, com especificidade zero. Assim, o modelo fica consistente no projeto, e qualquer exceção pode ser declarada depois sem conflito.',
      },
    ],
    summary: [
      '`content-box` (padrão): `width` é só o conteúdo; padding e borda somam por fora.',
      '`border-box`: `width` vai até a borda; padding e borda são descontados por dentro.',
      'A margem fica fora do cálculo nos dois modelos.',
      'Aplique `border-box` a todos os elementos e pseudoelementos no início do CSS.',
    ],
    glossary: [
      {
        term: '`box-sizing`',
        definition: 'Propriedade que define como `width` e `height` são calculadas.',
      },
      { term: '`content-box`', definition: 'Modelo em que a largura é apenas a do conteúdo.' },
      { term: '`border-box`', definition: 'Modelo em que a largura inclui padding e borda.' },
      { term: 'Seletor universal', definition: 'Seletor `*`, que atinge todos os elementos.' },
    ],
    nextStep:
      'Nesta aula, colunas com `inline-block` apareceram lado a lado. A próxima aula explica os tipos de exibição, `block`, `inline` e `inline-block`, e como cada um ocupa espaço no fluxo da página.',
    selfCheck: [
      {
        question:
          'Em `border-box`, com `width: 200px`, `padding: 20px` e borda de 5px, qual a largura do conteúdo?',
        answer: '150px (200 − 40 − 10).',
      },
      {
        question: 'E a largura visível?',
        answer: '200px.',
      },
      {
        question: 'Qual é o valor padrão de `box-sizing`?',
        answer: '`content-box`.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'box-sizing',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/box-sizing`,
      },
      {
        title: 'The box model — The alternative CSS box model',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Box_model`,
      },
      {
        title: 'Box Model',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/box-model',
      },
    ],
  },

  'elementos-de-bloco-inline-e-inline-block': {
    introduction: [
      'Por que um parágrafo sempre começa em uma nova linha, mas um link fica no meio do texto? Por que `width` funciona em um `div` e é ignorada em um `span`? A resposta está na propriedade `display`, que define como cada caixa participa do **fluxo** da página.',
      'Nesta aula você vai prever o comportamento de elementos `block`, `inline` e `inline-block`, mudar o tipo de exibição com `display` e escolher o tipo adequado a cada componente.',
    ],
    objectives: [
      'Diferenciar o comportamento de elementos `block`, `inline` e `inline-block` no fluxo',
      'Prever quais propriedades de dimensão e espaçamento têm efeito em cada tipo',
      'Mudar o tipo de exibição de um elemento com `display`',
      'Diferenciar `display: none` de `visibility: hidden`',
    ],
    priorKnowledge: [
      'Aplicar padding, borda e margem (aula 4.1).',
      'Usar `box-sizing` (aula 4.2).',
    ],
    body: [
      { type: 'heading', text: 'O fluxo normal' },
      {
        type: 'paragraph',
        text: 'Sem nenhum CSS de layout, o navegador posiciona os elementos no **fluxo normal**: elementos de bloco empilhados de cima para baixo, e elementos em linha lado a lado dentro das linhas de texto. Cada elemento HTML tem um `display` padrão, definido pelo navegador.',
      },
      { type: 'heading', text: '`block`' },
      {
        type: 'list',
        items: [
          'Começa em uma nova linha e ocupa **toda a largura disponível**.',
          'Aceita `width`, `height`, `padding` e `margin` em todos os lados.',
          'Exemplos padrão: `div`, `p`, `h1` a `h6`, `ul`, `li`, `section`, `header`, `form`.',
        ],
      },
      { type: 'heading', text: '`inline`' },
      {
        type: 'list',
        items: [
          'Fica na mesma linha do texto ao redor e ocupa **apenas a largura do conteúdo**.',
          '`width` e `height` são **ignoradas**.',
          'Padding e borda verticais aparecem, mas **não afastam** as linhas de cima e de baixo; margens verticais não têm efeito.',
          'Exemplos padrão: `a`, `span`, `strong`, `em`, `code`.',
        ],
      },
      { type: 'heading', text: '`inline-block`' },
      {
        type: 'paragraph',
        text: 'Combina os dois: fica **na linha**, como o inline, mas **aceita largura, altura, padding e margem** como um bloco, empurrando o que está ao redor. É útil para pequenos componentes que acompanham o texto, como etiquetas e botões. Elementos como `button`, `input` e `img` já se comportam de forma parecida por padrão.',
      },
      {
        type: 'code',
        sample: css(`
          .etiqueta {
            display: inline-block;
            padding: 0.25rem 0.5rem;
            margin: 0.25rem;
            border-radius: 999px;
            background-color: #e0e7ff;
          }
        `),
        explanation: [
          'Cada etiqueta fica ao lado da outra e quebra para a linha seguinte quando falta espaço, como palavras.',
          'O padding vertical aumenta a altura da linha, em vez de se sobrepor às linhas vizinhas como no `inline`.',
          'Um detalhe: os espaços e quebras de linha entre as tags no HTML aparecem como um pequeno espaço entre elementos `inline-block`.',
        ],
      },
      { type: 'heading', text: 'Ocultando elementos' },
      {
        type: 'code',
        sample: css(`
          .removido   { display: none; }
          .invisivel  { visibility: hidden; }
        `),
        explanation: [
          '`display: none` retira o elemento do fluxo: ele não ocupa espaço, não é anunciado por leitores de tela e não recebe foco.',
          '`visibility: hidden` esconde o elemento, mas **mantém o espaço** que ele ocupava.',
          'Os dois escondem também de leitores de tela. Ocultar só visualmente, mantendo o conteúdo acessível, exige outra técnica, estudada no HTML Avançado.',
        ],
      },
      {
        type: 'comparison',
        title: 'Links do menu com área clicável maior',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .menu a {
                width: 120px;
                height: 48px;
                margin: 20px;
              }
            `),
            comment:
              'Os links são `inline`: `width`, `height` e as margens verticais são ignorados. Nada muda na tela, e a pessoa conclui, erradamente, que "o CSS não funciona".',
          },
          {
            verdict: 'correta',
            sample: css(`
              .menu a {
                display: block;
                padding: 0.75rem 1rem;
              }
            `),
            comment:
              'Como blocos, os links aceitam padding em todos os lados e a área clicável aumenta. Mas cada link ocupa uma linha inteira, empilhando o menu na vertical.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .menu li {
                display: inline-block;
              }

              .menu a {
                display: inline-block;
                padding: 0.75rem 1rem;
              }
            `),
            comment:
              'Os itens ficam lado a lado e cada link tem uma área clicável confortável, com padding que realmente ocupa espaço. No módulo 5, o Flexbox resolve o mesmo problema com mais controle de alinhamento.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Investigando o tipo de exibição',
        steps: [
          'Crie um parágrafo com três `span` e um `div` com três `p`. Dê a todos uma borda e `width: 200px`.',
          'Observe quais elementos respeitam a largura. No DevTools, confira o `display` de cada um na aba Computed.',
          'Troque os `span` para `inline-block` e os `p` para `inline`. Observe as mudanças.',
          'Aplique `display: none` a um elemento e, depois, `visibility: hidden` ao mesmo elemento. Compare o espaço ocupado.',
        ],
        expected:
          'Os `span` (inline) ignoram a largura; os `p` (block) a respeitam e ficam empilhados. Como `inline-block`, os `span` passam a ter 200px e ficam lado a lado. Como `inline`, os `p` ficam na mesma linha e ignoram a largura. Com `display: none` o espaço desaparece; com `visibility: hidden`, fica um vazio.',
        hint: 'Se um elemento parecer ignorar a largura, a primeira coisa a conferir é o `display` calculado.',
      },
    ],
    mistakes: [
      {
        title: 'Dar largura e altura a elementos `inline`',
        description: 'São ignoradas. Mude o `display` para `inline-block` ou `block`.',
      },
      {
        title: 'Mudar o elemento HTML por causa da aparência',
        description:
          'Trocar um `a` por um `div` porque "o div aceita largura" quebra a semântica e a navegação por teclado. Mude o `display` no CSS.',
      },
      {
        title: 'Esconder conteúdo importante com `display: none`',
        description:
          'O conteúdo deixa de existir para todos, inclusive para leitores de tela. Use apenas para o que realmente não deve estar disponível no momento.',
      },
    ],
    reflection: [
      {
        question: 'Por que mudar o `display` é preferível a trocar o elemento HTML?',
        answer:
          'Porque o elemento define o significado e o comportamento (um link navega e recebe foco), e o `display` define apenas como a caixa ocupa espaço. Trocar o elemento muda o significado; mudar o `display`, não.',
      },
      {
        question:
          'Por que padding vertical em um elemento `inline` pode sobrepor as linhas vizinhas?',
        answer:
          'Porque, no `inline`, o padding é desenhado, mas não participa do cálculo da altura da linha. O fundo e a borda invadem o espaço das linhas de cima e de baixo.',
      },
    ],
    summary: [
      '`block`: nova linha, largura total, aceita todas as dimensões.',
      '`inline`: na linha do texto, largura do conteúdo, ignora `width`, `height` e margens verticais.',
      '`inline-block`: na linha, mas aceita dimensões, padding e margem.',
      '`display: none` remove o elemento; `visibility: hidden` mantém o espaço.',
      'Mude a exibição com CSS, sem trocar o elemento HTML.',
    ],
    glossary: [
      {
        term: 'Fluxo normal',
        definition: 'Posicionamento padrão dos elementos, sem CSS de layout.',
      },
      {
        term: 'Elemento de bloco',
        definition: 'Caixa com `display: block`, que ocupa a largura disponível.',
      },
      {
        term: 'Elemento em linha',
        definition: 'Caixa com `display: inline`, que acompanha o texto.',
      },
      { term: '`inline-block`', definition: 'Caixa em linha que aceita dimensões como um bloco.' },
    ],
    nextStep:
      'Elementos de bloco ocupam a largura disponível, mas e a altura? A próxima aula trata de `width`, `height`, limites mínimos e máximos e do que acontece quando o conteúdo não cabe na caixa: o `overflow`.',
    selfCheck: [
      {
        question: 'Um `span` com `width: 100px` fica com 100px?',
        answer: 'Não, porque é `inline` e ignora a largura.',
      },
      {
        question: 'Qual a diferença entre `display: none` e `visibility: hidden`?',
        answer: 'O primeiro remove o elemento e o espaço; o segundo esconde, mas mantém o espaço.',
      },
      {
        question:
          'Qual `display` permite etiquetas lado a lado com padding vertical que ocupa espaço?',
        answer: '`inline-block`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Normal Flow',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/CSS_layout/Introduction`,
      },
      {
        title: 'display',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/display`,
      },
      {
        title: 'Layout',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/layout',
      },
    ],
  },
};
