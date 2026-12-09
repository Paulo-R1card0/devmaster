import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';
import { MODULE_2 } from './css-intermediario.m2.lessons';
import { MODULE_3 } from './css-intermediario.m3.lessons';
import { MODULE_4 } from './css-intermediario.m4.lessons';
import { MODULE_5 } from './css-intermediario.m5.lessons';

// CSS Intermediário — Módulo 1: Flexbox

const FLEX_GUIDE = `${MDN}/Web/CSS/Guides/Flexible_box_layout`;

const MODULE_1: CourseLessonContent = {
  'eixo-principal-e-eixo-transversal': {
    introduction: [
      'No CSS Básico (aula 5.1) você usou o Flexbox para colocar itens lado a lado, alinhá-los e quebrar linhas. Este módulo aprofunda o modelo: em vez de testar valores até "dar certo", você vai **prever** o resultado. E a previsão começa pelos dois eixos e pelo que os itens fazem **antes** de você escrever qualquer propriedade além de `display: flex`.',
      'Esse comportamento padrão explica a maior parte das surpresas com Flexbox: cartões que esticam, textos que não quebram e campos que empurram a página para os lados.',
    ],
    objectives: [
      'Diferenciar contêiner flexível de itens flexíveis e o eixo principal do transversal',
      'Prever o comportamento padrão dos itens: esticamento, encolhimento e largura mínima automática',
      'Diagnosticar transbordamentos causados por `min-width: auto` e corrigi-los com `min-width: 0`',
      'Inspecionar contêineres flexíveis com as ferramentas do DevTools',
    ],
    priorKnowledge: [
      'Introdução ao Flexbox: contêiner, itens, `gap`, `justify-content`, `align-items` e `flex-wrap` (CSS Básico, aula 5.1).',
      'Box model, `display` e diferença entre elementos de bloco e em linha (CSS Básico, módulo 4).',
    ],
    body: [
      { type: 'heading', text: 'Contêiner e itens' },
      {
        type: 'paragraph',
        text: 'O Flexbox atua em dois níveis. Ao aplicar `display: flex` em um elemento, ele se torna um **contêiner flexível**, e seus **filhos diretos** se tornam **itens flexíveis**. Netos não são afetados.',
      },
      {
        type: 'code',
        sample: html(
          `
          <nav class="menu">
            <a href="/">Início</a>
            <a href="/cursos">Cursos</a>
            <a href="/trilhas">Trilhas</a>
          </nav>
          `,
        ),
      },
      {
        type: 'code',
        sample: css(
          `
          .menu {
            display: flex;
            gap: 24px;
          }
          `,
        ),
        explanation: [
          'Sem Flexbox, links ficam lado a lado por serem elementos de linha, mas sem controle de espaço e alinhamento.',
          'Com `display: flex`, os três links viram itens flexíveis, organizados em linha.',
          '`gap` define o espaço **entre** os itens, sem criar espaço nas pontas.',
        ],
      },
      { type: 'heading', text: 'Os dois eixos' },
      {
        type: 'list',
        items: [
          'O **eixo principal** (main axis) é a direção em que os itens são colocados, um após o outro. Por padrão, é horizontal, da esquerda para a direita.',
          'O **eixo transversal** (cross axis) é perpendicular ao principal. Por padrão, é vertical, de cima para baixo.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Os eixos não são fixos: a propriedade `flex-direction`, que você verá na próxima aula, pode girá-los. Com `flex-direction: column`, o eixo principal passa a ser vertical e o transversal, horizontal. Por isso, em vez de pensar em "horizontal e vertical", o Flexbox pensa em "principal e transversal", e cada propriedade de alinhamento atua em um eixo específico:',
      },
      {
        type: 'list',
        items: [
          '`justify-content` distribui os itens ao longo do **eixo principal**.',
          '`align-items` alinha os itens no **eixo transversal**.',
        ],
      },
      { type: 'heading', text: 'O comportamento padrão' },
      {
        type: 'paragraph',
        text: 'Só de aplicar `display: flex`, os itens já ganham estes comportamentos, que explicam muitos resultados "inesperados":',
      },
      {
        type: 'list',
        items: [
          'Ficam em uma única linha (`flex-wrap: nowrap`), mesmo que não caibam.',
          'Começam no início do eixo principal (`justify-content: flex-start`).',
          'Esticam até ocupar a altura do contêiner no eixo transversal (`align-items: stretch`).',
          'Têm a largura do próprio conteúdo e podem encolher se faltar espaço, mas não crescem para ocupar a sobra.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          .cartoes {
            display: flex;
            gap: 16px;
          }

          .cartao {
            padding: 16px;
            border: 1px solid #cbd5e1;
          }
          `,
        ),
        explanation: [
          'Se um cartão tiver mais texto, todos ficam com a mesma altura: é o `align-items: stretch` em ação.',
          'Esse comportamento, que antes exigia truques, é uma das grandes vantagens do Flexbox para linhas de cartões.',
        ],
      },
      { type: 'heading', text: 'A largura mínima automática' },
      {
        type: 'paragraph',
        text: 'Itens flexíveis têm `min-width: auto` por padrão: eles encolhem, mas **não abaixo da largura mínima do seu conteúdo**. Para um texto, essa largura é a da palavra mais longa; para um `input`, é a largura padrão do campo; para uma `pre`, é a linha de código inteira. Quando o conteúdo mínimo é grande, o item se recusa a encolher e o contêiner transborda.',
      },
      {
        type: 'comparison',
        title: 'Item com um endereço longo ao lado de um ícone',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
              .contato { display: flex; gap: 8px; }
              body { overflow-x: hidden; }
              `,
            ),
            comment:
              'O endereço longo impede o item de encolher e causa rolagem horizontal, que foi escondida no `body`: o fim do endereço fica cortado e inalcançável.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
              .contato { display: flex; gap: 8px; }
              .contato__texto { overflow-wrap: anywhere; }
              `,
            ),
            comment:
              'Em textos, permitir a quebra em qualquer ponto reduz a largura mínima do conteúdo, e o item passa a encolher.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
              .contato { display: flex; gap: 8px; }
              .contato__texto {
                min-width: 0;
                overflow-wrap: anywhere;
              }
              `,
            ),
            comment:
              '`min-width: 0` libera o item de qualquer conteúdo mínimo (texto, campos, código) e `overflow-wrap` decide como o texto se acomoda. A combinação funciona também quando o conteúdo do item muda.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Flexbox é unidimensional: ele controla uma direção por vez. Quando você precisa alinhar elementos em linhas **e** colunas ao mesmo tempo, como em uma galeria com colunas alinhadas, o CSS Grid (módulo 2) é a ferramenta indicada.',
      },
      {
        type: 'example',
        title: 'Visualizando os eixos no DevTools',
        text: 'No Chrome e no Firefox, elementos com `display: flex` ganham um selo **flex** no painel Elements. Clique nele para desenhar sobre a página o contorno do contêiner, os itens e os espaços. No painel Styles, ao lado de `display: flex`, um ícone abre o editor visual de Flexbox, onde você pode testar valores de alinhamento clicando em diagramas.',
      },
      {
        type: 'practice',
        title: 'Prevendo o comportamento padrão',
        text: 'Antes de abrir o navegador, escreva o que você espera ver. Depois confira.',
        steps: [
          'Monte a marcação abaixo e aplique `display: flex` à `.barra`, com uma altura de `120px` e uma borda para enxergar o contêiner.',
          'Preveja: os itens ficam lado a lado ou empilhados? Em que posição horizontal? Qual altura?',
          'Abra o DevTools, clique no selo **flex** ao lado da `.barra` e observe a sobreposição.',
          'Aplique `display: flex` também ao primeiro `<li>` e verifique o que muda no `<a>` dentro dele.',
        ],
        sample: html(
          `
        <ul class="barra">
          <li><a href="#">Início</a></li>
          <li><a href="#">Cursos</a></li>
          <li><a href="#">Contato</a></li>
        </ul>
      `,
        ),
        expected:
          'Os itens ficam lado a lado, no início do eixo principal, e se esticam até a altura do contêiner (`align-items: stretch`). A sobreposição mostra os itens e os espaços. O `display: flex` no `<li>` torna esse item um contêiner para o `<a>`, mas não afeta os outros itens da barra.',
        hint: 'Só os filhos diretos de um contêiner flexível são itens flexíveis.',
      },
    ],
    mistakes: [
      {
        title: 'Aplicar `display: flex` no item em vez do contêiner',
        description:
          'Para organizar três cartões lado a lado, o `display: flex` vai no **pai** dos cartões. Aplicá-lo em cada cartão organiza o conteúdo interno de cada um, não os cartões entre si.',
      },
      {
        title: 'Esperar que netos também sejam afetados',
        description:
          'Somente os filhos diretos viram itens flexíveis. Se existe um elemento intermediário envolvendo os itens, ele é o único item do contêiner.',
        sample: html(
          `<div class="menu">  <!-- display: flex -->\n  <ul>              <!-- único item flexível -->\n    <li>...</li>    <!-- não é item flexível -->\n  </ul>\n</div>`,
        ),
      },
      {
        title: 'Usar margens para separar itens',
        description:
          'Margens em todos os itens criam espaço extra na ponta e exigem regras para "o último item". `gap` resolve o espaçamento entre itens de forma limpa.',
      },
    ],
    summary: [
      '`display: flex` transforma o elemento em contêiner e seus filhos diretos em itens flexíveis.',
      'O eixo principal segue a direção dos itens; o transversal é perpendicular a ele.',
      '`justify-content` atua no eixo principal e `align-items` no transversal.',
      'Por padrão, os itens ficam em uma linha, no início, esticados na altura do contêiner.',
    ],
    reflection: [
      {
        question:
          'Por que é útil pensar em "eixo principal" e "eixo transversal" em vez de "horizontal" e "vertical"?',
        answer:
          'Porque os eixos acompanham a direção do contêiner. Com `flex-direction: column`, o eixo principal passa a ser vertical. Pensar em eixos permite usar as mesmas propriedades de alinhamento em qualquer direção, sem decorar casos.',
      },
      {
        question: 'Por que `gap` é preferível a margens para separar itens flexíveis?',
        answer:
          'Porque `gap` cria espaço apenas entre os itens, nunca nas bordas do contêiner, e continua correto quando a ordem ou o número de itens muda. Com margens, é preciso remover a do último item e cuidar das quebras de linha.',
      },
    ],
    glossary: [
      {
        term: 'Contêiner flexível',
        definition: 'Elemento com `display: flex` ou `inline-flex`.',
      },
      {
        term: 'Item flexível',
        definition: 'Filho direto de um contêiner flexível.',
      },
      {
        term: 'Eixo principal',
        definition: 'Direção em que os itens são dispostos, definida por `flex-direction`.',
      },
      {
        term: 'Eixo transversal',
        definition: 'Direção perpendicular ao eixo principal.',
      },
      {
        term: '`gap`',
        definition: 'Propriedade que define o espaço entre os itens do contêiner.',
      },
    ],
    nextStep:
      'A próxima aula mostra como girar o eixo principal, permitir quebras de linha e mudar a ordem visual dos itens.',
    selfCheck: [
      {
        question: 'Em qual elemento se aplica `display: flex`: no contêiner ou nos itens?',
        answer: 'No contêiner.',
      },
      {
        question: 'Com `flex-direction: row`, qual é o eixo transversal?',
        answer: 'O vertical.',
      },
      {
        question: 'Qual é o valor padrão de `align-items`?',
        answer: '`stretch`, que estica os itens no eixo transversal.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Basic concepts of flexbox',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Basic_concepts`,
      },
      {
        title: 'A Complete Guide to Flexbox',
        source: 'CSS-Tricks (em inglês)',
        url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
      },
      {
        title: 'Flexbox',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/css/flexbox',
      },
    ],
  },

  'direcao-quebra-e-ordem-dos-itens': {
    introduction: [
      'Na aula anterior os itens sempre ficaram em linha, um ao lado do outro, sem quebrar. Agora você vai controlar **para onde** os itens fluem, **se** eles podem quebrar em novas linhas e **em que ordem** aparecem.',
      'Essas três decisões resolvem situações comuns: um menu que vira coluna no celular, uma lista de etiquetas que quebra linha quando não cabe e um elemento que precisa aparecer em outra posição em telas pequenas.',
    ],
    objectives: [
      'Mudar a direção do eixo principal com `flex-direction`',
      'Permitir a quebra de linha com `flex-wrap`',
      'Usar o atalho `flex-flow`',
      'Reordenar itens com `order` sem prejudicar a acessibilidade',
    ],
    priorKnowledge: [
      'Contêiner, itens e os dois eixos do Flexbox (aula 1.1).',
      '`flex-wrap` e `flex-direction` em sua forma básica (CSS Básico, aula 5.1).',
    ],
    body: [
      { type: 'heading', text: '`flex-direction`: girando o eixo principal' },
      {
        type: 'list',
        items: [
          '`row` (padrão): em linha, no sentido do texto.',
          '`row-reverse`: em linha, no sentido inverso.',
          '`column`: em coluna, de cima para baixo.',
          '`column-reverse`: em coluna, de baixo para cima.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          .menu {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          @media (min-width: 768px) {
            .menu {
              flex-direction: row;
              gap: 24px;
            }
          }
          `,
        ),
        explanation: [
          'No celular, os links ficam empilhados; a partir de 768px, ficam lado a lado.',
          'Ao trocar para `column`, os eixos giram: `justify-content` passa a atuar na vertical e `align-items` na horizontal.',
          'A regra `@media` aplica estilos só a partir de certa largura. Você vai estudá-la a fundo no módulo de design responsivo.',
        ],
      },
      { type: 'heading', text: '`flex-wrap`: permitindo novas linhas' },
      {
        type: 'paragraph',
        text: 'Por padrão (`nowrap`), os itens se espremem em uma única linha e, se não couberem nem encolhendo, transbordam o contêiner. Com `flex-wrap: wrap`, os itens que não cabem passam para a linha seguinte.',
      },
      {
        type: 'code',
        sample: html(
          `
          <ul class="tags">
            <li>HTML</li>
            <li>CSS</li>
            <li>Flexbox</li>
            <li>Acessibilidade</li>
            <li>Responsividade</li>
          </ul>
          `,
        ),
      },
      {
        type: 'code',
        sample: css(
          `
          .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            padding: 0;
            list-style: none;
          }

          .tags li {
            padding: 4px 12px;
            border-radius: 999px;
            background: #dbeafe;
          }
          `,
        ),
        explanation: [
          'Em telas estreitas, as etiquetas quebram linha em vez de criar rolagem horizontal.',
          '`gap` vale tanto entre itens da mesma linha quanto entre as linhas.',
          'Cada nova linha funciona como um pequeno eixo principal próprio.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O atalho `flex-flow` combina as duas propriedades em uma declaração: `flex-flow: row wrap;` equivale a `flex-direction: row;` mais `flex-wrap: wrap;`.',
      },
      { type: 'heading', text: '`order`: mudando a posição visual' },
      {
        type: 'paragraph',
        text: 'Todos os itens começam com `order: 0` e aparecem na ordem do HTML. Itens com valor menor aparecem antes; com valor maior, depois. Em caso de empate, vale a ordem do HTML.',
      },
      {
        type: 'code',
        sample: css(
          `
          /* No celular, a imagem do produto aparece antes do texto */
          .produto {
            display: flex;
            flex-direction: column;
          }

          .produto__imagem {
            order: -1;
          }
          `,
        ),
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Ordem visual e ordem de leitura',
        text: '`order` e as direções `-reverse` mudam só a aparência. Leitores de tela e a navegação por `Tab` continuam seguindo a ordem do HTML. Se você inverter a posição de links ou botões, o foco do teclado vai "pular" pela tela. Use `order` apenas para conteúdo não interativo e, quando a ordem lógica mudar, altere o HTML.',
      },
      {
        type: 'example',
        title: 'Rodapé responsivo',
        text: 'Um rodapé com três grupos de links que ficam empilhados no celular e lado a lado em telas maiores, quebrando linha quando necessário.',
        sample: css(
          `
          .rodape {
            display: flex;
            flex-flow: column;
            gap: 32px;
          }

          @media (min-width: 640px) {
            .rodape {
              flex-flow: row wrap;
            }
          }
          `,
        ),
        explanation: [
          'No celular, a direção `column` empilha os grupos.',
          'A partir de 640px, `row wrap` coloca os grupos lado a lado e permite que um deles desça se não houver espaço.',
        ],
      },
      {
        type: 'comparison',
        title: 'Botões "Cancelar" e "Confirmar" de uma janela',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(
              `
              <div class="acoes" style="display: flex; flex-direction: row-reverse">
                <button>Confirmar</button>
                <button>Cancelar</button>
              </div>
              `,
            ),
            comment:
              'Visualmente "Cancelar" aparece primeiro, mas o Tab passa por "Confirmar" antes: a ordem de foco contradiz a ordem visual.',
          },
          {
            verdict: 'correta',
            sample: html(
              `
              <div class="acoes" style="display: flex; gap: 8px">
                <button>Cancelar</button>
                <button>Confirmar</button>
              </div>
              `,
            ),
            comment:
              'A ordem do HTML é a ordem visual e de foco. Os botões ficam encostados à esquerda.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
              .acoes {
                display: flex;
                flex-wrap: wrap;
                justify-content: flex-end;
                gap: 8px;
              }
              `,
            ),
            comment:
              'Mesma ordem no HTML, alinhamento à direita feito com `justify-content` em vez de inversão, e quebra de linha se o espaço for pequeno.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Rodapé que se reorganiza',
        steps: [
          'Crie um rodapé flexível com quatro blocos de `220px` de largura cada.',
          'Reduza a janela até que os blocos não caibam. Observe o que acontece sem `flex-wrap`.',
          'Acrescente `flex-wrap: wrap` e repita a observação.',
          'Use `flex-flow` para escrever direção e quebra em uma única declaração.',
        ],
        expected:
          'Sem `flex-wrap`, os blocos encolhem e, quando o conteúdo não permite encolher mais, transbordam, criando rolagem horizontal. Com `flex-wrap: wrap`, os blocos passam para a linha seguinte. O atalho fica `flex-flow: row wrap`.',
        hint: 'Defina a largura dos blocos com `flex-basis: 220px` ou `width: 220px` e use `gap` para o espaço entre eles.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o `flex-wrap` e criar rolagem horizontal',
        description:
          'Itens com largura mínima (imagens, palavras longas, botões) podem não encolher o bastante e estourar a tela. Em listas de tamanho variável, avalie usar `flex-wrap: wrap`.',
      },
      {
        title: 'Usar `row-reverse` para alinhar à direita',
        description:
          '`row-reverse` inverte a ordem dos itens, não apenas o alinhamento. Para empurrar os itens para a direita mantendo a ordem, use `justify-content: flex-end`.',
      },
      {
        title: 'Confiar em `order` para corrigir o HTML',
        description:
          'Se o conteúdo está fora de ordem para quem lê, o problema está no HTML. `order` é um ajuste de apresentação, não de estrutura.',
      },
    ],
    summary: [
      '`flex-direction` define a direção do eixo principal: `row`, `column` e suas versões invertidas.',
      '`flex-wrap: wrap` permite que os itens quebrem em novas linhas.',
      '`flex-flow` é o atalho para direção e quebra.',
      '`order` muda só a posição visual; teclado e leitores de tela seguem o HTML.',
    ],
    reflection: [
      {
        question: 'Por que `order` não deve ser usado para corrigir uma ordem errada no HTML?',
        answer:
          'Porque `order` muda apenas a posição visual. Leitores de tela e a navegação por teclado continuam seguindo a ordem do HTML. Se a ordem visual e a do código divergirem, quem usa teclado vê o foco saltar de forma confusa (critério 2.4.3 da WCAG).',
      },
      {
        question:
          '`row-reverse` coloca o primeiro item à direita. Por que não é a forma recomendada de alinhar itens à direita?',
        answer:
          'Porque inverte a ordem visual dos itens, além de mudar o alinhamento. Para apenas alinhar à direita, use `justify-content: flex-end` ou uma margem automática, que mantêm a ordem coerente com o HTML.',
      },
    ],
    glossary: [
      {
        term: '`flex-direction`',
        definition:
          'Define a direção do eixo principal: `row`, `row-reverse`, `column` ou `column-reverse`.',
      },
      {
        term: '`flex-wrap`',
        definition: 'Permite (`wrap`) ou impede (`nowrap`) a quebra dos itens em novas linhas.',
      },
      {
        term: '`flex-flow`',
        definition: 'Atalho para `flex-direction` e `flex-wrap`.',
      },
      {
        term: '`order`',
        definition: 'Altera a posição visual de um item, sem mudar a ordem no HTML.',
      },
    ],
    nextStep:
      'Com a direção definida, a próxima aula trata do alinhamento: como distribuir os itens nos dois eixos.',
    selfCheck: [
      {
        question: 'Qual é o valor padrão de `flex-wrap`?',
        answer: '`nowrap`.',
      },
      {
        question: 'Com `flex-direction: column`, os itens ficam empilhados ou lado a lado?',
        answer: 'Empilhados.',
      },
      {
        question: '`order` altera a ordem em que o teclado percorre os itens?',
        answer: 'Não. O teclado segue a ordem do HTML.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'flex-direction',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/flex-direction`,
      },
      {
        title: 'Mastering wrapping of flex items',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Wrapping_items`,
      },
      {
        title: 'Ordering flex items',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Ordering_items`,
      },
    ],
  },

  'alinhamento-com-justify-content-e-align-items': {
    introduction: [
      'Alinhar elementos sempre foi uma das tarefas mais trabalhosas do CSS. Com o Flexbox, ela se resume a duas propriedades principais: `justify-content`, que distribui os itens no eixo principal, e `align-items`, que os alinha no eixo transversal.',
      'Nesta aula você vai conhecer os valores de cada uma, entender como `align-self` ajusta um item específico e, finalmente, centralizar um elemento nos dois eixos com três linhas de CSS.',
    ],
    objectives: [
      'Distribuir itens no eixo principal com `justify-content`',
      'Alinhar itens no eixo transversal com `align-items` e `align-self`',
      'Centralizar um elemento horizontal e verticalmente',
      'Usar margens automáticas para empurrar itens',
    ],
    priorKnowledge: ['Eixos, direção e quebra no Flexbox (aulas 1.1 e 1.2).'],
    body: [
      { type: 'heading', text: '`justify-content`: o eixo principal' },
      {
        type: 'list',
        items: [
          '`flex-start` (padrão): itens agrupados no início.',
          '`flex-end`: itens agrupados no fim.',
          '`center`: itens agrupados no centro.',
          '`space-between`: o primeiro item no início, o último no fim e o espaço restante dividido **entre** eles.',
          '`space-around`: cada item recebe espaço igual dos dois lados; as pontas ficam com metade do espaço entre itens.',
          '`space-evenly`: espaços exatamente iguais entre os itens e nas pontas.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          .cabecalho {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 24px;
          }
          `,
        ),
        explanation: [
          'Com dois filhos (logotipo e menu), `space-between` coloca um em cada extremidade: o layout clássico de cabeçalho.',
          '`align-items: center` alinha os dois pela linha do meio, mesmo que o logotipo seja mais alto que o menu.',
        ],
      },
      { type: 'heading', text: '`align-items`: o eixo transversal' },
      {
        type: 'list',
        items: [
          '`stretch` (padrão): os itens esticam para ocupar todo o eixo transversal, se não tiverem altura definida.',
          '`flex-start` e `flex-end`: alinhados ao início ou ao fim do eixo transversal.',
          '`center`: centralizados no eixo transversal.',
          '`baseline`: alinhados pela linha de base do texto, útil quando os itens têm fontes de tamanhos diferentes.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Para alinhar **um único item** de forma diferente dos demais, use `align-self` no próprio item. Ele aceita os mesmos valores de `align-items`.',
      },
      { type: 'heading', text: 'Centralizando nos dois eixos' },
      {
        type: 'code',
        sample: css(
          `
          .tela-vazia {
            display: flex;
            justify-content: center; /* eixo principal (horizontal) */
            align-items: center;     /* eixo transversal (vertical) */
            min-height: 60vh;
          }
          `,
        ),
        explanation: [
          'O contêiner precisa ter altura maior que o conteúdo para que a centralização vertical seja visível; aqui, 60% da altura da tela.',
          '`vh` é uma unidade relativa à altura da janela: `100vh` corresponde à altura inteira.',
        ],
      },
      { type: 'heading', text: 'Margens automáticas' },
      {
        type: 'paragraph',
        text: 'Em um contêiner flexível, `margin-left: auto` em um item absorve todo o espaço livre à sua esquerda, empurrando aquele item (e os seguintes) para o fim. É a forma mais simples de separar um grupo de itens dos demais:',
      },
      {
        type: 'code',
        sample: html(
          `
          <nav class="barra">
            <a href="/">Início</a>
            <a href="/cursos">Cursos</a>
            <a class="barra__entrar" href="/entrar">Entrar</a>
          </nav>
          `,
        ),
      },
      {
        type: 'code',
        sample: css(
          `
          .barra {
            display: flex;
            gap: 16px;
          }

          .barra__entrar {
            margin-left: auto;
          }
          `,
        ),
        explanation: [
          'Os dois primeiros links ficam à esquerda; "Entrar" vai para a extremidade direita.',
          'Diferente de `justify-content`, a margem automática afeta só a partir do item em que está.',
        ],
      },
      {
        type: 'example',
        title: 'Cartão com botão sempre no rodapé',
        text: 'Em uma linha de cartões com textos de tamanhos diferentes, os botões costumam ficar desalinhados. A solução combina `flex-direction: column` com margem automática:',
        sample: css(
          `
          .cartao {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .cartao__botao {
            margin-top: auto;
          }
          `,
        ),
        explanation: [
          'Com a direção em coluna, o eixo principal fica vertical.',
          '`margin-top: auto` empurra o botão para o fim do cartão, então todos os botões ficam alinhados na base, independentemente do tamanho do texto.',
          'Os cartões do catálogo do DevMaster usam essa técnica.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Quando os itens quebram em várias linhas (`flex-wrap: wrap`), a propriedade `align-content` controla a distribuição das **linhas** no eixo transversal, com os mesmos valores de `justify-content`.',
      },
      {
        type: 'comparison',
        title: 'Centralizando um conteúdo na tela',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .tela {
              height: 100vh;
            }

            .mensagem {
              margin-top: 45vh;
              margin-left: 40%;
            }
          `,
              'estilos.css',
            ),
            comment:
              'Os números foram ajustados "no olho" para uma tela específica. Em outra largura ou com mais texto, o conteúdo sai do centro, e os valores precisam ser recalculados.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .tela {
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
            }
          `,
              'estilos.css',
            ),
            comment:
              'Centraliza nos dois eixos, qualquer que seja o tamanho do conteúdo. Porém `height: 100vh` fixa a altura: se o conteúdo for maior do que a tela, ele transborda.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .tela {
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              padding: 16px;
            }
          `,
              'estilos.css',
            ),
            comment:
              '`min-height` garante pelo menos a altura da tela, mas deixa o contêiner crescer quando o conteúdo for maior; o `padding` evita que o conteúdo encoste nas bordas em telas pequenas.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Cartões com botões alinhados',
        text: 'Três cartões lado a lado têm textos de tamanhos diferentes, e os botões "Saiba mais" ficaram desalinhados.',
        steps: [
          'Monte três cartões em uma linha flexível; cada cartão tem título, texto e botão.',
          'Transforme cada cartão em um contêiner flexível em coluna.',
          'Use uma margem automática para empurrar o botão para o fim do cartão.',
          'Confira se os botões ficam alinhados mesmo quando um texto é muito maior.',
        ],
        expected:
          'A linha de cartões estica todos à mesma altura (`align-items: stretch`). Cada cartão usa `display: flex; flex-direction: column;` e o botão recebe `margin-top: auto`, ocupando o espaço livre acima dele. Os botões ficam alinhados na base.',
        hint: 'Em uma coluna, `margin-top: auto` consome todo o espaço livre acima do item.',
      },
    ],
    mistakes: [
      {
        title: 'Trocar as propriedades depois de mudar a direção',
        description:
          'Com `flex-direction: column`, `justify-content` passa a alinhar na vertical. Se a centralização "foi para o lado errado", confira a direção do eixo principal.',
      },
      {
        title: 'Centralizar verticalmente sem altura no contêiner',
        description:
          'Se o contêiner tem exatamente a altura do conteúdo, não há espaço para centralizar. Defina `min-height` ou garanta que o contêiner seja mais alto que os itens.',
      },
      {
        title: 'Achar que `stretch` não funciona',
        description:
          'Itens com `height` definida não esticam. Se precisar que eles ocupem a altura do contêiner, remova a altura fixa.',
      },
    ],
    summary: [
      '`justify-content` distribui os itens no eixo principal, incluindo valores de espaçamento como `space-between`.',
      '`align-items` alinha no eixo transversal; `align-self` ajusta um item individual.',
      '`justify-content: center` com `align-items: center` centraliza nos dois eixos.',
      'Margens automáticas empurram itens e alinham botões no fim de cartões.',
    ],
    reflection: [
      {
        question:
          'Depois de mudar `flex-direction` para `column`, `justify-content: center` passou a centralizar na vertical. Por quê?',
        answer:
          'Porque `justify-content` atua sempre no eixo principal, e em uma coluna o eixo principal é vertical. As propriedades seguem os eixos, não as direções da tela.',
      },
      {
        question:
          'Por que `align-items: center` não parece ter efeito em um contêiner sem altura definida?',
        answer:
          'Porque, sem altura própria, o contêiner fica exatamente da altura dos itens, e não sobra espaço no eixo transversal para distribuir. O alinhamento só é visível quando há espaço livre.',
      },
    ],
    glossary: [
      {
        term: '`justify-content`',
        definition: 'Distribui os itens e o espaço livre no eixo principal.',
      },
      {
        term: '`align-items`',
        definition: 'Alinha os itens no eixo transversal.',
      },
      {
        term: '`align-self`',
        definition: 'Ajusta o alinhamento transversal de um único item.',
      },
      {
        term: 'Margem automática',
        definition:
          'Margem com valor `auto`, que consome o espaço livre na direção em que é aplicada.',
      },
    ],
    nextStep:
      'Até aqui os itens mantiveram seus tamanhos. A próxima aula mostra como eles crescem e encolhem para ocupar o espaço disponível.',
    selfCheck: [
      {
        question: 'Qual valor de `justify-content` coloca o espaço livre apenas entre os itens?',
        answer: '`space-between`.',
      },
      {
        question: 'Como alinhar só um item ao fim do eixo transversal?',
        answer: 'Com `align-self: flex-end` nesse item.',
      },
      {
        question:
          'Quais duas declarações centralizam um item nos dois eixos de um contêiner flexível?',
        answer: '`justify-content: center` e `align-items: center`.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Aligning items in a flex container',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Aligning_items`,
      },
      {
        title: 'justify-content',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/justify-content`,
      },
      {
        title: 'align-items',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/align-items`,
      },
    ],
  },

  'crescimento-e-encolhimento-flex-grow-flex-shrink-e-flex-basis': {
    introduction: [
      'Até aqui os itens tiveram o tamanho do próprio conteúdo. Mas layouts reais pedem mais: uma barra de busca que ocupa todo o espaço disponível, uma coluna lateral de largura fixa ao lado de um conteúdo flexível, cartões que dividem a linha igualmente.',
      'Três propriedades controlam o tamanho dos itens flexíveis: `flex-basis` (o tamanho inicial), `flex-grow` (como dividir a sobra) e `flex-shrink` (como dividir a falta). Nesta aula você vai entender o cálculo por trás delas e usar o atalho `flex` com confiança.',
    ],
    objectives: [
      'Definir o tamanho inicial de um item com `flex-basis`',
      'Distribuir o espaço livre com `flex-grow`',
      'Controlar o encolhimento com `flex-shrink`',
      'Usar os valores mais comuns do atalho `flex`',
    ],
    priorKnowledge: [
      'Eixos e alinhamento no Flexbox (aulas 1.1 a 1.3).',
      'Larguras e o box model (CSS Básico, módulo 4).',
    ],
    body: [
      { type: 'heading', text: 'O ponto de partida: `flex-basis`' },
      {
        type: 'paragraph',
        text: '`flex-basis` define o tamanho do item **antes** da distribuição de espaço, medido no eixo principal (largura em linha, altura em coluna). O valor padrão `auto` usa a `width` do item ou, se ela não existir, o tamanho do conteúdo.',
      },
      { type: 'heading', text: 'Dividindo a sobra: `flex-grow`' },
      {
        type: 'paragraph',
        text: 'Depois de posicionar os itens com seus tamanhos iniciais, o navegador calcula o **espaço livre**. `flex-grow` diz quantas partes desse espaço cada item recebe. O padrão é `0`: ninguém cresce.',
      },
      {
        type: 'code',
        sample: css(
          `
          .linha {
            display: flex;
            width: 600px;
          }

          .a { flex-basis: 100px; flex-grow: 1; }
          .b { flex-basis: 100px; flex-grow: 2; }
          .c { flex-basis: 100px; flex-grow: 0; }
          `,
        ),
        explanation: [
          'Os tamanhos iniciais somam 300px; sobram 300px.',
          'Há 3 partes de crescimento (1 + 2 + 0), então cada parte vale 100px.',
          'Resultado: `.a` fica com 200px, `.b` com 300px e `.c` continua com 100px.',
          'Note que `flex-grow: 2` não significa "o dobro do tamanho", e sim "o dobro da **sobra**".',
        ],
      },
      { type: 'heading', text: 'Dividindo a falta: `flex-shrink`' },
      {
        type: 'paragraph',
        text: 'Quando os tamanhos iniciais somam mais que o contêiner, falta espaço. `flex-shrink` define quanto cada item cede. O padrão é `1`: todos encolhem, proporcionalmente ao seu tamanho inicial. Com `flex-shrink: 0`, o item mantém seu tamanho.',
      },
      {
        type: 'code',
        sample: css(
          `
          .layout {
            display: flex;
            gap: 24px;
          }

          .layout__lateral {
            flex: 0 0 280px; /* não cresce, não encolhe, 280px */
          }

          .layout__conteudo {
            flex: 1;         /* ocupa todo o resto */
            min-width: 0;
          }
          `,
        ),
        explanation: [
          'A coluna lateral fica sempre com 280px.',
          'O conteúdo cresce para ocupar o restante da linha.',
          '`min-width: 0` permite que o conteúdo encolha abaixo do tamanho do seu maior elemento (como um bloco de código longo), evitando que ele estoure o layout.',
        ],
      },
      { type: 'heading', text: 'O atalho `flex`' },
      {
        type: 'paragraph',
        text: 'Na prática, as três propriedades são escritas juntas, na ordem `flex: grow shrink basis`. Quatro valores cobrem a maioria dos casos:',
      },
      {
        type: 'list',
        items: [
          '`flex: initial` (`0 1 auto`): o padrão. Tamanho do conteúdo, pode encolher, não cresce.',
          '`flex: auto` (`1 1 auto`): parte do tamanho do conteúdo e divide a sobra.',
          '`flex: 1` (`1 1 0%`): ignora o tamanho do conteúdo e divide **todo** o espaço igualmente. Ideal para colunas iguais.',
          '`flex: none` (`0 0 auto`): tamanho fixo do conteúdo, sem crescer nem encolher.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'A diferença entre `flex: 1` e `flex: auto` é a base. Com `auto`, um item com mais texto fica maior. Com `1`, a base é zero e todos ficam com a mesma largura, independentemente do conteúdo.',
      },
      {
        type: 'example',
        title: 'Barra de busca que ocupa o espaço disponível',
        text: 'Um campo de busca e um botão na mesma linha: o botão mantém seu tamanho, e o campo ocupa todo o resto.',
        sample: css(
          `
          .busca {
            display: flex;
            gap: 8px;
          }

          .busca input {
            flex: 1;
            min-width: 0;
          }

          .busca button {
            flex: none;
          }
          `,
        ),
        explanation: [
          'Em qualquer largura de tela, o botão fica com o tamanho do texto e o campo se adapta.',
          '`min-width: 0` no campo evita que a largura mínima padrão dos inputs cause rolagem em telas pequenas.',
        ],
      },
      {
        type: 'comparison',
        title: 'Três colunas de mesma largura',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
              .colunas > * { flex-grow: 1; }
              `,
            ),
            comment:
              'Com `flex-basis: auto`, cada item parte da largura do seu conteúdo e só a sobra é dividida igualmente: colunas com mais texto ficam mais largas.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
              .colunas > * { flex: 1; }
              `,
            ),
            comment:
              '`flex: 1` equivale a `1 1 0%`: todos partem de zero e dividem o espaço inteiro. Uma palavra muito longa ainda pode alargar uma coluna, por causa de `min-width: auto`.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
              .colunas > * {
                flex: 1;
                min-width: 0;
              }
              `,
            ),
            comment:
              'Colunas realmente iguais, mesmo com conteúdo largo. Se as colunas precisarem se alinhar com outras linhas, o problema já é de Grid (módulo 2).',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Calculando a divisão do espaço',
        text: 'Um contêiner de `600px` tem três itens com `flex-basis: 100px`. Calcule antes de testar.',
        steps: [
          'Calcule o espaço livre quando os três itens têm `flex-grow: 1`.',
          'Calcule a largura de cada item quando o primeiro tem `flex-grow: 2` e os outros, `flex-grow: 1`.',
          'Monte o exemplo no navegador (sem bordas nem `padding` nos itens) e confira as larguras na aba Computed.',
          'Troque o `flex-basis` para `0` em todos e refaça o cálculo do segundo caso.',
        ],
        expected:
          'O espaço livre é 600 − 300 = 300px. Com todos em `flex-grow: 1`, cada item fica com 200px. Com 2, 1 e 1, a sobra é dividida em quatro partes de 75px: 250px, 175px e 175px. Com `flex-basis: 0`, toda a largura é dividida pela proporção: 300px, 150px e 150px.',
        hint: '`flex-grow` divide a **sobra**, não o tamanho total. Só com `flex-basis: 0` as larguras ficam exatamente proporcionais aos valores de `flex-grow`.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o `min-width: 0`',
        description:
          'Itens flexíveis não encolhem abaixo do tamanho mínimo do seu conteúdo (`min-width: auto`). Textos longos sem espaço, tabelas e blocos de código podem estourar o contêiner. `min-width: 0` libera o encolhimento.',
      },
      {
        title: 'Usar `width` esperando um tamanho fixo',
        description:
          'Com o `flex-shrink` padrão de `1`, um item com `width: 300px` pode ficar menor quando falta espaço. Para tamanho realmente fixo, use `flex: 0 0 300px`.',
      },
      {
        title: 'Interpretar `flex-grow` como proporção de tamanho',
        description:
          'Com `flex-grow: 2` e `flex-grow: 1`, o primeiro item recebe o dobro do espaço **livre**, não fica com o dobro da largura. Para larguras proporcionais exatas, use base zero: `flex: 2` e `flex: 1`.',
      },
    ],
    summary: [
      '`flex-basis` é o tamanho inicial no eixo principal.',
      '`flex-grow` divide o espaço que sobra; `flex-shrink` divide o espaço que falta.',
      'O atalho `flex` segue a ordem `grow shrink basis`; `flex: 1` cria colunas iguais.',
      '`min-width: 0` permite que itens com conteúdo longo encolham corretamente.',
    ],
    reflection: [
      {
        question: 'Por que um item com um texto longo, sem espaços, pode se recusar a encolher?',
        answer:
          'Porque, por padrão, itens flexíveis têm `min-width: auto`, que os impede de ficar menores do que o conteúdo mínimo. Uma URL longa, por exemplo, define esse mínimo. `min-width: 0` remove a restrição e permite encolher (com `overflow-wrap` cuidando da quebra do texto).',
      },
      {
        question: '`flex: 1` e `flex: auto` produzem o mesmo resultado?',
        answer:
          'Não necessariamente. `flex: 1` equivale a `1 1 0%`: os itens partem de zero e dividem todo o espaço igualmente. `flex: auto` equivale a `1 1 auto`: os itens partem do tamanho do conteúdo e dividem apenas a sobra, então itens com mais conteúdo ficam maiores.',
      },
    ],
    glossary: [
      {
        term: '`flex-basis`',
        definition: 'Tamanho inicial do item no eixo principal, antes da divisão do espaço.',
      },
      {
        term: '`flex-grow`',
        definition: 'Fator que define quanto da sobra de espaço o item recebe.',
      },
      {
        term: '`flex-shrink`',
        definition: 'Fator que define quanto o item encolhe quando falta espaço.',
      },
      {
        term: 'Espaço livre',
        definition: 'Diferença entre o tamanho do contêiner e a soma das bases dos itens.',
      },
      {
        term: '`flex`',
        definition: 'Atalho para `flex-grow`, `flex-shrink` e `flex-basis`, nessa ordem.',
      },
    ],
    nextStep:
      'A última aula do módulo reúne direção, alinhamento e tamanhos em padrões de componentes usados em quase todos os sites.',
    selfCheck: [
      {
        question: 'Qual é a ordem dos valores no atalho `flex`?',
        answer: '`flex-grow`, `flex-shrink` e `flex-basis`.',
      },
      {
        question: 'O que `flex: none` faz?',
        answer: 'Impede o item de crescer e de encolher (`0 0 auto`).',
      },
      {
        question: 'Qual propriedade divide o espaço que falta?',
        answer: '`flex-shrink`.',
      },
    ],
    estimatedMinutes: 60,
    references: [
      {
        title: 'Controlling ratios of flex items along the main axis',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Controlling_flex_item_ratios`,
      },
      {
        title: 'flex',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/flex`,
      },
    ],
  },

  'padroes-de-componentes-com-flexbox': {
    introduction: [
      'Com eixos, direção, alinhamento e dimensionamento dominados, você já tem tudo para construir a maioria dos componentes de uma interface. Nesta aula, em vez de propriedades novas, você vai estudar **padrões**: soluções recorrentes que aparecem em praticamente todo site.',
      'Para cada padrão, observe a combinação de propriedades e o raciocínio por trás dela. É esse raciocínio que vai permitir adaptar os padrões aos seus próprios projetos.',
    ],
    objectives: [
      'Construir uma barra de navegação com logotipo, links e ação',
      'Criar um objeto de mídia (imagem ao lado de texto)',
      'Montar uma linha de cartões que se adapta à largura disponível',
      'Fixar o rodapé no fim da página com pouco conteúdo',
    ],
    priorKnowledge: [
      'Todas as propriedades do Flexbox estudadas no módulo (aulas 1.1 a 1.4).',
      'Estrutura semântica de cabeçalho, navegação e rodapé (HTML Intermediário, módulo 1).',
    ],
    body: [
      { type: 'heading', text: 'Padrão 1: barra de navegação' },
      {
        type: 'code',
        sample: html(
          `
          <header class="nav">
            <a class="nav__logo" href="/">DevMaster</a>
            <ul class="nav__links">
              <li><a href="/cursos">Cursos</a></li>
              <li><a href="/trilhas">Trilhas</a></li>
            </ul>
            <a class="nav__acao" href="/entrar">Entrar</a>
          </header>
          `,
        ),
      },
      {
        type: 'code',
        sample: css(
          `
          .nav {
            display: flex;
            align-items: center;
            gap: 32px;
            padding: 16px 24px;
          }

          .nav__links {
            display: flex;
            gap: 24px;
            margin: 0;
            padding: 0;
            list-style: none;
          }

          .nav__acao {
            margin-left: auto;
          }
          `,
        ),
        explanation: [
          'Há dois contêineres flexíveis aninhados: a barra inteira e a lista de links. Um item flexível pode ser, ao mesmo tempo, contêiner dos próprios filhos.',
          '`align-items: center` alinha logotipo, links e botão pela linha do meio.',
          '`margin-left: auto` leva a ação para a direita, mantendo logotipo e links juntos à esquerda.',
        ],
      },
      { type: 'heading', text: 'Padrão 2: objeto de mídia' },
      {
        type: 'paragraph',
        text: 'Uma imagem de tamanho fixo ao lado de um bloco de texto flexível aparece em comentários, notificações, listas de contatos e perfis.',
      },
      {
        type: 'code',
        sample: css(
          `
          .midia {
            display: flex;
            align-items: flex-start;
            gap: 16px;
          }

          .midia__imagem {
            flex: none;
            width: 48px;
            height: 48px;
            border-radius: 50%;
          }

          .midia__texto {
            flex: 1;
            min-width: 0;
          }
          `,
        ),
        explanation: [
          '`align-items: flex-start` mantém a imagem no topo, em vez de esticá-la quando o texto é longo.',
          '`flex: none` impede que a imagem encolha e fique deformada.',
          'O texto ocupa o restante e quebra linhas normalmente graças a `min-width: 0`.',
        ],
      },
      { type: 'heading', text: 'Padrão 3: cartões adaptáveis' },
      {
        type: 'code',
        sample: css(
          `
          .cartoes {
            display: flex;
            flex-wrap: wrap;
            gap: 24px;
          }

          .cartao {
            flex: 1 1 260px;
          }
          `,
        ),
        explanation: [
          'Cada cartão parte de 260px e pode crescer para dividir a sobra.',
          'Quando não cabem lado a lado, os cartões quebram linha. O número de colunas se ajusta sozinho à largura, sem nenhuma media query.',
          'Atenção: na última linha, cartões sozinhos crescem até ocupar toda a largura. Quando colunas exatamente alinhadas são necessárias, o CSS Grid é a melhor opção.',
        ],
      },
      { type: 'heading', text: 'Padrão 4: rodapé sempre no fim' },
      {
        type: 'paragraph',
        text: 'Em páginas com pouco conteúdo, o rodapé "sobe" e fica no meio da tela. A solução é transformar o `body` em uma coluna flexível e deixar o conteúdo principal crescer:',
      },
      {
        type: 'code',
        sample: css(
          `
          body {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            margin: 0;
          }

          main {
            flex: 1;
          }
          `,
        ),
        explanation: [
          '`min-height: 100vh` garante que a página tenha pelo menos a altura da janela.',
          '`main` absorve todo o espaço livre, empurrando o `<footer>` para o fim.',
          'Com muito conteúdo, a página simplesmente cresce e o rodapé acompanha.',
        ],
      },
      {
        type: 'example',
        title: 'Desafio: monte um cabeçalho responsivo',
        text: 'Combine os padrões desta aula: no celular, logotipo à esquerda e botão de menu à direita; a partir de 768px, logotipo, links e ação na mesma linha. Use `flex-direction`, `margin-left: auto`, `gap` e uma media query. Teste no DevTools com o modo de dispositivo (`Ctrl + Shift + M`).',
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Uma regra prática para escolher entre Flexbox e Grid: se o layout é definido pelo **conteúdo** e flui em uma direção (menus, barras, grupos de botões), use Flexbox. Se é definido por uma **grade** de linhas e colunas (galerias, painéis, páginas inteiras), use Grid. Os dois também se combinam: Grid para a página, Flexbox para os componentes.',
      },
      {
        type: 'comparison',
        title: 'Rodapé no fim de páginas com pouco conteúdo',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
              footer {
                position: fixed;
                bottom: 0;
                width: 100%;
              }
              `,
            ),
            comment:
              'O rodapé fica sempre visível e cobre o fim do conteúdo em páginas longas, além de ocupar espaço permanente em telas pequenas.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
              body { display: flex; flex-direction: column; min-height: 100vh; }
              main { flex: 1; }
              `,
            ),
            comment:
              'O conteúdo principal ocupa a sobra e empurra o rodapé para o fim, sem cobrir nada. No celular, `100vh` pode ser maior que a área visível.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
              body {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
                min-height: 100svh;
                margin: 0;
              }
              main { flex: 1; }
              `,
            ),
            comment:
              'O mesmo padrão, com a altura que considera as barras do navegador do celular (aula 3.1) e sem a margem padrão do `body`, que causaria rolagem desnecessária.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Página completa com quatro padrões',
        text: 'Monte uma página que use os quatro padrões da aula ao mesmo tempo.',
        steps: [
          'Cabeçalho: logotipo à esquerda, links no centro ou à direita e um botão "Entrar" no fim.',
          'Conteúdo: uma lista de três objetos de mídia (imagem fixa de `80px` e texto ao lado).',
          'Abaixo, uma linha de cartões que se adapta à largura disponível, sem media queries.',
          'Rodapé que permanece no fim da janela mesmo quando há pouco conteúdo.',
        ],
        expected:
          'O cabeçalho usa `display: flex`, `align-items: center`, `gap` e `margin-left: auto` no botão. Os objetos de mídia usam `flex: none` na imagem e `flex: 1` (com `min-width: 0`) no texto. Os cartões usam `flex-wrap: wrap` e `flex: 1 1 260px`. O `body` é uma coluna flexível com `min-height: 100vh`, e o `<main>` recebe `flex: 1`.',
        hint: 'Para conferir o rodapé, apague temporariamente quase todo o conteúdo do `<main>`.',
      },
    ],
    mistakes: [
      {
        title: 'Usar Flexbox para grades com colunas alinhadas',
        description:
          'Com `flex-wrap`, cada linha é calculada de forma independente, então as colunas de linhas diferentes não ficam alinhadas entre si. Para galerias e tabelas visuais, prefira Grid.',
      },
      {
        title: 'Imagens deformadas em objetos de mídia',
        description:
          'Sem `flex: none` (ou `flex-shrink: 0`), a imagem encolhe quando o texto é longo, ficando achatada. Sempre proteja elementos de tamanho fixo.',
      },
      {
        title: 'Aninhar contêineres sem necessidade',
        description:
          'Antes de criar uma `<div>` extra só para aplicar Flexbox, verifique se o elemento que já existe pode ser o contêiner. Menos níveis de HTML significam um código mais fácil de manter.',
      },
    ],
    summary: [
      'Barras de navegação combinam `align-items: center`, `gap` e `margin-left: auto`.',
      'Objetos de mídia usam um item fixo (`flex: none`) e um item flexível (`flex: 1`).',
      'Cartões com `flex: 1 1 260px` e `flex-wrap: wrap` se adaptam sem media queries.',
      'Um `body` em coluna com `main { flex: 1 }` mantém o rodapé no fim da página.',
    ],
    reflection: [
      {
        question: 'Quando uma grade de cartões passa a exigir CSS Grid em vez de Flexbox?',
        answer:
          'Quando é preciso que as colunas fiquem alinhadas entre as linhas. No Flexbox, cada linha é distribuída de forma independente, e a última linha, com menos itens, fica com cartões de outra largura. O Grid controla linhas e colunas ao mesmo tempo, o que é o tema do próximo módulo.',
      },
      {
        question: 'Por que a imagem de um objeto de mídia precisa de `flex: none`?',
        answer:
          'Porque, sem isso, a imagem é um item que pode encolher (`flex-shrink: 1`) quando o texto é longo, ficando deformada ou menor do que o planejado. `flex: none` mantém a imagem no tamanho definido, e o texto absorve as variações.',
      },
    ],
    glossary: [
      {
        term: 'Padrão de componente',
        definition:
          'Solução recorrente para uma necessidade de layout, como barra de navegação ou objeto de mídia.',
      },
      {
        term: 'Objeto de mídia',
        definition: 'Componente com uma imagem fixa ao lado de um bloco de texto flexível.',
      },
      {
        term: 'Rodapé fixo no fim (sticky footer)',
        definition: 'Técnica para manter o rodapé no fim da janela quando o conteúdo é curto.',
      },
    ],
    nextStep:
      'O módulo 2, **CSS Grid**, trata dos layouts em duas dimensões, como grades de cartões com colunas alinhadas, onde o Flexbox chega ao seu limite.',
    selfCheck: [
      {
        question: 'Qual declaração empurra o último item de uma barra para a direita?',
        answer: '`margin-left: auto` nesse item.',
      },
      {
        question: 'Por que `flex: 1 1 260px` cria cartões adaptáveis?',
        answer:
          'Os cartões partem de 260px, crescem para ocupar a linha e, com `flex-wrap: wrap`, quebram quando não cabem.',
      },
      {
        question: 'Qual elemento recebe `flex: 1` no padrão de rodapé no fim?',
        answer: 'O `<main>`, dentro do `body` em coluna.',
      },
    ],
    estimatedMinutes: 70,
    references: [
      {
        title: 'Typical use cases of flexbox',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Use_cases`,
      },
      {
        title: 'Flexbox',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/css/flexbox',
      },
    ],
  },
};

export const CONTENT: CourseLessonContent = {
  ...MODULE_1,
  ...MODULE_2,
  ...MODULE_3,
  ...MODULE_4,
  ...MODULE_5,
};
