import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// CSS Intermediário: exercícios dos módulos 1 a 3 produzidos na Etapa 10.

const course = 'css-intermediario';

/** Regras de folhas de estilo, inclusive dentro de @media (usado nos testes). */
const RULES = c(`
  const regras = [];
  const percorrer = (lista, media) => {
    for (const r of lista) {
      if (r.media) percorrer(r.cssRules, r.conditionText || r.media.mediaText);
      else if (r.selectorText) regras.push({ seletor: r.selectorText, estilo: r.style, media });
    }
  };
  for (const folha of document.styleSheets) percorrer(folha.cssRules, null);
`);

export const EXERCISES_M1_M3: readonly Exercise[] = [
  {
    id: 'css-intermediario-flex-basis',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'crescimento-e-encolhimento-flex-grow-flex-shrink-e-flex-basis',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Quanto espaço cada item recebe?',
    description:
      'O espaço livre de um contêiner flexível é distribuído na proporção do `flex-grow`, depois de reservada a base de cada item.',
    instructions: ['Calcule a largura final de cada item e escolha a resposta certa.'],
    question:
      'O contêiner tem 600px de largura, sem `gap`, `padding` ou bordas nos itens. Qual é a largura final de A, B e C?',
    code: {
      language: 'css',
      code: c(`
        .barra { display: flex; width: 600px; }
        .a { flex: 0 0 200px; }
        .b { flex: 1; }   /* 1 1 0% */
        .c { flex: 3; }   /* 3 1 0% */
      `),
    },
    options: [
      {
        id: 'a',
        text: 'A = 200px, B = 100px, C = 300px',
        feedback:
          'Correto. A reserva 200px e não cresce. Sobram 400px, divididos na proporção 1 : 3 entre B e C, cuja base é 0.',
      },
      {
        id: 'b',
        text: 'A = 200px, B = 200px, C = 200px',
        feedback:
          'Isso aconteceria se B e C tivessem o mesmo `flex-grow`. Com 1 e 3, C recebe três partes do espaço livre para cada parte de B.',
      },
      {
        id: 'c',
        text: 'A = 150px, B = 112,5px, C = 337,5px',
        feedback:
          'A tem `flex-grow: 0`, ou seja, não participa da distribuição: fica com a base de 200px.',
      },
      {
        id: 'd',
        text: 'A = 200px, B = 133px, C = 267px',
        feedback:
          'A proporção é 1 : 3, não 1 : 2. Some os fatores (1 + 3 = 4) e divida os 400px livres em quatro partes.',
      },
    ],
    correctOptionId: 'a',
    hints: [
      'Primeiro reserve a base de cada item: 200px para A e 0 para B e C.',
      'O espaço livre (600 − 200 = 400px) é dividido pela soma dos `flex-grow` de quem cresce.',
    ],
    solution: {
      explanation: [
        '`flex: 1` equivale a `flex: 1 1 0%`: a base é zero, e todo o tamanho vem do espaço livre.',
        'Espaço livre = 600 − 200 = 400px. B recebe 1/4 (100px), C recebe 3/4 (300px).',
      ],
    },
  },
  {
    id: 'css-intermediario-linhas-da-grade',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'posicionando-itens-nas-linhas-da-grade',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Da segunda coluna até o fim',
    description:
      'Os itens da grade se posicionam pelas linhas, não pelas colunas. Uma grade de 4 colunas tem 5 linhas verticais.',
    instructions: ['Escolha a declaração que produz o resultado pedido.'],
    question:
      'Em `.grade { display: grid; grid-template-columns: repeat(4, 1fr); }`, qual declaração faz o destaque ocupar da segunda até a última coluna, e continua correta se a grade passar a ter 6 colunas?',
    options: [
      {
        id: 'a',
        text: '`.destaque { grid-column: 2 / 4; }`',
        feedback:
          'A linha 4 fica antes da última coluna: o item ocupa só as colunas 2 e 3. Em uma grade de 4 colunas, a última linha é a 5.',
      },
      {
        id: 'b',
        text: '`.destaque { grid-column: 2 / -1; }`',
        feedback:
          'Correto. `-1` é sempre a última linha da grade explícita, qualquer que seja o número de colunas.',
      },
      {
        id: 'c',
        text: '`.destaque { grid-column: 2 / 5; }`',
        feedback:
          'Funciona com 4 colunas, mas não acompanha a mudança: com 6 colunas, o item pararia na coluna 4.',
      },
      {
        id: 'd',
        text: '`.destaque { grid-column: 2 / span 4; }`',
        feedback:
          'Ocupar 4 colunas a partir da segunda ultrapassa a grade: o navegador cria colunas implícitas.',
      },
    ],
    correctOptionId: 'b',
    hints: [
      'Conte as linhas: com 4 colunas, há linhas de 1 a 5.',
      'Números negativos contam as linhas a partir do fim da grade.',
    ],
    solution: {
      explanation: [
        '`grid-column: início / fim` usa números de linha; `-1` é a última linha explícita.',
        '`span n` conta colunas a partir do início e pode criar colunas implícitas se passar do fim.',
      ],
    },
  },
  {
    id: 'css-intermediario-layout-com-areas',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'areas-nomeadas-com-grid-template-areas',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'O layout desenhado no CSS',
    description:
      'Monte o layout clássico de cabeçalho, menu lateral, conteúdo e rodapé com áreas nomeadas.',
    instructions: [
      'Transforme `.pagina` em uma grade com `grid-template-areas`.',
      'O cabeçalho e o rodapé ocupam toda a largura.',
      'O menu fica à esquerda do conteúdo, com 200px de largura; o conteúdo ocupa o restante.',
      'Associe cada elemento à sua área com `grid-area`. Não mude o HTML.',
    ],
    hints: [
      'Escreva uma string por linha da grade: `"cabecalho cabecalho"`, `"menu conteudo"`, `"rodape rodape"`.',
      'As colunas são definidas à parte: `grid-template-columns: 200px 1fr;`.',
      'Cada filho recebe o nome da área: `header { grid-area: cabecalho; }`.',
    ],
    starter: {
      html: c(`
        <div class="pagina">
          <header>Cabeçalho</header>
          <nav>Menu</nav>
          <main>Conteúdo</main>
          <footer>Rodapé</footer>
        </div>
      `),
      css: c(`
        .pagina {
          min-height: 300px;
          gap: 8px;
        }
        .pagina > * { padding: 12px; background: #1e293b; color: #f8fafc; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'areas',
        kind: 'style',
        selector: '.pagina',
        property: 'grid-template-areas',
        pattern: '^"',
        description: 'A grade usa grid-template-areas',
        hint: 'Declare `display: grid` e `grid-template-areas` em `.pagina`.',
      },
      {
        id: 'largura-total',
        kind: 'test',
        code: c(`
          const pagina = document.querySelector('.pagina').getBoundingClientRect();
          for (const sel of ['header', 'footer']) {
            const r = document.querySelector(sel).getBoundingClientRect();
            assert(Math.abs(r.width - pagina.width) < 2, 'O ' + sel + ' não ocupa toda a largura.');
          }
        `),
        description: 'Cabeçalho e rodapé ocupam toda a largura',
        hint: 'Repita o nome da área nas duas colunas: `"cabecalho cabecalho"`.',
      },
      {
        id: 'menu-ao-lado',
        kind: 'test',
        code: c(`
          const nav = document.querySelector('nav').getBoundingClientRect();
          const main = document.querySelector('main').getBoundingClientRect();
          const header = document.querySelector('header').getBoundingClientRect();
          const footer = document.querySelector('footer').getBoundingClientRect();
          assert(nav.right <= main.left + 1 && Math.abs(nav.top - main.top) < 2, 'O menu deve ficar à esquerda do conteúdo, na mesma linha.');
          assert(Math.abs(nav.width - 200) < 2, 'O menu deve ter 200px de largura (tem ' + Math.round(nav.width) + 'px).');
          assert(header.bottom <= nav.top && nav.bottom <= footer.top, 'A ordem vertical deve ser cabeçalho, menu e conteúdo, rodapé.');
        `),
        description: 'O menu de 200px fica à esquerda do conteúdo, entre o cabeçalho e o rodapé',
        hint: 'Use `grid-template-columns: 200px 1fr` e a linha `"menu conteudo"`.',
      },
      {
        id: 'grid-area',
        kind: 'css-rule',
        selectorPattern: '\\b(nav|main)\\b',
        property: 'grid-area',
        description: 'Os elementos são associados às áreas com grid-area',
        hint: 'Exemplo: `nav { grid-area: menu; }`.',
      },
    ],
    solution: {
      explanation: [
        '`grid-template-areas` desenha o layout no próprio CSS: cada string é uma linha e cada nome, uma célula.',
        'Para reorganizar o layout em outra largura, basta trocar as strings em uma media query.',
      ],
      code: {
        css: c(`
          .pagina {
            min-height: 300px;
            gap: 8px;
            display: grid;
            grid-template-columns: 200px 1fr;
            grid-template-areas:
              "cabecalho cabecalho"
              "menu conteudo"
              "rodape rodape";
          }
          .pagina > * { padding: 12px; background: #1e293b; color: #f8fafc; }
          header { grid-area: cabecalho; }
          nav { grid-area: menu; }
          main { grid-area: conteudo; }
          footer { grid-area: rodape; }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-cartoes-sem-transbordar',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'grades-automaticas-com-repeat-auto-fit-e-minmax',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'A vitrine que vazava no celular',
    description:
      'A vitrine de cursos tem 3 colunas fixas de 200px. Em uma tela estreita, ela transborda. Corrija a grade para que o número de colunas se adapte ao espaço, sem media query.',
    instructions: [
      'A `.vitrine` está com 340px de largura para simular um celular (não mude essa regra).',
      'Reescreva `grid-template-columns` com `repeat`, `auto-fit` e `minmax`, mantendo 200px como largura mínima de cada cartão.',
      'Com 340px, os cartões devem ficar em uma coluna, sem transbordar; com 900px, devem caber vários por linha.',
    ],
    hints: [
      'O problema está nas colunas de tamanho fixo: `repeat(3, 200px)` exige 600px.',
      '`minmax(200px, 1fr)` define um mínimo e deixa a coluna crescer.',
      '`repeat(auto-fit, minmax(200px, 1fr))` cria quantas colunas couberem.',
    ],
    starter: {
      html: c(`
        <div class="vitrine">
          <article class="cartao">HTML</article>
          <article class="cartao">CSS</article>
          <article class="cartao">JavaScript</article>
          <article class="cartao">Acessibilidade</article>
        </div>
      `),
      css: c(`
        /* Simula a tela de um celular: não altere. */
        .vitrine { width: 340px; }

        .vitrine {
          display: grid;
          grid-template-columns: repeat(3, 200px);
          gap: 12px;
        }
        .cartao { padding: 16px; background: #1e293b; color: #f8fafc; border-radius: 8px; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'sem-transbordar',
        kind: 'test',
        code: c(`
          const vitrine = document.querySelector('.vitrine');
          const limite = vitrine.getBoundingClientRect().right;
          for (const cartao of vitrine.children) {
            assert(cartao.getBoundingClientRect().right <= limite + 1, 'Um cartão passa da borda da vitrine de 340px.');
          }
        `),
        description: 'Com 340px, nenhum cartão passa da borda',
        hint: 'Colunas de tamanho fixo não encolhem: use `minmax` com `1fr` como máximo.',
      },
      {
        id: 'varias-colunas',
        kind: 'test',
        code: c(`
          const vitrine = document.querySelector('.vitrine');
          vitrine.style.width = '900px';
          const topos = Array.from(vitrine.children).map((c) => Math.round(c.getBoundingClientRect().top));
          vitrine.style.width = '';
          assert(topos[0] === topos[1] && topos[1] === topos[2], 'Com 900px, os três primeiros cartões deveriam ficar na mesma linha.');
        `),
        description: 'Com 900px, vários cartões ficam na mesma linha',
        hint: 'Com `auto-fit`, o número de colunas acompanha a largura disponível.',
      },
      {
        id: 'minimo',
        kind: 'test',
        code: c(`
          const vitrine = document.querySelector('.vitrine');
          vitrine.style.width = '640px';
          const larguras = Array.from(vitrine.children).map((c) => c.getBoundingClientRect().width);
          vitrine.style.width = '';
          for (const l of larguras) assert(l >= 199, 'Um cartão ficou com menos de 200px (' + Math.round(l) + 'px).');
        `),
        description: 'Os cartões nunca ficam com menos de 200px',
        hint: 'O primeiro valor de `minmax` é o mínimo de cada coluna: 200px.',
      },
      {
        id: 'auto-fit',
        kind: 'source',
        file: 'css',
        pattern: 'repeat\\(\\s*auto-(fit|fill)\\s*,\\s*minmax\\(',
        description: 'A grade usa repeat com auto-fit (ou auto-fill) e minmax',
        hint: 'A solução não precisa de media query: `repeat(auto-fit, minmax(200px, 1fr))`.',
      },
    ],
    solution: {
      explanation: [
        '`repeat(auto-fit, minmax(200px, 1fr))` cria quantas colunas de pelo menos 200px couberem, e o espaço que sobra é dividido entre elas.',
        'O layout se adapta à largura do contêiner, não à da tela: funciona também dentro de colunas laterais.',
      ],
      code: {
        css: c(`
          /* Simula a tela de um celular: não altere. */
          .vitrine { width: 340px; }

          .vitrine {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 12px;
          }
          .cartao { padding: 16px; background: #1e293b; color: #f8fafc; border-radius: 8px; }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-grid-ou-flex',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'flexbox-ou-grid-como-escolher',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'medio',
    title: 'Barra de ferramentas e galeria',
    description:
      'Um editor de fotos tem uma barra de ferramentas com botões de tamanhos diferentes e uma galeria de miniaturas em colunas iguais. Escolha a técnica adequada para cada parte.',
    instructions: [
      'Na `.ferramentas`, os botões ficam em linha, cada um com a largura do próprio texto, com 8px de espaço.',
      'A `.galeria` organiza as 6 miniaturas em 3 colunas de mesma largura, com 8px de espaço.',
      'Não use larguras fixas nos botões nem nas miniaturas.',
    ],
    hints: [
      'Pergunte: o tamanho vem do conteúdo (uma dimensão) ou de uma estrutura de linhas e colunas (duas dimensões)?',
      'Itens em linha com tamanho do conteúdo: Flexbox. Colunas alinhadas: Grid.',
      '`grid-template-columns: repeat(3, 1fr)` cria três colunas iguais.',
    ],
    starter: {
      html: c(`
        <div class="ferramentas">
          <button type="button">Cortar</button>
          <button type="button">Girar</button>
          <button type="button">Ajustar brilho e contraste</button>
        </div>
        <div class="galeria">
          <div class="miniatura">1</div><div class="miniatura">2</div><div class="miniatura">3</div>
          <div class="miniatura">4</div><div class="miniatura">5</div><div class="miniatura">6</div>
        </div>
      `),
      css: c(`
        .miniatura { padding: 24px; background: #1e293b; color: #f8fafc; text-align: center; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'ferramentas-em-linha',
        kind: 'layout',
        selector: '.ferramentas button',
        arrangement: 'row',
        min: 3,
        description: 'Os botões ficam lado a lado',
        hint: '`display: flex` na `.ferramentas`.',
      },
      {
        id: 'tamanho-do-conteudo',
        kind: 'test',
        code: c(`
          const larguras = Array.from(document.querySelectorAll('.ferramentas button')).map((b) => b.getBoundingClientRect().width);
          assert(larguras[2] > larguras[1] + 40, 'Os botões deveriam ter a largura do próprio texto, não larguras iguais.');
          const espaco = getComputedStyle(document.querySelector('.ferramentas')).columnGap;
          equal(espaco, '8px', 'Espaço entre os botões:');
          equal(getComputedStyle(document.querySelector('.ferramentas')).display, 'flex', 'display da barra:');
        `),
        description: 'A barra usa Flexbox, com botões do tamanho do texto e gap de 8px',
        hint: 'No Flexbox, cada item parte da largura do conteúdo. Use `gap: 8px`.',
      },
      {
        id: 'galeria',
        kind: 'test',
        code: c(`
          const galeria = document.querySelector('.galeria');
          equal(getComputedStyle(galeria).display, 'grid', 'display da galeria:');
          const itens = Array.from(galeria.children).map((m) => m.getBoundingClientRect());
          const topos = new Set(itens.map((r) => Math.round(r.top)));
          equal(topos.size, 2, 'Quantidade de linhas na galeria:');
          const larguras = itens.map((r) => r.width);
          assert(Math.max(...larguras) - Math.min(...larguras) < 1, 'As colunas da galeria não têm a mesma largura.');
          equal(getComputedStyle(galeria).columnGap, '8px', 'Espaço entre as miniaturas:');
        `),
        description: 'A galeria usa Grid com 3 colunas iguais e gap de 8px',
        hint: '`display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;`.',
      },
    ],
    solution: {
      explanation: [
        'A barra de ferramentas é uma dimensão e o tamanho vem do conteúdo: Flexbox.',
        'A galeria tem linhas e colunas alinhadas: Grid. As duas técnicas convivem na mesma página.',
      ],
      code: {
        css: c(`
          .ferramentas { display: flex; gap: 8px; margin-bottom: 16px; }
          .galeria { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
          .miniatura { padding: 24px; background: #1e293b; color: #f8fafc; text-align: center; }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-mobile-first',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'viewport-e-abordagem-mobile-first',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Da tela grande para a pequena, ao contrário',
    description:
      'Este CSS foi escrito para computadores e depois "consertado" para celulares com `max-width`. Reescreva-o no modelo mobile-first, sem mudar o resultado.',
    instructions: [
      'Fora de qualquer media query, `.colunas` deve ter o layout de celular: uma coluna (ou nenhuma definição de colunas).',
      'Use `@media (min-width: 700px)` para passar a três colunas.',
      'Não use media queries com `max-width`.',
      'Em uma tela larga, o resultado deve continuar com três colunas.',
    ],
    hints: [
      'Mobile-first: o estilo base é o do celular, e as media queries acrescentam o que muda nas telas maiores.',
      'O bloco `@media (max-width: 700px)` deixa de ser necessário.',
      'Mova `grid-template-columns: repeat(3, 1fr)` para dentro de `@media (min-width: 700px)`.',
    ],
    starter: {
      html: c(`
        <div class="colunas">
          <section>Notícias</section>
          <section>Agenda</section>
          <section>Avisos</section>
        </div>
      `),
      css: c(`
        .colunas {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        @media (max-width: 700px) {
          .colunas {
            grid-template-columns: 1fr;
          }
        }

        section { padding: 16px; background: #1e293b; color: #f8fafc; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'sem-max-width',
        kind: 'test',
        code: c(`
          ${RULES}
          assert(!regras.some((r) => r.media && /max-width/.test(r.media)), 'Ainda há uma media query com max-width.');
        `),
        description: 'Não há media queries com max-width',
        hint: 'Apague o bloco `@media (max-width: 700px)`.',
      },
      {
        id: 'base-uma-coluna',
        kind: 'test',
        code: c(`
          ${RULES}
          const base = regras.filter((r) => !r.media && /\\.colunas/.test(r.seletor));
          for (const r of base) {
            const colunas = r.estilo.getPropertyValue('grid-template-columns');
            assert(!colunas || /^(1fr|100%|auto|none)$/.test(colunas.trim()), 'Fora da media query, .colunas deve ter uma coluna (recebi: ' + colunas + ').');
          }
        `),
        description: 'Fora das media queries, o layout é de uma coluna',
        hint: 'Retire `repeat(3, 1fr)` da regra base de `.colunas`.',
      },
      {
        id: 'min-width',
        kind: 'test',
        code: c(`
          ${RULES}
          const r = regras.find((r) => r.media && /min-width:\\s*700px/.test(r.media) && /\\.colunas/.test(r.seletor));
          assert(r, 'Não encontrei .colunas dentro de @media (min-width: 700px).');
          assert(/repeat\\(\\s*3|1fr 1fr 1fr/.test(r.estilo.getPropertyValue('grid-template-columns')), 'Dentro da media query, .colunas deve ter três colunas.');
        `),
        description: 'A media query min-width: 700px cria as três colunas',
        hint: '`@media (min-width: 700px) { .colunas { grid-template-columns: repeat(3, 1fr); } }`.',
      },
      {
        id: 'resultado',
        kind: 'layout',
        selector: '.colunas section',
        arrangement: 'row',
        min: 3,
        description: 'Em tela larga, as seções continuam lado a lado',
        hint: 'Confira se `display: grid` continua na regra base.',
      },
    ],
    solution: {
      explanation: [
        'No mobile-first, o CSS base atende a tela menor e cada media query `min-width` acrescenta mudanças.',
        'O CSS fica menor e o celular não precisa desfazer regras pensadas para telas grandes.',
      ],
      code: {
        css: c(`
          .colunas {
            display: grid;
            gap: 16px;
          }

          @media (min-width: 700px) {
            .colunas {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          section { padding: 16px; background: #1e293b; color: #f8fafc; }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-media-features',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'media-queries-e-pontos-de-quebra',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Media queries além da largura',
    description:
      'Media queries também consultam preferências e capacidades do dispositivo. Verifique o que cada uma faz.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    hints: [
      'Separe as consultas de tamanho (largura, orientação) das consultas de capacidade (hover, ponteiro) e de preferência (tema, movimento).',
      'Reveja a tabela de recursos de mídia da aula.',
    ],
    statements: [
      {
        id: 'hover',
        text: '@media (hover: hover) aplica estilos apenas em dispositivos cujo ponteiro principal consegue passar sobre os elementos, como um mouse.',
        answer: true,
        justification:
          'Verdadeiro. Em telas de toque, o ponteiro principal não tem hover; efeitos importantes não devem depender dele.',
        hint: 'O que é um "ponteiro principal" em um celular?',
      },
      {
        id: 'color-scheme',
        text: '@media (prefers-color-scheme: dark) só funciona se o site tiver um botão de tema escuro.',
        answer: false,
        justification:
          'Falso. A consulta lê a preferência configurada no sistema operacional ou no navegador; nenhum botão é necessário.',
        hint: 'De onde vem a informação de tema preferido?',
      },
      {
        id: 'em',
        text: 'Pontos de quebra em em (por exemplo, min-width: 40em) acompanham o tamanho de fonte que o usuário configurou no navegador.',
        answer: true,
        justification:
          'Verdadeiro. Em media queries, `em` é relativo ao tamanho de fonte padrão do navegador; se o usuário aumentá-lo, o layout muda junto.',
        hint: 'Em media queries, a que tamanho o `em` se refere?',
      },
      {
        id: 'dispositivo',
        text: 'Os pontos de quebra devem ser escolhidos a partir das larguras dos modelos de celular mais vendidos.',
        answer: false,
        justification:
          'Falso. Os pontos de quebra devem surgir onde o conteúdo deixa de funcionar bem, o que vale para qualquer aparelho, inclusive os que ainda não existem.',
        hint: 'O que acontece quando um modelo novo, com outra largura, for lançado?',
      },
    ],
    solution: {
      explanation: [
        'Media queries consultam tamanho, capacidades (`hover`, `pointer`) e preferências (`prefers-color-scheme`, `prefers-reduced-motion`).',
        'Os pontos de quebra vêm do conteúdo, de preferência em `em`, para respeitar a fonte escolhida pelo usuário.',
      ],
    },
  },
  {
    id: 'css-intermediario-tipografia-fluida',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'medidas-fluidas-com-clamp-min-e-max',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Um título que cresce com a tela',
    description:
      'Complete o `clamp()` para que o título tenha um tamanho mínimo, cresça com a largura da tela e pare em um tamanho máximo.',
    instructions: [
      'O mínimo e o máximo usam `rem`, para respeitar a fonte configurada pelo usuário.',
      'O valor ideal soma uma parte em `rem` com uma parte em `vw`, para que o zoom continue funcionando.',
      'O máximo deve ser maior que o mínimo.',
    ],
    hints: [
      'A ordem dos valores em `clamp` é: mínimo, ideal, máximo.',
      'Um valor ideal só em `vw` não aumenta com o zoom do navegador; some uma parte em `rem`.',
      'Uma combinação possível: `1.75rem`, `1rem + 3vw` e `3rem`.',
    ],
    language: 'css',
    template: c(`
      h1 {
        font-size: clamp({{minimo}}, {{ideal}}, {{maximo}});
        line-height: 1.2;
      }
    `),
    blanks: [
      { id: 'minimo', label: 'Tamanho mínimo', size: 8 },
      { id: 'ideal', label: 'Valor ideal', size: 12 },
      { id: 'maximo', label: 'Tamanho máximo', size: 8 },
    ],
    context: { html: '<h1>Inscrições abertas para 2027</h1>' },
    environment: 'dom',
    checks: [
      {
        id: 'valido',
        kind: 'test',
        code: c(`
          ${RULES}
          const r = regras.find((r) => r.seletor === 'h1');
          const valor = r && r.estilo.getPropertyValue('font-size');
          assert(valor && /^clamp\\(/.test(valor), 'O font-size não é um clamp válido. Confira os valores e as unidades.');
        `),
        description: 'O clamp é válido',
        hint: 'Escreva três valores com unidade, separados por vírgula.',
      },
      {
        id: 'limites-em-rem',
        kind: 'test',
        code: c(`
          ${RULES}
          const valor = regras.find((r) => r.seletor === 'h1').estilo.getPropertyValue('font-size');
          const m = /^clamp\\(\\s*([\\d.]+)rem\\s*,[\\s\\S]*,\\s*([\\d.]+)rem\\s*\\)$/.exec(valor);
          assert(m, 'O mínimo e o máximo devem estar em rem.');
          assert(Number(m[2]) > Number(m[1]), 'O máximo deve ser maior que o mínimo.');
        `),
        description: 'O mínimo e o máximo estão em rem, e o máximo é maior',
        hint: 'Exemplo: mínimo `1.75rem` e máximo `3rem`.',
      },
      {
        id: 'ideal-fluido',
        kind: 'test',
        code: c(`
          ${RULES}
          const valor = regras.find((r) => r.seletor === 'h1').estilo.getPropertyValue('font-size');
          const ideal = valor.split(',')[1] || '';
          assert(/vw/.test(ideal), 'O valor ideal precisa de uma parte em vw para acompanhar a tela.');
          assert(/rem/.test(ideal), 'O valor ideal precisa de uma parte em rem para acompanhar o zoom.');
        `),
        description: 'O valor ideal combina rem e vw',
        hint: 'Exemplo: `1rem + 3vw`.',
      },
    ],
    solution: {
      explanation: [
        '`clamp(mínimo, ideal, máximo)` limita um valor fluido entre dois extremos, sem media query.',
        'Combinar `rem` e `vw` no valor ideal mantém o texto responsivo à tela e ao zoom.',
      ],
    },
  },
  {
    id: 'css-intermediario-midia-proporcional',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'imagens-e-midias-flexiveis',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Capas na mesma proporção',
    description:
      'As capas dos cursos vêm em tamanhos diferentes. Faça todas ocuparem a largura do cartão na proporção 16:9, sem distorcer a imagem.',
    instructions: [
      'As imagens `.capa` ocupam toda a largura do cartão.',
      'Todas têm a proporção 16:9, definida com `aspect-ratio`.',
      'A imagem preenche a área sem distorcer (o excesso é cortado).',
      'Não use alturas fixas em pixels.',
    ],
    hints: [
      '`width: 100%` faz a imagem acompanhar o cartão.',
      '`aspect-ratio: 16 / 9` calcula a altura a partir da largura.',
      '`object-fit: cover` preenche a área mantendo as proporções da imagem.',
    ],
    starter: {
      html: c(`
        <div class="cartoes">
          <article class="cartao"><img class="capa" src="https://picsum.photos/400/400" alt="Capa do curso de HTML"><h2>HTML</h2></article>
          <article class="cartao"><img class="capa" src="https://picsum.photos/800/300" alt="Capa do curso de CSS"><h2>CSS</h2></article>
          <article class="cartao"><img class="capa" src="https://picsum.photos/300/500" alt="Capa do curso de JavaScript"><h2>JavaScript</h2></article>
        </div>
      `),
      css: c(`
        .cartoes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .cartao { background: #1e293b; color: #f8fafc; border-radius: 8px; overflow: hidden; }
        .cartao h2 { margin: 12px; font-size: 1.1rem; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'proporcao',
        kind: 'style',
        selector: '.capa',
        property: 'aspect-ratio',
        pattern: '^16 / 9$',
        all: true,
        description: 'As capas usam aspect-ratio: 16 / 9',
        hint: 'Acrescente `aspect-ratio: 16 / 9` à regra `.capa`.',
      },
      {
        id: 'cover',
        kind: 'style',
        selector: '.capa',
        property: 'object-fit',
        equals: ['cover'],
        all: true,
        description: 'As capas não distorcem (object-fit: cover)',
        hint: 'Sem `object-fit`, a imagem é esticada para caber na proporção.',
      },
      {
        id: 'dimensoes',
        kind: 'test',
        code: c(`
          for (const img of document.querySelectorAll('.capa')) {
            const cartao = img.closest('.cartao').getBoundingClientRect();
            const r = img.getBoundingClientRect();
            assert(Math.abs(r.width - cartao.width) < 2, 'Uma capa não ocupa a largura do cartão.');
            assert(Math.abs(r.height - r.width * 9 / 16) < 2, 'Uma capa não está na proporção 16:9.');
          }
        `),
        description: 'Cada capa ocupa a largura do cartão, na proporção 16:9',
        hint: 'Use `width: 100%` e `display: block` (para remover o espaço abaixo da imagem).',
      },
      {
        id: 'sem-altura-fixa',
        kind: 'source',
        file: 'css',
        pattern: '\\.capa[^}]*\\bheight\\s*:\\s*\\d+px',
        absent: true,
        description: 'Não há altura fixa em pixels nas capas',
        hint: 'A altura vem da proporção: retire `height` em pixels.',
      },
    ],
    solution: {
      explanation: [
        '`aspect-ratio` calcula a altura a partir da largura, e `object-fit: cover` preenche essa área sem distorcer.',
        'Os cartões ficam alinhados, quaisquer que sejam as dimensões das imagens originais.',
      ],
      code: {
        css: c(`
          .cartoes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
          .cartao { background: #1e293b; color: #f8fafc; border-radius: 8px; overflow: hidden; }
          .cartao h2 { margin: 12px; font-size: 1.1rem; }
          .capa {
            display: block;
            width: 100%;
            aspect-ratio: 16 / 9;
            object-fit: cover;
          }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-rolagem-horizontal',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'testando-em-diferentes-dispositivos',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'dificil',
    title: 'Caça à rolagem horizontal',
    description:
      'Em um celular, esta página rola para os lados. Três elementos passam da largura da tela. Encontre e corrija cada um.',
    instructions: [
      'A `.tela` simula um celular de 360px (não mude essa regra).',
      'Nenhum elemento dentro da `.tela` pode passar da borda direita.',
      'Corrija a imagem, o link longo e o aviso, sem esconder conteúdo com `overflow: hidden`.',
    ],
    hints: [
      'No DevTools, procure o elemento mais largo que a tela: o laboratório mostra qual elemento passa da borda.',
      'Imagens: `max-width: 100%; height: auto`. Textos sem espaços: `overflow-wrap: anywhere`.',
      '`100vw` é a largura da janela inteira, não do contêiner: prefira `100%` ou deixe a largura automática.',
    ],
    starter: {
      html: c(`
        <div class="tela">
          <img class="banner" src="https://picsum.photos/600/200" alt="Estudantes em uma biblioteca" width="600" height="200">
          <p>Material completo em <a class="link" href="#">https://escola-aurora.example/materiais/2027/ensino-medio/redacao-e-interpretacao</a></p>
          <p class="aviso">Inscrições até sexta-feira.</p>
        </div>
      `),
      css: c(`
        /* Simula a tela de um celular: não altere. */
        .tela { width: 360px; border: 1px dashed #64748b; }

        .banner { width: 600px; }
        .aviso { width: 100vw; background: #fde68a; color: #1e293b; padding: 8px; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'imagem',
        kind: 'test',
        code: c(`
          const limite = document.querySelector('.tela').getBoundingClientRect().right;
          const banner = document.querySelector('.banner');
          const img = banner.getBoundingClientRect();
          assert(img.right <= limite + 1, 'A imagem passa da borda da tela.');
          if (banner.naturalWidth) {
            assert(Math.abs(img.height / img.width - 200 / 600) < 0.02, 'A imagem foi distorcida: use height: auto.');
          } else {
            // Sem rede, a imagem não carrega: confere a declaração no CSS.
            ${RULES}
            assert(regras.some((r) => /\.banner/.test(r.seletor) && r.estilo.getPropertyValue('height') === 'auto'), 'A imagem seria distorcida: use height: auto.');
          }
        `),
        description: 'A imagem cabe na tela, sem distorcer',
        hint: 'Troque a largura fixa por `max-width: 100%` e use `height: auto`.',
      },
      {
        id: 'link',
        kind: 'test',
        code: c(`
          const limite = document.querySelector('.tela').getBoundingClientRect().right;
          for (const r of document.querySelector('.link').getClientRects()) {
            assert(r.right <= limite + 1, 'O link longo passa da borda da tela.');
          }
        `),
        description: 'O link longo quebra dentro da tela',
        hint: 'Endereços não têm espaços para quebrar a linha: `overflow-wrap: anywhere`.',
      },
      {
        id: 'aviso',
        kind: 'test',
        code: c(`
          const limite = document.querySelector('.tela').getBoundingClientRect().right;
          assert(document.querySelector('.aviso').getBoundingClientRect().right <= limite + 1, 'O aviso passa da borda da tela.');
        `),
        description: 'O aviso cabe na tela',
        hint: '`100vw` mede a janela, não a `.tela`. Retire a largura ou use `width: auto`.',
      },
      {
        id: 'sem-esconder',
        kind: 'source',
        file: 'css',
        pattern: 'overflow(-x)?\\s*:\\s*hidden',
        absent: true,
        description: 'O conteúdo não foi escondido com overflow: hidden',
        hint: 'Esconder o excesso corta conteúdo; corrija a causa em cada elemento.',
      },
    ],
    solution: {
      explanation: [
        'Larguras fixas maiores que a tela, textos longos sem pontos de quebra e `100vw` são as causas mais comuns de rolagem horizontal.',
        'Teste sempre na largura mínima suportada (por exemplo, 320px) no modo responsivo do DevTools.',
      ],
      code: {
        css: c(`
          /* Simula a tela de um celular: não altere. */
          .tela { width: 360px; border: 1px dashed #64748b; }

          .banner { max-width: 100%; height: auto; }
          .link { overflow-wrap: anywhere; }
          .aviso { background: #fde68a; color: #1e293b; padding: 8px; }
        `),
      },
    },
  },
];
