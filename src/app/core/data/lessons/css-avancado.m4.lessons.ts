import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Avançado — Módulo 4: CSS moderno: container queries e novos seletores

export const MODULE_4: CourseLessonContent = {
  'container-queries': {
    introduction: [
      'No CSS Intermediário (módulo 3) você adaptou páginas com media queries, que perguntam pela largura da **tela**. Isso funciona para o layout da página, mas falha para componentes: o mesmo cartão pode aparecer em uma coluna principal larga e em uma barra lateral estreita, na mesma tela. Uma media query não tem como saber em qual dos dois lugares ele está.',
      'As **container queries** fazem a pergunta certa para um componente: quanto espaço **o meu contêiner** me dá? Nesta aula você vai transformar elementos em contêineres consultáveis, escrever regras `@container`, decidir entre container queries e media queries e prever as restrições que a contenção impõe.',
    ],
    objectives: [
      'Aplicar `container-type` e `@container` para adaptar um componente ao espaço do contêiner',
      'Decidir entre media query e container query a partir da pergunta que cada uma responde',
      'Prever qual contêiner responde a uma consulta, inclusive com contêineres nomeados',
      'Diagnosticar problemas causados pela contenção de tamanho, como contêineres que perdem a largura',
    ],
    priorKnowledge: [
      'Media queries e abordagem mobile-first (CSS Intermediário, aula 3.2).',
      'Grid com `auto-fit` e `minmax` (CSS Intermediário, aula 2.4).',
      'Componentes BEM (aula 2.2).',
    ],
    body: [
      { type: 'heading', text: 'Declarando um contêiner' },
      {
        type: 'code',
        sample: css(
          `
          .cartao-envoltorio {
            container-type: inline-size;
          }

          .cartao { display: grid; gap: 12px; }

          @container (min-width: 30rem) {
            .cartao { grid-template-columns: 10rem 1fr; }
          }
          `,
        ),
        explanation: [
          '`container-type: inline-size` transforma o elemento em um **contêiner de consulta** pela largura (no sentido da escrita, a dimensão "inline").',
          '`@container (min-width: 30rem)` vale para os descendentes do contêiner **mais próximo** que pode responder à pergunta. O cartão ganha duas colunas quando o seu envoltório tem pelo menos 30rem, em qualquer lugar da página.',
          'Um elemento não consulta a si mesmo: a regra `@container` estiliza os descendentes do contêiner, e não o próprio contêiner. Por isso o padrão comum é um envoltório em volta do componente.',
          'Segundo o Baseline, container queries de tamanho são amplamente disponíveis desde agosto de 2025 (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'A contenção e os seus efeitos' },
      {
        type: 'paragraph',
        text: 'Para responder sem criar um ciclo (o filho muda conforme o contêiner, e o contêiner muda conforme o filho), o navegador aplica **contenção** ao contêiner: o tamanho na dimensão consultada deixa de depender do conteúdo. Com `inline-size`, a largura do contêiner precisa vir de fora, do layout em volta. Um contêiner que dependia do conteúdo para ter largura, como um item flexível sem `flex-grow` ou um elemento `inline-block`, pode encolher até zero.',
      },
      {
        type: 'list',
        items: [
          '`inline-size`: consulta a largura. É o valor usado na grande maioria dos casos.',
          '`size`: consulta largura e altura, mas exige que a altura também não dependa do conteúdo. Raramente é o que se quer.',
          '`normal`: não é contêiner de tamanho (é o padrão).',
        ],
      },
      { type: 'heading', text: 'Contêineres com nome' },
      {
        type: 'code',
        sample: css(
          `
          .barra-lateral { container: lateral / inline-size; }
          .conteudo      { container: principal / inline-size; }

          @container lateral (min-width: 20rem) {
            .widget__titulo { font-size: 1.25rem; }
          }
          `,
        ),
        explanation: [
          '`container: nome / tipo` é o atalho para `container-name` e `container-type`.',
          'Uma consulta com nome procura o ancestral mais próximo **com aquele nome**, ignorando contêineres intermediários. Isso evita surpresas quando um componente é colocado dentro de outro contêiner.',
          'Sem nome, a consulta usa o contêiner mais próximo, o que é o mais reutilizável para componentes genéricos.',
        ],
      },
      { type: 'heading', text: 'Media query ou container query?' },
      {
        type: 'list',
        items: [
          '**Media query**: perguntas sobre a página ou o dispositivo. Estrutura geral (quantas colunas a página tem), preferências da pessoa (`prefers-color-scheme`, `prefers-reduced-motion`), tipo de ponteiro, impressão.',
          '**Container query**: perguntas sobre o espaço de um componente. Como o cartão, a tabela ou o formulário se organizam no espaço que receberam.',
          'Os dois convivem: a media query decide o layout da página, e cada componente se ajusta ao espaço resultante.',
        ],
      },
      {
        type: 'example',
        title: 'O mesmo cartão em dois espaços',
        text: 'Cole no laboratório (HTML). Os dois cartões têm o mesmo HTML e as mesmas regras; só o envoltório tem larguras diferentes.',
        sample: html(
          `
          <style>
            .envoltorio { container-type: inline-size; border: 1px dashed #94a3b8; margin-bottom: 12px; }
            .envoltorio--estreito { width: 280px; }
            .envoltorio--largo { width: 640px; }
            .cartao { display: grid; gap: 8px; padding: 12px; }
            .cartao__imagem { aspect-ratio: 16 / 9; background: #cbd5e1; }
            @container (min-width: 30rem) {
              .cartao { grid-template-columns: 12rem 1fr; align-items: start; }
            }
          </style>
          <div class="envoltorio envoltorio--estreito">
            <article class="cartao" id="estreito"><div class="cartao__imagem"></div><h3>CSS Avançado</h3></article>
          </div>
          <div class="envoltorio envoltorio--largo">
            <article class="cartao" id="largo"><div class="cartao__imagem"></div><h3>CSS Avançado</h3></article>
          </div>

          <script>
            for (const id of ['estreito', 'largo']) {
              const colunas = getComputedStyle(document.getElementById(id)).gridTemplateColumns;
              console.log(id + ':', colunas);
            }
          </script>
          `,
        ),
        explanation: [
          'O cartão estreito tem uma coluna (`256px`, a largura menos o padding); o largo tem duas (`192px 416px`): a imagem à esquerda e o texto à direita.',
          'Nenhuma regra fala da barra lateral ou da página: o cartão funcionaria igual em qualquer outro lugar.',
        ],
      },
      {
        type: 'comparison',
        title: 'Cartão de curso usado no catálogo e na barra lateral',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            @media (min-width: 48rem) {
              .cartao { grid-template-columns: 12rem 1fr; }
            }
          `,
            ),
            comment:
              'Em uma tela larga, o cartão da barra lateral (estreita) também ganha duas colunas e fica espremido, com o texto quebrado palavra a palavra.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            @media (min-width: 48rem) {
              .cartao { grid-template-columns: 12rem 1fr; }
              .barra-lateral .cartao { grid-template-columns: 1fr; }
            }
          `,
            ),
            comment:
              'Corrige o caso conhecido, mas acopla o cartão à barra lateral (aula 2.1). Cada novo lugar estreito, como um modal ou uma coluna de três, exige outra exceção.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .cartao-envoltorio { container-type: inline-size; }
            @container (min-width: 30rem) {
              .cartao { grid-template-columns: 12rem 1fr; }
            }
          `,
            ),
            comment:
              'O cartão reage ao espaço que realmente tem, em qualquer lugar, sem exceções por contexto. A media query continua cuidando só da estrutura da página.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Um componente de perfil adaptável',
        text: 'Faça no laboratório.',
        steps: [
          'Crie um componente de perfil (foto, nome, cargo e botão) e coloque três cópias em envoltórios de 240px, 420px e 720px.',
          'Escreva duas container queries: a partir de 22rem, foto ao lado do texto; a partir de 40rem, o botão também na mesma linha.',
          'Nomeie o contêiner de um dos envoltórios e escreva uma regra que valha só para ele.',
          'Troque um envoltório por `display: inline-block` e explique o que acontece com a largura.',
        ],
        expected:
          'As três cópias mostram três arranjos diferentes com o mesmo HTML e as mesmas regras. A consulta com nome afeta só o envoltório nomeado. Com `inline-block` e `container-type: inline-size`, a largura deixa de depender do conteúdo e o envoltório pode encolher até quase zero, a menos que receba uma largura explícita.',
        hint: 'Se uma container query nunca se aplica, confira no DevTools se algum ancestral tem `container-type`; o painel Elements mostra um selo "container" nesses elementos.',
      },
    ],
    mistakes: [
      {
        title: 'Esperar que o contêiner consulte a si mesmo',
        description:
          'As regras dentro de `@container` valem para descendentes. Use um envoltório em volta do componente.',
      },
      {
        title: 'Usar `container-type: size` sem altura definida',
        description:
          'Com contenção nas duas dimensões, a altura deixa de vir do conteúdo e o contêiner pode ficar com altura zero.',
      },
      {
        title: 'Trocar todas as media queries por container queries',
        description:
          'Preferências da pessoa, tipo de ponteiro e estrutura da página continuam sendo perguntas sobre a página: são media queries.',
      },
    ],
    reflection: [
      {
        question: 'Por que a contenção é necessária para container queries funcionarem?',
        answer:
          'Para evitar um ciclo: se o tamanho do contêiner dependesse do conteúdo, e o conteúdo mudasse conforme o tamanho do contêiner, uma mudança poderia provocar outra indefinidamente. Com a contenção, o tamanho consultado vem de fora.',
      },
      {
        question:
          'Que pergunta uma media query responde e que pergunta uma container query responde?',
        answer:
          'A media query pergunta sobre a janela ou o dispositivo; a container query pergunta sobre o espaço de um elemento específico. Componentes reutilizáveis precisam da segunda, porque o mesmo componente aparece em espaços diferentes na mesma tela.',
      },
    ],
    summary: [
      '`container-type: inline-size` cria um contêiner consultável pela largura.',
      '`@container` estiliza descendentes conforme o tamanho do contêiner mais próximo, ou do contêiner com o nome indicado.',
      'A contenção faz o tamanho consultado deixar de depender do conteúdo.',
      'Media queries cuidam da página e das preferências; container queries, dos componentes.',
    ],
    glossary: [
      {
        term: 'Contêiner de consulta',
        definition:
          'Elemento com `container-type`, cujo tamanho pode ser consultado por `@container`.',
      },
      {
        term: 'Contenção',
        definition: 'Isolamento que faz uma dimensão do elemento não depender do seu conteúdo.',
      },
      {
        term: 'Dimensão inline',
        definition: 'Dimensão no sentido da escrita: a largura, em textos horizontais.',
      },
    ],
    nextStep:
      'Além de consultar o contêiner, é possível medir em relação a ele. A próxima aula apresenta as unidades de contêiner.',
    selfCheck: [
      {
        question: 'Que valor de `container-type` consulta só a largura?',
        answer: '`inline-size`.',
      },
      {
        question: 'Uma regra em `@container` pode estilizar o próprio contêiner?',
        answer: 'Não; ela vale para os descendentes.',
      },
      {
        question: 'Para que serve um nome de contêiner?',
        answer:
          'Para que a consulta use um ancestral específico, ignorando contêineres intermediários.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'CSS container queries',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Containment/Container_queries`,
      },
      {
        title: '@container',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@container`,
      },
      {
        title: 'CSS Conditional Rules / Containment Module Level 3',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/css-contain-3/',
      },
      {
        title: 'Container queries',
        source: 'web.dev, Learn CSS (em inglês)',
        url: 'https://web.dev/learn/css/container-queries',
      },
    ],
  },

  'unidades-de-conteiner': {
    introduction: [
      'No CSS Intermediário (aula 3.3) você criou tipografia e espaçamentos fluidos com `clamp()` e unidades de viewport (`vw`). Dentro de um componente, `vw` tem o mesmo problema das media queries: mede a tela, e não o espaço do componente. Um título com `4vw` fica do mesmo tamanho em um cartão largo e em um cartão estreito.',
      'As **unidades de contêiner** medem em relação ao contêiner de consulta mais próximo. Nesta aula você vai calcular valores com essas unidades, combiná-las com `clamp()` para manter limites legíveis e decidir quando elas são melhores do que breakpoints de container queries.',
    ],
    objectives: [
      'Calcular tamanhos com `cqi`, `cqb`, `cqmin` e `cqmax` a partir da largura do contêiner',
      'Aplicar `clamp()` com unidades de contêiner para criar tamanhos fluidos com limites',
      'Prever a qual contêiner uma unidade se refere e o que acontece quando não há contêiner',
      'Avaliar escalas fluidas quanto ao zoom e à legibilidade, combinando `rem` e unidades de contêiner',
    ],
    priorKnowledge: [
      'Container queries (aula 4.1).',
      'Medidas fluidas com `clamp()`, `min()` e `max()` (CSS Intermediário, aula 3.3).',
      'Tipografia fluida e a falha F94 da WCAG (aula 1.2).',
    ],
    body: [
      { type: 'heading', text: 'As unidades' },
      {
        type: 'list',
        items: [
          '`cqi`: 1% do tamanho **inline** do contêiner (a largura, em textos horizontais).',
          '`cqb`: 1% do tamanho **block** (a altura). Só tem efeito útil em contêineres com `container-type: size`.',
          '`cqmin` e `cqmax`: o menor e o maior entre `cqi` e `cqb`.',
          '`cqw` e `cqh` também existem e se referem à largura e à altura físicas; `cqi` e `cqb` acompanham a direção da escrita, o que é preferível.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          .cartao-envoltorio { container-type: inline-size; }

          .cartao__titulo {
            font-size: clamp(1rem, 0.6rem + 3cqi, 1.75rem);
          }
          .cartao {
            padding: clamp(0.75rem, 4cqi, 2rem);
            gap: 2cqi;
          }
          `,
        ),
        explanation: [
          'Em um contêiner de 400px, `3cqi` vale 12px; em um de 800px, 24px.',
          'O título cresce com o cartão, preso entre 1rem e 1.75rem. Como o termo do meio também tem `rem`, o tamanho de fonte escolhido pela pessoa continua influenciando o resultado, o mesmo cuidado da aula 1.2.',
          'As unidades de contêiner fazem parte do recurso de container queries no Baseline, amplamente disponível desde agosto de 2025 (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'A qual contêiner a unidade se refere?' },
      {
        type: 'list',
        items: [
          'Ao **contêiner de consulta mais próximo** que seja do tipo adequado: para `cqi`, qualquer contêiner com `inline-size` ou `size`.',
          'Quando não há nenhum contêiner adequado entre os ancestrais, a unidade usa o tamanho da viewport pequena (como `svi`, da família de `vw`). Um componente sem envoltório funciona, mas volta a medir a tela.',
          'Contêineres não podem ser nomeados nas unidades: elas sempre usam o mais próximo. Para medir em relação a um ancestral distante, guarde a medida em uma propriedade personalizada nesse ancestral.',
        ],
      },
      { type: 'heading', text: 'Fluido ou com breakpoints?' },
      {
        type: 'paragraph',
        text: 'Unidades de contêiner criam mudanças **contínuas**, ótimas para tamanhos (fonte, espaçamento, raio). Container queries com breakpoints criam mudanças **estruturais** (uma coluna ou duas, imagem acima ou ao lado). Um componente costuma combinar os dois: a estrutura muda em pontos definidos, e os tamanhos fluem entre eles.',
      },
      {
        type: 'example',
        title: 'Título que acompanha o cartão',
        text: 'Cole no laboratório (HTML). O mesmo título está em três contêineres de larguras diferentes, e um quarto título está fora de qualquer contêiner.',
        sample: html(
          `
          <style>
            .envoltorio { container-type: inline-size; margin-bottom: 8px; border: 1px dashed #94a3b8; }
            .titulo { margin: 0; font-size: clamp(1rem, 4cqi, 2rem); }
          </style>
          <div class="envoltorio" style="width: 300px"><h3 class="titulo" id="t300">Container queries</h3></div>
          <div class="envoltorio" style="width: 600px"><h3 class="titulo" id="t600">Container queries</h3></div>
          <div class="envoltorio" style="width: 1000px"><h3 class="titulo" id="t1000">Container queries</h3></div>
          <h3 class="titulo" id="sem">Sem contêiner</h3>

          <script>
            for (const id of ['t300', 't600', 't1000', 'sem']) {
              console.log(id + ':', getComputedStyle(document.getElementById(id)).fontSize);
            }
            console.log('largura da janela do laboratório:', innerWidth + 'px');
          </script>
          `,
        ),
        explanation: [
          'Com 300px, `4cqi` = 12px, abaixo do mínimo: o título fica com `16px`. Com 600px, `24px`. Com 1000px, `4cqi` = 40px, acima do máximo: `32px`.',
          'O título fora de contêiner usa a janela do laboratório como referência, e o valor depende da largura dela (também mostrada no console).',
        ],
      },
      {
        type: 'comparison',
        title: 'Espaçamento interno de um cartão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .cartao { padding: 3vw; }
          `,
            ),
            comment:
              'Mede a tela: na barra lateral de um monitor largo, o cartão estreito recebe um padding enorme, e no catálogo de um celular, um padding mínimo.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .cartao { padding: 0.75rem; }
            @container (min-width: 30rem) { .cartao { padding: 1.5rem; } }
          `,
            ),
            comment:
              'Reage ao contêiner, com valores legíveis. Mas muda em um salto, e um padding intermediário exigiria mais um breakpoint.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .cartao { padding: clamp(0.75rem, 4cqi, 2rem); }
          `,
            ),
            comment:
              'Cresce continuamente com o espaço do cartão, preso entre limites. A container query fica reservada para mudanças de estrutura.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Escala fluida de um componente',
        text: 'Faça no laboratório, partindo do componente de perfil da aula 4.1.',
        steps: [
          'Calcule, à mão, o tamanho de `clamp(1rem, 0.5rem + 4cqi, 2rem)` (com 1rem = 16px) em contêineres de 240px, 420px e 720px.',
          'Aplique essa fórmula ao nome da pessoa e confira os valores no DevTools.',
          'Torne o padding e o raio da borda fluidos com unidades de contêiner.',
          'Aumente o zoom do navegador para 200% e verifique se o nome aumenta.',
        ],
        expected:
          '240px: 8 + 9,6 = 17,6px. 420px: 8 + 16,8 = 24,8px. 720px: 8 + 28,8 = 36,8px, limitado a 32px. Os valores no DevTools coincidem com o cálculo. Com zoom de 200%, o nome aumenta, porque o mínimo, o máximo e parte do termo do meio estão em `rem`.',
        hint: 'Comece calculando quanto vale 1cqi em cada contêiner: é 1% da largura.',
      },
    ],
    mistakes: [
      {
        title: 'Usar unidades de contêiner sem contêiner',
        description:
          'Sem um ancestral com `container-type`, as unidades medem a viewport. Confira se o componente tem um envoltório contêiner.',
      },
      {
        title: 'Tamanho de fonte só em `cqi`',
        description:
          'Como na falha F94 com `vw`, um texto definido só em unidades relativas ao espaço não acompanha a escolha de tamanho da pessoa. Combine com `rem` e use `clamp()`.',
      },
      {
        title: 'Usar `cqb` em contêiner `inline-size`',
        description: '`cqb` depende da altura, que só é consultável com `container-type: size`.',
      },
    ],
    reflection: [
      {
        question: 'Por que `vw` não é adequado para tamanhos dentro de componentes reutilizáveis?',
        answer:
          'Porque mede a janela, e não o espaço do componente. O mesmo componente, em uma coluna larga e em uma barra lateral estreita, receberia o mesmo valor, embora o espaço disponível seja muito diferente.',
      },
      {
        question: 'Quando preferir unidades de contêiner a container queries com breakpoints?',
        answer:
          'Para tamanhos que podem variar continuamente, como fonte, espaçamento e raio. Mudanças de estrutura, como passar de uma para duas colunas, continuam pedindo um breakpoint em uma container query.',
      },
    ],
    summary: [
      '`cqi` é 1% da largura (inline) do contêiner de consulta mais próximo.',
      'Sem contêiner, as unidades usam a viewport pequena como referência.',
      'Combine unidades de contêiner com `clamp()` e `rem` para limites legíveis e respeito ao zoom.',
      'Unidades criam mudanças contínuas; container queries, mudanças de estrutura.',
    ],
    glossary: [
      {
        term: '`cqi`',
        definition: 'Unidade igual a 1% do tamanho inline do contêiner de consulta.',
      },
      {
        term: '`cqb`',
        definition: 'Unidade igual a 1% do tamanho block (altura) do contêiner de consulta.',
      },
      {
        term: 'Escala fluida',
        definition: 'Conjunto de tamanhos que variam continuamente entre um mínimo e um máximo.',
      },
    ],
    nextStep:
      'A próxima aula muda de assunto, dos tamanhos para os seletores: `:has()` permite estilizar um elemento a partir do que ele contém.',
    selfCheck: [
      {
        question: 'Quanto vale `5cqi` em um contêiner de 400px?',
        answer: '20px.',
      },
      {
        question: 'O que `cqi` mede quando não há contêiner de consulta?',
        answer: 'A viewport pequena.',
      },
      {
        question: 'Que função mantém um valor fluido entre um mínimo e um máximo?',
        answer: '`clamp()`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'CSS container queries: container query length units',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Containment/Container_queries`,
      },
      {
        title: '<length>',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/length`,
      },
      {
        title: 'CSS Conditional Rules / Containment Module Level 3',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/css-contain-3/',
      },
    ],
  },

  'o-seletor-has': {
    introduction: [
      'No CSS Intermediário (aula 5.2) você usou `:has()` para destacar o grupo de um campo inválido: `.campo:has(input:user-invalid)`. Durante muito tempo, o CSS só podia descer na árvore: um seletor estilizava um elemento a partir dos seus ancestrais, nunca a partir dos seus descendentes ou dos irmãos seguintes. `:has()` muda isso e substitui muito JavaScript que só existia para acrescentar classes ao elemento pai.',
      'Nesta aula você vai estilizar elementos a partir do conteúdo e do estado dos seus descendentes e irmãos, avaliar o custo de seletores `:has()` amplos e prever as restrições do seletor.',
    ],
    objectives: [
      'Aplicar `:has()` para estilizar elementos a partir de descendentes, filhos diretos e irmãos seguintes',
      'Substituir classes de estado acrescentadas por JavaScript por seletores com `:has()`',
      'Avaliar o custo de desempenho de um `:has()` conforme o elemento âncora',
      'Prever a especificidade e as restrições de `:has()`, como o aninhamento proibido e os pseudo-elementos',
    ],
    priorKnowledge: [
      'Pseudoclasses de formulário e `:has()` introdutório (CSS Intermediário, aula 5.2).',
      'Combinadores e seletores de atributo (CSS Básico, aula 2.2).',
      'Especificidade (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'Três direções' },
      {
        type: 'code',
        sample: css(
          `
          /* Contém, em qualquer nível */
          .cartao:has(img) { grid-template-rows: auto 1fr; }

          /* Tem como filho direto */
          .lista:has(> li:nth-child(6)) { columns: 2; }

          /* É seguido por um irmão */
          h2:has(+ .subtitulo) { margin-bottom: 0.25rem; }
          label:has(+ input:required)::after { content: ' *'; }
          `,
        ),
        explanation: [
          '`A:has(B)` seleciona `A` quando existe um `B` relativo a ele. Sem combinador, `B` é um descendente.',
          'Com `>`, `B` precisa ser filho direto: a lista passa a duas colunas quando tem seis ou mais itens, uma "contagem" que antes exigia JavaScript.',
          'Com `+` ou `~`, `B` é um irmão seguinte: o título muda porque **vem antes** de um subtítulo.',
          'Segundo o Baseline, `:has()` é amplamente disponível desde junho de 2026 (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'Estados sem JavaScript' },
      {
        type: 'code',
        sample: css(
          `
          form:has(:user-invalid) .formulario__enviar { opacity: 0.6; }

          .campo:has(> input:focus-visible) { outline: 2px solid var(--cor-foco); }

          .tabela tr:has(input[type='checkbox']:checked) { background: var(--cor-selecao); }

          .pagina:has(dialog[open]) { overflow: hidden; }
          `,
        ),
        explanation: [
          'O formulário reage ao estado dos campos: nenhum script precisa adicionar uma classe ao formulário quando um campo fica inválido.',
          'O grupo do campo recebe o contorno quando o campo interno recebe foco por teclado, um efeito parecido com `:focus-within`, mas restrito a `:focus-visible`.',
          'A linha da tabela é destacada quando a sua caixa de seleção está marcada: a aparência acompanha o estado do controle, sem duplicação.',
          'A página para de rolar enquanto há um `<dialog>` aberto (HTML Avançado, aula 3.2).',
        ],
      },
      { type: 'heading', text: 'Restrições e especificidade' },
      {
        type: 'list',
        items: [
          '`:has()` **não pode ser aninhado** dentro de outro `:has()`.',
          'Pseudo-elementos não são válidos dentro de `:has()` nem como âncora: a MDN explica que muitos deles só existem conforme o estilo dos ancestrais, o que poderia criar consultas cíclicas.',
          'A especificidade de `:has()` é a do argumento **mais específico** da lista, como em `:is()`. `.cartao:has(img)` vale (0,1,1).',
          'Se o navegador não reconhece `:has()`, a regra inteira é ignorada, a menos que ele esteja dentro de uma lista tolerante, como `:is()` ou `:where()`.',
        ],
      },
      { type: 'heading', text: 'Desempenho: escolha bem a âncora' },
      {
        type: 'paragraph',
        text: 'A MDN alerta que certos usos de `:has()` podem afetar bastante o desempenho, sobretudo quando o DOM muda: o navegador precisa reavaliar o seletor. A recomendação é evitar âncoras amplas, como `body`, `:root` ou `*`, porque qualquer mudança em qualquer parte da página exige reavaliar a condição. Ancore o `:has()` no componente (`.galeria:has(...)`) e prefira argumentos restritos, como filhos diretos (`> img`), a buscas em toda a subárvore.',
      },
      {
        type: 'example',
        title: 'Formulário que reage aos campos',
        text: 'Cole no laboratório (HTML). Digite no campo de e-mail, saia dele e observe o botão e o grupo.',
        sample: html(
          `
          <style>
            .campo { display: grid; gap: 4px; padding: 8px; border-radius: 6px; }
            .campo:has(> input:user-invalid) { background: #fee2e2; }
            .campo:has(> input:focus-visible) { outline: 2px solid #2563eb; }
            .campo__erro { display: none; color: #991b1b; }
            .campo:has(> input:user-invalid) .campo__erro { display: block; }
            form:has(:invalid) .enviar { opacity: 0.6; }
            label:has(+ input:required)::after { content: ' (obrigatório)'; font-weight: 400; }
          </style>
          <form>
            <div class="campo">
              <label for="email">E-mail</label>
              <input id="email" type="email" required aria-describedby="email-erro">
              <p class="campo__erro" id="email-erro">Informe um e-mail válido, como nome@exemplo.com.</p>
            </div>
            <button class="enviar">Enviar</button>
          </form>

          <script>
            const enviar = document.querySelector('.enviar');
            const email = document.getElementById('email');
            const mostrar = (momento) => console.log(momento, '| opacidade do botão:', getComputedStyle(enviar).opacity);
            mostrar('vazio');
            email.value = 'ana@exemplo.com';
            mostrar('preenchido');
            try {
              document.querySelector(':has(:has(a))');
            } catch (erro) {
              console.log(':has aninhado:', erro.name);
            }
          </script>
          `,
        ),
        explanation: [
          'Com o campo vazio, o botão fica com opacidade `0.6`; com um e-mail válido, volta a `1`. Nenhuma classe foi adicionada pelo script: ele só preencheu o campo para o teste.',
          'O rótulo ganhou "(obrigatório)" porque é seguido por um campo `required`.',
          'A mensagem de erro aparece só depois de interagir com o campo (`:user-invalid`) e está ligada ao campo por `aria-describedby`.',
          '`:has(:has(a))` lança `SyntaxError`: o aninhamento não é permitido.',
        ],
      },
      {
        type: 'comparison',
        title: 'Destacando a linha selecionada de uma tabela',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(
              `
            <tr onclick="this.classList.toggle('selecionada')">
              <td>Ana</td><td>CSS Avançado</td>
            </tr>
          `,
            ),
            comment:
              'A seleção existe só como classe visual: não há controle acessível por teclado, e leitores de tela não sabem que a linha está selecionada.',
          },
          {
            verdict: 'correta',
            sample: html(
              `
            <tr>
              <td><input type="checkbox" aria-label="Selecionar Ana"></td>
              <td>Ana</td><td>CSS Avançado</td>
            </tr>
            <!-- o script acrescenta .selecionada à linha quando a caixa muda -->
          `,
            ),
            comment:
              'O controle nativo comunica o estado. Mas a classe da linha precisa ser mantida em sincronia pelo script: se alguém marcar a caixa por outro caminho (o botão "Selecionar todos", por exemplo), a linha pode ficar sem destaque.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .tabela tr:has(input[type='checkbox']:checked) {
              background: var(--cor-selecao);
            }
          `,
            ),
            comment:
              'O destaque deriva diretamente do estado do controle. Qualquer forma de marcar a caixa atualiza a linha, e não há script de estilo a manter. A âncora é restrita às linhas da tabela.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Galeria que se adapta ao conteúdo',
        text: 'Faça no laboratório.',
        steps: [
          'Crie uma galeria com itens que podem ter imagem e legenda, só imagem ou só texto.',
          'Com `:has()`, dê um layout diferente aos itens com legenda e aos itens sem imagem.',
          'Faça a galeria passar a três colunas quando tiver seis ou mais itens, sem JavaScript.',
          'Explique por que `body:has(.galeria img)` seria uma escolha pior do que ancorar o seletor na galeria.',
        ],
        expected:
          'Regras como `.galeria__item:has(figcaption)`, `.galeria__item:not(:has(img))` e `.galeria:has(> .galeria__item:nth-child(6))` produzem os três arranjos. Ancorar em `body` obriga o navegador a reavaliar o seletor a cada mudança em qualquer parte da página; ancorar na galeria limita a reavaliação às mudanças dentro dela.',
        hint: '`:not(:has(img))` seleciona os itens que não contêm imagem.',
      },
    ],
    mistakes: [
      {
        title: 'Âncoras amplas',
        description:
          '`body:has(...)`, `:root:has(...)` e `*:has(...)` obrigam a reavaliar o seletor a cada mudança na página. Ancore no componente.',
      },
      {
        title: 'Aninhar `:has()`',
        description: '`:has(:has(...))` é inválido, e a regra inteira é descartada.',
      },
      {
        title: 'Estilizar estado que não existe para a acessibilidade',
        description:
          '`:has()` deve ler estados reais (`:checked`, `[aria-expanded]`, `[open]`). Ele não substitui o controle acessível que cria esse estado.',
      },
    ],
    reflection: [
      {
        question: 'Que tipo de JavaScript o `:has()` costuma tornar desnecessário?',
        answer:
          'Scripts que só existem para copiar um estado de um elemento para o seu pai ou irmão anterior, como adicionar uma classe ao formulário quando um campo fica inválido, ou à linha quando a caixa é marcada. O CSS passa a ler o estado na origem.',
      },
      {
        question: 'Por que a escolha da âncora afeta o desempenho?',
        answer:
          'Porque, quando o DOM muda, o navegador precisa verificar se a condição do `:has()` mudou para os elementos âncora afetados. Uma âncora ampla, como `body`, é afetada por qualquer mudança na página; uma âncora restrita, só pelas mudanças dentro dela.',
      },
    ],
    summary: [
      '`A:has(B)` seleciona `A` quando há um `B` descendente, filho direto (`>`) ou irmão seguinte (`+`, `~`).',
      'Estados de formulários, seleções e diálogos podem ser estilizados sem copiar classes com JavaScript.',
      '`:has()` não pode ser aninhado e não aceita pseudo-elementos; a especificidade é a do argumento mais específico.',
      'Ancore `:has()` em componentes, e não em `body`, `:root` ou `*`.',
    ],
    glossary: [
      {
        term: '`:has()`',
        definition:
          'Pseudoclasse relacional que seleciona um elemento conforme os elementos relativos a ele.',
      },
      {
        term: 'Âncora',
        definition: 'O elemento antes de `:has()`, que é o selecionado.',
      },
      {
        term: 'Seletor relativo',
        definition:
          'Seletor que começa com um combinador (`> img`, `+ p`), interpretado a partir da âncora.',
      },
    ],
    nextStep:
      'A próxima aula trata de outras duas pseudoclasses que recebem listas de seletores, `:is()` e `:where()`, e de como elas afetam a especificidade.',
    selfCheck: [
      {
        question: 'O que `h2:has(+ p)` seleciona?',
        answer: 'Títulos `h2` seguidos imediatamente por um parágrafo.',
      },
      {
        question: '`:has()` pode conter outro `:has()`?',
        answer: 'Não.',
      },
      {
        question: 'Por que evitar `body:has(...)`?',
        answer: 'Porque qualquer mudança na página exige reavaliar o seletor.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: ':has()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Selectors/:has`,
      },
      {
        title: 'Selectors Level 4',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/selectors-4/',
      },
      {
        title: ':user-invalid',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Selectors/:user-invalid`,
      },
    ],
  },

  'seletores-is-e-where': {
    introduction: [
      'Listas de seletores longas e repetitivas são comuns em folhas de estilo reais: o mesmo estilo para títulos dentro de `article`, `section` e `aside`, para links em três tipos de navegação. As pseudoclasses `:is()` e `:where()` aceitam uma lista de seletores e reduzem essa repetição.',
      'As duas fazem a mesma seleção, mas têm especificidades diferentes, e essa diferença é uma ferramenta de arquitetura. Nesta aula você vai prever a especificidade de cada uma, usar `:where()` para criar estilos fáceis de sobrescrever e entender por que as duas toleram seletores inválidos.',
    ],
    objectives: [
      'Prever a especificidade de seletores com `:is()` e `:where()`',
      'Aplicar `:is()` e `:where()` para reduzir repetição em listas de seletores',
      'Decidir entre `:is()` e `:where()` conforme a regra deva ou não ser fácil de sobrescrever',
      'Explicar o comportamento tolerante das listas de `:is()` e `:where()` diante de seletores inválidos',
    ],
    priorKnowledge: [
      'Especificidade e escalada de especificidade (aula 2.1).',
      'Camadas de cascata (aula 2.4) e reset com `:where()` (aula 2.5).',
      '`:has()` (aula 4.3).',
    ],
    body: [
      { type: 'heading', text: 'Menos repetição' },
      {
        type: 'code',
        sample: css(
          `
          /* Sem :is() */
          article h2, article h3, section h2, section h3, aside h2, aside h3 {
            line-height: 1.2;
          }

          /* Com :is() */
          :is(article, section, aside) :is(h2, h3) {
            line-height: 1.2;
          }
          `,
        ),
        explanation: [
          'As duas regras selecionam exatamente os mesmos elementos: seis combinações escritas como uma.',
          'A forma compacta também facilita a manutenção: acrescentar `main` à lista é uma mudança, e não três.',
        ],
      },
      { type: 'heading', text: 'A diferença: especificidade' },
      {
        type: 'code',
        sample: css(
          `
          :is(.cartao, #destaque) a { color: var(--cor-acao); }   /* (1,0,1) */
          :where(.cartao, #destaque) a { color: var(--cor-acao); } /* (0,0,1) */
          `,
        ),
        explanation: [
          '`:is()` assume a especificidade do argumento **mais específico** da lista, mesmo que o elemento tenha correspondido a outro argumento. Um link em `.cartao` recebe (1,0,1), por causa do `#destaque` que nem estava em jogo.',
          '`:where()` tem especificidade **zero**, qualquer que seja o conteúdo. Só o `a` fora dele conta: (0,0,1).',
          'Isso torna `:is()` perigosa com ids na lista: uma regra que parece fraca pode vencer regras de componentes. A especificidade de `:not()` e `:has()` segue a mesma regra de `:is()`.',
        ],
      },
      { type: 'heading', text: 'Quando usar cada uma' },
      {
        type: 'list',
        items: [
          '`:where()` para estilos **padrão**, que devem ceder a qualquer outra regra: resets (aula 2.5), estilos de base, estilos padrão de uma biblioteca que quem a usa vai personalizar.',
          '`:is()` para agrupar seletores quando a especificidade de cada um deve ser mantida, em geral com argumentos de mesmo peso (todos classes, ou todos tipos).',
          'Em uma biblioteca de componentes, escrever os estilos internos com `:where()` permite que quem usa a biblioteca os sobrescreva com uma única classe, sem `!important`.',
        ],
      },
      { type: 'heading', text: 'Listas tolerantes' },
      {
        type: 'paragraph',
        text: 'Em uma lista comum de seletores, um único seletor inválido ou desconhecido invalida a regra inteira: `.a, .b:recurso-novo { }` é descartada em um navegador que não reconhece `:recurso-novo`. Dentro de `:is()` e `:where()`, a lista é **tolerante** (*forgiving*): o seletor inválido é ignorado, e os outros continuam valendo. Isso permite usar seletores recentes sem perder a regra nos navegadores antigos.',
      },
      {
        type: 'example',
        title: 'Prevendo especificidades',
        text: 'Cole no laboratório (HTML). Antes de executar, preveja a cor de cada elemento.',
        sample: html(
          `
          <style>
            :is(.cartao, #destaque) span { color: rgb(200, 0, 0); }
            .cartao span { color: rgb(0, 0, 200); }

            :where(.cartao, #destaque) b { color: rgb(200, 0, 0); }
            b { color: rgb(0, 150, 0); }

            .item:is(.ativo, :recurso-que-nao-existe) { color: rgb(120, 0, 120); }
            .item.ativo, .item:recurso-que-nao-existe { text-decoration: underline; }
          </style>
          <div class="cartao">
            <span id="s">span</span>
            <b id="b">b</b>
          </div>
          <p class="item ativo" id="item">item</p>

          <script>
            const estilo = (id) => getComputedStyle(document.getElementById(id));
            console.log(':is com id na lista x classe posterior:', estilo('s').color);
            console.log(':where x tipo posterior:', estilo('b').color);
            console.log('lista tolerante (:is):', estilo('item').color);
            console.log('lista comum com seletor inválido:', estilo('item').textDecorationLine);
          </script>
          `,
        ),
        explanation: [
          '`span`: vermelho. `:is(.cartao, #destaque) span` vale (1,0,1) e vence `.cartao span` (0,1,1), mesmo vindo antes e mesmo sem nenhum `#destaque` na página.',
          '`b`: verde. A regra com `:where()` vale (0,0,1), empata com `b` e perde por vir antes.',
          '`item`: roxo. O seletor inexistente foi ignorado dentro de `:is()`.',
          'Sublinhado: `none`. Na lista comum, o seletor inválido descartou a regra inteira.',
        ],
      },
      {
        type: 'comparison',
        title: 'Estilos de títulos em uma biblioteca de componentes',
        text: 'A biblioteca define o estilo dos títulos dentro dos seus componentes; quem usa a biblioteca quer mudar a cor com `.titulo-marca`.',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .bib-cartao h2, .bib-modal h2, .bib-painel h2, #bib-destaque h2 {
              color: #0f172a;
            }
          `,
            ),
            comment:
              'Lista repetitiva e, por causa do id, o seletor `#bib-destaque h2` tem (1,0,1): quem usa a biblioteca não consegue mudar a cor desse título com uma classe.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            :is(.bib-cartao, .bib-modal, .bib-painel) h2 { color: #0f172a; }
          `,
            ),
            comment:
              'Lista compacta e sem id: (0,1,1). Mas `.titulo-marca` (0,1,0) ainda perde, e quem usa a biblioteca precisa de um seletor mais forte.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            :where(.bib-cartao, .bib-modal, .bib-painel) h2 { color: #0f172a; }
          `,
            ),
            comment:
              'Especificidade (0,0,1): qualquer classe de quem usa a biblioteca vence. Combinado com uma camada (`@layer biblioteca`), o padrão fica ainda mais fácil de personalizar.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Calculando e reduzindo especificidade',
        text: 'Faça a análise e confira no laboratório.',
        sample: css(
          `
          nav a:hover, nav a:focus-visible, footer a:hover, footer a:focus-visible { text-decoration: underline; }
          :is(#menu, .menu) .menu__item { padding: 8px; }
          .menu__item--ativo { padding: 12px; }
          `,
        ),
        steps: [
          'Reescreva a primeira regra com `:is()` e confira que ela seleciona os mesmos elementos.',
          'Calcule a especificidade de `:is(#menu, .menu) .menu__item` e diga se `.menu__item--ativo` consegue mudar o padding.',
          'Corrija a segunda regra para que o modificador funcione, sem mexer no HTML.',
          'Escreva uma regra de link que use um seletor recente dentro de uma lista tolerante, sem perder a regra em navegadores antigos.',
        ],
        expected:
          '`:is(nav, footer) a:is(:hover, :focus-visible)`. A segunda regra vale (1,1,0), por causa do `#menu`, e o modificador (0,1,0) perde. Trocando por `:where(#menu, .menu) .menu__item` (0,1,0), o modificador, que vem depois, vence. Um exemplo de lista tolerante: `a:is(:hover, :focus-visible, :recurso-novo)`.',
        hint: 'Em `:is()`, conte o argumento mais específico da lista, mesmo que não seja ele que correspondeu.',
      },
    ],
    mistakes: [
      {
        title: 'Ids dentro de `:is()`',
        description:
          'Um único id na lista dá peso de id a todo o seletor. Use `:where()` ou tire o id da lista.',
      },
      {
        title: 'Achar que `:where()` "não funciona"',
        description:
          'Ele seleciona normalmente; só não acrescenta especificidade. Se a regra perde, outra regra está vencendo, e esse é o comportamento esperado.',
      },
      {
        title: 'Listas comuns com seletores recentes',
        description:
          'Em `a, b:novo`, o seletor desconhecido invalida a regra inteira. Use `:is()` ou `:where()` para listas tolerantes.',
      },
    ],
    reflection: [
      {
        question: 'Por que `:where()` é útil em bibliotecas e resets?',
        answer:
          'Porque estilos padrão devem ser fáceis de substituir. Com especificidade zero, qualquer regra de quem usa a biblioteca, até um seletor de tipo, vence o padrão sem `!important` nem seletores longos.',
      },
      {
        question:
          'Por que a especificidade de `:is()` usa o argumento mais específico, e não o que correspondeu?',
        answer:
          'Porque a especificidade é uma propriedade do seletor, calculada sem olhar para o documento. Isso a torna previsível, mas significa que um id na lista pesa em todos os casos.',
      },
    ],
    summary: [
      '`:is()` e `:where()` agrupam seletores e reduzem repetição.',
      '`:is()` tem a especificidade do argumento mais específico; `:where()`, especificidade zero.',
      'Use `:where()` para estilos padrão fáceis de sobrescrever, e `:is()` para agrupar seletores de mesmo peso.',
      'As listas de `:is()` e `:where()` são tolerantes: seletores inválidos são ignorados, e não invalidam a regra.',
    ],
    glossary: [
      {
        term: '`:is()`',
        definition:
          'Pseudoclasse que aceita uma lista de seletores, com a especificidade do mais específico.',
      },
      {
        term: '`:where()`',
        definition: 'Pseudoclasse que aceita uma lista de seletores, com especificidade zero.',
      },
      {
        term: 'Lista tolerante',
        definition:
          'Lista de seletores em que um seletor inválido é ignorado, sem descartar a regra.',
      },
    ],
    nextStep:
      'A última aula do módulo trata do aninhamento nativo de CSS, cuja especificidade segue a mesma lógica de `:is()`.',
    selfCheck: [
      {
        question: 'Qual é a especificidade de `:is(.a, #b) p`?',
        answer: '(1,0,1).',
      },
      {
        question: 'Qual é a especificidade de `:where(.a, #b) p`?',
        answer: '(0,0,1).',
      },
      {
        question: 'Um seletor inválido dentro de `:is()` invalida a regra?',
        answer: 'Não; ele é ignorado.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: ':is()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Selectors/:is`,
      },
      {
        title: ':where()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Selectors/:where`,
      },
      {
        title: 'Selectors Level 4',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/selectors-4/',
      },
    ],
  },

  'aninhamento-nativo-de-css': {
    introduction: [
      'Durante anos, escrever regras aninhadas, com os estilos de `.cartao__titulo` dentro do bloco de `.cartao`, era um motivo para usar pré-processadores como o Sass. Hoje o CSS tem **aninhamento nativo**: o navegador entende regras dentro de regras, sem compilação.',
      'Aninhamento organiza o código, mas também é a forma mais rápida de recriar os problemas da aula 2.1: seletores longos, acoplados à estrutura e com especificidade crescente. Nesta aula você vai reescrever regras com aninhamento, prever a especificidade que ele produz e definir limites de profundidade para o seu projeto.',
    ],
    objectives: [
      'Reescrever regras com aninhamento nativo, usando `&` para estados, modificadores e contextos',
      'Prever a especificidade de regras aninhadas, inclusive quando o pai é uma lista de seletores',
      'Aplicar media queries e container queries aninhadas dentro das regras de um componente',
      'Avaliar a profundidade do aninhamento, evitando o acoplamento e a especificidade alta',
    ],
    priorKnowledge: [
      'Metodologia BEM (aula 2.2).',
      '`:is()` e a sua especificidade (aula 4.4).',
      'Container queries (aula 4.1).',
    ],
    body: [
      { type: 'heading', text: 'A sintaxe' },
      {
        type: 'code',
        sample: css(
          `
          .cartao {
            padding: 1rem;

            &:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 0.15); }
            &:focus-within { outline: 2px solid var(--cor-foco); }
            &.cartao--destaque { border: 2px solid var(--cor-acao); }

            .cartao__titulo { font-size: 1.25rem; }
            p { margin: 0; }

            .tema-escuro & { background: var(--cor-superficie); }

            @container (min-width: 30rem) {
              display: grid;
              grid-template-columns: 12rem 1fr;
            }
          }
          `,
        ),
        explanation: [
          '`&` representa o seletor da regra mãe. `&:hover` vira `.cartao:hover`, e `&.cartao--destaque` vira `.cartao.cartao--destaque`.',
          'Sem `&`, a regra aninhada é tratada como descendente: `.cartao__titulo` vira `.cartao .cartao__titulo`. Seletores de tipo também podem ser aninhados diretamente (`p`).',
          '`&` pode aparecer no fim: `.tema-escuro &` vira `.tema-escuro .cartao`, ou seja, o cartão **dentro** de um contexto.',
          'Regras condicionais, como `@media` e `@container`, podem ser aninhadas e contêm declarações diretamente: elas valem para `.cartao` quando a condição é verdadeira.',
          'Segundo o Baseline, o aninhamento nativo é amplamente disponível desde junho de 2026 (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'Diferenças em relação ao Sass' },
      {
        type: 'list',
        items: [
          '**Não há concatenação de nomes.** No Sass, `&__titulo` dentro de `.cartao` gera `.cartao__titulo`. No CSS nativo, `&` representa um seletor, e não um texto: `&__titulo` não produz o nome BEM. Escreva a classe completa.',
          '**Especificidade como `:is()`.** O CSS nativo trata a regra mãe como se estivesse dentro de `:is()`. Se o pai for uma lista com um id, todas as regras aninhadas recebem a especificidade do id.',
          '**Sem compilação**: o aninhamento chega ao navegador como foi escrito, e o DevTools mostra as regras aninhadas na estrutura original.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          .lista, #destaque {
            .item { color: var(--cor-texto); }
          }
          /* equivale a :is(.lista, #destaque) .item, especificidade (1,1,0) */

          .lista .item { color: var(--cor-acao); }
          /* (0,2,0): perde, mesmo vindo depois */
          `,
        ),
        explanation: [
          'Como em `:is()`, o argumento mais específico da lista pai define o peso de todas as regras aninhadas.',
          'Mantenha os seletores pai simples (uma classe) para que o aninhamento não aumente a especificidade sem você perceber.',
        ],
      },
      { type: 'heading', text: 'Quanto aninhar' },
      {
        type: 'paragraph',
        text: 'Cada nível de aninhamento sem `&` acrescenta uma parte ao seletor final, com mais especificidade e mais dependência da estrutura do HTML. Uma regra prática útil é limitar o aninhamento a estados (`&:hover`), modificadores (`&.bloco--x`), contextos (`.tema & `) e regras condicionais. Elementos BEM, que já têm uma classe única, não precisam ficar aninhados dentro do bloco para "pertencer" a ele: o nome já faz isso.',
      },
      {
        type: 'example',
        title: 'O que o navegador entende',
        text: 'Cole no laboratório (HTML). O script lê as cores e a borda resultantes das regras aninhadas.',
        sample: html(
          `
          <style>
            .cartao {
              padding: 12px;
              .cartao__titulo { color: rgb(4, 4, 4); }
              .contexto-escuro & { color: rgb(5, 5, 5); }
              p { color: rgb(6, 6, 6); }
              @media (min-width: 1px) { border-top: 3px solid; }
            }
            .lista, #destaque {
              .item { color: rgb(200, 0, 0); }
            }
            .lista .item { color: rgb(0, 0, 200); }
          </style>
          <div class="contexto-escuro">
            <article class="cartao" id="cartao">
              <h3 class="cartao__titulo" id="titulo">Título</h3>
              <p id="texto">Texto</p>
            </article>
          </div>
          <ul class="lista"><li class="item" id="item">Item</li></ul>

          <script>
            const estilo = (id) => getComputedStyle(document.getElementById(id));
            console.log('título:', estilo('titulo').color, '| texto:', estilo('texto').color);
            console.log('cartão em contexto escuro:', estilo('cartao').color, '| borda:', estilo('cartao').borderTopWidth);
            console.log('item (pai com id na lista):', estilo('item').color);
          </script>
          `,
        ),
        explanation: [
          'Título `rgb(4, 4, 4)` e texto `rgb(6, 6, 6)`: as regras aninhadas sem `&` viraram descendentes do cartão.',
          'O cartão fica com `rgb(5, 5, 5)` (`.contexto-escuro .cartao`) e borda de `3px` pela media query aninhada.',
          'O item fica **vermelho**: a regra aninhada vale (1,1,0) por causa do `#destaque` na lista pai, e vence `.lista .item` (0,2,0), mesmo vindo antes.',
        ],
      },
      {
        type: 'comparison',
        title: 'Estilos de um menu com aninhamento',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            #cabecalho {
              nav {
                ul {
                  li {
                    a { color: var(--cor-texto); &:hover { color: var(--cor-acao); } }
                  }
                }
              }
            }
          `,
            ),
            comment:
              'Espelha a árvore do HTML: o seletor final é `#cabecalho nav ul li a:hover`, com especificidade (1,1,4), preso a essa estrutura exata e muito difícil de sobrescrever.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .menu {
              .menu__link {
                color: var(--cor-texto);
                &:hover { color: var(--cor-acao); }
              }
            }
          `,
            ),
            comment:
              'Classes BEM e profundidade pequena. Mas o aninhamento do elemento dentro do bloco gera `.menu .menu__link` (0,2,0) sem necessidade: o nome já indica o pertencimento.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .menu__link {
              color: var(--cor-texto);
              &:hover,
              &[aria-current='page'] { color: var(--cor-acao); }
              @media (min-width: 48rem) { padding-inline: 1rem; }
            }
          `,
            ),
            comment:
              'O aninhamento agrupa só estados, atributos e condições do próprio elemento. A especificidade fica baixa (0,1,0 no estado normal), e o estado da página atual vem do atributo ARIA (aula 2.2).',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Convertendo um arquivo para aninhamento',
        text: 'Faça no laboratório.',
        sample: css(
          `
          .botao { padding: 12px 20px; background: var(--cor-acao); }
          .botao:hover { filter: brightness(1.1); }
          .botao:focus-visible { outline: 3px solid var(--cor-foco); }
          .botao.botao--perigo { background: var(--cor-perigo); }
          .formulario .botao { width: 100%; }
          @media (prefers-reduced-motion: no-preference) {
            .botao { transition: filter 150ms; }
          }
          `,
        ),
        steps: [
          'Reescreva o arquivo com uma única regra `.botao` e regras aninhadas.',
          'Calcule a especificidade de cada seletor resultante e confirme que nenhuma mudou em relação ao original.',
          'Decida se `.formulario .botao` deve ficar aninhada (como `.formulario &`) ou se deveria virar um modificador, e justifique.',
          'Tente escrever `&--perigo` e observe no DevTools que a regra não se aplica.',
        ],
        expected:
          'Uma regra `.botao { ... &:hover {} &:focus-visible {} &.botao--perigo {} .formulario & {} @media (...) { transition: ... } }` com as mesmas especificidades do original: (0,2,0) para os estados e o modificador, (0,2,0) para o contexto. O contexto acopla o botão ao formulário (aula 2.1); um modificador como `botao--largo` seria mais reutilizável. `&--perigo` não gera `.botao--perigo`: no CSS nativo, `&` não concatena texto.',
        hint: 'Para calcular a especificidade de uma regra aninhada, escreva o seletor final por extenso, trocando `&` pelo seletor pai.',
      },
    ],
    mistakes: [
      {
        title: 'Espelhar a árvore do HTML',
        description:
          'Aninhar cada nível do HTML recria seletores longos, acoplados e com especificidade alta. Aninhe estados, modificadores e condições.',
      },
      {
        title: 'Esperar concatenação como no Sass',
        description:
          '`&__titulo` não gera `.cartao__titulo` no CSS nativo. Escreva o nome completo da classe.',
      },
      {
        title: 'Pai com lista de seletores pesados',
        description:
          'Se a regra mãe for `.a, #b`, todas as aninhadas recebem a especificidade do id. Mantenha os pais simples.',
      },
    ],
    reflection: [
      {
        question: 'Por que o aninhamento pode piorar a arquitetura em vez de melhorá-la?',
        answer:
          'Porque cada nível sem `&` acrescenta um seletor descendente. É fácil escrever, dentro de uma regra, uma cópia da estrutura do HTML, recriando o acoplamento e a especificidade alta que BEM e camadas tentam evitar.',
      },
      {
        question: 'O que o aninhamento nativo oferece que justifica usá-lo?',
        answer:
          'Agrupar, em um único bloco, tudo o que diz respeito a um elemento: estados, modificadores, contextos e regras condicionais. Quem procura o comportamento do botão em telas largas ou com movimento reduzido encontra tudo no mesmo lugar.',
      },
    ],
    summary: [
      'O CSS aceita regras aninhadas; `&` representa o seletor da regra mãe.',
      'Sem `&`, a regra aninhada vira descendente; `seletor &` expressa um contexto.',
      '`@media` e `@container` podem ser aninhadas com declarações diretas.',
      'A especificidade segue a lógica de `:is()`; `&` não concatena nomes como no Sass.',
      'Aninhe estados, modificadores, contextos e condições, e não a árvore do HTML.',
    ],
    glossary: [
      {
        term: 'Aninhamento',
        definition: 'Escrita de regras CSS dentro de outras regras.',
      },
      {
        term: 'Seletor de aninhamento (`&`)',
        definition: 'Símbolo que representa o seletor da regra mãe em uma regra aninhada.',
      },
      {
        term: 'Regra condicional aninhada',
        definition: '`@media`, `@container` ou `@supports` dentro de uma regra de estilo.',
      },
    ],
    nextStep:
      'O módulo 5 trata de levar esses recursos para produção: como decidir quando usar um recurso recente, adaptar a interface a cores forçadas, medir o desempenho do CSS e preparar a página para impressão.',
    selfCheck: [
      {
        question: 'O que `.cartao { &:hover {} }` seleciona?',
        answer: '`.cartao:hover`.',
      },
      {
        question: 'O que `.cartao { .tema & {} }` seleciona?',
        answer: '`.tema .cartao`, o cartão dentro de `.tema`.',
      },
      {
        question: 'No CSS nativo, `&__titulo` gera `.cartao__titulo`?',
        answer: 'Não; `&` não concatena texto.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using CSS nesting',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Nesting/Using`,
      },
      {
        title: 'Nesting and specificity',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Nesting/Nesting_and_specificity`,
      },
      {
        title: 'CSS Nesting Module Level 1',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/css-nesting-1/',
      },
      {
        title: '& nesting selector',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Selectors/Nesting_selector`,
      },
    ],
  },
};
