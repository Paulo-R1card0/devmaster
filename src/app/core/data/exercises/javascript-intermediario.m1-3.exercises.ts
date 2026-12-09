import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// JavaScript Intermediário: exercícios dos módulos 1 a 3 produzidos na Etapa 10.

const course = 'javascript-intermediario';

export const EXERCISES_M1_M3: readonly Exercise[] = [
  {
    id: 'javascript-intermediario-mutar-ou-copiar',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'arrays-criacao-acesso-e-modificacao',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Quem alterou a lista?',
    description:
      'Alguns métodos modificam o array original; outros devolvem um novo. E uma atribuição não copia o array.',
    instructions: ['Leia o código e escolha o que o console mostra.'],
    question: 'O que é exibido no console?',
    code: {
      language: 'javascript',
      code: c(`
        const notas = [7, 10, 8];
        const mesmas = notas;
        const ordenadas = notas.toSorted((a, b) => b - a);
        mesmas.push(5);

        console.log(notas, ordenadas);
      `),
    },
    options: [
      {
        id: 'a',
        text: '`[7, 10, 8, 5] [10, 8, 7]`',
        feedback:
          'Correto. `toSorted` criou um novo array antes do `push`. `mesmas` não é uma cópia: é outro nome para o mesmo array, então o `push` alterou `notas`.',
      },
      {
        id: 'b',
        text: '`[7, 10, 8] [10, 8, 7]`',
        feedback:
          '`const mesmas = notas` não copia o array: as duas variáveis apontam para o mesmo array, e o `push` o alterou.',
      },
      {
        id: 'c',
        text: '`[10, 8, 7, 5] [10, 8, 7, 5]`',
        feedback:
          'Isso aconteceria com `sort`, que ordena o próprio array. `toSorted` deixa o original intacto e devolve um novo.',
      },
      {
        id: 'd',
        text: '`[7, 10, 8, 5] [10, 8, 7, 5]`',
        feedback:
          '`ordenadas` é um array novo, criado antes do `push`; o `push` em `mesmas` não chega até ele.',
      },
    ],
    correctOptionId: 'a',
    hints: [
      'Siga uma linha de cada vez e pergunte: esta linha cria um array novo ou mexe em um que já existe?',
      'Atribuir um array a outra variável não cria uma cópia.',
    ],
    solution: {
      explanation: [
        '`toSorted`, `slice`, `map` e `filter` devolvem arrays novos; `sort`, `push`, `splice` e `reverse` modificam o original.',
        'Para copiar um array, use `[...notas]` ou um método que devolva um novo.',
      ],
    },
  },
  {
    id: 'javascript-intermediario-relatorio-de-vendas',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'metodos-map-filter-find-e-reduce',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Relatório de vendas da cantina',
    description:
      'A cantina da escola registra cada venda. Monte o resumo do dia combinando métodos de array.',
    instructions: [
      'Complete `resumoDeVendas(vendas)`. Cada venda é `{ produto, categoria, valor }`.',
      'Retorne um objeto `{ total, maiorVenda, porCategoria }`.',
      '`total`: soma dos valores. `maiorVenda`: o nome do produto da venda de maior valor (ou `null` se não houver vendas).',
      '`porCategoria`: objeto com a soma de cada categoria, por exemplo `{ lanche: 12, bebida: 5 }`.',
      'Não modifique o array recebido.',
    ],
    hints: [
      'Cada parte do resumo é uma pergunta diferente: some tudo, encontre o maior e agrupe por categoria.',
      '`reduce` com valor inicial `0` soma; com valor inicial `{}` agrupa.',
      'Para o maior, compare em um `reduce` ou ordene uma cópia com `toSorted`.',
    ],
    starter: {
      javascript: c(`
        function resumoDeVendas(vendas) {
          // Monte o resumo aqui
        }

        const vendas = [
          { produto: "Pão de queijo", categoria: "lanche", valor: 4 },
          { produto: "Suco", categoria: "bebida", valor: 5 },
          { produto: "Sanduíche", categoria: "lanche", valor: 8 },
        ];
        console.log(resumoDeVendas(vendas));
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'total',
        kind: 'test',
        code: c(`
          const vendas = [
            { produto: 'Pão de queijo', categoria: 'lanche', valor: 4 },
            { produto: 'Suco', categoria: 'bebida', valor: 5 },
            { produto: 'Sanduíche', categoria: 'lanche', valor: 8 },
          ];
          equal(resumoDeVendas(vendas).total, 17, 'total:');
        `),
        description: 'Calcula o total',
        hint: '`vendas.reduce((soma, v) => soma + v.valor, 0)`.',
      },
      {
        id: 'maior',
        kind: 'test',
        code: c(`
          const vendas = [
            { produto: 'Suco', categoria: 'bebida', valor: 5 },
            { produto: 'Sanduíche', categoria: 'lanche', valor: 8 },
            { produto: 'Pão de queijo', categoria: 'lanche', valor: 4 },
          ];
          equal(resumoDeVendas(vendas).maiorVenda, 'Sanduíche', 'maiorVenda:');
          equal(resumoDeVendas([]).maiorVenda, null, 'maiorVenda sem vendas:');
        `),
        description: 'Encontra o produto da maior venda (ou null)',
        hint: 'Guarde a venda inteira enquanto compara e, no fim, devolva só o `produto`.',
      },
      {
        id: 'categorias',
        kind: 'test',
        code: c(`
          const vendas = [
            { produto: 'Pão de queijo', categoria: 'lanche', valor: 4 },
            { produto: 'Suco', categoria: 'bebida', valor: 5 },
            { produto: 'Sanduíche', categoria: 'lanche', valor: 8 },
          ];
          equal(resumoDeVendas(vendas).porCategoria, { lanche: 12, bebida: 5 }, 'porCategoria:');
          equal(resumoDeVendas([]).porCategoria, {}, 'porCategoria sem vendas:');
          equal(resumoDeVendas([]).total, 0, 'total sem vendas:');
        `),
        description: 'Soma os valores por categoria',
        hint: 'No `reduce`, comece com `{}` e some: `grupos[v.categoria] = (grupos[v.categoria] ?? 0) + v.valor`.',
      },
      {
        id: 'sem-mutacao',
        kind: 'test',
        code: c(`
          const vendas = [{ produto: 'B', categoria: 'x', valor: 2 }, { produto: 'A', categoria: 'y', valor: 9 }];
          const antes = JSON.stringify(vendas);
          resumoDeVendas(vendas);
          equal(JSON.stringify(vendas), antes, 'O array de vendas foi alterado.');
        `),
        description: 'O array recebido não é modificado',
        hint: 'Se usar ordenação, ordene uma cópia (`toSorted` ou `[...vendas].sort`).',
      },
    ],
    solution: {
      explanation: [
        'Cada pergunta usa o método que a expressa: `reduce` para somar e agrupar, e um `reduce` comparativo para o maior valor.',
        'Nenhuma etapa modifica o array original, o que permite usá-lo em outras partes da página.',
      ],
      code: {
        javascript: c(`
          function resumoDeVendas(vendas) {
            const total = vendas.reduce((soma, venda) => soma + venda.valor, 0);
            const maior = vendas.reduce(
              (atual, venda) => (atual === null || venda.valor > atual.valor ? venda : atual),
              null,
            );
            const porCategoria = vendas.reduce((grupos, venda) => {
              grupos[venda.categoria] = (grupos[venda.categoria] ?? 0) + venda.valor;
              return grupos;
            }, {});
            return { total, maiorVenda: maior ? maior.produto : null, porCategoria };
          }
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-referencias',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'objetos-propriedades-e-metodos',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'A função que mudou o original',
    description: 'Passar um objeto para uma função não cria uma cópia dele.',
    instructions: ['Leia o código e escolha o que o console mostra.'],
    question: 'O que é exibido no console?',
    code: {
      language: 'javascript',
      code: c(`
        function aplicarDesconto(produto) {
          produto.preco = produto.preco * 0.9;
          return produto;
        }

        const original = { nome: "Fone", preco: 100 };
        const comDesconto = aplicarDesconto(original);

        console.log(original.preco, comDesconto === original);
      `),
    },
    options: [
      {
        id: 'a',
        text: '`100 false`',
        feedback:
          'A função recebe uma referência para o mesmo objeto, e não uma cópia. Ao alterar `produto.preco`, ela alterou `original`.',
      },
      {
        id: 'b',
        text: '`90 true`',
        feedback:
          'Correto. `produto` e `original` apontam para o mesmo objeto: a função o modificou e devolveu a mesma referência.',
      },
      {
        id: 'c',
        text: '`90 false`',
        feedback:
          'A função devolve o mesmo objeto que recebeu, então `comDesconto === original` é `true`.',
      },
      {
        id: 'd',
        text: '`100 true`',
        feedback: 'Se são o mesmo objeto, o preço visto por `original` também mudou para 90.',
      },
    ],
    correctOptionId: 'b',
    hints: [
      'Quantos objetos existem neste código? Conte quantas vezes aparece `{ ... }` criando um objeto.',
      '`===` entre objetos compara referências: é `true` só se as duas variáveis apontam para o mesmo objeto.',
    ],
    solution: {
      explanation: [
        'Objetos são passados por referência: a função pode alterar o objeto de quem a chamou.',
        'Para não surpreender quem usa a função, devolva um objeto novo: `return { ...produto, preco: produto.preco * 0.9 };`.',
      ],
    },
  },
  {
    id: 'javascript-intermediario-atualizar-sem-mutar',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'desestruturacao-e-operador-spread',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Atualizações que não estragam o histórico',
    description:
      'As funções abaixo funcionam, mas modificam a lista original e impedem o botão Desfazer. Reescreva-as para devolver dados novos.',
    instructions: [
      '`concluir(tarefas, id)` devolve um novo array em que a tarefa com aquele `id` tem `feita: true`.',
      '`renomear(tarefa, titulo)` devolve um novo objeto com o título trocado.',
      '`adicionarEtiqueta(tarefa, etiqueta)` devolve um novo objeto com a etiqueta no fim do array `etiquetas`.',
      'Nenhuma função pode modificar o que recebeu. Tarefas que não mudaram podem ser reaproveitadas.',
    ],
    hints: [
      'Para um objeto novo com uma propriedade alterada: `{ ...tarefa, titulo }`.',
      'Para um array novo com um item a mais: `[...tarefa.etiquetas, etiqueta]`.',
      'Para trocar um item de uma lista: `tarefas.map((t) => (t.id === id ? { ...t, feita: true } : t))`.',
    ],
    starter: {
      javascript: c(`
        function concluir(tarefas, id) {
          const tarefa = tarefas.find((t) => t.id === id);
          tarefa.feita = true;
          return tarefas;
        }

        function renomear(tarefa, titulo) {
          tarefa.titulo = titulo;
          return tarefa;
        }

        function adicionarEtiqueta(tarefa, etiqueta) {
          tarefa.etiquetas.push(etiqueta);
          return tarefa;
        }
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'concluir',
        kind: 'test',
        code: c(`
          const antes = [{ id: 1, feita: false }, { id: 2, feita: false }];
          const copia = JSON.stringify(antes);
          const depois = concluir(antes, 2);
          equal(depois, [{ id: 1, feita: false }, { id: 2, feita: true }], 'Resultado de concluir:');
          equal(JSON.stringify(antes), copia, 'concluir alterou a lista original.');
          assert(depois !== antes, 'concluir devolveu o mesmo array.');
          assert(depois[0] === antes[0], 'A tarefa que não mudou deveria ser reaproveitada.');
        `),
        description: 'concluir devolve um novo array e não altera o original',
        hint: 'Use `map` e crie um objeto novo só para a tarefa alterada.',
      },
      {
        id: 'renomear',
        kind: 'test',
        code: c(`
          const tarefa = { id: 1, titulo: 'Ler', etiquetas: [] };
          const nova = renomear(tarefa, 'Ler capítulo 2');
          equal(nova.titulo, 'Ler capítulo 2', 'Novo título:');
          equal(tarefa.titulo, 'Ler', 'Título da tarefa original:');
          assert(nova !== tarefa, 'renomear devolveu o mesmo objeto.');
        `),
        description: 'renomear devolve um objeto novo',
        hint: '`return { ...tarefa, titulo };`.',
      },
      {
        id: 'etiqueta',
        kind: 'test',
        code: c(`
          const tarefa = { id: 1, titulo: 'Ler', etiquetas: ['escola'] };
          const nova = adicionarEtiqueta(tarefa, 'urgente');
          equal(nova.etiquetas, ['escola', 'urgente'], 'Etiquetas novas:');
          equal(tarefa.etiquetas, ['escola'], 'Etiquetas da tarefa original:');
          assert(nova.etiquetas !== tarefa.etiquetas, 'O array de etiquetas é o mesmo nos dois objetos (cópia rasa).');
        `),
        description: 'adicionarEtiqueta não altera o array de etiquetas original',
        hint: 'O spread do objeto é raso: crie também um array novo para `etiquetas`.',
      },
    ],
    solution: {
      explanation: [
        'O spread cria cópias rasas: por isso o array `etiquetas` também precisa ser recriado.',
        'Quando nada é modificado, guardar as versões anteriores (para desfazer, por exemplo) é simples.',
      ],
      code: {
        javascript: c(`
          function concluir(tarefas, id) {
            return tarefas.map((t) => (t.id === id ? { ...t, feita: true } : t));
          }

          function renomear(tarefa, titulo) {
            return { ...tarefa, titulo };
          }

          function adicionarEtiqueta(tarefa, etiqueta) {
            return { ...tarefa, etiquetas: [...tarefa.etiquetas, etiqueta] };
          }
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-dom-ao-vivo',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'o-que-e-o-dom',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O DOM não é o arquivo HTML',
    description:
      'O DOM é uma estrutura viva, criada pelo navegador a partir do HTML e alterada pelos scripts.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    hints: [
      'Separe três coisas: o arquivo HTML no servidor, o DOM na memória do navegador e o que aparece na tela.',
      'Compare o "Exibir código-fonte" com a aba Elementos do DevTools depois de um script alterar a página.',
    ],
    statements: [
      {
        id: 'arquivo',
        text: 'Quando um script adiciona um elemento com appendChild, o arquivo HTML no servidor também é alterado.',
        answer: false,
        justification:
          'Falso. O script altera o DOM, que existe só na memória do navegador. Ao recarregar a página, o DOM é recriado a partir do arquivo original.',
        hint: 'O que acontece com a alteração quando você recarrega a página?',
      },
      {
        id: 'elementos',
        text: 'A aba Elementos do DevTools mostra o DOM atual, inclusive as alterações feitas por scripts.',
        answer: true,
        justification:
          'Verdadeiro. Já o "Exibir código-fonte" mostra o HTML recebido do servidor, sem as alterações.',
        hint: 'Qual das duas visões é atualizada enquanto a página funciona?',
      },
      {
        id: 'correcao',
        text: 'Se o HTML tiver uma tabela sem tbody, o DOM terá um tbody mesmo assim.',
        answer: true,
        justification:
          'Verdadeiro. O navegador completa e corrige a estrutura ao montar o DOM; por isso o DOM pode ser diferente do texto do arquivo.',
        hint: 'O navegador copia o HTML ao pé da letra ou interpreta e corrige a estrutura?',
      },
      {
        id: 'texto',
        text: 'element.children inclui os nós de texto entre as tags, como as quebras de linha.',
        answer: false,
        justification:
          'Falso. `children` só tem elementos. Quem inclui nós de texto (e comentários) é `childNodes`.',
        hint: 'Reveja a diferença entre `children` e `childNodes` na aula.',
      },
    ],
    solution: {
      explanation: [
        'O DOM é a árvore de objetos que o navegador monta a partir do HTML e que os scripts podem alterar.',
        'As alterações no DOM não voltam para o arquivo: elas valem até a página ser recarregada.',
      ],
    },
  },
  {
    id: 'javascript-intermediario-closest',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'selecionando-elementos',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Do botão até o cartão',
    description:
      'A partir de um elemento, `closest` sobe na árvore até o ancestral que corresponde a um seletor, e `querySelector` busca dentro dele.',
    instructions: [
      'A partir do botão, encontre o cartão que o contém.',
      'Marque esse cartão com a classe `marcado`.',
      'Busque o título `h2` dentro do cartão encontrado e mostre o texto no console.',
    ],
    hints: [
      'O método que procura o ancestral mais próximo é `closest`.',
      'O seletor do cartão é a classe: `.cartao`.',
      'Para buscar dentro de um elemento específico, chame `querySelector` nele, e não em `document`.',
    ],
    language: 'javascript',
    template: c(`
      const botao = document.querySelector("#excluir-2");
      const cartao = botao.{{metodo}}("{{seletor}}");
      cartao.classList.add("marcado");
      const titulo = cartao.{{busca}}("h2");
      console.log(titulo.textContent);
    `),
    blanks: [
      { id: 'metodo', label: 'Método que sobe até o ancestral', size: 8 },
      { id: 'seletor', label: 'Seletor do cartão', size: 8 },
      { id: 'busca', label: 'Método que busca dentro do cartão', size: 14 },
    ],
    context: {
      html: c(`
        <article class="cartao"><h2>Curso A</h2><button id="excluir-1">Excluir</button></article>
        <article class="cartao">
          <h2>Curso B</h2>
          <div class="acoes"><button id="excluir-2">Excluir</button></div>
        </article>
      `),
      css: '.marcado { outline: 2px solid #f59e0b; }\n',
    },
    environment: 'dom',
    checks: [
      {
        id: 'marcado',
        kind: 'test',
        code: c(`
          const marcados = document.querySelectorAll('.marcado');
          equal(marcados.length, 1, 'Quantidade de elementos marcados:');
          assert(marcados[0].matches('article.cartao') && marcados[0].contains(document.querySelector('#excluir-2')), 'O elemento marcado deveria ser o cartão do botão #excluir-2.');
        `),
        description: 'Só o cartão do botão é marcado',
        hint: '`closest(".cartao")` sobe do botão até o `article` (passando pela `div.acoes`).',
      },
      {
        id: 'titulo',
        kind: 'console',
        patterns: ['^Curso B$'],
        description: 'O console mostra o título do cartão: Curso B',
        hint: 'Use `cartao.querySelector("h2")` para buscar só dentro do cartão.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Se `closest` não encontrar o ancestral, ele devolve `null`; confira o seletor.',
      },
    ],
    solution: {
      explanation: [
        '`closest` começa no próprio elemento e sobe pelos ancestrais; `querySelector` desce a partir do elemento em que é chamado.',
        'Combinados, eles permitem encontrar dados relacionados sem depender de ids em cada cartão.',
      ],
    },
  },
  {
    id: 'javascript-intermediario-innerhtml-inseguro',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'criando-e-removendo-elementos',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'dificil',
    title: 'Comentários que viravam código',
    description:
      'A função usa `innerHTML +=` com o texto digitado pelo usuário. Isso permite injetar HTML na página e ainda recria todos os comentários anteriores. Corrija-a.',
    instructions: [
      'Reescreva `adicionarComentario(autor, texto)` sem `innerHTML`.',
      'Cada comentário é um `li` com um `strong` (o autor) seguido de ": " e o texto.',
      'O autor e o texto aparecem como texto, nunca como HTML.',
      'Os comentários já existentes não podem ser recriados (os mesmos elementos continuam na página).',
    ],
    hints: [
      'Crie os elementos com `document.createElement` e preencha com `textContent`.',
      '`li.append(strong, ": " + texto)` acrescenta um elemento e um texto de uma vez.',
      '`innerHTML +=` lê todo o HTML da lista, junta o novo trecho e recria tudo, o que apaga ouvintes de eventos dos itens antigos.',
    ],
    starter: {
      html: '<ul id="comentarios"></ul>\n',
      javascript: c(`
        function adicionarComentario(autor, texto) {
          const lista = document.querySelector("#comentarios");
          lista.innerHTML += \`<li><strong>\${autor}</strong>: \${texto}</li>\`;
        }

        adicionarComentario("Ana", "Ótima aula!");
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'estrutura',
        kind: 'test',
        code: c(`
          document.querySelector('#comentarios').replaceChildren();
          adicionarComentario('Bia', 'Gostei');
          const li = document.querySelector('#comentarios > li');
          assert(li, 'Nenhum li foi criado.');
          equal(li.querySelector('strong') && li.querySelector('strong').textContent, 'Bia', 'Autor em strong:');
          equal(li.textContent, 'Bia: Gostei', 'Texto do comentário:');
        `),
        description: 'Cada comentário é um li com o autor em strong',
        hint: 'Crie o `li`, crie o `strong` com o autor e acrescente ": " e o texto.',
      },
      {
        id: 'seguro',
        kind: 'test',
        code: c(`
          document.querySelector('#comentarios').replaceChildren();
          adicionarComentario('<em>X</em>', '<img src="x" onerror="window.invadido = true">');
          const lista = document.querySelector('#comentarios');
          assert(!lista.querySelector('img') && !lista.querySelector('em'), 'O texto do usuário foi interpretado como HTML.');
          assert(lista.textContent.includes('<img'), 'O texto do comentário deveria aparecer literalmente.');
        `),
        description: 'O texto do usuário não vira HTML',
        hint: 'Use `textContent` (ou `append` com texto): o navegador trata o conteúdo como texto puro.',
      },
      {
        id: 'preserva',
        kind: 'test',
        code: c(`
          document.querySelector('#comentarios').replaceChildren();
          adicionarComentario('Ana', 'Primeiro');
          const primeiro = document.querySelector('#comentarios > li');
          adicionarComentario('Caio', 'Segundo');
          assert(document.querySelector('#comentarios > li') === primeiro, 'O primeiro comentário foi recriado ao adicionar o segundo.');
          equal(document.querySelectorAll('#comentarios > li').length, 2, 'Quantidade de comentários:');
        `),
        description: 'Os comentários anteriores não são recriados',
        hint: 'Acrescente o novo `li` com `append` ou `appendChild`, sem reescrever a lista.',
      },
      {
        id: 'sem-innerhtml',
        kind: 'source',
        file: 'javascript',
        pattern: 'innerHTML',
        absent: true,
        description: 'A solução não usa innerHTML',
        hint: 'Troque `innerHTML` por `createElement`, `textContent` e `append`.',
      },
    ],
    solution: {
      explanation: [
        'Com `textContent` e `append`, o navegador nunca interpreta os dados como HTML: não há como injetar código.',
        'Acrescentar um elemento preserva os anteriores, com seus ouvintes de eventos e estados (como o foco).',
      ],
      code: {
        javascript: c(`
          function adicionarComentario(autor, texto) {
            const lista = document.querySelector("#comentarios");
            const li = document.createElement("li");
            const nome = document.createElement("strong");
            nome.textContent = autor;
            li.append(nome, ": " + texto);
            lista.append(li);
          }

          adicionarComentario("Ana", "Ótima aula!");
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-target-e-currenttarget',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'addeventlistener-e-o-objeto-de-evento',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Quem foi clicado?',
    description:
      '`event.target` é o elemento em que o evento aconteceu; `event.currentTarget` é o elemento cujo ouvinte está executando.',
    instructions: ['Leia o código e escolha o que o console mostra.'],
    question: 'O usuário clica sobre a palavra "Excluir" (o `span`). O que aparece no console?',
    code: {
      language: 'javascript',
      code: c(`
        // <ul id="lista"><li><button><span>Excluir</span></button></li></ul>
        document.querySelector("#lista").addEventListener("click", (event) => {
          console.log(event.target.tagName, event.currentTarget.tagName);
        });
      `),
    },
    options: [
      {
        id: 'a',
        text: '`BUTTON UL`',
        feedback:
          'O clique aconteceu no `span`, o elemento mais interno sob o ponteiro. É por isso que, na delegação, usamos `closest("button")` a partir do `target`.',
      },
      {
        id: 'b',
        text: '`SPAN UL`',
        feedback:
          'Correto. `target` é o elemento clicado (o `span`); `currentTarget` é o `ul`, onde o ouvinte foi registrado.',
      },
      {
        id: 'c',
        text: '`SPAN SPAN`',
        feedback:
          '`currentTarget` é sempre o elemento em que o ouvinte foi registrado, e não o que recebeu o clique.',
      },
      {
        id: 'd',
        text: 'Nada, porque o ouvinte está no `ul` e o clique foi no `span`.',
        feedback:
          'O evento de clique borbulha do `span` até o `ul`, passando pelo `button` e pelo `li`.',
      },
    ],
    correctOptionId: 'b',
    hints: [
      'Onde exatamente o ponteiro estava no momento do clique?',
      'O ouvinte foi registrado em qual elemento?',
    ],
    solution: {
      explanation: [
        '`target` muda conforme o ponto clicado; `currentTarget` é fixo: o elemento do ouvinte.',
        'Para descobrir o botão a partir de um clique em qualquer parte dele, use `event.target.closest("button")`.',
      ],
    },
  },
  {
    id: 'javascript-intermediario-atalho-de-teclado',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'eventos-de-mouse-e-teclado',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Atalho para abrir a ajuda',
    description:
      'Crie um atalho de teclado: a tecla "?" abre o painel de ajuda e Escape o fecha, sem atrapalhar quem está digitando.',
    instructions: [
      'Registre um ouvinte de `keydown` no `document`.',
      'Com a tecla "?", o painel `#ajuda` fica visível (`hidden = false`).',
      'Com "Escape", o painel volta a ficar oculto.',
      'Ignore o atalho quando o evento vier de um campo de texto (`input` ou `textarea`) ou quando Ctrl, Alt ou Meta estiverem pressionadas.',
      'Use `event.key`, e não `keyCode`.',
    ],
    hints: [
      'Compare `event.key === "?"` e `event.key === "Escape"`.',
      'Para saber se o evento veio de um campo: `event.target.closest("input, textarea")`.',
      'As teclas modificadoras aparecem em `event.ctrlKey`, `event.altKey` e `event.metaKey`.',
    ],
    starter: {
      html: c(`
        <label for="busca">Buscar</label>
        <input id="busca">
        <p>Pressione ? para ver os atalhos.</p>
        <section id="ajuda" hidden>
          <h2>Atalhos</h2>
          <p>?: abrir esta ajuda. Escape: fechar.</p>
        </section>
      `),
      javascript: c(`
        const ajuda = document.querySelector("#ajuda");

        // Registre o ouvinte de teclado aqui
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'abre',
        kind: 'test',
        code: c(`
          const ajuda = document.querySelector('#ajuda');
          ajuda.hidden = true;
          document.body.dispatchEvent(new KeyboardEvent('keydown', { key: '?', bubbles: true }));
          equal(ajuda.hidden, false, 'Depois de "?", o painel está oculto?');
        `),
        description: 'A tecla "?" abre o painel',
        hint: 'No ouvinte de `keydown`, quando `event.key === "?"`, faça `ajuda.hidden = false`.',
      },
      {
        id: 'fecha',
        kind: 'test',
        code: c(`
          const ajuda = document.querySelector('#ajuda');
          ajuda.hidden = false;
          document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
          equal(ajuda.hidden, true, 'Depois de Escape, o painel está oculto?');
        `),
        description: 'Escape fecha o painel',
        hint: 'Quando `event.key === "Escape"`, faça `ajuda.hidden = true`.',
      },
      {
        id: 'campos',
        kind: 'test',
        code: c(`
          const ajuda = document.querySelector('#ajuda');
          ajuda.hidden = true;
          document.querySelector('#busca').dispatchEvent(new KeyboardEvent('keydown', { key: '?', bubbles: true }));
          equal(ajuda.hidden, true, 'Digitar "?" na busca abriu o painel:');
        `),
        description: 'Digitar "?" em um campo não abre o painel',
        hint: 'No início do ouvinte: `if (event.target.closest("input, textarea")) return;`.',
      },
      {
        id: 'modificadores',
        kind: 'test',
        code: c(`
          const ajuda = document.querySelector('#ajuda');
          ajuda.hidden = true;
          document.body.dispatchEvent(new KeyboardEvent('keydown', { key: '?', ctrlKey: true, bubbles: true }));
          equal(ajuda.hidden, true, 'Ctrl + "?" abriu o painel:');
        `),
        description: 'Combinações com Ctrl, Alt ou Meta são ignoradas',
        hint: '`if (event.ctrlKey || event.altKey || event.metaKey) return;`.',
      },
      {
        id: 'key',
        kind: 'source',
        file: 'javascript',
        pattern: 'keyCode|which',
        absent: true,
        description: 'A solução usa event.key',
        hint: '`keyCode` é obsoleto e depende do layout do teclado; use `event.key`.',
      },
    ],
    solution: {
      explanation: [
        'Ouvir no `document` captura as teclas de toda a página, já que `keydown` borbulha.',
        'Ignorar campos de texto e teclas modificadoras evita que o atalho atrapalhe a digitação e os atalhos do navegador.',
      ],
      code: {
        javascript: c(`
          const ajuda = document.querySelector("#ajuda");

          document.addEventListener("keydown", (event) => {
            if (event.ctrlKey || event.altKey || event.metaKey) return;
            if (event.target.closest("input, textarea")) return;
            if (event.key === "?") ajuda.hidden = false;
            if (event.key === "Escape") ajuda.hidden = true;
          });
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-formdata',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'formularios-submit-input-e-validacao',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Lendo um formulário com FormData',
    description:
      'Em vez de ler campo por campo, use `FormData` para transformar o formulário em um objeto e mostrar um resumo da inscrição.',
    instructions: [
      'Complete `lerInscricao(form)`: devolva `{ nome, email, oficinas }`, em que `oficinas` é um array com os valores marcados.',
      'Remova espaços extras do nome com `trim`.',
      'No evento `submit`, impeça o envio, leia a inscrição e mostre em `#resumo` o texto "Nome: oficina1, oficina2".',
    ],
    hints: [
      '`new FormData(form)` lê todos os campos com `name`.',
      '`dados.get("nome")` devolve um valor; `dados.getAll("oficinas")` devolve todos os valores marcados.',
      'No `submit`, comece com `event.preventDefault()`.',
    ],
    starter: {
      html: c(`
        <form id="inscricao">
          <label for="nome">Nome</label>
          <input id="nome" name="nome" required>
          <label for="email">E-mail</label>
          <input id="email" name="email" type="email" required>
          <fieldset>
            <legend>Oficinas</legend>
            <label><input type="checkbox" name="oficinas" value="robotica"> Robótica</label>
            <label><input type="checkbox" name="oficinas" value="sites"> Sites</label>
            <label><input type="checkbox" name="oficinas" value="jogos"> Jogos</label>
          </fieldset>
          <button type="submit">Inscrever</button>
        </form>
        <p id="resumo" aria-live="polite"></p>
      `),
      javascript: c(`
        const form = document.querySelector("#inscricao");

        function lerInscricao(form) {
          // Use FormData
        }

        // Trate o evento submit aqui
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'ler',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#inscricao');
          form.nome.value = '  Lia  ';
          form.email.value = 'lia@exemplo.com';
          for (const caixa of form.querySelectorAll('[name=oficinas]')) caixa.checked = caixa.value !== 'sites';
          equal(lerInscricao(form), { nome: 'Lia', email: 'lia@exemplo.com', oficinas: ['robotica', 'jogos'] }, 'Inscrição lida:');
        `),
        description: 'lerInscricao devolve nome, e-mail e a lista de oficinas',
        hint: 'Monte o objeto com `dados.get("nome").trim()`, `dados.get("email")` e `dados.getAll("oficinas")`.',
      },
      {
        id: 'nenhuma',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#inscricao');
          for (const caixa of form.querySelectorAll('[name=oficinas]')) caixa.checked = false;
          equal(lerInscricao(form).oficinas, [], 'Oficinas sem nenhuma marcada:');
        `),
        description: 'Sem oficinas marcadas, a lista fica vazia',
        hint: '`getAll` devolve `[]` quando nenhuma caixa está marcada.',
      },
      {
        id: 'submit',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#inscricao');
          form.nome.value = 'Rui';
          form.email.value = 'rui@exemplo.com';
          for (const caixa of form.querySelectorAll('[name=oficinas]')) caixa.checked = caixa.value === 'sites';
          const evento = new SubmitEvent('submit', { bubbles: true, cancelable: true });
          form.dispatchEvent(evento);
          assert(evento.defaultPrevented, 'O envio não foi impedido com preventDefault.');
          equal(document.querySelector('#resumo').textContent.trim(), 'Rui: sites', 'Resumo exibido:');
        `),
        description: 'O submit é tratado e o resumo é exibido',
        hint: 'No ouvinte: `event.preventDefault()`, depois `resumo.textContent = nome + ": " + oficinas.join(", ")`.',
      },
    ],
    solution: {
      explanation: [
        '`FormData` lê o formulário pelos atributos `name`, inclusive grupos de caixas de seleção com `getAll`.',
        'Tratar o `submit` (e não o clique no botão) também cobre o envio pela tecla Enter.',
      ],
      code: {
        javascript: c(`
          const form = document.querySelector("#inscricao");

          function lerInscricao(form) {
            const dados = new FormData(form);
            return {
              nome: dados.get("nome").trim(),
              email: dados.get("email"),
              oficinas: dados.getAll("oficinas"),
            };
          }

          form.addEventListener("submit", (event) => {
            event.preventDefault();
            const { nome, oficinas } = lerInscricao(form);
            document.querySelector("#resumo").textContent = nome + ": " + oficinas.join(", ");
          });
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-delegacao',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'propagacao-e-delegacao-de-eventos',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Um ouvinte para a lista inteira',
    description:
      'Os botões "Remover" só funcionam nos itens que existiam quando a página abriu. Modifique o código para usar delegação de eventos.',
    instructions: [
      'Retire o laço que registra um ouvinte em cada botão.',
      'Registre um único ouvinte de clique no `#lista`.',
      'Descubra o botão clicado com `closest("[data-acao=remover]")` e remova o `li` correspondente.',
      'Itens adicionados depois (com `adicionar`) também devem poder ser removidos.',
    ],
    hints: [
      'O clique em um botão borbulha até a lista: um ouvinte no `ul` recebe os cliques de todos os itens.',
      'Se o clique não foi em um botão de remover, `closest` devolve `null`: saia da função nesse caso.',
      'A partir do botão, `botao.closest("li").remove()` remove o item.',
    ],
    starter: {
      html: c(`
        <ul id="lista">
          <li>HTML <button type="button" data-acao="remover">Remover</button></li>
          <li>CSS <button type="button" data-acao="remover">Remover</button></li>
        </ul>
      `),
      javascript: c(`
        const lista = document.querySelector("#lista");

        function adicionar(texto) {
          const li = document.createElement("li");
          const botao = document.createElement("button");
          botao.type = "button";
          botao.dataset.acao = "remover";
          botao.textContent = "Remover";
          li.append(texto + " ", botao);
          lista.append(li);
        }

        for (const botao of document.querySelectorAll("[data-acao=remover]")) {
          botao.addEventListener("click", () => botao.closest("li").remove());
        }

        adicionar("JavaScript");
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'existente',
        kind: 'test',
        code: c(`
          const lista = document.querySelector('#lista');
          const antes = lista.children.length;
          lista.querySelector('[data-acao=remover]').click();
          equal(lista.children.length, antes - 1, 'Itens depois de remover o primeiro:');
        `),
        description: 'Os itens iniciais podem ser removidos',
        hint: 'O ouvinte da lista deve tratar cliques em qualquer botão `[data-acao=remover]`.',
      },
      {
        id: 'novos',
        kind: 'test',
        code: c(`
          const lista = document.querySelector('#lista');
          adicionar('Acessibilidade');
          const novo = lista.lastElementChild;
          novo.querySelector('button').click();
          assert(!novo.isConnected, 'O item adicionado depois não foi removido.');
        `),
        description: 'Itens adicionados depois também podem ser removidos',
        hint: 'Com um único ouvinte no `#lista`, botões criados depois funcionam automaticamente.',
      },
      {
        id: 'outros-cliques',
        kind: 'test',
        code: c(`
          const lista = document.querySelector('#lista');
          adicionar('Grid');
          const antes = lista.children.length;
          lista.lastElementChild.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          equal(lista.children.length, antes, 'Clicar no texto do item removeu algo:');
        `),
        description: 'Cliques fora dos botões não removem nada',
        hint: 'Saia do ouvinte quando `event.target.closest("[data-acao=remover]")` for `null`.',
      },
      {
        id: 'delegacao',
        kind: 'source',
        file: 'javascript',
        pattern: 'closest\\(',
        description: 'A solução usa closest para identificar o botão',
        hint: 'Use `event.target.closest("[data-acao=remover]")`.',
      },
    ],
    solution: {
      explanation: [
        'Na delegação, um único ouvinte no contêiner trata os eventos de todos os filhos, inclusive os criados depois.',
        '`closest` encontra o botão mesmo que o clique aconteça em um elemento dentro dele, como um ícone.',
      ],
      code: {
        javascript: c(`
          const lista = document.querySelector("#lista");

          function adicionar(texto) {
            const li = document.createElement("li");
            const botao = document.createElement("button");
            botao.type = "button";
            botao.dataset.acao = "remover";
            botao.textContent = "Remover";
            li.append(texto + " ", botao);
            lista.append(li);
          }

          lista.addEventListener("click", (event) => {
            const botao = event.target.closest("[data-acao=remover]");
            if (!botao) return;
            botao.closest("li").remove();
          });

          adicionar("JavaScript");
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-carregar-com-seguranca',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'persistencia-com-localstorage-e-json',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'dificil',
    title: 'Preferências que não quebram a página',
    description:
      'A função lê as preferências salvas, mas quebra a página se o valor estiver ausente, corrompido ou em um formato antigo. Corrija-a.',
    instructions: [
      'Se não houver nada salvo em `"preferencias"`, devolva uma cópia de `PADRAO`.',
      'Se o JSON for inválido, devolva o padrão e registre o problema com `console.warn` (sem lançar erro).',
      'Se o valor salvo não for um objeto (por exemplo, um array ou um número), devolva o padrão.',
      'Se for um objeto, complete as propriedades que faltarem com as do padrão.',
    ],
    hints: [
      '`localStorage.getItem` devolve `null` quando a chave não existe.',
      'Envolva o `JSON.parse` em `try...catch`.',
      'Para completar o que falta: `{ ...PADRAO, ...dados }`. Para descartar arrays: `Array.isArray(dados)`.',
    ],
    starter: {
      html: '<p>Abra o console para ver as preferências carregadas.</p>\n',
      javascript: c(`
        const PADRAO = { tema: "claro", fonte: 16 };

        function carregarPreferencias() {
          const dados = JSON.parse(localStorage.getItem("preferencias"));
          return dados;
        }

        console.log(carregarPreferencias());
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'ausente',
        kind: 'test',
        code: c(`
          localStorage.removeItem('preferencias');
          equal(carregarPreferencias(), { tema: 'claro', fonte: 16 }, 'Sem dados salvos:');
        `),
        description: 'Sem dados salvos, devolve o padrão',
        hint: 'Verifique se `getItem` devolveu `null` antes de converter.',
      },
      {
        id: 'corrompido',
        kind: 'test',
        code: c(`
          localStorage.setItem('preferencias', '{tema: escuro');
          let resultado;
          try { resultado = carregarPreferencias(); } catch (e) { throw new Error('A função lançou um erro com JSON inválido: ' + e.message); }
          equal(resultado, { tema: 'claro', fonte: 16 }, 'Com JSON inválido:');
        `),
        description: 'Com JSON inválido, devolve o padrão sem lançar erro',
        hint: 'Use `try { JSON.parse(...) } catch (erro) { console.warn(...); return { ...PADRAO }; }`.',
      },
      {
        id: 'formato',
        kind: 'test',
        code: c(`
          localStorage.setItem('preferencias', '["escuro"]');
          equal(carregarPreferencias(), { tema: 'claro', fonte: 16 }, 'Com um array salvo:');
          localStorage.setItem('preferencias', '42');
          equal(carregarPreferencias(), { tema: 'claro', fonte: 16 }, 'Com um número salvo:');
        `),
        description: 'Valores que não são objetos são descartados',
        hint: 'Aceite só objetos: `typeof dados === "object" && dados !== null && !Array.isArray(dados)`.',
      },
      {
        id: 'completa',
        kind: 'test',
        code: c(`
          localStorage.setItem('preferencias', '{"tema":"escuro"}');
          equal(carregarPreferencias(), { tema: 'escuro', fonte: 16 }, 'Com dados de uma versão antiga:');
          localStorage.removeItem('preferencias');
        `),
        description: 'Propriedades que faltam são completadas com o padrão',
        hint: 'Combine com spread: `{ ...PADRAO, ...dados }`.',
      },
      {
        id: 'padrao-intacto',
        kind: 'test',
        code: c(`
          localStorage.removeItem('preferencias');
          const resultado = carregarPreferencias();
          resultado.tema = 'alterado';
          equal(carregarPreferencias().tema, 'claro', 'O objeto PADRAO foi alterado por quem usou o resultado:');
        `),
        description: 'O objeto PADRAO nunca é devolvido diretamente',
        hint: 'Devolva uma cópia: `{ ...PADRAO }`.',
      },
    ],
    solution: {
      explanation: [
        'Dados guardados no navegador podem estar ausentes, corrompidos ou em um formato antigo: trate-os como dados externos.',
        'Com um valor padrão e o spread, a aplicação sempre abre, e os dados antigos continuam aproveitados.',
      ],
      code: {
        javascript: c(`
          const PADRAO = { tema: "claro", fonte: 16 };

          function carregarPreferencias() {
            const texto = localStorage.getItem("preferencias");
            if (texto === null) return { ...PADRAO };
            let dados;
            try {
              dados = JSON.parse(texto);
            } catch (erro) {
              console.warn("Preferências corrompidas; usando o padrão.", erro.message);
              return { ...PADRAO };
            }
            if (typeof dados !== "object" || dados === null || Array.isArray(dados)) {
              return { ...PADRAO };
            }
            return { ...PADRAO, ...dados };
          }

          console.log(carregarPreferencias());
        `),
      },
    },
  },
  // ---------------------------------------------------------------------------
  // Exercícios complementares (Etapa 11, H1)
  // ---------------------------------------------------------------------------
  {
    id: 'javascript-intermediario-parar-no-primeiro',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'percorrendo-arrays-com-for-of-e-foreach',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Parar no primeiro resultado',
    description:
      'A função encontra o primeiro curso com nota abaixo do limite, mas usa `forEach`, que não pode ser interrompido: ela continua percorrendo a lista depois de achar a resposta. Modifique-a para parar no primeiro resultado.',
    instructions: [
      'Reescreva o laço com `for...of` e `entries()`, para ter o índice e o item.',
      'Retorne assim que encontrar o resultado (ou use `break`); os itens seguintes não devem ser lidos.',
      'O retorno continua o mesmo: `"CSS (posição 2)"` para o exemplo, ou `null` se nenhuma nota estiver abaixo do limite.',
    ],
    hints: [
      '`forEach` chama a função para todos os itens; `return` dentro dela só encerra aquela chamada, e `break` não é permitido.',
      '`for (const [indice, item] of notas.entries())` percorre pares de índice e valor.',
      'Dentro do `for...of`, um `return` encerra a função inteira, e o laço para ali.',
    ],
    starter: {
      javascript: c(`
        const notas = [
          { curso: "HTML", nota: 9 },
          { curso: "CSS", nota: 6 },
          { curso: "JavaScript", nota: 5 },
        ];

        function primeiraAbaixo(lista, limite) {
          let resposta = null;
          lista.forEach((item, indice) => {
            if (item.nota < limite && resposta === null) {
              resposta = item.curso + " (posição " + (indice + 1) + ")";
            }
          });
          return resposta;
        }

        console.log(primeiraAbaixo(notas, 7));
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'resultado',
        kind: 'test',
        code: c(`
          const lista = [{ curso: 'HTML', nota: 9 }, { curso: 'CSS', nota: 6 }, { curso: 'JavaScript', nota: 5 }];
          equal(primeiraAbaixo(lista, 7), 'CSS (posição 2)', 'primeiraAbaixo(notas, 7):');
          equal(primeiraAbaixo(lista, 5), null, 'primeiraAbaixo(notas, 5):');
          equal(primeiraAbaixo([], 7), null, 'primeiraAbaixo([], 7):');
        `),
        description: 'O resultado continua correto',
        hint: 'Retorne `item.curso + " (posição " + (indice + 1) + ")"` ao encontrar, e `null` depois do laço.',
      },
      {
        id: 'para-cedo',
        kind: 'test',
        code: c(`
          const lidos = [];
          const item = (curso, nota) => ({ curso, get nota() { lidos.push(curso); return nota; } });
          primeiraAbaixo([item('HTML', 9), item('CSS', 6), item('JavaScript', 5), item('Git', 4)], 7);
          equal(lidos, ['HTML', 'CSS'], 'Notas lidas até a resposta:');
        `),
        description: 'O laço para no primeiro resultado',
        hint: 'Com `for...of`, use `return` (ou `break`) assim que encontrar a nota abaixo do limite.',
      },
      {
        id: 'for-of',
        kind: 'source',
        file: 'javascript',
        pattern:
          'for\\s*\\(\\s*const\\s*\\[\\s*\\w+\\s*,\\s*\\w+\\s*\\]\\s*of\\s+\\w+\\.entries\\(\\)',
        description: 'O laço usa for...of com entries()',
        hint: '`for (const [indice, item] of lista.entries()) { ... }`.',
      },
      {
        id: 'sem-foreach',
        kind: 'source',
        file: 'javascript',
        pattern: '\\.forEach\\(',
        absent: true,
        description: 'A função não usa mais forEach',
        hint: 'Substitua o `forEach` pelo `for...of`.',
      },
    ],
    solution: {
      explanation: [
        '`forEach` é ótimo quando cada item precisa ser processado. Para parar cedo, `for...of` permite `break` e `return`.',
        'Para esse caso também existe `findIndex`, que para no primeiro item que satisfaz a condição. O `for...of` é a escolha quando o laço precisa fazer mais de uma coisa.',
      ],
      code: {
        javascript: c(`
          const notas = [
            { curso: "HTML", nota: 9 },
            { curso: "CSS", nota: 6 },
            { curso: "JavaScript", nota: 5 },
          ];

          function primeiraAbaixo(lista, limite) {
            for (const [indice, item] of lista.entries()) {
              if (item.nota < limite) {
                return item.curso + " (posição " + (indice + 1) + ")";
              }
            }
            return null;
          }

          console.log(primeiraAbaixo(notas, 7));
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-texto-seguro',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'alterando-textos-atributos-e-classes',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'O comentário que virou código',
    description:
      'A página exibe um comentário enviado por uma pessoa. O texto contém uma tag `<img>` com um atributo `onerror`, e o código o insere com `innerHTML`: o navegador cria a imagem e executa o atributo. Além disso, a classe `destacado` apaga a classe original. Corrija.',
    instructions: [
      'Mostre o nome do autor em um `<strong>` e o texto do comentário como texto, usando `textContent` (nunca `innerHTML` com dados de fora).',
      'O texto deve aparecer exatamente como foi escrito, inclusive com os sinais de `<` e `>`.',
      'Acrescente a classe `destacado` sem remover a classe `comentario`.',
    ],
    hints: [
      '`innerHTML` interpreta o texto como HTML: tags viram elementos, e atributos como `onerror` podem executar código. `textContent` mostra os caracteres como texto.',
      'Crie o `<strong>` com `document.createElement`, preencha com `textContent` e use `append` para acrescentá-lo, junto com o texto.',
      '`className = "destacado"` substitui todas as classes; `classList.add("destacado")` acrescenta uma.',
    ],
    starter: {
      html: '<p id="comentario" class="comentario"></p>\n',
      css: '.comentario { padding: 0.5rem; }\n.destacado { background: #fef9c3; }\n',
      javascript: c(`
        const comentario = {
          autor: "Ana",
          texto: 'Ótima aula! <img src="x" onerror="document.body.dataset.invadido = 1">',
          destaque: true,
        };

        const caixa = document.querySelector("#comentario");
        caixa.innerHTML = "<strong>" + comentario.autor + "</strong>: " + comentario.texto;
        if (comentario.destaque) {
          caixa.className = "destacado";
        }
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'sem-html',
        kind: 'test',
        code: c(`
          const caixa = document.querySelector('#comentario');
          equal(caixa.querySelectorAll('img').length, 0, 'Imagens criadas dentro do comentário:');
          equal(document.body.dataset.invadido, undefined, 'Atributo criado pelo onerror no body:');
        `),
        description: 'O texto do comentário não vira HTML',
        hint: 'Troque `innerHTML` por `textContent` (ou crie os nós com `createElement` e `append`).',
      },
      {
        id: 'texto',
        kind: 'test',
        code: c(`
          const caixa = document.querySelector('#comentario');
          equal(caixa.querySelector('strong')?.textContent, 'Ana', 'Autor em <strong>:');
          equal(caixa.textContent, 'Ana: Ótima aula! <img src="x" onerror="document.body.dataset.invadido = 1">', 'Texto exibido:');
        `),
        description: 'Autor em destaque e texto exatamente como foi escrito',
        hint: '`const nome = document.createElement("strong"); nome.textContent = comentario.autor; caixa.append(nome, ": " + comentario.texto);`.',
      },
      {
        id: 'classes',
        kind: 'test',
        code: c(`
          const classes = [...document.querySelector('#comentario').classList].sort();
          equal(classes, ['comentario', 'destacado'], 'Classes do comentário:');
        `),
        description: 'A classe destacado é acrescentada sem perder a original',
        hint: 'Use `caixa.classList.add("destacado")`.',
      },
      {
        id: 'sem-innerhtml',
        kind: 'source',
        file: 'javascript',
        pattern: '\\.innerHTML\\s*=',
        absent: true,
        description: 'O código não usa innerHTML',
        hint: 'Com dados de fora (formulários, APIs, URL), use `textContent` ou crie os elementos.',
      },
    ],
    solution: {
      explanation: [
        'Com `innerHTML`, qualquer HTML no dado vira parte da página. Aqui, o `onerror` da imagem roda código com os mesmos poderes da página: é um ataque de XSS.',
        '`textContent` e `append` com strings tratam o dado como texto. `classList.add` preserva as classes existentes.',
      ],
      code: {
        javascript: c(`
          const comentario = {
            autor: "Ana",
            texto: 'Ótima aula! <img src="x" onerror="document.body.dataset.invadido = 1">',
            destaque: true,
          };

          const caixa = document.querySelector("#comentario");
          const nome = document.createElement("strong");
          nome.textContent = comentario.autor;
          caixa.append(nome, ": " + comentario.texto);
          if (comentario.destaque) {
            caixa.classList.add("destacado");
          }
        `),
      },
    },
  },
];
