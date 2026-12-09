import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN } from './helpers';

// JavaScript Intermediário — Módulo 4: Promises, async/await e fetch

const API = 'https://api.devmaster.example';

export const MODULE_4: CourseLessonContent = {
  'codigo-sincrono-e-assincrono': {
    introduction: [
      'Até aqui, todo o seu código rodou em sequência: uma linha termina, a próxima começa. Mas algumas tarefas demoram e não dependem do processador: esperar um tempo, esperar uma resposta do servidor, esperar a pessoa clicar. Se o JavaScript ficasse parado esperando, a página inteira congelaria. Em vez disso, ele **agenda** o que deve acontecer depois e segue em frente.',
      'Nesta aula você vai entender como o JavaScript faz isso com uma única linha de execução, e prever a ordem em que o código assíncrono roda.',
    ],
    objectives: [
      'Diferenciar código síncrono de assíncrono e explicar por que operações demoradas não bloqueiam a página',
      'Prever a ordem de execução de código com `setTimeout` e promises',
      'Descrever o papel da pilha de chamadas, das filas de tarefas e do laço de eventos',
      'Identificar código síncrono demorado que trava a interface',
    ],
    priorKnowledge: ['Funções e callbacks (JavaScript Básico, módulo 4).', 'Eventos (módulo 3).'],
    body: [
      { type: 'heading', text: 'Uma linha de execução' },
      {
        type: 'paragraph',
        text: 'O JavaScript do navegador executa uma coisa por vez, na **pilha de chamadas**. Enquanto uma função roda, nada mais roda: nem outro script, nem o tratamento de um clique, nem, na maioria dos casos, a atualização da tela. Operações demoradas (temporizadores, rede, leitura de arquivos) são entregues ao navegador, que as executa por fora. Quando terminam, o navegador coloca a função de retorno em uma **fila**. O **laço de eventos** (event loop) pega a próxima função da fila sempre que a pilha esvazia.',
      },
      {
        type: 'code',
        sample: js(`
          console.log('1. início');

          setTimeout(() => {
            console.log('3. temporizador');
          }, 0);

          console.log('2. fim do script');
        `),
        explanation: [
          'Mesmo com 0 milissegundos, o temporizador não roda imediatamente: a função vai para a fila e só executa quando o script atual termina.',
          'O tempo do `setTimeout` é um **mínimo**, não uma garantia: se a pilha estiver ocupada, a função espera mais.',
        ],
      },
      { type: 'heading', text: 'Microtarefas: as promises passam na frente' },
      {
        type: 'code',
        sample: js(`
          console.log('A');
          setTimeout(() => console.log('B'), 0);
          Promise.resolve().then(() => console.log('C'));
          console.log('D');
          // A, D, C, B
        `),
        explanation: [
          'Há duas filas. As **microtarefas** (continuações de promises) rodam assim que a pilha esvazia, antes de qualquer tarefa da outra fila.',
          'As **tarefas** (temporizadores, eventos) rodam uma por vez, e entre elas o navegador pode atualizar a tela.',
          'Por isso "C" (promise) aparece antes de "B" (temporizador), embora tenham sido agendados na ordem inversa.',
        ],
      },
      { type: 'heading', text: 'Quando o código síncrono trava a página' },
      {
        type: 'code',
        sample: js(`
          botao.addEventListener('click', () => {
            const fim = Date.now() + 3000;
            while (Date.now() < fim) {} // ocupa a pilha por 3 segundos
            aviso.textContent = 'Pronto';
          });
        `),
        explanation: [
          'Durante os 3 segundos, a página não responde: cliques, rolagem e digitação ficam na fila.',
          'Operações assíncronas não aceleram cálculos; elas evitam **esperar parado**. Cálculos pesados de verdade vão para Web Workers, assunto do JavaScript Avançado.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Veja o laço em ação',
        text: 'No painel Desempenho (Performance) do DevTools, grave alguns segundos de interação. Tarefas longas (acima de 50 ms) aparecem marcadas em vermelho: são os momentos em que a página não responde.',
      },
      {
        type: 'comparison',
        title: 'Mostrar uma mensagem por 3 segundos',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              aviso.hidden = false;
              const fim = Date.now() + 3000;
              while (Date.now() < fim) {}
              aviso.hidden = true;
            `),
            comment:
              'A espera ocupa a pilha: a tela não é atualizada, então o aviso nem chega a aparecer, e a página congela por 3 segundos.',
          },
          {
            verdict: 'correta',
            sample: js(`
              aviso.hidden = false;
              setTimeout(() => {
                aviso.hidden = true;
              }, 3000);
            `),
            comment:
              'A espera é entregue ao navegador e a página continua respondendo. Se a mensagem for mostrada de novo antes do fim, o primeiro temporizador a esconde cedo demais.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              let temporizador;
              function avisar(mensagem) {
                aviso.textContent = mensagem;
                aviso.hidden = false;
                clearTimeout(temporizador);
                temporizador = setTimeout(() => { aviso.hidden = true; }, 3000);
              }
            `),
            comment:
              'Cada novo aviso cancela o temporizador anterior com `clearTimeout`: a mensagem fica visível 3 segundos a partir da última chamada.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo a ordem',
        steps: [
          'Antes de executar, escreva a ordem em que as letras vão aparecer no console.',
          'Execute e compare. Para cada diferença, identifique se a função estava na fila de tarefas ou de microtarefas.',
          'Mude o primeiro `setTimeout` para 100 ms e preveja de novo.',
        ],
        sample: js(`
          console.log('A');
          setTimeout(() => console.log('B'), 0);
          Promise.resolve().then(() => {
            console.log('C');
            setTimeout(() => console.log('D'), 0);
          });
          setTimeout(() => console.log('E'), 0);
          Promise.resolve().then(() => console.log('F'));
          console.log('G');
        `),
        expected:
          'A ordem é A, G, C, F, B, E, D. Com 100 ms no primeiro temporizador, B passa para o fim: A, G, C, F, E, D, B.',
        hint: 'Primeiro todo o código síncrono, depois todas as microtarefas, e só então as tarefas, na ordem em que entraram na fila.',
      },
    ],
    mistakes: [
      {
        title: 'Esperar com laços',
        description: 'Um laço de espera congela a página. Use `setTimeout` ou promises.',
      },
      {
        title: 'Confiar no tempo exato do `setTimeout`',
        description: 'O tempo é um mínimo; a função só roda quando a pilha estiver livre.',
      },
      {
        title: 'Usar o resultado antes de ele existir',
        description:
          'Código depois de uma operação assíncrona roda antes dela terminar. O resultado só está disponível na função de retorno ou depois do `await`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o JavaScript não usa várias linhas de execução para o código da página, como outras linguagens?',
        answer:
          'Porque o DOM não foi projetado para ser alterado por várias linhas ao mesmo tempo: duas funções mudando o mesmo elemento simultaneamente criariam resultados imprevisíveis. Com uma linha e uma fila, cada função roda inteira antes da próxima.',
      },
      {
        question:
          'Como você explicaria a alguém por que `setTimeout(f, 0)` não roda imediatamente?',
        answer:
          'Porque ele não chama a função: ele pede ao navegador que a coloque na fila depois de 0 ms. A fila só é atendida quando o código atual termina e as microtarefas são esvaziadas.',
      },
    ],
    summary: [
      'O JavaScript executa uma coisa por vez; esperas são delegadas ao navegador.',
      'Funções de retorno vão para filas; o laço de eventos as executa quando a pilha esvazia.',
      'Microtarefas (promises) rodam antes das tarefas (temporizadores, eventos).',
      'Código síncrono demorado congela a página.',
    ],
    glossary: [
      {
        term: 'Pilha de chamadas (call stack)',
        definition: 'Estrutura que guarda as funções em execução, uma sobre a outra.',
      },
      {
        term: 'Laço de eventos (event loop)',
        definition: 'Mecanismo que executa a próxima função das filas quando a pilha esvazia.',
      },
      {
        term: 'Microtarefa',
        definition: 'Função agendada por promises, executada antes das tarefas comuns.',
      },
    ],
    nextStep:
      'Funções de retorno resolvem o problema de esperar, mas encadear várias esperas com elas fica confuso. A próxima aula apresenta as promises.',
    selfCheck: [
      {
        question:
          'O que aparece primeiro: um `setTimeout(..., 0)` ou um `Promise.resolve().then(...)` agendados em sequência?',
        answer: 'A promise, porque é uma microtarefa.',
      },
      {
        question: 'Por que um laço de 3 segundos impede que a tela seja atualizada?',
        answer: 'Porque a pilha fica ocupada, e a atualização só acontece entre tarefas.',
      },
      {
        question: 'Como cancelar um temporizador agendado?',
        answer: 'Com `clearTimeout`, passando o identificador devolvido por `setTimeout`.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Introducing asynchronous JavaScript',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Extensions/Async_JS/Introducing`,
      },
      {
        title: 'JavaScript execution model',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Execution_model`,
      },
      {
        title: 'Using microtasks in JavaScript with queueMicrotask()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/HTML_DOM_API/Microtask_guide`,
      },
    ],
  },

  'callbacks-e-promises': {
    introduction: [
      'A forma mais antiga de lidar com uma espera é passar uma função para ser chamada no fim: o **callback**. Funciona bem para uma espera; com várias em sequência, o código vai se aninhando para a direita, e os erros precisam ser tratados em cada nível. As **promises** resolvem isso representando o resultado futuro como um objeto, que pode ser passado adiante, encadeado e tratado em um só lugar.',
    ],
    objectives: [
      'Explicar o que é uma promise e seus estados: pendente, cumprida e rejeitada',
      'Consumir promises com `then`, `catch` e `finally` e encadear operações',
      'Criar uma promise que envolve um temporizador com `new Promise`',
      'Combinar promises com `Promise.all` e `Promise.allSettled`',
    ],
    priorKnowledge: [
      'Código síncrono e assíncrono (aula 4.1).',
      'Funções como valores (JavaScript Básico, aula 4.4).',
    ],
    body: [
      { type: 'heading', text: 'Do callback à promise' },
      {
        type: 'code',
        sample: js(`
          // com callbacks: cada passo dentro do anterior
          buscarUsuario(1, (erro, usuario) => {
            if (erro) return mostrarErro(erro);
            buscarCursos(usuario.id, (erro, cursos) => {
              if (erro) return mostrarErro(erro);
              buscarCertificados(cursos, (erro, certificados) => {
                if (erro) return mostrarErro(erro);
                exibir(certificados);
              });
            });
          });

          // com promises: uma sequência plana
          buscarUsuario(1)
            .then((usuario) => buscarCursos(usuario.id))
            .then((cursos) => buscarCertificados(cursos))
            .then(exibir)
            .catch(mostrarErro);
        `),
        explanation: [
          'O aninhamento crescente é conhecido como "pirâmide da perdição" (callback hell).',
          'Com promises, cada `then` recebe o resultado do anterior. Se a função dentro de um `then` devolve outra promise, o próximo `then` espera por ela.',
          'Um único `catch` no fim trata o erro de qualquer etapa.',
        ],
      },
      { type: 'heading', text: 'Estados de uma promise' },
      {
        type: 'list',
        items: [
          '**Pendente** (pending): a operação ainda não terminou.',
          '**Cumprida** (fulfilled): terminou com sucesso e tem um valor.',
          '**Rejeitada** (rejected): falhou e tem um motivo, geralmente um `Error`.',
          'Uma promise muda de estado **uma única vez**: depois de cumprida ou rejeitada, fica assim.',
        ],
      },
      { type: 'heading', text: '`then`, `catch` e `finally`' },
      {
        type: 'code',
        sample: js(`
          carregando.hidden = false;
          buscarCursos()
            .then((cursos) => render(cursos))
            .catch((erro) => {
              console.error(erro);
              mensagem.textContent = 'Não foi possível carregar os cursos.';
            })
            .finally(() => {
              carregando.hidden = true;
            });
        `),
        explanation: [
          '`catch` recebe o motivo da rejeição de qualquer etapa anterior, inclusive erros lançados dentro de um `then`.',
          '`finally` roda nos dois casos, sem receber valor: é o lugar de esconder o indicador de carregamento.',
        ],
      },
      { type: 'heading', text: 'Criando uma promise' },
      {
        type: 'code',
        sample: js(`
          function esperar(ms) {
            return new Promise((resolve) => {
              setTimeout(resolve, ms);
            });
          }

          esperar(1000).then(() => console.log('1 segundo depois'));
        `),
        explanation: [
          'O construtor recebe uma função com `resolve` (cumprir) e `reject` (rejeitar), chamados quando a operação terminar.',
          'Criar promises com `new Promise` é necessário só para adaptar APIs baseadas em callbacks. `fetch` e a maioria das APIs modernas já devolvem promises.',
        ],
      },
      { type: 'heading', text: 'Várias ao mesmo tempo' },
      {
        type: 'code',
        sample: js(`
          const [cursos, usuarios] = await Promise.all([buscarCursos(), buscarUsuarios()]);

          const resultados = await Promise.allSettled([buscarCursos(), buscarUsuarios()]);
          // [{ status: 'fulfilled', value: ... }, { status: 'rejected', reason: ... }]
        `),
        explanation: [
          '`Promise.all` espera todas e rejeita assim que **uma** falhar. Use quando todas são necessárias.',
          '`Promise.allSettled` espera todas e informa o resultado de cada uma. Use quando uma falha não deve impedir as outras.',
          'O `await` usado aqui é o assunto da próxima aula; leia como "espere o resultado".',
        ],
      },
      {
        type: 'comparison',
        title: 'Encadeando duas buscas',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              buscarUsuario(1).then((usuario) => {
                buscarCursos(usuario.id).then((cursos) => {
                  render(cursos);
                });
              });
            `),
            comment:
              'Promises aninhadas como callbacks, sem tratamento de erro. A promise interna não é devolvida: um erro nela fica sem tratamento.',
          },
          {
            verdict: 'correta',
            sample: js(`
              buscarUsuario(1)
                .then((usuario) => buscarCursos(usuario.id))
                .then(render)
                .catch(mostrarErro);
            `),
            comment:
              'Cadeia plana, cada etapa devolve a próxima promise e um único `catch` trata tudo. O indicador de carregamento ainda não é escondido em caso de erro.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              carregando.hidden = false;
              buscarUsuario(1)
                .then((usuario) => buscarCursos(usuario.id))
                .then(render)
                .catch(mostrarErro)
                .finally(() => { carregando.hidden = true; });
            `),
            comment:
              'A mesma cadeia, com o indicador escondido em qualquer desfecho pelo `finally`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma promise com tempo',
        steps: [
          'Complete a função `esperar(ms)` para devolver uma promise que se cumpre depois de `ms` milissegundos.',
          'Complete `sortear()` para rejeitar com um `Error` em metade das vezes.',
          'Encadeie: espere 500 ms, sorteie e mostre o resultado; trate a rejeição com `catch` e mostre "fim" com `finally`.',
          'Execute várias vezes e observe os dois desfechos.',
        ],
        sample: js(`
          function esperar(ms) {
            // devolva uma promise
          }

          function sortear() {
            return new Promise((resolve, reject) => {
              // Math.random() < 0.5 ? cumpra com 'Você ganhou!' : rejeite com new Error('Não foi desta vez.')
            });
          }

          esperar(500)
            .then(() => console.log('esperou'));
        `),
        expected:
          'O console mostra "esperou", depois "Você ganhou!" ou a mensagem do erro, e sempre "fim" por último.',
        hint: 'Dentro de um `then`, devolva `sortear()` para que o próximo `then` espere por ela.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer de devolver a promise no `then`',
        description:
          'Sem `return`, o próximo `then` não espera, e erros da promise interna não chegam ao `catch`.',
      },
      {
        title: 'Cadeia sem `catch`',
        description:
          'Rejeições não tratadas aparecem como "Uncaught (in promise)" e a interface fica em estado indefinido.',
      },
      {
        title: '`Promise.all` quando falhas são aceitáveis',
        description: 'Uma falha descarta todos os resultados. Use `Promise.allSettled`.',
      },
    ],
    reflection: [
      {
        question: 'Que vantagem tem representar um resultado futuro como um objeto?',
        answer:
          'O objeto pode ser guardado, devolvido por funções, combinado com outros e tratado em um só lugar. Com callbacks, quem inicia a operação precisa saber, no momento da chamada, tudo o que vai acontecer depois.',
      },
      {
        question: 'Quando usar `Promise.all` em vez de encadear com `then`?',
        answer:
          'Quando as operações são independentes: elas podem rodar ao mesmo tempo, e o tempo total é o da mais lenta, não a soma de todas.',
      },
    ],
    summary: [
      'Uma promise representa um resultado futuro: pendente, cumprida ou rejeitada.',
      '`then` encadeia, `catch` trata erros de qualquer etapa e `finally` roda sempre.',
      '`new Promise` adapta APIs de callback; a maioria das APIs já devolve promises.',
      '`Promise.all` exige todas; `Promise.allSettled` informa cada resultado.',
    ],
    glossary: [
      {
        term: 'Callback',
        definition: 'Função passada como argumento para ser chamada depois.',
      },
      {
        term: 'Promise',
        definition:
          'Objeto que representa a conclusão futura (ou a falha) de uma operação assíncrona.',
      },
      {
        term: 'Rejeição',
        definition: 'Desfecho de uma promise que falhou, com um motivo.',
      },
    ],
    nextStep:
      'Cadeias de `then` ainda são diferentes do código sequencial que você conhece. A próxima aula mostra `async` e `await`, que deixam o código assíncrono com cara de síncrono.',
    selfCheck: [
      {
        question: 'Quantas vezes uma promise pode mudar de estado?',
        answer: 'Uma: de pendente para cumprida ou rejeitada.',
      },
      {
        question: 'Um erro lançado dentro de um `then` chega ao `catch` do fim da cadeia?',
        answer: 'Sim.',
      },
      {
        question: 'Qual método roda tanto no sucesso quanto na falha?',
        answer: '`finally`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Using promises',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Guide/Using_promises`,
      },
      {
        title: 'Promise',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise`,
      },
      {
        title: 'Promise.allSettled()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Promise/allSettled`,
      },
    ],
  },

  'async-e-await': {
    introduction: [
      '`async` e `await` não são um mecanismo novo: são uma forma de escrever código com promises que se lê de cima para baixo, como código síncrono, com `try...catch` para erros. Por baixo, continuam sendo promises e o mesmo laço de eventos da aula 4.1.',
    ],
    objectives: [
      'Reescrever cadeias de `then` com funções `async` e `await`',
      'Tratar erros de código assíncrono com `try`, `catch` e `finally`',
      'Explicar por que uma função `async` sempre devolve uma promise',
      'Diferenciar esperas em sequência de esperas em paralelo com `Promise.all`',
    ],
    priorKnowledge: [
      'Promises, `then`, `catch` e `finally` (aula 4.2).',
      '`try...catch` (JavaScript Básico, aula 5.6).',
    ],
    body: [
      { type: 'heading', text: 'A mesma lógica, outra escrita' },
      {
        type: 'code',
        sample: js(`
          // com then
          function carregarPainel() {
            return buscarUsuario(1)
              .then((usuario) => buscarCursos(usuario.id))
              .then((cursos) => render(cursos));
          }

          // com async/await
          async function carregarPainel() {
            const usuario = await buscarUsuario(1);
            const cursos = await buscarCursos(usuario.id);
            render(cursos);
          }
        `),
        explanation: [
          '`await` pausa a **função** até a promise se resolver e devolve o valor. A página não para: enquanto a função espera, outros eventos são tratados.',
          '`await` só pode ser usado dentro de funções `async` (e no nível principal de módulos).',
          'Uma função `async` sempre devolve uma promise, mesmo que você escreva `return 5`: quem a chama recebe `Promise<5>`.',
        ],
      },
      { type: 'heading', text: 'Erros com `try...catch`' },
      {
        type: 'code',
        sample: js(`
          async function carregarPainel() {
            carregando.hidden = false;
            try {
              const usuario = await buscarUsuario(1);
              const cursos = await buscarCursos(usuario.id);
              render(cursos);
            } catch (erro) {
              console.error(erro);
              mensagem.textContent = 'Não foi possível carregar o painel.';
            } finally {
              carregando.hidden = true;
            }
          }
        `),
        explanation: [
          'Uma promise rejeitada em um `await` lança o erro naquela linha, e o `catch` o recebe, como em código síncrono.',
          '`finally` roda nos dois casos, igual ao `finally` das promises.',
        ],
      },
      { type: 'heading', text: 'Sequência ou paralelo' },
      {
        type: 'code',
        sample: js(`
          // em sequência: ~600 ms (300 + 300)
          const cursos = await buscarCursos();
          const usuarios = await buscarUsuarios();

          // em paralelo: ~300 ms
          const [cursos2, usuarios2] = await Promise.all([buscarCursos(), buscarUsuarios()]);
        `),
        explanation: [
          'Cada `await` espera o anterior terminar. Se as operações não dependem uma da outra, essa espera é desperdício.',
          'Inicie as duas e espere as duas juntas com `Promise.all`.',
          'Quando a segunda depende do resultado da primeira (o `id` do usuário, por exemplo), a sequência é necessária.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: '`await` dentro de `forEach` não espera',
        text: '`lista.forEach(async (item) => { await salvar(item); })` dispara todas as funções e segue em frente sem esperar nenhuma. Para processar em sequência, use `for...of` com `await`; para processar em paralelo, `await Promise.all(lista.map(salvar))`.',
      },
      {
        type: 'comparison',
        title: 'Carregar o perfil e as notificações',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              async function iniciar() {
                const perfil = buscarPerfil();
                const notificacoes = buscarNotificacoes();
                render(perfil, notificacoes);
              }
            `),
            comment:
              'Sem `await`, `perfil` e `notificacoes` são promises pendentes, não os dados: `render` recebe objetos `Promise`.',
          },
          {
            verdict: 'correta',
            sample: js(`
              async function iniciar() {
                const perfil = await buscarPerfil();
                const notificacoes = await buscarNotificacoes();
                render(perfil, notificacoes);
              }
            `),
            comment:
              'Os dados chegam, mas as buscas independentes acontecem uma depois da outra, e não há tratamento de erro.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              async function iniciar() {
                try {
                  const [perfil, notificacoes] = await Promise.all([buscarPerfil(), buscarNotificacoes()]);
                  render(perfil, notificacoes);
                } catch (erro) {
                  mostrarErro(erro);
                }
              }
            `),
            comment:
              'As buscas rodam em paralelo, o código continua legível e o erro de qualquer uma é tratado.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reescrevendo com `async`/`await`',
        steps: [
          'Reescreva `carregar` com `async`, `await` e `try...catch...finally`, mantendo o mesmo comportamento.',
          'Observe o tempo total que o exemplo mostra no console, medido com `performance.now()`.',
          'As duas buscas são independentes: execute-as em paralelo e meça de novo.',
          'Troque o `ok` de uma das buscas para `false` e confirme que o erro é tratado.',
        ],
        sample: js(`
          const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
          async function buscarCursos(ok = true) { await esperar(400); if (!ok) throw new Error('Falha nos cursos'); return ['HTML', 'CSS']; }
          async function buscarAvisos(ok = true) { await esperar(400); if (!ok) throw new Error('Falha nos avisos'); return ['Prova na sexta']; }

          function carregar() {
            const inicio = performance.now();
            return buscarCursos()
              .then((cursos) => buscarAvisos().then((avisos) => console.log(cursos, avisos)))
              .catch((erro) => console.error(erro.message))
              .finally(() => console.log('tempo:', Math.round(performance.now() - inicio), 'ms'));
          }
          carregar();
        `),
        expected:
          'A versão em sequência leva cerca de 800 ms e a versão com `Promise.all`, cerca de 400 ms; com uma falha, o console mostra a mensagem do erro e o tempo.',
        hint: '`const [cursos, avisos] = await Promise.all([buscarCursos(), buscarAvisos()]);`',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o `await`',
        description:
          'A variável recebe uma promise, não o valor. Erros aparecem adiante, longe da causa.',
      },
      {
        title: '`await` em sequência sem necessidade',
        description: 'Operações independentes esperam uma pela outra. Use `Promise.all`.',
      },
      {
        title: '`await` dentro de `forEach`',
        description: 'O `forEach` não espera. Use `for...of` ou `Promise.all` com `map`.',
      },
    ],
    reflection: [
      {
        question: 'Se `await` "pausa" a função, por que a página não congela?',
        answer:
          'Porque a pausa é só da função: ela devolve o controle ao laço de eventos, que continua tratando cliques e atualizando a tela. Quando a promise se resolve, a continuação da função entra na fila de microtarefas.',
      },
      {
        question: 'Quando preferir `then` a `await`?',
        answer:
          'Em encadeamentos curtos, fora de funções `async`, ou quando se quer iniciar uma operação sem esperar por ela no ponto atual. Na maioria dos casos de lógica com várias etapas, `await` é mais legível.',
      },
    ],
    summary: [
      '`async`/`await` é uma forma de escrever código com promises de cima para baixo.',
      'Funções `async` sempre devolvem promises; `await` só existe dentro delas.',
      'Erros de `await` são tratados com `try...catch...finally`.',
      'Operações independentes devem rodar em paralelo com `Promise.all`.',
    ],
    glossary: [
      {
        term: 'Função assíncrona (`async`)',
        definition: 'Função que devolve uma promise e pode usar `await`.',
      },
      {
        term: '`await`',
        definition:
          'Operador que espera uma promise se resolver e devolve o valor ou lança o erro.',
      },
      {
        term: 'Execução em paralelo',
        definition: 'Início de várias operações assíncronas antes de esperar por qualquer uma.',
      },
    ],
    nextStep:
      'Com `async`/`await`, você já pode conversar com servidores. A próxima aula apresenta o `fetch` e o protocolo HTTP.',
    selfCheck: [
      {
        question: 'O que devolve `async function f() { return 5; }` quando chamada?',
        answer: 'Uma promise cumprida com o valor 5.',
      },
      {
        question:
          'Duas buscas independentes de 300 ms com `await` em sequência levam quanto tempo?',
        answer: 'Cerca de 600 ms; em paralelo, cerca de 300 ms.',
      },
      {
        question: 'Como processar uma lista em sequência com `await`?',
        answer: 'Com um laço `for...of` e `await` dentro dele.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'async function',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Statements/async_function`,
      },
      {
        title: 'await',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Operators/await`,
      },
      {
        title: 'How to use promises',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Extensions/Async_JS/Promises`,
      },
    ],
  },

  'consumindo-apis-com-fetch': {
    introduction: [
      'Uma API web é um conjunto de endereços que devolvem dados em vez de páginas. Seu JavaScript pede os dados com `fetch`, recebe uma resposta em JSON e desenha a interface. Para fazer isso bem, é preciso entender a conversa que acontece por baixo: o protocolo HTTP, com métodos, códigos de status e cabeçalhos.',
      'Nesta aula você vai consumir uma API com `fetch`, interpretar as respostas e enviar dados. No laboratório, use a API simulada do DevMaster, em `https://api.devmaster.example`: ela responde como uma API real, sem sair do seu navegador.',
    ],
    objectives: [
      'Consumir uma API REST com `fetch`, lendo o corpo em JSON',
      'Interpretar métodos HTTP (`GET`, `POST`, `DELETE`), códigos de status e cabeçalhos',
      'Explicar por que `fetch` não rejeita a promise em respostas de erro como 404 e 500',
      'Usar `POST` com os cabeçalhos adequados para enviar dados em JSON',
    ],
    priorKnowledge: [
      '`async`, `await` e `try...catch` (aula 4.3).',
      'Como a web funciona: cliente, servidor e endereços (HTML Básico, aula 1.1).',
      'Formulários: `method` e envio de dados (HTML Intermediário, aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'A conversa HTTP' },
      {
        type: 'list',
        items: [
          'O cliente envia uma **requisição**: um **método** (o que quer fazer), um **endereço** (com o que), **cabeçalhos** (informações extras) e, às vezes, um **corpo** (dados).',
          'O servidor devolve uma **resposta**: um **código de status** (como foi), cabeçalhos e um corpo.',
          'Métodos mais comuns: `GET` (ler), `POST` (criar), `PUT` e `PATCH` (alterar), `DELETE` (remover).',
          'Status: `2xx` sucesso (200 OK, 201 Created, 204 No Content); `4xx` erro do cliente (400 Bad Request, 401 sem autenticação, 403 sem permissão, 404 Not Found, 422 dados inválidos); `5xx` erro do servidor (500, 503).',
        ],
      },
      { type: 'heading', text: 'Lendo dados com `GET`' },
      {
        type: 'code',
        sample: js(`
          const resposta = await fetch('${API}/cursos?nivel=intermediario');
          console.log(resposta.status);                         // 200
          console.log(resposta.ok);                             // true (status 200 a 299)
          console.log(resposta.headers.get('Content-Type'));    // application/json; charset=utf-8
          console.log(resposta.headers.get('X-Total-Count'));   // quantos itens vieram

          const cursos = await resposta.json();
          console.log(cursos);
        `),
        explanation: [
          'São dois `await`: o primeiro espera os **cabeçalhos** chegarem; o segundo (`json()`) espera o **corpo** e o converte.',
          'Parâmetros de consulta (`?nivel=intermediario`) filtram os dados. Para montá-los com segurança, use `URLSearchParams`: `new URLSearchParams({ busca: texto })` codifica espaços e acentos.',
          '`X-Total-Count` é um cabeçalho comum em APIs para informar o total de itens.',
        ],
      },
      { type: 'heading', text: '`fetch` só rejeita em falha de rede' },
      {
        type: 'code',
        sample: js(`
          const resposta = await fetch('${API}/cursos/999');
          console.log(resposta.ok, resposta.status); // false 404 — e nenhum erro foi lançado!

          if (!resposta.ok) {
            const corpo = await resposta.json().catch(() => null);
            throw new Error(corpo?.erro ?? \`Erro \${resposta.status}\`);
          }
        `),
        explanation: [
          'Para o `fetch`, uma resposta 404 ou 500 é uma resposta bem-sucedida **do ponto de vista da rede**: o servidor respondeu. A promise só é rejeitada quando não há resposta (sem conexão, endereço inexistente, bloqueio).',
          'Por isso, **sempre** verifique `resposta.ok` (ou `status`) antes de usar os dados.',
          'Muitas APIs enviam um corpo explicando o erro; a API do laboratório envia `{ "erro": "..." }`.',
        ],
      },
      { type: 'heading', text: 'Enviando dados com `POST`' },
      {
        type: 'code',
        sample: js(`
          const resposta = await fetch('${API}/tarefas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo: 'Estudar HTTP' }),
          });
          console.log(resposta.status);                  // 201
          console.log(resposta.headers.get('Location')); // /tarefas/4
          const criada = await resposta.json();
        `),
        explanation: [
          '`method`, `headers` e `body` vão no segundo argumento. O corpo precisa ser texto: `JSON.stringify`.',
          '`Content-Type: application/json` avisa o servidor do formato do corpo.',
          '201 Created indica que algo foi criado; o cabeçalho `Location` aponta o endereço do novo recurso.',
          'Na API do laboratório, um título vazio devolve 422 e um corpo que não é JSON devolve 400.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'APIs reais, CORS e chaves',
        text: 'Fora do laboratório, o navegador só deixa sua página ler respostas de outro domínio se o servidor permitir, por meio de cabeçalhos CORS. Muitas APIs públicas permitem; outras exigem um servidor intermediário. E nunca coloque chaves secretas de API no JavaScript do navegador: qualquer pessoa pode lê-las no código-fonte.',
      },
      {
        type: 'comparison',
        title: 'Buscar um curso pelo `id`',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const curso = await fetch(\`${API}/cursos/\${id}\`).json();
              titulo.textContent = curso.titulo;
            `),
            comment:
              '`.json()` é chamado na promise, não na resposta (erro de tipo), e não há verificação de status: um 404 seria tratado como dado.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const resposta = await fetch(\`${API}/cursos/\${id}\`);
              if (!resposta.ok) throw new Error(\`Erro \${resposta.status}\`);
              const curso = await resposta.json();
              titulo.textContent = curso.titulo;
            `),
            comment:
              'Dois `await` e verificação de status. A mensagem de erro é genérica e o `id` vai direto para o endereço.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              async function buscarJson(caminho) {
                const resposta = await fetch(new URL(caminho, '${API}'));
                const corpo = await resposta.json().catch(() => null);
                if (!resposta.ok) throw new Error(corpo?.erro ?? \`Erro \${resposta.status}\`);
                return corpo;
              }
              const curso = await buscarJson(\`/cursos/\${encodeURIComponent(id)}\`);
              titulo.textContent = curso.titulo;
            `),
            comment:
              'Uma função reutilizável verifica o status, aproveita a mensagem da API e lida com corpo inválido; o `id` é codificado antes de entrar no endereço.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Catálogo de cursos da API',
        steps: [
          'Execute o exemplo e veja no console o status, os cabeçalhos e os dados.',
          'Mostre os cursos na lista e o total no parágrafo `#total`, lido do cabeçalho `X-Total-Count`.',
          'Faça o seletor de nível refazer a busca com `?nivel=` usando `URLSearchParams`.',
          'Busque `/cursos/999` e trate o 404 mostrando a mensagem da API.',
          'Crie uma tarefa com `POST /tarefas` e mostre o status e o cabeçalho `Location`.',
        ],
        sample: html(`
          <label>Nível
            <select id="nivel"><option value="">Todos</option><option value="basico">Básico</option><option value="intermediario">Intermediário</option><option value="avancado">Avançado</option></select>
          </label>
          <p id="total"></p>
          <ul id="cursos"></ul>
          <script>
            const API = '${API}';
            async function carregar() {
              const resposta = await fetch(API + '/cursos');
              console.log(resposta.status, resposta.headers.get('X-Total-Count'));
              const cursos = await resposta.json();
              console.log(cursos);
            }
            carregar();
          </script>
        `),
        expected:
          'A lista mostra os 8 cursos ("Total: 8"), e o filtro "Intermediário" mostra 4. A busca de `/cursos/999` mostra "Não existe item com id 999 em /cursos.", e o `POST` devolve 201 com `Location` apontando para a nova tarefa.',
        hint: '`const params = new URLSearchParams(); if (nivel) params.set("nivel", nivel); fetch(API + "/cursos?" + params);`',
      },
    ],
    mistakes: [
      {
        title: 'Não verificar `resposta.ok`',
        description:
          '`fetch` não rejeita em 404 ou 500. Sem a verificação, mensagens de erro são tratadas como dados.',
      },
      {
        title: 'Esquecer o segundo `await`',
        description: '`resposta.json()` também devolve uma promise.',
      },
      {
        title: 'Enviar objeto sem `JSON.stringify`',
        description:
          'O corpo vira o texto "[object Object]". Converta e informe `Content-Type: application/json`.',
      },
    ],
    reflection: [
      {
        question: 'Por que faz sentido que `fetch` não rejeite em respostas 404?',
        answer:
          'Porque a comunicação funcionou: o servidor recebeu o pedido e respondeu. Cabe à aplicação decidir o que um 404 significa (às vezes, é um resultado esperado, como "usuário ainda não tem perfil"). A rejeição fica reservada para quando não houve resposta.',
      },
      {
        question: 'Que informação um código de status dá que o corpo da resposta pode não dar?',
        answer:
          'A categoria do resultado, de forma padronizada: qualquer cliente sabe que 4xx é erro de quem pediu e 5xx é erro do servidor, mesmo sem entender o formato do corpo. Isso orienta a mensagem para a pessoa e a decisão de tentar de novo.',
      },
    ],
    summary: [
      'HTTP: requisição com método, endereço, cabeçalhos e corpo; resposta com status, cabeçalhos e corpo.',
      '`fetch` devolve a resposta; `resposta.json()` lê o corpo. São dois `await`.',
      '`fetch` só rejeita em falha de rede; verifique sempre `resposta.ok`.',
      'Para enviar JSON: `method`, `Content-Type: application/json` e `JSON.stringify`.',
    ],
    glossary: [
      {
        term: 'API REST',
        definition:
          'Estilo de API em que recursos têm endereços e são manipulados com métodos HTTP.',
      },
      {
        term: 'Código de status',
        definition: 'Número de três dígitos que resume o resultado de uma requisição HTTP.',
      },
      {
        term: 'CORS',
        definition:
          'Mecanismo pelo qual um servidor permite que páginas de outros domínios leiam suas respostas.',
      },
    ],
    nextStep:
      'Requisições demoram e falham. A próxima aula trata de representar na interface os estados de carregamento, vazio, erro e sucesso, com repetição e cancelamento.',
    selfCheck: [
      {
        question: 'Uma resposta com status 404 faz a promise do `fetch` ser rejeitada?',
        answer: 'Não; `resposta.ok` fica `false`, mas a promise é cumprida.',
      },
      {
        question: 'Que status indica que um recurso foi criado?',
        answer: '201 Created.',
      },
      {
        question: 'Qual cabeçalho informa o formato do corpo enviado?',
        answer: '`Content-Type`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Using the Fetch API',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Fetch_API/Using_Fetch`,
      },
      {
        title: 'HTTP response status codes',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTTP/Reference/Status`,
      },
      {
        title: 'HTTP request methods',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTTP/Reference/Methods`,
      },
      {
        title: 'Cross-Origin Resource Sharing (CORS)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTTP/Guides/CORS`,
      },
    ],
  },

  'tratamento-de-erros-e-estados-de-carregamento': {
    introduction: [
      'Uma busca na rede tem pelo menos quatro desfechos: ainda carregando, sucesso com dados, sucesso sem nenhum resultado e erro. Interfaces que só pensam no sucesso deixam a pessoa diante de uma tela em branco, sem saber se deve esperar, tentar de novo ou desistir.',
      'Nesta aula você vai modelar esses estados explicitamente, anunciá-los a quem usa leitor de tela, oferecer nova tentativa e cancelar buscas que ficaram obsoletas.',
    ],
    objectives: [
      'Representar os estados carregando, vazio, erro e sucesso em uma única variável de estado',
      'Diferenciar falhas de rede, erros HTTP e dados inválidos e escrever mensagens adequadas a cada um',
      'Interromper requisições obsoletas com `AbortController`',
      'Anunciar mudanças de estado com uma região `aria-live`',
    ],
    priorKnowledge: ['`fetch` e HTTP (aula 4.4).', 'Estado e renderização (aula 2.5).'],
    body: [
      { type: 'heading', text: 'Um estado, quatro situações' },
      {
        type: 'code',
        sample: js(`
          const estado = { situacao: 'inicial', cursos: [], erro: '' };
          // situacao: 'inicial' | 'carregando' | 'sucesso' | 'vazio' | 'erro'

          function render() {
            carregando.hidden = estado.situacao !== 'carregando';
            vazio.hidden = estado.situacao !== 'vazio';
            painelErro.hidden = estado.situacao !== 'erro';
            mensagemErro.textContent = estado.erro;
            lista.replaceChildren(...estado.cursos.map(criarItem));
            botaoBuscar.disabled = estado.situacao === 'carregando';
          }
        `),
        explanation: [
          'Uma única variável (`situacao`) impede combinações impossíveis, como "carregando" e "erro" visíveis ao mesmo tempo, que acontecem quando cada indicador tem sua própria variável booleana.',
          'Desativar o botão durante a busca evita pedidos duplicados.',
        ],
      },
      { type: 'heading', text: 'Três tipos de falha' },
      {
        type: 'code',
        sample: js(`
          async function buscar(texto, signal) {
            let resposta;
            try {
              resposta = await fetch(\`${API}/cursos?\${new URLSearchParams({ busca: texto })}\`, { signal });
            } catch (erro) {
              if (erro.name === 'AbortError') throw erro;
              throw new Error('Sem conexão. Verifique sua internet e tente de novo.');
            }
            if (!resposta.ok) {
              throw new Error(resposta.status >= 500
                ? 'O serviço está com problemas. Tente de novo em alguns minutos.'
                : 'Não foi possível fazer a busca.');
            }
            const dados = await resposta.json().catch(() => null);
            if (!Array.isArray(dados)) throw new Error('A resposta veio em um formato inesperado.');
            return dados;
          }
        `),
        explanation: [
          '**Rede**: `fetch` rejeita (sem conexão, servidor inacessível). Tentar de novo pode resolver.',
          '**HTTP**: o servidor respondeu com erro. 5xx costuma ser temporário; 4xx geralmente indica um problema no pedido.',
          '**Dados**: o corpo não é JSON ou não tem o formato esperado. Tentar de novo raramente resolve.',
          'As mensagens dizem o que aconteceu e o que fazer, sem jargão técnico. O detalhe técnico vai para o console.',
        ],
      },
      { type: 'heading', text: 'Cancelando buscas obsoletas' },
      {
        type: 'code',
        sample: js(`
          let controle;
          campo.addEventListener('input', async () => {
            controle?.abort();                 // cancela a busca anterior
            controle = new AbortController();
            estado.situacao = 'carregando';
            render();
            try {
              const cursos = await buscar(campo.value, controle.signal);
              estado.cursos = cursos;
              estado.situacao = cursos.length ? 'sucesso' : 'vazio';
            } catch (erro) {
              if (erro.name === 'AbortError') return; // substituída por uma busca mais nova
              estado.situacao = 'erro';
              estado.erro = erro.message;
            }
            render();
          });
        `),
        explanation: [
          'Ao digitar rápido, várias buscas ficam em andamento. Sem cancelamento, uma resposta antiga que chegue por último sobrescreve a mais nova: a lista mostra o resultado de "jav" quando a pessoa digitou "javascript".',
          '`abort()` rejeita a promise do `fetch` com `AbortError`, que deve ser ignorado (não é um erro para a pessoa).',
        ],
      },
      { type: 'heading', text: 'Anunciando o estado' },
      {
        type: 'code',
        sample: html(`
          <p id="status" role="status" aria-live="polite"></p>
        `),
        explanation: [
          'Mudanças de conteúdo não são anunciadas automaticamente por leitores de tela. Uma região `role="status"` (que implica `aria-live="polite"`) anuncia o novo texto quando a pessoa termina o que está ouvindo.',
          'Atualize o texto com "Carregando...", "4 cursos encontrados", "Nenhum curso encontrado" ou a mensagem de erro.',
          'A região precisa existir na página antes da mudança; inseri-la já com o texto pode não ser anunciado.',
        ],
      },
      {
        type: 'comparison',
        title: 'Busca de cursos',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              campo.addEventListener('input', async () => {
                const cursos = await (await fetch(API + '/cursos?busca=' + campo.value)).json();
                lista.replaceChildren(...cursos.map(criarItem));
              });
            `),
            comment:
              'Sem indicação de carregamento, sem tratamento de erro, sem mensagem de vazio, sem codificação do texto e com risco de respostas fora de ordem.',
          },
          {
            verdict: 'correta',
            sample: js(`
              campo.addEventListener('input', async () => {
                status.textContent = 'Carregando...';
                try {
                  const cursos = await buscar(campo.value);
                  lista.replaceChildren(...cursos.map(criarItem));
                  status.textContent = cursos.length ? \`\${cursos.length} cursos\` : 'Nenhum curso encontrado.';
                } catch (erro) {
                  status.textContent = erro.message;
                }
              });
            `),
            comment:
              'Estados comunicados e anunciados (se `status` for uma região `aria-live`). Respostas antigas ainda podem sobrescrever as novas.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              let controle;
              campo.addEventListener('input', async () => {
                controle?.abort();
                controle = new AbortController();
                definirSituacao('carregando');
                try {
                  const cursos = await buscar(campo.value, controle.signal);
                  definirSituacao(cursos.length ? 'sucesso' : 'vazio', { cursos });
                } catch (erro) {
                  if (erro.name !== 'AbortError') definirSituacao('erro', { erro: erro.message });
                }
              });
            `),
            comment:
              'Estado único renderizado, busca anterior cancelada, cancelamento não tratado como erro. `definirSituacao` atualiza o estado, a região de status e chama `render`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Busca com todos os estados',
        steps: [
          'Implemente a busca de cursos com os estados carregando, sucesso, vazio e erro, usando a API do laboratório.',
          'Acrescente `atraso=1500` ao endereço para ver o estado de carregamento com calma.',
          'Simule os três tipos de falha: `falha=rede`, `status=503` e o endereço `/json-invalido`. Confira a mensagem de cada um.',
          'Implemente o botão "Tentar de novo" no painel de erro.',
          'Cancele a busca anterior a cada tecla e confirme que só a última resposta é exibida.',
        ],
        sample: html(`
          <label>Buscar cursos <input id="busca" type="search"></label>
          <p id="status" role="status"></p>
          <div id="erro" hidden><p id="mensagem-erro"></p><button type="button" id="tentar">Tentar de novo</button></div>
          <ul id="lista"></ul>
          <script>
            const API = '${API}';
            // dica: experimente API + '/cursos?atraso=1500&busca=' + ...
          </script>
        `),
        expected:
          'Durante a busca aparece "Carregando..."; com resultados, a contagem; sem resultados, "Nenhum curso encontrado."; cada falha mostra sua mensagem e o botão "Tentar de novo" repete a última busca. Ao digitar rápido, a lista mostra sempre o resultado do texto final.',
        hint: 'Os parâmetros de simulação podem ser combinados: `?busca=html&atraso=1500&falha=rede`.',
      },
    ],
    mistakes: [
      {
        title: 'Só pensar no sucesso',
        description:
          'Sem estados de carregamento, vazio e erro, a pessoa não sabe o que está acontecendo.',
      },
      {
        title: 'Tratar o cancelamento como erro',
        description:
          '`AbortError` significa que a busca foi substituída. Ignore-o em vez de mostrar uma mensagem.',
      },
      {
        title: 'Mensagens técnicas para a pessoa',
        description:
          '"TypeError: Failed to fetch" não orienta ninguém. Diga o que aconteceu e o que fazer; registre o detalhe no console.',
      },
    ],
    reflection: [
      {
        question:
          'Por que uma única variável de situação é melhor do que vários booleanos (`carregando`, `temErro`)?',
        answer:
          'Porque os booleanos permitem combinações impossíveis (carregando e com erro), e cada mudança precisa lembrar de atualizar todos. Com uma variável, cada situação exclui as outras por construção.',
      },
      {
        question: 'Que problema o cancelamento resolve além de economizar rede?',
        answer:
          'A condição de corrida: respostas que chegam fora de ordem. Sem cancelamento, a resposta de uma busca antiga pode chegar depois da mais nova e sobrescrevê-la, mostrando resultados que não correspondem ao que está no campo.',
      },
    ],
    summary: [
      'Modele carregando, sucesso, vazio e erro em uma única variável de estado.',
      'Diferencie falha de rede, erro HTTP e dados inválidos, com mensagens que orientam.',
      'Cancele buscas obsoletas com `AbortController` e ignore o `AbortError`.',
      'Anuncie mudanças com uma região `role="status"`.',
    ],
    glossary: [
      {
        term: 'Condição de corrida',
        definition: 'Erro causado pela ordem imprevisível em que operações assíncronas terminam.',
      },
      {
        term: 'Região viva (`aria-live`)',
        definition: 'Área da página cujas mudanças são anunciadas por leitores de tela.',
      },
      {
        term: 'Estado vazio',
        definition: 'Situação em que a operação teve sucesso, mas não há dados a mostrar.',
      },
    ],
    nextStep:
      'Com o módulo concluído, construa o projeto "Aplicação com consumo de API". O módulo 5 trata da organização e da qualidade de aplicações maiores.',
    selfCheck: [
      {
        question: 'Que erro o `fetch` lança quando a requisição é cancelada?',
        answer: 'Um erro com `name` igual a "AbortError".',
      },
      {
        question: 'Um status 503 é erro de quem pediu ou do servidor?',
        answer: 'Do servidor (família 5xx).',
      },
      {
        question: 'Que atributo faz um parágrafo anunciar suas mudanças de forma educada?',
        answer: '`role="status"` (ou `aria-live="polite"`).',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Response: ok property',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Response/ok`,
      },
      {
        title: 'AbortController',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/AbortController`,
      },
      {
        title: 'ARIA: status role',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Accessibility/ARIA/Reference/Roles/status_role`,
      },
    ],
  },
};
