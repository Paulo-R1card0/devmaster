import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN, text } from './helpers';
import { MODULE_2 } from './javascript-avancado.m2.lessons';
import { MODULE_3 } from './javascript-avancado.m3.lessons';
import { MODULE_4 } from './javascript-avancado.m4.lessons';
import { MODULE_5 } from './javascript-avancado.m5.lessons';

// JavaScript Avançado — Módulo 1: Escopo, closures e this

const REF = `${MDN}/Web/JavaScript/Reference`;

const MODULE_1: CourseLessonContent = {
  'contexto-de-execucao-e-hoisting': {
    introduction: [
      'Para prever o comportamento de um código JavaScript com segurança, não basta ler as linhas de cima para baixo. Antes de executar qualquer linha, o motor da linguagem prepara um **contexto de execução**, registrando as declarações daquele trecho. É essa preparação que explica por que algumas funções podem ser chamadas antes de declaradas, e por que algumas variáveis existem, mas não podem ser lidas.',
      'Nesta aula você vai entender as duas fases de um contexto de execução, a pilha de chamadas e o comportamento de `var`, `let`, `const`, `function` e `class` durante a preparação, conhecido como hoisting.',
    ],
    objectives: [
      'Descrever as fases de criação e de execução de um contexto',
      'Acompanhar a pilha de chamadas durante a execução de funções',
      'Prever o efeito do hoisting em `var`, `let`, `const`, funções e classes',
      'Explicar a zona morta temporal (TDZ)',
    ],
    priorKnowledge: [
      'Variáveis com `let` e `const` e escopo de variáveis (JavaScript Básico, aulas 2.1 e 4.3).',
      'Declaração de funções e arrow functions (JavaScript Básico, aulas 4.1 e 4.4).',
      'Código síncrono e a pilha de execução vista de fora (JavaScript Intermediário, aula 4.1).',
    ],
    body: [
      { type: 'heading', text: 'Contextos e a pilha de chamadas' },
      {
        type: 'paragraph',
        text: 'Ao iniciar um script, o motor cria o **contexto global**. Cada chamada de função cria um novo contexto, empilhado sobre o anterior na **pilha de chamadas** (call stack). Quando a função termina, seu contexto é removido e a execução volta ao contexto de baixo.',
      },
      {
        type: 'code',
        sample: js(
          `
          function calcularTotal(itens) {
            return somar(itens) * 1.1;
          }

          function somar(itens) {
            return itens.reduce((a, b) => a + b, 0);
          }

          calcularTotal([10, 20]);
          `,
        ),
        explanation: [
          'Pilha durante a execução: global → `calcularTotal` → `somar` → (callback do `reduce`).',
          'Quando um erro acontece, o "stack trace" exibido no console é justamente essa pilha, do contexto mais recente ao mais antigo.',
          'Recursão sem condição de parada empilha contextos até estourar o limite: o erro "Maximum call stack size exceeded".',
        ],
      },
      { type: 'heading', text: 'As duas fases' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Criação**: o motor percorre o trecho de código e registra todas as declarações no ambiente do contexto. Funções declaradas são registradas já com seu corpo; variáveis com `var` são registradas com o valor `undefined`; `let`, `const` e `class` são registradas, mas ficam **não inicializadas**.',
          '**Execução**: as linhas são executadas em ordem, atribuindo valores e chamando funções.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O termo **hoisting** ("içamento") descreve o efeito dessa fase de criação: as declarações se comportam como se tivessem sido movidas para o topo do seu escopo. Nada é movido de fato; elas apenas já existem quando a execução começa.',
      },
      { type: 'heading', text: 'Hoisting em cada tipo de declaração' },
      {
        type: 'code',
        sample: js(
          `
          saudar();            // 'Olá!': declarações de função são içadas por completo
          console.log(total);  // undefined: var é içada e inicializada com undefined

          function saudar() {
            console.log('Olá!');
          }
          var total = 100;
          `,
        ),
      },
      {
        type: 'code',
        sample: js(
          `
          console.log(limite); // ReferenceError: Cannot access 'limite' before initialization
          let limite = 10;

          calcular(); // TypeError: calcular is not a function
          var calcular = function () {};
          `,
        ),
        explanation: [
          '`let` (assim como `const` e `class`) também é registrada na fase de criação, mas não pode ser acessada antes da linha da declaração.',
          'Uma **expressão** de função atribuída a `var` segue a regra da variável: no momento da chamada, `calcular` vale `undefined`, e chamar `undefined` gera `TypeError`.',
          'Se fosse `const calcular = function () {}`, o erro seria `ReferenceError`, pela zona morta temporal.',
        ],
      },
      { type: 'heading', text: 'Zona morta temporal (TDZ)' },
      {
        type: 'paragraph',
        text: 'O trecho entre o início do escopo e a linha da declaração de `let`, `const` ou `class` é chamado de **zona morta temporal** (temporal dead zone). Nesse trecho, a variável existe no ambiente, mas qualquer acesso gera `ReferenceError`. A TDZ é intencional: ela transforma em erro imediato o uso de uma variável antes de ela ter um valor, um bug que com `var` passaria silenciosamente como `undefined`.',
      },
      {
        type: 'code',
        sample: js(
          `
          const preco = 50;

          function exibir() {
            console.log(preco); // ReferenceError, e não 50
            const preco = 80;
          }

          exibir();
          `,
        ),
        explanation: [
          'A `const preco` interna é registrada no contexto da função durante a criação e **sombreia** a `preco` global.',
          'O `console.log` acontece dentro da TDZ da variável interna, por isso gera erro em vez de usar a global.',
          'Esse exemplo mostra que hoisting e escopo atuam juntos, o tema da próxima aula.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Na prática moderna: use `const` por padrão, `let` quando a variável precisar ser reatribuída e evite `var`. Declare variáveis antes de usá-las e organize funções de forma que a leitura de cima para baixo faça sentido, sem depender do hoisting.',
      },
      {
        type: 'example',
        title: 'Prevendo a saída',
        text: 'Antes de executar, escreva o que cada linha vai imprimir. Depois confira no console.',
        sample: js(
          `
          console.log(typeof iniciar);
          console.log(typeof config);

          var config = { tema: 'escuro' };
          function iniciar() {}

          console.log(typeof config);
          `,
        ),
        explanation: [
          'Primeira linha: `"function"`, pois a declaração foi registrada com o corpo.',
          'Segunda linha: `"undefined"`, pois `config` existe, mas ainda não recebeu valor.',
          'Última linha: `"object"`, pois a atribuição já aconteceu na fase de execução.',
        ],
      },
      {
        type: 'comparison',
        title: 'Inicializando uma aplicação que depende de configuração',
        text: 'As três versões produzem o mesmo resultado quando tudo dá certo. A diferença aparece quando alguém reorganiza o arquivo.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              iniciar(); // TypeError: Cannot read properties of undefined (reading 'tema')

              var config = carregarConfig();
              function iniciar() {
                console.log(config.tema);
              }
              function carregarConfig() {
                return { tema: 'escuro' };
              }
            `),
            comment:
              'O hoisting permite chamar `iniciar` antes de `config` receber valor, e `var` entrega `undefined` em silêncio. O erro aparece dentro de `iniciar`, longe da causa (a ordem das linhas), e muda de lugar a cada reorganização do arquivo.',
          },
          {
            verdict: 'correta',
            sample: js(`
              function carregarConfig() {
                return { tema: 'escuro' };
              }
              const config = carregarConfig();

              function iniciar() {
                console.log(config.tema);
              }
              iniciar(); // 'escuro'
            `),
            comment:
              'Com `const` e a chamada depois da declaração, a ordem de leitura é a ordem de execução, e um uso antecipado viraria `ReferenceError` imediato. Mas `iniciar` ainda depende de uma variável externa que não aparece na sua assinatura.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function carregarConfig() {
                return { tema: 'escuro' };
              }
              function iniciar(config) {
                console.log(config.tema);
              }

              iniciar(carregarConfig()); // 'escuro'
            `),
            comment:
              'A dependência vira parâmetro: `iniciar` não depende da ordem das declarações nem de variáveis externas, pode ser testada com qualquer configuração e só é chamada no fim, quando tudo já foi declarado.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Em equipes, essa disciplina costuma ser reforçada por ferramentas: linters como o ESLint têm regras que acusam o uso de um nome antes da declaração (`no-use-before-define`) e o uso de `var` (`no-var`). O objetivo não é decorar o hoisting para tirar proveito dele, e sim conhecê-lo para reconhecer os defeitos que ele produz em código legado.',
      },
      {
        type: 'practice',
        title: 'Prevendo a saída antes de executar',
        text: 'Para cada trecho, escreva a saída prevista e a justificativa. Só então execute no console (um trecho de cada vez, recarregando a página entre eles).',
        steps: [
          'Trecho 1: `console.log(a); var a = 1;`',
          'Trecho 2: `console.log(b); let b = 2;`',
          'Trecho 3: `saudar(); function saudar() { console.log("oi"); }`',
          'Trecho 4: `falar(); const falar = () => console.log("olá");`',
        ],
        expected:
          '1: `undefined`, porque `var` é içada e inicializada com `undefined`. 2: `ReferenceError`, porque `b` está na zona morta temporal. 3: `oi`, porque declarações de função são içadas com o corpo. 4: `ReferenceError`, porque `falar` é uma constante na zona morta temporal; a arrow function é uma expressão atribuída, não uma declaração de função.',
        hint: 'Separe declarações de função (`function nome() {}`) de expressões de função atribuídas a variáveis: só as primeiras sobem com o corpo.',
      },
    ],
    mistakes: [
      {
        title: 'Achar que `let` e `const` não sofrem hoisting',
        description:
          'Elas são registradas na fase de criação, o que explica o `ReferenceError` específico ("before initialization") e o sombreamento de variáveis externas. A diferença é que não são inicializadas.',
      },
      {
        title: 'Confundir declaração e expressão de função',
        description:
          '`function f() {}` é içada com o corpo. `const f = function () {}` e `const f = () => {}` seguem as regras da variável e não podem ser chamadas antes da linha.',
      },
      {
        title: 'Declarar `var` dentro de blocos esperando escopo de bloco',
        description:
          '`var` dentro de um `if` ou `for` pertence à função inteira (ou ao escopo global). Esse comportamento é detalhado na próxima aula.',
      },
    ],
    summary: [
      'Cada chamada de função cria um contexto de execução, empilhado na pilha de chamadas.',
      'Na fase de criação, as declarações são registradas; na execução, as linhas rodam em ordem.',
      'Funções declaradas são içadas com o corpo; `var` é inicializada com `undefined`.',
      '`let`, `const` e `class` ficam na zona morta temporal até a linha da declaração.',
    ],
    reflection: [
      {
        question:
          'Se `let` e `const` também sofrem hoisting, por que acessá-las antes da declaração gera erro?',
        answer:
          'Porque, na fase de criação, o nome é registrado no escopo, mas não é inicializado. Até a execução chegar à linha da declaração, a variável fica na zona morta temporal, e qualquer acesso lança `ReferenceError`. Isso torna os erros visíveis, ao contrário de `var`, que devolve `undefined` silenciosamente.',
      },
      {
        question: 'Como a pilha de chamadas ajuda a ler uma mensagem de erro?',
        answer:
          'O rastro da pilha (stack trace) lista as funções que estavam em execução quando o erro aconteceu, da mais recente para a mais antiga. Ele mostra o caminho que levou ao erro, e não só a linha final, o que ajuda a encontrar a chamada que passou o valor inválido.',
      },
    ],
    glossary: [
      {
        term: 'Contexto de execução',
        definition:
          'Ambiente criado para executar um trecho de código, com suas variáveis e o valor de `this`.',
      },
      {
        term: 'Pilha de chamadas',
        definition: 'Estrutura que registra os contextos de execução ativos, um sobre o outro.',
      },
      {
        term: 'Hoisting (içamento)',
        definition: 'Registro das declarações no início do escopo, durante a fase de criação.',
      },
      {
        term: 'Zona morta temporal (TDZ)',
        definition:
          'Período entre o início do escopo e a declaração de `let`, `const` ou `class`, em que o acesso gera erro.',
      },
    ],
    nextStep:
      'O registro das declarações acontece em escopos. A próxima aula estuda como esses escopos se organizam e como o motor encontra cada nome.',
    selfCheck: [
      {
        question: 'Qual é o valor de uma variável `var` acessada antes da declaração?',
        answer: '`undefined`.',
      },
      {
        question:
          'Uma função declarada com `function` pode ser chamada antes da linha da declaração?',
        answer: 'Sim, porque é içada com o corpo.',
      },
      {
        question: 'Que erro ocorre ao acessar uma `const` na zona morta temporal?',
        answer: '`ReferenceError`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Hoisting',
        source: 'MDN Web Docs (glossário, em inglês)',
        url: `${MDN}/Glossary/Hoisting`,
      },
      {
        title: 'let: temporal dead zone',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Statements/let`,
      },
      {
        title: 'Call stack',
        source: 'MDN Web Docs (glossário, em inglês)',
        url: `${MDN}/Glossary/Call_stack`,
      },
    ],
  },

  'escopo-lexico': {
    introduction: [
      'Escopo é a região do código em que um nome (variável, função, classe) é visível. O JavaScript usa **escopo léxico**: a visibilidade é definida pelo lugar em que o código foi **escrito**, e não pelo lugar em que é executado. Isso permite saber, apenas lendo o código, a qual variável cada nome se refere.',
      'Nesta aula você vai conhecer os níveis de escopo, a cadeia de escopos que o motor percorre para encontrar uma variável, o sombreamento e as diferenças entre `var` e `let` em blocos, a base indispensável para entender closures.',
    ],
    objectives: [
      'Diferenciar escopo global, de módulo, de função e de bloco',
      'Explicar como a cadeia de escopos resolve um identificador',
      'Prever o resultado de variáveis sombreadas',
      'Avaliar o menor escopo adequado para cada variável, evitando vazamentos para o escopo global',
    ],
    priorKnowledge: [
      'Contexto de execução, pilha de chamadas e hoisting (aula 1.1).',
      'Escopo de variáveis, visto pelo lado do uso (JavaScript Básico, aula 4.3).',
      'Funções que guardam estado, usadas na interface (JavaScript Intermediário, aula 5.1).',
    ],
    body: [
      { type: 'heading', text: 'Níveis de escopo' },
      {
        type: 'list',
        items: [
          '**Global**: nomes declarados fora de qualquer função ou bloco em um script comum. São visíveis em todo o código.',
          '**Módulo**: em arquivos carregados como módulo (`type="module"`), cada arquivo tem seu próprio escopo; nada vaza para o global sem `export`.',
          '**Função**: cada função cria um escopo para seus parâmetros e variáveis.',
          '**Bloco**: chaves de `if`, `for`, `while` ou um bloco `{ }` isolado criam escopo para `let`, `const` e `class` (mas não para `var`).',
        ],
      },
      { type: 'heading', text: 'A cadeia de escopos' },
      {
        type: 'paragraph',
        text: 'Escopos se aninham conforme o código é escrito. Ao encontrar um nome, o motor procura no escopo atual; se não encontrar, sobe para o escopo que **envolve o código na escrita**, e assim por diante até o global. Se não encontrar em lugar nenhum, gera `ReferenceError`.',
      },
      {
        type: 'code',
        sample: js(
          `
          const plataforma = 'DevMaster';

          function curso(nome) {
            const nivel = 'avançado';

            function descrever() {
              return \`\${nome} (\${nivel}) na \${plataforma}\`;
            }

            return descrever();
          }

          curso('JavaScript'); // 'JavaScript (avançado) na DevMaster'
          `,
        ),
        explanation: [
          '`descrever` não declara nenhuma variável, mas acessa três de escopos externos.',
          '`nome` e `nivel` são encontrados no escopo de `curso`; `plataforma`, no global.',
          'A busca só sobe, nunca desce: o escopo global não enxerga `nivel`.',
        ],
      },
      { type: 'heading', text: 'Léxico, não dinâmico' },
      {
        type: 'code',
        sample: js(
          `
          const mensagem = 'global';

          function mostrar() {
            console.log(mensagem);
          }

          function executar() {
            const mensagem = 'local de executar';
            mostrar();
          }

          executar(); // 'global'
          `,
        ),
        explanation: [
          '`mostrar` foi **escrita** no escopo global, então é lá que ela procura `mensagem`.',
          'O fato de ter sido **chamada** de dentro de `executar` não importa. Essa é a definição de escopo léxico.',
          'Guarde este exemplo: o `this`, que você vai estudar na aula 1.4, funciona de forma diferente e depende de como a função é chamada.',
        ],
      },
      { type: 'heading', text: 'Sombreamento' },
      {
        type: 'paragraph',
        text: 'Quando um escopo interno declara um nome que já existe em um escopo externo, a declaração interna **sombreia** a externa: dentro daquele escopo, a variável externa fica inacessível pelo nome. Sombrear é permitido, mas costuma prejudicar a leitura; use nomes diferentes quando os valores tiverem significados diferentes.',
      },
      { type: 'heading', text: '`var` versus `let` em blocos' },
      {
        type: 'code',
        sample: js(
          `
          if (true) {
            var a = 1;
            let b = 2;
          }
          console.log(a); // 1: var ignora o bloco e pertence à função/global
          console.log(b); // ReferenceError: b só existe dentro do bloco
          `,
        ),
      },
      {
        type: 'code',
        sample: js(
          `
          const comVar = [];
          for (var i = 0; i < 3; i++) {
            comVar.push(() => i);
          }
          console.log(comVar.map((f) => f())); // [3, 3, 3]

          const comLet = [];
          for (let j = 0; j < 3; j++) {
            comLet.push(() => j);
          }
          console.log(comLet.map((f) => f())); // [0, 1, 2]
          `,
        ),
        explanation: [
          'Com `var`, existe uma única variável `i` para todo o laço. As três funções se referem a ela, que termina valendo `3`.',
          'Com `let`, cada volta do laço cria uma nova variável `j`. Cada função guarda a sua.',
          'As funções "lembram" das variáveis do escopo em que foram criadas: isso é um closure, o tema da próxima aula.',
        ],
      },
      {
        type: 'example',
        title: 'Isolando código com escopo de módulo',
        text: 'Em scripts comuns, variáveis declaradas no topo com `var` e funções declaradas viram propriedades do objeto global (`window`), e podem colidir com nomes de outros scripts. Carregar o arquivo como módulo resolve isso:',
        sample: text(
          `
          <script type="module" src="js/app.js"></script>

          // Em app.js, este nome é visível apenas dentro do módulo:
          const contador = 0;
          `,
          'index.html + app.js',
        ),
        explanation: [
          'Módulos também executam com `defer` automaticamente e em modo estrito.',
          'Você vai estudar módulos em detalhes no módulo 3 deste curso.',
        ],
      },
      {
        type: 'comparison',
        title: 'Somando o total de um carrinho',
        text: 'Quanto menor o escopo de uma variável e menos vezes ela muda, menos lugares do código podem interferir nela.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              function calcularTotal(itens) {
                total = 0; // sem declaração: vira variável global (fora do modo estrito)
                for (var i = 0; i < itens.length; i++) {
                  total += itens[i].preco;
                }
                return total;
              }
              calcularTotal([{ preco: 10 }, { preco: 5 }]);
              console.log(typeof total, typeof i); // 'number' 'undefined'
            `),
            comment:
              '`total` vaza para o escopo global e pode ser sobrescrito por qualquer outro script; `i` pertence à função inteira, e não ao laço. Em um módulo (modo estrito), a primeira linha já lançaria `ReferenceError`.',
          },
          {
            verdict: 'correta',
            sample: js(`
              function calcularTotal(itens) {
                let total = 0;
                for (let i = 0; i < itens.length; i++) {
                  total += itens[i].preco;
                }
                return total;
              }
              console.log(calcularTotal([{ preco: 10 }, { preco: 5 }])); // 15
            `),
            comment:
              'Cada nome fica no menor escopo necessário: `total` na função e `i` no bloco do laço. Nada vaza, mas ainda há um acumulador mutável e um índice para acompanhar.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const calcularTotal = (itens) =>
                itens.reduce((soma, item) => soma + item.preco, 0);

              console.log(calcularTotal([{ preco: 10 }, { preco: 5 }])); // 15
            `),
            comment:
              'Não há variável mutável nem índice: `soma` e `item` são parâmetros do callback, com escopo restrito a uma chamada. A função fica pura e mais fácil de testar e de ler.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Rastreando a cadeia de escopos',
        text: 'Analise o código abaixo antes de executá-lo.',
        steps: [
          'Desenhe os escopos (global, função `externa`, função `interna`, bloco do `if`) como caixas aninhadas.',
          'Para cada `console.log`, indique o valor exibido e em qual escopo o nome foi encontrado.',
          'Execute e confira.',
          'Troque `let nivel` dentro do `if` por `var nivel` e explique o que muda.',
        ],
        sample: js(
          `
        const nivel = 'global';

        function externa() {
          const nivel = 'externa';

          function interna() {
            if (true) {
              let nivel = 'bloco';
              console.log(nivel);
            }
            console.log(nivel);
          }

          interna();
        }

        externa();
        console.log(nivel);
      `,
        ),
        expected:
          'Saída: `bloco`, `externa` e `global`. O primeiro `nivel` é encontrado no próprio bloco; o segundo sobe de `interna` para `externa`; o terceiro está no escopo global. Com `var nivel` dentro do `if`, a declaração pertence à função `interna`, e o segundo `console.log` passa a exibir `bloco`.',
        hint: 'Cada nome é procurado de dentro para fora, a partir do local onde está escrito, e a busca para no primeiro escopo que o contém.',
      },
    ],
    mistakes: [
      {
        title: 'Criar variáveis globais sem querer',
        description:
          'Atribuir a um nome nunca declarado (`total = 10`) cria uma propriedade global em modo não estrito. Em modo estrito, presente em módulos e classes, isso gera `ReferenceError`. Sempre declare com `const` ou `let`.',
      },
      {
        title: 'Esperar que o escopo dependa de quem chama',
        description:
          'Uma função usa as variáveis do lugar onde foi escrita. Passe dados por parâmetros quando a função precisar de valores do contexto de quem a chama.',
      },
      {
        title: 'Usar `var` em laços com funções assíncronas',
        description:
          'Callbacks de `setTimeout` ou de eventos criados em um laço com `var` enxergam todos o valor final do contador. Use `let`.',
      },
    ],
    summary: [
      'O escopo define onde um nome é visível: global, módulo, função ou bloco.',
      'O motor resolve nomes subindo pela cadeia de escopos definida na escrita do código.',
      'Escopo léxico significa que o local da escrita importa, e não o local da chamada.',
      '`let` e `const` respeitam blocos; `var` pertence à função ou ao escopo global.',
    ],
    reflection: [
      {
        question: 'O que significa dizer que o escopo do JavaScript é léxico, e não dinâmico?',
        answer:
          'Significa que o escopo de uma função é definido pelo lugar onde ela foi escrita no código, e não pelo lugar de onde é chamada. Uma função chamada dentro de outra não enxerga as variáveis de quem a chamou, a menos que tenha sido escrita dentro dela.',
      },
      {
        question: 'Por que variáveis globais criadas sem querer são perigosas?',
        answer:
          'Porque podem ser lidas e alteradas por qualquer parte do programa e por outros scripts da página, causando colisões de nomes e comportamentos difíceis de rastrear. Usar `const`/`let`, módulos e o modo estrito evita a criação acidental.',
      },
    ],
    glossary: [
      {
        term: 'Escopo',
        definition: 'Região do código em que um nome é visível.',
      },
      {
        term: 'Escopo léxico',
        definition: 'Escopo determinado pela posição em que o código foi escrito.',
      },
      {
        term: 'Cadeia de escopos',
        definition:
          'Sequência de escopos aninhados percorrida, de dentro para fora, para resolver um nome.',
      },
      {
        term: 'Sombreamento',
        definition:
          'Declaração de um nome em um escopo interno que esconde o mesmo nome de um escopo externo.',
      },
      {
        term: 'Escopo de módulo',
        definition: 'Escopo próprio de cada arquivo carregado como módulo ES.',
      },
    ],
    nextStep:
      'A próxima aula mostra a consequência mais poderosa do escopo léxico: funções que continuam acessando o escopo em que nasceram, os closures.',
    selfCheck: [
      {
        question: '`let` declarado dentro de um `if` é visível fora do bloco?',
        answer: 'Não. `let` e `const` têm escopo de bloco.',
      },
      {
        question: 'Em que direção a cadeia de escopos é percorrida?',
        answer: 'De dentro para fora, do escopo atual até o global.',
      },
      {
        question: 'Uma função consegue ler as variáveis locais de quem a chamou?',
        answer: 'Não, a menos que tenha sido escrita dentro dessa função.',
      },
    ],
    estimatedMinutes: 70,
    references: [
      {
        title: 'Scope',
        source: 'MDN Web Docs (glossário, em inglês)',
        url: `${MDN}/Glossary/Scope`,
      },
      {
        title: 'Variable scope, closure',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/closure',
      },
      {
        title: 'The old "var"',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/var',
      },
    ],
  },

  'closures-na-pratica': {
    introduction: [
      'No JavaScript Intermediário (aula 5.1) você usou closures na interface: contadores criados por funções fábrica e ouvintes configurados. Lá, a pergunta era **como usar**. Aqui a pergunta é **por que funciona** e **que consequências isso tem**: quem compartilha o quê, o que fica na memória e como projetar utilitários que outras pessoas vão reutilizar.',
      'Pelo modelo da especificação, toda função guarda uma referência ao **ambiente léxico** em que foi criada. Um closure é essa combinação de função e ambiente. Com esse modelo você vai prever casos menos óbvios (funções que compartilham o mesmo ambiente, valores "velhos" capturados) e escrever utilitários como `debounce` e `once`, presentes em praticamente toda base de código profissional.',
    ],
    objectives: [
      'Explicar, pelo modelo de ambientes léxicos, por que as variáveis capturadas continuam disponíveis',
      'Prever quando duas funções compartilham o mesmo ambiente e quando cada uma tem o seu',
      'Encapsular estado privado com closures, expondo apenas as operações permitidas',
      'Implementar utilitários como `debounce` e `once`, avaliando o custo de memória das referências mantidas',
    ],
    priorKnowledge: [
      'Escopo léxico e cadeia de escopos (aula 1.2).',
      'Funções fábrica e closures em ouvintes de eventos (JavaScript Intermediário, aula 5.1).',
      'Funções que recebem e devolvem funções (JavaScript Intermediário, aula 1.3).',
    ],
    body: [
      { type: 'heading', text: 'O mecanismo: a função guarda o ambiente, não os valores' },
      {
        type: 'paragraph',
        text: 'Quando uma função é criada, ela recebe uma referência interna ao ambiente léxico em vigor (na especificação ECMAScript, o campo `[[Environment]]`). Quando ela é chamada, o novo contexto aponta para esse ambiente como escopo externo. Por isso o ambiente de uma função fábrica não é descartado quando ela termina: enquanto alguma função criada ali existir, o coletor de lixo não pode liberá-lo.',
      },
      {
        type: 'code',
        sample: js(
          `
          function criarPlacar() {
            let pontos = 0;
            const marcar = () => ++pontos;
            const ler = () => pontos;
            return { marcar, ler };
          }

          const casa = criarPlacar();
          const visitante = criarPlacar();
          casa.marcar();
          casa.marcar();
          visitante.marcar();
          console.log(casa.ler(), visitante.ler()); // 2 1
          `,
        ),
        explanation: [
          '`marcar` e `ler` foram criadas **na mesma chamada** de `criarPlacar`, então compartilham o mesmo ambiente: o que uma altera, a outra lê.',
          'Cada chamada de `criarPlacar` cria um ambiente novo: `casa` e `visitante` não interferem entre si.',
          'A regra para prever: funções criadas na mesma execução compartilham; execuções diferentes isolam.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          let taxa = 0.1;
          const comTaxa = (valor) => valor + valor * taxa;

          console.log(comTaxa(100)); // 110
          taxa = 0.2;
          console.log(comTaxa(100)); // 120: a função lê a variável no momento da chamada

          function congelarTaxa(taxaAtual) {
            return (valor) => valor + valor * taxaAtual;
          }
          const comTaxaFixa = congelarTaxa(taxa);
          taxa = 0.5;
          console.log(comTaxaFixa(100)); // 120: o parâmetro guardou o valor de quando foi criada
          `,
        ),
        explanation: [
          'Como o closure referencia a **variável**, mudanças posteriores aparecem na próxima chamada.',
          'Para "fotografar" um valor, passe-o como argumento a uma função fábrica: o parâmetro é uma variável nova, que ninguém mais altera.',
          'Esse é o mesmo mecanismo do laço com `var` da aula anterior, agora visto como ferramenta de projeto.',
        ],
      },
      { type: 'heading', text: 'Estado privado' },
      {
        type: 'paragraph',
        text: 'Variáveis capturadas por um closure não podem ser acessadas de fora. Isso permite criar interfaces que controlam como o estado é alterado:',
      },
      {
        type: 'code',
        sample: js(
          `
          function criarCarteira(saldoInicial) {
            let saldo = saldoInicial;

            return {
              depositar(valor) {
                if (valor <= 0) throw new Error('O depósito deve ser positivo.');
                saldo += valor;
              },
              sacar(valor) {
                if (valor > saldo) throw new Error('Saldo insuficiente.');
                saldo -= valor;
              },
              consultar: () => saldo,
            };
          }

          const carteira = criarCarteira(100);
          carteira.sacar(30);
          console.log(carteira.consultar()); // 70
          console.log(carteira.saldo);       // undefined: não há acesso direto
          `,
        ),
        explanation: [
          'A única forma de alterar `saldo` é pelos métodos, que aplicam as regras de validação.',
          'Esse padrão era a principal forma de criar dados privados antes dos campos privados de classe (`#saldo`), que você verá no módulo 2.',
        ],
      },
      { type: 'heading', text: 'Fábricas de funções' },
      {
        type: 'code',
        sample: js(
          `
          function criarFormatador(moeda) {
            const formato = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda });
            return (valor) => formato.format(valor);
          }

          const emReais = criarFormatador('BRL');
          const emDolares = criarFormatador('USD');

          console.log(emReais(1234.5));   // 'R$ 1.234,50'
          console.log(emDolares(1234.5)); // 'US$ 1.234,50'
          `,
        ),
        explanation: [
          'A configuração cara (criar o `Intl.NumberFormat`) acontece uma vez; a função retornada a reaproveita a cada chamada.',
          'Cada formatador "lembra" da sua própria moeda.',
          'Os espaços nos resultados são espaços especiais (não separáveis) inseridos pelo formatador.',
        ],
      },
      { type: 'heading', text: 'Caso real: debounce' },
      {
        type: 'paragraph',
        text: 'Em uma busca que filtra resultados enquanto o usuário digita, executar a filtragem a cada tecla pode ser desnecessário, principalmente se ela envolver uma requisição ao servidor. Um **debounce** espera o usuário parar de digitar por um intervalo antes de executar. O controle do temporizador fica guardado em um closure:',
      },
      {
        type: 'code',
        sample: js(
          `
          function debounce(funcao, espera = 300) {
            let temporizador;

            return (...argumentos) => {
              clearTimeout(temporizador);
              temporizador = setTimeout(() => funcao(...argumentos), espera);
            };
          }

          const buscar = debounce((termo) => {
            console.log('Buscando por:', termo);
          }, 400);

          campoBusca.addEventListener('input', (evento) => buscar(evento.target.value));
          `,
          'busca.js',
        ),
        explanation: [
          '`temporizador` é compartilhado entre todas as chamadas da função retornada.',
          'Cada nova tecla cancela o agendamento anterior e cria outro. A busca só executa quando passam 400ms sem digitação.',
          '`...argumentos` repassa à função original os argumentos recebidos, qualquer que seja a quantidade.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Closures e memória',
        text: 'Enquanto uma função existir, as variáveis que ela captura também existem. Ouvintes de eventos que nunca são removidos podem manter na memória estruturas grandes, como listas de dados ou elementos já retirados da página. Remova ouvintes com `removeEventListener` (ou use `AbortController`) quando o componente deixar de ser usado.',
      },
      {
        type: 'example',
        title: 'Função que executa uma única vez',
        text: 'Implemente `once`, que recebe uma função e devolve outra que só a executa na primeira chamada, retornando o mesmo resultado nas seguintes. Útil para inicializações que não podem se repetir.',
        sample: js(
          `
          function once(funcao) {
            let executou = false;
            let resultado;

            return (...argumentos) => {
              if (!executou) {
                executou = true;
                resultado = funcao(...argumentos);
              }
              return resultado;
            };
          }

          const iniciar = once(() => {
            console.log('Configurando...');
            return 'pronto';
          });

          iniciar(); // 'Configurando...' → 'pronto'
          iniciar(); // 'pronto' (sem configurar de novo)
          `,
        ),
      },
      {
        type: 'comparison',
        title: 'Adiando a busca enquanto o usuário digita',
        text: 'Um utilitário compartilhado por várias telas precisa de estado isolado por uso e de uma forma de ser interrompido.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            let temporizador;

            function buscarDepois(termo) {
              clearTimeout(temporizador);
              temporizador = setTimeout(() => console.log('Buscando', termo), 300);
            }
          `,
            ),
            comment:
              'O temporizador é global e único: se dois campos usarem `buscarDepois`, um cancela a busca do outro. A espera e a ação estão fixas, então o código não serve para outro caso.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            function debounce(funcao, espera = 300) {
              let temporizador;
              return (...argumentos) => {
                clearTimeout(temporizador);
                temporizador = setTimeout(() => funcao(...argumentos), espera);
              };
            }

            const buscarProdutos = debounce((termo) => console.log('Produtos', termo));
            const buscarClientes = debounce((termo) => console.log('Clientes', termo));
          `,
            ),
            comment:
              'Cada chamada de `debounce` cria um ambiente com o próprio temporizador: os dois campos não interferem entre si, e a função e a espera são configuráveis. Mas não há como cancelar uma execução pendente quando a tela é fechada.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            function debounce(funcao, espera = 300) {
              let temporizador;
              const adiada = (...argumentos) => {
                clearTimeout(temporizador);
                temporizador = setTimeout(() => funcao(...argumentos), espera);
              };
              adiada.cancelar = () => clearTimeout(temporizador);
              return adiada;
            }

            const buscar = debounce((termo) => console.log('Buscando', termo), 300);
            buscar('cad');
            buscar('caderno');
            buscar.cancelar(); // ao fechar a tela: nada é executado depois
          `,
            ),
            comment:
              'O estado continua privado e isolado, e a função devolvida ganha uma operação de cancelamento que compartilha o mesmo ambiente. A tela que é fechada interrompe a busca pendente, evitando atualizar uma interface que já não existe.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Implementando `limitarChamadas`',
        text: 'Crie a função `limitarChamadas(fn, limite)`, que devolve uma nova função que só executa `fn` até `limite` vezes; depois disso, devolve o último resultado obtido.',
        steps: [
          'Declare dentro de `limitarChamadas` as variáveis que guardam o número de chamadas e o último resultado.',
          'Devolva uma função que receba os argumentos com `...args` e repasse-os para `fn`.',
          'Teste com `const saudar = limitarChamadas((nome) => "Olá, " + nome, 2);` chamando três vezes com nomes diferentes.',
          'Crie uma segunda função limitada e verifique que as contagens são independentes.',
        ],
        expected:
          'As duas primeiras chamadas devolvem "Olá, Ana" e "Olá, Bia"; a terceira devolve novamente "Olá, Bia", sem executar `fn`. Cada função criada tem seu próprio contador, porque cada chamada de `limitarChamadas` cria um novo ambiente léxico.',
        hint: 'A estrutura é parecida com a da função `once` da aula: um contador e um resultado guardados no escopo da função externa.',
      },
    ],
    mistakes: [
      {
        title: 'Achar que o closure guarda uma cópia do valor',
        description:
          'O closure guarda a **variável**, não o valor do momento. Se a variável mudar depois, a função enxerga o novo valor. É por isso que o laço com `var` da aula anterior produzia `[3, 3, 3]`.',
      },
      {
        title: 'Recriar funções caras a cada chamada',
        description:
          'Criar o formatador dentro da função que é chamada a cada item desperdiça processamento. Mova a configuração para o escopo externo e capture-a.',
      },
      {
        title: 'Expor o estado que deveria ser privado',
        description:
          'Retornar `{ saldo }` em vez de um método de consulta entrega uma cópia que não se atualiza, e incentiva quem usa a criar estados paralelos. Exponha métodos, não as variáveis.',
      },
    ],
    summary: [
      'Um closure é uma função junto com o ambiente léxico em que foi criada.',
      'As variáveis capturadas continuam existindo enquanto a função existir.',
      'Closures permitem estado privado, fábricas de funções e utilitários como `debounce` e `once`.',
      'O closure captura a variável, não o valor do momento.',
    ],
    reflection: [
      {
        question: 'Por que se diz que o closure captura a variável, e não o valor?',
        answer:
          'Porque a função interna mantém uma ligação com o ambiente onde a variável vive. Se a variável mudar depois da criação da função, a função enxerga o valor novo. É por isso que vários closures criados no mesmo escopo compartilham as mesmas variáveis.',
      },
      {
        question: 'Que cuidado de memória os closures exigem?',
        answer:
          'Enquanto a função existir, as variáveis que ela captura não podem ser liberadas. Um closure guardado por muito tempo, como um ouvinte de evento nunca removido, mantém na memória tudo o que referencia. Remover ouvintes e evitar capturar estruturas grandes sem necessidade previne vazamentos.',
      },
    ],
    glossary: [
      {
        term: 'Closure',
        definition: 'Função junto com o ambiente léxico em que foi criada.',
      },
      {
        term: 'Ambiente léxico',
        definition:
          'Estrutura que guarda as variáveis de um escopo e a ligação com o escopo externo.',
      },
      {
        term: 'Estado privado',
        definition:
          'Dados acessíveis apenas por funções específicas, protegidos de alterações externas.',
      },
      {
        term: 'Fábrica de funções',
        definition: 'Função que cria e devolve outras funções configuradas.',
      },
      {
        term: 'Debounce',
        definition: 'Técnica que adia a execução até que as chamadas parem por um intervalo.',
      },
    ],
    nextStep:
      'Closures resolvem o acesso a variáveis. A próxima aula trata de outra forma de uma função chegar a dados: o valor de `this`.',
    selfCheck: [
      {
        question:
          'Uma função interna continua acessando as variáveis da externa depois que a externa terminou?',
        answer: 'Sim, por causa do closure.',
      },
      {
        question:
          '`marcar` e `ler`, criadas na mesma chamada de `criarPlacar()`, compartilham `pontos`? E `casa` e `visitante`?',
        answer:
          'Sim no primeiro caso (mesmo ambiente); não no segundo, porque cada chamada cria um ambiente novo.',
      },
      {
        question: 'Cite um uso prático de closures em interfaces.',
        answer:
          'Debounce em campos de busca (também `once`, fábricas de funções e estado privado).',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Closures',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Closures`,
      },
      {
        title: 'Variable scope, closure',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/closure',
      },
      {
        title: 'Decorators and forwarding, call/apply',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/call-apply-decorators',
      },
    ],
  },

  'as-regras-do-this': {
    introduction: [
      'O `this` é uma das partes mais confusas do JavaScript para quem vem de outras linguagens. A razão é que, ao contrário das variáveis, que seguem o escopo léxico, o valor de `this` em funções comuns é definido **no momento da chamada**: a mesma função pode receber valores de `this` diferentes dependendo de como é chamada.',
      'Nesta aula você vai aprender as regras que determinam o `this`, em ordem de prioridade, e a exceção das arrow functions, que não têm `this` próprio.',
    ],
    objectives: [
      'Determinar o valor de `this` pela forma da chamada',
      'Diagnosticar a perda de `this` ao passar métodos como callback',
      'Explicar por que arrow functions herdam o `this` do escopo léxico',
      'Escolher entre função comum e arrow function em métodos e callbacks',
    ],
    priorKnowledge: [
      'Objetos e métodos (JavaScript Intermediário, aula 1.4).',
      'Escopo léxico e closures (aulas 1.2 e 1.3).',
    ],
    body: [
      { type: 'heading', text: 'Regra 1: chamada como método' },
      {
        type: 'code',
        sample: js(
          `
          const aluno = {
            nome: 'Ana',
            apresentar() {
              return \`Olá, eu sou \${this.nome}\`;
            },
          };

          aluno.apresentar(); // 'Olá, eu sou Ana'
          `,
        ),
        explanation: [
          'Quando a função é chamada com `objeto.metodo()`, `this` é o objeto **antes do ponto**.',
          'O que importa é a forma da chamada, não o lugar onde a função foi escrita.',
        ],
      },
      { type: 'heading', text: 'Regra 2: chamada simples' },
      {
        type: 'code',
        sample: js(
          `
          const apresentar = aluno.apresentar;
          apresentar(); // TypeError em modo estrito: this é undefined
          `,
        ),
        explanation: [
          'Ao copiar o método para uma variável, a chamada deixa de ter "objeto antes do ponto".',
          'Em modo estrito (módulos, classes e código com `"use strict"`), `this` é `undefined`, e acessar `this.nome` gera `TypeError`.',
          'Em scripts não estritos, `this` seria o objeto global (`window`), e o resultado seria um silencioso "Olá, eu sou ", sem nome, um bug mais difícil de perceber.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Essa "perda de `this`" acontece com frequência ao passar métodos como callback:',
      },
      {
        type: 'code',
        sample: js(
          `
          setTimeout(aluno.apresentar, 1000);           // this perdido
          botao.addEventListener('click', aluno.apresentar); // this será o botão
          `,
        ),
        explanation: [
          'Em ambos os casos, quem chama a função é o navegador, e não `aluno`.',
          'Em ouvintes de eventos registrados com função comum, `this` é o elemento que recebeu o ouvinte (`evento.currentTarget`).',
        ],
      },
      { type: 'heading', text: 'Regra 3: chamada com `new`' },
      {
        type: 'code',
        sample: js(
          `
          function Curso(titulo) {
            this.titulo = titulo;
          }

          const curso = new Curso('JavaScript Avançado');
          console.log(curso.titulo); // 'JavaScript Avançado'
          `,
        ),
        explanation: [
          '`new` cria um objeto vazio, define esse objeto como `this` dentro da função e o retorna ao final.',
          'Classes funcionam da mesma forma: no `constructor`, `this` é a nova instância.',
        ],
      },
      { type: 'heading', text: 'Regra 4: definição explícita' },
      {
        type: 'paragraph',
        text: 'Os métodos `call`, `apply` e `bind` permitem escolher o valor de `this`. Eles são o tema da próxima aula. Por ordem de prioridade, as regras são: `new`, depois `this` explícito (`call`/`apply`/`bind`), depois chamada como método e, por fim, chamada simples.',
      },
      { type: 'heading', text: 'A exceção: arrow functions' },
      {
        type: 'paragraph',
        text: 'Arrow functions **não têm `this` próprio**. Dentro delas, `this` é resolvido como uma variável comum: pelo escopo léxico, usando o `this` da função que as envolve. Nenhuma das regras acima se aplica a elas, nem mesmo `call` ou `bind`.',
      },
      {
        type: 'code',
        sample: js(
          `
          const cronometro = {
            segundos: 0,
            iniciar() {
              setInterval(() => {
                this.segundos++; // this é o cronometro, herdado de iniciar()
              }, 1000);
            },
          };

          cronometro.iniciar();
          `,
        ),
        explanation: [
          'A arrow function usa o `this` de `iniciar`, que foi chamado como método de `cronometro`.',
          'Com `function () { this.segundos++ }`, o `this` seria definido pelo `setInterval`, e a contagem não funcionaria.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Pelo mesmo motivo, não use arrow functions para **definir métodos** de objetos que precisam de `this`: `const obj = { nome: "x", falar: () => this.nome }` não enxerga `obj`, e sim o `this` do escopo onde o objeto foi escrito.',
      },
      {
        type: 'example',
        title: 'Identificando o this',
        text: 'Para cada chamada, olhe exatamente para a linha da chamada e aplique as regras na ordem: houve `new`? Houve `call`, `apply` ou `bind`? Existe um objeto antes do ponto? Se nenhuma se aplica, é uma chamada simples. Se a função for arrow, ignore tudo isso e procure o `this` do escopo externo.',
        sample: text(
          `
          new Classe()            → a nova instância
          f.call(obj)             → obj
          obj.f()                 → obj
          f()                     → undefined (modo estrito)
          () => this              → o this do escopo onde a arrow foi escrita
          `,
          'Resumo das regras',
        ),
      },
      {
        type: 'comparison',
        title: 'Um botão que esvazia o carrinho',
        text: 'O defeito da primeira versão é um dos mais frequentes em revisões de código: o método funciona quando testado no console e falha quando vira ouvinte.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            const carrinho = {
              itens: ['caderno', 'caneta'],
              limpar() {
                this.itens = [];
              },
            };

            botaoLimpar.addEventListener('click', carrinho.limpar);
          `,
            ),
            comment:
              'O navegador chama `limpar` com `this` igual ao botão. O código cria a propriedade `itens` no elemento `button`, não lança erro e não esvazia o carrinho: um defeito silencioso.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            botaoLimpar.addEventListener('click', () => carrinho.limpar());
          `,
            ),
            comment:
              'A arrow function faz a chamada como método, com `carrinho` antes do ponto. Funciona, mas cada lugar que registrar o método precisa lembrar desse cuidado.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            function criarCarrinho() {
              let itens = [];
              return {
                adicionar: (item) => {
                  itens = [...itens, item];
                },
                limpar: () => {
                  itens = [];
                },
                listar: () => [...itens],
              };
            }

            const carrinho = criarCarrinho();
            botaoLimpar.addEventListener('click', carrinho.limpar);
          `,
            ),
            comment:
              'As operações não dependem de `this`: usam variáveis capturadas por closure. Podem ser passadas como callback em qualquer lugar sem perder o contexto, e o estado fica privado. Quando o objeto precisar de `this` (por exemplo, em classes), a forma correta continua válida.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Determinando o `this` em cada chamada',
        text: 'Para cada chamada, identifique a regra aplicada e o valor de `this`. Considere o código em modo estrito (por exemplo, dentro de um módulo).',
        steps: [
          'Analise `relogio.mostrar()`.',
          'Analise `const f = relogio.mostrar; f();`.',
          'Analise `setTimeout(relogio.mostrar, 0)`.',
          'Analise `relogio.mostrarDepois()` e explique por que a arrow function resolve o problema.',
        ],
        sample: js(
          `
        const relogio = {
          hora: '10:00',
          mostrar() {
            console.log(this?.hora);
          },
          mostrarDepois() {
            setTimeout(() => this.mostrar(), 0);
          },
        };
      `,
        ),
        expected:
          '1: chamada como método, `this` é `relogio` e exibe `10:00`. 2: chamada simples, `this` é `undefined` em modo estrito, e o `?.` faz exibir `undefined`. 3: o método é passado solto como callback e perde o `this`, exibindo `undefined`. 4: a arrow function não tem `this` próprio e herda o de `mostrarDepois`, que é `relogio`.',
        hint: 'O que importa é como a função é chamada no momento da execução, não onde ela foi definida (exceto nas arrow functions).',
      },
    ],
    mistakes: [
      {
        title: 'Passar métodos como callback sem preservar o `this`',
        description:
          'Em `addEventListener("click", this.salvar)`, o método será chamado pelo navegador. Envolva em uma arrow function, `() => this.salvar()`, ou use `bind`.',
      },
      {
        title: 'Usar arrow function como método',
        description:
          'Métodos que dependem de `this` devem usar a sintaxe de método (`salvar() {}`) ou `function`. Arrow functions são ideais para callbacks **dentro** dos métodos.',
      },
      {
        title: 'Supor que `this` se refere à função',
        description:
          '`this` nunca é a própria função nem o seu escopo. Ele é determinado pela chamada (funções comuns) ou pelo escopo externo (arrow functions).',
      },
    ],
    summary: [
      'Em funções comuns, `this` é definido pela forma da chamada.',
      'Prioridade: `new`, `this` explícito (`call`/`apply`/`bind`), chamada como método, chamada simples.',
      'Em chamadas simples em modo estrito, `this` é `undefined`.',
      'Arrow functions não têm `this` próprio e herdam o do escopo léxico.',
    ],
    reflection: [
      {
        question: 'Por que passar `objeto.metodo` como callback faz o método perder o `this`?',
        answer:
          'Porque o que é passado é apenas a função, sem o objeto. Quando o código que recebeu o callback a executa, faz uma chamada simples, sem `objeto.` antes, e a regra da chamada simples se aplica: `this` fica `undefined` em modo estrito.',
      },
      {
        question:
          'Por que uma arrow function não é uma boa escolha para os métodos de um objeto literal?',
        answer:
          'Porque a arrow function não tem `this` próprio: ela herda o do escopo em que o objeto foi escrito, que não é o objeto. Assim, `this` dentro do método não aponta para o objeto que o chamou.',
      },
    ],
    glossary: [
      {
        term: '`this`',
        definition:
          'Referência definida no momento da chamada de uma função comum, conforme a forma da chamada.',
      },
      {
        term: 'Chamada como método',
        definition: 'Chamada no formato `objeto.metodo()`, em que `this` é o objeto.',
      },
      {
        term: 'Chamada simples',
        definition: 'Chamada no formato `funcao()`, em que `this` é `undefined` em modo estrito.',
      },
      {
        term: 'Modo estrito',
        definition: 'Modo do JavaScript com regras mais rigorosas, ativo em módulos e classes.',
      },
      {
        term: '`this` léxico',
        definition:
          'Comportamento das arrow functions, que herdam o `this` do escopo em que foram escritas.',
      },
    ],
    nextStep:
      'A regra 4, a definição explícita do `this`, é o tema da próxima aula: os métodos `call`, `apply` e `bind`.',
    selfCheck: [
      {
        question: 'Qual regra tem prioridade: chamada com `new` ou chamada como método?',
        answer: 'A chamada com `new`.',
      },
      {
        question: 'As arrow functions têm `this` próprio?',
        answer: 'Não. Elas herdam o `this` do escopo léxico.',
      },
      {
        question: 'Em modo estrito, qual é o `this` de uma chamada simples?',
        answer: '`undefined`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'this',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Operators/this`,
      },
      {
        title: 'Object methods, "this"',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/object-methods',
      },
      {
        title: 'Arrow functions revisited',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/arrow-functions',
      },
    ],
  },

  'call-apply-e-bind': {
    introduction: [
      'Na aula anterior você viu que, em funções comuns, o `this` depende da forma da chamada, e que isso causa a perda de `this` em callbacks. Os métodos `call`, `apply` e `bind`, disponíveis em todas as funções, permitem **definir explicitamente** o valor de `this`.',
      'Nesta aula você vai usar cada um, entender a diferença entre executar agora e criar uma função vinculada, e conhecer a aplicação parcial de argumentos com `bind`.',
    ],
    objectives: [
      'Chamar uma função com um `this` definido usando `call` e `apply`',
      'Criar funções vinculadas com `bind`',
      'Aplicar parcialmente argumentos com `bind`',
      'Escolher entre `bind`, arrow functions e as alternativas modernas',
    ],
    priorKnowledge: [
      'As regras do `this` (aula 1.4).',
      'Parâmetros rest e spread (JavaScript Intermediário, aula 1.5).',
      '`addEventListener` e remoção de ouvintes (JavaScript Intermediário, aula 3.1).',
    ],
    body: [
      { type: 'heading', text: '`call`: executar agora, argumentos separados' },
      {
        type: 'code',
        sample: js(
          `
          function apresentar(saudacao, pontuacao) {
            return \`\${saudacao}, eu sou \${this.nome}\${pontuacao}\`;
          }

          const ana = { nome: 'Ana' };

          apresentar.call(ana, 'Olá', '!'); // 'Olá, eu sou Ana!'
          `,
        ),
        explanation: [
          'O primeiro argumento de `call` é o valor de `this`; os seguintes são os argumentos da função.',
          'A função é executada imediatamente.',
        ],
      },
      { type: 'heading', text: '`apply`: executar agora, argumentos em array' },
      {
        type: 'code',
        sample: js(
          `
          const argumentos = ['Bom dia', '.'];
          apresentar.apply(ana, argumentos); // 'Bom dia, eu sou Ana.'
          `,
        ),
        explanation: [
          '`apply` funciona como `call`, mas recebe os argumentos em um array.',
          'Hoje o operador spread cobre a maioria desses casos: `apresentar.call(ana, ...argumentos)` tem o mesmo efeito.',
        ],
      },
      { type: 'heading', text: '`bind`: criar uma função vinculada' },
      {
        type: 'paragraph',
        text: 'Diferente dos dois anteriores, `bind` **não executa** a função. Ele devolve uma nova função com o `this` fixado permanentemente. É a solução para a perda de `this` em callbacks:',
      },
      {
        type: 'code',
        sample: js(
          `
          const player = {
            faixa: 'Abertura',
            tocar() {
              console.log(\`Tocando: \${this.faixa}\`);
            },
          };

          const tocarVinculado = player.tocar.bind(player);

          setTimeout(tocarVinculado, 500);   // 'Tocando: Abertura'
          tocarVinculado.call({ faixa: 'X' }); // ainda 'Tocando: Abertura'
          `,
        ),
        explanation: [
          'O `this` de uma função vinculada não pode ser trocado depois, nem com `call` ou com outro `bind`.',
          'A exceção é `new`: chamar uma função vinculada com `new` cria uma nova instância e ignora o `this` vinculado.',
        ],
      },
      { type: 'heading', text: 'Aplicação parcial' },
      {
        type: 'code',
        sample: js(
          `
          function calcularPreco(percentual, valor) {
            return (valor * (100 + percentual)) / 100;
          }

          const comImposto = calcularPreco.bind(null, 15);

          console.log(comImposto(100)); // 115
          console.log(comImposto(40));  // 46
          `,
        ),
        explanation: [
          'Argumentos passados ao `bind` depois do `this` ficam fixados no início da lista.',
          '`null` indica que o `this` não importa para essa função.',
          'O percentual inteiro não é acaso: `100 * 1.15` resulta em `114.99999999999999`, porque 1,15 não tem representação exata em ponto flutuante. Em cálculos de dinheiro, trabalhe com inteiros (centavos ou percentuais) e formate só na exibição.',
          'O mesmo resultado pode ser obtido com um closure: `const comImposto = (valor) => calcularPreco(15, valor);`.',
        ],
      },
      { type: 'heading', text: 'Alternativas no código moderno' },
      {
        type: 'paragraph',
        text: 'Em código atual, `bind` divide espaço com duas alternativas que resolvem o mesmo problema da perda de `this`:',
      },
      {
        type: 'code',
        sample: js(
          `
          class Contador {
            total = 0;

            // 1. Campo de classe com arrow function: this fixado na instância
            incrementar = () => {
              this.total++;
            };

            registrar(botao) {
              // 2. Arrow function no ponto do callback
              botao.addEventListener('click', () => this.incrementar());

              // 3. bind tradicional
              botao.addEventListener('dblclick', this.incrementar.bind(this));
            }
          }
          `,
        ),
        explanation: [
          'Os três registros funcionam. A arrow function no ponto do callback costuma ser a mais legível.',
          'Atenção: cada chamada de `bind` ou cada arrow function cria uma função **nova**. Para remover um ouvinte com `removeEventListener`, guarde a referência da função registrada.',
        ],
      },
      {
        type: 'example',
        title: 'Reaproveitando métodos de array',
        text: 'Estruturas "parecidas com arrays", como o objeto `arguments` ou o resultado de `querySelectorAll` em navegadores antigos, não tinham todos os métodos de array. Com `call`, era possível emprestá-los. Hoje, prefira converter com `Array.from`:',
        sample: js(
          `
          // Forma antiga: emprestar o reduce de Array.prototype para o objeto arguments
          function somarTodos() {
            return Array.prototype.reduce.call(arguments, (a, b) => a + b, 0);
          }

          // Forma moderna: parâmetros rest já são arrays de verdade
          const somar = (...numeros) => numeros.reduce((a, b) => a + b, 0);

          console.log(somarTodos(1, 2, 3)); // 6
          console.log(somar(1, 2, 3));      // 6
          `,
        ),
        explanation: [
          'Reconhecer o padrão `Array.prototype.metodo.call(...)` é útil ao ler código legado.',
          'Em código novo, parâmetros rest e `Array.from` tornam esse empréstimo desnecessário.',
        ],
      },
      {
        type: 'comparison',
        title: 'Um painel que escuta o teclado enquanto está aberto',
        text: 'O painel registra um ouvinte no documento ao abrir e precisa removê-lo ao fechar. Ouvintes esquecidos continuam executando e mantêm o painel na memória.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            const painel = {
              abrir() {
                document.addEventListener('keydown', this.aoTeclar.bind(this));
              },
              fechar() {
                document.removeEventListener('keydown', this.aoTeclar.bind(this));
              },
              aoTeclar(evento) {
                if (evento.key === 'Escape') this.fechar();
              },
            };
          `,
            ),
            comment:
              'Cada `bind` cria uma função nova, então `removeEventListener` recebe uma função que nunca foi registrada e não remove nada. A cada abertura, um ouvinte a mais fica ativo.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            const painel = {
              abrir() {
                this.ouvinte = this.aoTeclar.bind(this);
                document.addEventListener('keydown', this.ouvinte);
              },
              fechar() {
                document.removeEventListener('keydown', this.ouvinte);
              },
              aoTeclar(evento) {
                if (evento.key === 'Escape') this.fechar();
              },
            };
          `,
            ),
            comment:
              'A função vinculada é guardada e reutilizada na remoção, que agora funciona. Mas cada novo ouvinte exige uma propriedade e uma remoção correspondentes, fáceis de esquecer.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            const painel = {
              abrir() {
                this.controle = new AbortController();
                const opcoes = { signal: this.controle.signal };
                document.addEventListener('keydown', (evento) => this.aoTeclar(evento), opcoes);
                window.addEventListener('resize', () => this.reposicionar(), opcoes);
              },
              fechar() {
                this.controle.abort(); // remove todos os ouvintes registrados com o sinal
              },
              aoTeclar(evento) {
                if (evento.key === 'Escape') this.fechar();
              },
              reposicionar() {},
            };
          `,
            ),
            comment:
              'Arrow functions preservam o `this` sem `bind`, e o `signal` de um `AbortController` remove todos os ouvintes de uma vez. Não é preciso guardar referência a cada função registrada.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Escolhendo entre `call`, `apply` e `bind`',
        steps: [
          'Use `call` para executar `apresentar` com `this` igual a `ana` e a saudação `"Oi"`.',
          'Use `apply` para fazer o mesmo com os argumentos guardados no array `args`.',
          'Use `bind` para criar `apresentarBia`, com `this` fixo em `bia` e a saudação fixa em `"Olá"`.',
          'Passe `apresentarBia` para `setTimeout` e confirme que o `this` se mantém.',
        ],
        sample: js(
          `
        function apresentar(saudacao, pontuacao = '.') {
          return \`\${saudacao}, eu sou \${this.nome}\${pontuacao}\`;
        }

        const ana = { nome: 'Ana' };
        const bia = { nome: 'Bia' };
        const args = ['Bom dia', '!'];
      `,
        ),
        expected:
          '`apresentar.call(ana, "Oi")` devolve "Oi, eu sou Ana."; `apresentar.apply(ana, args)` devolve "Bom dia, eu sou Ana!"; `const apresentarBia = apresentar.bind(bia, "Olá")` cria uma função que devolve "Olá, eu sou Bia." sempre que chamada, inclusive pelo `setTimeout` (exiba o resultado com `console.log` dentro do callback).',
        hint: '`call` e `apply` executam na hora; `bind` só cria uma nova função.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `bind` esperando execução imediata',
        description:
          '`funcao.bind(obj)` apenas cria uma nova função. Para executar, chame o resultado: `funcao.bind(obj)()`, ou use `call`.',
      },
      {
        title: 'Tentar trocar o `this` de uma arrow function',
        description:
          'Arrow functions ignoram o primeiro argumento de `call`, `apply` e `bind`, porque não têm `this` próprio. Os demais argumentos continuam sendo repassados normalmente.',
      },
      {
        title: 'Remover ouvintes registrados com `bind` inline',
        description:
          'Cada `bind` cria uma função diferente, então a remoção não encontra a função registrada.',
        sample: js(
          `// Não remove nada:\nel.addEventListener('click', this.fechar.bind(this));\nel.removeEventListener('click', this.fechar.bind(this));\n\n// Funciona:\nthis.aoFechar = this.fechar.bind(this);\nel.addEventListener('click', this.aoFechar);\nel.removeEventListener('click', this.aoFechar);`,
        ),
      },
    ],
    summary: [
      '`call` e `apply` executam a função na hora, com o `this` informado.',
      '`call` recebe argumentos separados; `apply`, um array.',
      '`bind` devolve uma nova função com `this` (e, opcionalmente, argumentos) fixados.',
      'Arrow functions e campos de classe são alternativas modernas ao `bind` para callbacks.',
    ],
    reflection: [
      {
        question:
          'Por que `removeEventListener` não funciona quando o ouvinte foi registrado com `objeto.metodo.bind(objeto)` direto na chamada?',
        answer:
          'Porque cada chamada a `bind` cria uma nova função. A função passada para `removeEventListener` é diferente da registrada, e o navegador não encontra o ouvinte. É preciso guardar a função vinculada em uma variável e usar a mesma referência nas duas chamadas.',
      },
      {
        question: 'Com arrow functions e campos de classe, `bind` ainda tem utilidade?',
        answer:
          'Sim, embora menos frequente. `bind` continua útil para aplicação parcial de argumentos, para fixar o `this` de funções que você não escreveu e em código que precisa funcionar como função comum. Para callbacks no próprio código, arrow functions costumam ser mais claras.',
      },
    ],
    glossary: [
      {
        term: '`call`',
        definition:
          'Executa a função com o `this` informado e os argumentos separados por vírgula.',
      },
      {
        term: '`apply`',
        definition: 'Executa a função com o `this` informado e os argumentos em um array.',
      },
      {
        term: '`bind`',
        definition: 'Cria uma nova função com o `this` (e, opcionalmente, argumentos) fixados.',
      },
      {
        term: 'Função vinculada',
        definition: 'Função criada por `bind`, cujo `this` não muda conforme a chamada.',
      },
      {
        term: 'Aplicação parcial',
        definition: 'Criação de uma função com alguns argumentos já preenchidos.',
      },
    ],
    nextStep:
      'O módulo 2, **Protótipos e classes**, mostra onde os métodos realmente moram e como `this` e `new` funcionam na criação de objetos.',
    selfCheck: [
      {
        question: 'Qual dos três métodos não executa a função imediatamente?',
        answer: '`bind`.',
      },
      {
        question: 'É possível mudar o `this` de uma arrow function com `call`?',
        answer: 'Não. Arrow functions ignoram o `this` passado.',
      },
      {
        question: 'Qual a diferença entre `call` e `apply`?',
        answer: 'A forma de passar os argumentos: separados em `call`, em um array em `apply`.',
      },
    ],
    estimatedMinutes: 70,
    references: [
      {
        title: 'Function.prototype.bind()',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Function/bind`,
      },
      {
        title: 'Function.prototype.call()',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Function/call`,
      },
      {
        title: 'Function binding',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/bind',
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
