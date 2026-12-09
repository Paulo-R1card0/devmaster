import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Intermediário — Módulo 3: Design responsivo e media queries

export const MODULE_3: CourseLessonContent = {
  'viewport-e-abordagem-mobile-first': {
    introduction: [
      'No CSS Básico (aulas 5.3 e 5.4) você conheceu a meta tag `viewport`, as medidas fluidas e a ideia de mobile-first. Esta aula aprofunda duas coisas que aparecem em todo projeto real: como planejar um componente partindo da tela pequena, e por que `100vh` costuma dar problema no celular.',
    ],
    objectives: [
      'Planejar componentes mobile-first, escrevendo o estilo base para telas estreitas e acrescentando regras para telas largas',
      'Diferenciar as unidades de viewport `vh`, `svh`, `lvh` e `dvh` e escolher a adequada',
      'Explicar por que `100vw` pode causar rolagem horizontal',
      'Avaliar se uma regra deve ficar no estilo base ou em uma media query',
    ],
    priorKnowledge: [
      'Meta tag `viewport`, medidas fluidas e imagens flexíveis (CSS Básico, aula 5.3).',
      'Media queries e mobile-first (CSS Básico, aula 5.4).',
    ],
    body: [
      { type: 'heading', text: 'Planejando de dentro para fora' },
      {
        type: 'list',
        items: [
          '**Comece pelo conteúdo em uma coluna.** O HTML bem estruturado já é um layout de celular: um bloco depois do outro. O estilo base cuida de tipografia, espaçamento e cores.',
          '**Estreite até quebrar.** Aumente a largura aos poucos e observe onde o layout começa a desperdiçar espaço ou a ficar com linhas de texto longas demais. Ali está um ponto de quebra.',
          '**Acrescente, não desfaça.** As media queries com `min-width` apenas adicionam colunas e ajustes. Se você está escrevendo muitas regras para "desfazer" algo, provavelmente começou pelo desktop.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          /* base: uma coluna, para qualquer largura */
          .perfil {
            display: grid;
            gap: 1rem;
            padding: 1rem;
          }
          .perfil__foto {
            width: min(10rem, 50%);
            justify-self: center;
          }

          /* quando há espaço: foto ao lado do texto */
          @media (min-width: 40em) {
            .perfil {
              grid-template-columns: 10rem 1fr;
              align-items: start;
            }
            .perfil__foto { width: 100%; }
          }
        `),
        explanation: [
          'A base funciona em qualquer largura; a media query só acrescenta a segunda coluna.',
          'O ponto de quebra (40em) foi escolhido pelo conteúdo, não por um modelo de celular.',
        ],
      },
      { type: 'heading', text: 'O problema do `100vh` no celular' },
      {
        type: 'paragraph',
        text: 'Nos navegadores de celular, a barra de endereço aparece e some conforme a rolagem. `100vh` corresponde à altura **com a barra recolhida** (a maior possível); com a barra visível, um elemento de `100vh` fica maior que a tela, e o botão no fim dele fica escondido. As unidades novas resolvem isso:',
      },
      {
        type: 'list',
        items: [
          '`svh` (small): altura com as barras visíveis, a menor possível. Seguro para que nada fique escondido.',
          '`lvh` (large): altura com as barras recolhidas, equivalente ao `vh` nos celulares.',
          '`dvh` (dynamic): acompanha a altura atual, mudando enquanto as barras aparecem e somem. Pode fazer o layout "pular" durante a rolagem.',
          'Existem as equivalentes de largura (`svw`, `lvw`, `dvw`) e de mínimo e máximo, mas as de altura são as que mais importam.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          .capa {
            min-height: 100vh;   /* navegadores antigos */
            min-height: 100svh;  /* quem entende svh usa esta linha */
          }
        `),
        explanation: [
          'Declarar a mesma propriedade duas vezes é uma técnica de compatibilidade: o navegador que não entende `svh` descarta a segunda linha e fica com a primeira.',
          'Use `min-height`, e não `height`: com texto ampliado ou tela baixa, o conteúdo precisa poder passar da altura da tela.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: '`100vw` inclui a barra de rolagem',
        text: 'Em computadores com barra de rolagem visível, `100vw` é maior que a área útil da página, e um elemento com `width: 100vw` causa rolagem horizontal. Para ocupar a largura toda, `width: 100%` (ou simplesmente um elemento de bloco) é quase sempre o certo.',
      },
      {
        type: 'comparison',
        title: 'Capa de página inicial com botão de ação',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .capa {
                width: 100vw;
                height: 100vh;
                overflow: hidden;
              }
            `),
            comment:
              '`100vw` causa rolagem horizontal no desktop; `height: 100vh` esconde o botão no celular com a barra visível, e `overflow: hidden` corta o texto ampliado.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .capa {
                min-height: 100vh;
              }
            `),
            comment:
              'Sem largura forçada e sem cortar o conteúdo. No celular, a capa ainda fica um pouco maior que a área visível.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .capa {
                min-height: 100vh;
                min-height: 100svh;
                display: grid;
                align-content: center;
                padding: 2rem 1rem;
              }
            `),
            comment:
              'A capa cabe na tela com as barras visíveis, cresce se o conteúdo precisar e mantém compatibilidade com navegadores antigos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reescrevendo um componente para mobile-first',
        steps: [
          'O exemplo foi escrito partindo do desktop. Conte quantas regras a media query precisa "desfazer".',
          'Reescreva: a base vira o layout de uma coluna, e a media query passa a usar `min-width`.',
          'Troque `height: 100vh` da capa por `min-height` com `svh`.',
          'Compare o número de declarações antes e depois.',
        ],
        sample: html(`
          <section class="capa"><h1>Feira de Ciências 2027</h1><a href="#">Inscreva seu projeto</a></section>
          <div class="destaques"><p>Prêmios</p><p>Mentorias</p><p>Exposição</p></div>
          <style>
            .capa { height: 100vh; display: grid; place-content: center; background: #ecfccb; }
            .destaques { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; padding: 2rem; }
            @media (max-width: 600px) {
              .destaques { grid-template-columns: 1fr; gap: 1rem; padding: 1rem; }
            }
          </style>
        `),
        expected:
          'A versão mobile-first tem a base de uma coluna e uma media query com `min-width` que só acrescenta colunas e espaçamento; a capa usa `min-height: 100svh`.',
        hint: 'Os valores que estavam dentro da media query `max-width` viram a base.',
      },
    ],
    mistakes: [
      {
        title: '`height: 100vh` em seções com conteúdo',
        description:
          'Corta ou esconde conteúdo no celular e com texto ampliado. Use `min-height` e `svh`.',
      },
      {
        title: '`width: 100vw`',
        description: 'Inclui a barra de rolagem e causa rolagem horizontal. Use `100%`.',
      },
      {
        title: 'Escrever o desktop e "consertar" o celular',
        description:
          'Gera media queries cheias de regras que desfazem a base. Comece pela tela estreita.',
      },
    ],
    reflection: [
      {
        question: 'Por que mobile-first costuma produzir menos CSS?',
        answer:
          'Porque o layout de uma coluna é, em grande parte, o comportamento padrão dos blocos. As media queries só acrescentam o que telas largas precisam; partindo do desktop, é preciso desfazer colunas, larguras e posicionamentos.',
      },
      {
        question: 'Quando `dvh` é mais adequado que `svh`?',
        answer:
          'Quando o elemento precisa acompanhar exatamente a área visível, como uma janela de chat em tela cheia, e o reajuste durante a rolagem é aceitável. Para capas e seções, `svh` evita o "pulo".',
      },
    ],
    summary: [
      'Mobile-first: base de uma coluna, media queries com `min-width` que só acrescentam.',
      'Pontos de quebra vêm do conteúdo, não de modelos de aparelhos.',
      '`svh` corresponde à altura com as barras do navegador visíveis; `dvh` acompanha as mudanças.',
      '`100vw` inclui a barra de rolagem; prefira `100%`.',
    ],
    glossary: [
      {
        term: 'Viewport',
        definition: 'Área visível do navegador onde a página é exibida.',
      },
      {
        term: 'Unidades de viewport',
        definition:
          'Unidades proporcionais ao tamanho da viewport, como `vw`, `vh`, `svh` e `dvh`.',
      },
      {
        term: 'Ponto de quebra (breakpoint)',
        definition: 'Largura em que o layout muda por meio de uma media query.',
      },
    ],
    nextStep:
      'Media queries vão além de `min-width`. A próxima aula mostra a sintaxe de intervalo e consultas sobre o tipo de ponteiro e a capacidade de passar o mouse.',
    selfCheck: [
      {
        question:
          'Qual unidade garante que um elemento de altura total não fique escondido atrás da barra do navegador do celular?',
        answer: '`svh`.',
      },
      {
        question: 'Por que declarar `min-height: 100vh` antes de `min-height: 100svh`?',
        answer: 'Para que navegadores que não entendem `svh` fiquem com a primeira declaração.',
      },
      {
        question: 'Em mobile-first, as media queries usam `min-width` ou `max-width`?',
        answer: '`min-width`.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'Viewport concepts',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/CSSOM_view/Viewport_concepts`,
      },
      {
        title: 'The large, small, and dynamic viewport units',
        source: 'web.dev',
        url: 'https://web.dev/blog/viewport-units',
      },
      {
        title: 'Responsive web design',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/CSS_layout/Responsive_Design`,
      },
    ],
  },

  'media-queries-e-pontos-de-quebra': {
    introduction: [
      'Até aqui, suas media queries perguntaram uma coisa só: "a tela tem pelo menos tal largura?". Mas largura não diz tudo. Um tablet grande e um notebook podem ter a mesma largura, e um deles não tem mouse: efeitos que só aparecem ao passar o mouse ficam inacessíveis. Nesta aula você vai escrever consultas mais legíveis, com a sintaxe de intervalo e `em`, e consultas sobre a forma de interação.',
    ],
    objectives: [
      'Escrever media queries com a sintaxe de intervalo (`width >= 40em`)',
      'Explicar por que pontos de quebra em `em` acompanham o zoom e o tamanho de fonte do usuário',
      'Usar as características `hover` e `pointer` para adaptar a interação ao dispositivo',
      'Organizar pontos de quebra em poucas larguras definidas pelo conteúdo',
    ],
    priorKnowledge: [
      'Viewport e mobile-first (aula 3.1).',
      'Sintaxe básica de media queries (CSS Básico, aula 5.4).',
    ],
    body: [
      { type: 'heading', text: 'Sintaxe de intervalo' },
      {
        type: 'code',
        sample: css(`
          /* forma tradicional */
          @media (min-width: 40em) and (max-width: 63.99em) { ... }

          /* sintaxe de intervalo */
          @media (40em <= width < 64em) { ... }
          @media (width >= 64em) { ... }
        `),
        explanation: [
          'A sintaxe de intervalo usa `<`, `<=`, `>` e `>=` e é lida como uma comparação matemática.',
          'Com `<`, não é preciso o truque do `.99` para evitar que duas consultas valham ao mesmo tempo no limite.',
          'É aceita por todos os navegadores atuais desde 2023. Se o projeto precisar atender navegadores mais antigos, use `min-width` e `max-width`.',
        ],
      },
      { type: 'heading', text: 'Por que `em` nos pontos de quebra' },
      {
        type: 'paragraph',
        text: 'Em media queries, `1em` é o tamanho de fonte padrão do navegador (normalmente 16px), não o do elemento. Se a pessoa configura o navegador com fonte padrão de 20px, um ponto de quebra de `40em` passa a valer em 800px: o layout de duas colunas só aparece quando realmente há espaço para o texto maior. Com `640px`, as duas colunas apareceriam espremidas. Por isso, pontos de quebra em `em` respeitam a preferência de quem lê.',
      },
      { type: 'heading', text: 'Consultando a forma de interação' },
      {
        type: 'code',
        sample: css(`
          /* só mostra o efeito de hover onde ele existe de verdade */
          @media (hover: hover) {
            .cartao:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 0.15); }
          }

          /* alvos maiores para quem usa o dedo */
          @media (pointer: coarse) {
            .menu a { padding-block: 0.75rem; }
          }
        `),
        explanation: [
          '`hover: hover` é verdadeiro quando o dispositivo principal consegue passar o ponteiro sobre elementos (mouse, trackpad). Em telas de toque, o "hover" fica preso depois de um toque; esta consulta evita isso.',
          '`pointer: coarse` indica um ponteiro impreciso, como o dedo. `fine` indica mouse ou caneta.',
          '`any-hover` e `any-pointer` consideram qualquer dispositivo conectado, não só o principal.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Nunca esconda informação atrás de hover',
        text: 'A consulta `hover` serve para efeitos extras. Informação ou ação que só aparece com o mouse fica inacessível no celular e para quem usa teclado. Use `:focus-visible` junto com `:hover` e garanta outro caminho para o conteúdo (aula 4.2).',
      },
      { type: 'heading', text: 'Poucos pontos de quebra, bem escolhidos' },
      {
        type: 'paragraph',
        text: 'Projetos costumam funcionar bem com dois ou três pontos de quebra globais, definidos pelo layout da página, e componentes que se adaptam sozinhos com Grid automático e `clamp()` (próxima aula). Um ponto de quebra para cada modelo de celular é uma lista que nunca termina.',
      },
      {
        type: 'comparison',
        title: 'Menu com efeito de destaque',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .menu a:hover { background: #e0f2fe; }
              @media (max-width: 768px) and (min-width: 481px) { .menu { gap: 4px; } }
              @media (max-width: 480px) { .menu { gap: 2px; } }
            `),
            comment:
              'O efeito de hover fica preso após o toque no celular; pontos de quebra em pixels ignoram a fonte configurada, e as duas consultas podem se sobrepor no limite.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .menu { gap: 0.25rem; }
              @media (min-width: 30em) { .menu { gap: 0.5rem; } }
              .menu a:hover,
              .menu a:focus-visible { background: #e0f2fe; }
            `),
            comment:
              'Mobile-first, em `em`, e o destaque também aparece no foco por teclado. O hover ainda pode ficar preso em telas de toque.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .menu { gap: 0.25rem; }
              @media (width >= 30em) { .menu { gap: 0.5rem; } }
              .menu a:focus-visible { background: #e0f2fe; }
              @media (hover: hover) {
                .menu a:hover { background: #e0f2fe; }
              }
              @media (pointer: coarse) {
                .menu a { padding-block: 0.75rem; }
              }
            `),
            comment:
              'Sintaxe de intervalo legível, destaque no foco sempre e no hover só onde ele existe, e alvos de toque maiores para quem usa o dedo.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Testando consultas de interação',
        steps: [
          'Execute o exemplo e passe o mouse pelos cartões.',
          'No DevTools, ative o modo de dispositivo com um celular: o navegador passa a emular toque. Toque em um cartão e veja o efeito preso.',
          'Envolva o `:hover` em `@media (hover: hover)` e repita o teste.',
          'Troque os pontos de quebra para `em` com a sintaxe de intervalo.',
          'Nas configurações do navegador, aumente o tamanho da fonte padrão e observe o ponto de quebra mudar.',
        ],
        sample: html(`
          <div class="cartoes"><a href="#">Agenda</a><a href="#">Notas</a><a href="#">Recados</a></div>
          <style>
            .cartoes { display: grid; gap: 1rem; }
            @media (min-width: 600px) { .cartoes { grid-template-columns: repeat(3, 1fr); } }
            .cartoes a { padding: 1rem; background: #f8fafc; border: 1px solid #cbd5e1; transition: transform 0.2s; }
            .cartoes a:hover { transform: translateY(-4px); }
          </style>
        `),
        expected:
          'Com a consulta `hover`, o cartão não fica levantado após o toque na emulação de celular, e o ponto de quebra em `em` muda de posição quando a fonte padrão é aumentada.',
        hint: 'A fonte padrão fica em Configurações > Aparência > Tamanho da fonte, no Chrome.',
      },
    ],
    mistakes: [
      {
        title: 'Consultas que se sobrepõem no limite',
        description:
          '`max-width: 768px` e `min-width: 768px` valem ao mesmo tempo em 768px. Use a sintaxe de intervalo com `<`.',
      },
      {
        title: 'Informação só no hover',
        description:
          'Fica inacessível em telas de toque e por teclado. Hover é para efeitos complementares.',
      },
      {
        title: 'Pontos de quebra em `px`',
        description: 'Não acompanham a fonte padrão configurada pelo usuário. Use `em`.',
      },
    ],
    reflection: [
      {
        question: 'Por que a largura da tela não basta para decidir se há mouse?',
        answer:
          'Porque tablets grandes têm largura de notebook e notebooks podem ter tela de toque. A forma de interação é outra característica do dispositivo, consultada com `hover` e `pointer`.',
      },
      {
        question: 'Que pessoas se beneficiam de pontos de quebra em `em`?',
        answer:
          'Quem aumenta a fonte padrão do navegador, por baixa visão ou conforto. O layout passa a considerar o tamanho real do texto ao decidir quantas colunas cabem.',
      },
    ],
    summary: [
      'A sintaxe de intervalo (`40em <= width < 64em`) é mais legível e evita sobreposição.',
      'Pontos de quebra em `em` acompanham a fonte padrão do usuário.',
      '`hover: hover` e `pointer: coarse` adaptam a interação ao dispositivo.',
      'Poucos pontos de quebra globais; componentes que se adaptam sozinhos.',
    ],
    glossary: [
      {
        term: 'Característica de mídia (media feature)',
        definition:
          'Propriedade do dispositivo consultada por uma media query, como `width`, `hover` ou `prefers-color-scheme`.',
      },
      {
        term: 'Ponteiro grosso (coarse)',
        definition:
          'Dispositivo de apontamento de pouca precisão, como o dedo em uma tela de toque.',
      },
      {
        term: 'Sintaxe de intervalo',
        definition: 'Forma de escrever media queries com operadores de comparação.',
      },
    ],
    nextStep:
      'Para reduzir ainda mais os pontos de quebra, a próxima aula mostra medidas que mudam continuamente com a largura: `clamp()`, `min()` e `max()`.',
    selfCheck: [
      {
        question: 'Reescreva `(min-width: 30em) and (max-width: 50em)` com a sintaxe de intervalo.',
        answer: '`(30em <= width <= 50em)`.',
      },
      {
        question: 'Em media queries, a que corresponde `1em`?',
        answer: 'Ao tamanho de fonte padrão do navegador, normalmente 16px.',
      },
      {
        question: 'Qual consulta detecta uma tela de toque como dispositivo principal?',
        answer: '`(pointer: coarse)`, geralmente acompanhada de `(hover: none)`.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'Using media queries',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Media_queries/Using`,
      },
      {
        title: '@media hover',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/hover`,
      },
      {
        title: '@media pointer',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/pointer`,
      },
    ],
  },

  'medidas-fluidas-com-clamp-min-e-max': {
    introduction: [
      'Media queries mudam o layout em degraus: abaixo de 40em, um tamanho; acima, outro. Muitas medidas não precisam de degraus. O título pode crescer aos poucos, junto com a tela, e o espaçamento entre seções também. As funções `min()`, `max()` e `clamp()` permitem escrever medidas que variam continuamente, com limites, sem nenhuma media query.',
    ],
    objectives: [
      'Calcular o resultado de `min()`, `max()` e `clamp()` para uma largura de tela',
      'Construir tipografia fluida com `clamp()` que respeita o zoom do usuário',
      'Aplicar `clamp()` em espaçamentos e larguras de conteúdo',
      'Verificar se uma medida fluida mantém o texto ampliável a 200%',
    ],
    priorKnowledge: [
      'Unidades `rem`, `%` e `vw` (CSS Básico, módulo 3).',
      'Media queries (aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'As três funções' },
      {
        type: 'list',
        items: [
          '`min(a, b)`: o **menor** dos valores. `width: min(40rem, 100%)` ocupa a largura toda até 40rem e para aí. Funciona como um **máximo**.',
          '`max(a, b)`: o **maior** dos valores. `padding: max(1rem, 3vw)` nunca fica abaixo de 1rem. Funciona como um **mínimo**.',
          '`clamp(mínimo, ideal, máximo)`: usa o valor ideal, mas nunca abaixo do mínimo nem acima do máximo.',
          'Os valores podem misturar unidades: o navegador converte tudo no momento de calcular.',
        ],
      },
      { type: 'heading', text: 'Tipografia fluida' },
      {
        type: 'code',
        sample: css(`
          h1 {
            font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
          }
        `),
        explanation: [
          'Em uma tela de 360px, `2.5vw` são 9px: 19,2 + 9 = 28,2px, perto do mínimo de 28px.',
          'Em 1280px, `2.5vw` são 32px: 19,2 + 32 = 51,2px, acima do máximo; o título fica em 48px (3rem).',
          'Entre esses pontos, o tamanho cresce de forma contínua.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Nunca use só `vw` no tamanho da fonte',
        text: '`font-size: 4vw` não muda com o zoom do navegador: a largura da tela não muda quando a pessoa amplia a página, então o texto também não. Isso fere o critério 1.4.4 das WCAG (redimensionar o texto até 200%). Somar um valor em `rem` (`1.2rem + 2.5vw`) mantém uma parte que cresce com o zoom e com a fonte padrão.',
      },
      { type: 'heading', text: 'Espaçamentos e larguras' },
      {
        type: 'code',
        sample: css(`
          .conteudo {
            width: min(65ch, 100% - 2rem);
            margin-inline: auto;
          }
          .secao {
            padding-block: clamp(2rem, 5vw, 5rem);
          }
        `),
        explanation: [
          '`65ch` limita a linha a cerca de 65 caracteres, uma largura confortável para leitura. `100% - 2rem` deixa uma margem de 1rem de cada lado em telas estreitas. Dentro de `min()`, operações matemáticas não precisam de `calc()`.',
          'O espaçamento entre seções cresce com a tela, de 2rem a 5rem.',
        ],
      },
      {
        type: 'comparison',
        title: 'Título de uma página de campanha',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              h1 { font-size: 6vw; }
            `),
            comment:
              'Minúsculo no celular (cerca de 22px em 360px), enorme em monitores grandes (115px em 1920px) e imune ao zoom do navegador.',
          },
          {
            verdict: 'correta',
            sample: css(`
              h1 { font-size: 1.75rem; }
              @media (width >= 40em) { h1 { font-size: 2.25rem; } }
              @media (width >= 64em) { h1 { font-size: 3rem; } }
            `),
            comment: 'Respeita o zoom e tem limites, mas muda em saltos e exige três regras.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              h1 {
                font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
                line-height: 1.15;
              }
            `),
            comment:
              'Uma linha, crescimento contínuo entre limites claros, e a parte em `rem` mantém o texto ampliável.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma página de artigo fluida',
        steps: [
          'Execute o exemplo e redimensione o painel de visualização.',
          'Troque o `font-size` do título por um `clamp()` com mínimo de 1.75rem e máximo de 3rem.',
          'Limite a largura do texto a `65ch` com `min()`, mantendo margens laterais em telas estreitas.',
          'Use `clamp()` no `padding` do artigo.',
          'Amplie a página para 200% com Ctrl e + e confirme que o título também cresce.',
        ],
        sample: html(`
          <article class="artigo">
            <h1>Como plantar uma horta em apartamento</h1>
            <p>Com vasos, luz indireta e rega regular, é possível cultivar temperos e verduras mesmo em espaços pequenos. Comece por cebolinha, salsinha e manjericão, que se adaptam bem e crescem rápido.</p>
          </article>
          <style>
            .artigo { padding: 16px; }
            .artigo h1 { font-size: 5vw; }
          </style>
        `),
        expected:
          'O título varia entre 1.75rem e 3rem conforme a largura, as linhas de texto não passam de cerca de 65 caracteres e, com zoom de 200%, o título cresce.',
        hint: '`width: min(65ch, 100% - 2rem); margin-inline: auto;` no artigo.',
      },
    ],
    mistakes: [
      {
        title: 'Fonte só em `vw`',
        description:
          'Não responde ao zoom, o que fere o critério 1.4.4 das WCAG. Some um valor em `rem`.',
      },
      {
        title: 'Inverter `min()` e `max()`',
        description:
          '`min()` define um teto e `max()` define um piso. Leia "o menor entre" e "o maior entre" antes de escolher.',
      },
      {
        title: 'Mínimo maior que o máximo em `clamp()`',
        description:
          'O mínimo prevalece, e a medida fica fixa. Confira a ordem: mínimo, ideal, máximo.',
      },
    ],
    reflection: [
      {
        question: 'Por que `width: min(40rem, 100%)` substitui uma media query?',
        answer:
          'Porque ele expressa a regra completa em uma linha: em telas menores que 40rem, ocupa 100%; nas maiores, para em 40rem. A media query faria o mesmo com duas regras e um ponto de quebra arbitrário.',
      },
      {
        question: 'Tipografia fluida pode prejudicar alguém?',
        answer:
          'Sim, se for feita só com `vw`, porque o texto deixa de responder ao zoom. Com uma parte em `rem` e limites razoáveis, ela beneficia todos.',
      },
    ],
    summary: [
      '`min()` funciona como teto, `max()` como piso e `clamp()` combina os dois com um valor ideal.',
      'Tipografia fluida: `clamp(mín, Xrem + Yvw, máx)`, nunca só `vw`.',
      '`min(65ch, 100% - 2rem)` limita a largura de leitura e mantém margens.',
      'Medidas fluidas reduzem a quantidade de media queries.',
    ],
    glossary: [
      {
        term: '`clamp()`',
        definition: 'Função que limita um valor ideal entre um mínimo e um máximo.',
      },
      {
        term: 'Tipografia fluida',
        definition: 'Tamanho de fonte que varia continuamente com a largura da viewport.',
      },
      {
        term: '`ch`',
        definition:
          'Unidade igual à largura do caractere "0" na fonte atual, usada para medir linhas de texto.',
      },
    ],
    nextStep:
      'Medidas fluidas cuidam de textos e espaços. Imagens e vídeos precisam de cuidados próprios: proporção e recorte. A próxima aula trata das mídias flexíveis.',
    selfCheck: [
      {
        question: 'Quanto vale `min(30rem, 100%)` em um contêiner de 300px (com 1rem = 16px)?',
        answer: '300px, porque é menor que 480px.',
      },
      {
        question: 'Por que `font-size: 5vw` é um problema de acessibilidade?',
        answer: 'Porque o texto não cresce com o zoom do navegador.',
      },
      {
        question: 'Qual a ordem dos argumentos de `clamp()`?',
        answer: 'Mínimo, valor ideal e máximo.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'clamp()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/clamp`,
      },
      {
        title: 'Understanding Success Criterion 1.4.4: Resize Text',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html',
      },
      {
        title: 'Learn CSS: Functions',
        source: 'web.dev',
        url: 'https://web.dev/learn/css/functions',
      },
    ],
  },

  'imagens-e-midias-flexiveis': {
    introduction: [
      'No CSS Básico você aprendeu que `max-width: 100%` impede imagens de transbordar. Em uma página real, aparecem outros problemas: fotos de proporções diferentes em uma grade de cartões, um vídeo incorporado que não mantém a proporção, uma capa que precisa cobrir a área sem distorcer o rosto da pessoa fotografada. Esta aula trata de proporção e recorte.',
    ],
    objectives: [
      'Controlar a proporção de imagens, vídeos e `iframe`s com `aspect-ratio`',
      'Ajustar imagens sem distorção com `object-fit` e posicionar o recorte com `object-position`',
      'Garantir espaço reservado para as imagens, sem deslocamentos de layout, com `width` e `height` no HTML',
      'Escolher entre `cover` e `contain` conforme o tipo de imagem',
    ],
    priorKnowledge: [
      'Imagens flexíveis (CSS Básico, aula 5.3).',
      'Vídeo e `iframe` (HTML Intermediário, módulo 3).',
    ],
    body: [
      { type: 'heading', text: 'Proporção com `aspect-ratio`' },
      {
        type: 'code',
        sample: css(`
          .video-incorporado {
            width: 100%;
            aspect-ratio: 16 / 9;
            border: 0;
          }
          .cartao__foto {
            width: 100%;
            aspect-ratio: 4 / 3;
          }
        `),
        explanation: [
          'Com a largura definida, a altura é calculada pela proporção. O `iframe` de um vídeo passa a se ajustar à largura sem faixas pretas nem distorção.',
          'Antes de `aspect-ratio`, isso exigia o truque do `padding-top: 56.25%` com um elemento posicionado. Hoje, uma propriedade resolve.',
        ],
      },
      { type: 'heading', text: 'Recorte com `object-fit`' },
      {
        type: 'paragraph',
        text: 'Quando a caixa da imagem tem uma proporção diferente da foto, o navegador estica a imagem para preencher. `object-fit` muda isso: `cover` preenche a caixa e recorta o que sobra; `contain` mostra a imagem inteira, deixando faixas vazias; `fill` (o padrão) distorce.',
      },
      {
        type: 'code',
        sample: css(`
          .cartao__foto {
            width: 100%;
            aspect-ratio: 4 / 3;
            object-fit: cover;
            object-position: 50% 25%;  /* mantém a parte de cima, onde costumam estar os rostos */
          }
          .logo-parceiro {
            width: 100%;
            aspect-ratio: 3 / 2;
            object-fit: contain;      /* logotipos nunca devem ser cortados */
          }
        `),
        explanation: [
          '`cover` serve para fotos em que perder as bordas não prejudica o sentido.',
          '`contain` serve para logotipos, gráficos e produtos que precisam aparecer inteiros.',
          '`object-position` escolhe qual parte fica visível no recorte; o padrão é o centro.',
        ],
      },
      { type: 'heading', text: '`width` e `height` no HTML' },
      {
        type: 'code',
        sample: html(`
          <img src="praia.jpg" alt="Praia de areia branca com coqueiros" width="1200" height="800">
        `),
        explanation: [
          'Os atributos informam a proporção da imagem antes de ela ser baixada. O navegador reserva o espaço certo, e o texto abaixo não "pula" quando a imagem chega.',
          'Com `max-width: 100%` e `height: auto` no CSS, a imagem continua flexível: os atributos servem de proporção, não de tamanho fixo.',
          'Esse "pulo" é medido como Cumulative Layout Shift (CLS), uma das métricas de experiência dos buscadores.',
        ],
      },
      {
        type: 'comparison',
        title: 'Grade de cartões com fotos de tamanhos variados',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .cartao img {
                width: 100%;
                height: 200px;
              }
            `),
            comment:
              'Altura fixa com largura variável: as fotos ficam esticadas ou achatadas, e a altura não acompanha a largura do cartão.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .cartao img {
                width: 100%;
                height: auto;
              }
            `),
            comment:
              'Sem distorção, mas fotos de proporções diferentes deixam os cartões com alturas desiguais.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .cartao img {
                width: 100%;
                height: auto;
                aspect-ratio: 4 / 3;
                object-fit: cover;
              }
            `),
            comment:
              'Todas as fotos com a mesma proporção, sem distorção, e a altura acompanha a largura do cartão.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Galeria com proporções diferentes',
        steps: [
          'Execute o exemplo: as três imagens têm proporções diferentes e os cartões ficam desiguais.',
          'Aplique `aspect-ratio: 1` e observe a distorção.',
          'Acrescente `object-fit: cover` e compare.',
          'Na terceira imagem (um logotipo), use `contain` com uma classe própria.',
          'Torne o vídeo incorporado responsivo com `aspect-ratio: 16 / 9`.',
        ],
        sample: html(`
          <div class="galeria">
            <img src="https://picsum.photos/id/1015/600/300" alt="Rio entre montanhas">
            <img src="https://picsum.photos/id/1025/300/450" alt="Cachorro enrolado em um cobertor">
            <img class="logo" src="https://picsum.photos/id/1060/400/400" alt="Logotipo do parceiro">
          </div>
          <iframe class="video" title="Vídeo de apresentação"></iframe>
          <style>
            .galeria { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.5rem; }
            .galeria img { width: 100%; }
            .video { width: 100%; border: 1px solid #94a3b8; }
          </style>
        `),
        expected:
          'As fotos ficam quadradas e recortadas sem distorção, o logotipo aparece inteiro e o `iframe` mantém a proporção 16:9 em qualquer largura.',
        hint: 'As imagens vêm do serviço de imagens de exemplo Lorem Picsum; o laboratório permite carregar imagens por `https`.',
      },
    ],
    mistakes: [
      {
        title: 'Largura e altura fixas sem `object-fit`',
        description:
          'A imagem é distorcida para caber na caixa. Use `object-fit: cover` ou `contain`.',
      },
      {
        title: 'Recortar logotipos e gráficos',
        description:
          '`cover` pode cortar partes essenciais. Para imagens que precisam aparecer inteiras, use `contain`.',
      },
      {
        title: 'Imagens sem `width` e `height` no HTML',
        description:
          'O conteúdo abaixo se desloca quando a imagem carrega. Informe as dimensões originais.',
      },
    ],
    reflection: [
      {
        question: 'Como decidir entre `cover` e `contain`?',
        answer:
          'Perguntando se a imagem perde sentido quando cortada. Fotos de paisagens e ambientes toleram recorte; logotipos, gráficos, produtos e capturas de tela não.',
      },
      {
        question: 'Por que as dimensões no HTML não tornam a imagem rígida?',
        answer:
          'Porque o CSS (`max-width: 100%; height: auto`) define o tamanho exibido. Os atributos só fornecem a proporção, para que o navegador reserve o espaço antes de baixar a imagem.',
      },
    ],
    summary: [
      '`aspect-ratio` define a proporção da caixa; a altura acompanha a largura.',
      '`object-fit: cover` recorta, `contain` mostra inteira, `fill` distorce.',
      '`object-position` escolhe a parte visível no recorte.',
      '`width` e `height` no HTML evitam deslocamentos durante o carregamento.',
    ],
    glossary: [
      {
        term: 'Proporção (aspect ratio)',
        definition: 'Relação entre largura e altura, como 16:9 ou 4:3.',
      },
      {
        term: '`object-fit`',
        definition:
          'Propriedade que define como o conteúdo de uma imagem ou vídeo se ajusta à sua caixa.',
      },
      {
        term: 'Deslocamento de layout (CLS)',
        definition: 'Movimento inesperado do conteúdo durante o carregamento da página.',
      },
    ],
    nextStep:
      'Com layout, medidas e mídias responsivos, falta conferir o resultado. A próxima aula mostra como testar em diferentes dispositivos e encontrar os problemas mais comuns.',
    selfCheck: [
      {
        question: 'Como fazer um `iframe` de vídeo manter a proporção 16:9?',
        answer: '`width: 100%; aspect-ratio: 16 / 9;`.',
      },
      {
        question: 'Qual valor de `object-fit` mostra a imagem inteira, sem cortes?',
        answer: '`contain`.',
      },
      {
        question: 'Para que servem `width` e `height` no `img` se o CSS define o tamanho?',
        answer: 'Para informar a proporção e reservar o espaço antes do carregamento.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'aspect-ratio',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/aspect-ratio`,
      },
      {
        title: 'object-fit',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/object-fit`,
      },
      {
        title: 'Cumulative Layout Shift (CLS)',
        source: 'web.dev',
        url: 'https://web.dev/articles/cls',
      },
    ],
  },

  'testando-em-diferentes-dispositivos': {
    introduction: [
      'Um layout responsivo só está pronto quando foi testado. O modo de dispositivo do DevTools ajuda muito, mas não vê tudo: não tem a barra de endereço que some, não tem o dedo que erra o alvo, não tem a pessoa que aumentou a fonte do sistema. Nesta aula você vai montar uma rotina de testes e aprender a encontrar o problema responsivo mais comum: a rolagem horizontal.',
    ],
    objectives: [
      'Verificar layouts no modo de dispositivo do DevTools em várias larguras, inclusive 320px',
      'Diagnosticar a causa de rolagem horizontal com o DevTools',
      'Verificar o reflow a 400% de zoom e o tamanho dos alvos de toque',
      'Planejar uma rotina de testes que combina emulação e dispositivos reais',
    ],
    priorKnowledge: ['Aulas 3.1 a 3.4.', 'Uso básico do DevTools (CSS Básico, aula 1.5).'],
    body: [
      { type: 'heading', text: 'O modo de dispositivo' },
      {
        type: 'list',
        items: [
          'Ative com Ctrl+Shift+M (Cmd+Shift+M no macOS) com o DevTools aberto.',
          'No modo "Responsivo", arraste a borda para passar por **todas** as larguras, não só pelos modelos da lista. Os problemas costumam aparecer entre os pontos de quebra.',
          'Teste em **320px**: é a largura de referência do critério 1.4.10 das WCAG (reflow) e equivale a uma tela de 1280px com zoom de 400%.',
          'A emulação muda a largura, a densidade de pixels, o agente de usuário e simula toque, mas não reproduz desempenho real, teclados virtuais nem barras do navegador.',
        ],
      },
      { type: 'heading', text: 'Caçando a rolagem horizontal' },
      {
        type: 'code',
        sample: css(`
          /* diagnóstico temporário: contorna todos os elementos */
          * {
            outline: 1px solid rgb(255 0 0 / 0.5);
          }
        `),
        explanation: [
          'Com os contornos, o elemento que passa da borda direita fica visível. `outline` não ocupa espaço e não altera o layout, ao contrário de `border`.',
          'No Firefox, o painel Elementos mostra o selo `overflow` ao lado dos elementos que transbordam.',
          'Causas frequentes: larguras fixas (`width: 500px`), `100vw`, `minmax()` sem `min()`, palavras ou URLs longas, imagens sem `max-width`, margens negativas e elementos posicionados fora da tela.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: '`overflow-x: hidden` no `body` não é correção',
        text: 'Esconder a rolagem no `body` corta o conteúdo que transborda, que deixa de ser alcançável, e pode quebrar `position: sticky`. Encontre o elemento responsável e corrija a medida dele.',
      },
      { type: 'heading', text: 'Além da largura' },
      {
        type: 'list',
        items: [
          '**Zoom de 200% e 400%** (Ctrl e +): o texto cresce, nada é cortado e, a 400%, a página não exige rolagem horizontal para ler o texto.',
          '**Alvos de toque**: botões e links devem ter pelo menos 24 × 24 pixels CSS (critério 2.5.8 das WCAG 2.2); 44 × 44 é o tamanho recomendado nas diretrizes do iOS e confortável para a maioria.',
          '**Orientação**: gire o aparelho emulado; o layout não deve exigir uma orientação específica.',
          '**Dispositivo real**: pelo menos um celular de verdade, de preferência um modelo simples. Na mesma rede, abra o endereço do servidor local pelo IP do computador.',
        ],
      },
      {
        type: 'comparison',
        title: 'Corrigindo uma tabela que causa rolagem horizontal',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              body { overflow-x: hidden; }
            `),
            comment:
              'Esconde a rolagem, e as colunas da direita da tabela ficam inacessíveis no celular.',
          },
          {
            verdict: 'correta',
            sample: css(`
              table { width: 100%; table-layout: fixed; }
            `),
            comment:
              'A tabela cabe na tela, mas as colunas ficam estreitas demais e o texto se quebra letra por letra.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .tabela-rolavel {
                overflow-x: auto;
              }
              .tabela-rolavel:focus-visible {
                outline: 2px solid #2563eb;
              }
            `),
            comment:
              'A rolagem fica restrita à tabela, dentro de um contêiner que, com `tabindex="0"`, `role="region"` e um nome no HTML, pode ser rolado pelo teclado e é anunciado pelo leitor de tela. O restante da página continua sem rolagem horizontal.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Encontre os três culpados',
        steps: [
          'Execute o exemplo e estreite o painel de visualização para cerca de 320px: aparece rolagem horizontal.',
          'Aplique o contorno de diagnóstico e encontre os elementos que passam da borda.',
          'Corrija cada um com a técnica adequada (sem `overflow-x: hidden` no `body`).',
          'Amplie para 200% e confira se nada foi cortado.',
        ],
        sample: html(`
          <header class="topo"><strong>Clínica Vida</strong></header>
          <p>Agende pelo site: https://agendamento.clinicavida.exemplo.com.br/consultas/primeira-vez</p>
          <div class="banner">Vacinação contra a gripe aberta para todas as idades</div>
          <img src="https://picsum.photos/id/1040/900/300" alt="Fachada da clínica">
          <style>
            body { margin: 0; padding: 1rem; font-family: sans-serif; }
            .topo { width: 100vw; background: #ccfbf1; padding: 1rem; }
            .banner { width: 480px; background: #fef9c3; padding: 1rem; }
          </style>
        `),
        expected:
          'Os culpados são o `100vw` do cabeçalho, a largura fixa do banner e a imagem sem `max-width` (e a URL longa, conforme a largura). Corrigidos com `100%`/remoção da largura, `max-width: 100%` e `overflow-wrap: anywhere`, a página fica sem rolagem horizontal em 320px.',
        hint: 'Comece pelo elemento mais largo: o contorno vermelho que passa mais da borda.',
      },
    ],
    mistakes: [
      {
        title: 'Testar só nos modelos da lista',
        description:
          'Os problemas aparecem nas larguras intermediárias. Arraste a borda e passe por todas.',
      },
      {
        title: 'Esconder a rolagem com `overflow-x: hidden`',
        description: 'O conteúdo cortado fica inalcançável. Corrija o elemento que transborda.',
      },
      {
        title: 'Confiar só na emulação',
        description:
          'Desempenho, teclado virtual e barras do navegador só aparecem em aparelhos reais.',
      },
    ],
    reflection: [
      {
        question: 'Por que testar em 320px se poucos celulares têm essa largura?',
        answer:
          'Porque 320px também representa uma tela de 1280px com zoom de 400%, usado por pessoas com baixa visão. O critério de reflow das WCAG usa essa largura como referência.',
      },
      {
        question: 'Que problemas um celular simples revela que o DevTools não mostra?',
        answer:
          'Lentidão de carregamento e de animações, o teclado virtual cobrindo campos, a barra de endereço mudando a altura da tela e a dificuldade real de tocar alvos pequenos.',
      },
    ],
    summary: [
      'Teste em todas as larguras, arrastando a borda, e inclua 320px.',
      'Contorne os elementos com `outline` para achar a causa da rolagem horizontal.',
      'Confira zoom de 200% e 400%, alvos de toque e orientação.',
      'Combine emulação com pelo menos um dispositivo real.',
    ],
    glossary: [
      {
        term: 'Reflow',
        definition:
          'Capacidade do conteúdo de se reorganizar em uma coluna sem exigir rolagem em duas direções.',
      },
      {
        term: 'Alvo de toque',
        definition: 'Área que responde ao toque, como um botão ou link.',
      },
      {
        term: 'Modo de dispositivo',
        definition: 'Recurso do DevTools que emula larguras, densidade de tela e toque.',
      },
    ],
    nextStep:
      'Com o módulo concluído, você já pode começar o projeto "Layout responsivo", que será completado com o módulo 4, sobre transições, estados interativos e movimento acessível.',
    selfCheck: [
      {
        question: 'Por que usar `outline` e não `border` no diagnóstico?',
        answer: 'Porque `outline` não ocupa espaço e não altera o layout.',
      },
      {
        question: 'Qual o tamanho mínimo de alvo de toque das WCAG 2.2 (critério 2.5.8)?',
        answer: '24 × 24 pixels CSS.',
      },
      {
        question: 'A que zoom em uma tela de 1280px equivale a largura de 320px?',
        answer: '400%.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Simulate mobile devices with device mode',
        source: 'Chrome for Developers',
        url: 'https://developer.chrome.com/docs/devtools/device-mode',
      },
      {
        title: 'Understanding Success Criterion 1.4.10: Reflow',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
      },
      {
        title: 'Understanding Success Criterion 2.5.8: Target Size (Minimum)',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
      },
    ],
  },
};
