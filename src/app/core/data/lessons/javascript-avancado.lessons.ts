import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN, text } from './helpers';

// JavaScript Avançado — Módulo 1: Escopo, closures e this

const REF = `${MDN}/Web/JavaScript/Reference`;

export const CONTENT: CourseLessonContent = {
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
      'Comparar o comportamento de `var` e `let` em blocos e laços',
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
      'Um **closure** é a combinação de uma função com o ambiente léxico em que ela foi criada. Em termos práticos: uma função continua tendo acesso às variáveis do escopo onde foi definida, mesmo depois que esse escopo terminou de executar.',
      'Closures não são um recurso que se "ativa": eles acontecem sempre que uma função usa variáveis externas. Nesta aula você vai entender por que isso funciona e usá-los de forma intencional para encapsular estado, criar funções configuráveis e controlar a frequência de eventos.',
    ],
    objectives: [
      'Explicar o que é um closure e por que as variáveis continuam disponíveis',
      'Encapsular estado privado com closures',
      'Criar fábricas de funções configuráveis',
      'Implementar um `debounce` e reconhecer cuidados de memória',
    ],
    body: [
      { type: 'heading', text: 'A função lembra onde nasceu' },
      {
        type: 'code',
        sample: js(
          `
          function criarContador() {
            let contagem = 0;

            return function incrementar() {
              contagem++;
              return contagem;
            };
          }

          const contador = criarContador();
          console.log(contador()); // 1
          console.log(contador()); // 2

          const outro = criarContador();
          console.log(outro());    // 1
          `,
        ),
        explanation: [
          '`criarContador` termina sua execução, mas a função retornada continua referenciando `contagem`.',
          'Como ainda existe uma referência, o ambiente não é descartado pelo coletor de lixo.',
          'Cada chamada de `criarContador` cria um **novo** ambiente: `contador` e `outro` têm contagens independentes.',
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
    references: [
      {
        title: 'Closures',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Closures`,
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
      'Reconhecer a perda de `this` ao passar métodos como callback',
      'Explicar por que arrow functions herdam o `this` do escopo léxico',
      'Escolher entre função comum e arrow function em métodos e callbacks',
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
          function calcularPreco(taxa, valor) {
            return valor * (1 + taxa);
          }

          const comImposto = calcularPreco.bind(null, 0.15);

          console.log(comImposto(100)); // 115
          console.log(comImposto(40));  // 46
          `,
        ),
        explanation: [
          'Argumentos passados ao `bind` depois do `this` ficam fixados no início da lista.',
          '`null` indica que o `this` não importa para essa função.',
          'O mesmo resultado pode ser obtido com um closure: `const comImposto = (valor) => calcularPreco(0.15, valor);`.',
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
