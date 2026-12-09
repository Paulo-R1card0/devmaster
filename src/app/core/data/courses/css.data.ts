import { CourseRecord } from '../../models/course.model';

export const CSS_COURSES: readonly CourseRecord[] = [
  {
    slug: 'css-basico',
    title: 'CSS Básico',
    technologyId: 'css',
    levelId: 'basico',
    description:
      'Aprenda a estilizar páginas com seletores, cores, tipografia e box model, entendendo a cascata, e construa seus primeiros layouts responsivos com Flexbox e Grid.',
    about: [
      'O CSS controla a aparência das páginas: cores, fontes, espaçamentos e organização visual. Sem ele, todo site seria apenas texto em sequência.',
      'Neste curso você aprende como o navegador decide qual estilo aplicar a cada elemento e como usar as propriedades fundamentais para transformar uma página HTML simples em uma interface organizada e agradável. No último módulo, você distribui elementos com Flexbox e Grid, adapta a página a diferentes telas com media queries e organiza o CSS para que ele continue fácil de manter.',
    ],
    objectives: [
      'Conectar folhas de estilo a documentos HTML',
      'Selecionar elementos com seletores de tipo, classe, id e combinadores',
      'Explicar como cascata, especificidade e herança definem o estilo final',
      'Aplicar cores, unidades de medida e tipografia de forma consistente',
      'Controlar tamanhos e espaçamentos com o box model',
      'Inspecionar e ajustar estilos com as ferramentas do navegador',
      'Montar layouts simples com Flexbox e Grid',
      'Adaptar páginas a diferentes telas com medidas fluidas e media queries',
    ],
    prerequisites: [
      {
        description: 'Criar páginas HTML com textos, links, imagens e listas.',
        courseSlug: 'html-basico',
        recommended: true,
      },
      { description: 'Nenhum conhecimento prévio de programação é necessário.' },
    ],
    audience: [
      'Quem já conhece o básico de HTML e quer dar aparência às páginas',
      'Iniciantes que desejam seguir a trilha de desenvolvimento Front-end',
      'Profissionais de design que querem entender como layouts são implementados',
    ],
    modules: [
      {
        title: 'Introdução ao CSS',
        description:
          'Entenda o que é o CSS, como ele se conecta ao HTML e como escrever as primeiras regras.',
        objectives: [
          'Escrever regras CSS com seletor, propriedade e valor',
          'Escolher a forma adequada de aplicar estilos a uma página',
        ],
        lessons: [
          'O que é CSS e como o navegador o aplica',
          'Sintaxe: seletores, propriedades e valores',
          'CSS inline, interno e externo',
          'Inspecionando estilos com o DevTools',
        ],
      },
      {
        title: 'Seletores e cascata',
        description:
          'Aprenda a escolher exatamente quais elementos recebem cada estilo e como os conflitos são resolvidos.',
        objectives: [
          'Combinar seletores para atingir elementos específicos',
          'Prever o resultado de regras conflitantes',
        ],
        lessons: [
          'Seletores de tipo, classe e id',
          'Combinadores e seletores de atributo',
          'Pseudo-classes e pseudo-elementos',
          'Cascata e especificidade',
          'Herança e valores iniciais',
        ],
      },
      {
        title: 'Cores, unidades e tipografia',
        description:
          'Defina a identidade visual de uma página com cores, medidas e textos legíveis.',
        objectives: [
          'Escolher unidades absolutas e relativas conforme o contexto',
          'Configurar uma tipografia legível e consistente',
        ],
        lessons: [
          'Formatos de cor: nomes, hexadecimal, rgb e hsl',
          'Unidades absolutas e relativas: px, em, rem e %',
          'Famílias de fontes e fontes da web',
          'Tamanho, peso, altura de linha e alinhamento do texto',
          'Cores e imagens de fundo',
        ],
      },
      {
        title: 'Box model e posicionamento',
        description:
          'Domine o modelo de caixas que define o tamanho e o espaçamento de todos os elementos e controle a posição deles na página.',
        objectives: [
          'Calcular o tamanho final de um elemento',
          'Controlar espaçamentos internos e externos',
          'Posicionar elementos com position e z-index',
        ],
        lessons: [
          'Conteúdo, padding, border e margin',
          'box-sizing e o cálculo de dimensões',
          'Elementos de bloco, inline e inline-block',
          'Largura, altura e overflow',
          'Colapso de margens',
          'Posicionamento: relative, absolute, fixed e sticky',
        ],
      },
      {
        title: 'Layout e responsividade essenciais',
        description:
          'Organize os elementos em linhas, colunas e grades e adapte a página a telas de diferentes tamanhos, com uma folha de estilos bem organizada.',
        objectives: [
          'Montar layouts com Flexbox e Grid em sua forma essencial',
          'Adaptar páginas a diferentes telas com medidas fluidas e media queries',
          'Organizar uma folha de estilos de forma legível e consistente',
        ],
        lessons: [
          'Introdução ao Flexbox',
          'Introdução ao CSS Grid',
          'Design responsivo: viewport, medidas fluidas e imagens flexíveis',
          'Media queries e abordagem mobile-first',
          'Organização e boas práticas de CSS',
        ],
      },
    ],
    projects: [
      {
        title: 'Cartão de perfil',
        description:
          'Um cartão de apresentação com foto, nome, descrição e botões, praticando cores, bordas e espaçamentos.',
        skills: ['Cores e fundos', 'Tipografia', 'Bordas e espaçamentos'],
        moduleNumber: 4,
      },
      {
        title: 'Página estilizada',
        description:
          'A estilização completa de uma página HTML existente, com paleta de cores, tipografia e espaçamentos definidos por você.',
        skills: ['Seletores e cascata', 'Tipografia', 'Box model'],
        moduleNumber: 4,
      },
      {
        title: 'Página responsiva de apresentação',
        description:
          'A página de um pequeno negócio, construída do celular para a tela larga com Flexbox, Grid e media queries.',
        skills: ['Flexbox', 'Grid', 'Media queries', 'Mobile-first'],
        moduleNumber: 5,
      },
    ],
    keywords: ['estilo', 'seletores', 'cores', 'fontes', 'box model', 'margin', 'padding'],
  },
  {
    slug: 'css-intermediario',
    title: 'CSS Intermediário',
    technologyId: 'css',
    levelId: 'intermediario',
    description:
      'Crie layouts modernos e responsivos com Flexbox, Grid e media queries, adaptando interfaces a qualquer tamanho de tela.',
    about: [
      'Com o CSS básico você estiliza elementos individualmente. No nível intermediário, o desafio passa a ser organizar a página inteira: posicionar áreas, alinhar componentes e garantir que tudo funcione em telas de diferentes tamanhos.',
      'Você vai dominar Flexbox e Grid, as duas ferramentas de layout do CSS moderno, e aplicar técnicas de design responsivo e de movimento usadas em interfaces profissionais.',
    ],
    objectives: [
      'Alinhar e distribuir elementos em uma dimensão com Flexbox',
      'Montar layouts bidimensionais com CSS Grid e áreas nomeadas',
      'Decidir entre Flexbox e Grid para cada situação',
      'Adaptar layouts com abordagem mobile-first e media queries',
      'Criar medidas fluidas com clamp(), min() e max()',
      'Adicionar transições e transformações que melhoram a experiência',
      'Criar componentes reutilizáveis com variações e manter a folha de estilos organizada',
    ],
    prerequisites: [
      {
        description: 'Seletores, cascata, unidades de medida e box model.',
        courseSlug: 'css-basico',
      },
      {
        description: 'Estruturar páginas com elementos semânticos.',
        courseSlug: 'html-intermediario',
        recommended: true,
      },
    ],
    audience: [
      'Quem concluiu o CSS Básico e quer construir layouts completos',
      'Desenvolvedores que ainda dependem de frameworks para criar páginas responsivas',
      'Pessoas que querem transformar protótipos de design em páginas reais',
    ],
    modules: [
      {
        title: 'Flexbox',
        description:
          'Organize elementos em linha ou coluna, controlando alinhamento, espaçamento e ordem.',
        objectives: [
          'Configurar contêineres e itens flexíveis',
          'Resolver alinhamentos comuns, como a centralização vertical',
        ],
        lessons: [
          'Eixo principal e eixo transversal',
          'Direção, quebra e ordem dos itens',
          'Alinhamento com justify-content e align-items',
          'Crescimento e encolhimento: flex-grow, flex-shrink e flex-basis',
          'Padrões de componentes com Flexbox',
        ],
      },
      {
        title: 'CSS Grid',
        description:
          'Construa layouts em linhas e colunas ao mesmo tempo, com precisão e pouco código.',
        objectives: [
          'Definir grades com colunas, linhas e espaçamentos',
          'Posicionar itens com linhas e áreas nomeadas',
        ],
        lessons: [
          'Colunas, linhas e a unidade fr',
          'Posicionando itens nas linhas da grade',
          'Áreas nomeadas com grid-template-areas',
          'Grades automáticas com repeat, auto-fit e minmax',
          'Flexbox ou Grid: como escolher',
        ],
      },
      {
        title: 'Design responsivo e media queries',
        description: 'Faça a mesma página funcionar bem do celular ao monitor grande.',
        objectives: [
          'Planejar layouts com abordagem mobile-first',
          'Aplicar media queries e medidas fluidas',
        ],
        lessons: [
          'Viewport e abordagem mobile-first',
          'Media queries e pontos de quebra',
          'Medidas fluidas com clamp(), min() e max()',
          'Imagens e mídias flexíveis',
          'Testando em diferentes dispositivos',
        ],
      },
      {
        title: 'Transições e transformações',
        description: 'Dê vida às interfaces com movimentos sutis que orientam o usuário.',
        objectives: [
          'Animar mudanças de estado com transições',
          'Mover, girar e escalar elementos com transformações',
        ],
        lessons: [
          'Propriedades de transição e funções de tempo',
          'Estados interativos: hover, focus e active',
          'Transformações 2D: translate, rotate e scale',
          'Movimento e acessibilidade com prefers-reduced-motion',
        ],
      },
      {
        title: 'Estilos reutilizáveis e manutenção',
        description:
          'Transforme estilos isolados em componentes com variações e estados, e mantenha a folha de estilos fácil de evoluir.',
        objectives: [
          'Criar variações de componentes com custom properties',
          'Estilizar estados de formulário e conteúdo decorativo com pseudo-classes e pseudo-elementos',
          'Refatorar CSS removendo duplicação e especificidade desnecessária',
        ],
        lessons: [
          'Custom properties em componentes: variações e estados',
          'Pseudo-classes de formulário e pseudo-elementos na prática',
          'Componentes reutilizáveis: base, variações e composição',
          'Refatorando uma folha de estilos',
        ],
      },
    ],
    projects: [
      {
        title: 'Interface com Grid e Flexbox',
        description:
          'Um painel com menu lateral, cabeçalho e cartões de informação, combinando Grid para a estrutura e Flexbox para os componentes.',
        skills: ['CSS Grid', 'Flexbox', 'Áreas nomeadas'],
        moduleNumber: 2,
      },
      {
        title: 'Layout responsivo',
        description:
          'Uma landing page que se adapta a celulares, tablets e desktops, construída com abordagem mobile-first.',
        skills: ['Mobile-first', 'Medidas fluidas', 'Transições acessíveis'],
        moduleNumber: 4,
      },
      {
        title: 'Catálogo de produtos com componentes reutilizáveis',
        description:
          'Um catálogo responsivo com cartões, botões, etiquetas e filtros reutilizáveis, variações por custom properties e um CSS fácil de manter.',
        skills: ['Componentes', 'Custom properties', 'Refatoração de CSS'],
        moduleNumber: 5,
      },
    ],
    keywords: ['layout', 'flexbox', 'grid', 'responsivo', 'media queries', 'mobile'],
  },
  {
    slug: 'css-avancado',
    title: 'CSS Avançado',
    technologyId: 'css',
    levelId: 'avancado',
    description:
      'Escale seus estilos com variáveis, arquitetura de CSS, animações e recursos modernos como container queries e camadas de cascata.',
    about: [
      'Em projetos grandes, o maior desafio do CSS deixa de ser fazer funcionar e passa a ser manter: evitar conflitos, reaproveitar estilos e permitir mudanças de tema sem reescrever tudo.',
      'O nível avançado apresenta variáveis, metodologias de arquitetura, animações com boa performance e os recursos mais recentes da linguagem, que permitem criar componentes realmente independentes.',
    ],
    objectives: [
      'Criar sistemas de tema com propriedades personalizadas (variáveis CSS)',
      'Organizar folhas de estilo com metodologias como BEM',
      'Controlar a ordem da cascata com camadas (@layer)',
      'Desenvolver animações com keyframes sem prejudicar a performance',
      'Criar componentes que se adaptam ao contêiner com container queries',
      'Usar seletores modernos como :has(), :is() e :where()',
      'Avaliar a compatibilidade, a robustez e o desempenho do CSS antes de levá-lo à produção',
    ],
    prerequisites: [
      {
        description: 'Layouts com Flexbox, Grid e media queries.',
        courseSlug: 'css-intermediario',
      },
      { description: 'Organizar projetos com vários arquivos HTML e CSS.' },
    ],
    audience: [
      'Desenvolvedores que mantêm sites ou sistemas com muitas páginas',
      'Quem quer criar design systems e bibliotecas de componentes',
      'Profissionais que desejam se atualizar com os recursos modernos do CSS',
    ],
    modules: [
      {
        title: 'Variáveis CSS e temas',
        description:
          'Centralize decisões de design em variáveis e troque temas sem duplicar código.',
        objectives: [
          'Declarar e reutilizar propriedades personalizadas',
          'Implementar temas claro e escuro',
        ],
        lessons: [
          'Propriedades personalizadas e escopo',
          'Valores de reserva e cálculos com calc()',
          'Design tokens',
          'Tema claro e escuro com prefers-color-scheme',
        ],
      },
      {
        title: 'Arquitetura e metodologias',
        description: 'Escreva CSS previsível e fácil de manter em projetos de qualquer tamanho.',
        objectives: ['Nomear classes com a metodologia BEM', 'Organizar a cascata com camadas'],
        lessons: [
          'Problemas comuns de CSS em projetos grandes',
          'Metodologia BEM',
          'Organização de arquivos de estilo',
          'Camadas de cascata com @layer',
          'Reset e normalização de estilos',
        ],
      },
      {
        title: 'Animações e performance',
        description: 'Crie animações fluidas entendendo como o navegador desenha a página.',
        objectives: [
          'Criar animações com keyframes',
          'Escolher propriedades que não prejudicam a renderização',
        ],
        lessons: [
          'Animações com @keyframes',
          'Controle de animações: duração, atraso e repetição',
          'Como o navegador renderiza: layout, pintura e composição',
          'Propriedades seguras para animar e will-change',
          'Animações acessíveis',
        ],
      },
      {
        title: 'CSS moderno: container queries e novos seletores',
        description:
          'Use os recursos mais recentes da linguagem para criar componentes independentes do layout.',
        objectives: [
          'Adaptar componentes ao tamanho do contêiner',
          'Selecionar elementos com base em seu conteúdo',
        ],
        lessons: [
          'Container queries',
          'Unidades de contêiner',
          'O seletor :has()',
          'Seletores :is() e :where()',
          'Aninhamento nativo de CSS',
        ],
      },
      {
        title: 'Compatibilidade, robustez e desempenho',
        description:
          'Decida quais recursos usar em produção, respeite as preferências de contraste do sistema e entregue CSS rápido na tela e no papel.',
        objectives: [
          'Avaliar o suporte de recursos com Baseline e @supports',
          'Adaptar interfaces a cores forçadas, impressão e carregamento eficiente',
        ],
        lessons: [
          '@supports e Baseline: decidindo o que usar em produção',
          'Cores forçadas e alto contraste',
          'Desempenho de CSS: contain, content-visibility e CSS crítico',
          'Estilos para impressão',
        ],
      },
    ],
    projects: [
      {
        title: 'Sistema de temas',
        description:
          'Uma página com alternância entre tema claro e escuro, totalmente baseada em design tokens e variáveis CSS.',
        skills: ['Variáveis CSS', 'Design tokens', 'prefers-color-scheme'],
        moduleNumber: 1,
      },
      {
        title: 'Biblioteca de componentes',
        description:
          'Botões, cartões e formulários organizados com BEM e @layer, que se adaptam ao espaço disponível com container queries.',
        skills: ['BEM', '@layer', 'Container queries'],
        moduleNumber: 4,
      },
    ],
    keywords: [
      'custom properties',
      'variáveis',
      'bem',
      'animações',
      'container queries',
      'layer',
      'arquitetura',
    ],
  },
];
