import { CourseLessonContent } from '../../models/lesson-content.model';
import { dedent, js, MDN, text } from './helpers';

// JavaScript Avançado — Módulo 4: Padrões de projeto e testes

const API = `${MDN}/Web/API`;

/**
 * Executor de testes mínimo usado nas aulas 4.3 a 4.5. Funciona no
 * laboratório (um único script) e mostra o resultado no console.
 */
const EXECUTOR = `
  async function teste(nome, corpo) {
    try {
      await corpo();
      console.log('✓ ' + nome);
    } catch (erro) {
      console.error('✗ ' + nome + ' — ' + erro.message);
    }
  }
  function esperar(atual) {
    return {
      toBe(esperado) {
        if (!Object.is(atual, esperado)) {
          throw new Error('esperado ' + JSON.stringify(esperado) + ', recebido ' + JSON.stringify(atual));
        }
      },
      toEqual(esperado) {
        if (JSON.stringify(atual) !== JSON.stringify(esperado)) {
          throw new Error('esperado ' + JSON.stringify(esperado) + ', recebido ' + JSON.stringify(atual));
        }
      },
      toThrow(tipo) {
        try {
          atual();
        } catch (erro) {
          if (tipo && !(erro instanceof tipo)) throw new Error('lançou ' + erro.name + ', esperado ' + tipo.name);
          return;
        }
        throw new Error('esperava um erro, mas nada foi lançado');
      },
    };
  }
`;

