import { CourseRecord } from '../../models/course.model';

export const JAVASCRIPT_COURSES: readonly CourseRecord[] = [
  {
    slug: 'javascript-basico',
    title: 'JavaScript Básico',
    technologyId: 'javascript',
    levelId: 'basico',
    description:
      'Aprenda lógica de programação com JavaScript: variáveis, condicionais, laços, funções, arrays e objetos, e crie suas primeiras páginas interativas com DOM e eventos.',
    about: [
      'JavaScript é a linguagem de programação da web e, para muitas pessoas, a primeira linguagem aprendida. Com ela, as páginas deixam de ser estáticas e passam a reagir, calcular e tomar decisões.',
      'Este curso ensina lógica de programação desde o início, usando JavaScript. Você vai aprender a pensar de forma estruturada para resolver problemas e a escrever programas pequenos, mas completos. No último módulo, os programas saem do console: você organiza dados em arrays e objetos, altera a página pelo DOM, responde a eventos, valida formulários e guarda dados com JSON.',
    ],
    objectives: [
      'Decompor problemas em passos e representá-los como algoritmos',
      'Declarar variáveis e trabalhar com números, textos e valores lógicos',
      'Usar operadores aritméticos, de comparação e lógicos',
      'Controlar o fluxo do programa com condicionais e laços de repetição',
      'Organizar o código em funções reutilizáveis, com parâmetros e retorno',
      'Encontrar e corrigir erros usando o console e o depurador do navegador',
      'Organizar dados em arrays e objetos',
      'Criar interações na página com DOM, eventos e validação de formulários',
    ],
    prerequisites: [
      { description: 'Saber usar o computador e o navegador.' },
      {
        description: 'Noções de HTML para exibir resultados em uma página.',
        courseSlug: 'html-basico',
        recommended: true,
      },
      { description: 'Nenhum conhecimento prévio de programação é necessário.' },
    ],
    audience: [
      'Pessoas que nunca programaram e querem aprender lógica de programação',
      'Quem já cria páginas com HTML e CSS e quer torná-las interativas',
      'Estudantes que se preparam para cursos técnicos ou de graduação na área',
    ],
    modules: [
      {
        title: 'Introdução à programação',
        description: 'Entenda o que é programar e escreva seus primeiros comandos em JavaScript.',
        objectives: ['Explicar o que é um algoritmo', 'Executar código JavaScript no navegador'],
        lessons: [
          'O que é programação e o que são algoritmos',
          'JavaScript no navegador e no console',
          'Conectando JavaScript a uma página HTML',
          'Entrada e saída de dados',
          'Comentários e organização do código',
        ],
      },
      {
        title: 'Variáveis e tipos de dados',
        description: 'Armazene e transforme informações durante a execução do programa.',
        objectives: ['Escolher entre let e const', 'Converter e manipular números e textos'],
        lessons: [
          'Variáveis com let e const',
          'Números e operações aritméticas',
          'Textos e template strings',
          'Booleanos e operadores de comparação',
          'Conversão de tipos',
        ],
      },
      {
        title: 'Condicionais e laços de repetição',
        description: 'Faça o programa tomar decisões e repetir tarefas automaticamente.',
        objectives: [
          'Escrever condições com operadores lógicos',
          'Repetir instruções com for e while',
        ],
        lessons: [
          'Estruturas if, else if e else',
          'Operadores lógicos',
          'switch e o operador ternário',
          'Laços while e do...while',
          'Laço for e contadores',
        ],
      },
      {
        title: 'Funções',
        description: 'Divida os programas em partes reutilizáveis, mais fáceis de ler e testar.',
        objectives: ['Criar funções com parâmetros e retorno', 'Depurar programas com o console'],
        lessons: [
          'Declarando e chamando funções',
          'Parâmetros, argumentos e retorno',
          'Escopo de variáveis',
          'Arrow functions',
          'Depuração com console e DevTools',
        ],
      },
      {
        title: 'Dados e interação com a página',
        description:
          'Guarde coleções de dados em arrays e objetos e use-os para alterar a página em resposta às ações do usuário.',
        objectives: [
          'Representar dados com arrays e objetos e percorrê-los',
          'Alterar a página pelo DOM em resposta a eventos',
          'Validar formulários, converter dados com JSON e tratar erros',
        ],
        lessons: [
          'Arrays: listas de valores',
          'Objetos: agrupando dados relacionados',
          'O DOM: selecionando e alterando elementos',
          'Eventos: respondendo às ações do usuário',
          'Validando formulários com JavaScript',
          'JSON e tratamento básico de erros',
        ],
      },
    ],
    projects: [
      {
        title: 'Jogo de adivinhação',
        description:
          'Um jogo em que o usuário tenta descobrir um número escolhido pelo programa, recebendo dicas a cada tentativa.',
        skills: ['Condicionais', 'Laços de repetição', 'Entrada e saída de dados'],
        moduleNumber: 3,
      },
      {
        title: 'Calculadora',
        description:
          'Uma calculadora com as quatro operações básicas e validação dos valores informados.',
        skills: ['Variáveis e operadores', 'Funções', 'Condicionais'],
        moduleNumber: 4,
      },
      {
        title: 'Lista de compras interativa',
        description:
          'Uma lista de compras no navegador que acrescenta, marca e remove itens e guarda o estado entre visitas.',
        skills: [
          'Arrays e objetos',
          'DOM e eventos',
          'Validação de formulários',
          'JSON e localStorage',
        ],
        moduleNumber: 5,
      },
    ],
    keywords: ['lógica de programação', 'algoritmos', 'variáveis', 'funções', 'loops', 'iniciante'],
  },
  {
    slug: 'javascript-intermediario',
    title: 'JavaScript Intermediário',
    technologyId: 'javascript',
    levelId: 'intermediario',
    description:
      'Torne suas páginas interativas manipulando o DOM, tratando eventos e trabalhando com arrays, objetos e requisições assíncronas.',
    about: [
      'Depois de dominar a lógica, o próximo passo é usar JavaScript para controlar páginas reais: alterar conteúdo, responder a cliques e buscar dados em servidores.',
      'Este curso apresenta as estruturas de dados mais usadas no dia a dia, a manipulação do DOM, o tratamento de eventos e a programação assíncrona, base para consumir APIs e criar aplicações interativas.',
    ],
    objectives: [
      'Manipular arrays com map, filter, reduce e outros métodos',
      'Modelar informações com objetos, desestruturação e spread',
      'Selecionar, criar, alterar e remover elementos da página pelo DOM',
      'Responder às ações do usuário com eventos',
      'Salvar dados no navegador com localStorage e JSON',
      'Consumir APIs com fetch, promises e async/await, tratando erros',
      'Organizar aplicações em estado, renderização e eventos, validando dados externos',
    ],
    prerequisites: [
      {
        description: 'Lógica de programação: variáveis, condicionais, laços e funções.',
        courseSlug: 'javascript-basico',
      },
      {
        description: 'Estruturar páginas com HTML e estilizá-las com CSS.',
        courseSlug: 'css-basico',
      },
    ],
    audience: [
      'Quem concluiu o JavaScript Básico e quer criar páginas interativas',
      'Desenvolvedores Front-end que precisam consumir APIs',
      'Pessoas que se preparam para aprender frameworks como Angular, React ou Vue',
    ],
    modules: [
      {
        title: 'Arrays e objetos',
        description: 'Trabalhe com coleções de dados e estruturas mais próximas do mundo real.',
        objectives: [
          'Transformar listas com métodos de array',
          'Representar entidades com objetos',
        ],
        lessons: [
          'Arrays: criação, acesso e modificação',
          'Percorrendo arrays com for...of e forEach',
          'Métodos map, filter, find e reduce',
          'Objetos: propriedades e métodos',
          'Desestruturação e operador spread',
        ],
      },
      {
        title: 'Manipulação do DOM',
        description: 'Use JavaScript para ler e modificar a estrutura e o conteúdo da página.',
        objectives: ['Selecionar e alterar elementos', 'Criar e remover elementos dinamicamente'],
        lessons: [
          'O que é o DOM',
          'Selecionando elementos',
          'Alterando textos, atributos e classes',
          'Criando e removendo elementos',
          'Renderizando listas a partir de dados',
        ],
      },
      {
        title: 'Eventos e persistência local',
        description:
          'Faça a página responder a cliques, digitação e envio de formulários, e guarde os dados no navegador.',
        objectives: [
          'Registrar e tratar eventos',
          'Validar formulários e guardar dados no navegador',
        ],
        lessons: [
          'addEventListener e o objeto de evento',
          'Eventos de mouse e teclado',
          'Formulários: submit, input e validação',
          'Propagação e delegação de eventos',
          'Persistência com localStorage e JSON',
        ],
      },
      {
        title: 'Promises, async/await e fetch',
        description: 'Busque dados em servidores sem travar a página.',
        objectives: [
          'Explicar o funcionamento do código assíncrono',
          'Consumir APIs REST tratando carregamento e erros',
        ],
        lessons: [
          'Código síncrono e assíncrono',
          'Callbacks e promises',
          'async e await',
          'Consumindo APIs com fetch',
          'Tratamento de erros e estados de carregamento',
        ],
      },
      {
        title: 'Organização e qualidade de aplicações',
        description:
          'Organize aplicações interativas, valide os dados que chegam de fora e investigue falhas com método.',
        objectives: [
          'Usar closures para criar funções com estado',
          'Separar estado, renderização e eventos em uma aplicação',
          'Validar dados externos e depurar aplicações com o DevTools',
        ],
        lessons: [
          'Funções que guardam estado: closures na interface',
          'Organizando uma aplicação: estado, renderização e eventos',
          'Validando dados de fontes externas',
          'Depurando aplicações: rede, armazenamento e eventos',
        ],
      },
    ],
    projects: [
      {
        title: 'Catálogo interativo com filtros',
        description:
          'Um catálogo de livros com busca, filtros por gênero e lista de desejos salva no navegador, renderizado a partir de dados.',
        skills: ['Métodos de array', 'Eventos e delegação', 'localStorage'],
        moduleNumber: 3,
      },
      {
        title: 'Aplicação com consumo de API',
        description:
          'Uma página de busca de cursos que consulta uma API e exibe os resultados, com tratamento de carregamento, erros e buscas concorrentes.',
        skills: ['fetch', 'async/await', 'Tratamento de erros'],
        moduleNumber: 4,
      },
      {
        title: 'Planejador de estudos com importação e exportação',
        description:
          'Um planejador semanal organizado em camadas, com os dados salvos no navegador e planos trocados em JSON com validação.',
        skills: ['Organização da aplicação', 'Validação de dados', 'Depuração'],
        moduleNumber: 5,
      },
    ],
    keywords: ['dom', 'eventos', 'arrays', 'objetos', 'fetch', 'api', 'promises', 'async'],
  },
  {
    slug: 'javascript-avancado',
    title: 'JavaScript Avançado',
    technologyId: 'javascript',
    levelId: 'avancado',
    description:
      'Aprofunde-se no funcionamento da linguagem: closures, protótipos, módulos, padrões de projeto e testes para escrever código profissional.',
    about: [
      'Escrever código que funciona é o começo. No nível avançado, o objetivo é entender por que ele funciona, prever seu comportamento e organizá-lo para que outras pessoas possam mantê-lo.',
      'Você vai estudar os mecanismos internos da linguagem, como escopo, closures, protótipos e o event loop, e aplicar módulos, padrões de projeto e testes automatizados, práticas comuns em equipes profissionais.',
    ],
    objectives: [
      'Explicar escopo léxico, closures e as regras do this',
      'Usar protótipos e classes, incluindo herança e campos privados',
      'Descrever o event loop e a ordem de execução de tarefas assíncronas',
      'Organizar aplicações em módulos ES',
      'Aplicar padrões de projeto adequados a cada problema',
      'Escrever testes automatizados para funções e módulos',
      'Proteger aplicações contra dados não confiáveis e mover cálculos pesados para Web Workers',
    ],
    prerequisites: [
      {
        description: 'Arrays, objetos, DOM, eventos e programação assíncrona.',
        courseSlug: 'javascript-intermediario',
      },
      { description: 'Experiência criando pequenas aplicações com JavaScript.' },
    ],
    audience: [
      'Desenvolvedores que já usam JavaScript e querem dominar a linguagem',
      'Quem se prepara para entrevistas técnicas e processos seletivos',
      'Pessoas que vão trabalhar em equipes e em projetos de longo prazo',
    ],
    modules: [
      {
        title: 'Escopo, closures e this',
        description:
          'Entenda como o JavaScript resolve variáveis e o valor de this em cada contexto.',
        objectives: [
          'Prever o valor de variáveis e de this',
          'Usar closures para encapsular estado',
        ],
        lessons: [
          'Contexto de execução e hoisting',
          'Escopo léxico',
          'Closures na prática',
          'As regras do this',
          'call, apply e bind',
        ],
      },
      {
        title: 'Protótipos e classes',
        description:
          'Conheça o modelo de objetos do JavaScript e a sintaxe de classes construída sobre ele.',
        objectives: ['Explicar a cadeia de protótipos', 'Modelar entidades com classes e herança'],
        lessons: [
          'Cadeia de protótipos',
          'Classes e construtores',
          'Herança com extends e super',
          'Campos privados e membros estáticos',
          'Composição ou herança',
        ],
      },
      {
        title: 'Módulos, execução assíncrona e robustez',
        description:
          'Divida aplicações em módulos, entenda a ordem em que o código assíncrono é executado e trate falhas de forma previsível.',
        objectives: ['Organizar o código em módulos ES', 'Descrever o funcionamento do event loop'],
        lessons: [
          'Módulos ES: import e export',
          'Organização de pastas e responsabilidades',
          'Gerenciamento de pacotes com npm',
          'O event loop: pilha, tarefas e microtarefas',
          'Tratamento avançado de erros',
        ],
      },
      {
        title: 'Padrões de projeto e testes',
        description:
          'Aplique soluções consagradas e garanta a qualidade do código com testes automatizados.',
        objectives: [
          'Identificar e aplicar padrões de projeto comuns',
          'Escrever testes unitários',
        ],
        lessons: [
          'Princípios de código limpo',
          'Padrões Module, Factory e Observer',
          'Introdução a testes automatizados',
          'Testes unitários na prática',
          'Refatoração com segurança',
        ],
      },
      {
        title: 'Estruturas de dados, desempenho e segurança',
        description:
          'Escolha estruturas de dados adequadas, mova cálculos pesados para Web Workers, proteja a aplicação contra dados não confiáveis e documente contratos verificáveis.',
        objectives: [
          'Escolher estruturas de dados e estratégias de execução pelo tipo de trabalho',
          'Validar dados não confiáveis e documentar contratos de funções',
        ],
        lessons: [
          'Map, Set e o protocolo de iteração',
          'Web Workers e tarefas longas',
          'Segurança em aplicações front-end: dados não confiáveis e mensagens entre janelas',
          'Contratos de tipos com JSDoc e verificação no editor',
        ],
      },
    ],
    projects: [
      {
        title: 'Aplicação modular de controle de despesas',
        description:
          'Um gerenciador de despesas organizado em módulos, com classes para os dados e o padrão Observer para atualizar a interface.',
        skills: ['Classes', 'Módulos ES', 'Padrão Observer'],
        moduleNumber: 3,
      },
      {
        title: 'Biblioteca de utilitários testada',
        description:
          'Um módulo de funções utilitárias, como formatação e validação de dados, com testes automatizados para cada função.',
        skills: ['Closures', 'Módulos ES', 'Testes unitários'],
        moduleNumber: 4,
      },
    ],
    keywords: [
      'closures',
      'protótipos',
      'classes',
      'es modules',
      'design patterns',
      'testes',
      'event loop',
    ],
  },
];
