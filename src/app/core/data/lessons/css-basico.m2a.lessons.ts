import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Básico — Módulo 2: Seletores e cascata (aulas 2.1 a 2.3)

export const MODULE_2A: CourseLessonContent = {
  'seletores-de-tipo-classe-e-id': {
    introduction: [
      'Toda regra CSS começa respondendo a uma pergunta: **quais elementos** devem receber este estilo? Todos os parágrafos? Só os avisos? Só o cabeçalho? O seletor é a resposta. Escolher o seletor errado faz o estilo atingir elementos demais, de menos ou tornar-se difícil de sobrescrever.',
      'Nesta aula você vai usar os três seletores básicos (de tipo, de classe e de id), combinar várias classes no mesmo elemento e escolher o seletor adequado a cada necessidade.',
    ],
    objectives: [
      'Usar seletores de tipo, de classe e de id',
      'Aplicar mais de uma classe ao mesmo elemento',
      'Escrever nomes de classe que descrevem a função do elemento',
      'Escolher entre seletor de tipo, de classe e de id conforme o alcance desejado',
    ],
    priorKnowledge: [
      'Escrever regras com seletor, propriedade e valor (aula 1.2).',
      'Ligar uma folha de estilos externa (aula 1.3).',
      'Usar os atributos `class` e `id` no HTML (HTML Básico, aulas 2.1 e 3.3).',
    ],
    body: [
      { type: 'heading', text: 'Seletor de tipo' },
      {
        type: 'paragraph',
        text: 'O **seletor de tipo** usa o nome do elemento e atinge **todos** os elementos daquele tipo na página. É adequado para estilos de base, que valem para o site inteiro, como a altura de linha de todos os parágrafos.',
      },
      {
        type: 'code',
        sample: css(`
          p {
            line-height: 1.6;
          }
        `),
      },
      { type: 'heading', text: 'Seletor de classe' },
      {
        type: 'paragraph',
        text: 'O **seletor de classe** começa com ponto e atinge os elementos com aquela classe no atributo `class`. Classes são **reutilizáveis**: o mesmo nome pode estar em quantos elementos for preciso, de tipos diferentes. É o seletor mais usado no dia a dia.',
      },
      {
        type: 'code',
        sample: css(`
          .aviso {
            color: #b91c1c;
            font-weight: bold;
          }
        `),
        explanation: [
          'Vale para `<p class="aviso">`, `<li class="aviso">` ou qualquer outro elemento com essa classe.',
          'No CSS, o nome vem depois do ponto; no HTML, sem o ponto: `class="aviso"`.',
        ],
      },
      { type: 'heading', text: 'Várias classes no mesmo elemento' },
      {
        type: 'code',
        sample: html(`<p class="aviso aviso-grande">Inscrições encerradas</p>`),
        explanation: [
          'As classes são separadas por espaço. O elemento recebe os estilos de `.aviso` e de `.aviso-grande`.',
          'Isso permite compor estilos: uma classe com o comportamento comum e outra com uma variação.',
        ],
      },
      { type: 'heading', text: 'Seletor de id' },
      {
        type: 'paragraph',
        text: 'O **seletor de id** começa com `#` e atinge o elemento com aquele `id`. Como o `id` é único na página, o seletor atinge **no máximo um** elemento e não pode ser reutilizado. Além disso, ele tem prioridade muito alta na cascata (aula 2.4), o que torna difícil sobrescrevê-lo depois. Por isso, a prática atual é reservar o `id` para links internos e para o JavaScript, e estilizar com classes.',
      },
      {
        type: 'code',
        sample: css(`
          #topo {
            background-color: #101a2c;
          }
        `),
      },
      { type: 'heading', text: 'Nomes de classe' },
      {
        type: 'list',
        items: [
          'Descreva a **função**, e não a aparência: `.aviso`, e não `.texto-vermelho`. Se o aviso mudar para laranja, o nome continua verdadeiro.',
          'Use letras minúsculas e hífens: `.cartao-produto`.',
          'Classes diferenciam maiúsculas de minúsculas: `.Aviso` e `.aviso` são classes diferentes.',
        ],
      },
      {
        type: 'comparison',
        title: 'Destacando os preços de um cardápio',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              #preco1 { color: #15803d; font-weight: bold; }
              #preco2 { color: #15803d; font-weight: bold; }
              #preco3 { color: #15803d; font-weight: bold; }
            `),
            comment:
              'Um id e uma regra para cada preço: o mesmo estilo repetido três vezes. Um quarto prato exige uma nova regra, e qualquer mudança precisa ser feita em todos os lugares.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .verde-negrito {
                color: #15803d;
                font-weight: bold;
              }
            `),
            comment:
              'Uma classe reutilizável resolve a repetição. Mas o nome descreve a aparência: se os preços passarem a ser azuis, o nome mente ou precisa ser trocado em todo o HTML.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .preco {
                color: #15803d;
                font-weight: bold;
              }
            `),
            comment:
              'Uma classe com nome de função: qualquer preço novo só precisa de `class="preco"`, e a aparência pode mudar sem renomear nada.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Estilizando uma página de receitas',
        steps: [
          'Crie uma página com um `header` (`id="topo"`), dois parágrafos comuns e um parágrafo com `class="dica"`.',
          'Com um seletor de tipo, dê a todos os parágrafos `line-height: 1.6`.',
          'Com um seletor de classe, dê à dica cor de fundo `#fef3c7` e espaçamento interno (`padding`) de `8px`.',
          'Acrescente uma segunda classe, `dica-importante`, a uma nova dica, com `font-weight: bold`, e confirme que ela recebe os estilos das duas classes.',
        ],
        expected:
          'Todos os parágrafos têm a mesma altura de linha. As duas dicas têm fundo amarelo-claro, e apenas a segunda fica em negrito, porque só ela tem `dica-importante`. Nas ferramentas do desenvolvedor, o painel Styles da segunda dica mostra as regras de `p`, `.dica` e `.dica-importante`.',
        hint: 'Se o estilo da classe não aparecer, confira o ponto no CSS (`.dica`) e a ausência dele no HTML (`class="dica"`).',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o ponto ou a cerquilha',
        description:
          '`dica { ... }` procura elementos `<dica>`, que não existem. Classe começa com ponto e id com `#`.',
      },
      {
        title: 'Escrever o ponto no HTML',
        description:
          '`class=".dica"` cria uma classe chamada ".dica", com o ponto. No HTML, o nome vai sem ponto.',
      },
      {
        title: 'Estilizar com id',
        description:
          'Regras com id não são reutilizáveis e são difíceis de sobrescrever. Prefira classes para estilos.',
      },
    ],
    reflection: [
      {
        question: 'Por que nomes de classe devem descrever função, e não aparência?',
        answer:
          'Porque a aparência muda com frequência, e a função, não. Um nome como `.texto-vermelho` obriga a editar o HTML quando o design muda; `.aviso` continua correto qualquer que seja a cor.',
      },
      {
        question: 'Quando um seletor de tipo é a melhor escolha?',
        answer:
          'Para estilos de base que valem para todos os elementos daquele tipo no site, como a fonte do `body` ou o espaçamento dos parágrafos. Para casos específicos, classes evitam que o estilo atinja elementos indesejados.',
      },
    ],
    summary: [
      'Seletor de tipo (`p`) atinge todos os elementos do tipo; use para estilos de base.',
      'Seletor de classe (`.aviso`) é reutilizável e é a escolha padrão para estilos.',
      'Seletor de id (`#topo`) atinge um único elemento e tem prioridade alta; evite-o para estilos.',
      'Um elemento pode ter várias classes, separadas por espaço.',
      'Nomes de classe descrevem a função do elemento.',
    ],
    glossary: [
      {
        term: 'Seletor',
        definition: 'Parte da regra que define quais elementos recebem o estilo.',
      },
      { term: 'Seletor de tipo', definition: 'Seletor pelo nome do elemento, como `p`.' },
      { term: 'Seletor de classe', definition: 'Seletor iniciado por ponto, como `.aviso`.' },
      { term: 'Seletor de id', definition: 'Seletor iniciado por `#`, como `#topo`.' },
    ],
    nextStep:
      'Os seletores desta aula escolhem elementos pelo próprio nome, classe ou id. A próxima aula combina seletores para escolher elementos pela posição na árvore e pelos atributos, como "os links dentro do menu".',
    selfCheck: [
      {
        question: 'Qual seletor atinge `<li class="ativo">`?',
        answer: '`.ativo` (ou `li.ativo`, mais específico).',
      },
      {
        question: 'Um id pode ser usado em dois elementos da mesma página?',
        answer: 'Não, o id é único. Para reutilizar, use classe.',
      },
      {
        question: 'Como aplicar as classes `botao` e `botao-primario` ao mesmo elemento?',
        answer: '`class="botao botao-primario"`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Basic CSS selectors',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Basic_selectors`,
      },
      {
        title: 'Class selectors',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Selectors/Class_selectors`,
      },
      {
        title: 'Selectors',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/selectors',
      },
    ],
  },

  'combinadores-e-seletores-de-atributo': {
    introduction: [
      'Às vezes, a melhor forma de escolher elementos não é pelo nome nem pela classe, mas pela **posição**: os links dentro do menu, o parágrafo logo depois de um título. Em outras, é por um **atributo**: os links que abrem em nova aba, os campos de e-mail. Para isso existem os combinadores e os seletores de atributo.',
      'Nesta aula você vai combinar seletores para atingir elementos pela relação entre eles, selecionar elementos por atributos e avaliar quando essas formas são melhores do que acrescentar uma classe.',
    ],
    objectives: [
      'Usar os combinadores de descendente, de filho, de irmão adjacente e de irmãos seguintes',
      'Selecionar elementos por atributos e por valores de atributos',
      'Agrupar seletores com vírgula para aplicar o mesmo estilo',
      'Prever quais elementos um seletor composto atinge em um trecho de HTML',
    ],
    priorKnowledge: [
      'Usar seletores de tipo, classe e id (aula 2.1).',
      'Reconhecer a árvore de elementos: pai, filho e irmão (HTML Básico, aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'Agrupando seletores' },
      {
        type: 'code',
        sample: css(`
          h1,
          h2,
          h3 {
            font-family: Georgia, serif;
          }
        `),
        explanation: [
          'A vírgula aplica o mesmo bloco de declarações a vários seletores, sem repetir o código.',
          'Se um dos seletores do grupo for inválido, o navegador descarta a regra inteira. Escreva um seletor por linha para facilitar a leitura.',
        ],
      },
      { type: 'heading', text: 'Combinadores' },
      {
        type: 'paragraph',
        text: 'Um **combinador** relaciona dois seletores pela posição dos elementos na árvore. O estilo vale sempre para o **último** seletor da cadeia.',
      },
      {
        type: 'list',
        items: [
          '**Descendente** (espaço): `nav a` atinge todo `a` que está **em qualquer nível** dentro de `nav`.',
          '**Filho** (`>`): `ul > li` atinge apenas os `li` que são **filhos diretos** de `ul`, sem os de listas aninhadas.',
          '**Irmão adjacente** (`+`): `h2 + p` atinge o `p` que vem **imediatamente depois** de um `h2`, com o mesmo pai.',
          '**Irmãos seguintes** (`~`): `h2 ~ p` atinge **todos** os `p` que vêm depois de um `h2`, com o mesmo pai.',
        ],
      },
      {
        type: 'example',
        title: 'O primeiro parágrafo de cada seção',
        text: 'Destacar o parágrafo de abertura que vem logo após cada título.',
        sample: css(`
          h2 + p {
            font-size: 1.125rem;
          }
        `),
        explanation: [
          'Só o parágrafo imediatamente depois do `h2` aumenta; os parágrafos seguintes da seção não mudam.',
          'Não foi preciso acrescentar nenhuma classe ao HTML: a posição basta.',
        ],
      },
      { type: 'heading', text: 'Seletores de atributo' },
      {
        type: 'code',
        sample: css(`
          a[target="_blank"] {
            padding-right: 1rem;
          }

          input[type="email"] {
            width: 100%;
          }

          a[href^="https://"] {
            text-decoration-style: dotted;
          }

          a[href$=".pdf"] {
            font-weight: bold;
          }
        `),
        explanation: [
          '`[atributo]` atinge elementos que têm o atributo; `[atributo="valor"]`, os que têm exatamente aquele valor.',
          '`^=` significa "começa com"; `$=`, "termina com"; e `*=`, "contém".',
          'Assim, os links para PDF ficam em negrito sem que alguém precise lembrar de pôr uma classe em cada um.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Posição, atributo ou classe?',
        text: 'Combinadores e atributos são ótimos quando a relação é estável (todo link do menu, todo campo de e-mail). Seletores muito longos, como `main section div ul li a`, quebram quando o HTML muda e são difíceis de sobrescrever. Se precisar de mais de três níveis, uma classe no elemento costuma ser mais clara.',
      },
      {
        type: 'comparison',
        title: 'Estilizando os links do menu',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              body header div nav ul li a {
                color: #ffffff;
              }
            `),
            comment:
              'O seletor reproduz toda a estrutura do HTML. Se alguém remover a `div` ou trocar a lista, o estilo deixa de funcionar. Ele também é muito específico, o que dificulta sobrescrevê-lo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              a {
                color: #ffffff;
              }
            `),
            comment:
              'Funciona para o menu, mas atinge todos os links da página. Os links do texto, sobre fundo claro, ficam brancos e invisíveis.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .menu a {
                color: #ffffff;
              }
            `),
            comment:
              'Uma classe no `nav` e um combinador descendente: atinge exatamente os links do menu e continua funcionando mesmo que a estrutura interna mude.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo e conferindo seletores',
        steps: [
          'Monte o HTML abaixo e, antes de escrever o CSS, anote quais elementos cada seletor vai atingir: `ul > li`, `ul li`, `h2 + p` e `a[href$=".pdf"]`.',
          'Aplique `outline: 2px solid red;` a um seletor por vez e confira sua previsão no navegador.',
          'Escreva um seletor que atinja apenas os links externos (que começam com `https://`).',
        ],
        sample: html(`
          <h2>Materiais</h2>
          <p>Baixe os arquivos da aula.</p>
          <p>Leia antes do encontro.</p>
          <ul>
            <li><a href="aula1.pdf">Aula 1</a></li>
            <li>Extras
              <ul>
                <li><a href="https://developer.mozilla.org/">MDN</a></li>
              </ul>
            </li>
          </ul>
        `),
        expected:
          '`ul > li` atinge os três `li` (cada um é filho direto de algum `ul`); `ul li` atinge os mesmos três. `h2 + p` atinge apenas "Baixe os arquivos da aula.". `a[href$=".pdf"]` atinge o link "Aula 1". O seletor de links externos é `a[href^="https://"]`.',
        hint: 'Para `ul > li`, verifique o pai imediato de cada `li`: o `li` interno é filho do `ul` interno, por isso também é atingido.',
      },
    ],
    mistakes: [
      {
        title: 'Confundir descendente com filho',
        description:
          '`nav a` atinge links em qualquer nível; `nav > a`, só os filhos diretos. Um link dentro de `nav > ul > li` não é atingido por `nav > a`.',
      },
      {
        title: 'Espaço a mais ou a menos',
        description:
          '`p.aviso` é um parágrafo com a classe aviso; `p .aviso` é um elemento com a classe aviso dentro de um parágrafo. Um espaço muda completamente o significado.',
      },
      {
        title: 'Seletores que copiam a estrutura',
        description:
          'Cadeias longas ficam frágeis e muito específicas. Use o menor seletor que identifica os elementos com segurança.',
      },
    ],
    reflection: [
      {
        question: 'Qual a vantagem de `a[href$=".pdf"]` sobre uma classe `.link-pdf`?',
        answer:
          'O seletor de atributo funciona automaticamente para qualquer link de PDF, inclusive os acrescentados no futuro, sem depender de alguém lembrar de pôr a classe. A classe exige disciplina manual e pode ser esquecida.',
      },
      {
        question: 'Por que seletores muito longos são considerados frágeis?',
        answer:
          'Porque dependem de cada nível da estrutura do HTML. Qualquer mudança, como acrescentar uma `div` para o layout, faz o seletor parar de atingir os elementos, e o problema só aparece visualmente.',
      },
    ],
    summary: [
      'A vírgula agrupa seletores com o mesmo estilo.',
      'Combinadores: espaço (descendente), `>` (filho), `+` (irmão adjacente) e `~` (irmãos seguintes).',
      'Seletores de atributo: `[attr]`, `[attr="v"]`, `^=` (começa), `$=` (termina) e `*=` (contém).',
      'Prefira seletores curtos; com mais de três níveis, uma classe costuma ser melhor.',
    ],
    glossary: [
      {
        term: 'Combinador',
        definition: 'Símbolo que relaciona dois seletores pela posição na árvore.',
      },
      { term: 'Descendente', definition: 'Elemento contido em outro, em qualquer nível.' },
      { term: 'Filho direto', definition: 'Elemento contido imediatamente em outro.' },
      { term: 'Irmão', definition: 'Elemento com o mesmo pai que outro.' },
      {
        term: 'Seletor de atributo',
        definition: 'Seletor que escolhe elementos por atributos e seus valores.',
      },
    ],
    nextStep:
      'Os seletores até aqui escolhem elementos que existem no HTML. A próxima aula apresenta pseudoclasses, que selecionam estados como "com o mouse em cima" e "com foco", e pseudoelementos, que estilizam partes de um elemento.',
    selfCheck: [
      {
        question: 'Qual seletor atinge só os `li` filhos diretos de `.menu`?',
        answer: '`.menu > li`.',
      },
      {
        question: 'Que elementos `h2 ~ p` atinge?',
        answer: 'Todos os parágrafos que vêm depois de um `h2`, com o mesmo pai.',
      },
      {
        question: 'Como selecionar todos os campos com o atributo `required`?',
        answer: '`[required]`, ou `input[required]` para limitar aos `input`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Combinators',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Combinators`,
      },
      {
        title: 'Attribute selectors',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Selectors/Attribute_selectors`,
      },
      {
        title: 'Selectors Level 4',
        source: 'W3C',
        url: 'https://www.w3.org/TR/selectors-4/',
      },
    ],
  },

  'pseudo-classes-e-pseudo-elementos': {
    introduction: [
      'Um botão muda de cor quando o mouse passa por cima; um campo ganha destaque quando recebe o foco; o primeiro item de uma lista aparece diferente. Nenhum desses casos corresponde a um elemento ou classe fixos no HTML: são **estados** e **posições**. As pseudoclasses selecionam esses estados, e os pseudoelementos estilizam **partes** de um elemento.',
      'Nesta aula você vai estilizar estados interativos com `:hover`, `:focus-visible` e `:active`, selecionar elementos pela posição com `:first-child` e `:nth-child`, e usar os pseudoelementos `::before`, `::after` e `::first-line`.',
    ],
    objectives: [
      'Estilizar estados interativos com `:hover`, `:focus-visible` e `:active`',
      'Selecionar elementos pela posição com `:first-child`, `:last-child` e `:nth-child()`',
      'Usar os pseudoelementos `::before` e `::after` para conteúdo decorativo',
      'Garantir um indicador de foco visível ao estilizar estados',
    ],
    priorKnowledge: [
      'Usar seletores de classe e combinadores (aulas 2.1 e 2.2).',
      'Navegar por uma página com o teclado (HTML Básico, aula 5.5).',
    ],
    body: [
      { type: 'heading', text: 'Pseudoclasses de estado' },
      {
        type: 'code',
        sample: css(`
          .botao:hover {
            background-color: #1d4ed8;
          }

          .botao:focus-visible {
            outline: 3px solid #f59e0b;
            outline-offset: 2px;
          }

          .botao:active {
            background-color: #1e3a8a;
          }
        `),
        explanation: [
          'A pseudoclasse vem depois do seletor, com dois-pontos e **sem espaço**: `.botao:hover`.',
          '`:hover` vale enquanto o ponteiro está sobre o elemento. Em telas de toque, não há "passar por cima", então nenhuma informação essencial deve depender dele.',
          '`:focus-visible` vale quando o elemento tem foco e o navegador entende que o indicador deve aparecer, como na navegação por teclado.',
          '`:active` vale enquanto o elemento está sendo pressionado.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Nunca remova o foco sem substituí-lo',
        text: 'Muitos sites usam `outline: none` porque o contorno padrão "parece feio". Quem navega pelo teclado perde a única indicação de onde está. Se mudar o estilo de foco, ofereça outro indicador com contraste, como no exemplo acima.',
      },
      {
        type: 'paragraph',
        text: 'Para links, a ordem tradicional é `:link`, `:visited`, `:hover`, `:active`. Como regras com a mesma prioridade são decididas pela ordem no arquivo (aula 2.4), escrever `:hover` antes de `:visited` faria o hover nunca aparecer em links já visitados.',
      },
      { type: 'heading', text: 'Pseudoclasses de posição' },
      {
        type: 'code',
        sample: css(`
          li:first-child {
            font-weight: bold;
          }

          tr:nth-child(even) {
            background-color: #f1f5f9;
          }

          li:not(:last-child) {
            border-bottom: 1px solid #cbd5e1;
          }
        `),
        explanation: [
          '`:first-child` e `:last-child`: o primeiro e o último filho do pai.',
          '`:nth-child(even)` atinge os filhos em posição par; `odd`, os ímpares; `:nth-child(3)`, o terceiro.',
          '`:not()` exclui elementos: aqui, todos os itens menos o último recebem a linha divisória.',
        ],
      },
      { type: 'heading', text: 'Pseudoelementos' },
      {
        type: 'paragraph',
        text: 'Pseudoelementos usam **dois** dois-pontos e estilizam uma parte do elemento, ou criam uma caixa extra dentro dele. `::before` e `::after` inserem conteúdo antes ou depois do conteúdo do elemento, com a propriedade obrigatória `content`.',
      },
      {
        type: 'code',
        sample: css(`
          a[href$=".pdf"]::after {
            content: " (PDF)";
          }

          .citacao::before {
            content: "“";
            font-size: 2rem;
          }

          p::first-line {
            font-variant: small-caps;
          }
        `),
        explanation: [
          'O primeiro exemplo acrescenta " (PDF)" depois de todo link para PDF.',
          '`::first-line` estiliza a primeira linha do texto, qualquer que seja o tamanho da tela.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Conteúdo inserido com `content` não pode ser selecionado nem copiado como texto comum, e leitores de tela podem ou não anunciá-lo. Use-o para decoração e complementos; informações essenciais devem estar no HTML.',
      },
      {
        type: 'comparison',
        title: 'O estado de foco de um botão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .botao:focus {
                outline: none;
              }
            `),
            comment:
              'Remove o contorno de foco e não oferece nada no lugar. Quem usa teclado não sabe qual elemento está ativo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .botao:hover,
              .botao:focus {
                background-color: #1d4ed8;
              }
            `),
            comment:
              'O foco tem um indicador, o mesmo do hover. Mas `:focus` aparece também ao clicar com o mouse, e só a mudança de cor de fundo pode ter pouco contraste com o estado normal.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .botao:hover {
                background-color: #1d4ed8;
              }

              .botao:focus-visible {
                outline: 3px solid #f59e0b;
                outline-offset: 2px;
              }
            `),
            comment:
              'Hover e foco têm indicadores distintos. O contorno de foco aparece na navegação por teclado, com cor contrastante e afastado do botão para não se confundir com a borda.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma lista de tarefas com estados',
        steps: [
          'Crie uma lista com cinco links e estilize-a: itens alternados com fundo diferente (`:nth-child`) e linha divisória em todos menos no último (`:not(:last-child)`).',
          'Dê aos links um `:hover` com sublinhado e um `:focus-visible` com contorno de 3px.',
          'Acrescente " ↗" depois dos links externos com `::after` e `content`.',
          'Navegue pela lista apenas com Tab e confirme que o foco é sempre visível.',
        ],
        expected:
          'Os itens pares têm fundo diferente, só o último fica sem linha divisória e os links externos exibem a seta depois do texto. Ao navegar com Tab, cada link mostra o contorno; ao passar o mouse, aparece o sublinhado.',
        hint: 'Para selecionar os links externos, combine o seletor de atributo da aula anterior com o pseudoelemento: `a[href^="https://"]::after`.',
      },
    ],
    mistakes: [
      {
        title: 'Espaço antes da pseudoclasse',
        description:
          '`.botao :hover` significa "um elemento com hover dentro de `.botao`". Sem espaço, `.botao:hover`, é o próprio botão.',
      },
      {
        title: '`::before` sem `content`',
        description:
          'Sem a propriedade `content`, mesmo vazia (`content: ""`), o pseudoelemento não é criado.',
      },
      {
        title: 'Informação só no hover',
        description:
          'Texto que só aparece com o mouse em cima fica inacessível em telas de toque e no teclado.',
      },
    ],
    reflection: [
      {
        question: 'Por que `:focus-visible` é preferível a `:focus` para o contorno de foco?',
        answer:
          'Porque o navegador mostra o indicador quando ele é útil, como na navegação por teclado, e pode omiti-lo ao clicar com o mouse. Assim, o indicador fica garantido para quem precisa, sem incomodar quem clica.',
      },
      {
        question: 'Quando usar `::after` em vez de escrever o texto no HTML?',
        answer:
          'Quando o conteúdo é decorativo ou derivado de outra informação, como indicar " (PDF)" a partir do endereço. Informações essenciais ficam no HTML, onde são acessíveis e copiáveis.',
      },
    ],
    summary: [
      'Pseudoclasses (`:`) selecionam estados e posições; pseudoelementos (`::`) estilizam partes do elemento.',
      '`:hover`, `:focus-visible` e `:active` estilizam a interação; o foco precisa ser sempre visível.',
      '`:first-child`, `:last-child`, `:nth-child()` e `:not()` selecionam pela posição.',
      '`::before` e `::after` exigem `content` e servem para conteúdo decorativo.',
    ],
    glossary: [
      { term: 'Pseudoclasse', definition: 'Seletor de estado ou posição, iniciado por `:`.' },
      {
        term: 'Pseudoelemento',
        definition: 'Seletor de uma parte do elemento, iniciado por `::`.',
      },
      { term: 'Foco', definition: 'Estado do elemento que recebe as ações do teclado.' },
      {
        term: '`content`',
        definition: 'Propriedade que define o conteúdo de `::before` e `::after`.',
      },
    ],
    nextStep:
      'Com tantas formas de selecionar, duas regras podem atingir o mesmo elemento e definir valores diferentes. A próxima aula explica como o navegador decide qual vence: a cascata e a especificidade.',
    selfCheck: [
      {
        question: 'Qual seletor estiliza as linhas ímpares de uma tabela?',
        answer: '`tr:nth-child(odd)`.',
      },
      {
        question: 'Por que `::before` às vezes não aparece?',
        answer: 'Provavelmente falta a propriedade `content`.',
      },
      {
        question: 'É aceitável usar `outline: none` no foco?',
        answer: 'Apenas se outro indicador de foco visível e contrastante for oferecido.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Pseudo-classes and pseudo-elements',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Pseudo_classes_and_elements`,
      },
      {
        title: ':focus-visible',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Selectors/:focus-visible`,
      },
      {
        title: 'Pseudo-classes',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/pseudo-classes',
      },
    ],
  },
};
