import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';
import { EXERCISES_M1_M3 } from './javascript-intermediario.m1-3.exercises';
import { EXERCISES_M4_M5 } from './javascript-intermediario.m4-5.exercises';

const course = 'javascript-intermediario';

export const EXERCISES: readonly Exercise[] = [
  {
    id: 'javascript-intermediario-nomes-aprovados',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'metodos-map-filter-find-e-reduce',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Filtrando e transformando com filter e map',
    description:
      'filter seleciona itens e map transforma cada item, sem alterar o array original. Combine os dois para obter os nomes dos alunos aprovados.',
    instructions: [
      'Complete a função `nomesAprovados(alunos)`.',
      'Cada aluno é um objeto `{ nome, nota }`.',
      'Retorne um novo array apenas com os nomes de quem tem nota maior ou igual a 7, na ordem original.',
      'Não modifique o array recebido.',
    ],
    hints: [
      'Encadeie: `alunos.filter(...).map(...)`.',
      'O filter recebe uma função que retorna true para manter o item: `aluno => aluno.nota >= 7`.',
    ],
    starter: {
      javascript: c(`
        function nomesAprovados(alunos) {
          // Use filter e map
        }

        // Exemplo para testar:
        const turma = [
          { nome: "Ana", nota: 8 },
          { nome: "Bruno", nota: 5 },
          { nome: "Carla", nota: 7 },
        ];
        console.log(nomesAprovados(turma));
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'resultado',
        kind: 'test',
        code: c(`
          const alunos = [
            { nome: 'Ana', nota: 8 },
            { nome: 'Bruno', nota: 5 },
            { nome: 'Carla', nota: 7 },
          ];
          equal(nomesAprovados(alunos), ['Ana', 'Carla'], 'Resultado:');
        `),
        description: 'Retorna os nomes de quem tirou 7 ou mais',
        hint: 'Primeiro filtre por nota (>= 7, incluindo o 7), depois transforme cada aluno no seu nome.',
      },
      {
        id: 'outros-dados',
        kind: 'test',
        code: c(`
          equal(nomesAprovados([{ nome: 'Davi', nota: 9.5 }, { nome: 'Eva', nota: 6.9 }]), ['Davi'], 'Outra turma:');
          equal(nomesAprovados([]), [], 'Turma vazia:');
        `),
        description: 'Funciona com outros dados, inclusive uma lista vazia',
        hint: 'A função não pode depender da turma de exemplo: use o parâmetro `alunos`.',
      },
      {
        id: 'sem-mutacao',
        kind: 'test',
        code: c(`
          const alunos = [{ nome: 'Ana', nota: 8 }, { nome: 'Bruno', nota: 5 }];
          const copia = JSON.stringify(alunos);
          const resultado = nomesAprovados(alunos);
          equal(JSON.stringify(alunos), copia, 'O array original foi alterado.');
          assert(resultado !== alunos, 'A função devolveu o próprio array recebido.');
        `),
        description: 'O array original não é modificado',
        hint: 'filter e map já criam arrays novos. Evite `splice`, `push` no original ou alterar os objetos.',
      },
      {
        id: 'usa-metodos',
        kind: 'source',
        file: 'javascript',
        pattern: '\\.filter\\s*\\([\\s\\S]*\\.map\\s*\\(|\\.map\\s*\\([\\s\\S]*\\.filter\\s*\\(',
        description: 'A solução usa filter e map',
        hint: 'O objetivo é praticar os métodos de array: use `filter` para selecionar e `map` para transformar.',
      },
    ],
    solution: {
      explanation: [
        '`filter` devolve um novo array só com os itens aprovados; `map` transforma cada um no seu nome.',
        'Nenhum dos dois altera o array original, o que torna o código previsível.',
      ],
      code: {
        javascript: c(`
          function nomesAprovados(alunos) {
            return alunos
              .filter((aluno) => aluno.nota >= 7)
              .map((aluno) => aluno.nome);
          }
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-renderizar-tarefas',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'renderizando-listas-a-partir-de-dados',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: renderizar uma lista de tarefas',
    description:
      'Interfaces dinâmicas são geradas a partir de dados. Escreva uma função que transforma um array de tarefas em itens de lista na página.',
    instructions: [
      'Complete `renderizarTarefas(tarefas)`, em que cada tarefa é `{ titulo, concluida }`.',
      'Para cada tarefa, crie um `li` dentro de `#lista` com o título como texto.',
      'Tarefas concluídas recebem a classe `concluida`.',
      'Chamar a função de novo substitui a lista anterior (sem duplicar itens).',
      'Exiba o título como texto, nunca como HTML: um título como `<b>oi</b>` deve aparecer literalmente.',
    ],
    hints: [
      'Use `document.createElement("li")`, `textContent` e `appendChild`.',
      'Para limpar a lista antes de renderizar: `lista.replaceChildren()` ou `lista.textContent = ""`.',
      '`classList.toggle("concluida", tarefa.concluida)` adiciona a classe só quando o valor é true.',
    ],
    starter: {
      html: c(`
        <h1>Minhas tarefas</h1>
        <ul id="lista"></ul>
      `),
      css: c(`
        body { font-family: system-ui, sans-serif; background: #080d18; color: #f8fafc; }
        .concluida { text-decoration: line-through; color: #94a3b8; }
      `),
      javascript: c(`
        function renderizarTarefas(tarefas) {
          const lista = document.querySelector("#lista");
          // Crie um li para cada tarefa
        }

        renderizarTarefas([
          { titulo: "Estudar o DOM", concluida: true },
          { titulo: "Fazer o desafio", concluida: false },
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
          renderizarTarefas([{ titulo: 'Ler', concluida: false }, { titulo: 'Escrever', concluida: false }, { titulo: 'Revisar', concluida: true }]);
          const itens = document.querySelectorAll('#lista > li');
          equal(itens.length, 3, 'Quantidade de li:');
          equal(Array.from(itens).map((li) => li.textContent.trim()), ['Ler', 'Escrever', 'Revisar'], 'Textos:');
        `),
        description: 'Cria um li com o título de cada tarefa, na ordem',
        hint: 'Percorra o array com `for...of` ou `forEach` e anexe cada `li` à lista.',
      },
      {
        id: 'classe',
        kind: 'test',
        code: c(`
          renderizarTarefas([{ titulo: 'A', concluida: true }, { titulo: 'B', concluida: false }]);
          const itens = document.querySelectorAll('#lista > li');
          assert(itens[0].classList.contains('concluida'), 'A tarefa concluída não recebeu a classe concluida.');
          assert(!itens[1].classList.contains('concluida'), 'A tarefa pendente recebeu a classe concluida.');
        `),
        description: 'Somente tarefas concluídas recebem a classe concluida',
        hint: 'Adicione a classe condicionalmente: `if (tarefa.concluida) li.classList.add("concluida");`.',
      },
      {
        id: 'substitui',
        kind: 'test',
        code: c(`
          renderizarTarefas([{ titulo: 'Um', concluida: false }, { titulo: 'Dois', concluida: false }]);
          renderizarTarefas([{ titulo: 'Só esta', concluida: false }]);
          const itens = document.querySelectorAll('#lista > li');
          equal(itens.length, 1, 'Depois de renderizar duas vezes, a quantidade de li é:');
          renderizarTarefas([]);
          equal(document.querySelectorAll('#lista > li').length, 0, 'Com uma lista vazia, a quantidade de li é:');
        `),
        description: 'Renderizar de novo substitui a lista anterior',
        hint: 'Limpe a lista no início da função, antes de criar os novos itens.',
      },
      {
        id: 'texto-seguro',
        kind: 'test',
        code: c(`
          renderizarTarefas([{ titulo: '<b>oi</b>', concluida: false }]);
          const li = document.querySelector('#lista > li');
          equal(li.textContent, '<b>oi</b>', 'Texto exibido:');
          assert(!li.querySelector('b'), 'O título foi interpretado como HTML.');
        `),
        description: 'O título é exibido como texto, não como HTML',
        hint: 'Use `textContent` em vez de `innerHTML`: assim, dados vindos de usuários não viram código na página.',
      },
      {
        id: 'sem-erros',
        kind: 'no-errors',
        description: 'O código executa sem erros',
        hint: 'Confira o seletor `#lista` e os nomes das propriedades `titulo` e `concluida`.',
      },
    ],
    solution: {
      explanation: [
        'A função limpa a lista e recria os itens a partir dos dados: a página sempre reflete o array atual.',
        '`textContent` trata o título como texto puro, evitando injeção de HTML.',
      ],
      code: {
        javascript: c(`
          function renderizarTarefas(tarefas) {
            const lista = document.querySelector("#lista");
            lista.replaceChildren();
            for (const tarefa of tarefas) {
              const li = document.createElement("li");
              li.textContent = tarefa.titulo;
              li.classList.toggle("concluida", tarefa.concluida);
              lista.appendChild(li);
            }
          }
        `),
      },
    },
  },
  ...EXERCISES_M1_M3,
  ...EXERCISES_M4_M5,
];
