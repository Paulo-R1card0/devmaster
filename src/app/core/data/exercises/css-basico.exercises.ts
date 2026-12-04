import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

const course = 'css-basico';

export const EXERCISES: readonly Exercise[] = [
  {
    id: 'css-basico-completar-regra',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'sintaxe-seletores-propriedades-e-valores',
    type: 'complete-code',
    difficulty: 'facil',
    title: 'Sua primeira regra CSS',
    description:
      'Uma regra CSS tem seletor, propriedade e valor. Complete a regra para que apenas o título fique azul. Qualquer seletor que atinja só o título é aceito.',
    instructions: [
      'Escolha um seletor que selecione o título `h1`, e não o parágrafo.',
      'Escreva a propriedade que muda a cor do texto.',
    ],
    hints: ['A propriedade de cor do texto se chama simplesmente `color`.'],
    language: 'css',
    template: c(`
      {{seletor}} {
        {{propriedade}}: #2563eb;
      }
    `),
    blanks: [
      { id: 'seletor', label: 'Seletor', size: 8 },
      { id: 'propriedade', label: 'Propriedade', size: 10 },
    ],
    context: { html: '<h1>DevMaster</h1>\n<p>Aprenda CSS do zero.</p>' },
    environment: 'dom',
    checks: [
      {
        id: 'titulo-azul',
        kind: 'style',
        selector: 'h1',
        property: 'color',
        equals: ['rgb(37, 99, 235)'],
        description: 'O título fica azul (#2563eb)',
        hint: 'Confira se o seletor atinge o `h1` e se a propriedade é a de cor do texto.',
      },
      {
        id: 'paragrafo-intacto',
        kind: 'style',
        selector: 'p',
        property: 'color',
        pattern: '^(?!rgb\\(37, 99, 235\\)$)',
        description: 'O parágrafo mantém a cor original',
        hint: 'O seletor atingiu também o parágrafo. Seletores como `body` ou `*` aplicam a cor a todos os elementos; use um seletor só para o título.',
      },
    ],
    solution: {
      explanation: [
        'O seletor `h1` escolhe os títulos; `color` define a cor do texto.',
        'Outros seletores também resolvem, como `body > h1`: o que importa é atingir só o título.',
      ],
      code: { css: 'h1 {\n  color: #2563eb;\n}' },
    },
  },
  {
    id: 'css-basico-onde-escrever-o-css',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'css-inline-interno-e-externo',
    type: 'multiple-choice',
    difficulty: 'facil',
    title: 'Onde escrever o CSS de um site',
    description: 'A forma de incluir o CSS influencia a manutenção e o desempenho.',
    instructions: ['Escolha a melhor opção para o cenário.'],
    question:
      'Um site com 30 páginas precisa da mesma identidade visual em todas. Qual é a forma mais adequada de incluir o CSS?',
    options: [
      {
        id: 'a',
        text: 'Atributo style em cada elemento',
        feedback:
          'Estilos inline repetem regras em cada elemento e tornam qualquer mudança visual um trabalho enorme.',
      },
      {
        id: 'b',
        text: 'Uma tag <style> com as mesmas regras em cada página',
        feedback:
          'As regras ficariam copiadas 30 vezes; mudar uma cor exigiria editar todos os arquivos.',
      },
      {
        id: 'c',
        text: 'Um arquivo .css externo ligado a todas as páginas com <link>',
        feedback:
          'Isso: uma única fonte de estilos, que o navegador ainda guarda em cache entre as páginas.',
      },
      {
        id: 'd',
        text: 'Regras dentro de comentários no HTML',
        feedback: 'Comentários são ignorados pelo navegador: nenhuma regra seria aplicada.',
      },
    ],
    correctOptionId: 'c',
    solution: {
      explanation: [
        'CSS externo centraliza os estilos e é baixado uma vez, ficando em cache.',
        'CSS interno serve para testes ou páginas isoladas; inline, para casos pontuais.',
      ],
    },
  },
  {
    id: 'css-basico-seletores-tipo-classe-id',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'seletores-de-tipo-classe-e-id',
    type: 'write-code',
    difficulty: 'facil',
    title: 'Tipo, classe e id na prática',
    description:
      'Cada tipo de seletor tem um alcance diferente. Use o mais adequado para cada pedido, sem alterar o HTML.',
    instructions: [
      'Todos os parágrafos: altura de linha 1.6 (seletor de tipo).',
      'Elementos com a classe `destaque`: texto em negrito (seletor de classe).',
      'O cabeçalho com id `topo`: fundo `#101a2c` (seletor de id).',
    ],
    hints: [
      'Seletor de classe começa com ponto (`.destaque`); de id, com cerquilha (`#topo`).',
      'Negrito é `font-weight: bold` (ou 700).',
    ],
    starter: {
      html: c(`
        <header id="topo">
          <h1>Blog DevMaster</h1>
        </header>
        <article>
          <h2>Seletores CSS</h2>
          <p class="destaque">Seletores escolhem os elementos que recebem estilo.</p>
          <p>Existem seletores de tipo, de classe e de id.</p>
          <p class="destaque">A classe pode ser usada em vários elementos.</p>
        </article>
      `),
      css: '/* Escreva suas regras aqui */\n',
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'altura-de-linha',
        kind: 'style',
        selector: 'p',
        property: 'line-height',
        equals: ['25.6px'],
        all: true,
        description: 'Todos os parágrafos têm altura de linha 1.6',
        hint: 'Use o seletor de tipo `p` com `line-height: 1.6` (sem unidade).',
      },
      {
        id: 'destaques-negrito',
        kind: 'style',
        selector: '.destaque',
        property: 'font-weight',
        equals: ['700', '800', '900'],
        all: true,
        description: 'Os dois parágrafos com a classe destaque ficam em negrito',
        hint: 'Crie uma regra `.destaque` com `font-weight: bold`.',
      },
      {
        id: 'comum-normal',
        kind: 'style',
        selector: 'article p:not(.destaque)',
        property: 'font-weight',
        equals: ['400'],
        description: 'O parágrafo sem a classe continua com peso normal',
        hint: 'O negrito deve valer só para a classe, não para todos os parágrafos.',
      },
      {
        id: 'regra-de-classe',
        kind: 'css-rule',
        selectorPattern: '\\.destaque',
        property: 'font-weight',
        description: 'O negrito foi aplicado com um seletor de classe',
        hint: 'Evite seletores como `p:nth-child(1)`: com a classe, novos destaques recebem o estilo automaticamente.',
      },
      {
        id: 'fundo-topo',
        kind: 'style',
        selector: '#topo',
        property: 'background-color',
        equals: ['rgb(16, 26, 44)'],
        description: 'O cabeçalho #topo tem fundo #101a2c',
        hint: 'Use `#topo { background-color: #101a2c; }`.',
      },
    ],
    solution: {
      explanation: [
        'Tipo (`p`) atinge todos os elementos daquele tipo; classe (`.destaque`), os marcados; id (`#topo`), um único elemento.',
        '`line-height` sem unidade é recomendado: ele se ajusta ao tamanho da fonte de cada elemento.',
      ],
      code: {
        css: c(`
          p {
            line-height: 1.6;
          }
          .destaque {
            font-weight: bold;
          }
          #topo {
            background-color: #101a2c;
          }
        `),
      },
    },
  },
  {
    id: 'css-basico-especificidade-verdadeiro-ou-falso',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'cascata-e-especificidade',
    type: 'true-false',
    difficulty: 'medio',
    title: 'Quem vence o conflito?',
    description:
      'Cascata e especificidade decidem qual regra vale quando duas regras disputam a mesma propriedade.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    statements: [
      {
        id: 'id-vence-classe',
        text: 'Uma regra com seletor de id (#menu) vence uma com seletor de classe (.menu), em qualquer ordem no arquivo.',
        answer: true,
        justification:
          'Verdadeiro. A especificidade é comparada antes da ordem, e id é mais específico que classe.',
        hint: 'Reveja a ordem dos critérios: especificidade vem antes da posição no arquivo?',
      },
      {
        id: 'ordem',
        text: 'Entre duas regras com a mesma especificidade, vale a que aparece primeiro.',
        answer: false,
        justification: 'Falso. Com especificidade igual, vence a regra que aparece por último.',
        hint: 'Pense no que acontece ao repetir uma regra mais abaixo no arquivo.',
      },
      {
        id: 'descendente',
        text: 'O seletor .card p é mais específico que p.',
        answer: true,
        justification: 'Verdadeiro. .card p soma uma classe e um tipo; p tem só um tipo.',
        hint: 'Conte classes e tipos em cada seletor.',
      },
      {
        id: 'important',
        text: '!important é a forma recomendada de resolver conflitos no dia a dia.',
        answer: false,
        justification:
          'Falso. !important quebra a cascata e gera uma escalada difícil de manter. Ajustar seletores ou a ordem é o caminho.',
        hint: 'Reveja os cuidados com !important apresentados na aula.',
      },
    ],
    solution: {
      explanation: [
        'Ordem de decisão: origem e importância, especificidade e, por fim, posição no código.',
        'Especificidade: ids > classes, atributos e pseudo-classes > tipos.',
      ],
    },
  },
  {
    id: 'css-basico-cores-e-tipografia',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'tamanho-peso-altura-de-linha-e-alinhamento-do-texto',
    type: 'write-code',
    difficulty: 'medio',
    title: 'Cores e tipografia de um artigo',
    description:
      'Boa tipografia é contraste, tamanho e espaçamento. Aplique as cores do DevMaster e uma tipografia legível a um artigo.',
    instructions: [
      'No `body`: fundo `#080d18`, texto `#f8fafc` e uma família de fontes sem serifa terminando em `sans-serif`.',
      'No `h1`: tamanho `2rem` e texto centralizado.',
      'Nos parágrafos: altura de linha 1.5.',
    ],
    hints: ['`2rem` equivale a duas vezes o tamanho da fonte da raiz (16px por padrão).'],
    starter: {
      html: c(`
        <h1>Tipografia para a web</h1>
        <p>Texto legível tem bom contraste, tamanho confortável e espaço entre as linhas.</p>
        <p>Unidades relativas, como rem, respeitam a preferência de tamanho de quem lê.</p>
      `),
      css: 'body {\n  \n}\n',
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'fundo',
        kind: 'style',
        selector: 'body',
        property: 'background-color',
        equals: ['rgb(8, 13, 24)'],
        description: 'O fundo da página é #080d18',
        hint: 'Use `background-color: #080d18;` no body.',
      },
      {
        id: 'cor-texto',
        kind: 'style',
        selector: 'body',
        property: 'color',
        equals: ['rgb(248, 250, 252)'],
        description: 'O texto é #f8fafc',
        hint: 'Use `color: #f8fafc;` no body: os filhos herdam a cor.',
      },
      {
        id: 'familia',
        kind: 'style',
        selector: 'body',
        property: 'font-family',
        pattern: '(^|,)\\s*sans-serif\\s*$',
        description: 'A família de fontes termina com sans-serif',
        hint: 'Liste fontes e termine com a genérica: `font-family: Arial, Helvetica, sans-serif;`.',
      },
      {
        id: 'tamanho-titulo',
        kind: 'style',
        selector: 'h1',
        property: 'font-size',
        equals: ['32px'],
        description: 'O título tem 2rem (32px)',
        hint: 'Defina `font-size: 2rem;` no h1.',
      },
      {
        id: 'usa-rem',
        kind: 'source',
        file: 'css',
        pattern: 'font-size\\s*:\\s*[\\d.]+rem',
        description: 'O tamanho do título usa a unidade rem',
        hint: 'Prefira `rem` a `px` para fontes: o texto acompanha o tamanho configurado no navegador.',
      },
      {
        id: 'centralizado',
        kind: 'style',
        selector: 'h1',
        property: 'text-align',
        equals: ['center'],
        description: 'O título está centralizado',
        hint: 'Use `text-align: center;` no h1.',
      },
      {
        id: 'altura-linha',
        kind: 'style',
        selector: 'p',
        property: 'line-height',
        equals: ['24px'],
        all: true,
        description: 'Os parágrafos têm altura de linha 1.5',
        hint: 'Use `line-height: 1.5;` nos parágrafos (ou no body, já que a propriedade é herdada).',
      },
    ],
    solution: {
      explanation: [
        'Cor e família de fonte definidas no body são herdadas por todo o texto.',
        'O contraste entre #f8fafc e #080d18 é alto, confortável para leitura.',
      ],
      code: {
        css: c(`
          body {
            background-color: #080d18;
            color: #f8fafc;
            font-family: system-ui, Arial, sans-serif;
          }
          h1 {
            font-size: 2rem;
            text-align: center;
          }
          p {
            line-height: 1.5;
          }
        `),
      },
    },
  },
  {
    id: 'css-basico-box-model-cartao',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'conteudo-padding-border-e-margin',
    type: 'write-code',
    difficulty: 'medio',
    title: 'Box model: um cartão com medidas exatas',
    description:
      'Padding, borda e margem somam espaço ao redor do conteúdo. O cartão deve ocupar exatamente 300px de largura, com borda e espaçamento interno.',
    instructions: [
      'O cartão (`.cartao`) deve ter espaçamento interno de 24px em todos os lados.',
      'Borda de 2px, sólida, na cor `#2563eb`.',
      'Largura total de exatamente 300px, já contando padding e borda.',
      'Margem superior de 32px e o cartão centralizado na horizontal.',
    ],
    hints: [
      'Com `box-sizing: border-box`, a largura declarada já inclui padding e borda.',
      '`margin: 32px auto` define 32px em cima e embaixo e centraliza na horizontal.',
    ],
    starter: {
      html: c(`
        <div class="cartao">
          <h2>Plano gratuito</h2>
          <p>Todos os cursos, exercícios e projetos.</p>
        </div>
      `),
      css: '.cartao {\n  \n}\n',
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'padding',
        kind: 'test',
        code: c(`
          const s = getComputedStyle(document.querySelector('.cartao'));
          for (const lado of ['top', 'right', 'bottom', 'left']) {
            equal(s.getPropertyValue('padding-' + lado), '24px', 'padding-' + lado + ':');
          }
        `),
        description: 'Padding de 24px nos quatro lados',
        hint: 'Use `padding: 24px;`, que vale para os quatro lados.',
      },
      {
        id: 'borda',
        kind: 'test',
        code: c(`
          const s = getComputedStyle(document.querySelector('.cartao'));
          equal(s.borderTopWidth, '2px', 'Espessura:');
          equal(s.borderTopStyle, 'solid', 'Estilo:');
          equal(s.borderTopColor, 'rgb(37, 99, 235)', 'Cor:');
        `),
        description: 'Borda de 2px, sólida, azul #2563eb',
        hint: 'Use a forma abreviada `border: 2px solid #2563eb;`.',
      },
      {
        id: 'largura-total',
        kind: 'test',
        code: c(`
          const largura = document.querySelector('.cartao').getBoundingClientRect().width;
          assert(Math.abs(largura - 300) < 0.5, 'A largura total é ' + largura + 'px.');
        `),
        description: 'A largura total, com padding e borda, é 300px',
        hint: 'Com o box-sizing padrão (content-box), `width: 300px` vira 352px depois de somar padding e borda. Use `box-sizing: border-box` ou desconte os 52px.',
      },
      {
        id: 'margem-topo',
        kind: 'style',
        selector: '.cartao',
        property: 'margin-top',
        equals: ['32px'],
        description: 'Margem superior de 32px',
        hint: 'Defina `margin-top: 32px` ou `margin: 32px auto`.',
      },
      {
        id: 'centralizado',
        kind: 'test',
        code: c(`
          const r = document.querySelector('.cartao').getBoundingClientRect();
          const esquerda = r.left;
          const direita = document.documentElement.clientWidth - r.right;
          assert(Math.abs(esquerda - direita) <= 2, 'Espaço à esquerda: ' + Math.round(esquerda) + 'px; à direita: ' + Math.round(direita) + 'px.');
        `),
        description: 'O cartão está centralizado na horizontal',
        hint: 'Um bloco com largura definida é centralizado com margens laterais automáticas: `margin-left: auto; margin-right: auto`.',
      },
    ],
    solution: {
      explanation: [
        'Com `border-box`, 300px = conteúdo + 2 × 24px de padding + 2 × 2px de borda.',
        'Margens laterais `auto` dividem o espaço livre igualmente, centralizando o bloco.',
      ],
      code: {
        css: c(`
          .cartao {
            box-sizing: border-box;
            width: 300px;
            padding: 24px;
            border: 2px solid #2563eb;
            margin: 32px auto;
          }
        `),
      },
    },
  },
  {
    id: 'css-basico-calculo-da-largura',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'box-sizing-e-o-calculo-de-dimensoes',
    type: 'multiple-choice',
    difficulty: 'medio',
    title: 'Quanto espaço a caixa ocupa?',
    description: 'Calcular dimensões evita layouts que "estouram" sem motivo aparente.',
    instructions: ['Calcule e escolha a largura total.'],
    question:
      'Com o box-sizing padrão (content-box), qual é a largura total ocupada pela caixa abaixo, sem contar margens?',
    code: {
      language: 'css',
      code: '.caixa {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid #2563eb;\n}',
    },
    options: [
      {
        id: 'a',
        text: '200px',
        feedback: 'No content-box, width mede só o conteúdo. Padding e borda ficam por fora.',
      },
      {
        id: 'b',
        text: '240px',
        feedback: 'Você somou o padding dos dois lados, mas faltou a borda.',
      },
      { id: 'c', text: '250px', feedback: 'Correto: 200 + 20 + 20 + 5 + 5 = 250px.' },
      {
        id: 'd',
        text: '225px',
        feedback: 'Padding e borda contam nos dois lados (esquerda e direita).',
      },
    ],
    correctOptionId: 'c',
    solution: {
      explanation: [
        'content-box: largura total = width + padding (esquerdo e direito) + borda (esquerda e direita).',
        'Com `box-sizing: border-box`, a mesma caixa ocuparia exatamente 200px.',
      ],
    },
  },
];
