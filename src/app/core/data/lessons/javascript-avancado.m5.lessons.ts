import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN, text } from './helpers';

// JavaScript Avançado — Módulo 5: Estruturas de dados, desempenho e segurança

const REF = `${MDN}/Web/JavaScript/Reference`;
const API = `${MDN}/Web/API`;

export const MODULE_5: CourseLessonContent = {
  'map-set-e-o-protocolo-de-iteracao': {
    introduction: [
      'Até aqui, quase todos os dados do curso foram guardados em arrays e objetos literais. Eles resolvem muito, mas não tudo: um objeto usado como dicionário herda chaves de `Object.prototype` e transforma toda chave em texto, e um array usado para "já vi este valor?" percorre todos os itens a cada pergunta. O JavaScript tem estruturas próprias para esses casos, `Map` e `Set`, que nenhum curso anterior apresentou.',
      'Nesta aula você vai escolher a estrutura adequada pelo tipo de chave e pela operação mais frequente, usar `WeakMap` para associar dados a objetos sem impedir a coleta de lixo e entender o **protocolo de iteração**, que é o que permite usar `for...of`, o operador spread e a desestruturação com qualquer objeto, inclusive os seus.',
    ],
    objectives: [
      'Escolher entre objeto, `Map`, `Set` e `WeakMap` pelo tipo de chave e pela operação mais frequente',
      'Usar `Map` e `Set` para indexar, contar, agrupar e remover duplicatas',
      'Explicar o protocolo de iteração (`Symbol.iterator` e `next`) e os recursos da linguagem que dependem dele',
      'Construir objetos iteráveis com funções geradoras',
    ],
    priorKnowledge: [
      'Arrays e métodos `map`, `filter` e `reduce` (JavaScript Intermediário, aulas 1.1 a 1.3).',
      'Objetos e desestruturação (JavaScript Intermediário, aulas 1.4 e 1.5).',
      'Cadeia de protótipos e poluição de protótipo (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'O problema do objeto como dicionário' },
      {
        type: 'code',
        sample: js(`
          const texto = 'o construtor e o constructor';
          const contagem = {};
          for (const palavra of texto.split(' ')) {
            contagem[palavra] = (contagem[palavra] || 0) + 1;
          }
          console.log(contagem.o);           // 2
          console.log(contagem.constructor); // 'function Object() { [native code] }1'
        `),
        explanation: [
          '`contagem.constructor` não começa vazio: é herdado de `Object.prototype` (aula 2.1). O `||` encontra uma função, e `+ 1` concatena o código dela com o número.',
          'Com chaves vindas de fora (palavras, nomes de usuário, parâmetros de URL), qualquer nome herdado (`toString`, `constructor`, `__proto__`) vira um defeito ou uma falha de segurança.',
          'Objetos também convertem toda chave em texto: `obj[1]` e `obj["1"]` são a mesma chave, e um objeto usado como chave vira `"[object Object]"`.',
        ],
      },
      { type: 'heading', text: '`Map`: chaves de qualquer tipo, sem herança' },
      {
        type: 'code',
        sample: js(`
          const contagem = new Map();
          for (const palavra of 'o construtor e o constructor'.split(' ')) {
            contagem.set(palavra, (contagem.get(palavra) ?? 0) + 1);
          }
          console.log(contagem.get('constructor'), contagem.get('o'), contagem.size); // 1 2 4

          const vistoEm = new Map();
          const botao = { id: 'salvar' };
          vistoEm.set(botao, '10:42');        // um objeto como chave
          vistoEm.set(1, 'número');
          vistoEm.set('1', 'texto');           // chave diferente de 1
          console.log(vistoEm.get(botao), vistoEm.get(1), vistoEm.get('1')); // '10:42' 'número' 'texto'

          for (const [palavra, vezes] of contagem) console.log(palavra, vezes);
        `),
        explanation: [
          '`Map` não herda chaves: começa realmente vazio. `get`, `set`, `has` e `delete` são as operações, e `size` dá a quantidade sem precisar de `Object.keys`.',
          'Chaves mantêm o tipo e podem ser objetos, comparados por identidade.',
          'A iteração segue a **ordem de inserção** e entrega pares `[chave, valor]`.',
          'A MDN registra que `Map` tem melhor desempenho em cenários com inserções e remoções frequentes de pares.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          const produtos = [
            { id: 7, nome: 'Caderno', categoria: 'papelaria' },
            { id: 9, nome: 'Caneta', categoria: 'papelaria' },
            { id: 12, nome: 'Mochila', categoria: 'bolsas' },
          ];

          const porId = new Map(produtos.map((p) => [p.id, p]));
          console.log(porId.get(12).nome); // 'Mochila': busca direta, sem find()

          const porCategoria = Map.groupBy(produtos, (p) => p.categoria);
          console.log([...porCategoria.keys()]); // ['papelaria', 'bolsas']

          const comoObjeto = Object.fromEntries(porId); // conversão para JSON, se preciso
        `),
        explanation: [
          'O construtor aceita uma lista de pares: indexar por id passa a ser uma linha, e cada busca deixa de percorrer o array.',
          '`Map.groupBy` agrupa por uma chave calculada e devolve um `Map` com um array para cada chave. Na consulta à MDN em 09/12/2026, o recurso aparece como Baseline amplamente disponível; em navegadores mais antigos, o mesmo resultado se obtém com um laço e `get`/`set`.',
          '`JSON.stringify` não serializa o conteúdo de um `Map`: converta com `Object.fromEntries` ou `[...mapa]` antes de salvar.',
        ],
      },
      { type: 'heading', text: '`Set`: valores únicos e pertencimento rápido' },
      {
        type: 'code',
        sample: js(`
          const tags = ['js', 'css', 'js', 'html', 'css'];
          const unicas = [...new Set(tags)];
          console.log(unicas); // ['js', 'css', 'html']

          const favoritos = new Set([7, 12]);
          console.log(favoritos.has(12)); // true, sem percorrer uma lista

          const emEstoque = new Set([7, 9]);
          const favoritosEmEstoque = [...favoritos].filter((id) => emEstoque.has(id));
          console.log(favoritosEmEstoque); // [7]
        `),
        explanation: [
          'Um `Set` guarda cada valor uma vez; espalhá-lo em um array remove duplicatas preservando a ordem.',
          '`has` responde sem percorrer os itens, enquanto `array.includes` percorre o array a cada chamada. Em laços que perguntam "está na lista?" milhares de vezes, a diferença é grande.',
          'Operações de conjunto como `union` e `intersection` existem como métodos de `Set`, mas a MDN as classifica como "Baseline 2024, recém-disponível" (consulta em 09/12/2026). O `filter` com `has` funciona em qualquer navegador.',
        ],
      },
      { type: 'heading', text: '`WeakMap`: dados associados a objetos' },
      {
        type: 'code',
        sample: js(`
          const cliques = new WeakMap();

          function registrarClique(elemento) {
            cliques.set(elemento, (cliques.get(elemento) ?? 0) + 1);
            return cliques.get(elemento);
          }

          const botao = document.createElement('button');
          registrarClique(botao);
          console.log(registrarClique(botao)); // 2
          // Se o botão for removido e não houver outra referência a ele,
          // a entrada do WeakMap pode ser coletada junto com o botão.
        `),
        explanation: [
          'Em um `WeakMap`, as chaves são objetos referenciados de forma **fraca**: a entrada não impede que o objeto seja coletado pelo coletor de lixo.',
          'Por isso ele não é iterável e não tem `size`: o conteúdo pode mudar a qualquer momento.',
          'É a escolha para guardar metadados de elementos do DOM ou caches por objeto sem vazar memória.',
        ],
      },
      { type: 'heading', text: 'O protocolo de iteração' },
      {
        type: 'paragraph',
        text: 'Um objeto é **iterável** quando tem um método na chave `Symbol.iterator` que devolve um **iterador**: um objeto com o método `next()`, que retorna `{ value, done }`. `for...of`, o spread (`[...x]`), a desestruturação de arrays, `Array.from`, `new Map(x)`, `new Set(x)` e `Promise.all` funcionam com qualquer iterável, e não só com arrays.',
      },
      {
        type: 'code',
        sample: js(`
          const iterador = ['a', 'b'][Symbol.iterator]();
          console.log(iterador.next()); // { value: 'a', done: false }
          console.log(iterador.next()); // { value: 'b', done: false }
          console.log(iterador.next()); // { value: undefined, done: true }

          class Intervalo {
            constructor(inicio, fim) {
              this.inicio = inicio;
              this.fim = fim;
            }
            *[Symbol.iterator]() {
              for (let n = this.inicio; n <= this.fim; n++) yield n;
            }
          }

          const semana = new Intervalo(1, 7);
          console.log([...semana]);          // [1, 2, 3, 4, 5, 6, 7]
          const [primeiro, segundo] = semana;
          console.log(primeiro, segundo);    // 1 2
        `),
        explanation: [
          'Uma **função geradora** (`function*`) devolve um iterador automaticamente; cada `yield` entrega um valor e pausa a função até o próximo `next()`.',
          'Com `*[Symbol.iterator]()`, a classe `Intervalo` da aula 2.2 passa a funcionar com todos os recursos que consomem iteráveis.',
          'Geradores são **preguiçosos**: só calculam o próximo valor quando ele é pedido, o que permite sequências enormes ou infinitas sem criar arrays.',
        ],
      },
      {
        type: 'comparison',
        title: 'Contando acessos por nome de usuário',
        text: 'Os nomes vêm de um formulário público, ou seja, de fora da aplicação.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const acessos = {};
              function registrar(usuario) {
                acessos[usuario] = (acessos[usuario] || 0) + 1;
              }
              registrar('ana');
              registrar('constructor');
              console.log(acessos.constructor); // texto com o código de Object, e não 1
            `),
            comment:
              'Chaves herdadas de `Object.prototype` corrompem a contagem, e um nome como `__proto__` nem chega a ser gravado. Contar o total de usuários exige `Object.keys(acessos).length`.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const acessos = Object.create(null);
              function registrar(usuario) {
                acessos[usuario] = (acessos[usuario] ?? 0) + 1;
              }
              registrar('constructor');
              console.log(acessos.constructor); // 1
            `),
            comment:
              'Um objeto sem protótipo não herda chaves, e o problema desaparece. Mas as chaves continuam convertidas para texto, e o objeto não tem `size` nem iteração em pares.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const acessos = new Map();
              function registrar(usuario) {
                acessos.set(usuario, (acessos.get(usuario) ?? 0) + 1);
              }
              registrar('ana');
              registrar('constructor');
              console.log(acessos.get('constructor'), acessos.size); // 1 2
            `),
            comment:
              'A estrutura feita para dicionários: sem chaves herdadas, com `size`, iteração na ordem de inserção e bom desempenho para inserções frequentes.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Índices e iteráveis para um catálogo',
        text: 'Faça no laboratório.',
        steps: [
          'A partir do array de produtos da aula, crie um `Map` por id e uma função `buscarPorId(id)` que devolve `undefined` para ids inexistentes.',
          'Crie um `Set` com as categorias e exiba quantas categorias diferentes existem.',
          'Escreva uma função geradora `paginas(itens, tamanho)` que entrega fatias do array, uma por vez.',
          'Use `for...of` com `paginas(produtos, 2)` para exibir cada página e `[...paginas(produtos, 2)].length` para contar as páginas.',
        ],
        expected:
          '`buscarPorId(12).nome` devolve "Mochila" e `buscarPorId(99)` devolve `undefined`. O `Set` de categorias tem tamanho 2. `paginas(produtos, 2)` entrega duas páginas: a primeira com Caderno e Caneta e a segunda só com Mochila, e o spread confirma que são 2 páginas.',
        hint: 'Dentro da geradora, use `for (let i = 0; i < itens.length; i += tamanho) yield itens.slice(i, i + tamanho);`.',
      },
    ],
    mistakes: [
      {
        title: 'Usar objeto literal como dicionário de chaves externas',
        description:
          'Chaves como `constructor` e `__proto__` colidem com a herança. Use `Map` ou `Object.create(null)`.',
      },
      {
        title: 'Acessar `Map` com colchetes',
        description:
          '`mapa["chave"] = 1` cria uma propriedade no objeto `Map`, e não uma entrada: `mapa.get("chave")` continua `undefined`. Use `set` e `get`.',
      },
      {
        title: 'Salvar um `Map` com `JSON.stringify`',
        description:
          'O resultado é `"{}"`. Converta antes com `Object.fromEntries(mapa)` ou `[...mapa]`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que `Set.has` é preferível a `array.includes` em um laço com milhares de verificações?',
        answer:
          'Porque `includes` percorre o array a cada chamada, e o custo cresce com o tamanho da lista, enquanto o `Set` responde se o valor existe sem percorrer os itens. Em um laço, a diferença se multiplica pelo número de verificações.',
      },
      {
        question: 'Por que um `WeakMap` não pode ser percorrido?',
        answer:
          'Porque as entradas desaparecem quando as chaves são coletadas pelo coletor de lixo, o que pode acontecer a qualquer momento. Permitir a iteração exporia esse comportamento não determinístico.',
      },
    ],
    summary: [
      'Objetos usados como dicionário herdam chaves e convertem tudo em texto.',
      '`Map` aceita chaves de qualquer tipo, não herda entradas e itera na ordem de inserção.',
      '`Set` guarda valores únicos e responde a pertencimento sem percorrer itens.',
      '`WeakMap` associa dados a objetos sem impedir a coleta de lixo.',
      'O protocolo de iteração (`Symbol.iterator` e `next`) é a base de `for...of`, spread e desestruturação; geradores o implementam com facilidade.',
    ],
    glossary: [
      {
        term: '`Map`',
        definition: 'Coleção de pares chave-valor com chaves de qualquer tipo.',
      },
      {
        term: '`Set`',
        definition: 'Coleção de valores únicos.',
      },
      {
        term: '`WeakMap`',
        definition: 'Mapa com chaves de objeto mantidas por referência fraca, não iterável.',
      },
      {
        term: 'Iterável',
        definition: 'Objeto com o método `Symbol.iterator`, consumido por `for...of` e spread.',
      },
      {
        term: 'Função geradora',
        definition: 'Função declarada com `function*` que produz valores sob demanda com `yield`.',
      },
    ],
    nextStep:
      'Estruturas adequadas reduzem o trabalho, mas alguns cálculos continuam pesados demais para a thread principal. A próxima aula os move para Web Workers.',
    selfCheck: [
      {
        question: 'Qual estrutura remove duplicatas de um array de forma direta?',
        answer: '`Set`: `[...new Set(array)]`.',
      },
      {
        question: 'Em um `Map`, `1` e `"1"` são a mesma chave?',
        answer: 'Não; o `Map` preserva o tipo da chave.',
      },
      {
        question: 'O que um iterador devolve a cada chamada de `next()`?',
        answer: 'Um objeto `{ value, done }`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Map',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Map`,
      },
      {
        title: 'Set',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Set`,
      },
      {
        title: 'Iteration protocols',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Iteration_protocols`,
      },
      {
        title: 'WeakMap',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/WeakMap`,
      },
    ],
  },

  'web-workers-e-tarefas-longas': {
    introduction: [
      'No JavaScript Intermediário (aula 4.1) foi dito que os Web Workers seriam tratados no nível avançado. Esta aula cumpre essa promessa. Na aula 3.4 você dividiu uma tarefa longa em partes para que a página continuasse respondendo. Isso funciona, mas o trabalho continua disputando a mesma thread com cliques, digitação e pintura. Para cálculos realmente pesados, como processar uma planilha grande, comprimir uma imagem ou fazer uma busca em milhares de registros, existe uma saída melhor: executar o código em **outra thread**.',
      'Um **Web Worker** executa um script em paralelo com a página, sem acesso ao DOM, e conversa com ela por mensagens. Nesta aula você vai criar Workers, trocar mensagens, medir o custo da cópia dos dados, cancelar cálculos e decidir quando um Worker compensa.',
    ],
    objectives: [
      'Implementar um Web Worker que executa um cálculo pesado e comunica o progresso por mensagens',
      'Explicar as restrições de um Worker (sem DOM, escopo próprio) e o custo da cópia estruturada dos dados',
      'Controlar o ciclo de vida de um Worker, tratando erros e cancelando cálculos com `terminate`',
      'Decidir entre dividir a tarefa na thread principal e usar um Worker conforme o tipo de trabalho',
    ],
    priorKnowledge: [
      'Event loop, tarefas longas e divisão de trabalho (aula 3.4).',
      'Promises e tratamento de erros assíncronos (aula 3.5).',
      'Código síncrono e assíncrono (JavaScript Intermediário, aula 4.1).',
    ],
    body: [
      { type: 'heading', text: 'Uma thread separada' },
      {
        type: 'code',
        sample: js(
          `
          // principal.js
          const worker = new Worker('./primos-worker.js', { type: 'module' });
          worker.postMessage({ limite: 5_000_000 });
          worker.addEventListener('message', (evento) => {
            console.log('primos encontrados:', evento.data.quantidade);
          });

          // primos-worker.js
          self.addEventListener('message', (evento) => {
            const quantidade = contarPrimos(evento.data.limite);
            self.postMessage({ quantidade });
          });
          `,
          'Dois arquivos: a página e o Worker',
        ),
        explanation: [
          '`new Worker(url)` baixa e executa o script em outra thread. Com `{ type: "module" }`, o Worker pode usar `import`.',
          'Dentro do Worker, `self` é o escopo global. Não existe `window` nem `document`: o Worker não toca no DOM.',
          'A comunicação é feita só por mensagens: `postMessage` envia, e o evento `message` recebe em `evento.data`.',
        ],
      },
      { type: 'heading', text: 'Worker no laboratório' },
      {
        type: 'paragraph',
        text: 'O laboratório tem um único arquivo de script, mas aceita Workers criados a partir de um `Blob`, o mesmo recurso usado na aula 3.1 para módulos. O exemplo abaixo conta números primos sem congelar a página e envia o progresso a cada 10%.',
      },
      {
        type: 'example',
        title: 'Contando primos em segundo plano',
        text: 'Cole no laboratório (HTML). Enquanto o cálculo roda, digite no campo de texto: ele continua respondendo.',
        sample: html(`
          <p><label>Digite enquanto calcula: <input></label></p>
          <p><progress id="barra" max="100" value="0"></progress> <output id="saida"></output></p>
          <script>
            const codigo = \`
              const ehPrimo = (n) => {
                if (n < 2) return false;
                for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
                return true;
              };
              self.onmessage = ({ data }) => {
                let quantidade = 0;
                const passo = Math.floor(data.limite / 10);
                for (let n = 2; n <= data.limite; n++) {
                  if (ehPrimo(n)) quantidade++;
                  if (n % passo === 0) self.postMessage({ progresso: Math.round((n / data.limite) * 100) });
                }
                self.postMessage({ quantidade });
              };
            \`;
            const url = URL.createObjectURL(new Blob([codigo], { type: 'text/javascript' }));
            const worker = new Worker(url);

            worker.onmessage = ({ data }) => {
              if ('progresso' in data) document.getElementById('barra').value = data.progresso;
              else {
                document.getElementById('saida').textContent = data.quantidade + ' primos';
                console.log('primos até 2 milhões:', data.quantidade);
                worker.terminate();
              }
            };
            worker.onerror = (erro) => console.error('Falha no Worker:', erro.message);
            worker.postMessage({ limite: 2_000_000 });
          </script>
        `),
        explanation: [
          'A barra avança e o campo de texto responde durante todo o cálculo, porque a thread principal só recebe mensagens curtas.',
          'O resultado esperado é `148933` primos até 2 milhões.',
          '`terminate()` encerra o Worker quando ele não é mais necessário, liberando a thread e a memória.',
        ],
      },
      { type: 'heading', text: 'O que viaja nas mensagens' },
      {
        type: 'list',
        items: [
          '**Cópia estruturada** (*structured clone*): os dados enviados são **copiados**, e não compartilhados. Objetos, arrays, `Map`, `Set`, `Date` e `ArrayBuffer` podem ser copiados; funções, elementos do DOM e instâncias com métodos privados, não (geram `DataCloneError` ou perdem o protótipo).',
          '**Custo**: copiar uma estrutura grande leva tempo na thread principal. Enviar um array de 1 milhão de objetos a cada mensagem pode anular o ganho do Worker.',
          '**Transferência**: um `ArrayBuffer` pode ser **transferido** em vez de copiado (`postMessage(dados, [dados.buffer])`): a posse passa ao Worker instantaneamente, e a página perde o acesso ao buffer.',
          '**Mensagens pequenas e frequentes** (progresso) são baratas; mensagens grandes devem ser raras.',
        ],
      },
      { type: 'heading', text: 'Ciclo de vida e erros' },
      {
        type: 'code',
        sample: js(`
          function calcularNoWorker(url, entrada, { signal } = {}) {
            return new Promise((resolver, rejeitar) => {
              const worker = new Worker(url);
              const encerrar = () => worker.terminate();

              worker.onmessage = ({ data }) => {
                if ('resultado' in data) {
                  encerrar();
                  resolver(data.resultado);
                }
              };
              worker.onerror = (evento) => {
                encerrar();
                rejeitar(new Error('Falha no cálculo: ' + evento.message));
              };
              signal?.addEventListener('abort', () => {
                encerrar();
                rejeitar(new DOMException('Cálculo cancelado', 'AbortError'));
              });

              worker.postMessage(entrada);
            });
          }
        `),
        explanation: [
          'Envolver o Worker em uma promise permite usá-lo com `await` e `try...catch`, como qualquer outra operação assíncrona (aula 3.5).',
          'Um erro dentro do Worker dispara o evento `error` na página; sem tratamento, a promise ficaria pendente para sempre.',
          'O `AbortSignal` permite cancelar: se o usuário mudar o filtro, o cálculo antigo é interrompido com `terminate()`, e não apenas ignorado.',
        ],
      },
      { type: 'heading', text: 'Quando usar um Worker' },
      {
        type: 'list',
        items: [
          '**Sim**: cálculos que levam centenas de milissegundos ou mais e não precisam do DOM, como análise de arquivos, criptografia, compressão, filtros de imagem e busca ou ordenação de grandes volumes.',
          '**Não**: trabalho que é essencialmente manipular o DOM (o Worker não pode), tarefas curtas (o custo de criar o Worker e copiar os dados supera o ganho) e esperas de rede, que já não bloqueiam a thread.',
          '**Dividir em partes** (aula 3.4) continua útil quando o trabalho precisa do DOM ou é moderado; o Worker é a escolha quando o cálculo é pesado e isolável.',
        ],
      },
      {
        type: 'comparison',
        title: 'Analisando uma planilha de 200 mil linhas importada pelo usuário',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              entrada.addEventListener('change', async () => {
                const textoCsv = await entrada.files[0].text();
                const resumo = analisarCsv(textoCsv); // 3 segundos de cálculo
                mostrar(resumo);
              });
            `),
            comment:
              'Três segundos de tarefa longa: a página congela, o indicador de carregamento nem chega a ser pintado e o navegador pode oferecer encerrar a página.',
          },
          {
            verdict: 'correta',
            sample: js(`
              entrada.addEventListener('change', async () => {
                const linhas = (await entrada.files[0].text()).split('\\n');
                const resumo = criarResumo();
                for (let i = 0; i < linhas.length; i++) {
                  acumular(resumo, linhas[i]);
                  if (i % 5000 === 0) await new Promise((r) => setTimeout(r, 0));
                }
                mostrar(resumo);
              });
            `),
            comment:
              'Dividir em partes devolve a vez ao navegador e a página responde. Mas o cálculo continua na thread principal, disputando tempo com a interface, e não pode ser cancelado de forma limpa.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              let controle;
              entrada.addEventListener('change', async () => {
                controle?.abort();
                controle = new AbortController();
                indicador.hidden = false;
                try {
                  const textoCsv = await entrada.files[0].text();
                  mostrar(await calcularNoWorker(urlDoWorker, textoCsv, { signal: controle.signal }));
                } catch (erro) {
                  if (erro.name !== 'AbortError') mostrarErro('Não foi possível analisar o arquivo.');
                } finally {
                  indicador.hidden = true;
                }
              });
            `),
            comment:
              'O cálculo roda em outra thread: a interface nunca congela, um arquivo novo cancela a análise anterior e as falhas do Worker chegam como erros comuns. O texto é enviado uma única vez, e só o resumo volta.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Busca em segundo plano com cancelamento',
        text: 'Faça no laboratório, a partir do exemplo dos primos.',
        steps: [
          'Adapte o Worker para receber `{ limite }` e devolver `{ resultado }`, e use a função `calcularNoWorker` da aula, criando a URL com `Blob`.',
          'Crie um botão "Calcular" que chama `calcularNoWorker` com um limite de 3 milhões e mostra o resultado.',
          'Crie um botão "Cancelar" que chama `abort()` no `AbortController` da operação em andamento.',
          'Lance um erro de propósito dentro do Worker (`throw new Error("teste")`) e confira que a interface mostra a mensagem de falha.',
        ],
        expected:
          'O cálculo até 3 milhões termina sem congelar a página e mostra `216816` primos. Ao cancelar no meio, nenhum resultado é exibido, o console não mostra erro não tratado e um novo cálculo pode começar em seguida. O erro proposital é capturado pelo `onerror` e aparece como "Falha no cálculo: ...".',
        hint: 'No evento `error` do Worker, chame `evento.preventDefault()` se quiser evitar que o navegador também registre o erro no console.',
      },
    ],
    mistakes: [
      {
        title: 'Tentar acessar o DOM dentro do Worker',
        description:
          '`document` não existe no Worker. Envie os dados necessários por mensagem e atualize o DOM na página, ao receber a resposta.',
      },
      {
        title: 'Enviar estruturas enormes a cada mensagem',
        description:
          'A cópia estruturada acontece na thread principal. Envie os dados uma vez, devolva só o resultado e use transferência para `ArrayBuffer` grandes.',
      },
      {
        title: 'Esquecer de encerrar Workers',
        description:
          'Cada Worker é uma thread com memória própria. Chame `terminate()` quando o trabalho terminar ou for cancelado.',
      },
    ],
    reflection: [
      {
        question: 'Por que o Worker não pode acessar o DOM?',
        answer:
          'Porque o DOM não foi projetado para ser alterado por várias threads ao mesmo tempo. Se o Worker pudesse mexer nele, seriam necessários mecanismos de sincronização complexos. A separação por mensagens mantém o DOM sob controle exclusivo da thread principal.',
      },
      {
        question: 'Em que caso usar um Worker pode deixar a aplicação mais lenta?',
        answer:
          'Quando a tarefa é curta ou quando os dados copiados são grandes demais: o custo de criar o Worker e de copiar os dados na thread principal supera o tempo economizado no cálculo.',
      },
    ],
    summary: [
      'Web Workers executam scripts em outra thread, sem acesso ao DOM.',
      'A comunicação é feita por `postMessage` e pelo evento `message`.',
      'Os dados são copiados (cópia estruturada); `ArrayBuffer` pode ser transferido.',
      'Workers devem tratar erros, permitir cancelamento e ser encerrados com `terminate()`.',
      'Workers compensam para cálculos pesados e isoláveis; para trabalho moderado ou com DOM, divida a tarefa.',
    ],
    glossary: [
      {
        term: 'Web Worker',
        definition: 'Script executado em uma thread separada da página.',
      },
      {
        term: 'Thread principal',
        definition: 'Thread onde rodam o JavaScript da página, os eventos e a renderização.',
      },
      {
        term: 'Cópia estruturada',
        definition: 'Algoritmo que copia dados entre contextos, como página e Worker.',
      },
      {
        term: 'Objeto transferível',
        definition:
          'Objeto, como `ArrayBuffer`, cuja posse pode ser passada a outro contexto sem cópia.',
      },
    ],
    nextStep:
      'Workers e janelas conversam por mensagens, e mensagens podem vir de quem não deveria enviá-las. A próxima aula trata de segurança: dados não confiáveis, `postMessage` e defesas do navegador.',
    selfCheck: [
      {
        question: 'Qual objeto global existe dentro de um Worker no lugar de `window`?',
        answer: '`self` (o escopo global do Worker).',
      },
      {
        question: 'Os dados enviados por `postMessage` são compartilhados ou copiados?',
        answer: 'Copiados, exceto objetos transferidos explicitamente, como `ArrayBuffer`.',
      },
      {
        question: 'Como interromper um Worker que não é mais necessário?',
        answer: 'Com `worker.terminate()`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using Web Workers',
        source: 'MDN Web Docs (em inglês)',
        url: `${API}/Web_Workers_API/Using_web_workers`,
      },
      {
        title: 'The structured clone algorithm',
        source: 'MDN Web Docs (em inglês)',
        url: `${API}/Web_Workers_API/Structured_clone_algorithm`,
      },
      {
        title: 'Optimize long tasks',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/optimize-long-tasks',
      },
    ],
  },

  'seguranca-em-aplicacoes-front-end-dados-nao-confiaveis-e-mensagens-entre-janelas': {
    introduction: [
      'No JavaScript Básico (aula 5.3) e no Intermediário (aula 2.3) você aprendeu a regra principal contra XSS: dados externos vão para `textContent`, e não para `innerHTML`. Na prática profissional, o problema é mais amplo: dados não confiáveis chegam por vários caminhos (a URL, mensagens de outras janelas, o `localStorage`, respostas de APIs) e podem chegar a vários pontos perigosos, além do `innerHTML`.',
      'Nesta aula você vai mapear **fontes** e **destinos** de dados não confiáveis, validar mensagens entre janelas com `postMessage` e entender como a Content Security Policy e os Trusted Types reduzem o estrago quando algo escapa. O estudo de caso é o próprio laboratório do DevMaster, que executa o código dos alunos em um iframe isolado e conversa com a aplicação por mensagens.',
    ],
    objectives: [
      'Analisar fluxos de dados não confiáveis, identificando fontes e destinos perigosos no DOM',
      'Aplicar defesas contra XSS baseado em DOM: `textContent`, criação de elementos e validação de URLs',
      'Validar mensagens recebidas por `postMessage` pela janela de origem, pela origem e pela estrutura dos dados',
      'Avaliar o papel da CSP e dos Trusted Types como camadas adicionais de defesa',
    ],
    priorKnowledge: [
      '`textContent` e o risco do `innerHTML` (JavaScript Intermediário, aula 2.3).',
      'Validação de dados de fontes externas (JavaScript Intermediário, aula 5.3).',
      'Poluição de protótipo e `Map` para chaves externas (aulas 2.1 e 5.1).',
      'CSP e SRI do ponto de vista do HTML (HTML Avançado, aula 5.1, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'Fontes e destinos' },
      {
        type: 'paragraph',
        text: 'Uma vulnerabilidade de XSS baseado em DOM acontece quando um dado vindo de uma **fonte** controlável por terceiros chega, sem tratamento, a um **destino** que interpreta texto como código ou marcação. Mapear essas duas pontas é o primeiro passo de uma revisão de segurança.',
      },
      {
        type: 'list',
        items: [
          '**Fontes**: `location.search`, `location.hash`, `document.referrer`, `event.data` de mensagens, `localStorage` e `sessionStorage` (podem ter sido alterados), respostas de APIs, campos de formulário e nomes de arquivos enviados.',
          '**Destinos que interpretam marcação**: `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`.',
          '**Destinos que executam código**: `eval`, `new Function`, `setTimeout` e `setInterval` com texto, atributos de evento (`onclick`) criados com `setAttribute`.',
          '**Destinos de navegação**: `href` e `src` com endereços `javascript:`, `location.href = ...`.',
        ],
      },
      {
        type: 'code',
        sample: html(`
          <p id="saudacao"></p>
          <script>
            // Simula alguém abrindo: pagina.html#<img src=x onerror="console.log('código injetado')">
            const nome = decodeURIComponent('%3Cimg%20src%3Dx%20onerror%3D%22console.log(%27c%C3%B3digo%20injetado%27)%22%3E');

            document.getElementById('saudacao').innerHTML = 'Olá, ' + nome; // destino perigoso
          </script>
        `),
        explanation: [
          'O texto vindo da URL vira um elemento `img` com um atributo `onerror`, que executa código quando a imagem falha. No laboratório, o console mostra "código injetado".',
          'Um atacante envia o link para a vítima; o código roda com as permissões da página, podendo ler dados exibidos, agir em nome do usuário ou alterar a interface.',
          'Trocar `innerHTML` por `textContent` faz o mesmo texto aparecer literalmente, sem ser interpretado.',
        ],
      },
      { type: 'heading', text: 'Validando endereços' },
      {
        type: 'code',
        sample: js(`
          function linkSeguro(endereco) {
            let url;
            try {
              url = new URL(endereco, location.href);
            } catch {
              return null;
            }
            return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
          }

          console.log(linkSeguro('https://developer.mozilla.org/')); // aceito
          console.log(linkSeguro('javascript:alert(1)'));           // null
          console.log(linkSeguro('JaVaScRiPt:alert(1)'));           // null: o protocolo é normalizado
        `),
        explanation: [
          '`new URL` analisa o endereço como o navegador analisaria, inclusive variações de maiúsculas e espaços que enganam verificações com `startsWith`.',
          'A regra é uma **lista de permissões** (só `http:` e `https:`), e não uma lista de proibições, que sempre esquece algum caso.',
        ],
      },
      { type: 'heading', text: 'Mensagens entre janelas' },
      {
        type: 'paragraph',
        text: '`postMessage` permite que janelas de origens diferentes conversem: uma página e um iframe incorporado, uma janela aberta por `window.open`, um Worker. Qualquer janela que tenha uma referência à sua pode enviar mensagens a ela. Por isso, quem **recebe** precisa verificar quem enviou e o que foi enviado, e quem **envia** precisa dizer para qual origem a mensagem pode ser entregue.',
      },
      {
        type: 'code',
        sample: js(`
          // Enviar: sempre com a origem de destino explícita
          iframePagamento.contentWindow.postMessage({ tipo: 'total', valor: 129.9 }, 'https://pagamentos.exemplo.com');

          // Receber: verificar janela, origem e estrutura
          window.addEventListener('message', (evento) => {
            if (evento.source !== iframePagamento.contentWindow) return;
            if (evento.origin !== 'https://pagamentos.exemplo.com') return;
            const dados = evento.data;
            if (typeof dados !== 'object' || dados === null) return;
            if (dados.tipo !== 'aprovado' || typeof dados.codigo !== 'string') return;
            status.textContent = 'Pagamento aprovado: ' + dados.codigo;
          });
        `),
        explanation: [
          'Com `"*"` como destino, a mensagem é entregue a qualquer documento que esteja carregado naquela janela no momento, inclusive um que tenha navegado para outro site. A MDN recomenda sempre informar a origem quando ela é conhecida.',
          '`evento.origin` diz de qual origem veio a mensagem; `evento.source` diz de qual janela. Verificar os dois impede que outra aba ou outro iframe se passe pelo remetente esperado.',
          'Mesmo com a origem correta, `evento.data` é tratado como dado externo: a estrutura é validada, e o texto vai para `textContent`.',
        ],
      },
      {
        type: 'example',
        title: 'Estudo de caso: o laboratório do DevMaster',
        text: 'O laboratório executa o seu código em um iframe com o atributo `sandbox`, sem `allow-same-origin`. O documento do iframe recebe uma origem **opaca**, que aparece como `"null"` em `evento.origin`. Como várias janelas podem ter origem `"null"`, a origem sozinha não identifica o remetente. Por isso a aplicação aceita uma mensagem do laboratório só quando todas as condições abaixo são verdadeiras:',
        sample: text(
          `
          1. evento.source === iframe.contentWindow   (a janela deste iframe)
          2. evento.origin === 'null'                 (origem opaca, como todo sandbox sem allow-same-origin)
          3. dados.source === 'devmaster-sandbox' e dados.token === token desta execução
          4. estrutura válida: tipos conhecidos, textos com tamanho limitado, campos extras descartados

          No sentido contrário: o iframe envia com parent.postMessage(mensagem, origemDaAplicacao),
          nunca com '*', e a aplicação não envia comandos ao iframe.
          `,
          'Regras de src/app/core/sandbox/sandbox-session.ts',
        ),
        explanation: [
          'O token é gerado de novo a cada execução: mensagens de uma execução antiga, ou de outro iframe, são descartadas.',
          'O conteúdo recebido (linhas do console, erros) é exibido apenas como texto. Mesmo que o código do aluno tente enviar marcação, ela não é interpretada.',
          'Esse desenho segue o princípio do menor privilégio: o iframe só pode fazer o que precisa (executar scripts e enviar mensagens), e cada mensagem é tratada como dado não confiável.',
        ],
      },
      { type: 'heading', text: 'Camadas adicionais: CSP e Trusted Types' },
      {
        type: 'list',
        items: [
          '**Content Security Policy (CSP)**: um cabeçalho (ou meta tag) que diz ao navegador de onde scripts, estilos e conexões podem vir. Uma CSP sem `unsafe-inline` e sem `unsafe-eval` impede que um atributo `onerror` injetado ou um `eval` executem, mesmo que o XSS aconteça. O próprio laboratório usa uma CSP restritiva (`connect-src` e `frame-src` com `none`). O lado HTML da CSP é tratado no HTML Avançado, aula 5.1.',
          '**Trusted Types**: com a diretiva `require-trusted-types-for \'script\'`, o navegador recusa textos comuns em destinos perigosos como `innerHTML`; só aceita objetos criados por uma política que a própria aplicação define e audita. Na consulta à MDN em 09/12/2026, a API aparece como "Baseline 2026, recém-disponível": confira o suporte antes de depender dela.',
          'Essas camadas **não substituem** o tratamento correto dos dados. Elas limitam o dano quando um defeito passa pela revisão.',
        ],
      },
      {
        type: 'comparison',
        title: 'Recebendo o resultado de um widget de pagamento em iframe',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              window.addEventListener('message', (evento) => {
                status.innerHTML = 'Pagamento: ' + evento.data.mensagem;
              });
            `),
            comment:
              'Qualquer janela pode enviar a mensagem, inclusive uma página maliciosa que abriu a loja em outra aba. O texto ainda vai para `innerHTML`: uma mensagem forjada vira XSS.',
          },
          {
            verdict: 'correta',
            sample: js(`
              window.addEventListener('message', (evento) => {
                if (evento.origin !== 'https://pagamentos.exemplo.com') return;
                status.textContent = 'Pagamento: ' + evento.data.mensagem;
              });
            `),
            comment:
              'A origem é verificada e o texto não é interpretado. Mas qualquer outro iframe do mesmo provedor na página seria aceito, e uma mensagem com outro formato gera `TypeError` ou exibe `undefined`.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const ORIGEM_PAGAMENTOS = 'https://pagamentos.exemplo.com';

              function lerMensagemDePagamento(evento, janelaEsperada) {
                if (evento.source !== janelaEsperada || evento.origin !== ORIGEM_PAGAMENTOS) return null;
                const { tipo, codigo } = evento.data ?? {};
                if (!['aprovado', 'recusado'].includes(tipo)) return null;
                if (typeof codigo !== 'string' || !/^[A-Z0-9]{8}$/.test(codigo)) return null;
                return { tipo, codigo };
              }

              window.addEventListener('message', (evento) => {
                const mensagem = lerMensagemDePagamento(evento, iframePagamento.contentWindow);
                if (mensagem) status.textContent = mensagem.tipo === 'aprovado' ? 'Aprovado: ' + mensagem.codigo : 'Pagamento recusado';
              });
            `),
            comment:
              'Janela, origem e estrutura são verificadas por uma função pura, que pode ser testada com eventos simulados (aula 4.4). Só valores esperados chegam à interface, e o texto exibido é montado pela aplicação.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Testando um validador de mensagens',
        text: 'Faça no laboratório. Como ele não permite iframes de outros sites (uma das suas proteções), a prática testa o validador com eventos simulados, que é exatamente como ele seria testado em uma suíte unitária.',
        steps: [
          'Copie `lerMensagemDePagamento` da versão "melhor" da comparação e crie `const janela = {}` para representar o iframe esperado.',
          'Teste com o executor mínimo (aula 4.3): uma mensagem válida; uma com origem `https://pagamentos.exemplo.com.atacante.net`; uma vinda de outra janela; uma com `tipo: "aprovado"` e `codigo: "<img src=x>"`; uma com `data` nula.',
          'Escreva `linkSeguro` e teste-a com `https:`, `javascript:` em maiúsculas e minúsculas, um caminho relativo e um texto inválido.',
          'Monte o exemplo de XSS da aula com `innerHTML`, confira o "código injetado" no console e corrija com `textContent`.',
        ],
        expected:
          'Só a mensagem válida devolve um objeto; as outras quatro devolvem `null`, inclusive a origem que apenas começa com o domínio esperado. `linkSeguro` aceita o endereço `https:` e o caminho relativo (resolvido para a página atual) e recusa as variações de `javascript:` e o texto inválido. Com `textContent`, a marcação aparece como texto e nada é executado.',
        hint: 'Um evento simulado é só um objeto: `{ source: janela, origin: "https://pagamentos.exemplo.com", data: { tipo: "aprovado", codigo: "AB12CD34" } }`.',
      },
    ],
    mistakes: [
      {
        title: 'Verificar a origem com `includes` ou `startsWith`',
        description:
          '`evento.origin.includes("exemplo.com")` aceita `exemplo.com.atacante.net`. Compare a origem inteira, com `===`, contra uma lista de origens permitidas.',
      },
      {
        title: 'Enviar mensagens com `"*"`',
        description:
          'A mensagem pode ser entregue a um documento que você não esperava. Informe sempre a origem de destino.',
      },
      {
        title: 'Confiar no `localStorage`',
        description:
          'Dados salvos podem ter sido alterados por extensões, por outra versão da aplicação ou por um XSS anterior. Valide-os ao ler, como qualquer dado externo.',
      },
      {
        title: 'Tratar a CSP como solução completa',
        description:
          'A CSP limita o dano, mas políticas com `unsafe-inline` ou endereços amplos deixam brechas. A primeira defesa é não colocar dados em destinos perigosos.',
      },
    ],
    reflection: [
      {
        question: 'Por que a origem `"null"` não basta para identificar o iframe do laboratório?',
        answer:
          'Porque todo documento com origem opaca (qualquer iframe em sandbox sem `allow-same-origin`, ou certos documentos locais) aparece como `"null"`. Por isso a aplicação também confere a janela de origem (`event.source`) e um token gerado a cada execução.',
      },
      {
        question: 'Por que a validação de URLs usa uma lista de permissões e não de proibições?',
        answer:
          'Porque é impossível enumerar todas as formas perigosas (variações de maiúsculas, espaços, codificações, protocolos novos). Permitir apenas `http:` e `https:` recusa por padrão tudo o que não foi previsto.',
      },
    ],
    summary: [
      'XSS baseado em DOM liga uma fonte controlável a um destino que interpreta texto como código.',
      'Fontes incluem a URL, mensagens, armazenamento local e APIs; destinos incluem `innerHTML`, `eval` e `href`.',
      'Endereços são validados com `new URL` e uma lista de protocolos permitidos.',
      'Mensagens são enviadas com origem explícita e recebidas com verificação de janela, origem e estrutura.',
      'CSP e Trusted Types são camadas adicionais, e não substituem o tratamento dos dados.',
    ],
    glossary: [
      {
        term: 'XSS baseado em DOM',
        definition:
          'Injeção de código causada por JavaScript da página que leva dados externos a um destino perigoso.',
      },
      {
        term: 'Fonte',
        definition: 'Ponto de entrada de dados controláveis por terceiros, como a URL.',
      },
      {
        term: 'Destino perigoso',
        definition: 'API que interpreta texto como marcação, código ou endereço de navegação.',
      },
      {
        term: 'Origem',
        definition: 'Combinação de protocolo, domínio e porta que identifica um site.',
      },
      {
        term: 'Origem opaca',
        definition:
          'Origem única e anônima, representada por `"null"`, dada a documentos isolados.',
      },
    ],
    nextStep:
      'Validar dados na entrada é uma forma de verificar contratos em tempo de execução. A última aula do curso documenta contratos de funções com JSDoc e os verifica no editor, antes de executar.',
    selfCheck: [
      {
        question: 'Que propriedades do evento `message` identificam o remetente?',
        answer: '`evento.origin` (a origem) e `evento.source` (a janela).',
      },
      {
        question: 'Por que `"*"` é desaconselhado como destino de `postMessage`?',
        answer:
          'Porque a mensagem pode ser entregue a qualquer documento carregado na janela de destino.',
      },
      {
        question: 'Cite dois destinos perigosos além de `innerHTML`.',
        answer: '`eval`, `insertAdjacentHTML`, `document.write` ou `href` com `javascript:`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Cross-site scripting (XSS)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Security/Attacks/XSS`,
      },
      {
        title: 'Window: postMessage() method',
        source: 'MDN Web Docs (em inglês)',
        url: `${API}/Window/postMessage`,
      },
      {
        title: 'Trusted Types API',
        source: 'MDN Web Docs (em inglês)',
        url: `${API}/Trusted_Types_API`,
      },
      {
        title: 'Content Security Policy (CSP)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTTP/Guides/CSP`,
      },
    ],
  },

  'contratos-de-tipos-com-jsdoc-e-verificacao-no-editor': {
    introduction: [
      'Uma função `parcelar(total, parcelas)` aceita o total em reais ou em centavos? Devolve números ou textos? Pode receber `null`? Em JavaScript, essas respostas costumam estar só na cabeça de quem escreveu a função, e os erros aparecem em tempo de execução, às vezes em produção. Equipes resolvem isso declarando **contratos**: o que cada função espera e o que garante.',
      'Nesta aula você vai documentar contratos com **JSDoc**, comentários estruturados que o editor entende, e ativar a verificação de tipos do VS Code com `// @ts-check`, que aponta chamadas incorretas enquanto você digita, sem trocar de linguagem nem ter uma etapa de compilação. É o último passo da "Biblioteca de utilitários testada": testes verificam o comportamento; tipos verificam o uso.',
    ],
    objectives: [
      'Escrever contratos de funções com JSDoc: parâmetros, retorno, erros e exemplos',
      'Definir tipos de objetos reutilizáveis com `@typedef` e tipos de união',
      'Configurar a verificação de tipos com `// @ts-check` ou `jsconfig.json` e interpretar os erros apontados',
      'Avaliar o que a verificação estática detecta e o que continua dependendo de testes e de validação em tempo de execução',
    ],
    priorKnowledge: [
      'Testes unitários e casos-limite (aula 4.4).',
      'Projeto com `package.json` e módulos (aulas 3.1 e 3.3).',
      'Validação de dados não confiáveis (aula 5.3).',
    ],
    body: [
      { type: 'heading', text: 'Um contrato em JSDoc' },
      {
        type: 'code',
        sample: js(`
          /**
           * Divide um valor em parcelas inteiras de centavos, distribuindo o resto
           * nas primeiras parcelas. A soma das parcelas é sempre igual ao total.
           *
           * @param {number} totalEmCentavos - Valor total, inteiro e não negativo.
           * @param {number} parcelas - Quantidade de parcelas, inteiro maior que zero.
           * @returns {number[]} As parcelas, em centavos.
           * @throws {RangeError} Se \`parcelas\` não for um inteiro positivo.
           * @example
           * parcelar(1000, 3); // [334, 333, 333]
           */
          export function parcelar(totalEmCentavos, parcelas) {
            if (!Number.isInteger(parcelas) || parcelas < 1) {
              throw new RangeError('Número de parcelas inválido.');
            }
            const base = Math.floor(totalEmCentavos / parcelas);
            const resto = totalEmCentavos % parcelas;
            return Array.from({ length: parcelas }, (_, i) => base + (i < resto ? 1 : 0));
          }
        `),
        explanation: [
          'Um bloco JSDoc começa com `/**` imediatamente antes da declaração.',
          '`@param {tipo} nome - descrição` e `@returns {tipo}` formam a assinatura; `@throws` e `@example` completam o contrato.',
          'No VS Code, passar o mouse sobre uma chamada de `parcelar` mostra essa documentação, e o editor completa os parâmetros com as descrições.',
          'O tipo `number` não expressa "inteiro e não negativo": essa parte do contrato fica na descrição e na validação dentro da função.',
        ],
      },
      { type: 'heading', text: 'Tipos de objetos e uniões' },
      {
        type: 'code',
        sample: js(`
          /**
           * @typedef {object} Despesa
           * @property {string} descricao
           * @property {number} valorEmCentavos
           * @property {'mercado' | 'transporte' | 'lazer'} categoria
           * @property {Date} [pagaEm] - Opcional: ausente enquanto não for paga.
           */

          /**
           * @param {Despesa[]} despesas
           * @param {Despesa['categoria']} categoria
           * @returns {number}
           */
          export function totalDaCategoria(despesas, categoria) {
            return despesas
              .filter((d) => d.categoria === categoria)
              .reduce((soma, d) => soma + d.valorEmCentavos, 0);
          }
        `),
        explanation: [
          '`@typedef` dá nome a uma forma de objeto, reaproveitada em vários contratos.',
          "`'mercado' | 'transporte' | 'lazer'` é uma **união** de valores literais: o editor aponta `\"Mercado\"` ou `\"saude\"` como erro.",
          'Colchetes em `[pagaEm]` marcam a propriedade como opcional; o verificador passa a exigir que o código trate o caso `undefined`.',
        ],
      },
      { type: 'heading', text: 'Ativando a verificação' },
      {
        type: 'code',
        sample: text(
          `
          // Opção 1: no topo de cada arquivo
          // @ts-check

          // Opção 2: para o projeto inteiro, em jsconfig.json na raiz
          {
            "compilerOptions": {
              "checkJs": true,
              "strict": true,
              "module": "nodenext",
              "target": "es2022"
            },
            "include": ["src"]
          }
          `,
          'Duas formas de ativar a verificação',
        ),
        explanation: [
          'O VS Code já traz o verificador de tipos do TypeScript; nada precisa ser instalado para ver os erros no editor.',
          'Com a verificação ativa, chamadas incompatíveis com os contratos ganham sublinhado vermelho e aparecem no painel Problemas.',
          '`// @ts-ignore` silencia a linha seguinte. Use apenas com um comentário explicando o motivo; cada uso é um contrato que deixou de ser verificado.',
          'Para verificar fora do editor (por exemplo, em um script `npm run tipos`), é possível instalar o pacote `typescript` e executar `npx tsc --noEmit` com esse `jsconfig.json`. O laboratório da plataforma não verifica tipos: esta parte é feita no VS Code.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          // @ts-check
          import { parcelar, totalDaCategoria } from './financas.js';

          parcelar('1000', 3);
          // Argument of type 'string' is not assignable to parameter of type 'number'.

          totalDaCategoria([], 'saude');
          // Argument of type '"saude"' is not assignable to parameter of type '"mercado" | "transporte" | "lazer"'.

          const parcelas = parcelar(1000, 3);
          parcelas.toUpperCase();
          // Property 'toUpperCase' does not exist on type 'number[]'.
        `),
        explanation: [
          'Os três erros aparecem no editor antes de qualquer execução. Sem a verificação, o primeiro até devolveria `[334, 333, 333]`, porque `/` e `%` convertem o texto em número: o defeito ficaria escondido até alguém somar o total com `+`, que concatena textos. O terceiro causaria um `TypeError` em tempo de execução.',
          'As mensagens vêm do verificador do TypeScript, em inglês, e citam o tipo esperado e o recebido.',
        ],
      },
      { type: 'heading', text: 'O que os tipos não garantem' },
      {
        type: 'list',
        items: [
          '**Dados de fora**: um JSON vindo da API ou do `localStorage` não é verificado pelo editor. Anotá-lo como `Despesa[]` é uma **promessa**, e não uma garantia: a validação em tempo de execução (aula 5.3 e JavaScript Intermediário 5.3) continua obrigatória.',
          '**Regras de valor**: "inteiro e positivo", "data no futuro", "soma igual ao total" são regras que os tipos simples não expressam. Elas ficam nos testes (aula 4.4).',
          '**Comportamento**: um contrato correto não impede uma implementação errada. Tipos verificam o **uso**; testes verificam o **comportamento**.',
        ],
      },
      {
        type: 'comparison',
        title: 'Documentando a função de frete da aula 4.5',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              // calcula o frete
              function calcularFrete(uf, peso, expresso) {
                // ...
              }
            `),
            comment:
              'O comentário repete o nome da função. Não diz a unidade do peso, o formato da UF, o tipo de `expresso` nem o que é devolvido.',
          },
          {
            verdict: 'correta',
            sample: js(`
              /**
               * Calcula o frete.
               * @param uf sigla do estado
               * @param peso peso em kg
               * @param expresso se é entrega expressa
               * @returns valor do frete em reais
               */
              function calcularFrete(uf, peso, expresso) {
                // ...
              }
            `),
            comment:
              'O contrato existe para leitura humana, mas sem tipos entre chaves o editor não consegue verificar nada. A documentação pode divergir do código sem que ninguém perceba.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              // @ts-check
              /** @typedef {'normal' | 'expresso'} Modalidade */

              /**
               * Calcula o frete de um pedido.
               * @param {string} uf - Sigla do estado, em maiúsculas (ex.: "SP").
               * @param {number} pesoKg - Peso total em quilogramas, maior que zero.
               * @param {{ modalidade?: Modalidade }} [opcoes]
               * @returns {number} Valor do frete em reais.
               * @example calcularFrete('SP', 2) // 10
               */
              function calcularFrete(uf, pesoKg, { modalidade = 'normal' } = {}) {
                // ...
                return 0;
              }
            `),
            comment:
              'Tipos verificáveis, unidade no nome do parâmetro, a modalidade como união em vez de um booleano (a sugestão registrada na aula 4.5) e um exemplo. O editor recusa `calcularFrete("SP", "2")` e `{ modalidade: "rapido" }`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Contratos para a biblioteca de utilitários (ambiente local)',
        text: 'Use o projeto `biblioteca-utilitarios` das aulas 3.3 e 4.4, aberto no VS Code.',
        steps: [
          'Crie um `jsconfig.json` com `checkJs` e `strict` ativados e confira que o painel Problemas passa a listar os arquivos de `src`.',
          'Escreva JSDoc completo para `parcelar` e para mais duas funções públicas, com `@param`, `@returns`, `@throws` e `@example`.',
          'Crie um `@typedef` para um objeto usado pela biblioteca e use-o em pelo menos duas funções.',
          'Escreva, em um arquivo de rascunho, três chamadas incorretas e anote as mensagens do editor; depois apague o rascunho.',
          'Rode `npm test` e confirme que os testes continuam passando: a documentação não mudou nenhum comportamento.',
        ],
        expected:
          'Com o `jsconfig.json`, o editor aponta, no painel Problemas, erros em chamadas com tipos incompatíveis. O passar do mouse sobre as funções mostra as descrições e os exemplos. As três chamadas incorretas geram mensagens como "Argument of type ... is not assignable to parameter of type ...". `npm test` continua com todos os testes aprovados.',
        hint: 'Se o editor não mostrar erros, confira se o `jsconfig.json` está na raiz da pasta aberta no VS Code e reabra a janela.',
      },
    ],
    mistakes: [
      {
        title: 'Anotar dados externos e parar de validá-los',
        description:
          '`/** @type {Despesa[]} */ const dados = JSON.parse(texto)` só convence o editor. Valide a estrutura antes de usá-la.',
      },
      {
        title: 'Silenciar erros com `@ts-ignore`',
        description:
          'Cada `@ts-ignore` esconde um possível defeito. Corrija o contrato ou o código; se for inevitável, explique o motivo no comentário.',
      },
      {
        title: 'Documentação que repete o nome',
        description:
          '"@param valor o valor" não informa nada. Descreva unidade, formato, limites e o que acontece em casos inválidos.',
      },
    ],
    reflection: [
      {
        question:
          'Que tipo de erro a verificação de tipos encontra que os testes podem deixar passar?',
        answer:
          'Chamadas incorretas em pontos do código que nenhum teste executa, como passar um texto onde se espera um número em um caminho raro da interface. O verificador analisa todas as chamadas, executadas ou não.',
      },
      {
        question:
          'Por que anotar o resultado de `JSON.parse` com um tipo não torna os dados seguros?',
        answer:
          'Porque a anotação é verificada só no editor, sobre o código. O conteúdo real chega em tempo de execução e pode ter qualquer forma. Sem validação, o código confia em uma promessa que ninguém conferiu.',
      },
    ],
    summary: [
      'JSDoc documenta contratos: parâmetros, retorno, erros e exemplos.',
      '`@typedef` e uniões de literais descrevem formas de objetos e valores permitidos.',
      '`// @ts-check` ou `jsconfig.json` ativam a verificação de tipos no VS Code.',
      'Tipos verificam o uso; testes verificam o comportamento; validação protege a entrada de dados.',
      '`@ts-ignore` deve ser raro e justificado.',
    ],
    glossary: [
      {
        term: 'JSDoc',
        definition: 'Formato de comentários estruturados que documentam código JavaScript.',
      },
      {
        term: 'Contrato',
        definition: 'Descrição do que uma função espera receber e do que garante devolver.',
      },
      {
        term: 'Verificação estática',
        definition: 'Análise do código sem executá-lo, como a verificação de tipos no editor.',
      },
      {
        term: 'Tipo de união',
        definition:
          'Tipo que aceita um entre vários tipos ou valores, como `"normal" | "expresso"`.',
      },
      {
        term: '`@typedef`',
        definition: 'Marca JSDoc que dá nome a um tipo reutilizável.',
      },
    ],
    nextStep:
      'Este é o fim do JavaScript Avançado. O projeto independente "Biblioteca de utilitários testada" reúne testes, contratos, `Map`, Observer com `EventTarget` e, opcionalmente, um Worker em uma biblioteca que outras equipes poderiam adotar.',
    selfCheck: [
      {
        question:
          'Que comentário ativa a verificação de tipos em um único arquivo JavaScript no VS Code?',
        answer: '`// @ts-check`, no topo do arquivo.',
      },
      {
        question: 'Como marcar uma propriedade opcional em um `@typedef`?',
        answer: 'Com o nome entre colchetes: `@property {Date} [pagaEm]`.',
      },
      {
        question: 'A verificação de tipos dispensa validar um JSON vindo da API?',
        answer: 'Não; ela não vê os dados reais, que chegam em tempo de execução.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'JavaScript in Visual Studio Code: type checking',
        source: 'Visual Studio Code (documentação, em inglês)',
        url: 'https://code.visualstudio.com/docs/languages/javascript',
      },
      {
        title: 'Working with JavaScript',
        source: 'Visual Studio Code (documentação, em inglês)',
        url: 'https://code.visualstudio.com/docs/nodejs/working-with-javascript',
      },
    ],
  },
};
