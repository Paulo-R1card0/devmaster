import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

const course = 'javascript-basico';

export const EXERCISES: readonly Exercise[] = [
  {
    id: 'javascript-basico-saida-no-console',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'entrada-e-saida-de-dados',
    type: 'write-code',
    difficulty: 'facil',
    title: 'Mostrando informações no console',
    description:
      'O console é a primeira ferramenta para ver o que o programa está fazendo. Exiba uma apresentação e um cálculo simples.',
    instructions: [
      'Exiba no console a mensagem `Olá, DevMaster!`.',
      'Em seguida, exiba o resultado de `7 * 6`, calculado pelo JavaScript (não escreva 42 diretamente).',
    ],
    hints: [
      '`console.log(valor)` exibe qualquer valor no console, inclusive o resultado de uma conta.',
    ],
    starter: { javascript: '// Escreva seu código aqui\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'saudacao',
        kind: 'console',
        patterns: ['^Olá, DevMaster!$'],
        description: 'O console exibe "Olá, DevMaster!"',
        hint: 'Confira o texto exato, com vírgula, acento e exclamação: `console.log("Olá, DevMaster!")`.',
      },
      {
        id: 'calculo',
        kind: 'console',
        patterns: ['^Olá, DevMaster!$', '^42$'],
        description: 'Depois da saudação, o console exibe 42',
        hint: 'Exiba o cálculo depois da saudação: `console.log(7 * 6)`.',
      },
      {
        id: 'calculado',
        kind: 'source',
        file: 'javascript',
        pattern: '7\\s*\\*\\s*6',
        description: 'O valor 42 foi calculado com 7 * 6',
        hint: 'Deixe o JavaScript fazer a conta: escreva a expressão `7 * 6` dentro do console.log.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Leia a mensagem de erro: ela indica a linha e o tipo do problema.',
      },
    ],
    solution: {
      explanation: [
        'Cada `console.log` exibe uma linha, na ordem em que é executado.',
        'Expressões são avaliadas antes de serem exibidas: `7 * 6` vira 42.',
      ],
      code: { javascript: 'console.log("Olá, DevMaster!");\nconsole.log(7 * 6);' },
    },
  },
  {
    id: 'javascript-basico-let-e-const',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'variaveis-com-let-e-const',
    type: 'write-code',
    difficulty: 'facil',
    title: 'Variáveis com let e const',
    description:
      'Use `const` para valores que não mudam e `let` para valores que serão reatribuídos. Monte os dados de um aluno e atualize a pontuação.',
    instructions: [
      'Crie a constante `nome` com o texto `"Ana"`.',
      'Crie a variável `pontos` com o valor 10, usando `let`.',
      'Depois, some 5 a `pontos` (o valor final deve ser 15).',
      'Crie a constante `resumo` com o texto `Ana tem 15 pontos`, montado a partir das variáveis.',
    ],
    hints: [
      'Para somar à própria variável: `pontos = pontos + 5` ou `pontos += 5`.',
      'Template strings facilitam a montagem: `${nome} tem ${pontos} pontos` entre crases.',
    ],
    starter: { javascript: '// Declare as variáveis aqui\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'nome',
        kind: 'test',
        code: "equal(nome, 'Ana', 'nome:');",
        description: 'A constante nome vale "Ana"',
        hint: 'Declare `const nome = "Ana";`.',
      },
      {
        id: 'nome-const',
        kind: 'source',
        file: 'javascript',
        pattern: '\\bconst\\s+nome\\b',
        description: 'nome foi declarado com const',
        hint: 'O nome não muda durante o programa, então use `const`.',
      },
      {
        id: 'pontos-let',
        kind: 'source',
        file: 'javascript',
        pattern: '\\blet\\s+pontos\\b',
        description: 'pontos foi declarado com let',
        hint: 'Como `pontos` é reatribuído, ele precisa de `let` (com `const`, a soma gera um TypeError).',
      },
      {
        id: 'pontos-final',
        kind: 'test',
        code: "equal(pontos, 15, 'pontos:');",
        description: 'pontos termina valendo 15',
        hint: 'Comece com 10 e depois some 5: `pontos += 5;`.',
      },
      {
        id: 'resumo',
        kind: 'test',
        code: "equal(resumo, 'Ana tem 15 pontos', 'resumo:');",
        description: 'resumo vale "Ana tem 15 pontos"',
        hint: 'Monte o texto depois da soma, usando as variáveis: `const resumo = `${nome} tem ${pontos} pontos`;`.',
      },
      {
        id: 'resumo-dinamico',
        kind: 'source',
        file: 'javascript',
        pattern: 'resumo\\s*=[^;\\n]*\\b(nome|pontos)\\b',
        description: 'resumo foi montado a partir das variáveis',
        hint: 'Em vez de escrever o texto pronto, use `nome` e `pontos`: assim o resumo acompanha os valores.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Um erro como "Assignment to constant variable" indica uma constante sendo reatribuída.',
      },
    ],
    solution: {
      explanation: [
        '`const` impede reatribuição, o que deixa claro quais valores são fixos.',
        '`let` permite atualizar o valor; a template string usa os valores atuais no momento em que é criada.',
      ],
      code: {
        javascript: c(`
          const nome = "Ana";
          let pontos = 10;
          pontos += 5;
          const resumo = \`\${nome} tem \${pontos} pontos\`;
        `),
      },
    },
  },
  {
    id: 'javascript-basico-concatenacao-ou-soma',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'conversao-de-tipos',
    type: 'multiple-choice',
    difficulty: 'medio',
    title: 'Soma ou concatenação?',
    description: 'O operador + se comporta de forma diferente com textos e números.',
    instructions: ['Leia o código e preveja a saída.'],
    question: 'O que este código exibe no console?',
    code: {
      language: 'javascript',
      code: 'const a = "5" + 3;\nconst b = "5" - 3;\nconsole.log(a, b);',
    },
    options: [
      {
        id: 'a',
        text: '8 2',
        feedback: 'Com um texto envolvido, o + não soma: ele junta (concatena) os valores.',
      },
      {
        id: 'b',
        text: '53 2',
        feedback:
          'Correto. "5" + 3 concatena e resulta "53"; o - só existe para números, então "5" é convertido e o resultado é 2.',
      },
      {
        id: 'c',
        text: '53 NaN',
        feedback: 'O texto "5" pode ser convertido para número, então "5" - 3 resulta 2.',
      },
      {
        id: 'd',
        text: 'Um erro de tipo',
        feedback: 'O JavaScript converte os tipos automaticamente em vez de gerar um erro.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Com `+`, se um dos lados é texto, o outro é convertido para texto.',
        'Os demais operadores aritméticos convertem textos para números.',
        'Para evitar surpresas, converta explicitamente com `Number("5")`.',
      ],
    },
  },
  {
    id: 'javascript-basico-comparacoes-verdadeiro-ou-falso',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'booleanos-e-operadores-de-comparacao',
    type: 'true-false',
    difficulty: 'medio',
    title: 'Comparações e booleanos',
    description:
      'Comparações produzem true ou false, e alguns casos surpreendem quem está começando.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    statements: [
      {
        id: 'igualdade-estrita',
        text: 'A expressão 5 === "5" resulta em true.',
        answer: false,
        justification:
          'Falso. === compara valor e tipo; um número e um texto nunca são estritamente iguais.',
        hint: 'Qual é a diferença entre == e ===?',
      },
      {
        id: 'igualdade-frouxa',
        text: 'A expressão 5 == "5" resulta em true.',
        answer: true,
        justification: 'Verdadeiro. == converte os tipos antes de comparar. Por isso, prefira ===.',
        hint: 'O operador == faz conversão de tipos?',
      },
      {
        id: 'texto',
        text: 'A expressão "10" > "9" resulta em true.',
        answer: false,
        justification:
          'Falso. Entre dois textos, a comparação é caractere a caractere: "1" vem antes de "9", então o resultado é false.',
        hint: 'Os dois lados são textos. Como textos são comparados?',
      },
      {
        id: 'diferente',
        text: 'A expressão 3 !== 4 resulta em true.',
        answer: true,
        justification:
          'Verdadeiro. !== resulta true quando os valores (ou os tipos) são diferentes.',
        hint: '!== é o oposto de ===.',
      },
    ],
    solution: {
      explanation: [
        'Use === e !== para comparar sem conversões automáticas.',
        'Converta textos numéricos com Number() antes de comparar quantidades.',
      ],
    },
  },
  {
    id: 'javascript-basico-classificar-nota',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'estruturas-if-else-if-e-else',
    type: 'write-code',
    difficulty: 'facil',
    title: 'Classificando notas com if e else',
    description:
      'Condições permitem que o programa tome decisões. Escreva uma função que classifica uma nota de 0 a 10.',
    instructions: [
      'Complete a função `classificarNota(nota)`.',
      'Notas a partir de 7 retornam `"aprovado"`.',
      'Notas a partir de 5 (e abaixo de 7) retornam `"recuperação"`.',
      'Notas abaixo de 5 retornam `"reprovado"`.',
    ],
    hints: [
      'Verifique da maior faixa para a menor: com `else if`, a primeira condição verdadeira encerra a decisão.',
      'Use `>=` para incluir o limite: 7 já é aprovado.',
    ],
    starter: {
      javascript: c(`
        function classificarNota(nota) {
          // Retorne "aprovado", "recuperação" ou "reprovado"
        }
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'aprovado',
        kind: 'test',
        code: c(`
          equal(classificarNota(9.5), 'aprovado', 'classificarNota(9.5):');
          equal(classificarNota(10), 'aprovado', 'classificarNota(10):');
        `),
        description: 'Notas altas retornam "aprovado"',
        hint: 'A primeira condição pode ser `if (nota >= 7) return "aprovado";`.',
      },
      {
        id: 'recuperacao',
        kind: 'test',
        code: "equal(classificarNota(6), 'recuperação', 'classificarNota(6):');",
        description: 'Notas entre 5 e 7 retornam "recuperação"',
        hint: 'Use `else if (nota >= 5)` e confira a grafia, com ç e ã.',
      },
      {
        id: 'reprovado',
        kind: 'test',
        code: c(`
          equal(classificarNota(3), 'reprovado', 'classificarNota(3):');
          equal(classificarNota(0), 'reprovado', 'classificarNota(0):');
        `),
        description: 'Notas abaixo de 5 retornam "reprovado"',
        hint: 'O `else` final cobre todos os casos restantes.',
      },
      {
        id: 'limites',
        kind: 'test',
        code: c(`
          equal(classificarNota(7), 'aprovado', 'classificarNota(7):');
          equal(classificarNota(5), 'recuperação', 'classificarNota(5):');
          equal(classificarNota(4.9), 'reprovado', 'classificarNota(4.9):');
        `),
        description: 'Os limites 7 e 5 são tratados corretamente',
        hint: 'Notas exatamente iguais a 7 ou 5 entram na faixa de cima: use `>=` em vez de `>`.',
      },
    ],
    solution: {
      explanation: [
        'As condições são testadas em ordem: por isso começamos pela faixa mais alta.',
        'Ao chegar no `else if (nota >= 5)`, já sabemos que a nota é menor que 7.',
      ],
      code: {
        javascript: c(`
          function classificarNota(nota) {
            if (nota >= 7) {
              return "aprovado";
            } else if (nota >= 5) {
              return "recuperação";
            } else {
              return "reprovado";
            }
          }
        `),
      },
    },
  },
  {
    id: 'javascript-basico-quantas-voltas',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'lacos-while-e-do-while',
    type: 'multiple-choice',
    difficulty: 'medio',
    title: 'Acompanhando um laço while',
    description: 'Simular um laço passo a passo é a melhor forma de entender o que ele faz.',
    instructions: ['Siga o código e escolha o valor exibido.'],
    question: 'Qual valor este código exibe?',
    code: {
      language: 'javascript',
      code: 'let valor = 1;\nwhile (valor < 10) {\n  valor = valor * 2;\n}\nconsole.log(valor);',
    },
    options: [
      {
        id: 'a',
        text: '8',
        feedback:
          'Quando valor vale 8, a condição 8 < 10 ainda é verdadeira: o laço dá mais uma volta.',
      },
      {
        id: 'b',
        text: '10',
        feedback: 'valor só assume potências de 2 (1, 2, 4, 8...), nunca 10.',
      },
      {
        id: 'c',
        text: '16',
        feedback:
          'Correto: 1 → 2 → 4 → 8 → 16. Com 16, a condição 16 < 10 é falsa e o laço termina.',
      },
      {
        id: 'd',
        text: 'O laço nunca termina',
        feedback: 'valor cresce a cada volta, então em algum momento deixa de ser menor que 10.',
      },
    ],
    correctOptionId: 'c',
    solution: {
      explanation: [
        'A condição é verificada antes de cada volta; o laço para quando ela fica falsa.',
        'O valor exibido é o primeiro que torna a condição falsa: 16.',
      ],
    },
  },
  {
    id: 'javascript-basico-somar-pares',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'laco-for-e-contadores',
    type: 'write-code',
    difficulty: 'medio',
    title: 'Somando os pares com for',
    description:
      'Laços com contador repetem uma tarefa um número definido de vezes. Some todos os números pares de 1 até um limite.',
    instructions: [
      'Complete a função `somarPares(limite)` usando um laço `for`.',
      'Ela deve retornar a soma dos números pares de 1 até `limite`, incluindo o limite se ele for par.',
      'Exemplo: `somarPares(6)` retorna 12 (2 + 4 + 6).',
    ],
    hints: [
      'Um número é par quando o resto da divisão por 2 é zero: `n % 2 === 0`.',
      'Crie um acumulador antes do laço (`let soma = 0`) e retorne-o depois.',
    ],
    starter: {
      javascript: c(`
        function somarPares(limite) {
          // Use um laço for
        }
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'exemplo',
        kind: 'test',
        code: "equal(somarPares(6), 12, 'somarPares(6):');",
        description: 'somarPares(6) retorna 12',
        hint: 'Percorra de 1 a 6 e some apenas os pares: 2 + 4 + 6.',
      },
      {
        id: 'impar',
        kind: 'test',
        code: "equal(somarPares(7), 12, 'somarPares(7):');",
        description: 'Um limite ímpar não entra na soma',
        hint: 'Para 7, os pares são os mesmos de 6.',
      },
      {
        id: 'grande',
        kind: 'test',
        code: "equal(somarPares(100), 2550, 'somarPares(100):');",
        description: 'Funciona com limites maiores (100 → 2550)',
        hint: 'O laço deve ir até o limite, inclusive: use `i <= limite`.',
      },
      {
        id: 'zero',
        kind: 'test',
        code: "equal(somarPares(1), 0, 'somarPares(1):');",
        description: 'Sem pares no intervalo, o resultado é 0',
        hint: 'Comece o acumulador em 0 e retorne-o mesmo que o laço não some nada.',
      },
      {
        id: 'usa-for',
        kind: 'source',
        file: 'javascript',
        pattern: '\\bfor\\s*\\(',
        description: 'A solução usa um laço for',
        hint: 'O objetivo é praticar o laço for: `for (let i = 1; i <= limite; i++) { ... }`.',
      },
    ],
    solution: {
      explanation: [
        'O contador `i` percorre de 1 até o limite; o `if` filtra os pares.',
        'Também seria possível começar em 2 e avançar de 2 em 2 (`i += 2`).',
      ],
      code: {
        javascript: c(`
          function somarPares(limite) {
            let soma = 0;
            for (let i = 1; i <= limite; i++) {
              if (i % 2 === 0) {
                soma += i;
              }
            }
            return soma;
          }
        `),
      },
    },
  },
  {
    id: 'javascript-basico-preco-final',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'parametros-argumentos-e-retorno',
    type: 'write-code',
    difficulty: 'medio',
    title: 'Função com parâmetros e retorno',
    description:
      'Funções recebem dados por parâmetros e devolvem um resultado com return. Calcule o preço final de um produto com desconto.',
    instructions: [
      'Crie a função `calcularPrecoFinal(preco, desconto)`.',
      '`desconto` é uma porcentagem: 10 significa 10% de desconto.',
      'Se o desconto não for informado, use 0 (parâmetro padrão).',
      'A função deve retornar o valor (não exibir no console).',
    ],
    hints: [
      'Um parâmetro padrão é escrito assim: `function f(a, b = 0) { ... }`.',
      'Preço com desconto: `preco - preco * desconto / 100`.',
    ],
    starter: { javascript: '// Crie a função calcularPrecoFinal\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'existe',
        kind: 'test',
        code: "assert(typeof calcularPrecoFinal === 'function', 'calcularPrecoFinal não é uma função.');",
        description: 'A função calcularPrecoFinal existe',
        hint: 'Declare `function calcularPrecoFinal(preco, desconto) { ... }` com esse nome exato.',
      },
      {
        id: 'desconto',
        kind: 'test',
        code: c(`
          equal(calcularPrecoFinal(200, 10), 180, 'calcularPrecoFinal(200, 10):');
          equal(calcularPrecoFinal(50, 50), 25, 'calcularPrecoFinal(50, 50):');
        `),
        description: 'Aplica o desconto percentual',
        hint: 'Desconto de 10% em 200 é 20; o preço final é 180.',
      },
      {
        id: 'padrao',
        kind: 'test',
        code: "equal(calcularPrecoFinal(80), 80, 'calcularPrecoFinal(80):');",
        description: 'Sem desconto informado, retorna o preço original',
        hint: 'Sem valor padrão, `desconto` fica `undefined` e a conta resulta em NaN. Use `desconto = 0`.',
      },
      {
        id: 'retorna',
        kind: 'test',
        code: c(`
          const resultado = calcularPrecoFinal(100, 25);
          assert(resultado !== undefined, 'A função não retornou nada. Ela usa return?');
          equal(resultado, 75, 'calcularPrecoFinal(100, 25):');
        `),
        description: 'O resultado é devolvido com return',
        hint: '`console.log` só exibe; para devolver o valor a quem chamou, use `return`.',
      },
    ],
    solution: {
      explanation: [
        'O parâmetro padrão `desconto = 0` é usado quando o argumento não é passado.',
        'Com `return`, o resultado pode ser guardado, comparado ou usado em outras contas.',
      ],
      code: {
        javascript: c(`
          function calcularPrecoFinal(preco, desconto = 0) {
            return preco - (preco * desconto) / 100;
          }
        `),
      },
    },
  },
  {
    id: 'javascript-basico-arrow-function',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'arrow-functions',
    type: 'complete-code',
    difficulty: 'facil',
    title: 'Reescrevendo com arrow function',
    description:
      'Arrow functions são uma forma curta de escrever funções. Complete a versão em arrow function de `dobro`, que deve retornar o dobro do número recebido.',
    instructions: [
      'Preencha o parâmetro da função.',
      'Preencha a expressão retornada (com corpo de uma linha, o retorno é implícito).',
    ],
    hints: ['Em `(x) => x + 1`, o valor depois da seta é retornado automaticamente.'],
    language: 'javascript',
    template: c(`
      // Versão tradicional:
      // function dobro(numero) { return numero * 2; }

      const dobro = ({{parametro}}) => {{expressao}};
    `),
    blanks: [
      { id: 'parametro', label: 'Parâmetro', size: 8 },
      { id: 'expressao', label: 'Expressão retornada', size: 12 },
    ],
    environment: 'js',
    checks: [
      {
        id: 'funcao',
        kind: 'test',
        code: "assert(typeof dobro === 'function', 'dobro não é uma função.');",
        description: 'dobro é uma função',
        hint: 'Confira se o código ficou sintaticamente válido, sem parênteses sobrando.',
      },
      {
        id: 'resultados',
        kind: 'test',
        code: c(`
          equal(dobro(4), 8, 'dobro(4):');
          equal(dobro(-3), -6, 'dobro(-3):');
          equal(dobro(0), 0, 'dobro(0):');
        `),
        description: 'dobro retorna o dobro do número recebido',
        hint: 'A expressão deve usar o parâmetro que você declarou, multiplicado por 2.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Um SyntaxError indica que algum trecho preenchido quebrou a sintaxe da função.',
      },
    ],
    solution: {
      explanation: [
        'Com um único parâmetro, os parênteses são opcionais: `numero => numero * 2`.',
        'Sem chaves, o resultado da expressão é retornado automaticamente.',
      ],
      code: { javascript: 'const dobro = (numero) => numero * 2;' },
    },
  },
];
