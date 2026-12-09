import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN } from './helpers';
import { MODULE_2 } from './javascript-intermediario.m2.lessons';
import { MODULE_3 } from './javascript-intermediario.m3.lessons';
import { MODULE_4 } from './javascript-intermediario.m4.lessons';
import { MODULE_5 } from './javascript-intermediario.m5.lessons';

// JavaScript Intermediário — Módulo 1: Arrays e objetos

const REF = `${MDN}/Web/JavaScript/Reference`;
const ARRAY = `${REF}/Global_Objects/Array`;

const MODULE_1: CourseLessonContent = {
  'arrays-criacao-acesso-e-modificacao': {
    introduction: [
      'No JavaScript Básico (aula 5.1) você criou seus primeiros **arrays**, listas ordenadas de valores, e os percorreu com um laço. Aqui o objetivo é ir além: os dados reais de uma aplicação (os cursos de um catálogo, os itens de um carrinho, as mensagens de uma conversa) são lidos e alterados por várias partes do código ao mesmo tempo, e saber exatamente quem altera a lista passa a ser essencial.',
      'Nesta aula você vai criar arrays, acessar e alterar seus elementos e conhecer os métodos que adicionam e removem itens, prestando atenção especial à diferença entre métodos que **modificam** o array original e métodos que **criam** um novo.',
    ],
    objectives: [
      'Criar arrays e acessar elementos pelo índice',
      'Usar `length` e o método `at()`',
      'Adicionar e remover itens com `push`, `pop`, `unshift`, `shift` e `splice`',
      'Diferenciar métodos que modificam o array de métodos que retornam um novo',
    ],
    priorKnowledge: [
      'Arrays: criação, índice e `length` (JavaScript Básico, aula 5.1).',
      'Variáveis com `let` e `const`, laços de repetição e funções (JavaScript Básico, módulos 2 a 4).',
    ],
    body: [
      { type: 'heading', text: 'Criando e acessando' },
      {
        type: 'code',
        sample: js(
          `
          const cursos = ['HTML', 'CSS', 'JavaScript'];

          console.log(cursos[0]);      // 'HTML'
          console.log(cursos[2]);      // 'JavaScript'
          console.log(cursos[5]);      // undefined
          console.log(cursos.length);  // 3
          console.log(cursos.at(-1));  // 'JavaScript' (último)
          `,
        ),
        explanation: [
          'Arrays são escritos entre colchetes, com os valores separados por vírgula.',
          'Cada posição tem um **índice**, que começa em `0`. O último índice é sempre `length - 1`.',
          'Acessar um índice inexistente não gera erro: devolve `undefined`.',
          '`at()` aceita índices negativos, contados a partir do fim: `at(-1)` é o último elemento.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Um array pode guardar valores de qualquer tipo, inclusive misturados, mas na prática cada array costuma guardar itens do mesmo tipo: uma lista de nomes, uma lista de preços, uma lista de objetos de produto.',
      },
      { type: 'heading', text: 'Alterando elementos' },
      {
        type: 'code',
        sample: js(
          `
          const notas = [7, 8.5, 6];
          notas[2] = 9;

          console.log(notas); // [7, 8.5, 9]
          `,
        ),
        explanation: [
          'Atribuir a um índice substitui o valor naquela posição.',
          '`notas` foi declarado com `const`, e ainda assim seu conteúdo mudou. `const` impede **reatribuir a variável** (`notas = [...]`), não alterar o array para o qual ela aponta.',
        ],
      },
      { type: 'heading', text: 'Adicionando e removendo' },
      {
        type: 'code',
        sample: js(
          `
          const fila = ['Ana', 'Bruno'];

          fila.push('Carla');      // adiciona no fim     → ['Ana', 'Bruno', 'Carla']
          fila.unshift('Diego');   // adiciona no início  → ['Diego', 'Ana', 'Bruno', 'Carla']

          const ultimo = fila.pop();     // remove do fim     → 'Carla'
          const primeiro = fila.shift(); // remove do início  → 'Diego'

          console.log(fila); // ['Ana', 'Bruno']
          `,
        ),
        explanation: [
          '`push` e `unshift` devolvem o novo tamanho do array.',
          '`pop` e `shift` devolvem o elemento removido, o que permite usá-lo em seguida.',
          'Em arrays muito grandes, `unshift` e `shift` são mais lentos, porque todos os elementos mudam de índice.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          const modulos = ['Arrays', 'DOM', 'Eventos', 'Fetch'];

          // splice(início, quantidade a remover, ...itens a inserir)
          modulos.splice(1, 1);                // remove 'DOM'
          modulos.splice(1, 0, 'Objetos');     // insere na posição 1

          console.log(modulos); // ['Arrays', 'Objetos', 'Eventos', 'Fetch']
          `,
        ),
        explanation: [
          '`splice` remove e/ou insere elementos em qualquer posição.',
          'Ele devolve um array com os elementos removidos.',
        ],
      },
      { type: 'heading', text: 'Modificar ou criar um novo?' },
      {
        type: 'paragraph',
        text: '`push`, `pop`, `shift`, `unshift`, `splice`, `sort` e `reverse` **modificam** o array original. Outros métodos deixam o original intacto e devolvem um novo array. Essa diferença importa quando o mesmo array é usado em vários lugares do programa: alterá-lo em um ponto afeta todos os outros.',
      },
      {
        type: 'code',
        sample: js(
          `
          const precos = [30, 10, 20];

          const fatia = precos.slice(0, 2);     // [30, 10], original intacto
          const juntos = precos.concat([40]);   // [30, 10, 20, 40]
          const ordenados = precos.toSorted((a, b) => a - b); // [10, 20, 30]

          console.log(precos); // [30, 10, 20], não mudou
          `,
        ),
        explanation: [
          '`slice(início, fim)` copia um trecho; o índice `fim` não é incluído.',
          '`toSorted`, `toReversed` e `toSpliced` são versões que não modificam o original de `sort`, `reverse` e `splice`, disponíveis nos navegadores atuais.',
          'A função `(a, b) => a - b` define a ordem numérica crescente. Sem ela, o JavaScript ordena como texto, e `[10, 9, 100]` viraria `[10, 100, 9]`.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: '`includes(valor)` verifica se um valor está no array e `indexOf(valor)` devolve sua posição (ou `-1`). São os métodos mais simples de busca. Para buscar por uma condição, como "o primeiro produto com preço acima de 50", você vai usar `find`, na aula 1.3.',
      },
      {
        type: 'example',
        title: 'Lista de compras',
        text: 'Uma lista que recebe itens, remove o primeiro item comprado e informa quantos restam:',
        sample: js(
          `
          const lista = [];

          lista.push('Arroz', 'Feijão', 'Café');
          console.log('Itens na lista:', lista.length); // 3

          const comprado = lista.shift();
          console.log('Comprado:', comprado);           // 'Arroz'
          console.log('Falta comprar:', lista);         // ['Feijão', 'Café']
          console.log('Tem café?', lista.includes('Café')); // true
          `,
        ),
        explanation: [
          '`push` aceita vários itens de uma vez.',
          '`includes` diferencia maiúsculas e minúsculas: `includes("café")` devolveria `false`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Ordenando sem estragar a lista original',
        text: 'Uma lista de preços precisa ser exibida em ordem crescente, mas a ordem original também é usada em outra parte da página.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            const precos = [100, 25, 9, 40];
            const ordenados = precos.sort();

            console.log(ordenados); // [100, 25, 40, 9]
            console.log(precos);    // [100, 25, 40, 9]
          `,
            ),
            comment:
              'Dois problemas: sem função de comparação, `sort` compara os valores como texto ("100" vem antes de "25"); e `sort` modifica o array original, então `precos` também foi alterado.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            const precos = [100, 25, 9, 40];
            const ordenados = [...precos].sort((a, b) => a - b);

            console.log(ordenados); // [9, 25, 40, 100]
            console.log(precos);    // [100, 25, 9, 40]
          `,
            ),
            comment:
              'A função `(a, b) => a - b` ordena numericamente, e a cópia com spread protege o original. Funciona, mas a intenção "ordenar sem modificar" fica implícita na cópia.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            const precos = [100, 25, 9, 40];
            const ordenados = precos.toSorted((a, b) => a - b);

            console.log(ordenados); // [9, 25, 40, 100]
            console.log(precos);    // [100, 25, 9, 40]
          `,
            ),
            comment:
              '`toSorted` devolve um novo array ordenado e deixa o original intacto, deixando a intenção explícita no nome do método. É suportado pelos navegadores atuais; em ambientes antigos, a versão com cópia continua válida.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Gerenciando uma fila de atendimento',
        steps: [
          'Crie um array `fila` com três nomes.',
          'Adicione uma pessoa ao fim da fila e outra, com prioridade, ao início.',
          'Atenda (remova) a primeira pessoa e guarde o nome em uma variável.',
          'Remova a pessoa que está na posição 2 com `splice` e exiba a fila e o seu tamanho.',
        ],
        expected:
          'Usa `push` para o fim, `unshift` para o início, `shift` para atender (devolvendo o nome removido) e `splice(2, 1)` para remover a terceira posição. Ao final, `fila.length` reflete as operações e `console.log(fila)` mostra a ordem resultante.',
        hint: '`splice(inicio, quantidade)` remove `quantidade` elementos a partir de `inicio` e devolve um array com os removidos.',
      },
    ],
    mistakes: [
      {
        title: 'Começar a contar do 1',
        description:
          'O primeiro elemento é `array[0]`, e `array[array.length]` é sempre `undefined`. Esse "erro de um" (off-by-one) é um dos mais comuns em programação.',
      },
      {
        title: 'Esperar um novo array de `sort`',
        description:
          '`const ordenado = lista.sort()` ordena **a própria** `lista` e devolve a mesma referência. Use `toSorted()` ou copie antes, com `[...lista].sort()`.',
      },
      {
        title: 'Ordenar números sem função de comparação',
        description: 'Sem a função, os números são comparados como texto.',
        sample: js(
          `[10, 9, 100].sort();               // [10, 100, 9]\n[10, 9, 100].sort((a, b) => a - b); // [9, 10, 100]`,
        ),
      },
    ],
    summary: [
      'Arrays guardam listas ordenadas; os índices começam em `0`.',
      '`length` informa o tamanho e `at(-1)` acessa o último elemento.',
      '`push`/`pop` atuam no fim, `unshift`/`shift` no início e `splice` em qualquer posição.',
      'Métodos como `sort` e `splice` modificam o original; `slice`, `concat` e `toSorted` criam um novo array.',
    ],
    reflection: [
      {
        question: 'Por que é importante saber se um método modifica o array ou devolve um novo?',
        answer:
          'Porque arrays são compartilhados por referência: se uma função modifica um array recebido, todas as partes do programa que usam aquele array veem a mudança. Saber qual método altera o original evita efeitos colaterais difíceis de rastrear.',
      },
      {
        question:
          'Por que `const lista = []` permite `lista.push(1)`, se `const` não permite reatribuição?',
        answer:
          'Porque `const` impede apenas que a variável passe a apontar para outro valor. O array em si continua mutável: adicionar ou remover elementos altera o conteúdo, não a referência guardada na variável.',
      },
    ],
    glossary: [
      {
        term: 'Array',
        definition: 'Lista ordenada de valores, acessados por índice.',
      },
      {
        term: 'Índice',
        definition: 'Posição de um elemento no array, começando em `0`.',
      },
      {
        term: '`length`',
        definition: 'Propriedade com a quantidade de elementos do array.',
      },
      {
        term: 'Método mutável',
        definition: 'Método que altera o próprio array, como `push`, `splice` e `sort`.',
      },
      {
        term: 'Método não mutável',
        definition:
          'Método que devolve um novo array sem alterar o original, como `slice` e `toSorted`.',
      },
    ],
    nextStep:
      'Com arrays criados e modificados, a próxima aula mostra como percorrê-los para processar cada elemento.',
    selfCheck: [
      {
        question: 'Qual é o índice do último elemento de um array com 5 elementos?',
        answer: '`4` (ou acesse com `at(-1)`).',
      },
      {
        question: 'Qual método remove o primeiro elemento?',
        answer: '`shift`.',
      },
      {
        question: '`slice` modifica o array original?',
        answer: 'Não. Ele devolve uma cópia da parte selecionada.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Array',
        source: 'MDN Web Docs (em inglês)',
        url: ARRAY,
      },
      {
        title: 'Arrays',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/array',
      },
    ],
  },

  'percorrendo-arrays-com-for-of-e-foreach': {
    introduction: [
      'Guardar dados em arrays só é útil se você puder processá-los: somar todos os preços, exibir todos os cursos, verificar cada resposta de um formulário. Para isso, é preciso **percorrer** o array, executando o mesmo código para cada elemento.',
      'Nesta aula você vai comparar três formas de percorrer arrays, o `for` clássico, o `for...of` e o método `forEach`, e aprender a escolher a mais adequada para cada situação.',
    ],
    objectives: [
      'Percorrer arrays com `for`, `for...of` e `forEach`',
      'Obter o índice durante a iteração quando ele for necessário',
      'Interromper uma iteração com `break` e saber por que `forEach` não permite isso',
      'Acumular resultados ao percorrer um array',
    ],
    priorKnowledge: [
      'Criação e acesso a arrays (aula 1.1).',
      'Laço `for` e funções (JavaScript Básico, módulos 3 e 4).',
    ],
    body: [
      { type: 'heading', text: 'O `for` clássico' },
      {
        type: 'code',
        sample: js(
          `
          const cursos = ['HTML', 'CSS', 'JavaScript'];

          for (let i = 0; i < cursos.length; i++) {
            console.log(i + 1, cursos[i]);
          }
          `,
        ),
        explanation: [
          'O contador `i` começa em `0`, a repetição continua enquanto `i < length` e `i++` avança uma posição a cada volta.',
          'Ele dá controle total (é possível pular de dois em dois ou percorrer de trás para frente), mas tem mais detalhes em que errar.',
        ],
      },
      { type: 'heading', text: '`for...of`: direto aos valores' },
      {
        type: 'code',
        sample: js(
          `
          const precos = [49.9, 120, 15.5];
          let total = 0;

          for (const preco of precos) {
            total += preco;
          }

          console.log(total.toFixed(2)); // '185.40'
          `,
        ),
        explanation: [
          'A cada volta, `preco` recebe o próximo elemento. Não há índice para controlar.',
          '`const` funciona aqui porque cada volta cria uma variável nova.',
          '`total += preco` é o atalho de `total = total + preco`: o padrão de **acumulador**.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Quando o índice também for necessário, use `entries()` com desestruturação, um recurso que você vai estudar na aula 1.5:',
      },
      {
        type: 'code',
        sample: js(
          `
          for (const [indice, curso] of cursos.entries()) {
            console.log(\`\${indice + 1}. \${curso}\`);
          }
          `,
        ),
        explanation: [
          'A string entre crases é um **template literal**: `${...}` insere o valor de uma expressão dentro do texto, sem precisar de concatenação com `+`.',
        ],
      },
      { type: 'heading', text: '`forEach`: uma função para cada elemento' },
      {
        type: 'code',
        sample: js(
          `
          const alunos = ['Ana', 'Bruno', 'Carla'];

          alunos.forEach((aluno, indice) => {
            console.log(\`Aluno \${indice + 1}: \${aluno}\`);
          });
          `,
        ),
        explanation: [
          '`forEach` recebe uma função (aqui, uma arrow function) e a chama uma vez para cada elemento.',
          'A função recebe o elemento, o índice e o próprio array, nessa ordem. Você pode usar só os parâmetros de que precisa.',
          '`forEach` sempre devolve `undefined`: ele serve para **executar ações**, não para produzir um resultado.',
        ],
      },
      { type: 'heading', text: 'Interrompendo a iteração' },
      {
        type: 'code',
        sample: js(
          `
          const estoques = [12, 5, 0, 8];

          for (const estoque of estoques) {
            if (estoque === 0) {
              console.log('Produto esgotado encontrado!');
              break; // encerra o laço
            }
            console.log('Em estoque:', estoque);
          }
          `,
        ),
        explanation: [
          '`break` encerra o laço imediatamente; o `8` nunca é visitado.',
          '`continue` pula para a próxima volta sem encerrar o laço.',
          'Dentro de `forEach`, `break` e `continue` não funcionam, porque o código está dentro de uma função. Um `return` encerra só aquela chamada, e a iteração continua com o próximo elemento.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Qual usar?',
        text: 'Prefira `for...of` como padrão: é legível e permite `break`. Use `forEach` quando quiser apenas executar uma ação para cada item, especialmente encadeado a outros métodos. Reserve o `for` clássico para quando precisar controlar o passo ou a direção.',
      },
      {
        type: 'example',
        title: 'Relatório de notas',
        text: 'Percorra as notas de uma turma para calcular a média e contar quantos alunos foram aprovados:',
        sample: js(
          `
          const notas = [8, 5.5, 9, 6, 7.5];
          let soma = 0;
          let aprovados = 0;

          for (const nota of notas) {
            soma += nota;
            if (nota >= 7) aprovados++;
          }

          const media = soma / notas.length;
          console.log(\`Média da turma: \${media.toFixed(1)}\`); // 7.2
          console.log(\`Aprovados: \${aprovados} de \${notas.length}\`); // 3 de 5
          `,
        ),
        explanation: [
          'Um único percurso alimenta dois acumuladores: a soma e o contador.',
          'Na aula 1.3 você vai ver como `filter` e `reduce` expressam esses cálculos de forma mais declarativa.',
        ],
      },
      {
        type: 'comparison',
        title: 'Procurando o primeiro aluno reprovado',
        text: 'Uma lista de notas precisa ser percorrida até encontrar a primeira nota abaixo de 6. Depois disso, não há motivo para continuar.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            const notas = [8, 7, 4, 9, 5];
            let primeira;
            notas.forEach((nota) => {
              if (nota < 6) {
                primeira = nota;
                return; // não interrompe o forEach
              }
            });
            console.log(primeira); // 5
          `,
            ),
            comment:
              'O `return` encerra apenas a chamada atual da função; o `forEach` continua até o fim. Resultado: a variável é sobrescrita e guarda a última nota baixa (5), não a primeira (4).',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            const notas = [8, 7, 4, 9, 5];
            let primeira;
            for (const nota of notas) {
              if (nota < 6) {
                primeira = nota;
                break;
              }
            }
            console.log(primeira); // 4
          `,
            ),
            comment:
              'Com `for...of` o `break` interrompe o laço de verdade: o resultado é 4 e os elementos restantes não são visitados.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            const notas = [8, 7, 4, 9, 5];
            const primeira = notas.find((nota) => nota < 6);
            console.log(primeira); // 4
          `,
            ),
            comment:
              'Quando a intenção é "encontrar o primeiro que atende a uma condição", `find` diz isso no próprio nome, para no primeiro resultado e dispensa a variável mutável. Você vai estudá-lo na próxima aula.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Analisando as notas de uma turma',
        steps: [
          'Crie um array `notas` com oito valores entre 0 e 10.',
          'Com `for...of`, calcule a soma e a média das notas.',
          'Com `forEach`, exiba cada nota com sua posição, no formato `Aluno 1: 7.5`.',
          'Com `for...of` e `break`, encontre a primeira nota abaixo de 5 e pare a busca.',
        ],
        expected:
          'A soma usa um acumulador iniciado em `0` (`soma += nota`), e a média é `soma / notas.length`. O `forEach` recebe `(nota, indice)` e exibe `indice + 1`. A busca com `for...of` interrompe o laço com `break` assim que encontra a nota, o que o `forEach` não permite.',
        hint: 'Declare o acumulador **antes** do laço; se ele for declarado dentro, volta a zero a cada repetição.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `<=` no `for` clássico',
        description:
          '`i <= array.length` executa uma volta a mais, acessando um índice que não existe (`undefined`). A condição correta é `i < array.length`.',
      },
      {
        title: 'Usar `for...in` em arrays',
        description:
          '`for...in` percorre os **nomes das propriedades** (os índices, como texto), e não os valores. Ele foi feito para objetos. Em arrays, use `for...of`.',
        sample: js(
          `for (const x in ['a', 'b']) console.log(x); // '0', '1'\nfor (const x of ['a', 'b']) console.log(x); // 'a', 'b'`,
        ),
      },
      {
        title: 'Esperar um resultado de `forEach`',
        description:
          '`const dobrados = numeros.forEach(n => n * 2)` resulta em `undefined`. Para criar um novo array a partir de outro, use `map`, tema da próxima aula.',
      },
    ],
    summary: [
      '`for...of` percorre os valores de forma direta e permite `break` e `continue`.',
      '`forEach` executa uma função para cada elemento, recebe o índice e não pode ser interrompido.',
      'O `for` clássico oferece controle total de passo e direção.',
      'Acumuladores (`soma += valor`) e contadores combinam dados durante a iteração.',
    ],
    reflection: [
      {
        question:
          'Se `forEach` é mais curto, por que ainda escolher `for...of` em algumas situações?',
        answer:
          'Porque `for...of` permite interromper a iteração com `break`, pular elementos com `continue` e usar `await` dentro do laço de forma sequencial. O `forEach` sempre percorre todos os elementos e ignora o valor devolvido pela função.',
      },
      {
        question: 'Por que `for...in` não é recomendado para percorrer arrays?',
        answer:
          'Porque `for...in` percorre os nomes das propriedades enumeráveis, que chegam como textos ("0", "1"...), e pode incluir propriedades herdadas ou acrescentadas ao array. Para os valores, `for...of` é o laço adequado.',
      },
    ],
    glossary: [
      {
        term: 'Iteração',
        definition: 'Cada passagem de um laço; também o ato de percorrer uma coleção.',
      },
      {
        term: '`for...of`',
        definition: 'Laço que percorre os valores de um iterável, como um array.',
      },
      {
        term: '`forEach`',
        definition: 'Método que executa uma função para cada elemento do array.',
      },
      {
        term: 'Acumulador',
        definition: 'Variável que reúne um resultado ao longo da iteração, como uma soma.',
      },
      {
        term: 'Callback',
        definition: 'Função passada como argumento para ser chamada por outra função.',
      },
    ],
    nextStep:
      'Percorrer o array e acumular resultados manualmente é a base dos métodos da próxima aula: `map`, `filter`, `find` e `reduce`.',
    selfCheck: [
      {
        question: 'É possível usar `break` dentro de um `forEach`?',
        answer: 'Não. Para interromper, use `for...of` ou um `for` clássico.',
      },
      {
        question: 'O que `forEach` devolve?',
        answer: '`undefined`.',
      },
      {
        question: 'Qual condição evita acessar um índice inexistente no `for` clássico?',
        answer: '`i < array.length` (e não `<=`).',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'for...of',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Statements/for...of`,
      },
      {
        title: 'Array.prototype.forEach()',
        source: 'MDN Web Docs (em inglês)',
        url: `${ARRAY}/forEach`,
      },
      {
        title: 'Template literals',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Template_literals`,
      },
    ],
  },

  'metodos-map-filter-find-e-reduce': {
    introduction: [
      'Muitas tarefas com arrays seguem padrões que se repetem: transformar cada item, ficar só com alguns itens, encontrar um item específico ou combinar todos em um único valor. Em vez de escrever um laço para cada caso, o JavaScript oferece métodos que expressam exatamente essas intenções: `map`, `filter`, `find` e `reduce`.',
      'Esses métodos não modificam o array original e podem ser encadeados, o que permite escrever transformações de dados claras e previsíveis. Eles estão entre as ferramentas mais usadas no desenvolvimento front-end moderno.',
    ],
    objectives: [
      'Transformar arrays com `map`',
      'Selecionar elementos com `filter` e encontrar um elemento com `find`',
      'Combinar elementos em um único valor com `reduce`',
      'Encadear métodos para resolver problemas reais',
    ],
    priorKnowledge: [
      'Percorrer arrays com `for...of` e `forEach`, acumuladores e callbacks (aula 1.2).',
      'Arrow functions (JavaScript Básico, módulo 4).',
    ],
    body: [
      {
        type: 'paragraph',
        text: 'Nos exemplos desta aula, vamos usar este array de cursos. Cada curso é um **objeto**, estrutura que você vai estudar a fundo na próxima aula. Por enquanto, basta saber que `curso.titulo` acessa o título do curso.',
      },
      {
        type: 'code',
        sample: js(
          `
          const cursos = [
            { titulo: 'HTML Básico', nivel: 'basico', aulas: 19 },
            { titulo: 'CSS Intermediário', nivel: 'intermediario', aulas: 19 },
            { titulo: 'JavaScript Básico', nivel: 'basico', aulas: 20 },
            { titulo: 'JavaScript Avançado', nivel: 'avancado', aulas: 20 },
          ];
          `,
          'dados.js',
        ),
      },
      { type: 'heading', text: '`map`: transformar cada item' },
      {
        type: 'code',
        sample: js(
          `
          const titulos = cursos.map((curso) => curso.titulo);
          // ['HTML Básico', 'CSS Intermediário', 'JavaScript Básico', 'JavaScript Avançado']

          const comDuracao = cursos.map((curso) => \`\${curso.titulo} (\${curso.aulas} aulas)\`);
          `,
        ),
        explanation: [
          '`map` chama a função para cada elemento e monta um **novo array** com os valores retornados.',
          'O novo array sempre tem o mesmo tamanho do original.',
          'Em arrow functions de uma linha sem chaves, o valor é retornado automaticamente.',
        ],
      },
      { type: 'heading', text: '`filter`: ficar com alguns itens' },
      {
        type: 'code',
        sample: js(
          `
          const basicos = cursos.filter((curso) => curso.nivel === 'basico');
          // [{ titulo: 'HTML Básico', ... }, { titulo: 'JavaScript Básico', ... }]

          const longos = cursos.filter((curso) => curso.aulas >= 20);
          `,
        ),
        explanation: [
          'A função deve retornar `true` (manter o item) ou `false` (descartar).',
          'O resultado é um novo array, possivelmente vazio, com os itens aprovados na condição.',
          'O filtro por nível do catálogo do DevMaster funciona com essa mesma ideia.',
        ],
      },
      { type: 'heading', text: '`find`: encontrar um item' },
      {
        type: 'code',
        sample: js(
          `
          const curso = cursos.find((c) => c.titulo.includes('Avançado'));
          console.log(curso?.aulas); // 20

          const inexistente = cursos.find((c) => c.nivel === 'especialista');
          console.log(inexistente); // undefined
          `,
        ),
        explanation: [
          '`find` devolve o **primeiro** elemento que satisfaz a condição, e não um array.',
          'Se nenhum elemento satisfizer, devolve `undefined`. Por isso o exemplo usa `?.` (encadeamento opcional), que evita erro ao acessar uma propriedade de `undefined`.',
          '`findIndex` funciona igual, mas devolve a posição (ou `-1`). `some` e `every` respondem com `true`/`false` se algum ou todos os elementos atendem à condição.',
        ],
      },
      { type: 'heading', text: '`reduce`: combinar tudo em um valor' },
      {
        type: 'code',
        sample: js(
          `
          const totalDeAulas = cursos.reduce((soma, curso) => soma + curso.aulas, 0);
          // 0 + 19 + 19 + 20 + 20 = 78
          `,
        ),
        explanation: [
          '`reduce` recebe uma função e um **valor inicial** (`0`).',
          'A função recebe o acumulador (`soma`) e o elemento atual, e retorna o novo valor do acumulador.',
          'Na primeira chamada, `soma` vale `0`; o retorno de cada chamada vira o `soma` da seguinte; o último retorno é o resultado.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          // reduce também pode montar objetos: contagem de cursos por nível
          const porNivel = cursos.reduce((contagem, curso) => {
            contagem[curso.nivel] = (contagem[curso.nivel] ?? 0) + 1;
            return contagem;
          }, {});
          // { basico: 2, intermediario: 1, avancado: 1 }
          `,
        ),
        explanation: [
          'Com chaves na arrow function, o `return` passa a ser obrigatório.',
          '`?? 0` usa `0` quando o nível ainda não foi contado (valor `undefined`).',
        ],
      },
      { type: 'heading', text: 'Encadeando métodos' },
      {
        type: 'example',
        title: 'Resumo dos cursos básicos',
        text: 'Como `map` e `filter` devolvem arrays, é possível encadeá-los para descrever uma transformação em etapas legíveis:',
        sample: js(
          `
          const resumo = cursos
            .filter((curso) => curso.nivel === 'basico')
            .map((curso) => curso.titulo.toUpperCase())
            .join(' • ');

          console.log(resumo); // 'HTML BÁSICO • JAVASCRIPT BÁSICO'
          `,
        ),
        explanation: [
          'Leia de cima para baixo: filtra os básicos, transforma cada um no título em maiúsculas e junta tudo em um texto.',
          '`join(separador)` transforma um array em texto.',
          'Colocar cada método em uma linha deixa a sequência de etapas evidente.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Escolha o método pela intenção: transformar (`map`), selecionar (`filter`), encontrar (`find`), combinar (`reduce`) ou apenas executar uma ação (`forEach`). Quem lê o código entende o objetivo só pelo nome do método.',
      },
      {
        type: 'comparison',
        title: 'Somando o preço dos cursos pagos',
        text: 'Um carrinho tem cursos gratuitos e pagos. É preciso exibir o total a pagar.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            const carrinho = [
              { titulo: 'HTML', preco: 0 },
              { titulo: 'CSS', preco: 50 },
              { titulo: 'JS', preco: 80 },
            ];
            const total = carrinho.map((curso) => {
              if (curso.preco > 0) return curso.preco;
            });
            console.log(total); // [undefined, 50, 80]
          `,
            ),
            comment:
              '`map` sempre devolve um array do mesmo tamanho: o item gratuito vira `undefined` e o resultado nem é um número. É o método errado para "ficar com alguns" e para "combinar em um valor".',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            let total = 0;
            for (const curso of carrinho) {
              if (curso.preco > 0) total += curso.preco;
            }
            console.log(total); // 130
          `,
            ),
            comment:
              'O laço com acumulador funciona e é fácil de ler. A desvantagem é misturar filtro e soma no mesmo bloco, e depender de uma variável que muda.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            const total = carrinho
              .filter((curso) => curso.preco > 0)
              .reduce((soma, curso) => soma + curso.preco, 0);
            console.log(total); // 130
          `,
            ),
            comment:
              'Cada método expressa uma etapa: `filter` seleciona, `reduce` combina. O valor inicial `0` garante um número mesmo com o carrinho vazio. (Aqui o filtro é opcional, pois somar 0 não muda o total; ele foi mantido para mostrar o encadeamento.)',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Relatório de vendas com métodos encadeados',
        text: 'Use o array abaixo e resolva cada item com um método de array, sem laços explícitos.',
        steps: [
          'Crie um array só com os nomes dos produtos (`map`).',
          'Crie um array com os produtos que têm estoque menor que 5 (`filter`).',
          'Encontre o produto com o código `"B2"` (`find`).',
          'Calcule o valor total do estoque, somando `preco * estoque` de cada produto (`reduce`).',
          'Encadeie métodos para obter os nomes dos produtos com preço acima de 50.',
        ],
        sample: js(
          `
        const produtos = [
          { codigo: 'A1', nome: 'Caderno', preco: 25, estoque: 10 },
          { codigo: 'B2', nome: 'Mochila', preco: 120, estoque: 3 },
          { codigo: 'C3', nome: 'Caneta', preco: 4, estoque: 50 },
          { codigo: 'D4', nome: 'Estojo', preco: 55, estoque: 2 },
        ];
      `,
        ),
        expected:
          'Nomes: `["Caderno", "Mochila", "Caneta", "Estojo"]`. Estoque baixo: Mochila e Estojo. O `find` devolve o objeto da Mochila. O total é 25×10 + 120×3 + 4×50 + 55×2 = 920, com `reduce((total, p) => total + p.preco * p.estoque, 0)`. O encadeamento `filter((p) => p.preco > 50).map((p) => p.nome)` devolve `["Mochila", "Estojo"]`.',
        hint: 'No `reduce`, o segundo argumento (`0`) é o valor inicial do acumulador; sem ele, o primeiro produto (um objeto) seria usado como valor inicial.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o `return` em funções com chaves',
        description:
          'Com chaves, a arrow function não retorna nada automaticamente, e `map` produz um array de `undefined`.',
        sample: js(
          `// Errado: [undefined, undefined]\n[1, 2].map((n) => { n * 2; });\n\n// Certo: [2, 4]\n[1, 2].map((n) => n * 2);`,
        ),
      },
      {
        title: 'Usar `filter` quando você quer um único item',
        description:
          '`filter` sempre devolve um array. Para obter um único elemento, use `find`, que também para de procurar assim que encontra.',
      },
      {
        title: 'Omitir o valor inicial do `reduce`',
        description:
          'Sem valor inicial, o primeiro elemento vira o acumulador, o que causa resultados errados com objetos e um erro (`TypeError`) quando o array está vazio. Sempre informe o valor inicial.',
      },
    ],
    summary: [
      '`map` transforma cada elemento e devolve um array do mesmo tamanho.',
      '`filter` devolve um novo array com os elementos que satisfazem a condição.',
      '`find` devolve o primeiro elemento encontrado ou `undefined`.',
      '`reduce` combina todos os elementos em um único valor, a partir de um valor inicial.',
      'Os métodos não modificam o original e podem ser encadeados.',
    ],
    reflection: [
      {
        question:
          'Por que preferir `map` e `filter` a laços com `push` para transformar e selecionar dados?',
        answer:
          'Porque eles expressam a intenção no nome do método ("transformar", "filtrar"), devolvem um novo array sem modificar o original e reduzem a chance de erros com índices e acumuladores. O código fica mais curto e mais fácil de ler e de testar.',
      },
      {
        question: 'Quando `find` é mais adequado do que `filter`?',
        answer:
          'Quando se procura um único elemento. `find` para no primeiro que satisfaz a condição e devolve o elemento (ou `undefined`); `filter` percorre tudo e devolve sempre um array, que precisaria ser acessado com `[0]`.',
      },
    ],
    glossary: [
      {
        term: '`map`',
        definition: 'Devolve um novo array com o resultado da função aplicada a cada elemento.',
      },
      {
        term: '`filter`',
        definition:
          'Devolve um novo array com os elementos para os quais a função retorna verdadeiro.',
      },
      {
        term: '`find`',
        definition: 'Devolve o primeiro elemento que satisfaz a condição, ou `undefined`.',
      },
      {
        term: '`reduce`',
        definition: 'Combina os elementos em um único valor, a partir de um valor inicial.',
      },
      {
        term: 'Encadeamento',
        definition: 'Chamada de métodos em sequência, cada um sobre o resultado do anterior.',
      },
    ],
    nextStep:
      'Os exemplos desta aula já usaram arrays de objetos. A próxima aula estuda os objetos em detalhe: propriedades, métodos e referências.',
    selfCheck: [
      {
        question: 'Qual método devolve um array do mesmo tamanho do original?',
        answer: '`map`.',
      },
      {
        question: 'O que `find` devolve quando nenhum elemento satisfaz a condição?',
        answer: '`undefined`.',
      },
      {
        question: 'Por que uma arrow function com chaves precisa de `return`?',
        answer:
          'Porque, com chaves, o corpo é um bloco e não devolve automaticamente o valor da expressão.',
      },
    ],
    estimatedMinutes: 65,
    references: [
      {
        title: 'Array.prototype.map()',
        source: 'MDN Web Docs (em inglês)',
        url: `${ARRAY}/map`,
      },
      {
        title: 'Array.prototype.reduce()',
        source: 'MDN Web Docs (em inglês)',
        url: `${ARRAY}/reduce`,
      },
      {
        title: 'Array methods',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/array-methods',
      },
    ],
  },

  'objetos-propriedades-e-metodos': {
    introduction: [
      'No JavaScript Básico (aula 5.2) você agrupou dados relacionados em **objetos**: um curso com título, nível e número de aulas, cada valor com um nome. Nesta aula o foco é o que acontece quando esses objetos circulam pela aplicação: chaves dinâmicas, métodos e, principalmente, o fato de que duas variáveis podem apontar para o mesmo objeto.',
      'Nesta aula você vai criar objetos, ler e alterar propriedades, percorrer suas chaves, adicionar métodos e entender uma característica fundamental: objetos são passados por **referência**.',
    ],
    objectives: [
      'Criar objetos literais e acessar propriedades com ponto e colchetes',
      'Adicionar, alterar e remover propriedades',
      'Percorrer objetos com `Object.keys`, `Object.values` e `Object.entries`',
      'Criar métodos e entender a cópia por referência',
    ],
    priorKnowledge: [
      'Objetos literais e acesso a propriedades (JavaScript Básico, aula 5.2).',
      'Arrays e métodos de array (aulas 1.1 a 1.3) e funções (JavaScript Básico, módulo 4).',
    ],
    body: [
      { type: 'heading', text: 'Criando e acessando' },
      {
        type: 'code',
        sample: js(
          `
          const curso = {
            titulo: 'CSS Intermediário',
            nivel: 'intermediario',
            aulas: 19,
            publicado: true,
            tags: ['flexbox', 'grid'],
          };

          console.log(curso.titulo);     // 'CSS Intermediário'
          console.log(curso['nivel']);   // 'intermediario'
          console.log(curso.tags[0]);    // 'flexbox'
          console.log(curso.professor);  // undefined
          `,
        ),
        explanation: [
          'Cada entrada é um par **chave: valor**, separado por vírgula. Os valores podem ser de qualquer tipo, inclusive arrays e outros objetos.',
          'A notação de **ponto** é a mais comum. A de **colchetes** aceita qualquer texto como chave, inclusive vindo de uma variável.',
          'Acessar uma propriedade que não existe devolve `undefined`, sem erro.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          const campo = 'aulas';
          console.log(curso[campo]); // 19: o valor da variável é usado como chave
          console.log(curso.campo);  // undefined: procura uma chave chamada "campo"
          `,
        ),
      },
      { type: 'heading', text: 'Alterando a estrutura' },
      {
        type: 'code',
        sample: js(
          `
          curso.aulas = 20;                 // altera
          curso.professor = 'Marina Costa'; // adiciona
          delete curso.publicado;           // remove

          console.log('professor' in curso); // true
          `,
        ),
        explanation: [
          'Atribuir a uma chave existente altera o valor; a uma chave nova, cria a propriedade.',
          'O operador `in` verifica se a chave existe, mesmo que o valor seja `undefined`.',
        ],
      },
      { type: 'heading', text: 'Percorrendo um objeto' },
      {
        type: 'code',
        sample: js(
          `
          const precos = { basico: 0, intermediario: 0, avancado: 0 };

          console.log(Object.keys(precos));   // ['basico', 'intermediario', 'avancado']
          console.log(Object.values(precos)); // [0, 0, 0]

          for (const [chave, valor] of Object.entries(curso)) {
            console.log(\`\${chave}: \${valor}\`);
          }
          `,
        ),
        explanation: [
          'Esses três métodos convertem o objeto em arrays, que podem ser percorridos com tudo o que você já aprendeu.',
          '`Object.entries` devolve pares `[chave, valor]`.',
        ],
      },
      { type: 'heading', text: 'Métodos' },
      {
        type: 'paragraph',
        text: 'Quando uma propriedade guarda uma função, ela é chamada de **método**. Métodos representam ações que fazem sentido para aquele objeto:',
      },
      {
        type: 'code',
        sample: js(
          `
          const carrinho = {
            itens: [],
            adicionar(produto, preco) {
              this.itens.push({ produto, preco });
            },
            total() {
              return this.itens.reduce((soma, item) => soma + item.preco, 0);
            },
          };

          carrinho.adicionar('Caneca', 39.9);
          carrinho.adicionar('Camiseta', 79.9);
          console.log(carrinho.total());          // 119.80000000000001
          console.log(carrinho.total().toFixed(2)); // '119.80'
          `,
        ),
        explanation: [
          '`adicionar(produto, preco) { ... }` é a forma abreviada de declarar um método.',
          'Dentro do método, `this` se refere ao objeto que o chamou (`carrinho`). As regras completas do `this` são tema do curso avançado.',
          '`{ produto, preco }` é a forma abreviada de `{ produto: produto, preco: preco }`, usada quando a chave tem o mesmo nome da variável.',
          'O resultado `119.80000000000001` não é um erro do código: números decimais são guardados em binário e algumas somas geram pequenas imprecisões. Para exibir valores em dinheiro, formate com `toFixed(2)`.',
        ],
      },
      { type: 'heading', text: 'Objetos são referências' },
      {
        type: 'code',
        sample: js(
          `
          const original = { titulo: 'HTML' };
          const copia = original;

          copia.titulo = 'CSS';
          console.log(original.titulo); // 'CSS'

          console.log({ a: 1 } === { a: 1 }); // false
          `,
        ),
        explanation: [
          'A variável não guarda o objeto em si, e sim uma **referência** a ele. `copia = original` copia a referência: as duas variáveis apontam para o mesmo objeto.',
          'Pelo mesmo motivo, dois objetos com o mesmo conteúdo são diferentes para `===`: são duas referências distintas.',
          'Arrays seguem a mesma regra, porque também são objetos. Na próxima aula você vai aprender a criar cópias reais com o operador spread.',
        ],
      },
      {
        type: 'example',
        title: 'Lista de objetos: o formato dos dados reais',
        text: 'APIs costumam devolver arrays de objetos. Combine o que você aprendeu para buscar um aluno e listar quem está com matrícula ativa:',
        sample: js(
          `
          const alunos = [
            { id: 1, nome: 'Ana', ativo: true },
            { id: 2, nome: 'Bruno', ativo: false },
            { id: 3, nome: 'Carla', ativo: true },
          ];

          const aluno = alunos.find((a) => a.id === 2);
          console.log(aluno.nome); // 'Bruno'

          const ativos = alunos.filter((a) => a.ativo).map((a) => a.nome);
          console.log(ativos); // ['Ana', 'Carla']
          `,
        ),
      },
      {
        type: 'comparison',
        title: 'Criando uma versão editada de um curso',
        text: 'Um formulário de edição precisa de uma cópia do curso para alterar o título sem afetar o curso exibido no catálogo até que o usuário salve.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            const curso = { titulo: 'HTML', aulas: 12 };
            const rascunho = curso;
            rascunho.titulo = 'HTML Essencial';

            console.log(curso.titulo); // HTML Essencial
          `,
            ),
            comment:
              '`rascunho` não é uma cópia: as duas variáveis apontam para o mesmo objeto. O catálogo muda antes de o usuário salvar.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            const curso = { titulo: 'HTML', aulas: 12 };
            const rascunho = Object.assign({}, curso);
            rascunho.titulo = 'HTML Essencial';

            console.log(curso.titulo); // HTML
          `,
            ),
            comment:
              '`Object.assign` copia as propriedades para um objeto novo, e o original fica protegido. Funciona, mas a ordem dos argumentos (destino primeiro) costuma confundir.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            const curso = { titulo: 'HTML', aulas: 12 };
            const rascunho = { ...curso, titulo: 'HTML Essencial' };

            console.log(curso.titulo);    // HTML
            console.log(rascunho.titulo); // HTML Essencial
          `,
            ),
            comment:
              'O spread cria o objeto novo e aplica a alteração na mesma expressão, sem modificar nada depois. A sintaxe é detalhada na próxima aula; lembre que ela faz uma cópia rasa.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Modelando um perfil de aluno',
        steps: [
          'Crie um objeto `aluno` com `nome`, `curso` e `notas` (um array).',
          'Adicione a propriedade `matriculado: true` depois da criação e remova o `curso`.',
          'Crie um método `media()` que calcule a média das notas usando `this.notas`.',
          'Percorra o objeto com `Object.entries` e exiba cada par `chave: valor`.',
          'Faça `const copia = aluno;`, altere `copia.nome` e observe `aluno.nome`.',
        ],
        expected:
          'O objeto ganha e perde propriedades com atribuição e `delete`. O método usa `this.notas.reduce(...) / this.notas.length`. `Object.entries` devolve pares `[chave, valor]`. Ao alterar `copia.nome`, `aluno.nome` também muda, porque as duas variáveis apontam para o mesmo objeto.',
        hint: 'Para que `this` funcione no método, declare-o com a sintaxe `media() { ... }`, e não como arrow function.',
      },
    ],
    mistakes: [
      {
        title: 'Usar ponto com uma chave guardada em variável',
        description:
          '`objeto.chave` procura literalmente a propriedade "chave". Quando o nome está em uma variável, use colchetes: `objeto[chave]`.',
      },
      {
        title: 'Acessar propriedades de algo que pode não existir',
        description:
          'Se `curso` for `undefined`, `curso.titulo` gera `TypeError`. Quando o objeto pode não existir, como no resultado de um `find`, use `curso?.titulo`.',
      },
      {
        title: 'Achar que atribuir cria uma cópia',
        description:
          'Alterar o "objeto copiado" com `=` altera também o original. Para copiar, use `{ ...objeto }` ou `structuredClone(objeto)`, assuntos da próxima aula.',
      },
    ],
    summary: [
      'Objetos agrupam dados relacionados em pares chave: valor.',
      'Acesse com ponto (`obj.chave`) ou colchetes (`obj[variavel]`).',
      '`Object.keys`, `Object.values` e `Object.entries` transformam objetos em arrays para percorrê-los.',
      'Métodos são funções guardadas em propriedades; `this` aponta para o objeto que os chamou.',
      'Variáveis guardam referências: atribuir não copia o objeto.',
    ],
    reflection: [
      {
        question:
          'Quando é obrigatório usar colchetes em vez do ponto para acessar uma propriedade?',
        answer:
          'Quando o nome da propriedade está em uma variável ou é calculado durante a execução, como em `objeto[campo]`, e quando o nome não é um identificador válido, como `"data-de-nascimento"`. Com ponto, o JavaScript procuraria literalmente uma propriedade chamada `campo`.',
      },
      {
        question:
          'Por que alterar um objeto recebido por uma função pode causar problemas em outras partes do programa?',
        answer:
          'Porque a função recebe uma referência ao mesmo objeto, não uma cópia. Uma alteração feita dentro dela aparece em todos os lugares que usam aquele objeto, o que gera efeitos colaterais inesperados. Criar uma cópia antes de alterar evita isso.',
      },
    ],
    glossary: [
      {
        term: 'Objeto',
        definition: 'Estrutura que agrupa dados relacionados em pares chave: valor.',
      },
      {
        term: 'Propriedade',
        definition: 'Par chave: valor de um objeto.',
      },
      {
        term: 'Método',
        definition: 'Propriedade cujo valor é uma função.',
      },
      {
        term: 'Referência',
        definition:
          'Endereço que uma variável guarda para chegar a um objeto; atribuir copia a referência, não o objeto.',
      },
      {
        term: 'Encadeamento opcional (`?.`)',
        definition:
          'Operador que acessa uma propriedade apenas se o valor anterior não for `null` ou `undefined`.',
      },
    ],
    nextStep:
      'A última aula do módulo apresenta formas compactas de extrair valores de objetos e arrays e de criar cópias: a desestruturação e o spread.',
    selfCheck: [
      {
        question: 'Como acessar a propriedade cujo nome está na variável `chave`?',
        answer: '`objeto[chave]`.',
      },
      {
        question: 'O que `Object.keys(obj)` devolve?',
        answer: 'Um array com os nomes das propriedades.',
      },
      {
        question: '`const b = a;` cria uma cópia do objeto `a`?',
        answer: 'Não. As duas variáveis passam a referenciar o mesmo objeto.',
      },
    ],
    estimatedMinutes: 60,
    references: [
      {
        title: 'Working with objects',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Working_with_objects`,
      },
      {
        title: 'Objects',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/object',
      },
      {
        title: 'Object references and copying',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/object-copy',
      },
    ],
  },

  'desestruturacao-e-operador-spread': {
    introduction: [
      'Trabalhar com arrays e objetos envolve constantemente duas operações: **extrair** valores para variáveis e **montar** novas estruturas a partir de outras. A desestruturação e o operador spread (`...`) tornam essas operações curtas e expressivas, e aparecem em praticamente todo código JavaScript moderno.',
      'Nesta aula você vai desestruturar arrays e objetos, definir valores padrão, usar o spread para copiar e combinar estruturas e conhecer o parâmetro rest.',
    ],
    objectives: [
      'Extrair valores de arrays e objetos com desestruturação',
      'Renomear variáveis e definir valores padrão',
      'Copiar e combinar arrays e objetos com o operador spread',
      'Diferenciar cópia rasa de cópia profunda',
    ],
    priorKnowledge: ['Objetos, referências e métodos de array (aulas 1.1 a 1.4).'],
    body: [
      { type: 'heading', text: 'Desestruturando arrays' },
      {
        type: 'code',
        sample: js(
          `
          const podio = ['Ana', 'Bruno', 'Carla', 'Diego'];

          const [primeiro, segundo] = podio;
          console.log(primeiro, segundo); // 'Ana' 'Bruno'

          const [campeao, , terceiro] = podio; // pula o segundo
          const [lider, ...demais] = podio;    // demais = ['Bruno', 'Carla', 'Diego']

          let a = 1;
          let b = 2;
          [a, b] = [b, a]; // troca os valores: a = 2, b = 1
          `,
        ),
        explanation: [
          'As variáveis recebem os valores **pela posição**.',
          'Uma vírgula sem nome pula uma posição.',
          '`...demais` (rest) reúne todos os elementos restantes em um novo array e deve ser o último.',
        ],
      },
      { type: 'heading', text: 'Desestruturando objetos' },
      {
        type: 'code',
        sample: js(
          `
          const curso = { titulo: 'JavaScript Intermediário', aulas: 20, nivel: 'intermediario' };

          const { titulo, aulas } = curso;
          const { nivel: dificuldade } = curso;      // renomeia
          const { professor = 'A definir' } = curso; // valor padrão

          console.log(titulo, aulas, dificuldade, professor);
          // 'JavaScript Intermediário' 20 'intermediario' 'A definir'
          `,
        ),
        explanation: [
          'Em objetos, a correspondência é **pelo nome** da chave, não pela posição.',
          '`chave: novoNome` cria a variável com outro nome.',
          'O valor padrão é usado quando a propriedade não existe ou vale `undefined`.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Um uso muito comum é desestruturar diretamente nos parâmetros de uma função. A função deixa claro quais dados usa, e a ordem dos argumentos deixa de importar:',
      },
      {
        type: 'code',
        sample: js(
          `
          function descreverCurso({ titulo, aulas, nivel = 'basico' }) {
            return \`\${titulo}: \${aulas} aulas (nível \${nivel})\`;
          }

          descreverCurso({ aulas: 19, titulo: 'HTML Básico' });
          // 'HTML Básico: 19 aulas (nível basico)'
          `,
        ),
      },
      { type: 'heading', text: 'Operador spread' },
      {
        type: 'paragraph',
        text: 'O spread "espalha" os elementos de um array ou as propriedades de um objeto dentro de outro. Apesar de usar os mesmos três pontos do rest, ele faz o contrário: o rest **reúne**, o spread **espalha**.',
      },
      {
        type: 'code',
        sample: js(
          `
          const frontEnd = ['HTML', 'CSS'];
          const todos = [...frontEnd, 'JavaScript']; // ['HTML', 'CSS', 'JavaScript']
          const copia = [...frontEnd];               // novo array

          const maior = Math.max(...[3, 9, 4]);      // 9

          const padrao = { tema: 'escuro', fonte: 16 };
          const preferencias = { ...padrao, fonte: 18 };
          // { tema: 'escuro', fonte: 18 }
          `,
        ),
        explanation: [
          '`[...array]` cria um novo array com os mesmos elementos.',
          'Em chamadas de função, o spread passa cada elemento como um argumento separado.',
          'Em objetos, propriedades repetidas são resolvidas pela ordem: a última vence. Por isso o padrão vem antes e as alterações depois.',
        ],
      },
      { type: 'heading', text: 'Atualizações sem modificar o original' },
      {
        type: 'example',
        title: 'Atualizando um item de uma lista',
        text: 'Em aplicações modernas, é comum criar uma nova versão dos dados em vez de alterar a existente. Isso evita efeitos inesperados em outras partes do programa que usam os mesmos dados.',
        sample: js(
          `
          const tarefas = [
            { id: 1, texto: 'Estudar arrays', feita: true },
            { id: 2, texto: 'Estudar objetos', feita: false },
          ];

          const atualizadas = tarefas.map((tarefa) =>
            tarefa.id === 2 ? { ...tarefa, feita: true } : tarefa,
          );

          console.log(tarefas[1].feita);     // false (original intacto)
          console.log(atualizadas[1].feita); // true
          `,
        ),
        explanation: [
          '`map` cria um novo array; para a tarefa de `id` 2, um novo objeto é criado com `feita: true`.',
          'As demais tarefas são reaproveitadas sem cópia, porque não mudaram.',
          'O operador `condição ? valorSeVerdadeiro : valorSeFalso` (ternário) escolhe entre dois valores.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Cópia rasa',
        text: 'O spread copia apenas o **primeiro nível**. Se um objeto contém outro objeto ou um array, a cópia continua apontando para o mesmo objeto interno. Para copiar todos os níveis, use `structuredClone(objeto)`, disponível em todos os navegadores atuais.',
      },
      {
        type: 'code',
        sample: js(
          `
          const aluno = { nome: 'Ana', notas: [8, 9] };
          const copiaRasa = { ...aluno };
          copiaRasa.notas.push(10);
          console.log(aluno.notas); // [8, 9, 10]: o array interno é o mesmo

          const copiaProfunda = structuredClone(aluno);
          copiaProfunda.notas.push(7);
          console.log(aluno.notas); // [8, 9, 10]: não foi afetado
          `,
        ),
      },
      {
        type: 'comparison',
        title: 'Marcando uma tarefa como concluída',
        text: 'Uma lista de tarefas é guardada em um array de objetos. Ao clicar em uma tarefa, ela deve ser marcada como concluída, e a versão anterior da lista precisa continuar disponível (por exemplo, para um botão Desfazer).',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            const antes = [{ id: 1, feita: false }, { id: 2, feita: false }];
            const depois = [...antes];
            depois[0].feita = true;

            console.log(antes[0].feita); // true
          `,
            ),
            comment:
              'O spread copiou o array, mas os objetos dentro dele continuam compartilhados (cópia rasa). Alterar `depois[0]` alterou também `antes[0]`, e o Desfazer não funciona.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            const depois = structuredClone(antes);
            depois[0].feita = true;

            console.log(antes[0].feita); // false
          `,
            ),
            comment:
              '`structuredClone` faz uma cópia profunda e resolve o problema. Porém copia a lista inteira, inclusive os itens que não mudaram.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
            const depois = antes.map((tarefa) =>
              tarefa.id === 1 ? { ...tarefa, feita: true } : tarefa,
            );

            console.log(antes[0].feita);  // false
            console.log(depois[0].feita); // true
          `,
            ),
            comment:
              'Só o objeto alterado é recriado com spread; os demais são reaproveitados. O original fica intacto e o código deixa explícito o que mudou. É o padrão de atualização usado nas aplicações dos próximos módulos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Atualizando um item sem modificar o original',
        text: 'Use o array de tarefas abaixo.',
        steps: [
          'Extraia o título e o status da primeira tarefa com desestruturação, renomeando `feita` para `concluida`.',
          'Crie uma função `exibir({ titulo, prioridade = "normal" })` que use desestruturação de parâmetros com valor padrão.',
          'Crie um novo array em que a tarefa de `id` 2 está marcada como feita, sem modificar o array original.',
          'Confirme, com `console.log`, que o array original permanece igual.',
        ],
        sample: js(
          `
        const tarefas = [
          { id: 1, titulo: 'Estudar arrays', feita: true },
          { id: 2, titulo: 'Revisar objetos', feita: false },
          { id: 3, titulo: 'Praticar spread', feita: false, prioridade: 'alta' },
        ];
      `,
        ),
        expected:
          '`const { titulo, feita: concluida } = tarefas[0];`. A função exibe "normal" para tarefas sem prioridade. A atualização usa `tarefas.map((t) => (t.id === 2 ? { ...t, feita: true } : t))`, que cria um novo array e um novo objeto só para a tarefa alterada; `tarefas[1].feita` continua `false`.',
        hint: 'No objeto `{ ...t, feita: true }`, a ordem importa: a propriedade escrita depois do spread sobrescreve a copiada.',
      },
    ],
    mistakes: [
      {
        title: 'Desestruturar algo que é `undefined`',
        description:
          '`const { titulo } = undefined` gera `TypeError`. Em parâmetros, defina um objeto vazio como padrão: `function f({ titulo } = {})`.',
      },
      {
        title: 'Confundir rest e spread',
        description:
          'Os três pontos à **esquerda** de uma atribuição ou em parâmetros reúnem valores (rest). À **direita** ou em chamadas, espalham valores (spread).',
      },
      {
        title: 'Inverter a ordem ao sobrescrever propriedades',
        description:
          '`{ fonte: 18, ...padrao }` resulta em `fonte: 16`, porque as propriedades de `padrao` vêm depois e vencem. Coloque as alterações por último.',
      },
    ],
    summary: [
      'Desestruturação extrai valores de arrays (pela posição) e de objetos (pelo nome).',
      'É possível renomear, definir valores padrão e desestruturar parâmetros de funções.',
      'O rest (`...`) reúne valores; o spread (`...`) espalha arrays e objetos.',
      'O spread cria cópias rasas; `structuredClone` cria cópias profundas.',
    ],
    reflection: [
      {
        question: 'Por que o spread cria apenas uma cópia rasa, e quando isso é um problema?',
        answer:
          'Porque copia as propriedades do primeiro nível; se uma delas for um objeto ou array, a cópia guarda a mesma referência. Alterar esse objeto interno na cópia altera também o original. Para estruturas aninhadas que serão modificadas, use `structuredClone` ou copie cada nível.',
      },
      {
        question:
          'Os três pontos (`...`) significam rest em alguns lugares e spread em outros. Como distinguir?',
        answer:
          'Pela posição: do lado esquerdo de uma atribuição ou na lista de parâmetros, `...` reúne os valores restantes (rest). Em chamadas de função e em literais de array ou objeto, `...` espalha os valores (spread).',
      },
    ],
    glossary: [
      {
        term: 'Desestruturação',
        definition:
          'Sintaxe que extrai valores de arrays (pela posição) e de objetos (pelo nome) para variáveis.',
      },
      {
        term: 'Valor padrão',
        definition:
          'Valor usado na desestruturação ou nos parâmetros quando o valor original é `undefined`.',
      },
      {
        term: 'Spread',
        definition:
          'Operador `...` que espalha os elementos de um array ou as propriedades de um objeto.',
      },
      {
        term: 'Rest',
        definition: 'Operador `...` que reúne os valores restantes em um array ou objeto.',
      },
      {
        term: 'Cópia rasa',
        definition:
          'Cópia que duplica apenas o primeiro nível, mantendo referências para objetos internos.',
      },
    ],
    nextStep:
      'O módulo 2, **Manipulação do DOM**, usa arrays e objetos para gerar interfaces: listas de dados que viram elementos na página.',
    selfCheck: [
      {
        question: 'Em `const [a, , c] = [1, 2, 3];`, quanto vale `c`?',
        answer: '`3`.',
      },
      {
        question: 'Como copiar um array `lista` com spread?',
        answer: '`[...lista]`.',
      },
      {
        question: '`structuredClone` cria uma cópia rasa ou profunda?',
        answer: 'Profunda.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Destructuring',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Operators/Destructuring`,
      },
      {
        title: 'Spread syntax (...)',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Operators/Spread_syntax`,
      },
      {
        title: 'Destructuring assignment',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/destructuring-assignment',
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
