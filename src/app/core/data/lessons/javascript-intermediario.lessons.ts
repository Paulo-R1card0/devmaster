import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN } from './helpers';

// JavaScript Intermediário — Módulo 1: Arrays e objetos

const REF = `${MDN}/Web/JavaScript/Reference`;
const ARRAY = `${REF}/Global_Objects/Array`;

export const CONTENT: CourseLessonContent = {
  'arrays-criacao-acesso-e-modificacao': {
    introduction: [
      'No curso básico, cada valor ficava em uma variável própria. Mas os dados reais vêm em coleções: os cursos de um catálogo, os itens de um carrinho, as mensagens de uma conversa. Criar uma variável para cada item seria inviável. **Arrays** guardam uma lista ordenada de valores em uma única estrutura.',
      'Nesta aula você vai criar arrays, acessar e alterar seus elementos e conhecer os métodos que adicionam e removem itens, prestando atenção especial à diferença entre métodos que **modificam** o array original e métodos que **criam** um novo.',
    ],
    objectives: [
      'Criar arrays e acessar elementos pelo índice',
      'Usar `length` e o método `at()`',
      'Adicionar e remover itens com `push`, `pop`, `unshift`, `shift` e `splice`',
      'Diferenciar métodos que modificam o array de métodos que retornam um novo',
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
      'Arrays organizam listas de valores semelhantes. Mas um curso não é só um valor: ele tem título, nível, número de aulas, professor. **Objetos** agrupam essas informações relacionadas em uma única estrutura, em que cada valor tem um nome.',
      'Nesta aula você vai criar objetos, ler e alterar propriedades, percorrer suas chaves, adicionar métodos e entender uma característica fundamental: objetos são passados por **referência**.',
    ],
    objectives: [
      'Criar objetos literais e acessar propriedades com ponto e colchetes',
      'Adicionar, alterar e remover propriedades',
      'Percorrer objetos com `Object.keys`, `Object.values` e `Object.entries`',
      'Criar métodos e entender a cópia por referência',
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
    references: [
      {
        title: 'Destructuring',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Operators/Destructuring_assignment`,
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
