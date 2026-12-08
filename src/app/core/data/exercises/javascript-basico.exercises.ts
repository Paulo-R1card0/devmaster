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
    modality: 'construir',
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
      'Use uma chamada para o texto (entre aspas) e outra para a conta (sem aspas).',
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
    modality: 'construir',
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
    modality: 'interpretacao',
    difficulty: 'medio',
    hints: [
      'Observe o tipo de cada valor: há aspas em volta do 5.',
      'O operador + tem dois papéis; quando um dos lados é texto, ele junta em vez de somar.',
      'O operador - só existe para números, então o JavaScript tenta converter o texto.',
    ],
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
    modality: 'interpretacao',
    difficulty: 'medio',
    hints: [
      'Separe as comparações estritas (=== e !==) das frouxas (==): só as estritas comparam também o tipo.',
      'Quando os dois lados são textos, a comparação é feita caractere por caractere, como num dicionário.',
      'Compare o primeiro caractere de "10" com o de "9".',
    ],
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
    modality: 'construir',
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
    modality: 'interpretacao',
    difficulty: 'medio',
    hints: [
      'Monte uma tabela com o valor de `valor` no início de cada volta.',
      'Antes de cada volta, teste a condição: o laço só para quando ela deixa de ser verdadeira.',
      'O console.log roda depois do laço, com o primeiro valor que não é menor que 10.',
    ],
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
    modality: 'construir',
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
    modality: 'problema',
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
    modality: 'completar',
    difficulty: 'facil',
    title: 'Reescrevendo com arrow function',
    description:
      'Arrow functions são uma forma curta de escrever funções. Complete a versão em arrow function de `dobro`, que deve retornar o dobro do número recebido.',
    instructions: [
      'Preencha o parâmetro da função.',
      'Preencha a expressão retornada (com corpo de uma linha, o retorno é implícito).',
    ],
    hints: [
      'Em `(x) => x + 1`, o valor depois da seta é retornado automaticamente.',
      'Compare com a função original: o parâmetro tem o mesmo nome, e a expressão do return vai depois da seta.',
    ],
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
  {
    id: 'javascript-basico-corrigir-total-do-carrinho',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'depuracao-com-console-e-devtools',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Depurando o total do carrinho',
    description:
      'A função abaixo deveria somar os preços de um carrinho, mas devolve `NaN`. Investigue com o console antes de mudar o código e corrija os defeitos.',
    instructions: [
      'Execute o código e observe o resultado exibido no console.',
      'Acrescente `console.log` dentro do laço para ver `i`, `total` e `precos[i]` a cada volta.',
      'Encontre e corrija os defeitos. A função deve continuar se chamando `totalDoCarrinho` e recebendo um array de números.',
      'Retire os `console.log` de investigação depois de corrigir.',
    ],
    hints: [
      'Formule uma hipótese: em que volta do laço o total deixa de ser um número?',
      'Observe o valor de `total` antes da primeira soma. Somar um número a esse valor dá qual resultado?',
      'Observe também a última volta: qual é o maior índice de um array com 3 itens?',
    ],
    starter: {
      javascript: c(`
        function totalDoCarrinho(precos) {
          let total;
          for (let i = 0; i <= precos.length; i++) {
            total += precos[i];
          }
          return total;
        }

        console.log(totalDoCarrinho([10, 20, 30]));
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'exemplo',
        kind: 'test',
        code: "equal(totalDoCarrinho([10, 20, 30]), 60, 'totalDoCarrinho([10, 20, 30]):');",
        description: 'totalDoCarrinho([10, 20, 30]) retorna 60',
        hint: 'Um acumulador precisa de um valor inicial neutro: sem ele, começa como `undefined`, e `undefined + 10` é `NaN`.',
      },
      {
        id: 'limite',
        kind: 'test',
        code: c(`
          equal(totalDoCarrinho([5]), 5, 'totalDoCarrinho([5]):');
          equal(totalDoCarrinho([1.5, 2.5, 3, 4]), 11, 'totalDoCarrinho([1.5, 2.5, 3, 4]):');
        `),
        description: 'Soma corretamente arrays de qualquer tamanho',
        hint: 'O laço passa uma volta do fim: com `<=`, a última volta lê `precos[precos.length]`, que é `undefined`.',
      },
      {
        id: 'vazio',
        kind: 'test',
        code: "equal(totalDoCarrinho([]), 0, 'totalDoCarrinho([]):');",
        description: 'Um carrinho vazio tem total 0',
        hint: 'Se o total começar em 0 e o laço não der nenhuma volta, o resultado já é 0.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Confira se a função continua declarada com o mesmo nome.',
      },
    ],
    solution: {
      explanation: [
        'Defeito 1: `total` começava como `undefined`. Inicializar com `0` resolve.',
        'Defeito 2: `i <= precos.length` dava uma volta a mais. A condição correta é `i < precos.length`.',
        'Os dois defeitos aparecem ao registrar `i`, `total` e `precos[i]` em cada volta: é a investigação que leva à correção.',
      ],
      code: {
        javascript: c(`
          function totalDoCarrinho(precos) {
            let total = 0;
            for (let i = 0; i < precos.length; i++) {
              total += precos[i];
            }
            return total;
          }

          console.log(totalDoCarrinho([10, 20, 30]));
        `),
      },
    },
  },
  {
    id: 'javascript-basico-resumo-do-pedido',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'objetos-agrupando-dados-relacionados',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'medio',
    title: 'Resumo do pedido de uma lanchonete',
    description:
      'Uma lanchonete guarda cada pedido como uma lista de itens, e cada item é um objeto com `nome`, `preco` e `quantidade`. O caixa precisa de um resumo com a quantidade total de unidades e o valor a pagar, aplicando a taxa de entrega quando houver.',
    instructions: [
      'Crie a função `resumoDoPedido(itens, taxaEntrega = 0)`.',
      'Ela deve retornar um objeto com duas propriedades: `unidades` (soma das quantidades) e `total` (soma de preço × quantidade, mais a taxa de entrega).',
      'Exemplo: `resumoDoPedido([{ nome: "Suco", preco: 6, quantidade: 2 }, { nome: "Pastel", preco: 8.5, quantidade: 1 }], 5)` retorna `{ unidades: 3, total: 25.5 }`.',
      'Um pedido vazio, sem entrega, retorna `{ unidades: 0, total: 0 }`.',
    ],
    hints: [
      'Comece descrevendo o problema em passos: percorrer os itens, acumular duas informações, montar o resultado.',
      'Você vai precisar de dois acumuladores, declarados antes do laço, e de `for...of` para percorrer os itens.',
      'Cada item é um objeto: acesse seus dados com `item.preco` e `item.quantidade`. O retorno é um objeto literal: `{ unidades: ..., total: ... }`.',
    ],
    starter: {
      javascript: c(`
        // Crie a função resumoDoPedido(itens, taxaEntrega = 0)

        const pedido = [
          { nome: 'Suco', preco: 6, quantidade: 2 },
          { nome: 'Pastel', preco: 8.5, quantidade: 1 },
        ];
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'existe',
        kind: 'test',
        code: "assert(typeof resumoDoPedido === 'function', 'resumoDoPedido não é uma função.');",
        description: 'A função resumoDoPedido existe',
        hint: 'Declare `function resumoDoPedido(itens, taxaEntrega = 0) { ... }` com esse nome exato.',
      },
      {
        id: 'exemplo',
        kind: 'test',
        code: c(`
          const r = resumoDoPedido([{ nome: 'Suco', preco: 6, quantidade: 2 }, { nome: 'Pastel', preco: 8.5, quantidade: 1 }], 5);
          equal(r, { unidades: 3, total: 25.5 }, 'Resumo do exemplo:');
        `),
        description: 'Calcula unidades e total do exemplo, com a taxa de entrega',
        hint: 'O total de cada item é `item.preco * item.quantidade`. A taxa é somada uma única vez, depois do laço.',
      },
      {
        id: 'sem-taxa',
        kind: 'test',
        code: c(`
          equal(resumoDoPedido([{ nome: 'Água', preco: 3, quantidade: 4 }]), { unidades: 4, total: 12 }, 'Sem taxa informada:');
        `),
        description: 'Sem taxa informada, nenhuma taxa é cobrada',
        hint: 'Use um parâmetro com valor padrão: `taxaEntrega = 0`.',
      },
      {
        id: 'vazio',
        kind: 'test',
        code: "equal(resumoDoPedido([]), { unidades: 0, total: 0 }, 'Pedido vazio:');",
        description: 'Um pedido vazio resulta em zero unidades e total zero',
        hint: 'Com acumuladores começando em 0, um array vazio já produz o resultado correto.',
      },
      {
        id: 'nao-altera',
        kind: 'test',
        code: c(`
          const itens = [{ nome: 'Suco', preco: 6, quantidade: 2 }];
          resumoDoPedido(itens, 5);
          equal(itens, [{ nome: 'Suco', preco: 6, quantidade: 2 }], 'Os itens depois da chamada:');
        `),
        description: 'Os itens recebidos não são alterados',
        hint: 'A função deve apenas ler os itens: guarde os resultados em variáveis próprias, sem mudar `item.preco` ou `item.quantidade`.',
      },
    ],
    solution: {
      explanation: [
        'Dois acumuladores percorrem a mesma lista: um soma as quantidades e outro, os subtotais.',
        'A taxa entra uma única vez, depois do laço, e tem valor padrão 0.',
        'O resultado é um objeto, que agrupa as duas informações com nomes claros.',
      ],
      code: {
        javascript: c(`
          function resumoDoPedido(itens, taxaEntrega = 0) {
            let unidades = 0;
            let total = 0;
            for (const item of itens) {
              unidades += item.quantidade;
              total += item.preco * item.quantidade;
            }
            return { unidades: unidades, total: total + taxaEntrega };
          }
        `),
      },
    },
  },
  {
    id: 'javascript-basico-media-sem-extremos',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'arrays-listas-de-valores',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Média das notas de uma avaliação',
    description:
      'Em uma competição, a nota final de cada participante é a média das notas dos jurados. Escreva funções que trabalham com o array de notas.',
    instructions: [
      'Crie `calcularMedia(notas)`, que retorna a média das notas do array. Para um array vazio, retorne 0.',
      'Crie `contarAcimaDe(notas, limite)`, que retorna quantas notas são maiores que o limite.',
      'Use laços para percorrer o array; não é preciso usar métodos como `reduce` ou `filter`, que são do JavaScript Intermediário.',
    ],
    hints: [
      'A média é a soma dividida pela quantidade de notas, e `length` informa a quantidade.',
      'Trate o array vazio antes de dividir: qual é o resultado de 0 / 0 em JavaScript?',
      'Para contar, use um contador que aumenta dentro de um `if` no laço.',
    ],
    starter: { javascript: '// Crie calcularMedia(notas) e contarAcimaDe(notas, limite)\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'media',
        kind: 'test',
        code: c(`
          equal(calcularMedia([8, 9, 10]), 9, 'calcularMedia([8, 9, 10]):');
          equal(calcularMedia([7.5, 8.5]), 8, 'calcularMedia([7.5, 8.5]):');
        `),
        description: 'calcularMedia retorna a média das notas',
        hint: 'Some as notas em um acumulador e divida por `notas.length`.',
      },
      {
        id: 'media-vazia',
        kind: 'test',
        code: "equal(calcularMedia([]), 0, 'calcularMedia([]):');",
        description: 'calcularMedia de um array vazio retorna 0',
        hint: '`0 / 0` é `NaN`. Verifique `notas.length === 0` no início e retorne 0.',
      },
      {
        id: 'contar',
        kind: 'test',
        code: c(`
          equal(contarAcimaDe([6, 7, 8, 9], 7), 2, 'contarAcimaDe([6, 7, 8, 9], 7):');
          equal(contarAcimaDe([], 5), 0, 'contarAcimaDe([], 5):');
        `),
        description: 'contarAcimaDe conta as notas maiores que o limite',
        hint: '"Maior que" exclui o próprio limite: use `>`, e não `>=`.',
      },
      {
        id: 'nao-altera',
        kind: 'test',
        code: c(`
          const notas = [5, 9, 7];
          calcularMedia(notas);
          contarAcimaDe(notas, 6);
          equal(notas, [5, 9, 7], 'O array depois das chamadas:');
        `),
        description: 'As funções não alteram o array recebido',
        hint: 'Evite `push`, `pop`, `splice` ou atribuições a `notas[i]` dentro das funções.',
      },
    ],
    solution: {
      explanation: [
        'Uma soma e um contador, cada um com seu laço e seu valor inicial.',
        'O caso do array vazio é tratado antes da divisão, com um retorno antecipado.',
      ],
      code: {
        javascript: c(`
          function calcularMedia(notas) {
            if (notas.length === 0) return 0;
            let soma = 0;
            for (const nota of notas) {
              soma += nota;
            }
            return soma / notas.length;
          }

          function contarAcimaDe(notas, limite) {
            let quantidade = 0;
            for (const nota of notas) {
              if (nota > limite) quantidade++;
            }
            return quantidade;
          }
        `),
      },
    },
  },
  {
    id: 'javascript-basico-lista-de-livros-no-dom',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'o-dom-selecionando-e-alterando-elementos',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Exibindo uma lista de livros na página',
    description:
      'Os livros de uma estante virtual estão em um array de objetos. Gere a lista na página a partir dos dados.',
    instructions: [
      'Complete a função `exibirLivros(livros)`.',
      'Para cada livro, crie um `li` com o texto no formato `Título (N páginas)` e insira-o em `#lista`.',
      'Livros com mais de 300 páginas recebem a classe `longo`.',
      'Mostre em `#resumo` o texto `N livros`, com a quantidade exibida.',
      'Chamar a função de novo substitui a lista anterior. Use `textContent`, e não `innerHTML`.',
    ],
    hints: [
      'Divida a tarefa: limpar a lista, criar um item por livro, atualizar o resumo.',
      '`document.createElement("li")`, `textContent` e `append` criam e inserem um item. `classList.add` acrescenta a classe.',
      'Para limpar a lista antes de recriar os itens, `lista.replaceChildren()` remove todos os filhos.',
    ],
    starter: {
      html: c(`
        <h1>Minha estante</h1>
        <p id="resumo"></p>
        <ul id="lista"></ul>
      `),
      css: c(`
        body { font-family: system-ui, sans-serif; }
        .longo { font-weight: bold; }
      `),
      javascript: c(`
        function exibirLivros(livros) {
          const lista = document.querySelector('#lista');
          const resumo = document.querySelector('#resumo');
          // Gere um li para cada livro e atualize o resumo
        }

        exibirLivros([
          { titulo: 'Dom Casmurro', paginas: 256 },
          { titulo: 'Grande Sertão: Veredas', paginas: 624 },
        ]);
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'itens',
        kind: 'test',
        code: c(`
          exibirLivros([{ titulo: 'A', paginas: 100 }, { titulo: 'B', paginas: 350 }, { titulo: 'C', paginas: 200 }]);
          const itens = Array.from(document.querySelectorAll('#lista > li')).map((li) => li.textContent.trim());
          equal(itens, ['A (100 páginas)', 'B (350 páginas)', 'C (200 páginas)'], 'Itens da lista:');
        `),
        description: 'Cria um li por livro, no formato "Título (N páginas)"',
        hint: 'Monte o texto com uma template string: `${livro.titulo} (${livro.paginas} páginas)`.',
      },
      {
        id: 'classe',
        kind: 'test',
        code: c(`
          exibirLivros([{ titulo: 'Curto', paginas: 300 }, { titulo: 'Longo', paginas: 301 }]);
          const itens = document.querySelectorAll('#lista > li');
          assert(!itens[0].classList.contains('longo'), 'Um livro de 300 páginas recebeu a classe longo.');
          assert(itens[1].classList.contains('longo'), 'Um livro de 301 páginas não recebeu a classe longo.');
        `),
        description: 'Somente livros com mais de 300 páginas recebem a classe longo',
        hint: '"Mais de 300" significa `livro.paginas > 300`.',
      },
      {
        id: 'resumo',
        kind: 'test',
        code: c(`
          exibirLivros([{ titulo: 'A', paginas: 1 }, { titulo: 'B', paginas: 2 }, { titulo: 'C', paginas: 3 }]);
          equal(document.querySelector('#resumo').textContent.trim(), '3 livros', 'Resumo:');
        `),
        description: 'O resumo mostra a quantidade de livros',
        hint: 'Use `livros.length` para obter a quantidade.',
      },
      {
        id: 'substitui',
        kind: 'test',
        code: c(`
          exibirLivros([{ titulo: 'A', paginas: 1 }, { titulo: 'B', paginas: 2 }]);
          exibirLivros([{ titulo: 'Só este', paginas: 10 }]);
          equal(document.querySelectorAll('#lista > li').length, 1, 'Itens depois de exibir duas vezes:');
        `),
        description: 'Exibir de novo substitui a lista anterior',
        hint: 'Limpe a lista no início da função.',
      },
      {
        id: 'texto-seguro',
        kind: 'test',
        code: c(`
          exibirLivros([{ titulo: '<b>Livro</b>', paginas: 10 }]);
          const li = document.querySelector('#lista > li');
          assert(!li.querySelector('b'), 'O título foi interpretado como HTML.');
        `),
        description: 'O título é exibido como texto, e não como HTML',
        hint: 'Use `textContent`: com `innerHTML`, dados vindos de fora podem virar código na página.',
      },
    ],
    solution: {
      explanation: [
        'A página é gerada a partir dos dados: limpar e recriar a lista garante que ela sempre corresponda ao array.',
        'A classe é aplicada conforme uma condição; a aparência fica no CSS.',
      ],
      code: {
        javascript: c(`
          function exibirLivros(livros) {
            const lista = document.querySelector('#lista');
            const resumo = document.querySelector('#resumo');
            lista.replaceChildren();
            for (const livro of livros) {
              const item = document.createElement('li');
              item.textContent = \`\${livro.titulo} (\${livro.paginas} páginas)\`;
              if (livro.paginas > 300) item.classList.add('longo');
              lista.append(item);
            }
            resumo.textContent = \`\${livros.length} livros\`;
          }

          exibirLivros([
            { titulo: 'Dom Casmurro', paginas: 256 },
            { titulo: 'Grande Sertão: Veredas', paginas: 624 },
          ]);
        `),
      },
    },
  },
  {
    id: 'javascript-basico-contador-de-caracteres',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'eventos-respondendo-as-acoes-do-usuario',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'facil',
    title: 'Contador de caracteres de um comentário',
    description:
      'Um campo de comentário aceita até 140 caracteres. Complete o código para que o contador abaixo do campo seja atualizado a cada tecla digitada.',
    instructions: [
      'Escolha o evento disparado a cada alteração do conteúdo do campo.',
      'Complete a expressão que obtém o texto digitado a partir do objeto do evento.',
    ],
    hints: [
      'O contador deve mudar enquanto se digita, e não só ao sair do campo.',
      'O objeto do evento tem uma propriedade com o elemento em que o evento aconteceu; o texto de um campo está em `value`.',
    ],
    language: 'javascript',
    template: c(`
      const campo = document.querySelector('#comentario');
      const contador = document.querySelector('#contador');

      campo.addEventListener('{{evento}}', (event) => {
        const texto = {{texto}};
        contador.textContent = texto.length + '/140';
      });
    `),
    blanks: [
      { id: 'evento', label: 'Nome do evento', size: 8 },
      { id: 'texto', label: 'Expressão com o texto digitado', size: 20 },
    ],
    context: {
      html: c(`
        <label for="comentario">Comentário</label>
        <textarea id="comentario" maxlength="140"></textarea>
        <p id="contador" aria-live="polite">0/140</p>
      `),
    },
    environment: 'dom',
    checks: [
      {
        id: 'atualiza',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#comentario');
          campo.value = 'Olá';
          campo.dispatchEvent(new Event('input', { bubbles: true }));
          equal(document.querySelector('#contador').textContent, '3/140', 'Contador depois de digitar "Olá":');
        `),
        description: 'O contador é atualizado enquanto se digita',
        hint: 'O evento `input` é disparado a cada alteração do conteúdo; `change`, só ao confirmar ou sair do campo.',
      },
      {
        id: 'texto',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#comentario');
          campo.value = 'Bom dia!';
          campo.dispatchEvent(new Event('input', { bubbles: true }));
          equal(document.querySelector('#contador').textContent, '8/140', 'Contador depois de digitar "Bom dia!":');
        `),
        description: 'O contador usa o texto atual do campo',
        hint: '`event.target` é o campo; o texto está em `event.target.value`.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Confira se a expressão de texto termina em `.value` e se o nome do evento está entre as aspas, sem espaços.',
      },
    ],
    solution: {
      explanation: [
        '`input` dispara a cada alteração; `event.target.value` é o texto atual do campo.',
        '`aria-live="polite"` no contador faz leitores de tela anunciarem a mudança sem interromper a digitação.',
      ],
    },
  },
  {
    id: 'javascript-basico-desafio-cadastro-de-voluntarios',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'validando-formularios-com-javascript',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: cadastro de voluntários',
    description:
      'Uma ONG precisa de um formulário para cadastrar voluntários. Ao enviar, os dados são validados; se estiverem corretos, o voluntário aparece em uma lista na página. O desafio integra eventos, validação, objetos, arrays e DOM.',
    instructions: [
      'No `submit` do formulário, impeça o recarregamento da página.',
      'Valide: nome obrigatório; e-mail obrigatório e com formato válido (use a validação nativa do campo).',
      'Para cada campo inválido, mostre uma mensagem no parágrafo de erro correspondente (`#erro-nome`, `#erro-email`) e marque o campo com `aria-invalid="true"`. Campos válidos ficam com a mensagem vazia e `aria-invalid="false"`.',
      'Se tudo estiver válido, guarde `{ nome, email }` no array `voluntarios`, gere a lista `#voluntarios` a partir do array (um `li` por voluntário, com o nome) e limpe o formulário.',
      'Não use `innerHTML` com os dados digitados.',
    ],
    hints: [
      'Organize em funções: uma que valida e devolve as mensagens, outra que mostra os erros, outra que exibe a lista.',
      'Os campos têm `required` e `type="email"`: `campo.validity.valueMissing` e `campo.validity.typeMismatch` dizem qual regra falhou.',
      'Ao exibir a lista, limpe-a e recrie os itens a partir do array; `form.reset()` limpa o formulário.',
    ],
    starter: {
      html: c(`
        <h1>Seja voluntário</h1>
        <form id="cadastro" novalidate>
          <label for="nome">Nome</label>
          <input id="nome" name="nome" required aria-describedby="erro-nome">
          <p id="erro-nome" class="erro"></p>

          <label for="email">E-mail</label>
          <input id="email" name="email" type="email" required aria-describedby="erro-email">
          <p id="erro-email" class="erro"></p>

          <button type="submit">Cadastrar</button>
        </form>

        <h2>Voluntários cadastrados</h2>
        <ul id="voluntarios"></ul>
      `),
      css: c(`
        body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1rem auto; }
        label, input { display: block; }
        .erro { color: #b91c1c; min-height: 1.25em; margin: 0.25rem 0 0.75rem; }
      `),
      javascript: c(`
        const voluntarios = [];
        const form = document.querySelector('#cadastro');

        // Escreva aqui a validação e o envio
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'previne',
        kind: 'source',
        file: 'javascript',
        pattern: '\\.preventDefault\\(\\s*\\)',
        description:
          'O envio é tratado pelo JavaScript, com preventDefault, sem recarregar a página',
        hint: 'Registre um ouvinte de `submit` no formulário e chame `event.preventDefault()` no início dele.',
        investigate:
          'Procure no seu código o ouvinte de `submit`. Fora do laboratório, sem `preventDefault()`, a página recarregaria e a lista sumiria (no laboratório, o envio é sempre simulado).',
      },
      {
        id: 'erros',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#cadastro');
          form.nome.value = '';
          form.email.value = 'sem-arroba';
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          assert(document.querySelector('#erro-nome').textContent.trim(), 'Nenhuma mensagem para o nome vazio.');
          assert(document.querySelector('#erro-email').textContent.trim(), 'Nenhuma mensagem para o e-mail inválido.');
          equal(form.nome.getAttribute('aria-invalid'), 'true', 'aria-invalid do nome:');
          equal(form.email.getAttribute('aria-invalid'), 'true', 'aria-invalid do e-mail:');
          equal(document.querySelectorAll('#voluntarios > li').length, 0, 'Voluntários cadastrados com dados inválidos:');
        `),
        description: 'Dados inválidos geram mensagens junto aos campos e não são cadastrados',
        hint: 'Para cada campo, calcule a mensagem a partir de `campo.validity` e escreva-a com `textContent` no parágrafo de erro.',
      },
      {
        id: 'cadastra',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#cadastro');
          form.nome.value = 'Ana Lima';
          form.email.value = 'ana@exemplo.com';
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          form.nome.value = 'Caio Reis';
          form.email.value = 'caio@exemplo.com';
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          const nomes = Array.from(document.querySelectorAll('#voluntarios > li')).map((li) => li.textContent.trim());
          assert(nomes.length === 2, 'Esperava 2 voluntários na lista; encontrei ' + nomes.length + '.');
          assert(nomes[0].includes('Ana Lima') && nomes[1].includes('Caio Reis'), 'A lista não mostra os nomes na ordem de cadastro: ' + JSON.stringify(nomes));
        `),
        description: 'Dados válidos são cadastrados e exibidos na lista, na ordem',
        hint: 'Depois de validar, faça `voluntarios.push({ nome, email })` e recrie a lista a partir do array.',
      },
      {
        id: 'limpa',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#cadastro');
          form.nome.value = '';
          form.email.value = '';
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          form.nome.value = 'Bia';
          form.email.value = 'bia@exemplo.com';
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          equal(form.nome.value, '', 'Campo nome depois do cadastro:');
          equal(document.querySelector('#erro-nome').textContent.trim(), '', 'Mensagem do nome depois de corrigir:');
          equal(form.nome.getAttribute('aria-invalid'), 'false', 'aria-invalid do nome depois de corrigir:');
        `),
        description: 'Depois de um cadastro válido, as mensagens somem e o formulário é limpo',
        hint: 'Ao validar, limpe a mensagem dos campos válidos e use `aria-invalid="false"`. Depois do cadastro, chame `form.reset()`.',
      },
      {
        id: 'texto-seguro',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#cadastro');
          form.nome.value = '<img src=x>';
          form.email.value = 'teste@exemplo.com';
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          assert(!document.querySelector('#voluntarios img'), 'O nome foi interpretado como HTML.');
        `),
        description: 'Os nomes são exibidos como texto, e não como HTML',
        hint: 'Crie os itens com `createElement` e preencha com `textContent`.',
      },
      {
        id: 'sem-innerhtml',
        kind: 'source',
        file: 'javascript',
        pattern: '\\.innerHTML\\s*=',
        absent: true,
        description: 'O código não usa innerHTML',
        hint: 'Troque `innerHTML` por `textContent` e `createElement`.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Leia a mensagem de erro e a linha indicada; confira os seletores `#cadastro`, `#erro-nome` e `#voluntarios`.',
      },
    ],
    solution: {
      explanation: [
        'A validação devolve uma mensagem por campo (vazia quando válido); a mesma função de exibição trata erros e acertos.',
        'Os dados ficam no array; a lista é sempre gerada a partir dele, com `textContent`.',
        'Este é um exemplo de solução: organizar em outras funções, ou com outros nomes, é igualmente válido se os critérios forem atendidos.',
      ],
      code: {
        javascript: c(`
          const voluntarios = [];
          const form = document.querySelector('#cadastro');

          function mensagemDe(campo) {
            if (campo.validity.valueMissing) return 'Preencha este campo.';
            if (campo.validity.typeMismatch) return 'Digite um e-mail válido, como nome@exemplo.com.';
            return '';
          }

          function mostrarErro(campo, mensagem) {
            document.querySelector('#erro-' + campo.id).textContent = mensagem;
            campo.setAttribute('aria-invalid', mensagem ? 'true' : 'false');
          }

          function exibirVoluntarios() {
            const lista = document.querySelector('#voluntarios');
            lista.replaceChildren();
            for (const voluntario of voluntarios) {
              const item = document.createElement('li');
              item.textContent = voluntario.nome;
              lista.append(item);
            }
          }

          form.addEventListener('submit', (event) => {
            event.preventDefault();
            let valido = true;
            for (const campo of [form.nome, form.email]) {
              const mensagem = mensagemDe(campo);
              mostrarErro(campo, mensagem);
              if (mensagem) valido = false;
            }
            if (!valido) return;
            voluntarios.push({ nome: form.nome.value.trim(), email: form.email.value.trim() });
            exibirVoluntarios();
            form.reset();
          });
        `),
      },
    },
  },
  {
    id: 'javascript-basico-ler-preferencias-salvas',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'json-e-tratamento-basico-de-erros',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Lendo preferências salvas com segurança',
    description:
      'Um site guarda as preferências da pessoa como texto JSON. O texto pode não existir (primeira visita) ou estar corrompido. Escreva a função que lê esse texto sem nunca quebrar a página.',
    instructions: [
      'Crie `lerPreferencias(texto)`, que recebe o texto salvo (ou `null`).',
      'O padrão é `{ tema: "claro", tamanhoFonte: 16 }`.',
      'Se o texto for `null`, retorne o padrão.',
      'Se o texto for JSON válido, retorne o padrão completado com os valores salvos (valores salvos têm prioridade).',
      'Se o texto for inválido, trate o erro com `try...catch` e retorne o padrão.',
    ],
    hints: [
      'Liste os três casos possíveis antes de escrever: sem dados, dados válidos, dados inválidos.',
      '`JSON.parse` lança um erro quando o texto não é JSON válido: envolva a chamada em `try...catch`.',
      'Para completar o padrão com os valores salvos, monte um novo objeto lendo cada propriedade: use o valor salvo se ele existir (`??` ajuda aqui).',
    ],
    starter: { javascript: '// Crie a função lerPreferencias(texto)\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'nulo',
        kind: 'test',
        code: "equal(lerPreferencias(null), { tema: 'claro', tamanhoFonte: 16 }, 'lerPreferencias(null):');",
        description: 'Sem dados salvos, retorna o padrão',
        hint: 'Verifique `texto === null` no início e retorne o objeto padrão.',
      },
      {
        id: 'valido',
        kind: 'test',
        code: c(`
          equal(lerPreferencias('{"tema":"escuro","tamanhoFonte":20}'), { tema: 'escuro', tamanhoFonte: 20 }, 'Com tudo salvo:');
          equal(lerPreferencias('{"tema":"escuro"}'), { tema: 'escuro', tamanhoFonte: 16 }, 'Só com o tema salvo:');
        `),
        description: 'Com JSON válido, os valores salvos completam o padrão',
        hint: 'Depois do `JSON.parse`, monte `{ tema: dados.tema ?? padrao.tema, tamanhoFonte: dados.tamanhoFonte ?? padrao.tamanhoFonte }`.',
      },
      {
        id: 'invalido',
        kind: 'test',
        code: c(`
          equal(lerPreferencias('{tema: escuro'), { tema: 'claro', tamanhoFonte: 16 }, 'Com texto inválido:');
        `),
        description: 'Com texto inválido, retorna o padrão sem lançar erro',
        hint: 'Coloque o `JSON.parse` dentro de `try` e retorne o padrão no `catch`.',
      },
      {
        id: 'try-catch',
        kind: 'source',
        file: 'javascript',
        pattern: 'try\\s*\\{[\\s\\S]*catch',
        description: 'O código usa try...catch',
        hint: 'O tratamento de erro é parte do exercício: use `try { ... } catch (erro) { ... }`.',
      },
    ],
    solution: {
      explanation: [
        'Os três casos são tratados separadamente: ausência de dados (`null`), dados válidos e dados corrompidos.',
        '`??` usa o valor salvo quando ele existe e o padrão quando falta, inclusive para dados salvos por versões antigas do site.',
      ],
      code: {
        javascript: c(`
          function lerPreferencias(texto) {
            const padrao = { tema: 'claro', tamanhoFonte: 16 };
            if (texto === null) return padrao;
            try {
              const dados = JSON.parse(texto);
              return {
                tema: dados.tema ?? padrao.tema,
                tamanhoFonte: dados.tamanhoFonte ?? padrao.tamanhoFonte,
              };
            } catch (erro) {
              console.error('Preferências inválidas; usando o padrão.', erro.message);
              return padrao;
            }
          }
        `),
      },
    },
  },
];
