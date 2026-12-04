import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Intermediário — Módulo 1: Flexbox

const FLEX_GUIDE = `${MDN}/Web/CSS/CSS_flexible_box_layout`;

export const CONTENT: CourseLessonContent = {
  'eixo-principal-e-eixo-transversal': {
    introduction: [
      'O Flexbox é o modelo de layout do CSS feito para organizar elementos em **uma dimensão**: em linha ou em coluna. Ele resolve, com poucas linhas, problemas que antes exigiam truques, como distribuir itens com espaço igual entre eles ou centralizar algo verticalmente.',
      'Tudo no Flexbox depende de dois eixos. Quem entende os eixos consegue prever o efeito de qualquer propriedade; quem não entende, passa a testar valores até "dar certo". Nesta aula você vai construir essa base.',
    ],
    objectives: [
      'Criar um contêiner flexível com `display: flex`',
      'Diferenciar contêiner flexível de itens flexíveis',
      'Identificar o eixo principal e o eixo transversal',
      'Prever como os itens se comportam por padrão',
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
    references: [
      {
        title: 'Basic concepts of flexbox',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Basic_concepts_of_flexbox`,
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
    references: [
      {
        title: 'flex-direction',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/flex-direction`,
      },
      {
        title: 'Mastering wrapping of flex items',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Mastering_wrapping_of_flex_items`,
      },
      {
        title: 'Ordering flex items',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Ordering_flex_items`,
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
    references: [
      {
        title: 'Aligning items in a flex container',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Aligning_items_in_a_flex_container`,
      },
      {
        title: 'justify-content',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/justify-content`,
      },
      {
        title: 'align-items',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/align-items`,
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
    references: [
      {
        title: 'Controlling ratios of flex items along the main axis',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Controlling_ratios_of_flex_items_along_the_main_axis`,
      },
      {
        title: 'flex',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/flex`,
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
    references: [
      {
        title: 'Typical use cases of flexbox',
        source: 'MDN Web Docs (em inglês)',
        url: `${FLEX_GUIDE}/Typical_use_cases_of_flexbox`,
      },
      {
        title: 'Flexbox',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/css/flexbox',
      },
    ],
  },
};
