import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN } from './helpers';

// JavaScript Básico — Módulo 3: Condicionais e laços de repetição (aulas 3.4 e 3.5)

export const MODULE_3B: CourseLessonContent = {
  'lacos-while-e-do-while': {
    introduction: [
      'Pedir uma senha **até** que ela esteja correta, sortear números **enquanto** não sair um seis, dobrar um valor **até** passar de um limite: em todos esses casos, não se sabe de antemão quantas repetições serão necessárias. O laço `while` repete um bloco enquanto uma condição for verdadeira.',
      'Nesta aula você vai escrever laços `while` e `do...while`, simular sua execução passo a passo, evitar laços infinitos e sortear números com `Math.random()`, preparando o jogo de adivinhação do módulo.',
    ],
    objectives: [
      'Escrever laços com `while` e `do...while`',
      'Rastrear a execução de um laço, volta a volta, registrando os valores das variáveis',
      'Identificar as causas de um laço infinito e corrigi-las',
      'Diferenciar `while` de `do...while` quanto ao momento em que a condição é testada',
      'Usar `Math.random()` e `Math.floor()` para sortear números inteiros',
    ],
    priorKnowledge: [
      'Escrever condições com operadores de comparação e lógicos (aulas 2.4 e 3.2).',
      'Atualizar variáveis declaradas com `let` (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'O laço `while`' },
      {
        type: 'code',
        sample: js(`
          let valor = 1;

          while (valor < 10) {
            valor = valor * 2;
          }

          console.log(valor); // 16
        `),
        explanation: [
          'Antes de cada volta (ou **iteração**), a condição é testada. Se for verdadeira, o bloco executa e a condição é testada de novo; se for falsa, o laço termina e o programa continua.',
          'O valor final é 16, e não 8: quando `valor` é 8, a condição `8 < 10` ainda é verdadeira, e o laço dá mais uma volta.',
        ],
      },
      {
        type: 'example',
        title: 'Rastreando o laço',
        text: 'Simular um laço em uma tabela, anotando as variáveis a cada volta, é a forma mais confiável de prever o resultado.',
        sample: js(
          `
          // volta | valor antes | valor < 10? | valor depois
          //   1   |      1      |    sim      |      2
          //   2   |      2      |    sim      |      4
          //   3   |      4      |    sim      |      8
          //   4   |      8      |    sim      |     16
          //   -   |     16      |    não      |  (fim do laço)
          `,
          'Teste de mesa',
        ),
        explanation: [
          'Essa técnica é chamada de **teste de mesa**. Use-a sempre que o resultado de um laço surpreender.',
        ],
      },
      { type: 'heading', text: 'Laços infinitos' },
      {
        type: 'paragraph',
        text: 'Se nada dentro do laço fizer a condição se tornar falsa, ele nunca termina. Em um navegador, um laço infinito trava a aba: a página para de responder a cliques e, depois de alguns segundos, o navegador oferece encerrá-la. Os laboratórios do DevMaster interrompem a execução automaticamente quando um laço passa de um limite de iterações, mas em uma página real não há essa proteção.',
      },
      {
        type: 'code',
        sample: js(`
          let contador = 0;
          while (contador < 5) {
            console.log(contador);
            // falta: contador = contador + 1;
          }
        `),
        explanation: [
          '`contador` nunca muda, então `contador < 5` é sempre verdadeiro.',
          'Antes de executar um laço, confira três pontos: a variável da condição tem um valor inicial; ela é **alterada dentro do laço**; e essa alteração a aproxima de tornar a condição falsa.',
        ],
      },
      { type: 'heading', text: '`do...while`: pelo menos uma vez' },
      {
        type: 'code',
        sample: js(`
          let senha;

          do {
            senha = prompt('Digite a senha:');
          } while (senha !== 'abc123' && senha !== null);
        `),
        explanation: [
          'No `do...while`, o bloco executa **primeiro** e a condição é testada **depois**. Por isso, o bloco sempre executa pelo menos uma vez.',
          'Aqui isso faz sentido: é preciso pedir a senha antes de saber se ela está correta.',
          'A condição `senha !== null` encerra o laço se a pessoa cancelar o `prompt`, evitando que ela fique presa.',
        ],
      },
      { type: 'heading', text: 'Sorteando números' },
      {
        type: 'code',
        sample: js(`
          const dado = Math.floor(Math.random() * 6) + 1; // 1 a 6

          let lancamentos = 0;
          let resultado = 0;
          while (resultado !== 6) {
            resultado = Math.floor(Math.random() * 6) + 1;
            lancamentos = lancamentos + 1;
          }
          console.log(\`Saiu 6 depois de \${lancamentos} lançamentos.\`);
        `),
        explanation: [
          '`Math.random()` devolve um número decimal de 0 (inclusive) até 1 (exclusive), como 0,7314.',
          'Multiplicando por 6, obtém-se um número de 0 até quase 6; `Math.floor` arredonda para baixo (0 a 5); somando 1, chega-se a 1 a 6.',
          'Fórmula geral para um inteiro de 1 a N: `Math.floor(Math.random() * N) + 1`.',
          'O laço `while` é adequado aqui porque não se sabe quantos lançamentos serão necessários.',
        ],
      },
      {
        type: 'comparison',
        title: 'Pedindo um número válido',
        text: 'O programa deve pedir uma idade até receber um número maior que zero.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              let idade = Number(prompt('Idade:'));
              while (idade <= 0) {
                alert('Idade inválida.');
              }
            `),
            comment:
              'O laço não pede a idade de novo: `idade` nunca muda, e uma idade inválida trava a página em um laço infinito de alertas. Além disso, um texto como "abc" vira `NaN`, e `NaN <= 0` é falso: a idade inválida é aceita.',
          },
          {
            verdict: 'correta',
            sample: js(`
              let idade = Number(prompt('Idade:'));
              while (Number.isNaN(idade) || idade <= 0) {
                idade = Number(prompt('Idade inválida. Digite novamente:'));
              }
            `),
            comment:
              'A variável é atualizada dentro do laço e `NaN` é tratado. Porém, o pedido é escrito duas vezes, antes e dentro do laço.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              let idade;
              do {
                idade = Number(prompt('Idade (maior que zero):'));
              } while (Number.isNaN(idade) || idade <= 0);
            `),
            comment:
              'O `do...while` expressa "pergunte pelo menos uma vez e repita enquanto for inválido", sem duplicar o pedido. (Na prática, formulários da página substituem o `prompt`; a lógica de repetir até ser válido é a mesma.)',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Quantos anos até dobrar?',
        steps: [
          'Declare `let saldo = 1000;` e `let anos = 0;`.',
          'Com um laço `while`, aplique 10% de rendimento ao saldo a cada ano até que ele chegue a 2000 ou mais.',
          'Antes de executar, faça o teste de mesa das três primeiras voltas.',
          'Exiba quantos anos foram necessários e o saldo final com duas casas decimais.',
          'Por fim, sorteie um número de 1 a 100 e exiba-o; execute várias vezes para conferir que os valores variam e ficam no intervalo.',
        ],
        expected:
          'São necessários 8 anos, com saldo final de aproximadamente 2143,59. O teste de mesa das primeiras voltas mostra 1100, 1210 e 1331. O sorteio usa `Math.floor(Math.random() * 100) + 1`.',
        hint: 'A condição do laço é "enquanto ainda não dobrou": `saldo < 2000`. Dentro dele, atualize `saldo` e `anos`.',
      },
    ],
    mistakes: [
      {
        title: 'Não atualizar a variável da condição',
        description: 'O laço nunca termina. Confira se a variável muda dentro do bloco.',
      },
      {
        title: 'Errar o valor final por uma volta',
        description:
          'O laço para quando a condição fica falsa, depois da última atualização. Faça o teste de mesa para confirmar.',
      },
      {
        title: '`Math.random() * 6` sem `Math.floor` e sem `+ 1`',
        description:
          'Gera decimais de 0 a quase 6. Para inteiros de 1 a 6, use `Math.floor(Math.random() * 6) + 1`.',
      },
    ],
    reflection: [
      {
        question: 'Por que `do...while` é adequado para validar uma entrada?',
        answer:
          'Porque a entrada precisa ser pedida pelo menos uma vez antes de ser verificada; o `do...while` executa o bloco antes de testar a condição.',
      },
      {
        question: 'Por que um laço infinito trava a página inteira, e não só o script?',
        answer:
          'Porque o JavaScript da página executa em uma única linha de execução, a mesma que responde a cliques e redesenha a tela. Enquanto o laço não termina, o navegador não consegue fazer mais nada nessa aba.',
      },
    ],
    summary: [
      '`while` repete um bloco enquanto a condição for verdadeira, testando antes de cada volta.',
      '`do...while` executa o bloco pelo menos uma vez e testa depois.',
      'Laços precisam alterar a variável da condição para terminar.',
      'O teste de mesa revela o valor das variáveis a cada volta.',
      '`Math.floor(Math.random() * N) + 1` sorteia um inteiro de 1 a N.',
    ],
    glossary: [
      { term: 'Laço', definition: 'Estrutura que repete um bloco de código.' },
      { term: 'Iteração', definition: 'Cada execução do bloco de um laço.' },
      { term: 'Laço infinito', definition: 'Laço cuja condição nunca se torna falsa.' },
      {
        term: 'Teste de mesa',
        definition: 'Simulação manual do código, anotando os valores das variáveis.',
      },
    ],
    nextStep:
      'Quando o número de repetições é conhecido, como "de 1 a 10" ou "para cada posição", o laço `for` reúne inicialização, condição e atualização em uma só linha. Ele é o tema da próxima aula.',
    selfCheck: [
      {
        question: 'Quantas vezes o bloco de `do { ... } while (false);` executa?',
        answer: 'Uma vez.',
      },
      {
        question: 'Qual valor `x` tem ao final de `let x = 0; while (x < 7) { x = x + 3; }`?',
        answer: '9 (0 → 3 → 6 → 9).',
      },
      {
        question: 'Como sortear um número inteiro de 1 a 10?',
        answer: '`Math.floor(Math.random() * 10) + 1`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Looping code',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Loops`,
      },
      {
        title: 'Loops: while and for',
        source: 'javascript.info',
        url: 'https://javascript.info/while-for',
      },
      {
        title: 'Math.random()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Math/random`,
      },
    ],
  },

  'laco-for-e-contadores': {
    introduction: [
      'Exibir a tabuada de 1 a 10, somar os números de um intervalo, repetir uma tarefa um número conhecido de vezes: nesses casos, o laço é controlado por um **contador** que começa em um valor, muda a cada volta e para em um limite. O laço `for` reúne essas três partes em uma única linha.',
      'Nesta aula você vai escrever laços `for`, usar acumuladores e contadores, combinar laços com condicionais e controlar a repetição com `break` e `continue`.',
    ],
    objectives: [
      'Escrever laços `for` com inicialização, condição e atualização',
      'Acumular resultados (somas, contagens) em variáveis declaradas antes do laço',
      'Combinar laços e condicionais para filtrar valores',
      'Usar `break` e `continue` para interromper o laço ou pular uma volta',
      'Escolher entre `for` e `while` conforme o problema',
    ],
    priorKnowledge: [
      'Escrever laços `while` e fazer teste de mesa (aula 3.4).',
      'Usar o operador de resto `%` (aula 2.2).',
    ],
    body: [
      { type: 'heading', text: 'As três partes do `for`' },
      {
        type: 'code',
        sample: js(`
          for (let i = 1; i <= 5; i++) {
            console.log(i);
          }
          // 1, 2, 3, 4, 5
        `),
        explanation: [
          '**Inicialização** (`let i = 1`): executada uma única vez, antes de tudo.',
          '**Condição** (`i <= 5`): testada antes de cada volta, como no `while`.',
          '**Atualização** (`i++`): executada no fim de cada volta. `i++` é a forma curta de `i = i + 1`.',
          'O mesmo laço em `while` exigiria três linhas separadas; no `for`, tudo que controla a repetição fica visível no cabeçalho.',
          '`i` existe só dentro do laço, por ter sido declarado com `let` no cabeçalho.',
        ],
      },
      { type: 'heading', text: 'Acumuladores e contadores' },
      {
        type: 'code',
        sample: js(`
          let soma = 0;
          let quantidadeDeMultiplos = 0;

          for (let n = 1; n <= 20; n++) {
            soma += n;
            if (n % 3 === 0) {
              quantidadeDeMultiplos++;
            }
          }

          console.log(soma);                  // 210
          console.log(quantidadeDeMultiplos); // 6 (3, 6, 9, 12, 15, 18)
        `),
        explanation: [
          'Um **acumulador** (`soma`) guarda um resultado que cresce a cada volta. Ele é declarado **antes** do laço, com valor inicial neutro (0 para somas, 1 para produtos).',
          'Um **contador** (`quantidadeDeMultiplos`) registra quantas vezes algo aconteceu.',
          '`soma += n` é a forma curta de `soma = soma + n`.',
          'Combinando o laço com `if`, apenas os valores que atendem à condição são contados.',
        ],
      },
      { type: 'heading', text: 'Outros passos e sentidos' },
      {
        type: 'code',
        sample: js(`
          for (let i = 0; i <= 100; i += 10) { /* 0, 10, 20, ..., 100 */ }
          for (let i = 10; i >= 1; i--) { /* 10, 9, ..., 1: contagem regressiva */ }
        `),
        explanation: [
          'A atualização pode somar qualquer valor, ou subtrair. Confira se ela leva a condição a ficar falsa: `for (let i = 10; i >= 1; i++)` nunca termina.',
        ],
      },
      { type: 'heading', text: '`break` e `continue`' },
      {
        type: 'code',
        sample: js(`
          for (let n = 1; n <= 100; n++) {
            if (n % 7 === 0 && n % 5 === 0) {
              console.log(\`Primeiro múltiplo de 5 e 7: \${n}\`);
              break; // encerra o laço
            }
          }

          for (let n = 1; n <= 10; n++) {
            if (n % 2 !== 0) {
              continue; // pula para a próxima volta
            }
            console.log(n); // só os pares
          }
        `),
        explanation: [
          '`break` encerra o laço imediatamente, quando a resposta já foi encontrada.',
          '`continue` interrompe a volta atual e passa para a próxima (a atualização ainda é executada).',
          'Use-os com moderação: muitos `break` e `continue` espalhados tornam o fluxo difícil de acompanhar.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: '`for` ou `while`?',
        text: 'Se você sabe **quantas vezes** repetir ou percorre um intervalo conhecido, use `for`. Se a repetição depende de algo que **só se descobre durante a execução** (a resposta da pessoa, um sorteio), use `while`. No módulo 5, você verá o `for...of`, que percorre listas sem contador.',
      },
      {
        type: 'comparison',
        title: 'Somando os pares de 1 a um limite',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              for (let i = 1; i <= limite; i++) {
                let soma = 0;
                if (i % 2 === 0) {
                  soma += i;
                }
              }
              console.log(soma);
            `),
            comment:
              'O acumulador é declarado dentro do laço: ele volta a 0 a cada volta e não existe fora do bloco, então `console.log(soma)` gera um `ReferenceError`.',
          },
          {
            verdict: 'correta',
            sample: js(`
              let soma = 0;
              for (let i = 1; i <= limite; i++) {
                if (i % 2 === 0) {
                  soma += i;
                }
              }
              console.log(soma);
            `),
            comment:
              'Acumulador fora do laço, condição de paridade correta: o resultado está certo. O laço, porém, passa por todos os números, inclusive os ímpares que serão descartados.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              let soma = 0;
              for (let par = 2; par <= limite; par += 2) {
                soma += par;
              }
              console.log(soma);
            `),
            comment:
              'O laço já percorre apenas os pares, começando em 2 e avançando de 2 em 2: a metade das voltas e nenhuma condição dentro do laço. O nome `par` explica o que a variável representa.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Tabuada e estatísticas',
        steps: [
          'Exiba no console a tabuada de um número `n`, de 1 a 10, no formato `7 x 3 = 21`.',
          'Em outro laço, de 1 a 50, conte quantos números são divisíveis por 3 e some os que são divisíveis por 5.',
          'Escreva uma contagem regressiva de 10 a 1 e, ao final, exiba "Fim!".',
          'Encontre, com `break`, o primeiro número acima de 100 que seja divisível por 13.',
        ],
        expected:
          'A tabuada mostra dez linhas. De 1 a 50, há 16 múltiplos de 3, e a soma dos múltiplos de 5 é 275. A contagem regressiva exibe 10 a 1 e "Fim!". O primeiro múltiplo de 13 acima de 100 é 104.',
        hint: 'Para a tabuada, use uma template string: `${n} x ${i} = ${n * i}`.',
      },
    ],
    mistakes: [
      {
        title: 'Acumulador declarado dentro do laço',
        description: 'Ele é recriado a cada volta e perde o valor. Declare-o antes do laço.',
      },
      {
        title: 'Errar o limite por um',
        description:
          '`i < 10` vai até 9; `i <= 10` vai até 10. Confira a primeira e a última volta.',
      },
      {
        title: 'Atualização no sentido errado',
        description:
          'Contar para baixo com `i++` cria um laço infinito. Atualização e condição precisam combinar.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o `for` torna mais difícil esquecer a atualização do contador do que o `while`?',
        answer:
          'Porque a atualização faz parte da sintaxe do `for`, no cabeçalho, ao lado da condição. No `while`, ela é uma linha qualquer dentro do bloco e pode ser esquecida.',
      },
      {
        question: 'Por que o valor inicial de um acumulador de produto é 1, e não 0?',
        answer:
          'Porque 1 é o elemento neutro da multiplicação: multiplicar por 1 não altera o resultado. Começando em 0, o produto seria sempre 0.',
      },
    ],
    summary: [
      '`for (inicialização; condição; atualização)` reúne o controle do laço em uma linha.',
      'Acumuladores e contadores são declarados antes do laço.',
      'Laços combinados com `if` filtram valores.',
      '`break` encerra o laço; `continue` pula para a próxima volta.',
      '`for` para repetições conhecidas; `while` quando o fim depende da execução.',
    ],
    glossary: [
      { term: 'Contador', definition: 'Variável que registra quantas vezes algo ocorreu.' },
      {
        term: 'Acumulador',
        definition: 'Variável que guarda um resultado construído ao longo das voltas.',
      },
      { term: '`break`', definition: 'Instrução que encerra o laço imediatamente.' },
      { term: '`continue`', definition: 'Instrução que pula para a próxima volta do laço.' },
    ],
    nextStep:
      'Seus programas já decidem e repetem, mas o código começa a se repetir: a mesma conta aparece em vários lugares. O módulo 4 apresenta as funções, que dão nome a um trecho de código e permitem reutilizá-lo.',
    selfCheck: [
      {
        question: 'Quantas vezes `for (let i = 0; i < 5; i++)` executa o bloco?',
        answer: '5 vezes (i de 0 a 4).',
      },
      {
        question: 'Qual a soma produzida por um laço que acumula `i` de 1 a 4?',
        answer: '10.',
      },
      {
        question: 'Em um laço de 1 a 10 com `if (i === 3) continue;`, o número 3 é exibido?',
        answer: 'Não; a volta do 3 é pulada, e o laço continua no 4.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'for',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Statements/for`,
      },
      {
        title: 'Looping code',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Loops`,
      },
      {
        title: 'Loops: while and for',
        source: 'javascript.info',
        url: 'https://javascript.info/while-for',
      },
    ],
  },
};
