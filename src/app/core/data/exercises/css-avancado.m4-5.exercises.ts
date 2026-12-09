import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// CSS Avançado — exercícios novos dos módulos 4 e 5 (Etapa 11, SE3).

const course = 'css-avancado';

/** Coleta, em todas as folhas, as regras de estilo dentro de @media com a condição dada. */
const REGRAS_EM_MEDIA = c(`
  const regrasEmMedia = (condicao) => {
    const regras = [];
    const percorrer = (lista, dentro) => {
      for (const regra of lista) {
        const agora = dentro || (regra instanceof CSSMediaRule && condicao.test(regra.conditionText));
        if (regra instanceof CSSStyleRule && agora) regras.push(regra);
        if (regra.cssRules) percorrer(regra.cssRules, agora);
      }
    };
    for (const folha of document.styleSheets) percorrer(folha.cssRules, false);
    return regras;
  };
`);

export const EXERCISES_M4_5: readonly Exercise[] = [
  // ---------------------------------------------------------------------------
  // Módulo 4: CSS moderno
  // ---------------------------------------------------------------------------
  {
    id: 'css-avancado-cartao-adaptavel',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'container-queries',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'O cartão que olha para o contêiner',
    description:
      'O cartão de curso fica horizontal a partir de 600px de **tela**. Na barra lateral de 280px, em uma tela larga, ele também fica horizontal e espremido. Faça o cartão depender do espaço do contêiner.',
    instructions: [
      'Torne `.principal` e `.lateral` contêineres de consulta pela largura (`container-type: inline-size`).',
      'Troque a media query por `@container (min-width: 500px)`.',
      'O cartão da área principal fica horizontal (grade de duas colunas); o da barra lateral, empilhado.',
    ],
    hints: [
      'Media queries consultam a janela; container queries consultam o ancestral mais próximo declarado como contêiner.',
      '`container-type: inline-size` cria o contêiner e permite consultar a largura dele.',
      'Mantenha as regras do layout horizontal, mudando só a condição: `@container (min-width: 500px) { .cartao { ... } }`.',
    ],
    starter: {
      html: c(`
        <div class="pagina">
          <main class="principal">
            <article class="cartao">
              <img src="https://picsum.photos/seed/cq1/400/240" alt="" width="400" height="240">
              <div><h2>CSS Avançado</h2><p>Camadas, animações e container queries.</p></div>
            </article>
          </main>
          <aside class="lateral">
            <article class="cartao">
              <img src="https://picsum.photos/seed/cq2/400/240" alt="" width="400" height="240">
              <div><h2>HTML Avançado</h2><p>Acessibilidade e Web Components.</p></div>
            </article>
          </aside>
        </div>
      `),
      css: c(`
        .pagina { display: grid; grid-template-columns: 1fr 280px; gap: 1rem; }
        .cartao { border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.75rem; }
        .cartao img { display: block; width: 100%; height: auto; }

        @media (min-width: 600px) {
          .cartao { display: grid; grid-template-columns: 200px 1fr; gap: 1rem; }
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'conteineres',
        kind: 'test',
        code: c(`
          equal(getComputedStyle(document.querySelector('.principal')).containerType, 'inline-size', 'container-type de .principal:');
          equal(getComputedStyle(document.querySelector('.lateral')).containerType, 'inline-size', 'container-type de .lateral:');
        `),
        description: 'As duas áreas são contêineres de consulta',
        hint: '`.principal, .lateral { container-type: inline-size; }`.',
      },
      {
        id: 'container-query',
        kind: 'test',
        code: c(`
          const regras = [...document.styleSheets].flatMap((f) => [...f.cssRules]);
          assert(regras.some((r) => r instanceof CSSContainerRule && /min-width:\\s*500px/.test(r.conditionText)), 'Falta @container (min-width: 500px).');
          assert(!regras.some((r) => r instanceof CSSMediaRule && /min-width:\\s*600px/.test(r.conditionText)), 'A media query de 600px ainda está na folha.');
        `),
        description: 'O layout horizontal depende de @container',
        hint: 'Troque `@media (min-width: 600px)` por `@container (min-width: 500px)`.',
      },
      {
        id: 'resultado',
        kind: 'test',
        code: c(`
          equal(getComputedStyle(document.querySelector('.principal .cartao')).display, 'grid', 'display do cartão principal:');
          equal(getComputedStyle(document.querySelector('.lateral .cartao')).display, 'block', 'display do cartão da barra lateral:');
        `),
        description: 'O cartão principal fica horizontal e o da barra lateral, empilhado',
        hint: 'A barra lateral tem 280px: menos que os 500px da condição.',
      },
    ],
    solution: {
      explanation: [
        'Com container queries, o mesmo componente se adapta ao espaço que recebe, onde quer que seja colocado. Media queries continuam úteis para o layout da página.',
        'Um elemento não pode consultar a si mesmo: o contêiner é um ancestral (aqui, as áreas da página).',
      ],
      code: {
        css: c(`
          .pagina { display: grid; grid-template-columns: 1fr 280px; gap: 1rem; }
          .principal, .lateral { container-type: inline-size; }
          .cartao { border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.75rem; }
          .cartao img { display: block; width: 100%; height: auto; }

          @container (min-width: 500px) {
            .cartao { display: grid; grid-template-columns: 200px 1fr; gap: 1rem; }
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-tipografia-do-conteiner',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'unidades-de-conteiner',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Título fluido com limites',
    description:
      'O título do destaque deve crescer com a largura do contêiner: 6% da largura, nunca menor que 1.25rem (20px) nem maior que 2.5rem (40px).',
    instructions: [
      'Complete o `clamp()` com o mínimo, o valor fluido em unidades de contêiner e o máximo.',
    ],
    hints: [
      '`clamp(mínimo, preferido, máximo)` usa o valor preferido enquanto ele estiver entre os limites.',
      '`1cqi` é 1% do tamanho em linha (a largura, em texto horizontal) do contêiner de consulta mais próximo.',
    ],
    language: 'css',
    context: {
      html: c(`
        <div class="destaque" style="width: 300px"><h2>Novo curso</h2></div>
        <div class="destaque" style="width: 500px"><h2>Novo curso</h2></div>
        <div class="destaque" style="width: 800px"><h2>Novo curso</h2></div>
      `),
    },
    template: c(`
      .destaque {
        container-type: inline-size;
      }
      .destaque h2 {
        font-size: clamp({{minimo}}, {{fluido}}, {{maximo}});
      }
    `),
    blanks: [
      { id: 'minimo', label: 'Tamanho mínimo', size: 8 },
      { id: 'fluido', label: 'Tamanho fluido', size: 6 },
      { id: 'maximo', label: 'Tamanho máximo', size: 8 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'tamanhos',
        kind: 'test',
        code: c(`
          const tamanhos = [...document.querySelectorAll('.destaque h2')].map((h) => getComputedStyle(h).fontSize);
          equal(tamanhos, ['20px', '30px', '40px'], 'Tamanho do título em contêineres de 300, 500 e 800px:');
        `),
        description: 'O título tem 20px, 30px e 40px nos três contêineres',
        hint: 'Mínimo `1.25rem`, fluido `6cqi` e máximo `2.5rem`: 6% de 500px é 30px.',
      },
    ],
    solution: {
      explanation: [
        'Em 300px, 6cqi dá 18px e o mínimo (20px) prevalece; em 500px, 30px está entre os limites; em 800px, 48px passa do máximo, e vale 40px.',
        'Prefira limites em `rem`: o tamanho continua respondendo ao zoom e à fonte escolhida pela pessoa.',
      ],
    },
  },
  {
    id: 'css-avancado-formulario-com-has',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'o-seletor-has',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Formulário que reage ao próprio conteúdo',
    description:
      'Estilize o formulário de matrícula usando `:has()`, sem JavaScript e sem classes extras.',
    instructions: [
      'Campos obrigatórios: o rótulo de todo `.campo` que contém um campo `required` ganha o texto " (obrigatório)" no `::after`.',
      'Opções: a `.opcao` cujo rádio está marcado ganha borda `#2563eb`.',
      'O campo `.campo-outro` só aparece (`display: block`) quando a opção "Outro" está marcada; caso contrário, fica com `display: none`.',
    ],
    hints: [
      '`:has()` seleciona um elemento pelo que ele contém: `.campo:has(:required)` é o campo que tem um controle obrigatório.',
      'O estado também conta: `.opcao:has(input:checked)`.',
      'Para mostrar `.campo-outro`, parta de um ancestral comum: `fieldset:has(input[value="outro"]:checked) .campo-outro { display: block; }`.',
    ],
    starter: {
      html: c(`
        <form>
          <div class="campo">
            <label for="nome">Nome</label>
            <input id="nome" name="nome" required>
          </div>
          <div class="campo">
            <label for="apelido">Como prefere ser chamado</label>
            <input id="apelido" name="apelido">
          </div>
          <fieldset>
            <legend>Como conheceu o DevMaster?</legend>
            <label class="opcao"><input type="radio" name="origem" value="indicacao"> Indicação</label>
            <label class="opcao"><input type="radio" name="origem" value="busca"> Busca</label>
            <label class="opcao"><input type="radio" name="origem" value="outro"> Outro</label>
            <div class="campo campo-outro">
              <label for="origem-outro">Qual?</label>
              <input id="origem-outro" name="origem-outro">
            </div>
          </fieldset>
        </form>
      `),
      css: c(`
        .campo { display: grid; gap: 0.25rem; margin-bottom: 1rem; }
        .opcao { display: block; border: 2px solid #cbd5e1; border-radius: 6px; padding: 0.5rem; margin-bottom: 0.5rem; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'obrigatorio',
        kind: 'test',
        code: c(`
          const depois = (id) => getComputedStyle(document.querySelector('label[for="' + id + '"]'), '::after').content;
          equal(depois('nome'), '" (obrigatório)"', 'Conteúdo depois do rótulo "Nome":');
          assert(depois('apelido') === 'none' || depois('apelido') === 'normal', 'O rótulo do campo opcional não deveria ganhar o texto.');
        `),
        description: 'Rótulos de campos obrigatórios indicam a obrigatoriedade',
        hint: '`.campo:has(:required) label::after { content: " (obrigatório)"; }`.',
      },
      {
        id: 'opcao',
        kind: 'test',
        code: c(`
          const opcoes = [...document.querySelectorAll('.opcao')];
          opcoes[1].querySelector('input').checked = true;
          const bordas = opcoes.map((o) => getComputedStyle(o).borderTopColor);
          opcoes[1].querySelector('input').checked = false;
          equal(bordas, ['rgb(203, 213, 225)', 'rgb(37, 99, 235)', 'rgb(203, 213, 225)'], 'Bordas com a segunda opção marcada:');
        `),
        description: 'A opção marcada fica destacada',
        hint: '`.opcao:has(input:checked) { border-color: #2563eb; }`.',
      },
      {
        id: 'outro',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('.campo-outro');
          const outro = document.querySelector('input[value="outro"]');
          equal(getComputedStyle(campo).display, 'none', 'display de .campo-outro sem "Outro" marcado:');
          outro.checked = true;
          const marcado = getComputedStyle(campo).display;
          outro.checked = false;
          equal(marcado, 'block', 'display de .campo-outro com "Outro" marcado:');
        `),
        description: 'O campo "Qual?" aparece só com a opção "Outro"',
        hint: '`.campo-outro { display: none; }` e `fieldset:has(input[value="outro"]:checked) .campo-outro { display: block; }`.',
      },
    ],
    solution: {
      explanation: [
        '`:has()` permite que o estilo de um ancestral dependa dos descendentes, o que antes exigia JavaScript ou classes de estado.',
        'O campo escondido com `display: none` sai da ordem de foco e da árvore de acessibilidade, e só volta quando faz sentido.',
        'Seletores `:has()` amplos (como `body:has(...)`) obrigam o navegador a reavaliar muitos elementos; ancore-os no menor ancestral possível.',
      ],
      code: {
        css: c(`
          .campo { display: grid; gap: 0.25rem; margin-bottom: 1rem; }
          .campo:has(:required) label::after { content: " (obrigatório)"; }

          .opcao { display: block; border: 2px solid #cbd5e1; border-radius: 6px; padding: 0.5rem; margin-bottom: 0.5rem; }
          .opcao:has(input:checked) { border-color: #2563eb; }

          .campo-outro { display: none; }
          fieldset:has(input[value="outro"]:checked) .campo-outro { display: block; }
        `),
      },
    },
  },
  {
    id: 'css-avancado-especificidade-is-where',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'seletores-is-e-where',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'A especificidade de :is() e :where()',
    description:
      'O HTML é `<nav class="navegacao"><ul id="menu" class="lista"><li><a href="/">Início</a></li></ul></nav>`.',
    instructions: ['Preveja a cor do link.'],
    hints: [
      'A especificidade de `:is()` é a do argumento **mais específico** da lista, mesmo que o elemento case com outro argumento.',
      'A especificidade de `:where()` é sempre zero.',
    ],
    question: 'Qual é a cor do link?',
    code: {
      language: 'css',
      code: c(`
        :is(#menu, .lista) a { color: red; }
        .navegacao .lista a { color: blue; }
        :where(#menu) a { color: green; }
      `),
    },
    options: [
      {
        id: 'a',
        text: 'Vermelho',
        feedback:
          'Correto. `:is(#menu, .lista) a` vale (1,0,1), pelo `#menu`, contra (0,2,1) da segunda regra e (0,0,1) da terceira.',
      },
      {
        id: 'b',
        text: 'Azul',
        feedback:
          'Seria verdade se `:is()` contasse só o argumento que casou. Mas ele assume a especificidade do argumento mais específico, o `#menu`.',
      },
      {
        id: 'c',
        text: 'Verde, porque é a última regra',
        feedback:
          'A ordem só desempata especificidades iguais. `:where(#menu) a` tem especificidade (0,0,1): o `#menu` não conta.',
      },
      {
        id: 'd',
        text: 'Depende de qual argumento casa primeiro',
        feedback: 'A especificidade de `:is()` é fixa: não depende de qual argumento casa.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'Use `:is()` para encurtar seletores repetidos, mas evite misturar identificadores e classes na mesma lista: um `#id` eleva a especificidade de toda a regra.',
        'Use `:where()` quando quiser um padrão fácil de sobrescrever, como em resets e estilos de base.',
      ],
    },
  },
  {
    id: 'css-avancado-aninhar-sem-exagero',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'aninhamento-nativo-de-css',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'dificil',
    title: 'Aninhamento que espelha o HTML',
    description:
      'O menu foi escrito com aninhamento que copia a estrutura do HTML. A regra ficou com especificidade alta e o utilitário `.destaque` deixou de funcionar no link. Corrija o aninhamento.',
    instructions: [
      'No máximo um nível de aninhamento dentro de `.menu` (sem `ul { li { a { ... } } }`).',
      'O link do menu deve ter especificidade de uma classe: use `& :where(a)` para o link e `& :where(a):hover` e `& :where(a.ativo)` para os estados.',
      'O utilitário `.destaque`, declarado depois, volta a deixar o link vermelho.',
      'O restante do visual não muda.',
    ],
    hints: [
      '`.menu { ul { li { a {} } } }` equivale a `.menu ul li a`, com especificidade (0,1,3), maior que a de `.destaque` (0,1,0).',
      'Dentro de `:where()`, os seletores não somam especificidade: `.menu :where(a)` vale (0,1,0).',
      'Com especificidades iguais, a regra que vem depois vence: `.destaque` fica no fim da folha.',
    ],
    starter: {
      html: c(`
        <nav class="menu" aria-label="Principal">
          <ul>
            <li><a href="/" class="ativo">Início</a></li>
            <li><a href="/cursos">Cursos</a></li>
            <li><a href="/promocao" class="destaque">Promoção</a></li>
          </ul>
        </nav>
      `),
      css: c(`
        .menu {
          background: #f8fafc;
          ul {
            display: flex;
            gap: 1rem;
            list-style: none;
            li {
              a {
                color: #1e293b;
                &:hover { text-decoration: underline; }
                &.ativo { font-weight: 700; }
              }
            }
          }
        }

        .destaque { color: #b91c1c; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'visual',
        kind: 'test',
        code: c(`
          const [inicio, cursos, promocao] = [...document.querySelectorAll('.menu a')].map((a) => getComputedStyle(a));
          equal([inicio.color, inicio.fontWeight], ['rgb(30, 41, 59)', '700'], 'Link ativo:');
          equal(cursos.color, 'rgb(30, 41, 59)', 'Link comum:');
          equal(promocao.color, 'rgb(185, 28, 28)', 'Link com .destaque:');
          equal(getComputedStyle(document.querySelector('.menu ul')).display, 'flex', 'display da lista:');
        `),
        description: 'O destaque volta a funcionar e o restante do menu continua igual',
        hint: 'Reduza a especificidade da regra do link para a de uma classe.',
      },
      {
        id: 'profundidade',
        kind: 'test',
        code: c(`
          let maxima = 0;
          const medir = (lista, nivel) => {
            for (const regra of lista) {
              if (regra instanceof CSSStyleRule) {
                maxima = Math.max(maxima, nivel);
                medir(regra.cssRules, nivel + 1);
              }
            }
          };
          for (const folha of document.styleSheets) medir(folha.cssRules, 0);
          assert(maxima <= 1, 'Há regras aninhadas em ' + (maxima + 1) + ' níveis; o máximo é 2 (a regra e um nível dentro dela).');
        `),
        description: 'O aninhamento tem no máximo um nível',
        hint: 'Escreva `.menu { & ul { ... } & :where(a) { ... } & :where(a):hover { ... } }`.',
      },
      {
        id: 'where',
        kind: 'source',
        file: 'css',
        pattern: ':where\\(\\s*a',
        description: 'O link usa :where() para manter a especificidade baixa',
        hint: '`& :where(a) { color: #1e293b; }`.',
      },
    ],
    solution: {
      explanation: [
        'Aninhamento é açúcar sintático: cada nível acrescenta o seletor do pai e aumenta a especificidade. Espelhar o HTML cria regras frágeis e difíceis de sobrescrever.',
        'Um nível de aninhamento basta para agrupar o componente; `:where()` mantém a especificidade previsível, e os utilitários voltam a vencer pela ordem.',
      ],
      code: {
        css: c(`
          .menu {
            background: #f8fafc;

            & ul {
              display: flex;
              gap: 1rem;
              list-style: none;
            }
            & :where(a) {
              color: #1e293b;
            }
            & :where(a):hover {
              text-decoration: underline;
            }
            & :where(a.ativo) {
              font-weight: 700;
            }
          }

          .destaque { color: #b91c1c; }
        `),
      },
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 5: Compatibilidade, robustez e desempenho
  // ---------------------------------------------------------------------------
  {
    id: 'css-avancado-recuo-com-supports',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'supports-e-baseline-decidindo-o-que-usar-em-producao',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Cabeçalho translúcido com recuo',
    description:
      'O cabeçalho usa fundo translúcido com desfoque. Em um navegador sem `backdrop-filter`, o texto do cabeçalho fica sobre o conteúdo que rola por baixo e se torna ilegível. Escreva um recuo.',
    instructions: [
      'Por padrão, `.cabecalho` tem fundo opaco `#ffffff`.',
      'Só dentro de `@supports (backdrop-filter: blur(8px))`, o fundo passa a ser translúcido (`rgb(255 255 255 / 0.6)`) e o desfoque é aplicado.',
      'Nenhuma declaração de `backdrop-filter` ou fundo translúcido fica fora do `@supports`.',
    ],
    hints: [
      'Escreva primeiro a versão que funciona em qualquer navegador; depois, aprimore dentro do `@supports`.',
      '`@supports (propriedade: valor)` só aplica o bloco se o navegador entende aquela declaração.',
      'Mova as duas declarações (fundo translúcido e `backdrop-filter`) para dentro do bloco.',
    ],
    starter: {
      html: c(`
        <header class="cabecalho"><strong>DevMaster</strong></header>
        <main><p>Conteúdo que rola por baixo do cabeçalho.</p></main>
      `),
      css: c(`
        .cabecalho {
          position: sticky;
          top: 0;
          padding: 1rem;
          background: rgb(255 255 255 / 0.6);
          backdrop-filter: blur(8px);
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'opaco',
        kind: 'test',
        code: c(`
          const regras = [...document.styleSheets].flatMap((f) => [...f.cssRules]).filter((r) => r instanceof CSSStyleRule && /\\.cabecalho/.test(r.selectorText));
          const fundo = regras.map((r) => r.style.backgroundColor).filter(Boolean).at(-1);
          assert(fundo, 'Fora do @supports, .cabecalho precisa de um fundo.');
          const teste = document.createElement('div');
          teste.style.backgroundColor = fundo;
          document.body.append(teste);
          const calculado = getComputedStyle(teste).backgroundColor;
          teste.remove();
          equal(calculado, 'rgb(255, 255, 255)', 'Fundo padrão do cabeçalho (fora do @supports):');
          assert(!regras.some((r) => r.style.backdropFilter), 'O backdrop-filter ainda está fora do @supports.');
        `),
        description: 'Fora do @supports, o fundo é opaco e não há desfoque',
        hint: '`.cabecalho { ... background: #ffffff; }`, sem `backdrop-filter`.',
      },
      {
        id: 'aprimoramento',
        kind: 'test',
        code: c(`
          const bloco = [...document.styleSheets].flatMap((f) => [...f.cssRules]).find((r) => r instanceof CSSSupportsRule && /backdrop-filter/.test(r.conditionText));
          assert(bloco, 'Falta @supports (backdrop-filter: blur(8px)).');
          const interna = [...bloco.cssRules].find((r) => r.selectorText && /\\.cabecalho/.test(r.selectorText));
          assert(interna && interna.style.backdropFilter, 'Dentro do @supports, .cabecalho deveria ter backdrop-filter.');
          assert(/0?\\.6\\)|60%/.test(interna.style.background || interna.style.backgroundColor), 'Dentro do @supports, o fundo deveria ser translúcido (rgb(255 255 255 / 0.6)).');
          equal(getComputedStyle(document.querySelector('.cabecalho')).backdropFilter, 'blur(8px)', 'Desfoque aplicado neste navegador:');
        `),
        description: 'O desfoque e o fundo translúcido ficam dentro do @supports',
        hint: '`@supports (backdrop-filter: blur(8px)) { .cabecalho { background: rgb(255 255 255 / 0.6); backdrop-filter: blur(8px); } }`.',
      },
    ],
    solution: {
      explanation: [
        'O recuo é a versão legível em qualquer navegador; o `@supports` acrescenta o efeito onde ele funciona. Assim, o pior caso continua aceitável.',
        'O status Baseline de um recurso indica desde quando ele funciona nos principais navegadores. Mesmo para recursos amplamente disponíveis, um recuo barato como este protege quem usa versões antigas.',
      ],
      code: {
        css: c(`
          .cabecalho {
            position: sticky;
            top: 0;
            padding: 1rem;
            background: #ffffff;
          }

          @supports (backdrop-filter: blur(8px)) {
            .cabecalho {
              background: rgb(255 255 255 / 0.6);
              backdrop-filter: blur(8px);
            }
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-cores-forcadas',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'cores-forcadas-e-alto-contraste',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'dificil',
    title: 'Botões que somem no alto contraste',
    description:
      'No modo de cores forçadas (como o Contraste do Windows), o navegador troca as cores por cores do sistema e remove sombras. O foco dos botões usa só `box-shadow` (com `outline: none`), e o botão de filtro ativo se distingue só pela cor de fundo. Corrija.',
    instructions: [
      'Em `.filtro:focus-visible`, troque a sombra por um contorno: `outline: 3px solid #1d4ed8` com `outline-offset: 2px`. Não use `outline: none` nem `outline: 0` em nenhuma regra.',
      'Dentro de `@media (forced-colors: active)`, o filtro ativo (`[aria-pressed="true"]`) usa cores do sistema: fundo `Highlight` e texto `HighlightText`.',
      'O laboratório não emula cores forçadas: confira o resultado no DevTools (painel Rendering, "Emulate CSS media feature forced-colors").',
    ],
    hints: [
      'No modo de cores forçadas, `box-shadow` é removido; `outline` continua, com a cor do sistema.',
      'Cores do sistema (`Canvas`, `CanvasText`, `ButtonText`, `Highlight`, `HighlightText`) respeitam o tema que a pessoa escolheu.',
      '`@media (forced-colors: active) { .filtro[aria-pressed="true"] { background: Highlight; color: HighlightText; } }`.',
    ],
    starter: {
      html: c(`
        <div role="group" aria-label="Filtrar cursos por nível">
          <button type="button" class="filtro" aria-pressed="true">Todos</button>
          <button type="button" class="filtro" aria-pressed="false">Básico</button>
          <button type="button" class="filtro" aria-pressed="false">Avançado</button>
        </div>
      `),
      css: c(`
        .filtro {
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #0f172a;
          padding: 0.5rem 1rem;
        }
        .filtro[aria-pressed="true"] {
          background: #2563eb;
          color: #ffffff;
        }
        .filtro:focus-visible {
          outline: none;
          box-shadow: 0 0 0 3px #93c5fd;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'contorno',
        kind: 'test',
        code: c(`
          const regras = [...document.styleSheets].flatMap((f) => [...f.cssRules]).filter((r) => r instanceof CSSStyleRule && /:focus-visible/.test(r.selectorText));
          const regra = regras.find((r) => r.style.outlineStyle && r.style.outlineStyle !== 'none');
          assert(regra, 'Em .filtro:focus-visible, falta um outline visível.');
          equal([regra.style.outlineWidth, regra.style.outlineStyle, regra.style.outlineOffset], ['3px', 'solid', '2px'], 'Largura, estilo e afastamento do outline:');
        `),
        description: 'O foco usa outline, que sobrevive às cores forçadas',
        hint: '`.filtro:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }`.',
      },
      {
        id: 'sem-outline-none',
        kind: 'source',
        file: 'css',
        pattern: 'outline\\s*:\\s*(none|0)\\b',
        absent: true,
        description: 'Nenhuma regra remove o contorno',
        hint: 'Apague `outline: none`: o contorno é a indicação de foco que continua visível no modo de cores forçadas.',
      },
      {
        id: 'forced-colors',
        kind: 'test',
        code: c(`
          ${REGRAS_EM_MEDIA}
          const regras = regrasEmMedia(/forced-colors:\\s*active/);
          assert(regras.length > 0, 'Falta @media (forced-colors: active) com regras.');
          const ativo = document.querySelector('.filtro[aria-pressed="true"]');
          const regra = regras.find((r) => ativo.matches(r.selectorText) && !document.querySelector('.filtro[aria-pressed="false"]').matches(r.selectorText));
          assert(regra, 'Dentro da media query, falta uma regra para o filtro ativo ([aria-pressed="true"]).');
          equal([(regra.style.backgroundColor || regra.style.background).toLowerCase(), regra.style.color.toLowerCase()], ['highlight', 'highlighttext'], 'Fundo e texto do filtro ativo:');
        `),
        description: 'No modo de cores forçadas, o filtro ativo usa cores do sistema',
        hint: '`@media (forced-colors: active) { .filtro[aria-pressed="true"] { background: Highlight; color: HighlightText; } }`.',
      },
    ],
    solution: {
      explanation: [
        'No modo de cores forçadas, o navegador substitui as cores definidas pelo autor pelas do sistema: o azul do botão ativo deixaria de distingui-lo. As cores `Highlight` e `HighlightText` devolvem a diferença usando a paleta da pessoa.',
        '`outline` é mantido nesse modo (com a cor do sistema); `box-shadow` não é. Por isso o foco precisa de um contorno.',
        'Além da cor, o `aria-pressed` informa o estado aos leitores de tela.',
      ],
      code: {
        css: c(`
          .filtro {
            border: 1px solid #cbd5e1;
            background: #ffffff;
            color: #0f172a;
            padding: 0.5rem 1rem;
          }
          .filtro[aria-pressed="true"] {
            background: #2563eb;
            color: #ffffff;
          }
          .filtro:focus-visible {
            outline: 3px solid #1d4ed8;
            outline-offset: 2px;
          }

          @media (forced-colors: active) {
            .filtro[aria-pressed="true"] {
              background: Highlight;
              color: HighlightText;
            }
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-listas-longas',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'desempenho-de-css-contain-content-visibility-e-css-critico',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Mil comentários na mesma página',
    description:
      'A página de discussão de uma aula mostra 1000 comentários. O navegador calcula layout e pintura de todos, inclusive dos que estão muito abaixo da primeira tela, e a página demora a responder. Reduza o trabalho sem esconder conteúdo de quem usa a busca da página.',
    instructions: [
      'Aplique `content-visibility: auto` a cada `.comentario`, para o navegador pular o trabalho de renderização dos que estão fora da tela.',
      'Reserve uma altura estimada com `contain-intrinsic-size: auto 120px`, para a barra de rolagem não pular.',
      'O JavaScript mede o tempo de renderização com e sem a técnica e mostra o resultado em `#medida`. Compare os números depois de executar.',
    ],
    hints: [
      'Com `content-visibility: auto`, o conteúdo continua no DOM e na busca do navegador; só o layout e a pintura são adiados.',
      'Sem `contain-intrinsic-size`, um item pulado tem altura zero, e a barra de rolagem muda de tamanho enquanto a pessoa rola.',
      'O valor `auto 120px` usa 120px (a altura do conteúdo, sem padding e borda) até o item ser renderizado pela primeira vez, e depois lembra a altura real.',
    ],
    starter: {
      html: c(`
        <h1>Discussão da aula 5.3</h1>
        <p id="medida" role="status"></p>
        <ol id="comentarios"></ol>
      `),
      css: c(`
        .comentario {
          border-bottom: 1px solid #e2e8f0;
          padding: 0.75rem 0;
        }
      `),
      javascript: c(`
        const lista = document.querySelector("#comentarios");
        const itens = [];
        for (let i = 1; i <= 1000; i += 1) {
          const item = document.createElement("li");
          item.className = "comentario";
          item.innerHTML = "<strong></strong><p></p>";
          item.querySelector("strong").textContent = "Pessoa " + i;
          item.querySelector("p").textContent = "Comentário número " + i + " sobre contain e content-visibility.";
          itens.push(item);
        }

        // Mede o tempo até o layout ficar pronto
        const inicio = performance.now();
        lista.append(...itens);
        lista.getBoundingClientRect();
        const ms = performance.now() - inicio;
        document.querySelector("#medida").textContent = "Layout inicial: " + ms.toFixed(1) + " ms";
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'content-visibility',
        kind: 'style',
        selector: '.comentario',
        property: 'content-visibility',
        equals: ['auto'],
        all: true,
        description: 'Os comentários usam content-visibility: auto',
        hint: '`.comentario { content-visibility: auto; }`.',
      },
      {
        id: 'altura-reservada',
        kind: 'test',
        code: c(`
          const estilo = getComputedStyle(document.querySelector('.comentario'));
          equal(estilo.containIntrinsicHeight, 'auto 120px', 'contain-intrinsic-height dos comentários:');
          const ultimo = document.querySelector('.comentario:last-child');
          const e = getComputedStyle(ultimo);
          const extras = ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((soma, p) => soma + parseFloat(e[p]), 0);
          equal(Math.round(ultimo.getBoundingClientRect().height - extras), 120, 'Altura do conteúdo do último comentário, ainda fora da tela (px):');
        `),
        description: 'Os comentários fora da tela reservam 120px',
        hint: '`contain-intrinsic-size: auto 120px;`.',
      },
      {
        id: 'conteudo-presente',
        kind: 'test',
        code: c(`
          equal(document.querySelectorAll('.comentario').length, 1000, 'Comentários no DOM:');
          equal(getComputedStyle(document.querySelector('.comentario:last-child')).display, 'list-item', 'display do último comentário:');
        `),
        description: 'Todos os comentários continuam na página',
        hint: 'Não use `display: none` nem remova itens: `content-visibility: auto` só adia a renderização.',
      },
    ],
    solution: {
      explanation: [
        '`content-visibility: auto` aplica contenção e pula layout e pintura dos itens distantes da tela; eles são renderizados quando se aproximam. A busca da página (Ctrl+F) e a navegação por âncoras continuam funcionando.',
        'Meça antes e depois, com o mesmo navegador e várias execuções: no laboratório, o número em `#medida` mostra a diferença do layout inicial. Os valores variam com o dispositivo.',
        'Para listas realmente enormes (dezenas de milhares de itens), carregar sob demanda ou virtualizar a lista no JavaScript pode ser necessário.',
      ],
      code: {
        css: c(`
          .comentario {
            border-bottom: 1px solid #e2e8f0;
            padding: 0.75rem 0;
            content-visibility: auto;
            contain-intrinsic-size: auto 120px;
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-versao-impressa',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'estilos-para-impressao',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: a apostila impressa',
    description:
      'Estudantes imprimem as aulas para ler no papel. Crie a folha de impressão da aula, sem mudar o que aparece na tela.',
    instructions: [
      'Tudo fica dentro de `@media print`, exceto a regra `@page`.',
      'Esconda o que não serve no papel: a navegação (`nav`), os botões de ação (`.acoes`) e o vídeo (`.video`).',
      'Texto preto sobre fundo branco, em 12pt, no `body`.',
      'Links externos (`a[href^="http"]`) mostram o endereço depois do texto, com `::after` e `attr(href)`.',
      'Títulos não ficam sozinhos no fim da página (`break-after: avoid`), e figuras e tabelas não são partidas ao meio (`break-inside: avoid`).',
      'Margens de 2cm em todas as páginas com `@page`.',
    ],
    hints: [
      'Uma folha de impressão costuma remover, simplificar e acrescentar: tira o que é interativo, simplifica cores e mostra informações que, na tela, dependem do clique.',
      'No papel, a pessoa não pode clicar: `a[href^="http"]::after { content: " (" attr(href) ")"; }` imprime o endereço.',
      '`@page { margin: 2cm; }` fica fora do `@media print`. Use `h1, h2, h3 { break-after: avoid; }` e `figure, table { break-inside: avoid; }`.',
    ],
    starter: {
      html: c(`
        <nav aria-label="Aulas"><a href="/cursos/css-avancado">Voltar ao curso</a></nav>
        <main>
          <article>
            <h1>Estilos para impressão</h1>
            <div class="acoes"><button type="button">Marcar como concluída</button></div>
            <p>Leia também o guia da <a href="https://developer.mozilla.org/pt-BR/docs/Web/CSS/@media">MDN sobre @media</a>.</p>
            <div class="video"><p>[vídeo da aula]</p></div>
            <h2>Exemplo</h2>
            <figure>
              <img src="https://picsum.photos/seed/print/600/300" alt="Página impressa com margens largas" width="600" height="300">
              <figcaption>Uma página com margens de 2cm.</figcaption>
            </figure>
            <table>
              <caption>Propriedades de quebra</caption>
              <tr><th>Propriedade</th><th>Uso</th></tr>
              <tr><td>break-after</td><td>Depois do elemento</td></tr>
            </table>
          </article>
        </main>
      `),
      css: c(`
        body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
        a { color: #93c5fd; }

        /* Estilos de impressão */
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'escondidos',
        kind: 'test',
        code: c(`
          ${REGRAS_EM_MEDIA}
          const regras = regrasEmMedia(/^print$/);
          assert(regras.length > 0, 'Falta @media print com regras.');
          const some = (seletor) => regras.some((r) => document.querySelector(seletor).matches(r.selectorText) && r.style.display === 'none');
          equal([some('nav'), some('.acoes'), some('.video')], [true, true, true], 'nav, .acoes e .video escondidos na impressão:');
          equal(getComputedStyle(document.querySelector('nav')).display, 'block', 'A navegação continua visível na tela:');
        `),
        description: 'Navegação, ações e vídeo somem no papel, mas continuam na tela',
        hint: '`@media print { nav, .acoes, .video { display: none; } }`.',
      },
      {
        id: 'texto',
        kind: 'test',
        code: c(`
          ${REGRAS_EM_MEDIA}
          const corpo = regrasEmMedia(/^print$/).filter((r) => document.body.matches(r.selectorText));
          const valor = (prop) => corpo.map((r) => r.style.getPropertyValue(prop)).filter(Boolean).at(-1) ?? '';
          const cor = (texto) => { const d = document.createElement('div'); d.style.color = texto; document.body.append(d); const v = getComputedStyle(d).color; d.remove(); return v; };
          equal(cor(valor('color')), 'rgb(0, 0, 0)', 'Cor do texto na impressão:');
          assert(/^(#fff(fff)?|white|rgb\\(255,\\s*255,\\s*255\\))$/i.test(valor('background-color') || valor('background')), 'O fundo do body na impressão deveria ser branco.');
          equal(valor('font-size'), '12pt', 'Tamanho da fonte na impressão:');
        `),
        description: 'Texto preto, fundo branco e 12pt na impressão',
        hint: '`@media print { body { background: white; color: black; font-size: 12pt; } }`.',
      },
      {
        id: 'enderecos',
        kind: 'test',
        code: c(`
          ${REGRAS_EM_MEDIA}
          const link = document.querySelector('a[href^="http"]');
          const regra = regrasEmMedia(/^print$/).find((r) => /::after/.test(r.selectorText) && /attr\\(\\s*href\\s*\\)/.test(r.style.content));
          assert(regra, 'Falta uma regra ::after com attr(href) dentro de @media print.');
          assert(link.matches(regra.selectorText.replace(/::after/g, '')), 'A regra ::after deveria valer para os links externos (a[href^="http"]).');
          assert(!document.querySelector('nav a').matches(regra.selectorText.replace(/::after/g, '')), 'Links internos (como o da navegação) não precisam do endereço.');
        `),
        description: 'Links externos mostram o endereço no papel',
        hint: '`a[href^="http"]::after { content: " (" attr(href) ")"; }`.',
      },
      {
        id: 'quebras',
        kind: 'test',
        code: c(`
          ${REGRAS_EM_MEDIA}
          const regras = regrasEmMedia(/^print$/);
          const tem = (seletor, prop) => regras.some((r) => document.querySelector(seletor).matches(r.selectorText) && r.style.getPropertyValue(prop) === 'avoid');
          equal([tem('h2', 'break-after'), tem('figure', 'break-inside'), tem('table', 'break-inside')], [true, true, true], 'break-after em h2 e break-inside em figure e table:');
        `),
        description: 'Títulos e figuras não são separados nas quebras de página',
        hint: '`h1, h2, h3 { break-after: avoid; } figure, table { break-inside: avoid; }`.',
      },
      {
        id: 'pagina',
        kind: 'test',
        code: c(`
          const pagina = [...document.styleSheets].flatMap((f) => [...f.cssRules]).find((r) => r instanceof CSSPageRule);
          assert(pagina, 'Falta a regra @page.');
          equal(pagina.style.margin, '2cm', 'Margem da página:');
        `),
        description: '@page define margens de 2cm',
        hint: '`@page { margin: 2cm; }`.',
      },
    ],
    solution: {
      explanation: [
        'A folha de impressão remove o que depende de interação, simplifica as cores (economizando tinta e garantindo contraste) e acrescenta o que o papel não mostra, como os endereços dos links.',
        'As propriedades `break-*` são pedidos ao navegador: ele os respeita quando possível. Confira o resultado na visualização de impressão ou no DevTools (Rendering, "Emulate CSS media type: print"); o laboratório só mostra a versão de tela.',
      ],
      code: {
        css: c(`
          body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
          a { color: #93c5fd; }

          @page {
            margin: 2cm;
          }

          @media print {
            nav, .acoes, .video {
              display: none;
            }
            body {
              background: white;
              color: black;
              font-size: 12pt;
            }
            a {
              color: black;
            }
            a[href^="http"]::after {
              content: " (" attr(href) ")";
            }
            h1, h2, h3 {
              break-after: avoid;
            }
            figure, table {
              break-inside: avoid;
            }
          }
        `),
      },
    },
  },
];
