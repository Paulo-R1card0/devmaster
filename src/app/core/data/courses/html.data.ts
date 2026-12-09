import { CourseRecord } from '../../models/course.model';

export const HTML_COURSES: readonly CourseRecord[] = [
  {
    slug: 'html-basico',
    title: 'HTML Básico',
    technologyId: 'html',
    levelId: 'basico',
    description:
      'Dê os primeiros passos na web: entenda a estrutura de um documento HTML e crie páginas com textos, links, imagens, listas, tabelas e formulários semânticos e acessíveis.',
    about: [
      'O HTML é a linguagem que dá estrutura a todas as páginas da web. Antes de estilizar ou programar, é preciso saber organizar o conteúdo de forma que navegadores, buscadores e pessoas consigam entendê-lo.',
      'Neste curso você parte do zero: entende como a web funciona, monta seus primeiros documentos e aprende a usar os elementos essenciais para textos, links, imagens, listas e tabelas. No último módulo, cria formulários com validação nativa e organiza páginas com estrutura semântica e cuidados básicos de acessibilidade. É a base para todos os demais cursos de Front-end.',
    ],
    objectives: [
      'Explicar o papel do navegador, do servidor e do HTML na exibição de uma página',
      'Criar documentos HTML válidos com a estrutura básica obrigatória',
      'Organizar textos com títulos, parágrafos e ênfases de forma hierárquica',
      'Criar links entre páginas e inserir imagens com texto alternativo',
      'Apresentar informações em listas e tabelas simples',
      'Organizar os arquivos de um pequeno site em pastas',
      'Construir formulários com rótulos, tipos de campo adequados e validação nativa',
      'Estruturar páginas com elementos semânticos e práticas básicas de acessibilidade',
    ],
    prerequisites: [
      { description: 'Saber usar o computador, um navegador e criar pastas e arquivos.' },
      { description: 'Nenhum conhecimento prévio de programação é necessário.' },
    ],
    audience: [
      'Pessoas que nunca programaram e querem entender como os sites são construídos',
      'Estudantes que desejam iniciar uma carreira em desenvolvimento web',
      'Profissionais de outras áreas que precisam editar ou publicar conteúdo na web',
    ],
    modules: [
      {
        title: 'Introdução à web e ao HTML',
        description:
          'Entenda o que acontece entre digitar um endereço e ver uma página, e prepare o ambiente para escrever HTML.',
        objectives: [
          'Descrever a relação entre navegador, servidor e documento HTML',
          'Configurar um editor de código e visualizar páginas no navegador',
        ],
        lessons: [
          'Como a web funciona: navegador, servidor e URL',
          'O papel do HTML, do CSS e do JavaScript',
          'Preparando o ambiente: editor de código e navegador',
          'Seu primeiro arquivo HTML',
        ],
      },
      {
        title: 'Estrutura de um documento',
        description:
          'Conheça a anatomia de um documento HTML e as regras de escrita de tags e atributos.',
        objectives: [
          'Escrever a estrutura mínima de um documento HTML',
          'Usar tags, atributos e aninhamento corretamente',
        ],
        lessons: [
          'Tags, elementos e atributos',
          'DOCTYPE, html, head e body',
          'Metadados essenciais: charset, title e viewport',
          'Comentários, indentação e boas práticas',
          'Validando o HTML',
        ],
      },
      {
        title: 'Textos, links e imagens',
        description: 'Use os elementos que formam a maior parte do conteúdo da web.',
        objectives: [
          'Organizar textos com hierarquia de títulos',
          'Criar links internos e externos e inserir imagens acessíveis',
        ],
        lessons: [
          'Títulos e hierarquia de conteúdo',
          'Parágrafos, quebras de linha e ênfase',
          'Links: caminhos absolutos e relativos',
          'Imagens e texto alternativo',
          'Organizando arquivos e pastas do site',
        ],
      },
      {
        title: 'Listas e tabelas',
        description: 'Apresente conjuntos de informações de forma clara e estruturada.',
        objectives: [
          'Escolher entre listas ordenadas, não ordenadas e de definição',
          'Montar tabelas com cabeçalhos e legendas',
        ],
        lessons: [
          'Listas ordenadas e não ordenadas',
          'Listas aninhadas e de definição',
          'Estrutura de tabelas',
          'Cabeçalhos, legendas e mesclagem de células',
          'Quando usar listas e quando usar tabelas',
        ],
      },
      {
        title: 'Formulários e páginas semânticas',
        description:
          'Colete dados com formulários acessíveis e validados pelo navegador, e estruture páginas completas com elementos semânticos.',
        objectives: [
          'Construir formulários com campos rotulados, tipos adequados e validação nativa',
          'Estruturar páginas com elementos semânticos e verificar a acessibilidade básica',
        ],
        lessons: [
          'Formulários: form, label, input e button',
          'Tipos de campos e controles de seleção',
          'Validação nativa de formulários',
          'Estrutura semântica de uma página',
          'Acessibilidade básica no HTML',
        ],
      },
    ],
    projects: [
      {
        title: 'Página pessoal',
        description:
          'Uma página de apresentação com biografia, foto, lista de interesses e links para suas redes e projetos.',
        skills: ['Estrutura do documento', 'Títulos e parágrafos', 'Links e imagens'],
        moduleNumber: 4,
      },
      {
        title: 'Cronograma de estudos',
        description:
          'Uma página com seu plano semanal de estudos organizado em tabela, acompanhado de uma lista de metas.',
        skills: ['Tabelas', 'Listas', 'Hierarquia de conteúdo'],
        moduleNumber: 4,
      },
      {
        title: 'Página de inscrição em evento',
        description:
          'Uma página semântica com as informações de um evento e um formulário de inscrição acessível, com validação nativa.',
        skills: ['Estrutura semântica', 'Formulários', 'Validação nativa', 'Acessibilidade básica'],
        moduleNumber: 5,
      },
    ],
    keywords: ['tags', 'elementos', 'marcação', 'página web', 'iniciante'],
  },
  {
    slug: 'html-intermediario',
    title: 'HTML Intermediário',
    technologyId: 'html',
    levelId: 'intermediario',
    description:
      'Construa páginas bem organizadas com HTML semântico, formulários completos e mídia incorporada, seguindo boas práticas do mercado.',
    about: [
      'Saber criar uma página é diferente de construir páginas bem estruturadas. No nível intermediário, o foco passa a ser o significado do conteúdo: elementos semânticos melhoram a acessibilidade, o posicionamento em buscadores e a manutenção do código.',
      'Você também aprende a coletar dados com formulários completos, incorporar mídia e configurar metadados, recursos presentes em praticamente todos os sites profissionais.',
    ],
    objectives: [
      'Estruturar páginas com header, nav, main, section, article, aside e footer',
      'Escolher o elemento semântico adequado para cada tipo de conteúdo',
      'Construir formulários com diferentes tipos de campo, rótulos e agrupamentos',
      'Aplicar a validação nativa de formulários do navegador',
      'Incorporar áudio, vídeo e conteúdo de outros sites',
      'Configurar metadados para buscadores e para o compartilhamento em redes sociais',
      'Organizar documentos extensos e prepará-los para CSS e JavaScript',
    ],
    prerequisites: [
      {
        description: 'Criar documentos HTML com textos, links, imagens, listas e tabelas.',
        courseSlug: 'html-basico',
      },
      { description: 'Organizar os arquivos de um site em pastas e usar caminhos relativos.' },
    ],
    audience: [
      'Quem concluiu o HTML Básico ou já cria páginas simples',
      'Pessoas que querem produzir páginas mais acessíveis e bem posicionadas em buscadores',
      'Futuros desenvolvedores Front-end que precisam dominar formulários',
    ],
    modules: [
      {
        title: 'HTML semântico',
        description:
          'Substitua estruturas genéricas por elementos que descrevem o papel de cada parte da página.',
        objectives: [
          'Diferenciar elementos semânticos de elementos genéricos',
          'Planejar a estrutura de uma página a partir do seu conteúdo',
        ],
        lessons: [
          'Por que a semântica importa',
          'Elementos de estrutura: header, nav, main e footer',
          'Seções de conteúdo: section, article e aside',
          'Elementos de texto semânticos: time, mark, abbr e outros',
          'Planejando a estrutura de uma página',
        ],
      },
      {
        title: 'Formulários e validação nativa',
        description:
          'Colete informações com formulários claros, acessíveis e validados pelo próprio navegador.',
        objectives: [
          'Criar formulários com rótulos associados a cada campo',
          'Validar dados com atributos nativos do HTML',
        ],
        lessons: [
          'Anatomia de um formulário: form, action e method',
          'Rótulos, fieldset e legend',
          'Campos de texto, e-mail, senha e número',
          'Campos de seleção: checkbox, radio, select e datalist',
          'Botões e envio do formulário',
          'Validação nativa: required, pattern, min e max',
        ],
      },
      {
        title: 'Áudio, vídeo e incorporações',
        description: 'Adicione mídia e conteúdo externo às páginas de forma controlada.',
        objectives: [
          'Inserir áudio e vídeo com controles e alternativas',
          'Incorporar conteúdo externo com iframe de forma segura',
        ],
        lessons: [
          'O elemento video: formatos, controles e poster',
          'O elemento audio e múltiplas fontes',
          'Legendas e transcrições com track',
          'Incorporando mapas e vídeos com iframe',
          'Figuras e legendas com figure e figcaption',
        ],
      },
      {
        title: 'Metadados e SEO básico',
        description:
          'Configure as informações que buscadores e redes sociais leem antes de exibir sua página.',
        objectives: [
          'Escrever títulos e descrições eficazes para buscadores',
          'Configurar a pré-visualização de links compartilhados',
        ],
        lessons: [
          'O head em detalhes',
          'Title e meta description',
          'Open Graph e pré-visualização em redes sociais',
          'Favicon e ícones do site',
          'Boas práticas de SEO na estrutura do HTML',
        ],
      },
      {
        title: 'Documentos extensos e integração com CSS e JavaScript',
        description:
          'Organize páginas longas e prepare o HTML para receber estilos e scripts de forma estável e fácil de manter.',
        objectives: [
          'Estruturar documentos extensos com sumário, âncoras e link de pular conteúdo',
          'Preparar o HTML para CSS e JavaScript com ganchos estáveis e carregamento adequado',
          'Revisar e manter documentos com validação e padrões consistentes',
        ],
        lessons: [
          'Documentos extensos: sumário, âncoras e links de pular',
          'Classes, ids e atributos data-*: o HTML como base para CSS e JavaScript',
          'Carregando CSS e JavaScript: link, script, defer e async',
          'Manutenção de HTML: padrões repetidos, validação e revisão',
        ],
      },
    ],
    projects: [
      {
        title: 'Formulário de cadastro',
        description:
          'Um formulário de inscrição completo, com dados pessoais, preferências e validação nativa dos campos obrigatórios.',
        skills: ['Tipos de campo', 'Rótulos e agrupamentos', 'Validação nativa'],
        moduleNumber: 2,
      },
      {
        title: 'Estrutura de um site institucional',
        description:
          'As páginas Início, Sobre, Produtos e Contato de uma cooperativa fictícia, com estrutura semântica, mídia incorporada e metadados.',
        skills: ['HTML semântico', 'Mídia incorporada', 'Metadados e SEO'],
        moduleNumber: 4,
      },
      {
        title: 'Portal informativo acessível',
        description:
          'Um portal com várias páginas para a secretaria de uma escola, com documentos extensos navegáveis, formulários e HTML preparado para CSS e JavaScript.',
        skills: ['Arquitetura de informação', 'Documentos navegáveis', 'HTML sustentável'],
        moduleNumber: 5,
      },
    ],
    keywords: ['semântica', 'formulários', 'inputs', 'validação', 'mídia', 'seo', 'metadados'],
  },
  {
    slug: 'html-avancado',
    title: 'HTML Avançado',
    technologyId: 'html',
    levelId: 'avancado',
    description:
      'Domine acessibilidade, performance e recursos modernos do HTML para criar documentos robustos, inclusivos e prontos para produção.',
    about: [
      'Documentos HTML profissionais precisam funcionar para todas as pessoas, carregar rápido e ser fáceis de manter. O nível avançado aprofunda esses três pontos, que costumam diferenciar desenvolvedores experientes.',
      'Você vai aplicar diretrizes de acessibilidade, otimizar imagens e recursos, usar elementos interativos nativos no lugar de soluções improvisadas e criar componentes reutilizáveis com templates e Web Components.',
    ],
    objectives: [
      'Aplicar as diretrizes da WCAG e usar atributos ARIA somente quando necessário',
      'Garantir a navegação completa por teclado e por leitores de tela',
      'Servir imagens responsivas com srcset, sizes e picture',
      'Priorizar e adiar o carregamento de recursos para melhorar a performance',
      'Usar dialog, details, popover e outros elementos interativos nativos',
      'Criar componentes reutilizáveis com template, slot e Custom Elements',
      'Proteger páginas com CSP e SRI e prepará-las para vários idiomas',
    ],
    prerequisites: [
      {
        description: 'Estruturar páginas com HTML semântico e construir formulários.',
        courseSlug: 'html-intermediario',
      },
      { description: 'Noções de CSS para estilizar componentes.', courseSlug: 'css-basico' },
      {
        description:
          'Manipulação do DOM e eventos com JavaScript, para os módulos de elementos interativos.',
        courseSlug: 'javascript-intermediario',
      },
      {
        description: 'Classes em JavaScript, para o módulo de Web Components.',
        courseSlug: 'javascript-avancado',
        recommended: true,
      },
    ],
    audience: [
      'Desenvolvedores que já constroem páginas e querem elevar a qualidade do código',
      'Pessoas que precisam atender requisitos de acessibilidade em seus projetos',
      'Quem deseja entender a plataforma web antes de adotar frameworks',
    ],
    modules: [
      {
        title: 'Acessibilidade e ARIA',
        description:
          'Construa páginas utilizáveis por pessoas com diferentes necessidades e tecnologias assistivas.',
        objectives: [
          'Avaliar uma página segundo critérios da WCAG',
          'Aplicar ARIA sem substituir a semântica nativa',
        ],
        lessons: [
          'Princípios da WCAG',
          'Navegação por teclado e ordem de foco',
          'Leitores de tela e a árvore de acessibilidade',
          'Roles, estados e propriedades ARIA',
          'Auditoria de acessibilidade na prática',
        ],
      },
      {
        title: 'Imagens responsivas e performance',
        description:
          'Reduza o tempo de carregamento entregando o recurso certo para cada dispositivo.',
        objectives: [
          'Servir imagens adequadas a cada tela e resolução',
          'Controlar a prioridade de carregamento dos recursos',
        ],
        lessons: [
          'srcset e sizes',
          'O elemento picture e formatos modernos de imagem',
          'Carregamento sob demanda com loading e decoding',
          'Preload, prefetch e prioridade de recursos',
          'Medindo a performance com o Lighthouse',
        ],
      },
      {
        title: 'Elementos interativos nativos',
        description:
          'Resolva interações comuns com recursos do próprio HTML, que já nascem acessíveis.',
        objectives: [
          'Substituir componentes improvisados por elementos nativos',
          'Combinar elementos nativos com pequenas doses de JavaScript',
        ],
        lessons: [
          'Conteúdo expansível com details e summary',
          'Janelas modais com dialog',
          'A API popover',
          'Indicadores com progress e meter',
          'inert e o controle do foco',
        ],
      },
      {
        title: 'Templates e Web Components',
        description: 'Crie componentes reutilizáveis usando apenas padrões da plataforma web.',
        objectives: [
          'Reaproveitar estruturas com template e slot',
          'Criar e registrar Custom Elements',
        ],
        lessons: [
          'O elemento template',
          'Custom Elements',
          'Shadow DOM e encapsulamento',
          'Composição com slots',
          'Quando usar Web Components',
        ],
      },
      {
        title: 'Robustez, segurança e internacionalização',
        description:
          'Proteja a página com CSP e SRI, atenda a vários idiomas e construa interfaces que funcionam antes do JavaScript.',
        objectives: [
          'Avaliar políticas de segurança de conteúdo e proteger recursos externos',
          'Construir páginas multilíngues e controles de formulário robustos',
        ],
        lessons: [
          'Política de segurança de conteúdo (CSP) e integridade de recursos (SRI)',
          'Internacionalização: idioma, direção e conteúdo bidirecional',
          'Aprimoramento progressivo: HTML que funciona antes do JavaScript',
          'Controles de formulário personalizados com ElementInternals',
        ],
      },
    ],
    projects: [
      {
        title: 'Auditoria e correção de acessibilidade',
        description:
          'A revisão de uma página com problemas de acessibilidade, com relatório dos problemas encontrados e as correções aplicadas.',
        skills: ['WCAG', 'Navegação por teclado', 'ARIA'],
        moduleNumber: 1,
      },
      {
        title: 'Biblioteca de componentes nativos',
        description:
          'Um conjunto de componentes reutilizáveis, como modal, acordeão e cartão, criados com elementos nativos e Web Components.',
        skills: ['dialog e details', 'Custom Elements', 'Shadow DOM'],
        moduleNumber: 4,
      },
    ],
    keywords: ['acessibilidade', 'a11y', 'aria', 'performance', 'web components', 'dialog'],
  },
];
