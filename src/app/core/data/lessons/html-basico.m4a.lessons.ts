import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Básico — Módulo 4: Listas e tabelas (aulas 4.1 a 4.3)

export const MODULE_4A: CourseLessonContent = {
  'listas-ordenadas-e-nao-ordenadas': {
    introduction: [
      'Menus de navegação, ingredientes, passos de um tutorial e resultados de uma busca são listas. Marcá-los como lista, e não como parágrafos soltos, informa que os itens formam um conjunto e, em alguns casos, que a ordem entre eles importa.',
      'Nesta aula você vai criar listas não ordenadas e ordenadas, escolher entre elas pelo significado da ordem e usar os atributos que ajustam a numeração.',
    ],
    objectives: [
      'Criar listas não ordenadas com `ul` e `li`',
      'Criar listas ordenadas com `ol` e `li`',
      'Escolher entre lista ordenada e não ordenada conforme o significado da ordem',
      'Usar os atributos `start` e `reversed` para ajustar a numeração',
    ],
    priorKnowledge: [
      'Aninhar elementos e indentar o código (aulas 2.1 e 2.4).',
      'Escrever parágrafos e títulos (aulas 3.1 e 3.2).',
    ],
    body: [
      { type: 'heading', text: 'Por que marcar listas' },
      {
        type: 'paragraph',
        text: 'Ao chegar em uma lista, leitores de tela anunciam "lista, 5 itens" e permitem pular a lista inteira, se ela não interessar. Quem enxerga reconhece o conjunto pelos marcadores. Sem a marcação, essas informações se perdem: os itens viram texto solto.',
      },
      { type: 'heading', text: 'Lista não ordenada: `ul`' },
      {
        type: 'code',
        sample: html(`
          <h2>Ingredientes</h2>
          <ul>
            <li>2 xícaras de farinha</li>
            <li>3 ovos</li>
            <li>1 xícara de leite</li>
          </ul>
        `),
        explanation: [
          '`ul` (*unordered list*) agrupa itens em que a ordem não muda o significado: trocar os ingredientes de lugar não altera a receita.',
          'Cada item fica em um `li` (*list item*). O `ul` só pode ter `li` como filhos diretos.',
          'O navegador exibe marcadores (bolinhas), que o CSS pode trocar ou remover.',
        ],
      },
      { type: 'heading', text: 'Lista ordenada: `ol`' },
      {
        type: 'code',
        sample: html(`
          <h2>Modo de preparo</h2>
          <ol>
            <li>Misture os ovos e o leite.</li>
            <li>Acrescente a farinha aos poucos.</li>
            <li>Asse por 40 minutos a 180 °C.</li>
          </ol>
        `),
        explanation: [
          '`ol` (*ordered list*) é usado quando a **sequência faz parte do conteúdo**: assar antes de misturar estraga a receita.',
          'A numeração é gerada pelo navegador. Não escreva "1.", "2." no texto: ao inserir um item no meio, a numeração automática continua correta, e a manual, não.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'O critério é o significado, não a aparência',
        text: 'Escolha `ol` quando a ordem muda o sentido (passos, ranking, cronologia) e `ul` quando não muda. Se você quer números sem que a ordem importe, ou marcadores em passos, a escolha da aparência é do CSS.',
      },
      { type: 'heading', text: 'Ajustando a numeração' },
      {
        type: 'code',
        sample: html(`
          <ol start="4">
            <li>Desenforme o bolo.</li>
          </ol>

          <ol reversed>
            <li>Terceiro colocado</li>
            <li>Segundo colocado</li>
            <li>Primeiro colocado</li>
          </ol>
        `),
        explanation: [
          '`start="4"` começa a contagem em 4, útil quando os passos continuam depois de um texto explicativo.',
          '`reversed` faz a contagem decrescente (3, 2, 1), como em uma contagem regressiva de colocações.',
          'Também existe `type`, que muda o estilo dos marcadores (`a`, `A`, `i`, `I`), útil quando o tipo da numeração faz parte do conteúdo, como em um documento jurídico.',
        ],
      },
      { type: 'heading', text: 'Listas como estrutura' },
      {
        type: 'paragraph',
        text: 'Muitos componentes de interface são listas sem parecer: um menu de navegação é uma lista de links, uma galeria é uma lista de imagens, uma barra de etapas é uma lista ordenada. Quando você estudar CSS, vai remover os marcadores e mudar o layout desses componentes, mas a marcação continuará comunicando que são conjuntos.',
      },
      {
        type: 'example',
        title: 'Um menu de navegação',
        text: 'Os links do menu formam um conjunto sem ordem obrigatória.',
        sample: html(`
          <ul>
            <li><a href="index.html">Início</a></li>
            <li><a href="eventos/index.html">Eventos</a></li>
            <li><a href="contato.html">Contato</a></li>
          </ul>
        `),
        explanation: [
          'Cada `li` contém um link. O leitor de tela anuncia "lista, 3 itens", e a pessoa sabe quantas opções há antes de percorrê-las.',
        ],
      },
      {
        type: 'comparison',
        title: 'Os passos de um tutorial',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p>1. Baixe o editor.</p>
              <p>2. Instale o editor.</p>
              <p>3. Abra a pasta do projeto.</p>
            `),
            comment:
              'Parecem uma lista, mas são três parágrafos independentes. Leitores de tela não anunciam o conjunto nem a quantidade de passos, e inserir um passo exige renumerar à mão.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <ul>
                <li>Baixe o editor.</li>
                <li>Instale o editor.</li>
                <li>Abra a pasta do projeto.</li>
              </ul>
            `),
            comment:
              'Agora é uma lista de verdade, mas não ordenada: a marcação diz que a ordem não importa, o que é falso para passos de instalação.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <ol>
                <li>Baixe o editor.</li>
                <li>Instale o editor.</li>
                <li>Abra a pasta do projeto.</li>
              </ol>
            `),
            comment:
              'A lista ordenada comunica que a sequência importa, e a numeração é gerada e mantida pelo navegador.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma página de receita',
        steps: [
          'Crie uma página com o `h1` de uma receita e dois `h2`: "Ingredientes" e "Modo de preparo".',
          'Coloque os ingredientes em uma `ul` e os passos em uma `ol`, cada item em um `li`.',
          'Acrescente, entre o terceiro e o quarto passo, um parágrafo de dica e continue a numeração com uma nova `ol` usando `start`.',
          'Responda em um comentário: se você trocar dois ingredientes de lugar, a receita muda? E se trocar dois passos?',
        ],
        expected:
          'Os ingredientes estão em `ul` e os passos em duas `ol`, a segunda com `start="4"`, e a numeração continua de 4 em diante depois da dica. Trocar ingredientes não muda a receita; trocar passos muda. Isso justifica a escolha de cada tipo de lista.',
        hint: 'Se a segunda lista recomeçar em 1, confira se o atributo está na tag `ol`, e não no `li`.',
      },
    ],
    mistakes: [
      {
        title: 'Elementos que não são `li` dentro da lista',
        description:
          'Texto, parágrafos ou títulos como filhos diretos de `ul` ou `ol` deixam o documento inválido. Todo conteúdo fica dentro de um `li`.',
        sample: html(`
          <ul>
            <h3>Frutas</h3>
            <li>Maçã</li>
          </ul>
        `),
      },
      {
        title: 'Numeração escrita à mão',
        description:
          'Escrever "1." no texto de um `li` dentro de `ol` mostra a numeração em dobro. Dentro de `ul` ou de parágrafos, a numeração manual precisa ser corrigida a cada mudança.',
      },
      {
        title: 'Escolher a lista pela aparência',
        description:
          'Usar `ol` só porque números "ficam mais bonitos", ou `ul` em passos porque bolinhas "ficam mais limpas", comunica um significado falso. A aparência é ajustada com CSS.',
      },
    ],
    reflection: [
      {
        question: 'Por que um menu de navegação costuma ser marcado como lista?',
        answer:
          'Porque os links formam um conjunto. A lista informa a quantidade de opções e permite a quem usa leitor de tela reconhecer o menu como um grupo, percorrê-lo ou pulá-lo de uma vez.',
      },
      {
        question:
          'Uma lista de "10 filmes mais assistidos do mês" é ordenada ou não ordenada? E uma lista de "filmes em cartaz"?',
        answer:
          'A primeira é ordenada, porque a posição faz parte da informação (ranking). A segunda é não ordenada, a menos que exista um critério de ordem com significado, como os horários das sessões.',
      },
    ],
    summary: [
      '`ul` agrupa itens sem ordem significativa; `ol`, itens em que a sequência importa.',
      'Os itens ficam em `li`, e só `li` pode ser filho direto de `ul` e `ol`.',
      'A numeração é automática; `start`, `reversed` e `type` ajustam a contagem.',
      'Menus e galerias são listas, mesmo depois de estilizados.',
    ],
    glossary: [
      {
        term: 'Lista não ordenada',
        definition: 'Conjunto de itens sem ordem significativa (`ul`).',
      },
      {
        term: 'Lista ordenada',
        definition: 'Conjunto de itens em que a sequência importa (`ol`).',
      },
      { term: 'Item de lista', definition: 'Elemento `li`, que contém cada item.' },
      { term: 'Marcador', definition: 'Símbolo ou número exibido antes de cada item.' },
    ],
    nextStep:
      'Algumas listas têm subitens, e outras associam termos a definições. A próxima aula trata das listas aninhadas e das listas de definição.',
    selfCheck: [
      {
        question: 'Os passos para trocar um pneu formam qual tipo de lista?',
        answer: 'Ordenada (`ol`), porque a sequência importa.',
      },
      {
        question: 'O que está errado em `<ul><p>Item</p></ul>`?',
        answer: 'O `ul` só aceita `li` como filhos diretos; o texto deve estar em `<li>Item</li>`.',
      },
      {
        question: 'Como fazer uma `ol` começar no número 6?',
        answer: 'Com o atributo `start="6"` na tag `ol`.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: '<ul>: The Unordered List element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/ul`,
      },
      {
        title: '<ol>: The Ordered List element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/ol`,
      },
      {
        title: 'Lists',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/html/lists',
      },
    ],
  },

  'listas-aninhadas-e-de-definicao': {
    introduction: [
      'Nem todo conjunto de itens é plano. Um sumário tem capítulos e seções; um menu tem categorias e subcategorias; um glossário associa cada termo à sua explicação. Para essas estruturas, o HTML oferece **listas aninhadas** e **listas de definição**.',
      'Nesta aula você vai aninhar listas corretamente, criar listas de definição com `dl`, `dt` e `dd` e decidir quando cada estrutura é adequada.',
    ],
    objectives: [
      'Aninhar uma lista dentro de um item de outra lista',
      'Corrigir aninhamentos em que a sublista está fora do `li`',
      'Criar listas de definição com `dl`, `dt` e `dd`',
      'Escolher entre lista aninhada, lista de definição e lista simples para um conjunto de dados',
    ],
    priorKnowledge: ['Criar listas ordenadas e não ordenadas (aula 4.1).'],
    body: [
      { type: 'heading', text: 'Listas aninhadas' },
      {
        type: 'paragraph',
        text: 'Uma sublista representa os itens que pertencem a **um item** da lista principal. Por isso ela fica **dentro do `li`** a que pertence, depois do texto desse item.',
      },
      {
        type: 'code',
        sample: html(`
          <ul>
            <li>Frutas
              <ul>
                <li>Maçã</li>
                <li>Banana</li>
              </ul>
            </li>
            <li>Verduras
              <ul>
                <li>Alface</li>
              </ul>
            </li>
          </ul>
        `),
        explanation: [
          'A sublista de frutas está dentro do `li` "Frutas", que só é fechado depois dela.',
          'Leitores de tela anunciam o nível ("lista, 2 itens, nível 2"), e a pessoa entende que maçã e banana pertencem a frutas.',
          'É possível misturar tipos: uma `ol` de passos pode ter uma `ul` de observações dentro de um passo.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Evite mais de três níveis de aninhamento. Listas muito profundas são difíceis de acompanhar, visualmente e por leitor de tela. Se a estrutura exigir mais níveis, divida o conteúdo em seções com títulos.',
      },
      { type: 'heading', text: 'Listas de definição' },
      {
        type: 'paragraph',
        text: 'A lista de definição, ou **lista de descrição**, associa **termos** a **descrições**. Ela é adequada para glossários, perguntas frequentes curtas e metadados como "Autor: Machado de Assis".',
      },
      {
        type: 'code',
        sample: html(`
          <dl>
            <dt>HTML</dt>
            <dd>Linguagem de marcação que estrutura o conteúdo da página.</dd>

            <dt>CSS</dt>
            <dd>Linguagem de estilos que define a aparência da página.</dd>
          </dl>
        `),
        explanation: [
          '`dl` (*description list*) envolve a lista inteira.',
          '`dt` (*description term*) é o termo; `dd` (*description details*), a descrição.',
          'Um termo pode ter várias descrições, e várias descrições podem compartilhar o mesmo termo.',
        ],
      },
      {
        type: 'example',
        title: 'Ficha de um livro',
        text: 'Pares de nome e valor também são uma lista de descrição.',
        sample: html(`
          <h2>Dom Casmurro</h2>
          <dl>
            <dt>Autor</dt>
            <dd>Machado de Assis</dd>
            <dt>Publicação</dt>
            <dd>1899</dd>
            <dt>Gêneros</dt>
            <dd>Romance</dd>
            <dd>Realismo</dd>
          </dl>
        `),
        explanation: [
          '"Gêneros" tem duas descrições, cada uma em um `dd`.',
          'Uma tabela também poderia exibir essas informações, mas aqui há um único registro com pares de nome e valor. A aula 4.5 detalha esse critério.',
        ],
      },
      {
        type: 'comparison',
        title: 'Um sumário com capítulos e seções',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <ol>
                <li>Introdução</li>
                <ol>
                  <li>Objetivos</li>
                </ol>
                <li>Métodos</li>
              </ol>
            `),
            comment:
              'A sublista está entre dois `li`, como filha direta da `ol`, o que é inválido. Ela não pertence a nenhum item, e o leitor de tela não a associa a "Introdução".',
          },
          {
            verdict: 'correta',
            sample: html(`
              <ol>
                <li>Introdução
                <ol>
                  <li>Objetivos</li>
                </ol></li>
                <li>Métodos</li>
              </ol>
            `),
            comment:
              'O aninhamento está válido: a sublista fica dentro do `li` de "Introdução". A indentação, porém, esconde essa relação.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <ol>
                <li>
                  Introdução
                  <ol>
                    <li>Objetivos</li>
                  </ol>
                </li>
                <li>Métodos</li>
              </ol>
            `),
            comment:
              'Mesma estrutura válida, com indentação que mostra a sublista como parte do item e o fechamento do `li` alinhado com a abertura.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Sumário e glossário de um guia',
        steps: [
          'Crie o sumário de um guia com três capítulos em uma `ol`; o segundo capítulo deve ter duas seções em uma `ol` aninhada.',
          'Abaixo, crie um glossário com três termos do guia usando `dl`, `dt` e `dd`.',
          'Dê a um dos termos duas descrições.',
          'Valide o documento no validador do W3C.',
        ],
        expected:
          'O sumário tem uma `ol` com três `li`, e o segundo `li` contém, depois do texto, uma `ol` com dois `li`. O glossário tem uma `dl` com três `dt`, um deles seguido de dois `dd`. O validador não aponta erros.',
        hint: 'Se o validador reclamar de "Element ol not allowed as child of element ol", a sublista está fora do `li`.',
      },
    ],
    mistakes: [
      {
        title: 'Sublista fora do item',
        description:
          'Colocar a sublista entre dois `li` a deixa sem dono e invalida o documento. Ela deve estar dentro do `li` a que pertence.',
      },
      {
        title: '`dl` para qualquer coisa com negrito',
        description:
          'A lista de definição associa termos a descrições. Usá-la só para ter um item em destaque seguido de texto recuado é escolher pela aparência.',
      },
      {
        title: 'Aninhamento profundo demais',
        description:
          'Quatro ou cinco níveis de listas são difíceis de acompanhar. Prefira dividir o conteúdo em seções com títulos.',
      },
    ],
    reflection: [
      {
        question: 'Por que a sublista precisa ficar dentro do `li`, e não depois dele?',
        answer:
          'Porque o aninhamento expressa pertencimento: os subitens fazem parte daquele item. Fora do `li`, a sublista é um conjunto sem relação com nenhum item, e o documento fica inválido.',
      },
      {
        question:
          'Um FAQ com perguntas e respostas longas, com vários parágrafos cada, é bem representado por uma `dl`?',
        answer:
          'Para respostas curtas, sim. Para respostas longas, com parágrafos e listas, títulos (`h2` ou `h3` para cada pergunta) costumam funcionar melhor: entram no esboço da página e facilitam a navegação.',
      },
    ],
    summary: [
      'Sublistas ficam dentro do `li` a que pertencem.',
      'Mais de três níveis de aninhamento costumam indicar que o conteúdo deve ser dividido em seções.',
      '`dl`, `dt` e `dd` associam termos a descrições: glossários, fichas e pares de nome e valor.',
      'Um termo pode ter várias descrições.',
    ],
    glossary: [
      { term: 'Lista aninhada', definition: 'Lista colocada dentro de um item de outra lista.' },
      { term: 'Lista de descrição', definition: 'Lista de termos e descrições (`dl`).' },
      { term: '`dt`', definition: 'Termo de uma lista de descrição.' },
      { term: '`dd`', definition: 'Descrição associada ao termo anterior.' },
    ],
    nextStep:
      'Listas organizam itens em uma dimensão. Quando as informações se cruzam em linhas e colunas, como horários por dia da semana, é preciso uma tabela, tema da próxima aula.',
    selfCheck: [
      {
        question: 'Onde fica a sublista de "Frutas" em uma lista de categorias?',
        answer: 'Dentro do `li` "Frutas", depois do texto e antes do `</li>`.',
      },
      {
        question:
          'Qual estrutura usar para "Telefone: (11) 5555-0000" e "E-mail: contato@exemplo.com"?',
        answer: 'Uma lista de descrição: `dt` para "Telefone" e "E-mail", `dd` para os valores.',
      },
      {
        question: 'Um `dt` pode ter dois `dd`?',
        answer: 'Sim, quando o termo tem mais de uma descrição.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: '<dl>: The Description List element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/dl`,
      },
      {
        title: '<li>: The List Item element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/li`,
      },
      {
        title: 'Lists',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/html/lists',
      },
    ],
  },

  'estrutura-de-tabelas': {
    introduction: [
      'Um horário de aulas cruza dias da semana com períodos; uma tabela de preços cruza produtos com tamanhos. Quando cada informação depende de **duas** coisas ao mesmo tempo, a linha e a coluna, o conteúdo é uma **tabela de dados**.',
      'Nesta aula você vai montar tabelas com `table`, `tr`, `th` e `td`, entender como o navegador as organiza e associar cada célula de dado aos seus cabeçalhos.',
    ],
    objectives: [
      'Identificar conteúdos que são tabelas de dados',
      'Montar tabelas com `table`, `tr`, `th` e `td`',
      'Usar `th` para cabeçalhos de coluna e de linha',
      'Interpretar uma tabela célula a célula, como faz um leitor de tela',
    ],
    priorKnowledge: [
      'Aninhar e indentar elementos (aulas 2.1 e 2.4).',
      'Criar listas e reconhecer conjuntos de itens (aulas 4.1 e 4.2).',
    ],
    body: [
      { type: 'heading', text: 'O que é uma tabela de dados' },
      {
        type: 'paragraph',
        text: 'Uma tabela de dados organiza informações em **linhas e colunas**, de modo que cada célula só faz sentido junto com o cabeçalho da sua linha e o da sua coluna. "40 minutos" não diz nada sozinho; "Natação, segunda-feira: 40 minutos" diz.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Tabelas não são ferramenta de layout',
        text: 'Até o início dos anos 2000, tabelas eram usadas para posicionar elementos na página. Isso faz leitores de tela anunciarem linhas e colunas que não existem no conteúdo e dificulta a adaptação a telas pequenas. Hoje, o layout é feito com CSS (Flexbox e Grid, no CSS Básico, módulo 5).',
      },
      { type: 'heading', text: 'Os elementos básicos' },
      {
        type: 'code',
        sample: html(`
          <table>
            <tr>
              <th>Atividade</th>
              <th>Segunda</th>
              <th>Quarta</th>
            </tr>
            <tr>
              <th>Natação</th>
              <td>40 min</td>
              <td>40 min</td>
            </tr>
            <tr>
              <th>Corrida</th>
              <td>—</td>
              <td>30 min</td>
            </tr>
          </table>
        `),
        explanation: [
          '`table` envolve a tabela inteira.',
          '`tr` (*table row*) é uma linha. A tabela é escrita **linha por linha**, de cima para baixo.',
          '`th` (*table header*) é uma célula de cabeçalho; `td` (*table data*), uma célula de dado.',
          'A primeira linha tem os cabeçalhos das colunas; o primeiro `th` de cada linha seguinte é o cabeçalho daquela linha.',
          'Células vazias não devem ser omitidas: cada linha precisa do mesmo número de células para que as colunas se alinhem. O travessão indica "sem atividade".',
        ],
      },
      { type: 'heading', text: 'Como um leitor de tela percorre a tabela' },
      {
        type: 'paragraph',
        text: 'O leitor de tela anuncia o tamanho da tabela ("tabela com 3 linhas e 3 colunas") e, ao passar por uma célula de dado, lê os cabeçalhos associados a ela: "Corrida, Quarta, 30 min". Essa associação só funciona se os cabeçalhos estiverem marcados com `th`. Com `td` em negrito no lugar de `th`, a pessoa ouve apenas "30 min" e precisa memorizar a posição de cada coluna.',
      },
      {
        type: 'example',
        title: 'Lendo a tabela como um leitor de tela',
        text: 'Para cada célula de dado, junte o cabeçalho da linha e o da coluna.',
        sample: text(
          `
          Natação, Segunda: 40 min
          Natação, Quarta: 40 min
          Corrida, Segunda: —
          Corrida, Quarta: 30 min
          `,
          'Leitura célula a célula',
        ),
        explanation: [
          'Se alguma célula não fizer sentido nessa leitura, a tabela provavelmente está mal estruturada, ou o conteúdo não é uma tabela.',
        ],
      },
      {
        type: 'comparison',
        title: 'Três marcações para o mesmo horário',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p>Atividade — Segunda — Quarta</p>
              <p>Natação — 40 min — 40 min</p>
              <p>Corrida — 30 min</p>
            `),
            comment:
              'Parágrafos com separadores imitam uma tabela, mas não há colunas. Na última linha, a célula vazia de segunda foi omitida, e o "30 min" parece ser de segunda-feira.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <table>
                <tr><td>Atividade</td><td>Segunda</td><td>Quarta</td></tr>
                <tr><td>Natação</td><td>40 min</td><td>40 min</td></tr>
                <tr><td>Corrida</td><td>—</td><td>30 min</td></tr>
              </table>
            `),
            comment:
              'A estrutura em linhas e colunas está correta e alinhada, mas não há cabeçalhos: o leitor de tela lê "30 min" sem dizer a que atividade e dia ele se refere.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <table>
                <tr><th>Atividade</th><th>Segunda</th><th>Quarta</th></tr>
                <tr><th>Natação</th><td>40 min</td><td>40 min</td></tr>
                <tr><th>Corrida</th><td>—</td><td>30 min</td></tr>
              </table>
            `),
            comment:
              'Cabeçalhos de coluna e de linha marcados com `th`. Cada dado pode ser lido com seu contexto. A próxima aula completa esta tabela com legenda e agrupamentos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma tabela de preços',
        steps: [
          'Monte uma tabela de preços de uma lanchonete com três produtos (linhas) e dois tamanhos, "Pequeno" e "Grande" (colunas).',
          'Marque os nomes dos tamanhos e dos produtos com `th`.',
          'Um dos produtos não existe no tamanho grande: preencha a célula com "Indisponível", sem omiti-la.',
          'Escreva, em um comentário, a leitura célula a célula da tabela, como na seção sobre leitores de tela.',
        ],
        expected:
          'A tabela tem 4 linhas (`tr`): a primeira com uma célula de canto e os dois tamanhos em `th`, e as outras com o nome do produto em `th` seguido de dois `td`. Todas as linhas têm 3 células, e a leitura no comentário faz sentido para cada preço, por exemplo "Suco, Grande: R$ 9,00".',
        hint: 'A célula do canto superior esquerdo pode conter o rótulo das linhas, como "Produto", ou ficar vazia.',
      },
    ],
    mistakes: [
      {
        title: 'Cabeçalhos com `td` em negrito',
        description:
          'A aparência de cabeçalho não cria a associação entre dados e cabeçalhos. Use `th`.',
      },
      {
        title: 'Omitir células vazias',
        description:
          'Uma linha com menos células desalinha todas as colunas seguintes. Escreva a célula, com um traço ou um texto como "Nenhum".',
      },
      {
        title: 'Tabela para posicionar conteúdo',
        description:
          'Colocar um menu à esquerda e o texto à direita usando uma tabela cria uma tabela falsa para leitores de tela. O layout é feito com CSS.',
      },
    ],
    reflection: [
      {
        question: 'Como decidir se um conteúdo é uma tabela de dados?',
        answer:
          'Verificando se cada informação depende de dois critérios ao mesmo tempo, a linha e a coluna. Se cada item faz sentido sozinho, é uma lista. Se a leitura "cabeçalho da linha, cabeçalho da coluna: valor" funciona para todas as células, é uma tabela.',
      },
      {
        question: 'Por que tabelas de layout prejudicam o uso no celular?',
        answer:
          'Porque as colunas de uma tabela ficam lado a lado e não se reorganizam facilmente em telas estreitas. Com CSS, o mesmo conteúdo pode ficar em colunas no computador e empilhado no celular.',
      },
    ],
    summary: [
      'Tabelas organizam dados que dependem de linha e coluna ao mesmo tempo.',
      '`table` envolve, `tr` cria linhas, `th` marca cabeçalhos e `td` marca dados.',
      'Todas as linhas precisam do mesmo número de células.',
      'Leitores de tela associam cada dado aos cabeçalhos `th`; o layout da página não é feito com tabelas.',
    ],
    glossary: [
      {
        term: 'Tabela de dados',
        definition: 'Conteúdo organizado em linhas e colunas que se cruzam.',
      },
      { term: '`tr`', definition: 'Linha da tabela.' },
      { term: '`th`', definition: 'Célula de cabeçalho de uma linha ou coluna.' },
      { term: '`td`', definition: 'Célula de dado.' },
      {
        term: 'Tabela de layout',
        definition: 'Uso inadequado de tabelas para posicionar elementos na página.',
      },
    ],
    nextStep:
      'A tabela desta aula ainda não tem título, agrupamento de linhas nem células que ocupam várias colunas. A próxima aula acrescenta legenda, `thead`, `tbody`, `scope` e mesclagem de células.',
    selfCheck: [
      {
        question: 'Em que ordem as células de uma tabela são escritas no código?',
        answer:
          'Linha por linha, de cima para baixo, e, dentro de cada linha, da esquerda para a direita.',
      },
      {
        question: 'Por que usar `th` e não `td` com negrito nos cabeçalhos?',
        answer:
          'Porque o `th` associa os dados aos cabeçalhos para leitores de tela; o negrito só muda a aparência.',
      },
      {
        question: 'Uma página com menu à esquerda e conteúdo à direita deve usar tabela?',
        answer: 'Não. Isso é layout e deve ser feito com CSS.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<table>: The Table element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/table`,
      },
      {
        title: 'HTML table basics',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/HTML_table_basics`,
      },
      {
        title: 'Tables Tutorial',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/tables/',
      },
    ],
  },
};
