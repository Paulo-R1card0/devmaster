import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN, text } from './helpers';

// CSS Básico — Módulo 2: Seletores e cascata (aulas 2.4 e 2.5)

export const MODULE_2B: CourseLessonContent = {
  'cascata-e-especificidade': {
    introduction: [
      'Você escreve `.aviso { color: red; }`, salva, atualiza a página, e o texto continua azul. Esse é um dos momentos mais frustrantes de quem começa com CSS, e quase sempre tem a mesma causa: **outra regra está vencendo**. O navegador segue um algoritmo preciso para decidir, e quem o conhece deixa de "tentar até funcionar".',
      'Nesta aula você vai prever qual regra vence um conflito, calcular a especificidade de seletores e resolver conflitos sem recorrer ao `!important`.',
    ],
    objectives: [
      'Explicar as etapas da cascata: origem e importância, especificidade e ordem',
      'Calcular a especificidade de um seletor no formato (id, classe, tipo)',
      'Prever qual declaração vence um conflito entre regras',
      'Diagnosticar com o DevTools por que um estilo não está sendo aplicado',
      'Justificar por que `!important` deve ser evitado',
    ],
    priorKnowledge: [
      'Usar seletores de tipo, classe, id, combinadores e pseudoclasses (aulas 2.1 a 2.3).',
      'Inspecionar estilos com o DevTools (aula 1.4).',
    ],
    body: [
      { type: 'heading', text: 'O que é um conflito' },
      {
        type: 'paragraph',
        text: 'Há conflito quando duas ou mais declarações definem **a mesma propriedade** para **o mesmo elemento**. Declarações de propriedades diferentes não entram em conflito: se uma regra define a cor e outra o tamanho, o elemento recebe as duas. Só uma declaração de cada propriedade pode vencer.',
      },
      { type: 'heading', text: 'As etapas da cascata' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Origem e importância.** Estilos do autor (você) vencem os estilos padrão do navegador. Declarações com `!important` invertem essa ordem de prioridade e vencem as normais.',
          '**Especificidade.** Entre declarações da mesma origem e importância, vence a do seletor mais específico.',
          '**Ordem.** Com a mesma especificidade, vence a que aparece **por último** no código, considerando a ordem dos arquivos ligados no HTML.',
        ],
      },
      { type: 'heading', text: 'Calculando a especificidade' },
      {
        type: 'paragraph',
        text: 'A especificidade é contada em três colunas: **ids**, **classes** (incluindo pseudoclasses e seletores de atributo) e **tipos** (incluindo pseudoelementos). Compara-se coluna por coluna, da esquerda para a direita: a primeira diferença decide. Uma única id vence qualquer quantidade de classes.',
      },
      {
        type: 'code',
        sample: text(
          `
          p                     → (0, 0, 1)
          .aviso                → (0, 1, 0)
          p.aviso               → (0, 1, 1)
          .menu a:hover         → (0, 2, 1)
          #topo                 → (1, 0, 0)
          #topo .menu a         → (1, 1, 1)
          `,
          'Especificidade (id, classe, tipo)',
        ),
        explanation: [
          '`.menu a:hover` tem uma classe e uma pseudoclasse (duas na coluna do meio) e um tipo.',
          '`#topo` vence `.menu a:hover` porque tem 1 na primeira coluna, mesmo com menos seletores no total.',
          'O seletor universal `*` e os combinadores não contam.',
          'Estilos no atributo `style` do HTML vencem qualquer seletor do arquivo CSS, exceto os com `!important`.',
        ],
      },
      {
        type: 'example',
        title: 'Prevendo o vencedor',
        text: 'O parágrafo é `<p class="aviso" id="principal">`. Qual cor ele recebe?',
        sample: css(`
          p.aviso { color: orange; }   /* (0, 1, 1) */
          #principal { color: green; } /* (1, 0, 0) */
          .aviso { color: red; }       /* (0, 1, 0) — vem por último */
        `),
        explanation: [
          'Verde. A regra com id tem a maior especificidade e vence, mesmo vindo antes.',
          'A ordem só desempataria regras com a mesma especificidade. Aqui, ela não chega a ser usada.',
        ],
      },
      { type: 'heading', text: 'Investigando com o DevTools' },
      {
        type: 'paragraph',
        text: 'No painel **Styles** das ferramentas do desenvolvedor, as regras que atingem o elemento aparecem da mais específica para a menos específica. Declarações que perderam o conflito aparecem **riscadas**. Passar o mouse sobre o seletor mostra a especificidade calculada (no Chrome e no Edge). Esse é o primeiro lugar para olhar quando um estilo "não pega".',
      },
      { type: 'heading', text: 'Por que evitar `!important`' },
      {
        type: 'paragraph',
        text: '`!important` faz uma declaração vencer as normais, qualquer que seja a especificidade. Parece uma solução rápida, mas cria um problema: para sobrescrevê-la depois, é preciso outro `!important` com especificidade maior. O código vira uma escalada difícil de manter. Resolva conflitos ajustando seletores e ordem. O `!important` tem usos legítimos, como classes utilitárias que precisam sempre valer, mas são exceções.',
      },
      {
        type: 'comparison',
        title: 'Resolvendo um conflito de cor',
        text: 'O link do menu deveria ser branco, mas está azul por causa da regra `#conteudo a { color: blue; }`, escrita antes.',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .menu a {
                color: white !important;
              }
            `),
            comment:
              'Resolve o sintoma vencendo pela força. A próxima pessoa que precisar mudar a cor de um link específico do menu terá de usar outro `!important`.',
          },
          {
            verdict: 'correta',
            sample: css(`
              #conteudo .menu a {
                color: white;
              }
            `),
            comment:
              'Aumenta a especificidade para (1, 1, 1) e vence a regra com id. Funciona, mas o seletor fica preso à estrutura e alimenta a escalada de especificidade.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              /* A regra geral de links passa a usar classe, e não id */
              .conteudo a {
                color: blue;
              }

              .menu a {
                color: white;
              }
            `),
            comment:
              'A causa era o id na regra geral. Com classes nas duas regras, a especificidade fica igual (0, 1, 1), e a ordem decide: a regra do menu, mais específica para o caso, vem depois.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Investigando conflitos',
        steps: [
          'Monte o HTML e o CSS abaixo. Antes de abrir no navegador, preveja a cor e o tamanho de cada parágrafo.',
          'Abra a página e confira. No DevTools, encontre as declarações riscadas de cada parágrafo.',
          'Sem usar `!important` e sem usar ids, faça o segundo parágrafo ficar vermelho.',
        ],
        sample: html(`
          <style>
            #artigo p { color: navy; }
            p { color: gray; font-size: 18px; }
            .destaque { color: red; font-size: 22px; }
          </style>
          <div id="artigo">
            <p>Primeiro parágrafo.</p>
            <p class="destaque">Segundo parágrafo.</p>
          </div>
        `),
        expected:
          'Os dois parágrafos ficam azul-marinho (`#artigo p`, especificidade (1, 0, 1), vence `.destaque`, (0, 1, 0)). O tamanho do primeiro é 18px e o do segundo, 22px, porque `font-size` não está em conflito com a regra do id. Para deixar o segundo vermelho sem `!important` nem id, troque o id do `div` por uma classe e use seletores de classe, por exemplo `.artigo p` e `.artigo .destaque`.',
        hint: 'Calcule a especificidade de cada seletor e compare coluna por coluna. Lembre-se de que o conflito é por propriedade.',
      },
    ],
    mistakes: [
      {
        title: 'Achar que a última regra sempre vence',
        description:
          'A ordem só desempata regras com a mesma especificidade. Uma regra com id vence uma regra com classe escrita depois dela.',
      },
      {
        title: 'Usar `!important` para resolver conflitos',
        description:
          'Esconde a causa e cria a necessidade de novos `!important`. Investigue o conflito no DevTools e ajuste seletores ou ordem.',
      },
      {
        title: 'Contar seletores em vez de colunas',
        description:
          '`.a .b .c .d` (0, 4, 0) perde para `#x` (1, 0, 0). A comparação é coluna por coluna, e não pela quantidade total.',
      },
    ],
    reflection: [
      {
        question: 'Por que estilizar com classes, e não com ids, facilita lidar com a cascata?',
        answer:
          'Porque mantém a especificidade baixa e parecida entre as regras. Assim, a ordem no arquivo e pequenas variações de seletor resolvem os conflitos, sem a escalada que um id provoca.',
      },
      {
        question: 'O que significa uma declaração riscada no painel Styles?',
        answer:
          'Que ela atinge o elemento, mas perdeu o conflito para outra declaração da mesma propriedade, com mais prioridade na cascata.',
      },
    ],
    summary: [
      'Conflitos acontecem por propriedade, no mesmo elemento.',
      'A cascata decide por origem e importância, depois especificidade, depois ordem.',
      'Especificidade: (ids, classes/pseudoclasses/atributos, tipos/pseudoelementos), comparada coluna a coluna.',
      'O DevTools mostra as declarações vencidas riscadas.',
      'Evite `!important`; resolva conflitos ajustando seletores e ordem.',
    ],
    glossary: [
      {
        term: 'Cascata',
        definition: 'Algoritmo que decide qual declaração vale quando há conflito.',
      },
      {
        term: 'Especificidade',
        definition: 'Peso de um seletor, contado em ids, classes e tipos.',
      },
      {
        term: '`!important`',
        definition: 'Marca que faz a declaração vencer as declarações normais.',
      },
      {
        term: 'Conflito',
        definition: 'Duas declarações da mesma propriedade para o mesmo elemento.',
      },
    ],
    nextStep:
      'Nem toda propriedade precisa ser declarada em cada elemento: algumas passam de pai para filho. A próxima aula trata da herança e dos valores `inherit`, `initial` e `unset`.',
    selfCheck: [
      {
        question: 'Qual a especificidade de `nav ul li.ativo a`?',
        answer: '(0, 1, 4): uma classe e quatro tipos.',
      },
      {
        question: '`.botao.primario` (0, 2, 0) ou `#enviar` (1, 0, 0): qual vence?',
        answer: '`#enviar`, porque a primeira coluna decide.',
      },
      {
        question: 'Duas regras `.titulo` definem cores diferentes. Qual vence?',
        answer: 'A que aparece por último, já que a especificidade é igual.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Handling conflicts',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Handling_conflicts`,
      },
      {
        title: 'Specificity',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Cascade/Specificity`,
      },
      {
        title: 'The cascade',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/the-cascade',
      },
    ],
  },

  'heranca-e-valores-iniciais': {
    introduction: [
      'Se você define a fonte no `body`, todos os parágrafos, títulos e listas passam a usá-la, sem nenhuma regra própria. Mas, se define uma borda no `body`, os parágrafos não ganham bordas. Isso acontece porque algumas propriedades são **herdadas** pelos descendentes e outras não.',
      'Nesta aula você vai prever quais propriedades são herdadas, aproveitar a herança para escrever menos CSS e controlar o comportamento com `inherit`, `initial` e `unset`.',
    ],
    objectives: [
      'Diferenciar propriedades herdadas de propriedades não herdadas',
      'Prever o valor de uma propriedade em um elemento a partir dos estilos de seus ancestrais',
      'Usar `inherit`, `initial` e `unset` para controlar a herança',
      'Organizar estilos de base no `body` aproveitando a herança',
    ],
    priorKnowledge: ['Prever o resultado da cascata e da especificidade (aula 2.4).'],
    body: [
      { type: 'heading', text: 'O que é herdado' },
      {
        type: 'paragraph',
        text: 'Quando um elemento não tem valor declarado para uma propriedade herdada, ele recebe o valor do **pai**. A regra geral é intuitiva: **propriedades de texto são herdadas; propriedades de caixa não são**.',
      },
      {
        type: 'list',
        items: [
          '**Herdadas:** `color`, `font-family`, `font-size`, `font-weight`, `line-height`, `text-align`, `letter-spacing`, `list-style`, `visibility`, `cursor`.',
          '**Não herdadas:** `margin`, `padding`, `border`, `background`, `width`, `height`, `display`, `position`.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Faz sentido: se uma seção tem texto cinza, seus parágrafos também devem ter. Mas se a seção tem uma borda, cada parágrafo dentro dela não deveria ter a própria borda. A documentação de cada propriedade na MDN informa, na tabela "Formal definition", se ela é herdada (*Inherited: yes/no*).',
      },
      {
        type: 'code',
        sample: css(`
          body {
            font-family: system-ui, sans-serif;
            color: #1f2937;
            line-height: 1.6;
            border: 4px solid #2563eb;
          }
        `),
        explanation: [
          'Fonte, cor e altura de linha passam para todos os descendentes que não declaram outro valor.',
          'A borda aparece só em volta do `body`; os filhos não a herdam.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Herança perde para qualquer declaração',
        text: 'Um valor herdado não tem especificidade nenhuma: qualquer regra que atinja o elemento diretamente, mesmo um simples seletor de tipo, vence a herança. Os estilos padrão do navegador também contam: o `a` é azul e o `h1` é maior porque o navegador declara esses valores diretamente neles.',
      },
      { type: 'heading', text: 'Controlando a herança' },
      {
        type: 'code',
        sample: css(`
          .rodape a {
            color: inherit;
          }

          .reset-cor {
            color: initial;
          }

          .neutro {
            all: unset;
          }
        `),
        explanation: [
          '`inherit` força o valor do pai, mesmo em propriedades que não são herdadas ou que o navegador estiliza. Aqui, os links do rodapé ficam com a mesma cor do texto ao redor.',
          '`initial` usa o valor inicial definido pela especificação da propriedade. Para `color`, normalmente é preto, e não "o valor anterior".',
          '`unset` se comporta como `inherit` em propriedades herdadas e como `initial` nas outras. Com `all: unset`, isso vale para todas as propriedades de uma vez.',
        ],
      },
      {
        type: 'example',
        title: 'Lendo o valor calculado',
        text: 'No DevTools, a aba **Computed** mostra o valor final de cada propriedade. Propriedades herdadas aparecem com a indicação de onde vieram.',
        sample: html(`
          <section style="color: #4b5563; font-size: 18px;">
            <p>Texto da seção.</p>
          </section>
        `),
        explanation: [
          'Inspecionando o `p`, a aba Computed mostra `color: rgb(75, 85, 99)` e `font-size: 18px`, herdados da `section`.',
          'Na aba Styles, aparece a seção "Inherited from section" com as declarações que chegaram por herança.',
        ],
      },
      {
        type: 'comparison',
        title: 'Definindo a tipografia do site',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              p { font-family: Georgia, serif; color: #1f2937; }
              li { font-family: Georgia, serif; color: #1f2937; }
              td { font-family: Georgia, serif; color: #1f2937; }
              label { font-family: Georgia, serif; color: #1f2937; }
            `),
            comment:
              'As mesmas declarações repetidas para cada tipo de elemento. Qualquer elemento esquecido, como `dd` ou `figcaption`, fica com a fonte padrão.',
          },
          {
            verdict: 'correta',
            sample: css(`
              p,
              li,
              td,
              label {
                font-family: Georgia, serif;
                color: #1f2937;
              }
            `),
            comment:
              'O agrupamento elimina a repetição, mas a lista continua incompleta e precisa crescer a cada novo elemento usado.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              body {
                font-family: Georgia, serif;
                color: #1f2937;
              }
            `),
            comment:
              'Declarado uma vez no ancestral comum, o estilo chega por herança a todos os elementos de texto. Apenas as exceções precisam de regras próprias.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo valores herdados',
        steps: [
          'Crie uma página com uma `section` contendo um `h2`, um parágrafo e um link.',
          'Na `section`, declare `color: #065f46`, `font-size: 20px`, `border: 2px solid #065f46` e `padding: 16px`.',
          'Antes de abrir no navegador, anote: o parágrafo terá borda? Qual será sua cor? E a cor do link?',
          'Confira na aba Computed. Depois, faça o link usar a mesma cor da seção com `inherit`.',
        ],
        expected:
          'O parágrafo fica verde e com 20px, sem borda nem padding próprios. O `h2` herda a cor, mas não os 20px: o navegador declara para títulos um tamanho relativo ao do pai (`1.5em`), e o `h2` fica com 30px. O link continua azul, porque o navegador declara a cor do `a`. Com `.secao a { color: inherit; }`, ele passa a ser verde.',
        hint: 'Quando um valor não for o esperado, procure na aba Styles uma declaração da "user agent stylesheet", o estilo padrão do navegador.',
      },
    ],
    mistakes: [
      {
        title: 'Esperar que bordas e espaçamentos sejam herdados',
        description:
          'Propriedades de caixa não passam para os filhos. Se os filhos precisam delas, declare nos filhos.',
      },
      {
        title: 'Achar que a herança vence o estilo do navegador',
        description:
          'Links, títulos e botões têm estilos padrão declarados diretamente neles, que vencem a herança. Use `inherit` quando quiser o valor do pai.',
      },
      {
        title: 'Usar `initial` esperando o valor anterior',
        description:
          '`initial` é o valor inicial da especificação, e não o valor que o elemento tinha antes ou o do navegador.',
      },
    ],
    reflection: [
      {
        question:
          'Por que a especificação torna herdadas as propriedades de texto, e não as de caixa?',
        answer:
          'Porque o texto de um bloco costuma manter a mesma aparência em todos os seus descendentes, enquanto caixas como bordas e espaçamentos pertencem a um elemento específico. Herdar bordas faria cada filho ganhar uma borda própria, o que quase nunca é desejado.',
      },
      {
        question: 'Como a herança ajuda a manter um site consistente?',
        answer:
          'Estilos de base declarados uma vez no `body` chegam a todos os elementos, inclusive aos acrescentados no futuro. As regras específicas tratam só das exceções, e o CSS fica menor e mais previsível.',
      },
    ],
    summary: [
      'Propriedades de texto são herdadas; propriedades de caixa não.',
      'Qualquer declaração direta, inclusive do navegador, vence a herança.',
      '`inherit` usa o valor do pai; `initial`, o valor inicial da especificação; `unset` combina os dois conforme a propriedade.',
      'Estilos de base no `body` aproveitam a herança e reduzem repetição.',
    ],
    glossary: [
      { term: 'Herança', definition: 'Passagem do valor de uma propriedade do pai para o filho.' },
      {
        term: 'Valor inicial',
        definition: 'Valor padrão de uma propriedade, definido pela especificação.',
      },
      {
        term: 'Valor calculado (computed)',
        definition: 'Valor final de uma propriedade em um elemento.',
      },
      {
        term: 'Folha de estilos do navegador',
        definition: 'Estilos padrão aplicados pelo navegador (user agent stylesheet).',
      },
    ],
    nextStep:
      'Com seletores, cascata e herança, você controla **onde** os estilos se aplicam. O módulo 3 trata de **quais** valores usar: formatos de cor, unidades de medida e tipografia, começando pelas cores.',
    selfCheck: [
      {
        question: 'Uma `div` tem `padding: 20px`. Seus parágrafos internos terão padding?',
        answer: 'Não, porque `padding` não é herdado.',
      },
      {
        question: 'Por que o link não fica com a cor do parágrafo em que está?',
        answer: 'Porque o navegador declara uma cor para o `a`, e essa declaração vence a herança.',
      },
      {
        question: 'Qual valor faz um elemento usar a cor do pai, mesmo com outras regras?',
        answer: '`color: inherit`, declarado em uma regra que vença as demais.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Inheritance',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Cascade/Inheritance`,
      },
      {
        title: 'Inheritance',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/inheritance',
      },
      {
        title: 'CSS Cascading and Inheritance Level 5',
        source: 'W3C',
        url: 'https://www.w3.org/TR/css-cascade-5/',
      },
    ],
  },
};
