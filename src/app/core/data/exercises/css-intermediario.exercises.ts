import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';
import { EXERCISES_M1_M3 } from './css-intermediario.m1-3.exercises';
import { EXERCISES_M4_M5 } from './css-intermediario.m4-5.exercises';

const course = 'css-intermediario';

export const EXERCISES: readonly Exercise[] = [
  {
    id: 'css-intermediario-eixo-principal',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'eixo-principal-e-eixo-transversal',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'facil',
    title: 'Para onde vai o justify-content?',
    description:
      'Os eixos do Flexbox mudam com a direção. Entender isso evita "chutar" propriedades.',
    instructions: ['Observe o código e responda.'],
    hints: [
      '`justify-content` sempre atua no eixo principal; descubra primeiro qual é o eixo principal deste contêiner.',
      'O eixo principal segue o `flex-direction`: com `column`, ele é vertical.',
    ],
    question: 'Neste contêiner, em que direção justify-content: center centraliza os itens?',
    code: {
      language: 'css',
      code: '.menu {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  height: 400px;\n}',
    },
    options: [
      {
        id: 'a',
        text: 'Na horizontal, sempre',
        feedback: 'justify-content atua no eixo principal, que nem sempre é horizontal.',
      },
      {
        id: 'b',
        text: 'Na vertical, porque o eixo principal agora é a coluna',
        feedback: 'Isso: com flex-direction: column, o eixo principal é vertical.',
      },
      {
        id: 'c',
        text: 'Nas duas direções ao mesmo tempo',
        feedback:
          'Cada propriedade atua em um eixo; para os dois, seria preciso combinar com align-items.',
      },
      {
        id: 'd',
        text: 'Em nenhuma: justify-content não funciona com column',
        feedback: 'Funciona, sim: ele só passa a atuar na vertical.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'justify-content: eixo principal (definido por flex-direction).',
        'align-items: eixo transversal, perpendicular ao principal.',
      ],
    },
  },
  {
    id: 'css-intermediario-quebra-de-linha',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'direcao-quebra-e-ordem-dos-itens',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'facil',
    title: 'Cartões que quebram linha',
    description:
      'Seis cartões de 300px não cabem em uma linha. Sem quebra, eles encolhem ou transbordam. Complete o CSS para que passem para a linha de baixo.',
    instructions: [
      'Transforme a galeria em um contêiner flexível.',
      'Permita que os itens quebrem linha.',
    ],
    hints: [
      'Primeiro o contêiner precisa ser flexível; só então `flex-wrap` tem efeito.',
      'Os valores são `display: flex` e `flex-wrap: wrap` (o padrão é `nowrap`).',
    ],
    language: 'css',
    template: c(`
      .galeria {
        display: {{display}};
        flex-wrap: {{quebra}};
        gap: 16px;
      }
      .galeria > div {
        flex: 0 0 300px;
        padding: 24px;
        background: #101a2c;
      }
    `),
    blanks: [
      { id: 'display', label: 'Valor de display', size: 6 },
      { id: 'quebra', label: 'Valor de flex-wrap', size: 6 },
    ],
    context: {
      html: c(`
        <div class="galeria">
          <div>HTML</div><div>CSS</div><div>JavaScript</div>
          <div>Acessibilidade</div><div>Git</div><div>Performance</div>
        </div>
      `),
    },
    environment: 'dom',
    checks: [
      {
        id: 'flex',
        kind: 'style',
        selector: '.galeria',
        property: 'display',
        equals: ['flex'],
        description: 'A galeria é um contêiner flex',
        hint: 'O valor de display que ativa o Flexbox é `flex`.',
      },
      {
        id: 'quebra',
        kind: 'test',
        code: c(`
          const itens = document.querySelectorAll('.galeria > div');
          const primeiro = itens[0].getBoundingClientRect();
          const ultimo = itens[itens.length - 1].getBoundingClientRect();
          assert(ultimo.top > primeiro.top, 'Todos os cartões continuam na mesma linha.');
        `),
        description: 'Os cartões passam para novas linhas',
        hint: 'O valor de flex-wrap que permite a quebra é `wrap` (o padrão, `nowrap`, mantém tudo em uma linha).',
      },
      {
        id: 'sem-transbordar',
        kind: 'test',
        code: c(`
          const galeria = document.querySelector('.galeria');
          assert(galeria.scrollWidth <= galeria.clientWidth + 1, 'Os cartões transbordam a largura da galeria.');
        `),
        description: 'Nenhum cartão transborda a galeria',
        hint: 'Com a quebra ativada, os cartões que não cabem vão para a próxima linha em vez de vazar.',
      },
    ],
    solution: {
      explanation: [
        '`display: flex` cria o contêiner; `flex-wrap: wrap` permite várias linhas.',
        'Como os cartões têm `flex: 0 0 300px`, eles não encolhem: sem wrap, transbordariam.',
      ],
      code: { css: '.galeria {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}' },
    },
  },
  {
    id: 'css-intermediario-cabecalho-flex',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'alinhamento-com-justify-content-e-align-items',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Cabeçalho com logo e menu',
    description:
      'Um dos usos mais comuns do Flexbox: logo de um lado, menu do outro, tudo alinhado no centro vertical.',
    instructions: [
      'No `header`: Flexbox, logo e menu nas extremidades e alinhamento vertical centralizado.',
      'Na lista do menu: itens lado a lado, com 16px de espaço entre eles (`gap`) e sem marcadores.',
    ],
    hints: [
      'Para empurrar os itens às extremidades, use `justify-content: space-between`.',
      '`list-style: none` remove os marcadores da lista.',
    ],
    starter: {
      html: c(`
        <header>
          <a class="logo" href="#">DevMaster</a>
          <nav>
            <ul>
              <li><a href="#">Cursos</a></li>
              <li><a href="#">Trilhas</a></li>
              <li><a href="#">Sobre</a></li>
            </ul>
          </nav>
        </header>
      `),
      css: c(`
        header {
          padding: 16px 24px;
          background: #101a2c;
        }
        .logo {
          font-size: 1.5rem;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'header-flex',
        kind: 'style',
        selector: 'header',
        property: 'display',
        equals: ['flex'],
        description: 'O header usa Flexbox',
        hint: 'Adicione `display: flex` ao header.',
      },
      {
        id: 'extremidades',
        kind: 'test',
        code: c(`
          const header = document.querySelector('header').getBoundingClientRect();
          const logo = document.querySelector('.logo').getBoundingClientRect();
          const nav = document.querySelector('nav').getBoundingClientRect();
          assert(Math.abs(logo.top - nav.top) < logo.height + nav.height, 'O logo e o menu não estão na mesma linha.');
          assert(header.right - nav.right <= 25, 'O menu não está encostado no lado direito.');
          assert(logo.left - header.left <= 25, 'O logo não está do lado esquerdo.');
        `),
        description: 'Logo à esquerda e menu à direita, na mesma linha',
        hint: 'Use `justify-content: space-between` no header para distribuir o espaço entre os dois.',
      },
      {
        id: 'alinhamento',
        kind: 'style',
        selector: 'header',
        property: 'align-items',
        equals: ['center'],
        description: 'Os itens do header estão centralizados na vertical',
        hint: 'O eixo transversal (vertical, neste caso) é controlado por `align-items: center`.',
      },
      {
        id: 'menu-em-linha',
        kind: 'layout',
        selector: 'nav li',
        arrangement: 'row',
        min: 3,
        description: 'Os itens do menu estão lado a lado',
        hint: 'A `ul` também precisa ser um contêiner flex: `nav ul { display: flex; }`.',
      },
      {
        id: 'gap',
        kind: 'style',
        selector: 'nav ul',
        property: 'column-gap',
        equals: ['16px'],
        description: 'O espaço entre os itens do menu é de 16px (gap)',
        hint: 'Use `gap: 16px` na `ul`: o espaço fica só entre os itens, sem sobrar nas pontas.',
      },
      {
        id: 'sem-marcadores',
        kind: 'style',
        selector: 'nav ul',
        property: 'list-style-type',
        equals: ['none'],
        description: 'A lista do menu não tem marcadores',
        hint: 'Adicione `list-style: none` à `ul`.',
      },
    ],
    solution: {
      explanation: [
        'O header é um contêiner flex com dois filhos: o logo e o nav.',
        '`space-between` envia o primeiro filho ao início e o último ao fim; `align-items: center` alinha na vertical.',
        'A lista é um segundo contêiner flex, aninhado.',
      ],
      code: {
        css: c(`
          header {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          nav ul {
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
    id: 'css-intermediario-cartao-de-perfil',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'padroes-de-componentes-com-flexbox',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'medio',
    title: 'Desafio: cartão de perfil',
    description:
      'Construa um componente de cartão de perfil: avatar redondo ao lado do nome e da função, alinhados verticalmente.',
    instructions: [
      'Crie um elemento com a classe `perfil` contendo o avatar e um bloco de texto com o nome em um `h2` e a função em um `p`.',
      'O avatar (um `img` ou elemento com a classe `avatar`) deve medir 64px × 64px e ser redondo.',
      'O avatar e o texto ficam lado a lado, centralizados na vertical, com pelo menos 12px de espaço entre eles.',
    ],
    hints: [
      'Um quadrado com `border-radius: 50%` vira um círculo.',
      'Agrupe nome e função em uma `div`, para que o Flexbox trate os dois como um item.',
    ],
    starter: {
      html: c(`
        <div class="perfil">
          <img class="avatar" alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%232563eb'/%3E%3Ccircle cx='32' cy='26' r='12' fill='%23f8fafc'/%3E%3Cpath d='M12 60c4-14 36-14 40 0' fill='%23f8fafc'/%3E%3C/svg%3E">
          <!-- Adicione o nome (h2) e a função (p) -->
        </div>
      `),
      css: c(`
        body {
          font-family: system-ui, sans-serif;
          background: #080d18;
          color: #f8fafc;
        }
        .perfil {
          padding: 16px;
          background: #101a2c;
          border-radius: 12px;
        }
      `),
    },
    editable: ['html', 'css'],
    environment: 'dom',
    checks: [
      {
        id: 'estrutura',
        kind: 'test',
        code: c(`
          const perfil = document.querySelector('.perfil');
          assert(perfil, 'Não encontrei o elemento .perfil.');
          assert(perfil.querySelector('h2') && perfil.querySelector('h2').textContent.trim(), 'Falta o nome em um h2.');
          assert(perfil.querySelector('p') && perfil.querySelector('p').textContent.trim(), 'Falta a função em um p.');
        `),
        description: 'O cartão tem nome (h2) e função (p)',
        hint: 'Dentro de `.perfil`, depois do avatar, crie uma `div` com o `h2` e o `p`.',
      },
      {
        id: 'flex',
        kind: 'style',
        selector: '.perfil',
        property: 'display',
        equals: ['flex', 'inline-flex'],
        description: 'O cartão usa Flexbox',
        hint: 'Aplique `display: flex` ao `.perfil`.',
      },
      {
        id: 'lado-a-lado',
        kind: 'layout',
        selector: '.perfil > *',
        arrangement: 'row',
        min: 2,
        description: 'Avatar e texto ficam lado a lado',
        hint: 'O `.perfil` deve ter dois filhos diretos: o avatar e o bloco de texto.',
      },
      {
        id: 'centralizado',
        kind: 'style',
        selector: '.perfil',
        property: 'align-items',
        equals: ['center'],
        description: 'Os itens estão centralizados na vertical',
        hint: 'Use `align-items: center` no `.perfil`.',
      },
      {
        id: 'avatar',
        kind: 'test',
        code: c(`
          const avatar = document.querySelector('.perfil .avatar, .perfil img');
          assert(avatar, 'Não encontrei o avatar.');
          const r = avatar.getBoundingClientRect();
          assert(Math.round(r.width) === 64 && Math.round(r.height) === 64, 'O avatar mede ' + Math.round(r.width) + ' × ' + Math.round(r.height) + 'px.');
          const raio = getComputedStyle(avatar).borderTopLeftRadius;
          assert(raio === '50%' || parseFloat(raio) >= 32, 'O avatar não está redondo (border-radius: ' + raio + ').');
        `),
        description: 'O avatar tem 64px × 64px e é redondo',
        hint: 'Defina `width: 64px; height: 64px; border-radius: 50%;` no avatar. Se ele estiver encolhendo, adicione `flex-shrink: 0`.',
      },
      {
        id: 'espaco',
        kind: 'test',
        code: c(`
          const filhos = document.querySelector('.perfil').children;
          const distancia = filhos[1].getBoundingClientRect().left - filhos[0].getBoundingClientRect().right;
          assert(distancia >= 12, 'O espaço entre o avatar e o texto é de ' + Math.round(distancia) + 'px.');
        `),
        description: 'Há pelo menos 12px entre o avatar e o texto',
        hint: 'Use `gap: 16px` no `.perfil`.',
      },
    ],
    solution: {
      explanation: [
        'O Flexbox coloca avatar e texto lado a lado; `align-items: center` alinha o avatar ao meio do bloco de texto.',
        '`flex-shrink: 0` impede que o avatar seja espremido quando o nome é longo.',
      ],
      code: {
        html: c(`
          <div class="perfil">
            <img class="avatar" src="..." alt="">
            <div>
              <h2>Ana Souza</h2>
              <p>Desenvolvedora front-end</p>
            </div>
          </div>
        `),
        css: c(`
          .perfil {
            display: flex;
            align-items: center;
            gap: 16px;
          }
          .avatar {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            flex-shrink: 0;
          }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-galeria-grid',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'colunas-linhas-e-a-unidade-fr',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Galeria em grade de três colunas',
    description:
      'Grid é a ferramenta para layouts em duas dimensões. Crie uma galeria com colunas iguais que se dividem o espaço disponível.',
    instructions: [
      'Transforme `.galeria` em um contêiner Grid.',
      'Crie três colunas de larguras iguais usando a unidade `fr`.',
      'Defina 16px de espaço entre linhas e colunas.',
    ],
    hints: [
      'A grade nasce com `display: grid`; as colunas são definidas em `grid-template-columns`.',
      '`repeat(3, 1fr)` é uma forma curta de escrever `1fr 1fr 1fr`.',
      'O espaço entre linhas e colunas é o `gap`.',
    ],
    starter: {
      html: c(`
        <div class="galeria">
          <div>1</div><div>2</div><div>3</div>
          <div>4</div><div>5</div><div>6</div>
        </div>
      `),
      css: c(`
        .galeria > div {
          padding: 32px;
          background: #101a2c;
          color: #f8fafc;
          text-align: center;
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
        equals: ['grid', 'inline-grid'],
        description: 'A galeria é um contêiner Grid',
        hint: 'Use `display: grid` na `.galeria`.',
      },
      {
        id: 'tres-colunas-iguais',
        kind: 'test',
        code: c(`
          const colunas = getComputedStyle(document.querySelector('.galeria')).gridTemplateColumns.split(' ').map(parseFloat);
          equal(colunas.length, 3, 'Quantidade de colunas:');
          assert(Math.max(...colunas) - Math.min(...colunas) < 1, 'As colunas não têm a mesma largura: ' + colunas.join(', ') + '.');
        `),
        description: 'Há três colunas de mesma largura',
        hint: 'Defina `grid-template-columns: repeat(3, 1fr)`.',
      },
      {
        id: 'usa-fr',
        kind: 'source',
        file: 'css',
        pattern: 'grid-template-columns\\s*:[^;]*\\dfr\\b',
        description: 'As colunas usam a unidade fr',
        hint: 'A unidade `fr` divide o espaço livre em frações, sem cálculos com porcentagem.',
      },
      {
        id: 'espacamento',
        kind: 'test',
        code: c(`
          const s = getComputedStyle(document.querySelector('.galeria'));
          equal(s.columnGap, '16px', 'Espaço entre colunas:');
          equal(s.rowGap, '16px', 'Espaço entre linhas:');
        `),
        description: 'Há 16px entre linhas e colunas',
        hint: 'Use `gap: 16px`, que vale para linhas e colunas.',
      },
      {
        id: 'primeira-linha',
        kind: 'layout',
        selector: '.galeria > div:nth-child(-n + 3)',
        arrangement: 'row',
        min: 3,
        description: 'Os três primeiros itens ocupam a mesma linha',
        hint: 'Com três colunas, os itens 1, 2 e 3 formam a primeira linha automaticamente.',
      },
    ],
    solution: {
      explanation: [
        '`1fr` representa uma fração do espaço livre; três colunas `1fr` ficam iguais.',
        '`gap` cria o espaçamento sem margens extras nos itens.',
      ],
      code: {
        css: '.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}',
      },
    },
  },
  {
    id: 'css-intermediario-grid-automatico-verdadeiro-ou-falso',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'grades-automaticas-com-repeat-auto-fit-e-minmax',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'repeat, auto-fit e minmax',
    description:
      'Analise a regra `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` em uma área de 700px, sem gap.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    hints: [
      'Calcule quantas colunas de pelo menos 200px cabem em 700px e quanto sobra para dividir.',
      'A diferença entre `auto-fit` e `auto-fill` só aparece quando há menos itens do que colunas possíveis.',
    ],
    statements: [
      {
        id: 'colunas-700',
        text: 'Em 700px cabem três colunas, cada uma com cerca de 233px.',
        answer: true,
        justification:
          'Verdadeiro. Cabem três colunas de no mínimo 200px (600px); a sobra é dividida igualmente pelo 1fr.',
        hint: 'Quantas colunas de 200px cabem em 700px? O que o 1fr faz com a sobra?',
      },
      {
        id: 'sem-media-query',
        text: 'Essa regra cria um layout responsivo sem precisar de media queries.',
        answer: true,
        justification:
          'Verdadeiro. O número de colunas se ajusta à largura disponível automaticamente.',
        hint: 'Pense no que acontece com o número de colunas quando a área diminui.',
      },
      {
        id: 'menor-200',
        text: 'Em uma área de 150px, as colunas encolhem para 150px sem transbordar.',
        answer: false,
        justification:
          'Falso. O mínimo do minmax é 200px: em 150px, a única coluna mantém 200px e transborda. Use `minmax(min(200px, 100%), 1fr)` para evitar isso.',
        hint: 'Reveja o papel do primeiro valor do minmax.',
      },
      {
        id: 'fit-fill',
        text: 'auto-fit e auto-fill sempre produzem exatamente o mesmo resultado.',
        answer: false,
        justification:
          'Falso. Com poucos itens, auto-fill mantém trilhas vazias, enquanto auto-fit as colapsa e deixa os itens ocuparem o espaço.',
        hint: 'Imagine apenas dois itens em uma área muito larga.',
      },
    ],
    solution: {
      explanation: [
        'repeat(auto-fit, ...) cria quantas colunas couberem; minmax define o mínimo e o máximo de cada uma.',
        'A diferença entre auto-fit e auto-fill aparece quando sobram trilhas vazias.',
      ],
    },
  },
  ...EXERCISES_M1_M3,
  ...EXERCISES_M4_M5,
];
