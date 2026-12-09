import { CourseAcademicRecord } from '../../models/academic.model';
import { BASIC_PROJECT_BRIEFS, NEW_BASIC_PROJECTS } from './basic-projects';
import { INTERMEDIATE_PROJECT_BRIEFS, NEW_INTERMEDIATE_PROJECTS } from './intermediate-projects';
import { CRITERIA } from './rubric-criteria';

const MDN = 'https://developer.mozilla.org/en-US/docs';

export const JAVASCRIPT_ACADEMIC: readonly CourseAcademicRecord[] = [
  // ===========================================================
  // JavaScript Básico
  // ===========================================================
  {
    slug: 'javascript-basico',
    area: 'Computação — lógica e linguagens de programação',
    ementa:
      'Algoritmos e decomposição de problemas. Execução de JavaScript no navegador e no console. Vínculo de scripts a documentos HTML. Entrada e saída de dados. Comentários e organização do código. Variáveis e declarações (let e const). Tipos primitivos: números, textos e booleanos. Operadores aritméticos, de comparação e lógicos. Conversão de tipos. Estruturas condicionais (if, switch, operador ternário). Estruturas de repetição (while, do...while, for). Funções: declaração, parâmetros, retorno, escopo e arrow functions. Depuração. Arrays e objetos. Introdução ao DOM: seleção e alteração de elementos. Eventos. Validação de formulários. JSON e tratamento de erros com try...catch.',
    justification: [
      'Programar é expressar um raciocínio de forma precisa o bastante para que uma máquina o execute. A disciplina trata a lógica de programação como objeto de estudo, usando JavaScript por ser a linguagem executada por todo navegador, sem instalação.',
      'Os conceitos estudados (estado, tipos, controle de fluxo, abstração por funções) são comuns à maioria das linguagens e formam a base de todos os cursos seguintes de JavaScript.',
    ],
    generalObjective:
      'Resolver problemas computacionais simples, expressando-os como algoritmos e implementando-os em JavaScript com variáveis, operadores, estruturas de controle e funções.',
    specificObjectives: [
      {
        text: 'Representar problemas simples como algoritmos em passos precisos',
        level: 'aplicar',
      },
      {
        text: 'Explicar o que é um valor, um tipo e uma variável durante a execução de um programa',
        level: 'compreender',
      },
      {
        text: 'Interpretar o resultado de expressões com operadores e conversões de tipo',
        level: 'compreender',
      },
      {
        text: 'Usar condicionais e laços para controlar o fluxo do programa',
        level: 'aplicar',
      },
      {
        text: 'Organizar programas em funções com parâmetros e retorno',
        level: 'aplicar',
      },
      {
        text: 'Interpretar mensagens de erro do console para localizar a causa de um problema',
        level: 'compreender',
      },
      {
        text: 'Desenvolver um pequeno programa interativo com validação de entradas',
        level: 'criar',
      },
    ],
    competencies: [
      'Formular algoritmos para problemas descritos em linguagem natural',
      'Representar e transformar dados com tipos primitivos',
      'Controlar o fluxo de execução com decisões e repetições',
      'Abstrair procedimentos em funções reutilizáveis',
      'Depurar programas de forma sistemática',
    ],
    skills: [
      'Executar código no console e em arquivos vinculados a uma página',
      'Declarar variáveis com let e const',
      'Usar operadores aritméticos, de comparação e lógicos',
      'Converter textos em números e tratar NaN',
      'Escrever if, switch, while e for',
      'Declarar funções e arrow functions com parâmetros e retorno',
    ],
    methodology: [
      'Os problemas são resolvidos primeiro em português, em passos numerados, e depois traduzidos para JavaScript.',
      'Antes de executar um trecho, o aluno registra a previsão do resultado; a diferença entre previsão e resultado é o ponto de partida da explicação.',
      'Erros são tratados como material didático: cada aula analisa mensagens de erro reais e suas causas.',
    ],
    assessment: [
      'Exercícios de implementação são corrigidos automaticamente por testes que executam o código do aluno com várias entradas, inclusive casos-limite.',
      'Questões de interpretação pedem o resultado de trechos de código e explicam o raciocínio de cada alternativa.',
      'Os projetos são avaliados por autoavaliação com rubrica, com atenção ao tratamento de entradas inválidas.',
    ],
    bibliography: {
      basic: [
        {
          title: 'ECMAScript Language Specification',
          source: 'Ecma International (TC39)',
          url: 'https://tc39.es/ecma262/',
        },
        { title: 'JavaScript Guide', source: 'MDN Web Docs', url: `${MDN}/Web/JavaScript/Guide` },
        {
          title: 'Dynamic scripting with JavaScript',
          source: 'MDN Web Docs — Learn web development',
          url: `${MDN}/Learn_web_development/Core/Scripting`,
        },
      ],
      complementary: [
        {
          title: 'Eloquent JavaScript',
          source: 'Marijn Haverbeke (livro com edição on-line gratuita)',
          url: 'https://eloquentjavascript.net/',
        },
        {
          title: 'The Modern JavaScript Tutorial',
          source: 'javascript.info',
          url: 'https://javascript.info/',
        },
      ],
    },
    modules: [
      {
        objective:
          'Explicar o que é programar e executar os primeiros programas em JavaScript no navegador.',
        justification:
          'O módulo separa o raciocínio (algoritmo) da sintaxe (linguagem) e prepara o ambiente de execução. Alguns elementos de sintaxe aparecem como prévia e são estudados formalmente nos módulos 2 a 4.',
        competencies: [
          {
            id: 'javascript-basico.m1.c1',
            text: 'Decompor problemas em algoritmos com sequência, decisão e repetição',
          },
          {
            id: 'javascript-basico.m1.c2',
            text: 'Executar código, exibir resultados e ler mensagens de erro no console',
            evidence: ['javascript-basico-saida-no-console'],
          },
        ],
        consolidation: {
          title: 'Do algoritmo ao console',
          description:
            'Escrever em português o algoritmo de um problema do cotidiano, traduzi-lo em comandos executados no console e registrar uma mensagem de erro encontrada, com sua causa.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['javascript-basico-saida-no-console'],
        },
        mastery: [
          'Escrever um algoritmo sem passos ambíguos para um problema dado.',
          'Vincular um script a uma página e explicar a diferença entre defer e script no fim do body.',
          'Identificar, em uma mensagem de erro, o tipo do erro e a linha.',
        ],
      },
      {
        objective: 'Armazenar e transformar informações com variáveis, tipos e operadores.',
        justification:
          'Todo programa manipula dados. Entender tipos e conversões evita a classe de erros mais comum de quem começa: somar textos, comparar valores de tipos diferentes e obter NaN.',
        competencies: [
          {
            id: 'javascript-basico.m2.c1',
            text: 'Declarar variáveis com a palavra-chave adequada',
            evidence: ['javascript-basico-let-e-const'],
          },
          {
            id: 'javascript-basico.m2.c2',
            text: 'Prever o resultado de operações e conversões entre tipos',
            evidence: [
              'javascript-basico-concatenacao-ou-soma',
              'javascript-basico-comparacoes-verdadeiro-ou-falso',
            ],
          },
        ],
        consolidation: {
          title: 'Previsão de expressões',
          description:
            'Prever o valor e o tipo de uma série de expressões, conferir no console e explicar cada previsão incorreta.',
          formats: ['interpretacao-de-codigo', 'implementacao', 'questoes-objetivas'],
          exercises: [
            'javascript-basico-let-e-const',
            'javascript-basico-concatenacao-ou-soma',
            'javascript-basico-comparacoes-verdadeiro-ou-falso',
          ],
        },
        mastery: [
          'Justificar a escolha entre let e const para cada variável de um programa.',
          'Prever o resultado de "5" + 3, "5" - 3 e Number("") sem executar.',
          'Usar === e explicar por que == pode produzir resultados inesperados.',
        ],
      },
      {
        objective: 'Controlar o fluxo do programa com decisões e repetições.',
        justification:
          'Decisão e repetição são duas das três estruturas de qualquer algoritmo. Com elas, o programa deixa de executar sempre os mesmos passos e passa a reagir aos dados.',
        competencies: [
          {
            id: 'javascript-basico.m3.c1',
            text: 'Escrever condições com operadores lógicos e escolher a estrutura condicional adequada',
            evidence: ['javascript-basico-classificar-nota'],
          },
          {
            id: 'javascript-basico.m3.c2',
            text: 'Repetir instruções com laços e prever o número de repetições',
            evidence: ['javascript-basico-quantas-voltas', 'javascript-basico-somar-pares'],
          },
        ],
        consolidation: {
          title: 'Projeto: jogo de adivinhação',
          description:
            'Desenvolver o jogo de adivinhação do projeto e avaliá-lo com a rubrica, testando entradas inválidas.',
          formats: ['implementacao', 'interpretacao-de-codigo', 'autoavaliacao'],
          exercises: [
            'javascript-basico-classificar-nota',
            'javascript-basico-quantas-voltas',
            'javascript-basico-somar-pares',
          ],
        },
        mastery: [
          'Ordenar condições de um if/else if para que nenhum caso fique inalcançável.',
          'Prever quantas vezes um laço executa e qual é o valor final do contador.',
          'Escolher entre for e while e justificar.',
        ],
      },
      {
        objective: 'Organizar programas em funções e depurá-los de forma sistemática.',
        justification:
          'Funções permitem dar nome a um procedimento, reutilizá-lo e testá-lo isoladamente. A depuração fecha o curso como método para investigar programas maiores.',
        competencies: [
          {
            id: 'javascript-basico.m4.c1',
            text: 'Criar funções com parâmetros e retorno',
            evidence: ['javascript-basico-preco-final', 'javascript-basico-arrow-function'],
          },
          {
            id: 'javascript-basico.m4.c2',
            text: 'Depurar programas com console e pontos de interrupção',
            evidence: ['javascript-basico-corrigir-total-do-carrinho'],
          },
        ],
        consolidation: {
          title: 'Projeto: calculadora',
          description:
            'Desenvolver a calculadora do projeto com uma função por operação e documentar uma sessão de depuração feita durante o desenvolvimento.',
          formats: ['implementacao', 'correcao-de-codigo', 'autoavaliacao'],
          exercises: ['javascript-basico-preco-final', 'javascript-basico-arrow-function'],
        },
        mastery: [
          'Diferenciar parâmetro de argumento e retorno de exibição no console.',
          'Prever se uma variável é acessível em determinado ponto do código.',
          'Usar um ponto de interrupção para inspecionar valores durante a execução.',
        ],
      },
      {
        objective:
          'Representar dados com arrays e objetos e usá-los para alterar a página pelo DOM em resposta a eventos, validando formulários, convertendo dados com JSON e tratando erros.',
        justification:
          'Até o módulo 4 os programas conversam com o console. Para criar interações reais, o aluno precisa guardar coleções de dados e ligar o código à página. O módulo apresenta o essencial; o JavaScript Intermediário aprofunda métodos de arrays, DOM, eventos e persistência.',
        competencies: [
          {
            id: 'javascript-basico.m5.c1',
            text: 'Representar e percorrer dados com arrays e objetos',
            evidence: [
              'javascript-basico-media-sem-extremos',
              'javascript-basico-resumo-do-pedido',
            ],
          },
          {
            id: 'javascript-basico.m5.c2',
            text: 'Alterar a página pelo DOM em resposta a eventos e validar formulários',
            evidence: [
              'javascript-basico-lista-de-livros-no-dom',
              'javascript-basico-contador-de-caracteres',
              'javascript-basico-desafio-cadastro-de-voluntarios',
            ],
          },
          {
            id: 'javascript-basico.m5.c3',
            text: 'Converter dados com JSON e tratar erros com try...catch',
            evidence: ['javascript-basico-ler-preferencias-salvas'],
          },
        ],
        prerequisites: [
          'Funções e laços (módulos 3 e 4).',
          'Formulários do HTML Básico, módulo 5, para a aula de validação.',
        ],
        consolidation: {
          title: 'Projeto: lista de compras interativa',
          description:
            'Construir, de forma independente, uma lista de compras em que o usuário adiciona, marca e remove itens por um formulário validado, com os dados em um array de objetos.',
          formats: ['implementacao', 'correcao-de-codigo', 'desafio-pratico', 'autoavaliacao'],
          exercises: ['javascript-basico-desafio-cadastro-de-voluntarios'],
        },
        mastery: [
          'Escolher entre array e objeto para representar um conjunto de dados.',
          'Percorrer um array de objetos e exibir seus dados na página.',
          'Reagir a um evento de clique ou de envio e atualizar a página sem recarregá-la.',
          'Validar um formulário e exibir mensagens de erro associadas aos campos.',
          'Converter dados com JSON.parse dentro de try...catch, tratando entradas inválidas.',
        ],
      },
    ],
    projects: [
      {
        title: 'Jogo de adivinhação',
        goal: 'Integrar entrada de dados, conversão de tipos, condicionais e laços em um programa interativo.',
        requirements: [
          'Número sorteado entre limites definidos.',
          'Dica de "maior" ou "menor" a cada tentativa e contagem de tentativas.',
          'Entradas vazias ou não numéricas tratadas com mensagem, sem contar como tentativa.',
          'Algoritmo escrito em português antes do código.',
        ],
        deliverables: ['Arquivos HTML e JavaScript.', 'Algoritmo em português.'],
        estimatedHours: 3,
        brief: BASIC_PROJECT_BRIEFS['jogo-de-adivinhacao'],
        rubric: [
          {
            criterion: 'Correção da lógica',
            levels: {
              'em-desenvolvimento':
                'O jogo encerra cedo ou tarde demais, ou as dicas estão invertidas.',
              adequado: 'Dicas corretas e encerramento no acerto ou no limite de tentativas.',
              avancado: 'Casos-limite testados (primeiro e último número possíveis) e registrados.',
            },
          },
          CRITERIA.tratamentoErros,
          CRITERIA.legibilidadeJs,
        ],
      },
      {
        title: 'Calculadora',
        goal: 'Organizar um programa em funções reutilizáveis com validação de entradas.',
        requirements: [
          'Uma função para cada operação, com parâmetros e retorno.',
          'Validação dos valores informados e da divisão por zero.',
          'Separação entre funções de cálculo e código que exibe o resultado.',
        ],
        deliverables: ['Arquivos HTML e JavaScript.', 'Registro de uma sessão de depuração.'],
        estimatedHours: 3,
        brief: BASIC_PROJECT_BRIEFS['calculadora'],
        rubric: [
          {
            criterion: 'Organização em funções',
            levels: {
              'em-desenvolvimento':
                'Cálculos repetidos ou funções que calculam e exibem ao mesmo tempo.',
              adequado: 'Funções de cálculo puras, com parâmetros e retorno.',
              avancado: 'Funções testadas com uma lista de entradas e resultados esperados.',
            },
          },
          CRITERIA.tratamentoErros,
          CRITERIA.legibilidadeJs,
        ],
      },
      NEW_BASIC_PROJECTS['javascript-basico'],
    ],
  },

  // ===========================================================
  // JavaScript Intermediário
  // ===========================================================
  {
    slug: 'javascript-intermediario',
    area: 'Computação — programação para a web',
    ementa:
      'Arrays: criação, acesso, modificação e percurso. Métodos de array de ordem superior (map, filter, find, reduce). Objetos, propriedades e métodos. Desestruturação e spread. Modelo de objetos do documento (DOM): seleção, alteração, criação e remoção de elementos; renderização de listas a partir de dados. Eventos: registro, objeto de evento, eventos de mouse e teclado, formulários, propagação e delegação. Persistência com localStorage e JSON. Programação assíncrona: callbacks, promises, async/await, consumo de APIs com fetch, tratamento de erros e estados de carregamento.',
    justification: [
      'Aplicações web reais trabalham com coleções de dados, respondem a ações do usuário e buscam informações em servidores. A disciplina conecta a lógica de programação ao ambiente do navegador.',
      'O modelo de dados e eventos estudado aqui (estado, renderização a partir de dados, delegação) é o mesmo adotado por bibliotecas e frameworks de interface, o que prepara o aluno para estudá-los com fundamento.',
    ],
    generalObjective:
      'Desenvolver aplicações interativas que manipulam coleções de dados, atualizam o DOM em resposta a eventos, persistem informações e consomem APIs com tratamento de erros.',
    specificObjectives: [
      {
        text: 'Transformar coleções de dados com métodos de array de ordem superior',
        level: 'aplicar',
      },
      {
        text: 'Representar entidades com objetos e acessar seus dados com desestruturação',
        level: 'aplicar',
      },
      {
        text: 'Explicar a relação entre o documento HTML e a árvore do DOM',
        level: 'compreender',
      },
      {
        text: 'Analisar o fluxo de um evento e escolher entre registro direto e delegação',
        level: 'analisar',
      },
      {
        text: 'Prever a ordem de execução de código síncrono e assíncrono',
        level: 'analisar',
      },
      {
        text: 'Desenvolver aplicações com estado, renderização, persistência e consumo de API',
        level: 'criar',
      },
    ],
    competencies: [
      'Manipular coleções de dados de forma declarativa',
      'Atualizar a interface a partir dos dados da aplicação',
      'Tratar interações do usuário com eventos',
      'Consumir serviços remotos tratando carregamento e falhas',
    ],
    skills: [
      'Usar map, filter, find e reduce',
      'Usar desestruturação e spread',
      'Selecionar, criar e remover elementos do DOM',
      'Registrar eventos e usar delegação',
      'Salvar e ler dados com localStorage e JSON',
      'Usar fetch com async/await e try/catch',
    ],
    methodology: [
      'As aulas seguem um mesmo domínio (lista de tarefas e catálogo de itens) para que cada novo conceito seja aplicado sobre o código anterior.',
      'A renderização é sempre feita a partir dos dados, evitando que o DOM seja usado como fonte de verdade.',
      'Código assíncrono é estudado com diagramas de ordem de execução e com falhas simuladas de rede.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente executam o código do aluno com dados de teste e verificam o resultado e o DOM produzido.',
      'Desafios exigem combinar dados, DOM e eventos em uma mesma solução.',
      'Os projetos são avaliados por autoavaliação com rubrica, com atenção a estados de erro e de carregamento.',
    ],
    bibliography: {
      basic: [
        { title: 'DOM Standard', source: 'WHATWG', url: 'https://dom.spec.whatwg.org/' },
        {
          title: 'DOM scripting introduction',
          source: 'MDN Web Docs — Learn web development',
          url: `${MDN}/Learn_web_development/Core/Scripting/DOM_scripting`,
        },
        {
          title: 'Using promises',
          source: 'MDN Web Docs',
          url: `${MDN}/Web/JavaScript/Guide/Using_promises`,
        },
        { title: 'Fetch API', source: 'MDN Web Docs', url: `${MDN}/Web/API/Fetch_API` },
      ],
      complementary: [
        { title: 'Fetch Standard', source: 'WHATWG', url: 'https://fetch.spec.whatwg.org/' },
        {
          title: 'Eloquent JavaScript',
          source: 'Marijn Haverbeke (livro com edição on-line gratuita)',
          url: 'https://eloquentjavascript.net/',
        },
      ],
    },
    modules: [
      {
        objective: 'Trabalhar com coleções de dados e entidades usando arrays e objetos.',
        justification:
          'Antes de manipular a página, o aluno precisa representar os dados da aplicação. Os métodos de array introduzem funções como valores, recurso central em eventos e promises.',
        competencies: [
          {
            id: 'javascript-intermediario.m1.c1',
            text: 'Transformar e filtrar listas com métodos de array',
            evidence: [
              'javascript-intermediario-nomes-aprovados',
              'javascript-intermediario-mutar-ou-copiar',
              'javascript-intermediario-relatorio-de-vendas',
              'javascript-intermediario-parar-no-primeiro',
            ],
          },
          {
            id: 'javascript-intermediario.m1.c2',
            text: 'Representar entidades com objetos, desestruturação e spread',
            evidence: [
              'javascript-intermediario-referencias',
              'javascript-intermediario-atualizar-sem-mutar',
            ],
          },
        ],
        prerequisites: ['Funções e arrow functions (JavaScript Básico, módulo 4).'],
        consolidation: {
          title: 'Relatório a partir de dados',
          description:
            'A partir de uma lista de objetos, produzir filtros, totais e uma lista transformada usando apenas métodos de array, sem modificar o array original.',
          formats: ['implementacao', 'interpretacao-de-codigo'],
          exercises: ['javascript-intermediario-nomes-aprovados'],
        },
        mastery: [
          'Escolher entre map, filter, find e reduce para um problema dado.',
          'Explicar por que spread cria uma cópia rasa.',
          'Percorrer um array de objetos e acessar propriedades com desestruturação.',
        ],
      },
      {
        objective:
          'Ler e modificar a página com o DOM, renderizando a interface a partir dos dados.',
        justification:
          'O DOM é a ponte entre o programa e a página. Renderizar a partir dos dados organiza a aplicação e prepara o módulo de eventos.',
        competencies: [
          {
            id: 'javascript-intermediario.m2.c1',
            text: 'Selecionar e alterar elementos, textos, atributos e classes',
            evidence: [
              'javascript-intermediario-dom-ao-vivo',
              'javascript-intermediario-closest',
              'javascript-intermediario-texto-seguro',
            ],
          },
          {
            id: 'javascript-intermediario.m2.c2',
            text: 'Criar e remover elementos e renderizar listas a partir de dados',
            evidence: [
              'javascript-intermediario-renderizar-tarefas',
              'javascript-intermediario-innerhtml-inseguro',
            ],
          },
        ],
        prerequisites: ['Estrutura de documentos HTML (HTML Básico).'],
        consolidation: {
          title: 'Renderização de catálogo',
          description:
            'Renderizar uma lista de produtos a partir de um array, usando textContent para dados do usuário, e explicar o risco de usar innerHTML com dados externos.',
          formats: ['implementacao', 'desafio-pratico'],
          exercises: ['javascript-intermediario-renderizar-tarefas'],
        },
        mastery: [
          'Explicar a diferença entre o arquivo HTML e o DOM.',
          'Diferenciar textContent de innerHTML e o risco de segurança envolvido.',
          'Recriar uma lista na página sempre que os dados mudam.',
        ],
      },
      {
        objective: 'Responder às ações do usuário e guardar dados no navegador.',
        justification:
          'Eventos tornam a página interativa, e a persistência local permite que o estado sobreviva ao recarregamento. Juntos, completam o ciclo de uma aplicação no navegador.',
        competencies: [
          {
            id: 'javascript-intermediario.m3.c1',
            text: 'Registrar e tratar eventos, incluindo delegação',
            evidence: [
              'javascript-intermediario-target-e-currenttarget',
              'javascript-intermediario-atalho-de-teclado',
              'javascript-intermediario-delegacao',
            ],
          },
          {
            id: 'javascript-intermediario.m3.c2',
            text: 'Validar formulários e persistir dados com localStorage e JSON',
            evidence: [
              'javascript-intermediario-formdata',
              'javascript-intermediario-carregar-com-seguranca',
            ],
          },
        ],
        consolidation: {
          title: 'Projeto: lista de tarefas',
          description:
            'Desenvolver a lista de tarefas do projeto e avaliá-la com a rubrica, incluindo o comportamento ao recarregar a página.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'javascript-intermediario-delegacao',
            'javascript-intermediario-carregar-com-seguranca',
          ],
        },
        mastery: [
          'Usar event.preventDefault() em um formulário e explicar o porquê.',
          'Explicar a propagação de eventos e usar delegação em uma lista dinâmica.',
          'Tratar o caso de dados ausentes ou corrompidos no localStorage.',
        ],
      },
      {
        objective: 'Buscar dados em servidores sem travar a página, tratando carregamento e erros.',
        justification:
          'A maioria das aplicações depende de dados remotos. O módulo explica o modelo assíncrono antes da sintaxe de async/await, para que o aluno entenda a ordem de execução.',
        competencies: [
          {
            id: 'javascript-intermediario.m4.c1',
            text: 'Explicar o funcionamento do código assíncrono com promises',
            evidence: [
              'javascript-intermediario-ordem-de-execucao',
              'javascript-intermediario-promessa-com-tempo',
              'javascript-intermediario-async-await',
            ],
          },
          {
            id: 'javascript-intermediario.m4.c2',
            text: 'Consumir APIs com fetch tratando carregamento e erros',
            evidence: [
              'javascript-intermediario-buscar-cursos',
              'javascript-intermediario-estados-da-busca',
            ],
          },
        ],
        consolidation: {
          title: 'Projeto: aplicação com consumo de API',
          description:
            'Desenvolver a página de busca do projeto, simular falhas de rede no DevTools e conferir cada estado da interface.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['javascript-intermediario-estados-da-busca'],
        },
        mastery: [
          'Prever a ordem dos console.log em um trecho com promises.',
          'Verificar response.ok antes de ler o corpo da resposta.',
          'Exibir estados de carregamento, vazio e erro.',
        ],
      },
      {
        objective:
          'Organizar aplicações interativas em estado, renderização e eventos, validar dados externos e depurar falhas com método.',
        justification:
          'Aplicações que funcionam nos primeiros testes costumam falhar quando crescem, quando recebem dados inesperados ou quando algo dá errado na rede. Organização, validação e depuração são o que separa um exemplo que funciona de uma aplicação em que se pode confiar.',
        competencies: [
          {
            id: 'javascript-intermediario.m5.c1',
            text: 'Organizar uma aplicação em estado, renderização e eventos, usando closures quando uma função precisa guardar estado',
            evidence: [
              'javascript-intermediario-contador-com-closure',
              'javascript-intermediario-organizar-aplicacao',
            ],
          },
          {
            id: 'javascript-intermediario.m5.c2',
            text: 'Validar dados externos e investigar falhas com as ferramentas do navegador',
            evidence: [
              'javascript-intermediario-validar-dados',
              'javascript-intermediario-planejador-integrador',
            ],
          },
        ],
        prerequisites: ['Escopo de variáveis e depuração (JavaScript Básico, aulas 4.3 e 4.5).'],
        consolidation: {
          title: 'Projeto: planejador de estudos com importação e exportação',
          description:
            'Desenvolver o planejador do projeto independente, com dados validados na importação, persistência e estados de erro, registrar uma investigação de defeito e justificar a organização do código.',
          formats: ['implementacao', 'correcao-de-codigo', 'autoavaliacao'],
          exercises: ['javascript-intermediario-planejador-integrador'],
        },
        mastery: [
          'Criar uma função que guarda estado privado com closure e explicar por que o estado não é perdido.',
          'Separar o código de uma aplicação em estado, renderização e tratamento de eventos.',
          'Rejeitar ou corrigir dados externos inválidos sem interromper a aplicação.',
          'Localizar a causa de um defeito usando pontos de interrupção e as abas de rede e armazenamento.',
        ],
      },
    ],
    projects: [
      NEW_INTERMEDIATE_PROJECTS['javascript-intermediario-catalogo'],
      {
        title: 'Aplicação com consumo de API',
        goal: 'Consumir uma API tratando todos os estados possíveis da requisição.',
        requirements: [
          'Busca com async/await e fetch na API simulada do laboratório (ou em uma API pública sem chave, com CORS).',
          'Estados de carregamento, resultado vazio, erro de rede e erro HTTP.',
          'Dados exibidos com textContent ou criação de elementos, sem innerHTML com dados externos.',
        ],
        deliverables: ['Arquivos da aplicação.', 'Registro dos testes com falhas simuladas.'],
        estimatedHours: 6,
        rubric: [
          {
            criterion: 'Estados da requisição',
            levels: {
              'em-desenvolvimento': 'Apenas o caso de sucesso é tratado.',
              adequado: 'Carregamento, vazio e erro são exibidos de forma clara.',
              avancado:
                'Requisições concorrentes tratadas (a busca antiga não sobrescreve a nova).',
            },
          },
          CRITERIA.tratamentoErros,
          CRITERIA.legibilidadeJs,
        ],
        brief: INTERMEDIATE_PROJECT_BRIEFS['aplicacao-com-consumo-de-api'],
      },
      NEW_INTERMEDIATE_PROJECTS['javascript-intermediario'],
    ],
  },

  // ===========================================================
  // JavaScript Avançado
  // ===========================================================
  {
    slug: 'javascript-avancado',
    area: 'Computação — linguagens de programação e engenharia de software',
    ementa:
      'Contexto de execução e hoisting. Escopo léxico. Closures. Regras de definição de this; call, apply e bind. Cadeia de protótipos. Classes, construtores, herança, campos privados e membros estáticos. Composição e herança. Módulos ES. Organização de código por responsabilidades. Gerenciamento de pacotes. Event loop: pilha, tarefas e microtarefas. Tratamento avançado de erros. Princípios de código limpo. Padrões Module, Factory e Observer. Testes automatizados e refatoração. Map, Set, WeakMap e protocolo de iteração. Web Workers e tarefas longas. Segurança no front-end: dados não confiáveis, XSS baseado em DOM e postMessage. Contratos de tipos com JSDoc.',
    justification: [
      'Para escrever código profissional, não basta saber o que funciona: é preciso entender por que funciona, prever o comportamento da linguagem em casos menos comuns e organizar o código para que outras pessoas possam mantê-lo.',
      'A disciplina estuda o modelo de execução descrito na especificação ECMAScript e práticas de engenharia de software (modularização, padrões e testes) aplicadas a JavaScript.',
    ],
    generalObjective:
      'Explicar o modelo de execução do JavaScript e aplicá-lo para projetar código modular, orientado a objetos quando adequado, testado e fácil de manter.',
    specificObjectives: [
      {
        text: 'Explicar contexto de execução, escopo léxico e closures com base no modelo da linguagem',
        level: 'compreender',
      },
      { text: 'Prever o valor de this em cada forma de chamada de função', level: 'analisar' },
      {
        text: 'Modelar entidades com protótipos e classes, incluindo herança e campos privados',
        level: 'criar',
      },
      {
        text: 'Analisar a ordem de execução de tarefas e microtarefas no event loop',
        level: 'analisar',
      },
      {
        text: 'Avaliar padrões de projeto e a escolha entre composição e herança',
        level: 'avaliar',
      },
      {
        text: 'Desenvolver módulos com testes automatizados e refatorá-los com segurança',
        level: 'criar',
      },
      {
        text: 'Avaliar fluxos de dados não confiáveis e a escolha de estruturas de dados e de threads de execução',
        level: 'avaliar',
      },
    ],
    competencies: [
      'Prever o comportamento da linguagem a partir de seu modelo de execução',
      'Projetar abstrações com closures, objetos e classes',
      'Organizar aplicações em módulos com responsabilidades claras',
      'Garantir a qualidade do código com testes e refatoração',
    ],
    skills: [
      'Usar closures para encapsular estado',
      'Controlar this com call, apply, bind e arrow functions',
      'Escrever classes com herança, campos privados e membros estáticos',
      'Organizar código com import e export',
      'Ordenar callbacks, promises e timers no event loop',
      'Escrever testes unitários',
      'Validar mensagens recebidas por postMessage',
      'Documentar contratos de funções com JSDoc',
    ],
    methodology: [
      'Os conceitos são explicados com o modelo descrito na especificação, traduzido em diagramas de ambientes e pilha de execução.',
      'Cada aula inclui exercícios de previsão de saída, em que o aluno explica o resultado antes de executá-lo.',
      'Padrões e decisões de arquitetura são apresentados com o problema que resolvem e com casos em que não devem ser usados.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente verificam o comportamento do código com testes, incluindo isolamento de estado.',
      'Questões de interpretação pedem a previsão de saídas e a explicação do mecanismo envolvido.',
      'Os projetos exigem testes automatizados escritos pelo aluno e justificativa de arquitetura, avaliados por rubrica.',
    ],
    bibliography: {
      basic: [
        {
          title: 'ECMAScript Language Specification',
          source: 'Ecma International (TC39)',
          url: 'https://tc39.es/ecma262/',
        },
        { title: 'Closures', source: 'MDN Web Docs', url: `${MDN}/Web/JavaScript/Guide/Closures` },
        {
          title: 'Inheritance and the prototype chain',
          source: 'MDN Web Docs',
          url: `${MDN}/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain`,
        },
        {
          title: 'JavaScript modules',
          source: 'MDN Web Docs',
          url: `${MDN}/Web/JavaScript/Guide/Modules`,
        },
        {
          title: 'HTML Living Standard — Event loops',
          source: 'WHATWG',
          url: 'https://html.spec.whatwg.org/multipage/webappapis.html#event-loops',
        },
      ],
      complementary: [
        {
          title: "You Don't Know JS Yet",
          source: 'Kyle Simpson (série de livros, edição on-line)',
          url: 'https://github.com/getify/You-Dont-Know-JS',
        },
        {
          title: 'Getting Started',
          source: 'Vitest (documentação)',
          url: 'https://vitest.dev/guide/',
        },
      ],
    },
    modules: [
      {
        objective: 'Prever como o JavaScript resolve variáveis e o valor de this em cada contexto.',
        justification:
          'Escopo, closures e this explicam a maioria dos comportamentos considerados surpreendentes na linguagem e são a base de módulos, classes e padrões estudados depois.',
        competencies: [
          {
            id: 'javascript-avancado.m1.c1',
            text: 'Usar closures para encapsular estado',
            evidence: [
              'javascript-avancado-zona-morta',
              'javascript-avancado-corrigir-escopo',
              'javascript-avancado-contador-com-closure',
            ],
          },
          {
            id: 'javascript-avancado.m1.c2',
            text: 'Prever e controlar o valor de this',
            evidence: ['javascript-avancado-valor-do-this', 'javascript-avancado-bind-no-ouvinte'],
          },
        ],
        prerequisites: ['Escopo de variáveis e funções (JavaScript Básico, módulo 4).'],
        consolidation: {
          title: 'Previsão de saídas',
          description:
            'Prever a saída de trechos que combinam hoisting, closures e this, conferir a execução e explicar cada divergência com o modelo estudado.',
          formats: ['interpretacao-de-codigo', 'implementacao', 'questoes-objetivas'],
          exercises: [
            'javascript-avancado-contador-com-closure',
            'javascript-avancado-valor-do-this',
            'javascript-avancado-bind-no-ouvinte',
          ],
        },
        mastery: [
          'Explicar por que let tem zona morta temporal e var não.',
          'Criar uma função que mantém estado privado com closure.',
          'Prever this em chamada simples, de método, com new, com bind e em arrow function.',
        ],
      },
      {
        objective: 'Modelar entidades com o modelo de objetos da linguagem e com classes.',
        justification:
          'Classes em JavaScript são construídas sobre protótipos. Entender essa base permite usar classes com critério e decidir quando a composição é melhor do que a herança.',
        competencies: [
          {
            id: 'javascript-avancado.m2.c1',
            text: 'Explicar a cadeia de protótipos e a busca de propriedades',
            evidence: ['javascript-avancado-busca-no-prototipo'],
          },
          {
            id: 'javascript-avancado.m2.c2',
            text: 'Modelar entidades com classes, herança e campos privados, avaliando a alternativa de composição',
            evidence: [
              'javascript-avancado-classe-com-validacao',
              'javascript-avancado-subclasse',
              'javascript-avancado-campos-privados',
              'javascript-avancado-composicao-em-vez-de-heranca',
            ],
          },
        ],
        consolidation: {
          title: 'Modelagem de domínio',
          description:
            'Modelar um pequeno domínio com classes, depois com composição, e comparar as duas versões quanto a acoplamento e extensibilidade.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'javascript-avancado-campos-privados',
            'javascript-avancado-composicao-em-vez-de-heranca',
          ],
        },
        mastery: [
          'Descrever onde o JavaScript procura uma propriedade que o objeto não tem.',
          'Usar campos privados e explicar o que eles impedem.',
          'Justificar a escolha entre herança e composição para um caso dado.',
        ],
      },
      {
        objective:
          'Organizar aplicações em módulos, explicar a execução assíncrona e tratar falhas de forma previsível.',
        justification:
          'A ordem das aulas vai da estrutura (módulos, pastas, pacotes) ao comportamento em execução (event loop e erros). O event loop aprofunda o estudo de promises feito em JavaScript Intermediário.',
        competencies: [
          {
            id: 'javascript-avancado.m3.c1',
            text: 'Organizar código em módulos ES com responsabilidades claras',
            evidence: [
              'javascript-avancado-exportar-e-importar',
              'javascript-avancado-dependencias-circulares',
              'javascript-avancado-versoes-semanticas',
            ],
          },
          {
            id: 'javascript-avancado.m3.c2',
            text: 'Descrever o event loop e tratar erros síncronos e assíncronos',
            evidence: ['javascript-avancado-ordem-com-raf', 'javascript-avancado-erros-de-dominio'],
          },
        ],
        prerequisites: ['Promises e async/await (JavaScript Intermediário, módulo 4).'],
        consolidation: {
          title: 'Projeto: aplicação modular de controle de despesas',
          description:
            'Desenvolver o gerenciador de despesas do projeto e avaliá-lo com a rubrica, incluindo um diagrama da dependência entre módulos.',
          formats: ['implementacao', 'interpretacao-de-codigo', 'autoavaliacao'],
          exercises: [
            'javascript-avancado-dependencias-circulares',
            'javascript-avancado-erros-de-dominio',
          ],
        },
        mastery: [
          'Dividir um programa em módulos sem dependências circulares.',
          'Prever a ordem de execução entre setTimeout, Promise.then e código síncrono.',
          'Criar classes de erro próprias e tratá-las em pontos adequados.',
        ],
      },
      {
        objective:
          'Aplicar padrões de projeto e garantir a qualidade do código com testes automatizados.',
        justification:
          'Testes e padrões fecham o curso com práticas de engenharia: o aluno passa a projetar código que pode ser alterado com segurança.',
        competencies: [
          {
            id: 'javascript-avancado.m4.c1',
            text: 'Identificar e aplicar padrões de projeto adequados ao problema',
            evidence: [
              'javascript-avancado-revisao-de-codigo',
              'javascript-avancado-observador-com-eventtarget',
            ],
          },
          {
            id: 'javascript-avancado.m4.c2',
            text: 'Escrever testes unitários e refatorar com segurança',
            evidence: [
              'javascript-avancado-primeiro-teste',
              'javascript-avancado-casos-limite',
              'javascript-avancado-refatorar-com-testes',
            ],
          },
        ],
        consolidation: {
          title: 'Projeto: biblioteca de utilitários testada',
          description:
            'Desenvolver a biblioteca do projeto com testes escritos antes da refatoração e avaliá-la com a rubrica.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'javascript-avancado-casos-limite',
            'javascript-avancado-refatorar-com-testes',
          ],
        },
        mastery: [
          'Explicar o problema que os padrões Module, Factory e Observer resolvem.',
          'Escrever testes com casos comuns, casos-limite e entradas inválidas.',
          'Refatorar uma função mantendo todos os testes aprovados.',
        ],
      },
      {
        objective:
          'Escolher estruturas de dados e estratégias de execução adequadas e proteger a aplicação contra dados não confiáveis.',
        justification:
          'O módulo fecha lacunas dos cursos anteriores (Map e Set, Web Workers) e aprofunda a segurança estudada desde o JavaScript Básico, com o próprio laboratório da plataforma como estudo de caso. Os contratos com JSDoc completam a biblioteca testada do módulo 4.',
        competencies: [
          {
            id: 'javascript-avancado.m5.c1',
            text: 'Escolher estruturas de dados e mover cálculos pesados para Web Workers',
            evidence: [
              'javascript-avancado-map-ou-objeto',
              'javascript-avancado-calculo-no-worker',
            ],
          },
          {
            id: 'javascript-avancado.m5.c2',
            text: 'Validar dados não confiáveis e documentar contratos de funções',
            evidence: [
              'javascript-avancado-validar-origem-da-mensagem',
              'javascript-avancado-biblioteca-documentada',
            ],
          },
        ],
        prerequisites: ['Event loop e tarefas longas (módulo 3).', 'Testes unitários (módulo 4).'],
        consolidation: {
          title: 'Revisão de segurança e desempenho',
          description:
            'Revisar um pequeno módulo, mapeando fontes e destinos de dados não confiáveis, trocando estruturas inadequadas e documentando os contratos públicos, com testes para os validadores.',
          formats: ['interpretacao-de-codigo', 'implementacao', 'autoavaliacao'],
          exercises: ['javascript-avancado-biblioteca-documentada'],
        },
        mastery: [
          'Justificar a escolha entre objeto, Map, Set e WeakMap para um caso dado.',
          'Mover um cálculo pesado para um Worker com tratamento de erros e cancelamento.',
          'Validar uma mensagem de postMessage por janela, origem e estrutura.',
          'Documentar uma função com JSDoc e interpretar os erros apontados pelo editor.',
        ],
      },
    ],
    projects: [
      {
        title: 'Aplicação modular de controle de despesas',
        goal: 'Projetar uma aplicação em módulos com classes para os dados e o padrão Observer para atualizar a interface.',
        requirements: [
          'Módulos separados para dados, regras, persistência e interface.',
          'Classe de despesa com validação no construtor e campos privados.',
          'Observer notificando a interface a cada alteração.',
          'Tratamento de erros de validação e de leitura dos dados salvos.',
        ],
        deliverables: [
          'Código da aplicação.',
          'Diagrama de dependências entre módulos com justificativa.',
        ],
        estimatedHours: 10,
        rubric: [
          {
            criterion: 'Arquitetura de módulos',
            levels: {
              'em-desenvolvimento':
                'Módulos com responsabilidades misturadas ou dependências circulares.',
              adequado: 'Cada módulo tem uma responsabilidade e dependências em uma direção.',
              avancado:
                'O diagrama justifica as fronteiras e mostra como trocar a persistência sem mexer na interface.',
            },
          },
          CRITERIA.aplicacaoConceitos,
          CRITERIA.tratamentoErros,
          CRITERIA.legibilidadeJs,
        ],
      },
      {
        title: 'Biblioteca de utilitários testada',
        goal: 'Desenvolver funções utilitárias com testes automatizados e refatorá-las com segurança.',
        requirements: [
          'Funções de formatação e validação exportadas por um módulo.',
          'Testes para casos comuns, casos-limite e entradas inválidas.',
          'Uma refatoração registrada, com os testes aprovados antes e depois.',
        ],
        deliverables: ['Código da biblioteca e dos testes.', 'Registro da refatoração.'],
        estimatedHours: 8,
        rubric: [
          {
            criterion: 'Qualidade dos testes',
            levels: {
              'em-desenvolvimento': 'Testes cobrem apenas o caso esperado.',
              adequado: 'Cada função tem testes de casos comuns, limites e entradas inválidas.',
              avancado:
                'Os testes documentam o comportamento e revelaram ao menos um defeito corrigido.',
            },
          },
          {
            criterion: 'Refatoração segura',
            levels: {
              'em-desenvolvimento': 'Refatoração feita sem testes ou com testes falhando.',
              adequado: 'Refatoração feita com todos os testes aprovados antes e depois.',
              avancado: 'O registro explica o ganho de legibilidade ou desempenho obtido.',
            },
          },
          CRITERIA.legibilidadeJs,
        ],
      },
    ],
  },
];
