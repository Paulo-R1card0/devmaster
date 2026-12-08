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
    modality: 'completar',
    difficulty: 'facil',
    title: 'Sua primeira regra CSS',
    description:
      'Uma regra CSS tem seletor, propriedade e valor. Complete a regra para que apenas o título fique azul. Qualquer seletor que atinja só o título é aceito.',
    instructions: [
      'Escolha um seletor que selecione o título `h1`, e não o parágrafo.',
      'Escreva a propriedade que muda a cor do texto.',
    ],
    hints: [
      'A propriedade de cor do texto se chama simplesmente `color`.',
      'O seletor mais simples para escolher todos os títulos de primeiro nível é o próprio nome da tag.',
    ],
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
    modality: 'interpretacao',
    difficulty: 'facil',
    hints: [
      'Imagine que a cor principal do site muda: em quantos lugares você teria de editar em cada opção?',
      'O navegador também guarda em cache arquivos reaproveitados entre páginas.',
    ],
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
    modality: 'construir',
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
    modality: 'interpretacao',
    difficulty: 'medio',
    hints: [
      'A especificidade é comparada antes da ordem: a ordem só desempata regras igualmente específicas.',
      'Conte os seletores: id pesa mais que classe, e classe mais que tag.',
      'Quando há empate, qual regra o navegador leu por último?',
    ],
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
    modality: 'construir',
    difficulty: 'medio',
    title: 'Cores e tipografia de um artigo',
    description:
      'Boa tipografia é contraste, tamanho e espaçamento. Aplique as cores do DevMaster e uma tipografia legível a um artigo.',
    instructions: [
      'No `body`: fundo `#080d18`, texto `#f8fafc` e uma família de fontes sem serifa terminando em `sans-serif`.',
      'No `h1`: tamanho `2rem` e texto centralizado.',
      'Nos parágrafos: altura de linha 1.5.',
    ],
    hints: [
      '`2rem` equivale a duas vezes o tamanho da fonte da raiz (16px por padrão).',
      'Organize o trabalho em três regras, uma para cada seletor pedido: body, h1 e p.',
      'Altura de linha e alinhamento de texto têm propriedades próprias; a lista de fontes termina com a família genérica.',
    ],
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
    modality: 'construir',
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
    modality: 'interpretacao',
    difficulty: 'medio',
    hints: [
      'No content-box, width mede apenas a área de conteúdo.',
      'Padding e borda aparecem dos dois lados: esquerdo e direito.',
      'Some o conteúdo com duas vezes o padding e duas vezes a borda.',
    ],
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
  {
    id: 'css-basico-menu-com-flexbox',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'introducao-ao-flexbox',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Cabeçalho com logo e menu em Flexbox',
    description:
      'O cabeçalho de um site pessoal tem o nome à esquerda e um menu de três links. Hoje os links aparecem um embaixo do outro. Organize o cabeçalho com Flexbox.',
    instructions: [
      'Faça o `header` distribuir o logo e o `nav` nos dois extremos, alinhados verticalmente ao centro.',
      'Coloque os itens do menu lado a lado, com 16px de espaço entre eles, usando `gap`.',
      'Retire os marcadores e o recuo padrão da lista do menu.',
      'Não altere o HTML.',
    ],
    hints: [
      'Há dois contêineres neste layout: um que separa o logo do menu e outro que organiza os links.',
      '`display: flex` vai no pai dos elementos que devem ficar lado a lado. Os itens do menu são os `li`; o pai deles é a `ul`.',
      'Para "nos extremos", procure o valor de `justify-content` que coloca todo o espaço livre entre os itens.',
    ],
    starter: {
      html: c(`
        <header class="topo">
          <a href="/" class="logo">Ana Souza</a>
          <nav>
            <ul class="menu">
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
        </header>
      `),
      css: c(`
        body { margin: 0; font-family: system-ui, sans-serif; }
        .topo { padding: 1rem; background: #e0e7ff; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'header-flex',
        kind: 'style',
        selector: '.topo',
        property: 'display',
        equals: ['flex'],
        description: 'O cabeçalho é um contêiner flex',
        hint: 'Acrescente `display: flex` à regra `.topo`.',
      },
      {
        id: 'extremos',
        kind: 'style',
        selector: '.topo',
        property: 'justify-content',
        equals: ['space-between'],
        description: 'Logo e menu ficam nos extremos do cabeçalho',
        hint: '`justify-content: space-between` coloca o primeiro item no início e o último no fim.',
      },
      {
        id: 'centro',
        kind: 'style',
        selector: '.topo',
        property: 'align-items',
        equals: ['center'],
        description: 'Logo e menu estão alinhados verticalmente ao centro',
        hint: 'No eixo transversal (vertical, em uma linha), o alinhamento é feito com `align-items`.',
      },
      {
        id: 'lado-a-lado',
        kind: 'layout',
        selector: '.menu li',
        arrangement: 'row',
        min: 3,
        description: 'Os itens do menu estão lado a lado',
        hint: 'A `ul.menu` também precisa ser um contêiner flex.',
      },
      {
        id: 'gap',
        kind: 'style',
        selector: '.menu',
        property: 'column-gap',
        equals: ['16px'],
        description: 'Há 16px de espaço entre os itens do menu',
        hint: 'Use `gap: 16px` (ou `1rem`) na `.menu`, em vez de margens nos itens.',
      },
      {
        id: 'sem-marcadores',
        kind: 'style',
        selector: '.menu',
        property: 'list-style-type',
        equals: ['none'],
        description: 'A lista do menu não tem marcadores',
        hint: '`list-style: none` remove os marcadores; `padding: 0` remove o recuo.',
      },
    ],
    solution: {
      explanation: [
        'O `header` é um contêiner flex com dois itens (logo e `nav`): `space-between` os separa e `align-items: center` os alinha.',
        'A `ul` é outro contêiner flex, com `gap` para o espaço entre os links. A estrutura semântica do HTML continua a mesma.',
      ],
      code: {
        css: c(`
          body { margin: 0; font-family: system-ui, sans-serif; }
          .topo {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            background: #e0e7ff;
          }
          .menu {
            display: flex;
            gap: 16px;
            list-style: none;
            margin: 0;
            padding: 0;
          }
        `),
      },
    },
  },
  {
    id: 'css-basico-galeria-em-grid',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'introducao-ao-css-grid',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Da galeria com inline-block para Grid',
    description:
      'A galeria de projetos funciona, mas foi feita com `inline-block` e porcentagens: sobra espaço irregular e, no celular, os cartões ficam estreitos demais. Modifique o CSS para usar Grid, com colunas que se adaptam à largura.',
    instructions: [
      'Transforme `.galeria` em um contêiner grid.',
      'Defina colunas com `repeat(auto-fit, minmax(...))`, com mínimo de 200px.',
      'Use `gap` de 16px no lugar das margens dos cartões.',
      'Remova o `display: inline-block` e a largura em porcentagem dos cartões.',
    ],
    hints: [
      'Em Grid, quem define a largura das colunas é o contêiner, e não os itens.',
      'A função `minmax(mínimo, máximo)` combinada com `auto-fit` deixa o navegador decidir quantas colunas cabem.',
      'Depois de passar o layout para o contêiner, as regras antigas dos cartões passam a atrapalhar.',
    ],
    starter: {
      html: c(`
        <section class="galeria">
          <article class="cartao">Projeto 1</article>
          <article class="cartao">Projeto 2</article>
          <article class="cartao">Projeto 3</article>
          <article class="cartao">Projeto 4</article>
        </section>
      `),
      css: c(`
        .galeria { padding: 1rem; }
        .cartao {
          display: inline-block;
          width: 31%;
          margin: 1%;
          padding: 1rem;
          background: #e0e7ff;
          border-radius: 8px;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'grid',
        kind: 'style',
        selector: '.galeria',
        property: 'display',
        equals: ['grid'],
        description: 'A galeria é um contêiner grid',
        hint: 'Acrescente `display: grid` à `.galeria`.',
      },
      {
        id: 'colunas',
        kind: 'source',
        file: 'css',
        pattern:
          'grid-template-columns:\\s*repeat\\(\\s*auto-(fit|fill)\\s*,\\s*minmax\\(\\s*200px',
        description: 'As colunas usam repeat(auto-fit, minmax(200px, ...))',
        hint: 'Escreva `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));`.',
      },
      {
        id: 'gap',
        kind: 'style',
        selector: '.galeria',
        property: 'row-gap',
        equals: ['16px'],
        description: 'Há 16px de espaço entre os cartões',
        hint: 'Use `gap: 16px` na `.galeria`.',
      },
      {
        id: 'sem-inline-block',
        kind: 'source',
        file: 'css',
        pattern: 'inline-block|width:\\s*31%',
        absent: true,
        description: 'Os cartões não usam mais inline-block nem largura em porcentagem',
        hint: 'Apague `display: inline-block`, `width: 31%` e a margem dos cartões: o grid cuida da distribuição.',
      },
    ],
    solution: {
      explanation: [
        'O contêiner define a grade; `auto-fit` com `minmax(200px, 1fr)` cria quantas colunas de pelo menos 200px couberem.',
        'As regras de layout dos cartões foram removidas: eles só precisam cuidar da aparência.',
      ],
      code: {
        css: c(`
          .galeria {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
            padding: 1rem;
          }
          .cartao {
            padding: 1rem;
            background: #e0e7ff;
            border-radius: 8px;
          }
        `),
      },
    },
  },
  {
    id: 'css-basico-qual-regra-vale',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'media-queries-e-abordagem-mobile-first',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Qual layout aparece em cada tela?',
    description:
      'Prever o efeito de media queries sem abrir o navegador é uma habilidade essencial no design responsivo.',
    instructions: ['Leia o CSS e escolha a alternativa correta.'],
    question:
      'Com o CSS abaixo, quantas colunas a `.lista` tem em uma tela de 700px e em uma de 1100px? (Considere 1rem = 16px.)',
    code: {
      language: 'css',
      code: '.lista { display: grid; grid-template-columns: 1fr; }\n\n@media (min-width: 40rem) {\n  .lista { grid-template-columns: 1fr 1fr; }\n}\n\n@media (min-width: 64rem) {\n  .lista { grid-template-columns: 1fr 1fr 1fr; }\n}',
    },
    options: [
      {
        id: 'a',
        text: '1 coluna em 700px e 2 colunas em 1100px',
        feedback:
          'Converta os pontos de quebra para pixels: 40rem são 640px. Uma tela de 700px já passou desse ponto.',
      },
      {
        id: 'b',
        text: '2 colunas em 700px e 3 colunas em 1100px',
        feedback:
          'Correto: 700px ≥ 640px (40rem) ativa a primeira media query; 1100px ≥ 1024px (64rem) ativa as duas, e a última, que vem depois no arquivo, vence.',
      },
      {
        id: 'c',
        text: '2 colunas nas duas telas',
        feedback:
          'Em 1100px as duas media queries são verdadeiras. Qual delas vence quando as regras têm a mesma especificidade?',
      },
      {
        id: 'd',
        text: '3 colunas nas duas telas',
        feedback: '64rem correspondem a 1024px. Em 700px essa condição ainda é falsa.',
      },
    ],
    correctOptionId: 'b',
    hints: [
      'Comece convertendo cada ponto de quebra de rem para pixels.',
      'Para cada largura de tela, liste quais condições `min-width` são verdadeiras.',
      'Quando várias regras com o mesmo seletor valem, a que aparece por último no arquivo vence.',
    ],
    solution: {
      explanation: [
        'Mobile-first: a base tem 1 coluna; a partir de 640px, 2; a partir de 1024px, 3.',
        'Media queries não aumentam a especificidade: entre regras válidas, decide a ordem no arquivo.',
      ],
    },
  },
  {
    id: 'css-basico-organizar-o-alerta',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'organizacao-e-boas-praticas-de-css',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Organize o CSS sem mudar o resultado',
    description:
      'O alerta de pagamento recusado aparece corretamente, mas o código usa um id, `!important`, a mesma cor repetida e classes com nomes de aparência. Reorganize o HTML e o CSS mantendo exatamente o mesmo resultado visual.',
    instructions: [
      'Declare a cor `#b91c1c` uma única vez, como custom property `--cor-erro` em `:root`, e use `var(--cor-erro)` em todos os lugares.',
      'Troque as classes `caixa-vermelha` e `texto-vermelho` por nomes que digam o papel: `alerta-erro` (a caixa) e `alerta-erro-titulo` (o título).',
      'Estilize a caixa só por classe: remova o seletor `#aviso` e o `!important`.',
      'Separe o CSS em pelo menos duas seções com comentários (por exemplo, variáveis e componentes).',
      'Confira na pré-visualização: o alerta deve continuar idêntico.',
    ],
    hints: [
      'Comece pelas variáveis: crie `:root { --cor-erro: #b91c1c; }` e substitua cada ocorrência da cor.',
      'Ao renomear as classes, altere o HTML e o CSS juntos; depois passe para `.alerta-erro` as declarações que estavam em `#aviso`.',
      'Sem o id, o `!important` deixa de ser necessário: a regra do título já é a única que define a cor dele.',
    ],
    starter: {
      html: c(`
        <div id="aviso" class="caixa-vermelha">
          <h2 class="texto-vermelho">Pagamento recusado</h2>
          <p>Confira os dados do cartão e tente novamente.</p>
        </div>
      `),
      css: c(`
        #aviso { padding: 16px; background-color: #fef2f2; border-left: 4px solid #b91c1c; }
        .caixa-vermelha { border-radius: 4px; }
        .texto-vermelho { color: #b91c1c !important; font-weight: 700; margin: 0 0 8px; }
        p { color: #b91c1c; margin: 0; }
      `),
    },
    editable: ['html', 'css'],
    environment: 'dom',
    checks: [
      {
        id: 'classes',
        kind: 'element',
        selector: '.alerta-erro .alerta-erro-titulo',
        description: 'A caixa usa a classe alerta-erro e o título, alerta-erro-titulo',
        hint: 'Troque `caixa-vermelha` por `alerta-erro` e `texto-vermelho` por `alerta-erro-titulo` no HTML e no CSS.',
      },
      {
        id: 'sem-nomes-de-aparencia',
        kind: 'source',
        file: 'html',
        pattern: 'vermelh|id="aviso"',
        absent: true,
        description: 'O HTML não usa mais nomes de aparência nem o id do alerta',
        hint: 'Remova o atributo `id="aviso"` e as classes com "vermelho" no nome.',
      },
      {
        id: 'variavel',
        kind: 'source',
        file: 'css',
        pattern: '--cor-erro\\s*:\\s*#b91c1c',
        flags: 'i',
        description: 'A cor de erro é declarada como --cor-erro',
        hint: 'Declare `--cor-erro: #b91c1c;` dentro de `:root { }`.',
      },
      {
        id: 'cor-uma-vez',
        kind: 'source',
        file: 'css',
        pattern: '#b91c1c[\\s\\S]*#b91c1c',
        flags: 'i',
        absent: true,
        description: 'O valor #b91c1c aparece uma única vez no CSS',
        hint: 'Nos outros lugares, escreva `var(--cor-erro)` em vez do código da cor.',
      },
      {
        id: 'especificidade-baixa',
        kind: 'source',
        file: 'css',
        pattern: '#aviso|!important|vermelh',
        absent: true,
        description: 'O CSS não usa id, !important nem as classes antigas',
        hint: 'Troque `#aviso` por `.alerta-erro` e apague o `!important`.',
      },
      {
        id: 'secoes',
        kind: 'source',
        file: 'css',
        pattern: '/\\*[\\s\\S]*?\\*/[\\s\\S]*/\\*[\\s\\S]*?\\*/',
        description: 'O CSS tem pelo menos duas seções comentadas',
        hint: 'Escreva comentários como `/* Variáveis */` e `/* Componentes */` antes de cada grupo de regras.',
      },
      {
        id: 'caixa-igual',
        kind: 'style',
        selector: '.alerta-erro',
        property: 'border-left-color',
        equals: ['rgb(185, 28, 28)'],
        description: 'A borda da caixa continua com a cor de erro',
        hint: 'Use `border-left: 4px solid var(--cor-erro)` em `.alerta-erro`.',
      },
      {
        id: 'fundo-igual',
        kind: 'style',
        selector: '.alerta-erro',
        property: 'background-color',
        equals: ['rgb(254, 242, 242)'],
        description: 'O fundo e o espaçamento da caixa não mudaram',
        hint: 'Passe para `.alerta-erro` o `padding` e o `background-color` que estavam em `#aviso`.',
      },
      {
        id: 'titulo-igual',
        kind: 'style',
        selector: '.alerta-erro-titulo',
        property: 'color',
        equals: ['rgb(185, 28, 28)'],
        description: 'O título continua na cor de erro',
        hint: 'Em `.alerta-erro-titulo`, use `color: var(--cor-erro)`.',
      },
      {
        id: 'texto-igual',
        kind: 'style',
        selector: '.alerta-erro p',
        property: 'color',
        equals: ['rgb(185, 28, 28)'],
        description: 'O parágrafo continua na cor de erro',
        hint: 'A regra dos parágrafos também deve usar `var(--cor-erro)`.',
      },
    ],
    solution: {
      explanation: [
        'A cor ficou em um só lugar: mudar o tom de erro passa a exigir uma alteração.',
        'Os nomes descrevem o papel (um alerta de erro), e não a aparência; se a cor mudar, o nome continua verdadeiro.',
        'Sem id e sem `!important`, todas as regras têm especificidade baixa e previsível, e o resultado visual é o mesmo.',
      ],
      code: {
        html: c(`
          <div class="alerta-erro">
            <h2 class="alerta-erro-titulo">Pagamento recusado</h2>
            <p>Confira os dados do cartão e tente novamente.</p>
          </div>
        `),
        css: c(`
          /* Variáveis */
          :root {
            --cor-erro: #b91c1c;
          }

          /* Componentes: alerta de erro */
          .alerta-erro {
            padding: 16px;
            background-color: #fef2f2;
            border-left: 4px solid var(--cor-erro);
            border-radius: 4px;
          }
          .alerta-erro-titulo {
            margin: 0 0 8px;
            color: var(--cor-erro);
            font-weight: 700;
          }
          .alerta-erro p {
            margin: 0;
            color: var(--cor-erro);
          }
        `),
      },
    },
  },
];
