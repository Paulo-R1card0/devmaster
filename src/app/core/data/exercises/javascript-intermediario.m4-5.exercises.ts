import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// JavaScript Intermediário: exercícios dos módulos 4 e 5 produzidos na Etapa 10.
// Os exercícios com rede usam a API simulada do laboratório, que só existe
// dentro do sandbox (https://api.devmaster.example).

const course = 'javascript-intermediario';

export const EXERCISES_M4_M5: readonly Exercise[] = [
  {
    id: 'javascript-intermediario-ordem-de-execucao',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'codigo-sincrono-e-assincrono',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Em que ordem as mensagens aparecem?',
    description:
      'O código síncrono termina antes de qualquer callback assíncrono, e promises resolvidas têm prioridade sobre timers.',
    instructions: ['Leia o código e escolha a ordem das mensagens no console.'],
    question: 'Qual é a ordem das mensagens?',
    code: {
      language: 'javascript',
      code: c(`
        console.log("A");
        setTimeout(() => console.log("B"), 0);
        Promise.resolve().then(() => console.log("C"));
        console.log("D");
      `),
    },
    options: [
      {
        id: 'a',
        text: 'A, B, C, D',
        feedback:
          'Essa seria a ordem se tudo fosse síncrono. `setTimeout` e `then` agendam funções para depois que o código atual terminar.',
      },
      {
        id: 'b',
        text: 'A, D, B, C',
        feedback:
          'O código síncrono vem primeiro (A, D), mas os callbacks de promises (microtarefas) executam antes dos timers, mesmo com 0 ms.',
      },
      {
        id: 'c',
        text: 'A, D, C, B',
        feedback:
          'Correto. Primeiro todo o código síncrono (A, D), depois as microtarefas das promises (C) e só então o timer (B).',
      },
      {
        id: 'd',
        text: 'A, C, D, B',
        feedback:
          'Mesmo uma promise já resolvida executa o `then` só depois que o código síncrono atual termina.',
      },
    ],
    correctOptionId: 'c',
    hints: [
      'Separe as linhas em dois grupos: as que executam agora e as que só agendam uma função.',
      'Entre as funções agendadas, as de promises (microtarefas) vêm antes das de `setTimeout`.',
    ],
    solution: {
      explanation: [
        'O código síncrono sempre termina primeiro. Depois executam as microtarefas (promises) e, por fim, as tarefas como timers.',
        '`setTimeout(..., 0)` não significa "agora": significa "assim que possível, depois do que já está na fila".',
      ],
    },
  },
  {
    id: 'javascript-intermediario-promessa-com-tempo',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'callbacks-e-promises',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Transformando setTimeout em promise',
    description:
      'Complete a função `esperar(ms)`, que devolve uma promise resolvida depois do tempo pedido, e use-a com `then`.',
    instructions: [
      'A função cria uma nova promise.',
      'O timer chama a função que resolve a promise.',
      'Depois de esperar, a mensagem "pronto" é exibida usando o método de promises adequado.',
    ],
    hints: [
      'A classe usada com `new` para criar promises é `Promise`.',
      'O primeiro parâmetro do executor é a função que resolve a promise: passe-a diretamente para o `setTimeout`.',
      'Para executar algo quando a promise for resolvida, use `then`.',
    ],
    language: 'javascript',
    template: c(`
      function esperar(ms) {
        return new {{classe}}((resolve) => {
          setTimeout({{chamada}}, ms);
        });
      }

      esperar(100).{{metodo}}(() => console.log("pronto"));
    `),
    blanks: [
      { id: 'classe', label: 'Classe das promises', size: 8 },
      { id: 'chamada', label: 'Função chamada pelo timer', size: 8 },
      { id: 'metodo', label: 'Método executado quando resolve', size: 5 },
    ],
    environment: 'js',
    checks: [
      {
        id: 'promise',
        kind: 'test',
        code: "assert(esperar(1) instanceof Promise, 'esperar não devolveu uma Promise.');",
        description: 'esperar devolve uma Promise',
        hint: 'Use `new Promise(...)`.',
      },
      {
        id: 'tempo',
        kind: 'test',
        code: c(`
          const inicio = Date.now();
          await esperar(150);
          assert(Date.now() - inicio >= 140, 'A promise foi resolvida antes do tempo.');
        `),
        description: 'A promise é resolvida depois do tempo pedido',
        hint: 'Passe `resolve` para o `setTimeout`, sem chamá-lo: `setTimeout(resolve, ms)`.',
      },
      {
        id: 'pronto',
        kind: 'console',
        patterns: ['^pronto$'],
        description: 'A mensagem "pronto" aparece depois da espera',
        hint: 'Encadeie com `.then(() => console.log("pronto"))`.',
      },
    ],
    solution: {
      explanation: [
        'Envolver uma API de callback em uma promise permite usá-la com `then` e, depois, com `await`.',
        '`setTimeout(resolve, ms)` resolve a promise quando o tempo termina.',
      ],
    },
  },
  {
    id: 'javascript-intermediario-async-await',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'async-e-await',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'De then para async/await, com tratamento de falhas',
    description:
      'Reescreva a cadeia de `then` com `async/await` e acrescente uma exigência: se a rede falhar, a função devolve uma lista vazia em vez de rejeitar.',
    instructions: [
      'Transforme `carregarTitulos(url)` em uma função `async` que usa `await`, sem `.then`.',
      'O resultado continua sendo o array com os títulos dos cursos.',
      'Envolva a busca em `try...catch`: em caso de falha, registre o erro com `console.error` e devolva `[]`.',
    ],
    hints: [
      'Cada `.then(x => ...)` vira uma linha `const x = await ...`.',
      '`await` só pode ser usado dentro de uma função `async`.',
      'Com `?falha=rede` no endereço, a API simulada rejeita o `fetch`, como uma conexão perdida.',
    ],
    starter: {
      javascript: c(`
        const API = "https://api.devmaster.example";

        function carregarTitulos(url = API + "/cursos?nivel=intermediario") {
          return fetch(url)
            .then((resposta) => resposta.json())
            .then((cursos) => cursos.map((curso) => curso.titulo));
        }

        carregarTitulos().then((titulos) => console.log(titulos));
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'titulos',
        kind: 'test',
        code: c(`
          const titulos = await carregarTitulos(API + '/cursos?nivel=intermediario&atraso=0');
          equal(titulos, ['Formulários acessíveis', 'Layouts com Grid', 'Interfaces com o DOM', 'Consumo de APIs'], 'Títulos:');
        `),
        description: 'Devolve os títulos dos cursos',
        hint: '`const cursos = await resposta.json(); return cursos.map((curso) => curso.titulo);`.',
      },
      {
        id: 'falha',
        kind: 'test',
        code: c(`
          let titulos;
          try { titulos = await carregarTitulos(API + '/cursos?falha=rede&atraso=0'); }
          catch (e) { throw new Error('A função rejeitou em vez de devolver []: ' + e.message); }
          equal(titulos, [], 'Resultado com falha de rede:');
        `),
        description: 'Com falha de rede, devolve uma lista vazia',
        hint: 'Envolva os `await` em `try { ... } catch (erro) { console.error(erro); return []; }`.',
      },
      {
        id: 'async',
        kind: 'test',
        code: "equal(carregarTitulos.constructor.name, 'AsyncFunction', 'Tipo de carregarTitulos:');",
        description: 'carregarTitulos é uma função async',
        hint: 'Escreva `async function carregarTitulos(...)`.',
      },
      {
        id: 'sem-then',
        kind: 'test',
        code: "assert(!/\\.then\\s*\\(/.test(carregarTitulos.toString()), 'carregarTitulos ainda usa .then.');",
        description: 'A função não usa mais .then',
        hint: 'Troque cada `.then` dentro de `carregarTitulos` por `await`.',
      },
    ],
    solution: {
      explanation: [
        'Com `async/await`, o código assíncrono é lido de cima para baixo, e `try...catch` trata as falhas como em código síncrono.',
        'Uma função `async` sempre devolve uma promise: quem a chama continua usando `await` ou `then`.',
      ],
      code: {
        javascript: c(`
          const API = "https://api.devmaster.example";

          async function carregarTitulos(url = API + "/cursos?nivel=intermediario") {
            try {
              const resposta = await fetch(url);
              const cursos = await resposta.json();
              return cursos.map((curso) => curso.titulo);
            } catch (erro) {
              console.error("Não foi possível carregar os cursos:", erro.message);
              return [];
            }
          }

          carregarTitulos().then((titulos) => console.log(titulos));
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-buscar-cursos',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'consumindo-apis-com-fetch',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Buscando cursos na API',
    description:
      'Use `fetch` para consultar a API simulada do laboratório, verificando o status HTTP antes de usar a resposta.',
    instructions: [
      '`buscarCursos(nivel)` busca `/cursos?nivel=` + nivel e devolve o array de cursos.',
      '`buscarCurso(id)` busca `/cursos/` + id. Se a resposta não for bem-sucedida (`response.ok` falso), lance um `Error` cuja mensagem contenha o status (por exemplo, "Erro 404").',
      'Mostre os títulos dos cursos intermediários na lista `#cursos`.',
    ],
    hints: [
      '`fetch` só rejeita em falhas de rede: um 404 chega como uma resposta normal, com `ok` igual a `false`.',
      'Verifique `if (!resposta.ok) throw new Error("Erro " + resposta.status);` antes de chamar `json()`.',
      'Para a lista, crie um `li` com `textContent` para cada curso.',
    ],
    starter: {
      html: c(`
        <h1>Cursos intermediários</h1>
        <ul id="cursos"></ul>
      `),
      javascript: c(`
        const API = "https://api.devmaster.example";

        async function buscarCursos(nivel) {
          // Busque /cursos?nivel=...
        }

        async function buscarCurso(id) {
          // Busque /cursos/id e verifique o status
        }

        // Mostre os cursos intermediários em #cursos
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'lista',
        kind: 'test',
        code: c(`
          const cursos = await buscarCursos('intermediario');
          assert(Array.isArray(cursos), 'buscarCursos deve devolver um array.');
          equal(cursos.map((curso) => curso.id), [4, 5, 6, 7], 'ids dos cursos intermediários:');
        `),
        description: 'buscarCursos devolve os cursos do nível pedido',
        hint: '`const resposta = await fetch(API + "/cursos?nivel=" + nivel); return resposta.json();`.',
      },
      {
        id: 'um-curso',
        kind: 'test',
        code: c(`
          const curso = await buscarCurso(5);
          equal(curso.titulo, 'Layouts com Grid', 'Título do curso 5:');
        `),
        description: 'buscarCurso devolve um curso pelo id',
        hint: 'O endereço é `API + "/cursos/" + id`.',
      },
      {
        id: 'status',
        kind: 'test',
        code: c(`
          let erro;
          try { await buscarCurso(99); } catch (e) { erro = e; }
          assert(erro, 'Com um id inexistente, buscarCurso deveria lançar um erro.');
          assert(/404/.test(erro.message), 'A mensagem do erro deve conter o status 404 (recebi: ' + erro.message + ').');
        `),
        description: 'Um 404 vira um erro com o status na mensagem',
        hint: 'Antes do `json()`, verifique `resposta.ok` e lance `new Error("Erro " + resposta.status)`.',
      },
      {
        id: 'pagina',
        kind: 'test',
        code: c(`
          for (let i = 0; i < 20 && document.querySelectorAll('#cursos li').length < 4; i++) {
            await new Promise((r) => setTimeout(r, 50));
          }
          equal(Array.from(document.querySelectorAll('#cursos li')).map((li) => li.textContent.trim()), ['Formulários acessíveis', 'Layouts com Grid', 'Interfaces com o DOM', 'Consumo de APIs'], 'Títulos na lista:');
        `),
        description: 'Os títulos aparecem na lista da página',
        hint: 'Chame `buscarCursos("intermediario")` e, com o resultado, crie um `li` para cada curso.',
      },
    ],
    solution: {
      explanation: [
        '`fetch` resolve para qualquer resposta HTTP; quem decide o que é erro é o código, a partir de `ok` e `status`.',
        'Use a aba Rede do DevTools (em uma API real) para ver método, endereço, status e corpo de cada requisição.',
      ],
      code: {
        javascript: c(`
          const API = "https://api.devmaster.example";

          async function buscarCursos(nivel) {
            const resposta = await fetch(API + "/cursos?nivel=" + encodeURIComponent(nivel));
            if (!resposta.ok) throw new Error("Erro " + resposta.status);
            return resposta.json();
          }

          async function buscarCurso(id) {
            const resposta = await fetch(API + "/cursos/" + id);
            if (!resposta.ok) throw new Error("Erro " + resposta.status);
            return resposta.json();
          }

          buscarCursos("intermediario").then((cursos) => {
            const lista = document.querySelector("#cursos");
            for (const curso of cursos) {
              const li = document.createElement("li");
              li.textContent = curso.titulo;
              lista.append(li);
            }
          });
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-estados-da-busca',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'tratamento-de-erros-e-estados-de-carregamento',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Carregando, vazio, erro ou sucesso',
    description:
      'A busca de cursos precisa informar o que está acontecendo em cada momento. Implemente os quatro estados da interface.',
    instructions: [
      'Complete `carregar(url)`. Assim que começar, `#estado` mostra "Carregando..." e a lista é esvaziada.',
      'Se a resposta vier com uma lista vazia, `#estado` mostra "Nenhum curso encontrado.".',
      'Em caso de erro (status HTTP de erro ou falha de rede), `#estado` mostra "Não foi possível carregar os cursos." e o botão `#tentar` fica visível.',
      'Em caso de sucesso, os títulos aparecem em `#lista`, `#estado` fica vazio e o botão `#tentar` fica oculto.',
      'A função deve devolver uma promise (use `async`), para que quem a chama possa esperar o fim.',
    ],
    hints: [
      'Atualize o estado "Carregando..." antes do primeiro `await`.',
      'Coloque a busca em `try...catch`: lance um erro quando `resposta.ok` for falso, para que o `catch` trate os dois tipos de falha.',
      'Para testar no laboratório, use `?atraso=2000` (carregando), `?busca=xyz` (vazio) e `?status=500` (erro).',
    ],
    starter: {
      html: c(`
        <p id="estado" role="status"></p>
        <button id="tentar" type="button" hidden>Tentar de novo</button>
        <ul id="lista"></ul>
      `),
      javascript: c(`
        const API = "https://api.devmaster.example";
        const estado = document.querySelector("#estado");
        const tentar = document.querySelector("#tentar");
        const lista = document.querySelector("#lista");

        async function carregar(url) {
          const resposta = await fetch(url);
          const cursos = await resposta.json();
          for (const curso of cursos) {
            const li = document.createElement("li");
            li.textContent = curso.titulo;
            lista.append(li);
          }
        }

        tentar.addEventListener("click", () => carregar(API + "/cursos"));
        carregar(API + "/cursos");
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'carregando',
        kind: 'test',
        code: c(`
          // Espera a busca feita ao abrir a página terminar, para não interferir.
          await new Promise((r) => setTimeout(r, 400));
          const pendente = carregar(API + '/cursos?atraso=200');
          equal(document.querySelector('#estado').textContent.trim(), 'Carregando...', 'Estado logo depois de chamar carregar:');
          equal(document.querySelectorAll('#lista li').length, 0, 'Itens na lista durante o carregamento:');
          await pendente;
        `),
        description: 'Mostra "Carregando..." e esvazia a lista ao começar',
        hint: 'As duas primeiras linhas de `carregar`: `estado.textContent = "Carregando..."; lista.replaceChildren();`.',
      },
      {
        id: 'sucesso',
        kind: 'test',
        code: c(`
          await carregar(API + '/cursos?nivel=avancado&atraso=0');
          equal(Array.from(document.querySelectorAll('#lista li')).map((li) => li.textContent.trim()), ['Acessibilidade avançada'], 'Itens exibidos:');
          equal(document.querySelector('#estado').textContent.trim(), '', 'Estado depois do sucesso:');
          equal(document.querySelector('#tentar').hidden, true, 'O botão Tentar de novo está oculto?');
        `),
        description: 'No sucesso, mostra os títulos e limpa o estado',
        hint: 'Depois de renderizar, `estado.textContent = ""` e `tentar.hidden = true`.',
      },
      {
        id: 'vazio',
        kind: 'test',
        code: c(`
          await carregar(API + '/cursos?busca=xyz&atraso=0');
          equal(document.querySelector('#estado').textContent.trim(), 'Nenhum curso encontrado.', 'Estado com lista vazia:');
        `),
        description: 'Com lista vazia, mostra "Nenhum curso encontrado."',
        hint: 'Verifique `if (cursos.length === 0)` antes de renderizar.',
      },
      {
        id: 'erro-http',
        kind: 'test',
        code: c(`
          await carregar(API + '/cursos?status=500&atraso=0');
          equal(document.querySelector('#estado').textContent.trim(), 'Não foi possível carregar os cursos.', 'Estado com erro 500:');
          equal(document.querySelector('#tentar').hidden, false, 'O botão Tentar de novo está oculto?');
        `),
        description: 'Com status de erro, mostra a mensagem e o botão de tentar de novo',
        hint: '`fetch` não rejeita com 500: verifique `resposta.ok` e lance um erro.',
      },
      {
        id: 'erro-rede',
        kind: 'test',
        code: c(`
          await carregar(API + '/cursos?falha=rede&atraso=0');
          equal(document.querySelector('#estado').textContent.trim(), 'Não foi possível carregar os cursos.', 'Estado com falha de rede:');
        `),
        description: 'Com falha de rede, mostra a mesma mensagem de erro',
        hint: 'O `catch` recebe tanto a falha de rede quanto o erro lançado por você.',
      },
    ],
    solution: {
      explanation: [
        'Cada estado (carregando, vazio, erro, sucesso) tem uma mensagem clara; `role="status"` faz leitores de tela anunciarem as mudanças.',
        'Lançar um erro quando `ok` é falso concentra o tratamento de falhas em um único `catch`.',
      ],
      code: {
        javascript: c(`
          const API = "https://api.devmaster.example";
          const estado = document.querySelector("#estado");
          const tentar = document.querySelector("#tentar");
          const lista = document.querySelector("#lista");

          async function carregar(url) {
            estado.textContent = "Carregando...";
            tentar.hidden = true;
            lista.replaceChildren();
            try {
              const resposta = await fetch(url);
              if (!resposta.ok) throw new Error("Erro " + resposta.status);
              const cursos = await resposta.json();
              if (cursos.length === 0) {
                estado.textContent = "Nenhum curso encontrado.";
                return;
              }
              for (const curso of cursos) {
                const li = document.createElement("li");
                li.textContent = curso.titulo;
                lista.append(li);
              }
              estado.textContent = "";
            } catch (erro) {
              console.error(erro);
              estado.textContent = "Não foi possível carregar os cursos.";
              tentar.hidden = false;
            }
          }

          tentar.addEventListener("click", () => carregar(API + "/cursos"));
          carregar(API + "/cursos");
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-contador-com-closure',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'funcoes-que-guardam-estado-closures-na-interface',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Curtidas independentes com closures',
    description:
      'Cada botão de curtir precisa da própria contagem, sem variáveis globais. Use uma função que cria o ouvinte e guarda o estado em uma closure.',
    instructions: [
      'Complete `criarCurtida(botao)`: ela devolve uma função que, a cada chamada, soma 1 à contagem daquele botão e atualiza o texto para "♥ n".',
      'A contagem fica em uma variável local de `criarCurtida`, e não em uma variável global nem em um atributo do botão.',
      'Registre o ouvinte de clique de cada `.curtir` com `botao.addEventListener("click", criarCurtida(botao))`.',
    ],
    hints: [
      'Declare `let total = 0;` dentro de `criarCurtida`, antes do `return`.',
      'A função devolvida "lembra" o `total` e o `botao` do momento em que foi criada.',
      'Cada chamada de `criarCurtida` cria um novo `total`: por isso os botões não interferem um no outro.',
    ],
    starter: {
      html: c(`
        <article><h2>Aula de Grid</h2><button class="curtir" type="button">♥ 0</button></article>
        <article><h2>Aula de Flexbox</h2><button class="curtir" type="button">♥ 0</button></article>
      `),
      javascript: c(`
        function criarCurtida(botao) {
          // Guarde a contagem aqui e devolva o ouvinte
        }

        // Registre um ouvinte em cada botão .curtir
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'devolve-funcao',
        kind: 'test',
        code: c(`
          const falso = document.createElement('button');
          equal(typeof criarCurtida(falso), 'function', 'Tipo do valor devolvido por criarCurtida:');
        `),
        description: 'criarCurtida devolve uma função',
        hint: 'Termine `criarCurtida` com `return () => { ... };`.',
      },
      {
        id: 'independentes',
        kind: 'test',
        code: c(`
          const [a, b] = document.querySelectorAll('.curtir');
          a.click();
          a.click();
          b.click();
          equal([a.textContent.trim(), b.textContent.trim()], ['♥ 2', '♥ 1'], 'Textos depois de 2 cliques no primeiro e 1 no segundo:');
        `),
        description: 'Cada botão tem a própria contagem',
        hint: 'Registre `criarCurtida(botao)` separadamente para cada botão, dentro de um laço.',
      },
      {
        id: 'estado-privado',
        kind: 'test',
        code: c(`
          const botao = document.createElement('button');
          const curtir = criarCurtida(botao);
          curtir();
          curtir();
          curtir();
          equal(botao.textContent, '♥ 3', 'Texto depois de 3 chamadas:');
          assert(!Object.keys(botao.dataset).length, 'A contagem não deve ficar em atributos data-* do botão.');
        `),
        description: 'A contagem fica guardada na closure',
        hint: 'A variável local de `criarCurtida` continua existindo para a função devolvida.',
      },
    ],
    solution: {
      explanation: [
        'Cada chamada de `criarCurtida` cria um novo escopo com o seu `total`; a função devolvida mantém acesso a ele.',
        'Esse padrão (uma função que cria ouvintes configurados) evita variáveis globais e repetição de código.',
      ],
      code: {
        javascript: c(`
          function criarCurtida(botao) {
            let total = 0;
            return () => {
              total += 1;
              botao.textContent = "♥ " + total;
            };
          }

          for (const botao of document.querySelectorAll(".curtir")) {
            botao.addEventListener("click", criarCurtida(botao));
          }
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-organizar-aplicacao',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'organizando-uma-aplicacao-estado-renderizacao-e-eventos',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'dificil',
    title: 'Organizando a lista de leituras',
    description:
      'O código funciona, mas mistura dados, página e eventos em um único ouvinte, e o contador fica errado depois de remover itens. Reorganize em estado, ações e renderização.',
    instructions: [
      'Guarde os dados em `estado = { leituras: [], filtro: "todas" }`, em que cada leitura é `{ titulo, lida }`.',
      'Crie as ações `adicionar(titulo)`, `alternar(indice)` e `filtrar(filtro)` ("todas" ou "pendentes"): cada uma altera o estado e chama `render()`.',
      '`render()` reconstrói `#lista` a partir do estado (respeitando o filtro) e mostra em `#contador` o número de leituras pendentes, no formato "2 pendentes".',
      'O ouvinte do formulário só lê o campo e chama `adicionar`.',
    ],
    hints: [
      'O contador é um valor derivado: calcule-o no `render` a partir do estado, em vez de guardá-lo em uma variável.',
      '`render` começa com `lista.replaceChildren()` e recria os itens; assim, chamá-lo várias vezes não duplica nada.',
      'Os itens visíveis: `estado.filtro === "pendentes" ? estado.leituras.filter((l) => !l.lida) : estado.leituras`.',
    ],
    starter: {
      html: c(`
        <form id="nova">
          <label for="titulo">Livro</label>
          <input id="titulo" name="titulo" required>
          <button type="submit">Adicionar</button>
        </form>
        <p id="contador">0 pendentes</p>
        <ul id="lista"></ul>
      `),
      javascript: c(`
        let pendentes = 0;

        document.querySelector("#nova").addEventListener("submit", (event) => {
          event.preventDefault();
          const campo = document.querySelector("#titulo");
          const li = document.createElement("li");
          li.textContent = campo.value;
          document.querySelector("#lista").append(li);
          pendentes++;
          document.querySelector("#contador").textContent = pendentes + " pendentes";
          campo.value = "";
        });
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'adicionar',
        kind: 'test',
        code: c(`
          estado.leituras = [];
          estado.filtro = 'todas';
          adicionar('Dom Casmurro');
          adicionar('Vidas Secas');
          equal(estado.leituras, [{ titulo: 'Dom Casmurro', lida: false }, { titulo: 'Vidas Secas', lida: false }], 'estado.leituras:');
          equal(document.querySelectorAll('#lista li').length, 2, 'Itens na lista:');
          equal(document.querySelector('#contador').textContent.trim(), '2 pendentes', 'Contador:');
        `),
        description: 'adicionar altera o estado e a página reflete o estado',
        hint: '`function adicionar(titulo) { estado.leituras.push({ titulo, lida: false }); render(); }`.',
      },
      {
        id: 'alternar',
        kind: 'test',
        code: c(`
          estado.leituras = [{ titulo: 'A', lida: false }, { titulo: 'B', lida: false }];
          estado.filtro = 'todas';
          alternar(0);
          equal(estado.leituras[0].lida, true, 'Leitura 0 marcada como lida:');
          equal(document.querySelector('#contador').textContent.trim(), '1 pendentes', 'Contador depois de alternar:');
        `),
        description: 'alternar marca a leitura e o contador é recalculado',
        hint: 'O contador vem de `estado.leituras.filter((l) => !l.lida).length`, calculado no `render`.',
      },
      {
        id: 'filtrar',
        kind: 'test',
        code: c(`
          estado.leituras = [{ titulo: 'A', lida: true }, { titulo: 'B', lida: false }];
          filtrar('pendentes');
          equal(Array.from(document.querySelectorAll('#lista li')).map((li) => li.textContent.trim()), ['B'], 'Itens com o filtro pendentes:');
          filtrar('todas');
          equal(document.querySelectorAll('#lista li').length, 2, 'Itens com o filtro todas:');
        `),
        description: 'filtrar muda o que é exibido sem perder dados',
        hint: 'Guarde o filtro no estado e aplique-o só no `render`.',
      },
      {
        id: 'render-idempotente',
        kind: 'test',
        code: c(`
          estado.leituras = [{ titulo: 'A', lida: false }];
          estado.filtro = 'todas';
          render();
          render();
          equal(document.querySelectorAll('#lista li').length, 1, 'Itens depois de renderizar duas vezes:');
        `),
        description: 'Renderizar de novo não duplica os itens',
        hint: 'Comece o `render` com `lista.replaceChildren()`.',
      },
      {
        id: 'formulario',
        kind: 'test',
        code: c(`
          estado.leituras = [];
          estado.filtro = 'todas';
          document.querySelector('#titulo').value = 'Capitães da Areia';
          const evento = new SubmitEvent('submit', { bubbles: true, cancelable: true });
          document.querySelector('#nova').dispatchEvent(evento);
          assert(evento.defaultPrevented, 'O envio do formulário não foi impedido.');
          equal(estado.leituras.map((l) => l.titulo), ['Capitães da Areia'], 'Leituras depois do envio:');
        `),
        description: 'O formulário usa a ação adicionar',
        hint: 'No ouvinte: `event.preventDefault(); adicionar(campo.value.trim());`.',
      },
    ],
    solution: {
      explanation: [
        'Separar estado, ações e renderização faz a página ser sempre um reflexo dos dados: não há como o contador "desencontrar".',
        'Valores derivados (pendentes, itens filtrados) são calculados no `render`, e não guardados.',
      ],
      code: {
        javascript: c(`
          const estado = { leituras: [], filtro: "todas" };
          const lista = document.querySelector("#lista");
          const contador = document.querySelector("#contador");

          function render() {
            const visiveis =
              estado.filtro === "pendentes"
                ? estado.leituras.filter((l) => !l.lida)
                : estado.leituras;
            lista.replaceChildren();
            for (const leitura of visiveis) {
              const li = document.createElement("li");
              li.textContent = leitura.titulo;
              li.classList.toggle("lida", leitura.lida);
              lista.append(li);
            }
            const pendentes = estado.leituras.filter((l) => !l.lida).length;
            contador.textContent = pendentes + " pendentes";
          }

          function adicionar(titulo) {
            estado.leituras.push({ titulo, lida: false });
            render();
          }

          function alternar(indice) {
            estado.leituras[indice].lida = !estado.leituras[indice].lida;
            render();
          }

          function filtrar(filtro) {
            estado.filtro = filtro;
            render();
          }

          document.querySelector("#nova").addEventListener("submit", (event) => {
            event.preventDefault();
            const campo = document.querySelector("#titulo");
            adicionar(campo.value.trim());
            campo.value = "";
          });

          render();
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-validar-dados',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'validando-dados-de-fontes-externas',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Conferindo os cursos que chegam da API',
    description:
      'Uma API de parceiros envia cursos com dados inconsistentes. Escreva uma função que valida e normaliza cada curso antes de exibi-lo.',
    instructions: [
      '`validarCurso(dado)` devolve `{ ok: true, curso }` ou `{ ok: false, erros }`, em que `erros` é um array de mensagens.',
      'O dado precisa ser um objeto (não `null` nem array).',
      '`titulo`: texto não vazio depois de `trim` (o curso normalizado guarda o texto aparado).',
      '`cargaHoraria`: número inteiro maior que zero; textos numéricos como "20" são convertidos.',
      '`nivel`: "basico", "intermediario" ou "avancado"; se ausente, use "basico".',
    ],
    hints: [
      'Comece rejeitando o que não é objeto: `typeof dado !== "object" || dado === null || Array.isArray(dado)`.',
      'Converta antes de validar: `const horas = Number(dado.cargaHoraria)` e depois `Number.isInteger(horas) && horas > 0`.',
      'Acumule as mensagens em um array e decida no fim: `erros.length === 0`.',
    ],
    starter: {
      javascript: c(`
        const NIVEIS = ["basico", "intermediario", "avancado"];

        function validarCurso(dado) {
          // Valide e normalize
        }

        console.log(validarCurso({ titulo: "  Grid  ", cargaHoraria: "16" }));
        console.log(validarCurso({ titulo: "", cargaHoraria: -2, nivel: "expert" }));
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'valido',
        kind: 'test',
        code: c(`
          equal(validarCurso({ titulo: '  Grid  ', cargaHoraria: '16', nivel: 'intermediario' }), { ok: true, curso: { titulo: 'Grid', cargaHoraria: 16, nivel: 'intermediario' } }, 'Curso válido:');
          equal(validarCurso({ titulo: 'HTML', cargaHoraria: 20 }), { ok: true, curso: { titulo: 'HTML', cargaHoraria: 20, nivel: 'basico' } }, 'Curso sem nível:');
        `),
        description: 'Cursos válidos são normalizados',
        hint: 'Devolva `{ ok: true, curso: { titulo: titulo.trim(), cargaHoraria: horas, nivel } }`.',
      },
      {
        id: 'nao-objeto',
        kind: 'test',
        code: c(`
          for (const dado of [null, [], 'curso', 42, undefined]) {
            const r = validarCurso(dado);
            equal(r.ok, false, 'validarCurso(' + JSON.stringify(dado) + ').ok:');
            assert(Array.isArray(r.erros) && r.erros.length > 0, 'Faltam as mensagens de erro para ' + JSON.stringify(dado) + '.');
          }
        `),
        description: 'Valores que não são objetos são rejeitados',
        hint: 'Verifique o tipo antes de acessar qualquer propriedade.',
      },
      {
        id: 'campos',
        kind: 'test',
        code: c(`
          const r = validarCurso({ titulo: '   ', cargaHoraria: -2, nivel: 'expert' });
          equal(r.ok, false, 'ok:');
          equal(r.erros.length, 3, 'Quantidade de erros (título, carga horária e nível):');
          equal(validarCurso({ titulo: 'CSS', cargaHoraria: 2.5 }).ok, false, 'Carga horária não inteira aceita:');
          equal(validarCurso({ titulo: 'CSS', cargaHoraria: 'vinte' }).ok, false, 'Carga horária "vinte" aceita:');
          equal(validarCurso({ titulo: 42, cargaHoraria: 10 }).ok, false, 'Título numérico aceito:');
        `),
        description: 'Cada campo inválido gera uma mensagem',
        hint: 'Faça uma verificação por campo e acrescente uma mensagem ao array para cada problema.',
      },
    ],
    solution: {
      explanation: [
        'Dados externos (APIs, armazenamento, formulários) podem ter qualquer formato: valide o tipo, depois converta e confira cada campo.',
        'Devolver todas as mensagens de uma vez ajuda a corrigir a origem dos dados.',
      ],
      code: {
        javascript: c(`
          const NIVEIS = ["basico", "intermediario", "avancado"];

          function validarCurso(dado) {
            if (typeof dado !== "object" || dado === null || Array.isArray(dado)) {
              return { ok: false, erros: ["O curso precisa ser um objeto."] };
            }
            const erros = [];
            const titulo = typeof dado.titulo === "string" ? dado.titulo.trim() : "";
            if (!titulo) erros.push("Informe um título.");
            const horas = Number(dado.cargaHoraria);
            if (!Number.isInteger(horas) || horas <= 0) {
              erros.push("A carga horária deve ser um número inteiro maior que zero.");
            }
            const nivel = dado.nivel ?? "basico";
            if (!NIVEIS.includes(nivel)) erros.push("Nível desconhecido: " + nivel + ".");
            if (erros.length) return { ok: false, erros };
            return { ok: true, curso: { titulo, cargaHoraria: horas, nivel } };
          }
        `),
      },
    },
  },
  {
    id: 'javascript-intermediario-planejador-integrador',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'depurando-aplicacoes-rede-armazenamento-e-eventos',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: depurar o planejador de estudos',
    description:
      'O planejador de estudos tem cinco defeitos: de evento, de dados, de armazenamento e de rede. Investigue com o console e o laboratório, encontre a causa de cada sintoma e corrija.',
    instructions: [
      'Sintoma 1: ao adicionar uma atividade, a página tenta enviar o formulário.',
      'Sintoma 2: o total de minutos aparece como "03045" em vez de 75.',
      'Sintoma 3: as atividades não voltam ao executar de novo (o valor salvo é "[object Object]").',
      'Sintoma 4: se o valor salvo estiver corrompido, a página quebra ao abrir.',
      'Sintoma 5: o botão "Sugerir atividades" não traz nada da API. A função `sugerir()` deve devolver os títulos de `/tarefas`, e lançar um erro se o status não for de sucesso.',
      'Mantenha os nomes das funções: `carregar`, `salvar`, `render`, `adicionar` e `sugerir`.',
    ],
    hints: [
      'Reproduza um sintoma de cada vez e use `console.log` para comparar o valor esperado com o real.',
      'Valores lidos de formulários são textos: some números, não textos. `localStorage` guarda textos: converta objetos com JSON.',
      'Na rede, confira o endereço e o status da resposta: `fetch` não rejeita em um 404.',
    ],
    starter: {
      html: c(`
        <form id="nova">
          <label for="titulo">Atividade</label>
          <input id="titulo" name="titulo" required>
          <label for="minutos">Minutos</label>
          <input id="minutos" name="minutos" type="number" min="1" required>
          <button type="submit">Adicionar</button>
        </form>
        <p>Total: <span id="total">0</span> minutos</p>
        <ul id="lista"></ul>
        <button id="sugerir" type="button">Sugerir atividades</button>
      `),
      javascript: c(`
        const API = "https://api.devmaster.example";
        const CHAVE = "planejador";

        function carregar() {
          return JSON.parse(localStorage.getItem(CHAVE)) || [];
        }

        function salvar(atividades) {
          localStorage.setItem(CHAVE, atividades);
        }

        let atividades = carregar();

        function render() {
          const lista = document.querySelector("#lista");
          lista.replaceChildren();
          let total = 0;
          for (const atividade of atividades) {
            const li = document.createElement("li");
            li.textContent = atividade.titulo + " (" + atividade.minutos + " min)";
            lista.append(li);
            total += atividade.minutos;
          }
          document.querySelector("#total").textContent = total;
        }

        function adicionar(titulo, minutos) {
          atividades.push({ titulo, minutos });
          salvar(atividades);
          render();
        }

        document.querySelector("#nova").addEventListener("submit", (event) => {
          const dados = new FormData(event.target);
          adicionar(dados.get("titulo"), dados.get("minutos"));
        });

        async function sugerir() {
          const resposta = await fetch(API + "/tarefa");
          const tarefas = await resposta.json();
          return tarefas.map((tarefa) => tarefa.titulo);
        }

        document.querySelector("#sugerir").addEventListener("click", async () => {
          console.log(await sugerir());
        });

        render();
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'evento',
        kind: 'test',
        code: c(`
          atividades = [];
          document.querySelector('#titulo').value = 'Revisar Grid';
          document.querySelector('#minutos').value = '30';
          const evento = new SubmitEvent('submit', { bubbles: true, cancelable: true });
          document.querySelector('#nova').dispatchEvent(evento);
          assert(evento.defaultPrevented, 'Sintoma 1: o envio do formulário não foi impedido.');
          equal(document.querySelectorAll('#lista li').length, 1, 'Atividades exibidas depois do envio:');
        `),
        description: 'Sintoma 1: o formulário não é enviado',
        hint: 'O ouvinte de `submit` precisa chamar `event.preventDefault()`.',
      },
      {
        id: 'total',
        kind: 'test',
        code: c(`
          atividades = [];
          adicionar('Ler', '30');
          adicionar('Praticar', '45');
          equal(document.querySelector('#total').textContent, '75', 'Total exibido:');
        `),
        description: 'Sintoma 2: o total é uma soma de números',
        hint: 'Converta os minutos com `Number(...)` ao adicionar (ou ao somar).',
      },
      {
        id: 'salvar',
        kind: 'test',
        code: c(`
          atividades = [];
          adicionar('Ler', '20');
          const salvo = JSON.parse(localStorage.getItem('planejador'));
          assert(Array.isArray(salvo), 'Sintoma 3: o valor salvo não é um array em JSON.');
          equal(carregar().length, 1, 'Atividades carregadas depois de salvar:');
        `),
        description: 'Sintoma 3: as atividades são salvas em JSON',
        hint: '`localStorage.setItem(CHAVE, JSON.stringify(atividades))`.',
      },
      {
        id: 'carregar',
        kind: 'test',
        code: c(`
          localStorage.setItem('planejador', '[{"titulo"');
          let resultado;
          try { resultado = carregar(); } catch (e) { throw new Error('Sintoma 4: carregar lançou um erro: ' + e.message); }
          equal(resultado, [], 'Resultado com valor corrompido:');
          localStorage.removeItem('planejador');
        `),
        description: 'Sintoma 4: um valor corrompido não quebra a página',
        hint: 'Envolva o `JSON.parse` em `try...catch` e devolva `[]` no `catch`.',
      },
      {
        id: 'rede',
        kind: 'test',
        code: c(`
          const titulos = await sugerir();
          equal(titulos.length, 3, 'Sintoma 5: quantidade de sugestões:');
          assert(titulos.every((t) => typeof t === 'string'), 'sugerir deve devolver os títulos (textos).');
        `),
        description: 'Sintoma 5: as sugestões vêm de /tarefas',
        hint: 'Compare o endereço com o da documentação da API: o recurso se chama `/tarefas`.',
      },
      {
        id: 'status',
        kind: 'source',
        file: 'javascript',
        pattern: '\\.ok\\b',
        description: 'sugerir verifica se a resposta foi bem-sucedida',
        hint: 'Antes do `json()`: `if (!resposta.ok) throw new Error("Erro " + resposta.status);`.',
      },
    ],
    solution: {
      explanation: [
        'Cada sintoma tinha uma causa em uma camada diferente: evento (`preventDefault`), dados (texto x número), armazenamento (JSON) e rede (endereço e status).',
        'Depurar é formular uma hipótese, observar o valor real (console, aba Rede, armazenamento) e corrigir a causa, não o sintoma.',
      ],
      code: {
        javascript: c(`
          const API = "https://api.devmaster.example";
          const CHAVE = "planejador";

          function carregar() {
            try {
              const dados = JSON.parse(localStorage.getItem(CHAVE));
              return Array.isArray(dados) ? dados : [];
            } catch (erro) {
              console.warn("Dados do planejador corrompidos; começando do zero.");
              return [];
            }
          }

          function salvar(atividades) {
            localStorage.setItem(CHAVE, JSON.stringify(atividades));
          }

          let atividades = carregar();

          function render() {
            const lista = document.querySelector("#lista");
            lista.replaceChildren();
            let total = 0;
            for (const atividade of atividades) {
              const li = document.createElement("li");
              li.textContent = atividade.titulo + " (" + atividade.minutos + " min)";
              lista.append(li);
              total += atividade.minutos;
            }
            document.querySelector("#total").textContent = total;
          }

          function adicionar(titulo, minutos) {
            atividades.push({ titulo, minutos: Number(minutos) });
            salvar(atividades);
            render();
          }

          document.querySelector("#nova").addEventListener("submit", (event) => {
            event.preventDefault();
            const dados = new FormData(event.target);
            adicionar(dados.get("titulo"), dados.get("minutos"));
            event.target.reset();
          });

          async function sugerir() {
            const resposta = await fetch(API + "/tarefas");
            if (!resposta.ok) throw new Error("Erro " + resposta.status);
            const tarefas = await resposta.json();
            return tarefas.map((tarefa) => tarefa.titulo);
          }

          document.querySelector("#sugerir").addEventListener("click", async () => {
            console.log(await sugerir());
          });

          render();
        `),
      },
    },
  },
];