export const MODULE_4: CourseLessonContent = {
  'principios-de-codigo-limpo': {
    introduction: [
      'Em uma equipe, cada linha de código é lida muitas vezes mais do que é escrita: na revisão, na correção de defeitos, na próxima funcionalidade. Código que funciona, mas que ninguém entende sem executar mentalmente cada linha, custa caro: as mudanças demoram, os defeitos se escondem e a pessoa que o escreveu vira a única capaz de alterá-lo.',
      'Esta aula reúne critérios de legibilidade usados em revisões de código profissionais, como nomes, tamanho e responsabilidade das funções, fluxo de controle e efeitos colaterais, e mostra como delegar a ferramentas automáticas (formatador e linter) o que não precisa ser discutido por pessoas.',
    ],
    objectives: [
      'Revisar código com critérios de legibilidade: nomes, responsabilidade, nível de abstração e efeitos colaterais',
      'Reescrever funções com cláusulas de guarda, constantes nomeadas e funções extraídas',
      'Propor melhorias justificadas em uma revisão de código, diferenciando problema de preferência',
      'Configurar formatação e análise estática para que as convenções sejam verificadas automaticamente',
    ],
    priorKnowledge: [
      'Organização em módulos e camadas (aulas 3.1 e 3.2).',
      'Funções puras e dependências por parâmetro (aulas 1.1 e 2.5).',
      'Comentários e organização do código (JavaScript Básico, aula 1.5).',
    ],
    body: [
      { type: 'heading', text: 'Nomes que revelam a intenção' },
      {
        type: 'list',
        items: [
          '**Pelo domínio, não pelo tipo**: `despesasDoMes` diz mais que `lista2`; `prazoEmDias` diz mais que `n`.',
          '**Booleanos como perguntas**: `estaVencida`, `temPermissao`, `podeEditar`.',
          '**Funções como ações**: `calcularTotal`, `formatarData`, `salvarRascunho`. Funções que respondem algo começam por `eh`, `tem` ou `pode`.',
          '**Sem abreviações obscuras**: `qtd` e `vlr` economizam três letras e custam uma pausa a cada leitura.',
          '**Consistência**: escolha `buscar`, `obter` ou `carregar` para a mesma ideia e use sempre a mesma palavra.',
        ],
      },
      { type: 'heading', text: 'Funções com uma responsabilidade' },
      {
        type: 'paragraph',
        text: 'Uma função legível faz **uma coisa** em **um nível de abstração**. Se, para descrever o que ela faz, você precisa usar "e" ("valida **e** calcula **e** salva **e** atualiza a tela"), ela tem várias responsabilidades. Se ela mistura uma regra de negócio com detalhes de `classList` e `localStorage`, ela mistura níveis de abstração. Extrair funções com bons nomes transforma o corpo da função principal em um resumo do que acontece.',
      },
      { type: 'heading', text: 'Cláusulas de guarda e constantes nomeadas' },
      {
        type: 'code',
        sample: js(`
          const IDADE_MINIMA = 18;
          const LIMITE_SEM_ANALISE = 5000;

          function avaliarCredito(cliente, valor) {
            if (!cliente.ativo) return 'recusado: cadastro inativo';
            if (cliente.idade < IDADE_MINIMA) return 'recusado: menor de idade';
            if (valor > LIMITE_SEM_ANALISE) return 'enviar para análise';
            return 'aprovado';
          }

          console.log(avaliarCredito({ ativo: true, idade: 30 }, 1200)); // 'aprovado'
        `),
        explanation: [
          'Cada condição que encerra a função aparece no início (**cláusula de guarda**), e o caminho principal fica no fim, sem `else` aninhado.',
          '`18` e `5000` soltos no código seriam **números mágicos**: quem lê não sabe o que significam, e quem altera precisa achar todas as ocorrências.',
        ],
      },
      { type: 'heading', text: 'Parâmetros e efeitos colaterais' },
      {
        type: 'list',
        items: [
          '**Evite parâmetros booleanos** que mudam o comportamento: `exportar(dados, true)` não diz o que `true` significa. Prefira duas funções (`exportarCsv`, `exportarPdf`) ou um objeto de opções: `exportar(dados, { formato: "csv" })`.',
          '**Mais de três parâmetros** costumam indicar que eles formam um conceito: agrupe-os em um objeto.',
          '**Separe consulta de comando**: uma função que devolve um valor não deveria alterar estado escondido. `obterTotal()` que também salva no `localStorage` surpreende quem a chama duas vezes.',
          '**Não altere argumentos recebidos**: devolva um novo array ou objeto (`[...lista, item]`), salvo quando a alteração é o propósito explícito da função.',
        ],
      },
      { type: 'heading', text: 'Comentários: o porquê, não o quê' },
      {
        type: 'code',
        sample: js(`
          // Ruim: repete o código
          // soma 1 ao contador
          contador += 1;

          // Bom: explica uma decisão que o código não mostra
          // A API conta as páginas a partir de 1, e a interface, a partir de 0.
          const paginaDaApi = paginaAtual + 1;
        `),
        explanation: [
          'Se um comentário explica **o que** o código faz, quase sempre o código pode ser renomeado ou extraído para dispensá-lo.',
          'Comentários valiosos registram **por que** algo foi feito de um jeito incomum, limites conhecidos e referências (o número de uma issue, um trecho da especificação).',
        ],
      },
      { type: 'heading', text: 'Deixe as convenções para as ferramentas' },
      {
        type: 'paragraph',
        text: 'Discussões sobre aspas, ponto e vírgula e indentação consomem revisões sem melhorar o programa. Um **formatador** (como o Prettier) reescreve o código em um estilo único, e um **linter** (como o ESLint) aponta padrões suspeitos, como variáveis não usadas, `==` em vez de `===` e uso antes da declaração. Configurados no projeto e executados no editor e em um script (`npm run lint`), eles liberam a revisão humana para o que importa: nomes, responsabilidades e regras de negócio.',
      },
      {
        type: 'comparison',
        title: 'A mesma regra de desconto, em três versões',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              function proc(c, t) {
                let r = t;
                if (c) {
                  if (c.tipo == 'vip') {
                    if (t > 100) r = t * 0.85;
                    else r = t * 0.9;
                  } else {
                    if (t > 100) r = t * 0.95;
                  }
                }
                return r;
              }
            `),
            comment:
              'Nomes sem significado, `if` aninhado em três níveis, `==` e números mágicos. Para saber o desconto de um cliente comum em uma compra de 80 reais, é preciso simular a função de cabeça.',
          },
          {
            verdict: 'correta',
            sample: js(`
              function calcularTotalComDesconto(cliente, total) {
                if (!cliente) return total;
                if (cliente.tipo === 'vip') {
                  return total > 100 ? total * 0.85 : total * 0.9;
                }
                return total > 100 ? total * 0.95 : total;
              }
            `),
            comment:
              'Nomes claros e cláusula de guarda tornam o fluxo legível. Ainda há números mágicos e a tabela de descontos está misturada ao fluxo.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const COMPRA_GRANDE = 100;
              const DESCONTOS = {
                vip: { comum: 10, compraGrande: 15 },
                padrao: { comum: 0, compraGrande: 5 },
              };

              function percentualDeDesconto(cliente, total) {
                const faixa = DESCONTOS[cliente?.tipo] ?? DESCONTOS.padrao;
                return total > COMPRA_GRANDE ? faixa.compraGrande : faixa.comum;
              }

              function calcularTotalComDesconto(cliente, total) {
                return (total * (100 - percentualDeDesconto(cliente, total))) / 100;
              }

              console.log(calcularTotalComDesconto({ tipo: 'vip' }, 200)); // 170
              console.log(calcularTotalComDesconto(null, 80));            // 80
            `),
            comment:
              'As regras viraram dados nomeados, fáceis de revisar com a área de negócio. Cada função tem uma responsabilidade, e os percentuais inteiros evitam erros de ponto flutuante.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma revisão de código por escrito',
        text: 'Imagine que um colega abriu um pedido de revisão com a função abaixo.',
        steps: [
          'Liste os problemas encontrados, classificando cada um como **defeito**, **legibilidade** ou **preferência** (que não deveria bloquear a revisão).',
          'Para cada problema de defeito ou legibilidade, escreva um comentário de revisão com a sugestão e o motivo.',
          'Reescreva a função aplicando as sugestões e confira, no laboratório, que o resultado para as mesmas entradas não mudou.',
        ],
        sample: js(`
          function f(l, x) {
            var res = [];
            for (var i = 0; i < l.length; i++) {
              if (l[i].status == 'ativo' && l[i].saldo > 0) {
                res.push(l[i].nome);
              }
            }
            if (x == true) res.sort();
            localStorage.setItem('ultimo', JSON.stringify(res));
            return res;
          }

          console.log(f([{ nome: 'Bia', status: 'ativo', saldo: 3 }, { nome: 'Ana', status: 'ativo', saldo: 9 }], true));
        `),
        expected:
          'Defeitos ou riscos: o efeito colateral escondido (salvar no `localStorage` dentro de uma função de consulta) e `==` com conversão de tipos. Legibilidade: nomes `f`, `l`, `x` e `res`; parâmetro booleano `x`; laço com índice em vez de `filter` e `map`; `var`. Uma reescrita possível é `nomesDeClientesComSaldo(clientes, { ordenar })`, com `filter`, `map` e `toSorted()`, e o salvamento movido para quem chama. Para a entrada do exemplo, a saída continua `["Ana", "Bia"]`.',
        hint: 'Ao avaliar cada ponto, pergunte: isto pode causar um defeito, dificulta a leitura ou é apenas gosto pessoal?',
      },
    ],
    mistakes: [
      {
        title: 'Abreviar para economizar digitação',
        description:
          'O editor completa nomes longos; quem lê não completa nomes curtos. Prefira nomes que dispensem comentário.',
      },
      {
        title: 'Comentar código ruim em vez de reescrevê-lo',
        description:
          'Um comentário que explica um trecho confuso fica desatualizado na próxima mudança. Extraia uma função com o nome que o comentário teria.',
      },
      {
        title: 'Transformar preferências em bloqueios na revisão',
        description:
          'Estilo deve ser resolvido pelo formatador. Na revisão, distinga claramente defeitos e problemas de legibilidade de sugestões opcionais.',
      },
    ],
    reflection: [
      {
        question: 'Por que separar funções que respondem algo de funções que alteram estado?',
        answer:
          'Porque quem chama uma consulta espera poder chamá-la quantas vezes quiser sem efeitos. Se ela também salva ou altera dados, chamadas repetidas, testes e depuração produzem resultados inesperados.',
      },
      {
        question: 'Que trabalho o formatador e o linter tiram da revisão humana?',
        answer:
          'Discussões de estilo (aspas, espaços, quebras de linha) e a caça a padrões mecânicos, como variáveis não usadas ou `==`. A revisão humana se concentra em nomes, responsabilidades, regras de negócio e decisões de projeto.',
      },
    ],
    summary: [
      'Nomes devem revelar a intenção no vocabulário do domínio.',
      'Funções pequenas fazem uma coisa em um nível de abstração.',
      'Cláusulas de guarda e constantes nomeadas simplificam o fluxo.',
      'Efeitos colaterais devem ser explícitos; consultas não alteram estado.',
      'Formatador e linter garantem as convenções; a revisão humana cuida do resto.',
    ],
    glossary: [
      {
        term: 'Cláusula de guarda',
        definition:
          'Condição no início de uma função que encerra casos especiais antes do fluxo principal.',
      },
      {
        term: 'Número mágico',
        definition: 'Valor literal sem nome cujo significado não é explicado pelo código.',
      },
      {
        term: 'Efeito colateral',
        definition: 'Alteração de estado fora da função, como gravar dados ou mudar o DOM.',
      },
      {
        term: 'Linter',
        definition:
          'Ferramenta que analisa o código sem executá-lo e aponta padrões problemáticos.',
      },
      {
        term: 'Revisão de código',
        definition:
          'Leitura de uma alteração por outra pessoa antes de ela ser integrada ao projeto.',
      },
    ],
    nextStep:
      'Legibilidade cuida de cada função. A próxima aula trata de soluções consagradas para organizar objetos que colaboram: os padrões Module, Factory e Observer.',
    selfCheck: [
      {
        question: 'O que é um número mágico e como corrigi-lo?',
        answer: 'Um valor literal sem significado explícito; dê a ele um nome em uma constante.',
      },
      {
        question: 'Por que `exportar(dados, true)` é difícil de ler?',
        answer:
          'Porque o booleano não diz o que significa; prefira funções separadas ou um objeto de opções.',
      },
      {
        question: 'Que tipo de comentário vale a pena escrever?',
        answer: 'O que explica por que uma decisão foi tomada, e não o que o código faz.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Guidelines for writing JavaScript code examples',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/MDN/Writing_guidelines/Code_style_guide/JavaScript`,
      },
      {
        title: 'JavaScript in Visual Studio Code (linters e correção automática)',
        source: 'Visual Studio Code (documentação, em inglês)',
        url: 'https://code.visualstudio.com/docs/languages/javascript',
      },
      {
        title: 'Why Prettier?',
        source: 'Prettier (documentação, em inglês)',
        url: 'https://prettier.io/docs/why-prettier',
      },
    ],
  },

  'padroes-module-factory-e-observer': {
    introduction: [
      'Padrões de projeto são soluções nomeadas para problemas que se repetem. O valor de um nome como "Observer" está no vocabulário comum: em uma revisão, "use um Observer aqui" resume um parágrafo de explicação. O risco está no uso decorativo, quando o padrão é aplicado porque é conhecido, e não porque o problema existe.',
      'Nesta aula você vai estudar três padrões frequentes em JavaScript de interface, sempre a partir do problema que resolvem: **Module** (esconder detalhes atrás de uma interface pública), **Factory** (centralizar a decisão de qual objeto criar) e **Observer** (avisar interessados sobre mudanças sem conhecê-los), este último com as APIs nativas `EventTarget` e `CustomEvent`.',
    ],
    objectives: [
      'Escolher entre os padrões Module, Factory e Observer a partir do problema de projeto apresentado',
      'Implementar o padrão Module com módulos ES e closures, expondo apenas a interface pública',
      'Implementar uma fábrica que decide a implementação a criar sem expor construtores a quem a usa',
      'Construir um objeto observável com `EventTarget` e `CustomEvent`, com cancelamento de inscrição',
    ],
    priorKnowledge: [
      'Closures e estado privado (aula 1.3).',
      'Classes, herança e composição (aulas 2.2, 2.3 e 2.5).',
      'Módulos ES (aula 3.1) e eventos do DOM (JavaScript Intermediário, aula 3.1).',
    ],
    body: [
      { type: 'heading', text: 'Module: uma interface pública, detalhes privados' },
      {
        type: 'code',
        sample: js(
          `
          // sessao.js — o próprio arquivo é o módulo
          let usuario = null;

          export function entrar(nome) {
            usuario = { nome, desde: Date.now() };
          }
          export function sair() {
            usuario = null;
          }
          export const usuarioAtual = () => usuario?.nome ?? null;
          `,
          'sessao.js',
        ),
        explanation: [
          '**Problema**: vários trechos precisam do mesmo estado, mas não devem alterá-lo diretamente.',
          'Com módulos ES, o padrão é natural: variáveis não exportadas são privadas, e cada módulo é avaliado uma vez (aula 3.1), então todos compartilham a mesma sessão.',
          'Antes dos módulos, o mesmo resultado era obtido com uma IIFE que devolvia um objeto (aula 3.1, comparação). Você ainda encontra essa forma em código legado.',
        ],
      },
      { type: 'heading', text: 'Factory: decidir o que criar em um só lugar' },
      {
        type: 'code',
        sample: js(`
          function criarRepositorioEmMemoria() {
            const itens = [];
            return {
              async salvar(item) { itens.push(item); },
              async listar() { return [...itens]; },
            };
          }
          function criarRepositorioLocal(chave) {
            return {
              async salvar(item) {
                const atuais = JSON.parse(localStorage.getItem(chave) ?? '[]');
                localStorage.setItem(chave, JSON.stringify([...atuais, item]));
              },
              async listar() { return JSON.parse(localStorage.getItem(chave) ?? '[]'); },
            };
          }

          export function criarRepositorio({ ambiente, chave }) {
            if (ambiente === 'teste') return criarRepositorioEmMemoria();
            return criarRepositorioLocal(chave);
          }
        `),
        explanation: [
          '**Problema**: a escolha da implementação (memória nos testes, `localStorage` no navegador, API no futuro) estava espalhada em `if` por toda a aplicação.',
          'A fábrica concentra a decisão; quem usa recebe um objeto com `salvar` e `listar` e não sabe qual implementação recebeu.',
          'As duas implementações cumprem a mesma interface, o que permite trocá-las sem alterar quem as usa (composição, aula 2.5). Métodos estáticos como `Tarefa.deJSON` (aula 2.4) são outra forma de fábrica.',
        ],
      },
      { type: 'heading', text: 'Observer: avisar sem conhecer quem ouve' },
      {
        type: 'paragraph',
        text: '**Problema**: quando o estado muda, várias partes da interface precisam se atualizar (lista, contador, total). Se o estado chamar cada função de renderização, o domínio passa a depender da interface, invertendo a direção das dependências (aula 3.2). No Observer, o objeto observado (o **sujeito**) apenas anuncia "mudei", e cada interessado (**observador**) se inscreve para ouvir. O navegador já oferece essa estrutura: `EventTarget` é a mesma base usada pelos elementos do DOM.',
      },
      {
        type: 'code',
        sample: js(`
          class ListaDeTarefas extends EventTarget {
            #tarefas = [];
            #proximoId = 1;

            adicionar(titulo) {
              const tarefa = { id: this.#proximoId++, titulo, feita: false };
              this.#tarefas = [...this.#tarefas, tarefa];
              this.dispatchEvent(new CustomEvent('mudou', { detail: { tarefas: this.listar() } }));
            }

            listar() {
              return this.#tarefas.map((t) => ({ ...t }));
            }
          }

          const lista = new ListaDeTarefas();
          const controle = new AbortController();

          lista.addEventListener('mudou', (e) => console.log('contador:', e.detail.tarefas.length));
          lista.addEventListener('mudou', (e) => console.log('títulos:', e.detail.tarefas.map((t) => t.titulo).join(', ')), {
            signal: controle.signal,
          });

          lista.adicionar('Estudar padrões');
          controle.abort(); // cancela a inscrição do segundo observador
          lista.adicionar('Escrever testes');
        `),
        explanation: [
          'Saída: `contador: 1`, `títulos: Estudar padrões` e, depois do cancelamento, apenas `contador: 2`.',
          '`ListaDeTarefas` herda `addEventListener`, `removeEventListener` e `dispatchEvent`. É um caso legítimo de herança: a lista **é** um alvo de eventos.',
          '`CustomEvent` leva dados em `detail`. Enviar cópias (`listar()`) evita que um observador altere o estado de outro.',
          'O `signal` de um `AbortController` cancela a inscrição sem guardar a referência da função (aula 1.5).',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Quando não usar',
        text: 'Padrões têm custo. Um Observer com um único observador que nunca muda é indireção sem benefício: uma chamada direta é mais clara. Uma fábrica com uma única implementação possível é só um construtor com outro nome. Pergunte qual problema o padrão resolve **neste** código; se a resposta for "pode ser útil um dia", espere esse dia.',
      },
      {
        type: 'comparison',
        title: 'Atualizando a interface quando o carrinho muda',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              // carrinho.js (domínio)
              import { renderizarLista, renderizarTotal, renderizarIcone } from './tela.js';

              export function adicionar(item) {
                itens.push(item);
                renderizarLista(itens);
                renderizarTotal(itens);
                renderizarIcone(itens.length);
              }
            `),
            comment:
              'O domínio importa a interface: cada nova parte da tela exige alterar o carrinho, e o carrinho não pode ser testado sem as funções de renderização.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const ouvintes = [];
              export const aoMudar = (funcao) => ouvintes.push(funcao);

              export function adicionar(item) {
                itens.push(item);
                ouvintes.forEach((funcao) => funcao(itens));
              }
            `),
            comment:
              'Observer feito à mão: o carrinho não conhece mais a tela. Mas não há como cancelar a inscrição, os observadores recebem o array original (e podem alterá-lo) e a estrutura reinventa o que a plataforma oferece.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              class Carrinho extends EventTarget {
                #itens = [];
                adicionar(item) {
                  this.#itens = [...this.#itens, item];
                  this.dispatchEvent(new CustomEvent('mudou', { detail: [...this.#itens] }));
                }
              }

              export const carrinho = new Carrinho();

              // tela.js
              carrinho.addEventListener('mudou', (e) => renderizarLista(e.detail), { signal });
            `),
            comment:
              'Usa a API nativa, conhecida por qualquer pessoa que trabalha com o DOM: inscrição, cancelamento por `signal` e dados copiados em `detail`. O carrinho continua independente da interface e testável sem DOM.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Um placar observável',
        text: 'Faça no laboratório. A página tem um placar com dois times e três partes de interface interessadas nas mudanças.',
        steps: [
          'Crie `class Placar extends EventTarget` com campos privados para os pontos e o método `marcar(time)`.',
          'A cada ponto, dispare `CustomEvent("ponto", { detail })` com uma cópia do placar e o time que marcou.',
          'Inscreva três observadores: um que mostra o placar, um que registra o histórico em uma lista e um que anuncia "Virada!" quando o time que estava perdendo passa à frente.',
          'Cancele a inscrição do histórico com um `AbortController` depois de 5 pontos e confira que os outros observadores continuam funcionando.',
        ],
        expected:
          'Cada chamada a `marcar` atualiza o placar e o histórico; "Virada!" aparece apenas quando a liderança muda. Depois do quinto ponto, o histórico para de crescer, enquanto o placar e o aviso de virada continuam funcionando. Nenhum observador consegue alterar os pontos do `Placar`, porque recebe uma cópia.',
        hint: 'Para detectar a virada, guarde no observador quem liderava antes do ponto e compare com o `detail` recebido.',
      },
    ],
    mistakes: [
      {
        title: 'Aplicar padrões por antecipação',
        description:
          'Um padrão sem o problema correspondente acrescenta indireção. Introduza-o quando a necessidade aparecer.',
      },
      {
        title: 'Enviar o estado interno nos eventos',
        description:
          'Se `detail` contiver o array privado, qualquer observador pode alterá-lo. Envie cópias ou objetos imutáveis.',
      },
      {
        title: 'Esquecer de cancelar inscrições',
        description:
          'Observadores de componentes removidos continuam executando e mantêm referências na memória. Use `signal` ou `removeEventListener`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o Observer preserva a direção das dependências entre domínio e interface?',
        answer:
          'Porque o sujeito só dispara um evento e não importa nada da interface. É a interface que conhece o sujeito e se inscreve nele, então as dependências continuam apontando da interface para o domínio.',
      },
      {
        question: 'Que vantagem `EventTarget` tem sobre uma lista de callbacks feita à mão?',
        answer:
          'É uma API padronizada e conhecida, com inscrição, cancelamento (inclusive por `AbortSignal`), opções como `once` e o mesmo comportamento dos eventos do DOM, sem código próprio para manter.',
      },
    ],
    summary: [
      'Module esconde detalhes e expõe uma interface pública; em JavaScript, é o próprio módulo ES.',
      'Factory centraliza a decisão de qual implementação criar.',
      'Observer permite que interessados reajam a mudanças sem que o sujeito os conheça.',
      '`EventTarget` e `CustomEvent` implementam o Observer com API nativa.',
      'Um padrão só se justifica pelo problema que resolve no código atual.',
    ],
    glossary: [
      {
        term: 'Padrão de projeto',
        definition: 'Solução nomeada e reutilizável para um problema recorrente de projeto.',
      },
      {
        term: 'Fábrica (Factory)',
        definition: 'Função ou método que cria objetos e decide qual implementação usar.',
      },
      {
        term: 'Sujeito',
        definition: 'No Observer, o objeto observado, que anuncia suas mudanças.',
      },
      {
        term: 'Observador',
        definition: 'Função ou objeto inscrito para reagir às mudanças do sujeito.',
      },
      {
        term: '`CustomEvent`',
        definition: 'Evento criado pelo programa, com dados próprios no campo `detail`.',
      },
    ],
    nextStep:
      'Como saber se o placar continua funcionando depois de uma mudança? A próxima aula apresenta os testes automatizados e um executor mínimo que roda no próprio laboratório.',
    selfCheck: [
      {
        question: 'Que problema o padrão Factory resolve?',
        answer:
          'Centraliza a escolha de qual implementação criar, escondendo os construtores de quem usa.',
      },
      {
        question: 'Como enviar dados em um `CustomEvent`?',
        answer: 'No campo `detail`: `new CustomEvent("nome", { detail: dados })`.',
      },
      {
        question: 'Como cancelar várias inscrições de uma vez?',
        answer: 'Registrando-as com o mesmo `signal` e chamando `abort()` no `AbortController`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'EventTarget',
        source: 'MDN Web Docs (em inglês)',
        url: `${API}/EventTarget`,
      },
      {
        title: 'CustomEvent',
        source: 'MDN Web Docs (em inglês)',
        url: `${API}/CustomEvent`,
      },
      {
        title: 'Creating and triggering events',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Events/Creating_and_triggering_events`,
      },
    ],
  },

  'introducao-a-testes-automatizados': {
    introduction: [
      'Até aqui, você conferiu o código executando-o e olhando o console. Funciona para uma função; não funciona para cem funções que precisam continuar corretas a cada mudança. Um **teste automatizado** é um código que executa outro código com entradas conhecidas e confere o resultado, repetível em segundos, quantas vezes for preciso.',
      'Nesta aula você vai diferenciar os tipos de teste, escrever testes no formato organizar-agir-verificar e entender o que um executor de testes faz, construindo um executor mínimo que funciona no laboratório. A aula seguinte leva a mesma lógica para o Vitest e para o executor do Node.js, no ambiente local.',
    ],
    objectives: [
      'Diferenciar testes unitários, de integração e ponta a ponta quanto a escopo, velocidade e custo',
      'Escrever testes no formato organizar, agir e verificar, com nomes que descrevem o comportamento',
      'Explicar o que um executor de testes faz, implementando um executor mínimo',
      'Avaliar se um teste é determinístico, independente e focado no comportamento observável',
    ],
    priorKnowledge: [
      'Funções puras, erros e `async`/`await` (aulas 3.4 e 3.5).',
      'Organização em módulos com domínio separado da interface (aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'Tipos de teste' },
      {
        type: 'list',
        items: [
          '**Unitário**: uma função ou classe isolada, sem rede, DOM real ou armazenamento. Milissegundos por teste; aponta exatamente onde está o defeito.',
          '**Integração**: várias partes juntas, como o serviço com o repositório ou um componente com o DOM. Mais lento, e verifica as conexões entre as partes.',
          '**Ponta a ponta (E2E)**: a aplicação real em um navegador controlado por programa (por exemplo, com Playwright), simulando o usuário. É o mais realista e também o mais lento e frágil.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Uma estratégia equilibrada tem **muitos** testes unitários, **alguns** de integração e **poucos** ponta a ponta, cobrindo os fluxos críticos. Código organizado em camadas (aula 3.2) facilita isso: o domínio inteiro pode ser testado unitariamente, sem navegador.',
      },
      { type: 'heading', text: 'Anatomia de um teste' },
      {
        type: 'code',
        sample: js(`
          teste('aplica 15% de desconto em compras acima de 100 reais para clientes VIP', () => {
            // organizar
            const cliente = { tipo: 'vip' };
            // agir
            const total = calcularTotalComDesconto(cliente, 200);
            // verificar
            esperar(total).toBe(170);
          });
        `),
        explanation: [
          '**Organizar** (*arrange*): prepara os dados. **Agir** (*act*): executa uma única ação. **Verificar** (*assert*): confere o resultado.',
          'O nome descreve o **comportamento** esperado, em linguagem do domínio. Quando o teste falha, o nome já diz o que quebrou.',
          'Um teste verifica um comportamento. Vários comportamentos em um só teste escondem quais deles falharam.',
        ],
      },
      { type: 'heading', text: 'Um executor mínimo' },
      {
        type: 'paragraph',
        text: 'Um executor de testes faz três coisas: registra e executa cada teste isoladamente, oferece funções de verificação (asserções) que lançam erro quando o resultado não confere e relata o resultado de cada teste. O código abaixo faz isso em poucas linhas e roda no laboratório. As ferramentas profissionais acrescentam descoberta de arquivos, relatórios, execução paralela, simulação de tempo e muito mais, mas a ideia central é a mesma.',
      },
      {
        type: 'code',
        sample: js(EXECUTOR, 'executor-minimo.js'),
        explanation: [
          '`teste` executa o corpo dentro de `try...catch`: uma falha em um teste não interrompe os outros. Com `await`, também aceita testes assíncronos.',
          '`toBe` compara com `Object.is` (identidade); `toEqual` compara a estrutura, via JSON, o que basta para objetos e arrays simples.',
          '`toThrow` recebe uma **função** a executar, para poder capturar o erro que ela lança.',
        ],
      },
      {
        type: 'example',
        title: 'Testando uma função de parcelamento',
        text: 'Cole o executor e, em seguida, este trecho no laboratório.',
        sample: js(
          dedent(EXECUTOR) +
            '\n\n' +
            dedent(`
          function parcelar(totalEmCentavos, parcelas) {
            if (!Number.isInteger(parcelas) || parcelas < 1) {
              throw new RangeError('Número de parcelas inválido.');
            }
            const base = Math.floor(totalEmCentavos / parcelas);
            const resto = totalEmCentavos % parcelas;
            return Array.from({ length: parcelas }, (_, i) => base + (i < resto ? 1 : 0));
          }

          teste('divide igualmente quando a divisão é exata', () => {
            esperar(parcelar(900, 3)).toEqual([300, 300, 300]);
          });
          teste('distribui os centavos restantes nas primeiras parcelas', () => {
            esperar(parcelar(1000, 3)).toEqual([334, 333, 333]);
          });
          teste('recusa zero parcelas', () => {
            esperar(() => parcelar(1000, 0)).toThrow(RangeError);
          });
        `),
        ),
        explanation: [
          'O console mostra três linhas com ✓. Altere `i < resto` para `i <= resto` e veja qual teste falha e com qual mensagem.',
          'O segundo teste existe porque é o caso em que um código ingênuo (`total / parcelas` arredondado) perderia ou criaria um centavo.',
        ],
      },
      { type: 'heading', text: 'Qualidades de um bom teste' },
      {
        type: 'list',
        items: [
          '**Determinístico**: o mesmo código dá sempre o mesmo resultado. Testes que dependem do horário atual, de números aleatórios ou da rede falham "às vezes" e perdem a confiança da equipe.',
          '**Independente**: não depende da ordem nem do estado deixado por outro teste.',
          '**Rápido**: testes lentos deixam de ser executados.',
          '**Focado no comportamento**: verifica o que a função entrega, e não como ela faz. Assim, uma refatoração (aula 4.5) não quebra testes que continuam válidos.',
        ],
      },
      {
        type: 'comparison',
        title: 'Conferindo a função de desconto',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              console.log(calcularTotalComDesconto({ tipo: 'vip' }, 200));
              console.log(calcularTotalComDesconto(null, 80));
              // "parece certo"
            `),
            comment:
              'A verificação depende de alguém olhar o console e saber o valor esperado. Nada avisa quando uma mudança futura altera o resultado.',
          },
          {
            verdict: 'correta',
            sample: js(`
              if (calcularTotalComDesconto({ tipo: 'vip' }, 200) !== 170) {
                console.error('falhou o desconto VIP');
              }
              if (calcularTotalComDesconto(null, 80) !== 80) {
                console.error('falhou o cliente anônimo');
              }
            `),
            comment:
              'O resultado esperado está no código e a falha é sinalizada. Mas não há nomes padronizados nem relato do que passou, e cada verificação repete a mesma estrutura.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              teste('VIP: 15% de desconto acima de 100 reais', () => {
                esperar(calcularTotalComDesconto({ tipo: 'vip' }, 200)).toBe(170);
              });
              teste('sem cliente: nenhum desconto', () => {
                esperar(calcularTotalComDesconto(null, 80)).toBe(80);
              });
            `),
            comment:
              'Cada comportamento tem um teste com nome, isolado dos outros, e a falha mostra o esperado e o recebido. É a estrutura que o Vitest e o executor do Node.js usam.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Testando a validação de um cupom',
        text: 'Faça no laboratório, com o executor mínimo da aula.',
        steps: [
          'Implemente `validarCupom(codigo)`: aceita textos de 6 a 10 caracteres, só letras maiúsculas e números, e lança `TypeError` se o código não for texto.',
          'Escreva um teste para um cupom válido, um para um curto demais, um com letra minúscula e um para entrada que não é texto.',
          'Introduza de propósito um defeito (por exemplo, aceitar 5 caracteres) e confira que exatamente um teste falha, com mensagem clara.',
          'Renomeie os testes até que, lendo só os nomes, alguém entenda a regra do cupom.',
        ],
        expected:
          'Com a implementação correta, os quatro testes passam (✓). Com o defeito introduzido, apenas o teste do cupom curto falha, mostrando "esperado false, recebido true". Os nomes finais descrevem a regra, por exemplo: "aceita de 6 a 10 letras maiúsculas e números" e "recusa códigos com letras minúsculas".',
        hint: 'A expressão regular `/^[A-Z0-9]{6,10}$/` resume a regra. Use `test(codigo)` dela dentro da função.',
      },
    ],
    mistakes: [
      {
        title: 'Testar a implementação em vez do comportamento',
        description:
          'Verificar que uma função interna foi chamada, ou a ordem das operações, faz o teste quebrar em qualquer refatoração. Verifique as saídas e os efeitos observáveis.',
      },
      {
        title: 'Testes que dependem do relógio ou do acaso',
        description:
          '`new Date()` e `Math.random()` dentro da função testada geram falhas intermitentes. Passe a data ou o gerador como parâmetro (próxima aula).',
      },
      {
        title: 'Escrever o teste depois e só para o caso feliz',
        description:
          'Os defeitos moram nos limites e nas entradas inválidas. Para cada função, teste ao menos um caso comum, um limite e uma entrada inválida.',
      },
    ],
    reflection: [
      {
        question: 'Por que uma boa estratégia tem muitos testes unitários e poucos ponta a ponta?',
        answer:
          'Porque testes unitários são rápidos, estáveis e apontam o local exato do defeito, enquanto testes ponta a ponta são lentos e mais frágeis. Os ponta a ponta ficam reservados aos fluxos críticos, para confirmar que as partes funcionam juntas no navegador real.',
      },
      {
        question: 'Que vantagem o formato organizar-agir-verificar traz para quem lê o teste?',
        answer:
          'Separa visualmente a preparação, a ação testada e a expectativa. Quem lê encontra de imediato o que está sendo testado e qual resultado se espera.',
      },
    ],
    summary: [
      'Testes automatizados executam código com entradas conhecidas e conferem o resultado.',
      'Unitários são rápidos e precisos; integração verifica conexões; ponta a ponta simula o usuário.',
      'Cada teste segue organizar, agir e verificar, e tem um nome que descreve o comportamento.',
      'Um executor registra testes, oferece asserções e relata os resultados.',
      'Bons testes são determinísticos, independentes, rápidos e focados no comportamento.',
    ],
    glossary: [
      {
        term: 'Teste unitário',
        definition: 'Teste de uma unidade isolada de código, como uma função ou classe.',
      },
      {
        term: 'Asserção',
        definition: 'Verificação que falha quando o resultado não corresponde ao esperado.',
      },
      {
        term: 'Executor de testes',
        definition: 'Ferramenta que encontra, executa e relata o resultado dos testes.',
      },
      {
        term: 'Teste determinístico',
        definition: 'Teste que sempre produz o mesmo resultado para o mesmo código.',
      },
      {
        term: 'Ponta a ponta (E2E)',
        definition: 'Teste da aplicação completa, controlando um navegador real.',
      },
    ],
    nextStep:
      'Com a estrutura de um teste definida, a próxima aula trata de **quais** casos testar e de como testar código que depende de tempo, armazenamento ou rede, usando o Vitest ou o executor do Node.js.',
    selfCheck: [
      {
        question: 'Quais são as três partes de um teste no formato AAA?',
        answer: 'Organizar (arrange), agir (act) e verificar (assert).',
      },
      {
        question: 'Por que `toThrow` recebe uma função, e não o resultado da chamada?',
        answer:
          'Porque, se a chamada fosse feita antes, o erro seria lançado fora da asserção, interrompendo o teste antes da verificação.',
      },
      {
        question: 'O que torna um teste não determinístico?',
        answer:
          'Depender do horário atual, de valores aleatórios, da rede ou do estado de outros testes.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Introduction to automated testing',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Extensions/Testing/Automated_testing`,
      },
      {
        title: 'Getting Started',
        source: 'Vitest (documentação, em inglês)',
        url: 'https://vitest.dev/guide/',
      },
      {
        title: 'Test runner',
        source: 'Node.js (documentação, em inglês)',
        url: 'https://nodejs.org/api/test.html',
      },
    ],
  },

  'testes-unitarios-na-pratica': {
    introduction: [
      'Escrever testes é fácil; escolher **quais** escrever é o que separa uma suíte útil de uma suíte decorativa. Cem testes para o caso feliz não pegam o defeito que aparece quando o carrinho está vazio, quando a data cai em 29 de fevereiro ou quando a API devolve um campo nulo.',
      'Nesta aula você vai escolher casos com partições de equivalência e valores-limite, testar erros e código assíncrono, isolar dependências como o relógio e o armazenamento e interpretar a cobertura de testes. A prática é feita no computador, com o Vitest ou com o executor nativo do Node.js; o raciocínio é o mesmo do executor mínimo da aula anterior.',
    ],
    objectives: [
      'Desenvolver testes unitários com casos comuns, valores-limite e entradas inválidas usando Vitest ou o executor do Node.js',
      'Determinar os casos de teste com partições de equivalência e análise de valores-limite',
      'Aplicar dublês de teste por injeção de dependências para isolar relógio, armazenamento e rede',
      'Avaliar o que a cobertura de código indica e o que ela não garante',
    ],
    priorKnowledge: [
      'Estrutura de testes e executor mínimo (aula 4.3).',
      'Projeto com `package.json` e scripts (aula 3.3).',
      'Fábricas e repositórios intercambiáveis (aula 4.2).',
    ],
    body: [
      { type: 'heading', text: 'Preparando o Vitest (ambiente local)' },
      {
        type: 'code',
        sample: text(
          `
          npm install -D vitest

          // package.json
          "scripts": { "test": "vitest run", "test:watch": "vitest" }

          // src/parcelar.test.js
          import { describe, test, expect } from 'vitest';
          import { parcelar } from './parcelar.js';

          describe('parcelar', () => {
            test('divide igualmente quando a divisão é exata', () => {
              expect(parcelar(900, 3)).toEqual([300, 300, 300]);
            });
          });
          `,
          'Instalação e primeiro arquivo de teste',
        ),
        explanation: [
          'O Vitest encontra arquivos terminados em `.test.js` e oferece `describe` (agrupar), `test` (ou `it`) e `expect` (asserções), com nomes iguais aos do executor mínimo.',
          'Sem instalar nada, o Node.js tem `node:test` e `node:assert`: `import test from "node:test"` e `import assert from "node:assert/strict"`, executados com `node --test`.',
        ],
      },
      { type: 'heading', text: 'Escolhendo os casos' },
      {
        type: 'list',
        items: [
          '**Partições de equivalência**: divida as entradas em grupos que a função deve tratar da mesma forma, e teste um representante de cada grupo. Para `parcelar(total, n)`: divisão exata, divisão com resto, uma parcela, número de parcelas inválido.',
          '**Valores-limite**: os defeitos se concentram nas fronteiras. Se o frete é grátis **acima** de 200 reais, teste 199,99, 200 e 200,01, e confira o que a regra diz sobre o valor exato.',
          '**Entradas inválidas**: tipos errados, `null`, texto vazio, números negativos, `NaN`. A função deve recusá-las de forma previsível (aula 3.5).',
          '**Propriedades**: além de valores fixos, verifique o que sempre vale. Em `parcelar`, a soma das parcelas é sempre igual ao total, e nenhuma parcela difere das outras em mais de 1 centavo.',
        ],
      },
      {
        type: 'code',
        sample: text(
          `
          test.each([
            [199.99, 15],
            [200, 15],
            [200.01, 0],
          ])('pedido de %s reais paga %s de frete', (total, frete) => {
            expect(calcularFrete(total)).toBe(frete);
          });

          test('a soma das parcelas é sempre igual ao total', () => {
            for (const total of [1, 99, 1000, 12345]) {
              for (const n of [1, 2, 3, 7, 12]) {
                const soma = parcelar(total, n).reduce((a, b) => a + b, 0);
                expect(soma).toBe(total);
              }
            }
          });
          `,
          'Tabela de casos e verificação de propriedade',
        ),
        explanation: [
          '`test.each` gera um teste por linha da tabela, com o nome preenchido pelos valores: ideal para valores-limite.',
          'O segundo teste verifica uma **propriedade** em várias combinações, encontrando defeitos que exemplos escolhidos à mão deixariam passar.',
        ],
      },
      { type: 'heading', text: 'Erros e código assíncrono' },
      {
        type: 'code',
        sample: text(
          `
          test('recusa número de parcelas menor que 1', () => {
            expect(() => parcelar(1000, 0)).toThrow(RangeError);
          });

          test('carrega as despesas salvas', async () => {
            const repositorio = criarRepositorioEmMemoria();
            await repositorio.salvar({ valor: 10 });
            await expect(repositorio.listar()).resolves.toEqual([{ valor: 10 }]);
          });

          test('converte JSON corrompido em FalhaDePersistencia', async () => {
            await expect(lerDe('{ corrompido')).rejects.toThrow(FalhaDePersistencia);
          });
          `,
          'Erros síncronos e assíncronos',
        ),
        explanation: [
          'Para erros síncronos, passe uma função ao `expect`, como no executor mínimo.',
          'Para promises, use `await expect(promise).resolves` ou `.rejects`. Esquecer o `await` faz o teste terminar antes da verificação e passar sempre, um defeito comum e silencioso.',
        ],
      },
      { type: 'heading', text: 'Isolando dependências com dublês' },
      {
        type: 'paragraph',
        text: 'Uma função que lê `Date.now()`, o `localStorage` ou a rede diretamente é difícil de testar: o resultado muda com o horário, o armazenamento não existe no Node.js e a rede é lenta e instável. A solução é **receber a dependência como parâmetro** (injeção de dependência). No teste, passa-se um **dublê**: um objeto simples que se comporta como a dependência real.',
      },
      {
        type: 'code',
        sample: js(`
          function estaVencida(conta, relogio = () => new Date()) {
            return relogio() > new Date(conta.vencimento + 'T23:59:59');
          }

          // No teste, o relógio é fixo:
          const relogioFixo = () => new Date('2026-03-10T12:00:00');
          console.log(estaVencida({ vencimento: '2026-03-09' }, relogioFixo)); // true
          console.log(estaVencida({ vencimento: '2026-03-10' }, relogioFixo)); // false
        `),
        explanation: [
          'Em produção, o parâmetro padrão usa o relógio real; no teste, o relógio fixo torna o resultado **determinístico**.',
          'O mesmo vale para repositórios (a fábrica da aula 4.2 cria um em memória) e para `fetch` (passe a função de busca como dependência).',
          'O Vitest também oferece simulação de tempo (`vi.useFakeTimers()`) para testar código com `setTimeout`, como um `debounce`, sem esperar de verdade.',
        ],
      },
      { type: 'heading', text: 'Cobertura de código' },
      {
        type: 'paragraph',
        text: 'A cobertura (`vitest run --coverage`, que pede a instalação de um pacote adicional, ou `node --test --experimental-test-coverage`) mede quais linhas e ramos foram executados pelos testes. Uma linha **não coberta** certamente não foi testada. Já uma linha coberta **não** está necessariamente testada: ela pode ter sido executada sem que nenhuma asserção conferisse o seu resultado. Use a cobertura para encontrar lacunas, não como meta numérica.',
      },
      {
        type: 'comparison',
        title: 'Testando se uma conta está vencida',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              function estaVencida(conta) {
                return new Date() > new Date(conta.vencimento + 'T23:59:59');
              }

              teste('conta de março está vencida', () => {
                esperar(estaVencida({ vencimento: '2026-03-09' })).toBe(true);
              });
            `),
            comment:
              'O teste depende do dia em que é executado: passaria em 2027 e falharia em 2025. Não há como testar o último minuto do dia de vencimento.',
          },
          {
            verdict: 'correta',
            sample: js(`
              teste('conta vencida há muito tempo', () => {
                esperar(estaVencida({ vencimento: '2000-01-01' })).toBe(true);
              });
              teste('conta que vence em um futuro distante', () => {
                esperar(estaVencida({ vencimento: '2999-01-01' })).toBe(false);
              });
            `),
            comment:
              'Datas extremas tornam o resultado estável na prática, mas o limite, que é o caso mais sujeito a defeito (o próprio dia do vencimento), continua impossível de testar.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function estaVencida(conta, relogio = () => new Date()) {
                return relogio() > new Date(conta.vencimento + 'T23:59:59');
              }
              const as = (dataHora) => () => new Date(dataHora);

              teste('no dia do vencimento, ainda não está vencida', () => {
                esperar(estaVencida({ vencimento: '2026-03-10' }, as('2026-03-10T23:59:00'))).toBe(false);
              });
              teste('no dia seguinte, está vencida', () => {
                esperar(estaVencida({ vencimento: '2026-03-10' }, as('2026-03-11T00:00:00'))).toBe(true);
              });
            `),
            comment:
              'O relógio injetado torna o teste determinístico e permite testar exatamente a fronteira, onde os defeitos aparecem.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma suíte para `parcelar` (ambiente local)',
        text: 'Use o projeto `biblioteca-utilitarios` criado na aula 3.3.',
        steps: [
          'Instale o Vitest como dependência de desenvolvimento e configure `npm test`, ou use `node --test` com `node:assert/strict`.',
          'Copie `parcelar` da aula 4.3 para `src/parcelar.js` e exporte-a.',
          'Escreva testes para cada partição (exata, com resto, uma parcela), para os limites (1 centavo em 2 parcelas) e para entradas inválidas (0 parcelas, parcelas fracionárias, total negativo).',
          'Escreva o teste de propriedade da soma. Rode a suíte, introduza um defeito e confira quais testes falham.',
          'Decida, com base nos testes que falharam, o que fazer com o total negativo, e ajuste a implementação para que todos passem.',
        ],
        expected:
          'A suíte tem ao menos oito testes e passa com a implementação final. `parcelar(1, 2)` resulta em `[1, 0]`; parcelas `0` e `1.5` lançam `RangeError`; o total negativo é recusado com `RangeError` (decisão registrada no nome do teste). O defeito introduzido faz falhar o teste de propriedade e pelo menos um teste de exemplo.',
        hint: 'Para o total negativo, acrescente uma cláusula de guarda no início de `parcelar`, antes de calcular a base.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o `await` em testes assíncronos',
        description:
          'Sem `await`, o teste termina antes da promise e passa mesmo que ela rejeite. Use `await expect(...).resolves` ou `.rejects`.',
      },
      {
        title: 'Perseguir 100% de cobertura',
        description:
          'Cobertura alta com asserções fracas dá falsa segurança. Priorize limites e regras de negócio.',
      },
      {
        title: 'Dublês que reimplementam a lógica real',
        description:
          'Um dublê deve ser simples e previsível. Se ele tem tantas regras quanto o original, o teste passa a testar o dublê.',
      },
    ],
    reflection: [
      {
        question: 'Por que os valores-limite merecem testes próprios?',
        answer:
          'Porque erros como `>` no lugar de `>=` ou um índice deslocado em uma unidade só aparecem exatamente na fronteira. Valores do meio do intervalo passam com a implementação certa e com a errada.',
      },
      {
        question: 'Que mudança de projeto torna uma função dependente do horário testável?',
        answer:
          'Receber o relógio como parâmetro (injeção de dependência), com o relógio real como valor padrão. No teste, passa-se um relógio fixo, e o resultado deixa de depender do momento da execução.',
      },
    ],
    summary: [
      'Partições de equivalência indicam um caso por grupo de entradas; valores-limite testam as fronteiras.',
      'Entradas inválidas e erros merecem testes próprios.',
      'Testes assíncronos precisam de `await` nas asserções.',
      'Dependências injetadas permitem dublês e tornam os testes determinísticos.',
      'Cobertura mostra o que não foi executado, mas não prova que algo foi verificado.',
    ],
    glossary: [
      {
        term: 'Partição de equivalência',
        definition: 'Grupo de entradas que a função deve tratar da mesma forma.',
      },
      {
        term: 'Valor-limite',
        definition: 'Valor na fronteira entre duas partições, onde defeitos são mais prováveis.',
      },
      {
        term: 'Dublê de teste',
        definition: 'Objeto simples que substitui uma dependência real durante o teste.',
      },
      {
        term: 'Injeção de dependência',
        definition:
          'Fornecer a uma função ou objeto as dependências de que ele precisa, em vez de criá-las dentro dele.',
      },
      {
        term: 'Cobertura de código',
        definition: 'Medida das linhas e ramos executados durante os testes.',
      },
    ],
    nextStep:
      'Uma suíte confiável permite alterar o código sem medo. A próxima aula usa essa segurança para refatorar em passos pequenos.',
    selfCheck: [
      {
        question: 'Para a regra "frete grátis acima de 200 reais", quais valores testar?',
        answer: 'Valores imediatamente abaixo, igual e imediatamente acima de 200.',
      },
      {
        question: 'Como testar que uma promise rejeita com `FalhaDePersistencia` no Vitest?',
        answer: '`await expect(promise).rejects.toThrow(FalhaDePersistencia)`.',
      },
      {
        question: 'Uma linha coberta pelos testes está necessariamente verificada?',
        answer: 'Não; ela foi executada, mas pode não haver asserção sobre o seu efeito.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Test API Reference',
        source: 'Vitest (documentação, em inglês)',
        url: 'https://vitest.dev/api/',
      },
      {
        title: 'Test runner',
        source: 'Node.js (documentação, em inglês)',
        url: 'https://nodejs.org/api/test.html',
      },
      {
        title: 'Assert',
        source: 'Node.js (documentação, em inglês)',
        url: 'https://nodejs.org/api/assert.html',
      },
    ],
  },

  'refatoracao-com-seguranca': {
    introduction: [
      '**Refatorar** é mudar a estrutura do código sem mudar o seu comportamento observável: renomear, extrair funções, trocar condicionais por tabelas, separar responsabilidades. Não é reescrever do zero nem corrigir defeitos ao mesmo tempo. O objetivo é deixar o código mais fácil de entender e de alterar, de preferência logo antes de acrescentar uma funcionalidade.',
      'O risco de refatorar é quebrar algo sem perceber. Nesta aula você vai usar testes como rede de proteção, escrever **testes de caracterização** para código legado sem testes, refatorar em passos pequenos e verificáveis e registrar a refatoração, como pedido no projeto "Biblioteca de utilitários testada".',
    ],
    objectives: [
      'Conduzir a refatoração de uma função coberta por testes em passos pequenos, mantendo todos os testes aprovados',
      'Escrever testes de caracterização para registrar o comportamento atual de código legado',
      'Aplicar refatorações comuns: renomear, extrair função, substituir condicional por tabela e separar etapas',
      'Justificar cada passo de refatoração em um registro, separando-o de mudanças de comportamento',
    ],
    priorKnowledge: [
      'Testes unitários, limites e dublês (aula 4.4).',
      'Princípios de código limpo (aula 4.1).',
      'Composição e objetos de estratégia (aula 2.5).',
    ],
    body: [
      { type: 'heading', text: 'O ciclo da refatoração segura' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Garanta que existem testes para o comportamento que será preservado, e que todos passam.',
          'Faça **uma** transformação pequena (renomear, extrair, mover).',
          'Rode os testes. Se algum falhar, desfaça o passo, em vez de procurar o erro em uma mudança grande.',
          'Registre o passo (um commit com mensagem clara) e repita.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Passos pequenos parecem mais lentos, mas evitam a situação em que "algo quebrou em algum lugar das últimas duas horas de mudanças". Editores como o VS Code automatizam várias transformações com segurança: **Renomear símbolo** (F2) atualiza todas as referências, e **Extrair para função** cria a função com os parâmetros necessários.',
      },
      { type: 'heading', text: 'Testes de caracterização' },
      {
        type: 'paragraph',
        text: 'Código legado costuma não ter testes, e não há uma especificação confiável do que ele faz. Um **teste de caracterização** registra o comportamento **atual**, inclusive o que parece estranho, para que a refatoração não o altere sem querer. O procedimento é executar a função com entradas variadas, anotar as saídas e transformá-las em asserções. Se algum comportamento parecer um defeito, ele é anotado e corrigido **depois**, em uma mudança separada.',
      },
      {
        type: 'code',
        sample: js(`
          // Código legado, sem testes
          function frete(uf, peso, expresso) {
            let v = 0;
            if (uf == 'SP') { v = 10; } else if (uf == 'RJ' || uf == 'MG') { v = 15; } else { v = 25; }
            if (peso > 5) v = v + (peso - 5) * 2;
            if (expresso) v = v * 2;
            return v;
          }

          // Caracterização: registra o que a função faz HOJE
          teste('SP, 2 kg, normal', () => esperar(frete('SP', 2, false)).toBe(10));
          teste('MG, 8 kg, normal', () => esperar(frete('MG', 8, false)).toBe(21));
          teste('BA, 5 kg, expresso', () => esperar(frete('BA', 5, true)).toBe(50));
          teste('sp minúsculo cai no "outros estados"', () => esperar(frete('sp', 2, false)).toBe(25));
        `),
        explanation: [
          'O último teste registra um comportamento provavelmente indesejado (UF minúscula paga como outro estado). Ele é **preservado** durante a refatoração e anotado para corrigir depois, com seu próprio teste.',
          'Misturar refatoração e correção torna impossível saber se um teste falhou por causa da estrutura ou da regra nova.',
        ],
      },
      { type: 'heading', text: 'Refatorando em passos' },
      {
        type: 'code',
        sample: js(`
          // Passo 1: renomear (frete → calcularFrete; v → valor)
          // Passo 2: substituir o if/else de UF por uma tabela
          const FRETE_BASE_POR_UF = { SP: 10, RJ: 15, MG: 15 };
          const FRETE_BASE_OUTROS = 25;
          // Passo 3: nomear o número mágico e extrair o adicional por peso
          const PESO_INCLUIDO_KG = 5;
          const ADICIONAL_POR_KG = 2;
          const adicionalPorPeso = (peso) => Math.max(0, peso - PESO_INCLUIDO_KG) * ADICIONAL_POR_KG;

          // Resultado: cada passo foi seguido de uma execução dos testes
          function calcularFrete(uf, peso, expresso) {
            const base = FRETE_BASE_POR_UF[uf] ?? FRETE_BASE_OUTROS;
            const valor = base + adicionalPorPeso(peso);
            return expresso ? valor * 2 : valor;
          }

          console.log(calcularFrete('SP', 2, false), calcularFrete('MG', 8, false), calcularFrete('BA', 5, true), calcularFrete('sp', 2, false));
          // 10 21 50 25: o mesmo comportamento de antes, inclusive o caso 'sp'
        `),
        explanation: [
          'A tabela troca três ramos de `if` por dados: acrescentar um estado é acrescentar uma linha, sem tocar no fluxo.',
          '`Math.max(0, ...)` substitui o `if (peso > 5)` sem mudar o resultado para pesos até 5 kg, o que os testes confirmam.',
          'O parâmetro booleano `expresso` continua (mudá-lo alteraria a interface pública e todos os chamadores). Esse passo fica registrado como sugestão para uma mudança futura.',
        ],
      },
      { type: 'heading', text: 'O registro da refatoração' },
      {
        type: 'code',
        sample: text(
          `
          Refatoração de calcularFrete — 4 passos, 9 testes aprovados antes e depois

          1. Testes de caracterização (4) + casos-limite de peso (5 kg e 6 kg)    ✓ 9/9
          2. Renomear frete → calcularFrete, v → valor                            ✓ 9/9
          3. Tabela FRETE_BASE_POR_UF no lugar do if/else                         ✓ 9/9
          4. Constantes de peso e função adicionalPorPeso                         ✓ 9/9

          Observado e NÃO alterado (corrigir em mudança separada):
          - UF em minúsculas é cobrada como "outros estados".
          - Parâmetro booleano expresso: sugerir objeto de opções.
          `,
          'registro-refatoracao.md',
        ),
        explanation: [
          'O registro mostra que cada passo manteve todos os testes aprovados, e separa o que foi observado do que foi alterado.',
          'Em um repositório Git, cada linha corresponde a um commit, e qualquer passo pode ser desfeito isoladamente.',
        ],
      },
      {
        type: 'comparison',
        title: 'Melhorando uma função de frete legada',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(`
              1. Apagar a função antiga
              2. Reescrever do zero "do jeito certo", corrigindo o caso das minúsculas
              3. Testar manualmente alguns pedidos no navegador
            `),
            comment:
              'Sem testes prévios, não há como saber que comportamentos foram perdidos. A correção misturada impede distinguir regressão de mudança intencional.',
          },
          {
            verdict: 'correta',
            sample: text(`
              1. Escrever testes para os casos conhecidos
              2. Refatorar a função inteira de uma vez
              3. Rodar os testes no final
            `),
            comment:
              'Há rede de proteção, mas, se um teste falhar, a causa pode estar em qualquer parte da mudança grande. Comportamentos não conhecidos (como o das minúsculas) não foram registrados.',
          },
          {
            verdict: 'melhor',
            sample: text(`
              1. Testes de caracterização, inclusive dos comportamentos estranhos
              2. Um passo pequeno → rodar os testes → commit
              3. Repetir até a estrutura desejada
              4. Só então, em outra mudança: novo teste + correção das minúsculas
            `),
            comment:
              'Cada passo é verificado e reversível, o comportamento atual fica documentado e a correção vem depois, com o próprio teste e a própria revisão.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Refatorando a função de frete',
        text: 'Faça no laboratório com o executor mínimo da aula 4.3 (cole-o antes do código).',
        steps: [
          'Cole a função legada `frete` e os quatro testes de caracterização. Acrescente testes para os limites de peso (5 kg e 6 kg) e confira que todos passam.',
          'Aplique os passos da aula um de cada vez, rodando os testes após cada passo e anotando o resultado.',
          'Proponha mais um passo: trocar o booleano `expresso` por um objeto de opções `{ modalidade: "expresso" }`, mantendo uma versão compatível para os chamadores antigos.',
          'Escreva o registro da refatoração no formato da aula.',
          'Em uma mudança separada, escreva um teste que exige que `"sp"` seja tratado como `"SP"`, veja-o falhar e corrija.',
        ],
        expected:
          'Todos os testes passam após cada passo, e a versão final produz `10 21 50 25` para os quatro casos de caracterização. O registro lista os passos com "✓ N/N" e separa o que foi observado. Na mudança separada, o novo teste falha primeiro, com "esperado 10, recebido 25", e passa depois de normalizar a UF com `toUpperCase()`. O teste de caracterização das minúsculas é atualizado no mesmo passo, porque o comportamento mudou de propósito.',
        hint: 'Se um teste falhar depois de um passo, desfaça só aquele passo e tente uma transformação menor.',
      },
    ],
    mistakes: [
      {
        title: 'Refatorar e corrigir ao mesmo tempo',
        description:
          'Se um teste falha, não é possível saber se foi a refatoração ou a correção. Faça as duas em mudanças separadas.',
      },
      {
        title: 'Refatorar sem testes',
        description:
          'Sem rede de proteção, qualquer passo pode alterar o comportamento. Comece pelos testes de caracterização.',
      },
      {
        title: 'Passos grandes demais',
        description:
          'Quanto maior o passo, mais difícil localizar a causa de uma falha. Prefira muitas transformações pequenas e verificadas.',
      },
    ],
    reflection: [
      {
        question:
          'Por que um teste de caracterização preserva até comportamentos que parecem errados?',
        answer:
          'Porque a refatoração não deve mudar o comportamento, e outras partes do sistema podem depender dele. O comportamento estranho é registrado e corrigido depois, de forma consciente, com seu próprio teste e revisão.',
      },
      {
        question: 'Que vantagem há em fazer um commit a cada passo de refatoração?',
        answer:
          'Cada passo pode ser revisado e desfeito isoladamente. Se um defeito aparecer mais tarde, é possível descobrir exatamente em qual transformação ele surgiu.',
      },
    ],
    summary: [
      'Refatorar é mudar a estrutura sem mudar o comportamento observável.',
      'Testes são a rede de proteção; em código legado, comece por testes de caracterização.',
      'Faça uma transformação pequena por vez, rodando os testes após cada uma.',
      'Separe refatoração de correção de defeitos e de mudanças de interface.',
      'Um registro de passos mostra que o comportamento foi preservado.',
    ],
    glossary: [
      {
        term: 'Refatoração',
        definition:
          'Alteração da estrutura interna do código que preserva o comportamento observável.',
      },
      {
        term: 'Teste de caracterização',
        definition: 'Teste que registra o comportamento atual de um código sem especificação.',
      },
      {
        term: 'Código legado',
        definition: 'Código em uso, geralmente sem testes, que precisa ser mantido.',
      },
      {
        term: 'Rede de proteção',
        definition: 'Conjunto de testes que detecta mudanças não intencionais de comportamento.',
      },
    ],
    nextStep:
      'O módulo 5 trata de temas que aparecem quando a aplicação cresce: estruturas de dados adequadas, trabalho fora da thread principal, segurança e contratos de tipos. Começa por `Map`, `Set` e iteração.',
    selfCheck: [
      {
        question: 'Uma refatoração pode mudar a saída de uma função?',
        answer: 'Não. Se a saída muda, é uma mudança de comportamento, e não uma refatoração.',
      },
      {
        question: 'O que fazer quando um teste falha depois de um passo de refatoração?',
        answer: 'Desfazer o passo e tentar uma transformação menor.',
      },
      {
        question: 'Qual atalho do VS Code renomeia um símbolo em todas as referências?',
        answer: 'F2 (Renomear símbolo).',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Refactoring (Code actions)',
        source: 'Visual Studio Code (documentação, em inglês)',
        url: 'https://code.visualstudio.com/docs/editing/refactoring',
      },
      {
        title: 'Introduction to automated testing',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Extensions/Testing/Automated_testing`,
      },
    ],
  },
};
