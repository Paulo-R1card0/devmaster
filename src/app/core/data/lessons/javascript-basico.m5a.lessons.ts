import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN } from './helpers';

// JavaScript Básico — Módulo 5: Dados e interação com a página (aulas 5.1 a 5.3)
// Introdução em espiral: arrays, objetos e DOM são aprofundados no JavaScript Intermediário.

export const MODULE_5A: CourseLessonContent = {
  'arrays-listas-de-valores': {
    introduction: [
      'Uma lista de compras, as notas de uma turma, as tarefas do dia: guardar cada item em uma variável separada (`item1`, `item2`, `item3`...) não funciona quando a quantidade muda. **Arrays** guardam uma lista ordenada de valores em uma única variável, e laços permitem processar todos eles.',
      'Nesta aula você vai criar arrays, acessar e alterar itens pela posição, acrescentar e remover itens e percorrer a lista com `for` e `for...of`. O JavaScript Intermediário aprofunda o tema com `map`, `filter` e `reduce`.',
    ],
    objectives: [
      'Criar arrays e acessar seus itens pelo índice, a partir de 0',
      'Usar `length` para obter o tamanho da lista',
      'Adicionar e remover itens com `push`, `pop` e `splice`',
      'Percorrer arrays com `for` e `for...of`',
      'Encontrar itens com `includes` e `indexOf`',
    ],
    priorKnowledge: [
      'Escrever laços `for` com contadores e acumuladores (aula 3.5).',
      'Depurar com console e pontos de interrupção (aula 4.5).',
    ],
    body: [
      { type: 'heading', text: 'Criando e acessando' },
      {
        type: 'code',
        sample: js(`
          const compras = ['arroz', 'feijão', 'café'];

          console.log(compras[0]);      // "arroz"
          console.log(compras[2]);      // "café"
          console.log(compras.length);  // 3
          console.log(compras[compras.length - 1]); // "café": o último
          console.log(compras[5]);      // undefined: posição inexistente
        `),
        explanation: [
          'Um array é escrito entre colchetes, com os itens separados por vírgula. Os itens podem ser de qualquer tipo.',
          'Cada item tem um **índice**, sua posição, que começa em **0**. O último índice é sempre `length - 1`.',
          'Acessar um índice inexistente não gera erro: o resultado é `undefined`.',
        ],
      },
      { type: 'heading', text: 'Alterando a lista' },
      {
        type: 'code',
        sample: js(`
          const compras = ['arroz', 'feijão'];

          compras.push('leite');     // acrescenta no fim → ['arroz', 'feijão', 'leite']
          compras[0] = 'arroz integral'; // troca um item
          const ultimo = compras.pop(); // remove e devolve o último → 'leite'
          compras.splice(0, 1);      // remove 1 item a partir do índice 0 → ['feijão']
        `),
        explanation: [
          '`const` impede trocar o array inteiro por outro (`compras = []` gera erro), mas permite alterar seus itens.',
          '`push` acrescenta ao fim; `pop` remove o último; `unshift` e `shift` fazem o mesmo no início.',
          '`splice(indice, quantidade)` remove itens de qualquer posição.',
        ],
      },
      { type: 'heading', text: 'Percorrendo' },
      {
        type: 'code',
        sample: js(`
          const notas = [7.5, 9, 6, 8.5];

          let soma = 0;
          for (const nota of notas) {
            soma += nota;
          }
          console.log(soma / notas.length); // 7.75

          for (let i = 0; i < notas.length; i++) {
            console.log(\`Prova \${i + 1}: \${notas[i]}\`);
          }
        `),
        explanation: [
          '`for...of` percorre os **valores** do array, um por volta, sem contador. É a forma mais legível quando não é preciso saber a posição.',
          'O `for` com contador é útil quando a posição importa, como para numerar os itens. A condição é `i < notas.length`, e não `<=`.',
        ],
      },
      { type: 'heading', text: 'Procurando' },
      {
        type: 'code',
        sample: js(`
          const compras = ['arroz', 'feijão', 'café'];

          compras.includes('café');  // true
          compras.indexOf('feijão'); // 1
          compras.indexOf('leite');  // -1: não encontrado
          compras.join(', ');        // "arroz, feijão, café"
        `),
        explanation: [
          '`includes` responde se o valor está na lista; `indexOf` devolve sua posição, ou -1.',
          '`join` junta os itens em um texto, com o separador escolhido.',
        ],
      },
      {
        type: 'comparison',
        title: 'Calculando a média de uma turma',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const nota1 = 7;
              const nota2 = 9;
              const nota3 = 6;
              const media = (nota1 + nota2 + nota3) / 3;
            `),
            comment:
              'Uma variável por aluno: com 30 alunos, são 30 variáveis e uma soma enorme; se um aluno entrar, é preciso mudar o código e o divisor.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const notas = [7, 9, 6];
              let soma = 0;
              for (let i = 0; i <= notas.length; i++) {
                soma += notas[i];
              }
              const media = soma / notas.length;
            `),
            comment:
              'Usa array e laço, mas a condição `<=` faz uma volta a mais: `notas[3]` é `undefined`, e a soma vira `NaN`. A estrutura está certa; o limite, não.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const notas = [7, 9, 6];
              let soma = 0;
              for (const nota of notas) {
                soma += nota;
              }
              const media = soma / notas.length;
            `),
            comment:
              '`for...of` percorre exatamente os itens existentes, sem índices a controlar, e `length` acompanha qualquer quantidade de notas.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Lista de tarefas no console',
        steps: [
          'Crie `const tarefas = ["estudar", "lavar a louça", "pagar contas"];`.',
          'Acrescente "ler um capítulo" ao fim e exiba o tamanho da lista.',
          'Exiba todas as tarefas numeradas, a partir de 1, com um `for`.',
          'Remova "lavar a louça" usando `indexOf` e `splice`.',
          'Com `for...of`, conte quantas tarefas têm mais de 10 caracteres (dica: textos também têm `length`).',
        ],
        expected:
          'Depois do `push`, a lista tem 4 tarefas. A numeração vai de 1 a 4. Após a remoção, restam "estudar", "pagar contas" e "ler um capítulo"; dessas, 2 têm mais de 10 caracteres ("pagar contas" e "ler um capítulo").',
        hint: 'Para remover pelo nome: `tarefas.splice(tarefas.indexOf("lavar a louça"), 1)`.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer que o índice começa em 0',
        description: 'O primeiro item é `lista[0]` e o último, `lista[lista.length - 1]`.',
      },
      {
        title: 'Usar `<=` com `length`',
        description: '`i <= lista.length` acessa uma posição que não existe. Use `<`.',
      },
      {
        title: 'Usar `splice` com o índice -1',
        description:
          'Se `indexOf` não encontrar o item, devolve -1, e `splice(-1, 1)` remove o **último** item. Verifique antes de remover.',
      },
    ],
    reflection: [
      {
        question: 'Por que um array declarado com `const` pode ter itens alterados?',
        answer:
          'Porque `const` impede apenas que a variável aponte para outro valor. O array em si continua o mesmo, e seu conteúdo pode mudar.',
      },
      {
        question: 'Quando o `for` com índice é preferível ao `for...of`?',
        answer:
          'Quando a posição do item é necessária, por exemplo, para numerar, comparar com o item vizinho ou alterar o item naquela posição.',
      },
    ],
    summary: [
      'Arrays guardam listas ordenadas: `[a, b, c]`.',
      'Índices começam em 0; `length` é a quantidade de itens.',
      '`push`/`pop` alteram o fim; `splice` remove de qualquer posição.',
      '`for...of` percorre os valores; `for` com índice, as posições.',
      '`includes` e `indexOf` procuram valores.',
    ],
    glossary: [
      { term: 'Array', definition: 'Lista ordenada de valores.' },
      { term: 'Índice', definition: 'Posição de um item no array, a partir de 0.' },
      { term: '`length`', definition: 'Propriedade com a quantidade de itens.' },
      {
        term: 'Método',
        definition: 'Função que pertence a um valor, chamada com ponto: `lista.push()`.',
      },
    ],
    nextStep:
      'Arrays guardam vários valores do mesmo tipo de informação. Para descrever uma única coisa com várias características, como um produto com nome, preço e estoque, a próxima aula apresenta os objetos.',
    selfCheck: [
      {
        question: 'Em `const l = [4, 8, 15];`, quanto vale `l[1]`?',
        answer: '8.',
      },
      {
        question: 'Qual método acrescenta um item ao fim do array?',
        answer: '`push`.',
      },
      {
        question: 'O que `[1, 2, 3].indexOf(5)` devolve?',
        answer: '-1.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Arrays',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Arrays`,
      },
      {
        title: 'Arrays',
        source: 'javascript.info',
        url: 'https://javascript.info/array',
      },
      {
        title: 'for...of',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Statements/for...of`,
      },
    ],
  },

  'objetos-agrupando-dados-relacionados': {
    introduction: [
      'Um produto tem nome, preço e quantidade em estoque. Guardar essas informações em três variáveis soltas (`nomeProduto`, `precoProduto`, `estoqueProduto`) funciona para um produto, mas não para cem. **Objetos** agrupam dados relacionados em uma única estrutura, em que cada valor tem um nome.',
      'Nesta aula você vai criar objetos, ler e alterar propriedades, combinar objetos e arrays para representar listas de registros e percorrer essas listas.',
    ],
    objectives: [
      'Criar objetos com propriedades nomeadas',
      'Ler e alterar propriedades com notação de ponto e de colchetes',
      'Combinar arrays e objetos para representar listas de registros',
      'Percorrer uma lista de objetos para calcular e filtrar informações',
      'Diferenciar quando usar array e quando usar objeto',
    ],
    priorKnowledge: ['Criar e percorrer arrays (aula 5.1).'],
    body: [
      { type: 'heading', text: 'Criando um objeto' },
      {
        type: 'code',
        sample: js(`
          const produto = {
            nome: 'Caneca',
            preco: 35.9,
            estoque: 12,
            ativo: true,
          };
        `),
        explanation: [
          'Um objeto é escrito entre chaves, com pares **chave: valor** separados por vírgulas. Cada par é uma **propriedade**.',
          'As chaves são nomes; os valores podem ser de qualquer tipo, inclusive arrays e outros objetos.',
          'A vírgula depois da última propriedade é permitida e facilita acrescentar novas linhas.',
        ],
      },
      { type: 'heading', text: 'Lendo e alterando' },
      {
        type: 'code',
        sample: js(`
          console.log(produto.nome);      // "Caneca"
          console.log(produto['preco']);  // 35.9

          produto.estoque = produto.estoque - 1; // altera
          produto.cor = 'azul';                  // acrescenta
          console.log(produto.peso);             // undefined: não existe

          const campo = 'estoque';
          console.log(produto[campo]);           // 11
        `),
        explanation: [
          'A **notação de ponto** (`produto.nome`) é a mais comum.',
          'A **notação de colchetes** (`produto["preco"]`) aceita o nome em uma variável, útil quando a propriedade só é conhecida durante a execução.',
          'Atribuir a uma propriedade inexistente a cria. Ler uma inexistente resulta em `undefined`.',
        ],
      },
      { type: 'heading', text: 'Listas de objetos' },
      {
        type: 'code',
        sample: js(`
          const carrinho = [
            { nome: 'Caneca', preco: 35.9, quantidade: 2 },
            { nome: 'Camiseta', preco: 59.9, quantidade: 1 },
            { nome: 'Adesivo', preco: 4.5, quantidade: 5 },
          ];

          let total = 0;
          for (const item of carrinho) {
            total += item.preco * item.quantidade;
          }
          console.log(total.toFixed(2)); // "154.20"
        `),
        explanation: [
          'Um array de objetos representa uma tabela: cada objeto é uma linha, cada propriedade, uma coluna. É a forma mais comum de dados em aplicações web.',
          'No `for...of`, `item` é um objeto, e suas propriedades são acessadas com ponto.',
          '`console.table(carrinho)` exibe essa lista como uma tabela no console.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Array ou objeto?',
        text: 'Use **array** para uma coleção de itens do mesmo tipo, em que a ordem importa e a quantidade varia (os produtos do carrinho). Use **objeto** para descrever **uma** coisa com características diferentes, cada uma com seu nome (um produto). Na maioria das aplicações, os dois aparecem juntos.',
      },
      {
        type: 'comparison',
        title: 'Representando os alunos de uma turma',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const nomes = ['Ana', 'Bruno', 'Carla'];
              const notas = [8, 6.5, 9];
              const faltas = [2, 5, 0];
            `),
            comment:
              'Arrays paralelos: os dados de um aluno ficam espalhados em três listas, ligados só pela posição. Remover um aluno de uma lista e esquecer outra mistura os dados de pessoas diferentes.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const ana = { nome: 'Ana', nota: 8, faltas: 2 };
              const bruno = { nome: 'Bruno', nota: 6.5, faltas: 5 };
              const carla = { nome: 'Carla', nota: 9, faltas: 0 };
            `),
            comment:
              'Cada aluno é um objeto com seus próprios dados, mas são variáveis separadas: não dá para percorrer a turma com um laço nem acrescentar alunos sem criar novas variáveis.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const turma = [
                { nome: 'Ana', nota: 8, faltas: 2 },
                { nome: 'Bruno', nota: 6.5, faltas: 5 },
                { nome: 'Carla', nota: 9, faltas: 0 },
              ];
            `),
            comment:
              'Um array de objetos: os dados de cada aluno ficam juntos, e a turma pode ser percorrida, filtrada e ampliada com `push`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Relatório de uma turma',
        steps: [
          'Crie o array `turma` do exemplo, acrescentando mais dois alunos.',
          'Percorra a turma e exiba, para cada aluno, uma linha como "Ana: 8 (aprovado)", usando a regra da aula 3.1 (aprovado a partir de 7).',
          'Calcule a média da turma.',
          'Encontre o aluno com mais faltas, guardando o objeto em uma variável durante o laço.',
          'Exiba a turma com `console.table`.',
        ],
        expected:
          'Cada aluno aparece com sua situação; a média é a soma das notas dividida por `turma.length`; o aluno com mais faltas é encontrado comparando `aluno.faltas` com as faltas do maior até então.',
        hint: 'Para o maior número de faltas, comece com `let maisFaltas = turma[0];` e, no laço, troque quando `aluno.faltas > maisFaltas.faltas`.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer a vírgula entre propriedades',
        description:
          'Gera `SyntaxError`. Cada propriedade, exceto opcionalmente a última, termina com vírgula.',
      },
      {
        title: 'Usar `=` em vez de `:` na criação',
        description: 'Dentro das chaves, é `nome: "Ana"`, não `nome = "Ana"`.',
      },
      {
        title: 'Digitar o nome da propriedade errado',
        description:
          '`produto.prece` devolve `undefined`, sem erro. Se um cálculo resultar em `NaN`, confira os nomes.',
      },
    ],
    reflection: [
      {
        question: 'Por que um array de objetos é mais seguro que vários arrays paralelos?',
        answer:
          'Porque os dados de cada registro ficam juntos. Ordenar, remover ou acrescentar um item afeta o registro inteiro, sem risco de desalinhar as listas.',
      },
      {
        question: 'Por que ler uma propriedade inexistente não gera erro, mas pode causar bugs?',
        answer:
          'Porque o resultado é `undefined`, que se propaga silenciosamente: em uma conta, vira `NaN`; em um texto, aparece "undefined". O erro aparece longe da causa.',
      },
    ],
    summary: [
      'Objetos agrupam propriedades nomeadas: `{ chave: valor }`.',
      'Acesse com `obj.chave` ou `obj["chave"]`.',
      'Atribuir cria ou altera propriedades; ler uma inexistente dá `undefined`.',
      'Arrays de objetos representam listas de registros.',
      'Array para coleções; objeto para as características de uma coisa.',
    ],
    glossary: [
      { term: 'Objeto', definition: 'Estrutura com propriedades nomeadas.' },
      { term: 'Propriedade', definition: 'Par chave e valor de um objeto.' },
      { term: 'Notação de ponto', definition: 'Acesso a propriedades com `obj.nome`.' },
      {
        term: 'Registro',
        definition: 'Conjunto de dados que descreve um item, como uma linha de tabela.',
      },
    ],
    nextStep:
      'Até aqui, os dados ficaram no console. A próxima aula mostra como o JavaScript enxerga a página, o DOM, e como selecionar e alterar elementos para exibir dados ao usuário.',
    selfCheck: [
      {
        question: 'Como ler a propriedade `preco` de `item`?',
        answer: '`item.preco` (ou `item["preco"]`).',
      },
      {
        question: 'O que `({ a: 1 }).b` devolve?',
        answer: '`undefined`.',
      },
      {
        question:
          'Para guardar os 50 produtos de uma loja, cada um com nome e preço, qual estrutura usar?',
        answer: 'Um array de objetos.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'JavaScript object basics',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Object_basics`,
      },
      {
        title: 'Objects',
        source: 'javascript.info',
        url: 'https://javascript.info/object',
      },
      {
        title: 'console: table() static method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/console/table_static`,
      },
    ],
  },

  'o-dom-selecionando-e-alterando-elementos': {
    introduction: [
      'Na aula 1.3, uma linha de JavaScript trocou o texto de um título. Por trás dela está o **DOM** (*Document Object Model*): a representação da página que o navegador monta a partir do HTML, em que cada elemento é um objeto que o JavaScript pode ler e alterar.',
      'Nesta aula você vai selecionar elementos, alterar textos, atributos e classes, criar elementos novos a partir de dados e escolher entre `textContent` e `innerHTML` com segurança.',
    ],
    objectives: [
      'Explicar o DOM como a árvore de objetos que representa a página',
      'Selecionar elementos com `querySelector` e `querySelectorAll`',
      'Alterar texto, atributos e classes de elementos',
      'Criar e inserir elementos a partir de um array de dados',
      'Justificar o uso de `textContent` em vez de `innerHTML` para textos vindos do usuário',
    ],
    priorKnowledge: [
      'Conectar um script com `defer` e usar `querySelector` (aula 1.3).',
      'Usar seletores CSS (CSS Básico, módulo 2).',
      'Percorrer arrays de objetos (aulas 5.1 e 5.2).',
    ],
    body: [
      { type: 'heading', text: 'A página como árvore' },
      {
        type: 'paragraph',
        text: 'O navegador lê o HTML e monta uma árvore: `document` no topo, `html` abaixo, depois `head` e `body`, e assim por diante, cada elemento contendo seus filhos. Cada nó dessa árvore é um objeto com propriedades (`textContent`, `id`, `className`) e métodos. Alterar esses objetos altera a página **imediatamente**, sem mudar o arquivo HTML.',
      },
      { type: 'heading', text: 'Selecionando elementos' },
      {
        type: 'code',
        sample: js(`
          const titulo = document.querySelector('h1');
          const aviso = document.querySelector('#aviso');
          const primeiroItem = document.querySelector('.menu li');
          const todosOsItens = document.querySelectorAll('.menu li');

          console.log(todosOsItens.length);
          for (const item of todosOsItens) {
            console.log(item.textContent);
          }
        `),
        explanation: [
          '`querySelector` aceita qualquer seletor CSS e devolve o **primeiro** elemento correspondente, ou `null`.',
          '`querySelectorAll` devolve **todos**, em uma lista (`NodeList`) que pode ser percorrida com `for...of`.',
          'Se `querySelector` devolver `null`, qualquer uso seguinte gera `TypeError`. Confira o seletor e se o script usa `defer`.',
        ],
      },
      { type: 'heading', text: 'Alterando texto, atributos e classes' },
      {
        type: 'code',
        sample: js(`
          const aviso = document.querySelector('#aviso');
          aviso.textContent = 'Pedido enviado com sucesso.';

          const foto = document.querySelector('.perfil img');
          foto.src = 'img/nova-foto.jpg';
          foto.alt = 'Foto de perfil atualizada';

          aviso.classList.add('aviso--sucesso');
          aviso.classList.remove('oculto');
          aviso.classList.toggle('destacado');
        `),
        explanation: [
          '`textContent` lê ou substitui o texto do elemento.',
          'Atributos comuns são propriedades do objeto: `src`, `alt`, `href`, `value`, `disabled`. Para outros, use `setAttribute("nome", "valor")`.',
          '`classList` acrescenta, remove ou alterna classes. Prefira mudar **classes** e deixar a aparência no CSS, em vez de alterar `style` diretamente.',
        ],
      },
      { type: 'heading', text: 'Criando elementos a partir de dados' },
      {
        type: 'code',
        sample: js(`
          const produtos = [
            { nome: 'Caneca', preco: 35.9 },
            { nome: 'Camiseta', preco: 59.9 },
          ];

          const lista = document.querySelector('#produtos');

          for (const produto of produtos) {
            const item = document.createElement('li');
            item.textContent = \`\${produto.nome}: R$ \${produto.preco.toFixed(2)}\`;
            lista.append(item);
          }
        `),
        explanation: [
          '`document.createElement("li")` cria um elemento que ainda não está na página.',
          'Depois de preenchido, `append` o insere como último filho de `lista`.',
          'Esse é o padrão de interfaces dinâmicas: os **dados** ficam em arrays e objetos, e o DOM é gerado a partir deles.',
          '`elemento.remove()` retira um elemento da página.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: '`textContent` ou `innerHTML`?',
        text: '`innerHTML` interpreta o texto como HTML. Se o conteúdo vier do usuário (um comentário, um nome digitado), alguém pode inserir `<img src=x onerror="...">` e executar código na página de outras pessoas: um ataque chamado **XSS**. `textContent` trata tudo como texto puro. Use `textContent` para textos e `createElement` para estruturas.',
      },
      {
        type: 'comparison',
        title: 'Exibindo o nome digitado pela pessoa',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              saudacao.innerHTML = '<p>Olá, ' + nome + '!</p>';
            `),
            comment:
              'O nome é inserido como HTML. Um "nome" contendo uma tag com código é executado na página: uma vulnerabilidade de XSS.',
          },
          {
            verdict: 'correta',
            sample: js(`
              saudacao.textContent = 'Olá, ' + nome + '!';
            `),
            comment:
              'Seguro: o nome é sempre tratado como texto. O parágrafo, porém, precisa já existir no HTML.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const paragrafo = document.createElement('p');
              paragrafo.textContent = \`Olá, \${nome}!\`;
              saudacao.replaceChildren(paragrafo);
            `),
            comment:
              'A estrutura é criada com `createElement` e o conteúdo do usuário entra só por `textContent`. `replaceChildren` troca o conteúdo anterior, sem acumular saudações.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma lista gerada por dados',
        steps: [
          'Crie uma página com `<h1 id="titulo">`, `<p id="resumo">` e `<ul id="lista"></ul>`, e um script com `defer`.',
          'No script, declare um array de objetos com três livros (`titulo` e `paginas`).',
          'Gere um `li` para cada livro, no formato "Título (N páginas)".',
          'Exiba no `#resumo` o total de páginas.',
          'Acrescente a classe `longo` aos itens de livros com mais de 300 páginas e crie uma regra CSS para destacá-los.',
        ],
        expected:
          'A lista aparece com três itens gerados pelo JavaScript, o resumo mostra a soma das páginas e os livros longos ficam destacados pela classe, sem uso de `innerHTML`.',
        hint: 'Dentro do laço, depois de criar o `li`, use `if (livro.paginas > 300) item.classList.add("longo");`.',
      },
    ],
    mistakes: [
      {
        title: 'Script executado antes do HTML',
        description:
          'Sem `defer` (ou com o script no `head`), `querySelector` devolve `null`. Use `defer`.',
      },
      {
        title: 'Tratar `querySelectorAll` como um único elemento',
        description:
          '`document.querySelectorAll("li").textContent = ...` não altera nada. Percorra a lista.',
      },
      {
        title: '`innerHTML` com dados do usuário',
        description: 'Abre espaço para XSS. Use `textContent` e `createElement`.',
      },
    ],
    reflection: [
      {
        question: 'Por que alterar o DOM não altera o arquivo HTML?',
        answer:
          'Porque o DOM é uma representação em memória, criada pelo navegador ao carregar a página. As alterações valem até a página ser recarregada; o arquivo no servidor continua o mesmo.',
      },
      {
        question: 'Por que é melhor mudar classes do que alterar `style` pelo JavaScript?',
        answer:
          'Porque a aparência continua definida no CSS, em um único lugar, e respeita temas e media queries. O JavaScript só indica o estado ("está destacado").',
      },
    ],
    summary: [
      'O DOM é a árvore de objetos que representa a página.',
      '`querySelector` devolve um elemento ou `null`; `querySelectorAll`, uma lista.',
      '`textContent`, propriedades de atributos e `classList` alteram elementos.',
      '`createElement` e `append` criam elementos a partir de dados.',
      'Para textos do usuário, use `textContent`, nunca `innerHTML`.',
    ],
    glossary: [
      { term: 'DOM', definition: 'Representação da página como uma árvore de objetos.' },
      { term: 'Nó', definition: 'Cada item da árvore do DOM, como um elemento ou um texto.' },
      {
        term: '`classList`',
        definition: 'Objeto que permite adicionar, remover e alternar classes.',
      },
      {
        term: 'XSS',
        definition: 'Ataque que injeta código em uma página por meio de conteúdo não tratado.',
      },
    ],
    nextStep:
      'Até agora, o código executa assim que a página carrega. A próxima aula mostra como fazê-lo executar em resposta às ações da pessoa: cliques, digitação e envio de formulários.',
    selfCheck: [
      {
        question: 'O que `document.querySelector(".inexistente")` devolve?',
        answer: '`null`.',
      },
      {
        question: 'Como acrescentar a classe `ativo` a um elemento?',
        answer: '`elemento.classList.add("ativo")`.',
      },
      {
        question: 'Por que evitar `innerHTML` com texto digitado pelo usuário?',
        answer: 'Porque o texto seria interpretado como HTML, permitindo ataques de XSS.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'DOM scripting introduction',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/DOM_scripting`,
      },
      {
        title: 'Document Object Model (DOM)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Document_Object_Model`,
      },
      {
        title: 'Cross-site scripting (XSS)',
        source: 'OWASP',
        url: 'https://owasp.org/www-community/attacks/xss/',
      },
    ],
  },
};
