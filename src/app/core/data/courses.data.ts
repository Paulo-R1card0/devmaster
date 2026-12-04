import { CourseRecord } from '../models/course.model';

/**
 * Cursos cadastrados (somente Front-end nesta etapa).
 * Datas de publicação e quantidade de aulas ainda não foram definidas,
 * por isso não são informadas.
 */
export const COURSE_RECORDS: readonly CourseRecord[] = [
  // HTML
  {
    slug: 'html-basico',
    title: 'HTML Básico',
    technologyId: 'html',
    levelId: 'basico',
    description:
      'Dê os primeiros passos na web: entenda a estrutura de um documento HTML e crie páginas com textos, links, imagens e listas.',
    outcomes: [
      'Entender como o navegador interpreta uma página',
      'Criar a estrutura básica de um documento HTML',
      'Usar títulos, parágrafos, links e imagens',
      'Organizar conteúdo com listas e tabelas',
    ],
    modules: [
      { title: 'Introdução à web e ao HTML' },
      { title: 'Estrutura de um documento' },
      { title: 'Textos, links e imagens' },
      { title: 'Listas e tabelas' },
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
    outcomes: [
      'Estruturar páginas com elementos semânticos',
      'Criar formulários com validação nativa',
      'Incorporar áudio, vídeo e conteúdo externo',
      'Configurar metadados para buscadores e redes sociais',
    ],
    modules: [
      { title: 'HTML semântico' },
      { title: 'Formulários e validação nativa' },
      { title: 'Áudio, vídeo e incorporações' },
      { title: 'Metadados e SEO básico' },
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
    outcomes: [
      'Aplicar boas práticas de acessibilidade e ARIA',
      'Otimizar o carregamento de imagens e recursos',
      'Usar elementos interativos nativos, como dialog e details',
      'Criar componentes reutilizáveis com templates e Web Components',
    ],
    modules: [
      { title: 'Acessibilidade e ARIA' },
      { title: 'Imagens responsivas e performance' },
      { title: 'Elementos interativos nativos' },
      { title: 'Templates e Web Components' },
    ],
    keywords: ['acessibilidade', 'a11y', 'aria', 'performance', 'web components', 'dialog'],
  },

  // CSS
  {
    slug: 'css-basico',
    title: 'CSS Básico',
    technologyId: 'css',
    levelId: 'basico',
    description:
      'Aprenda a estilizar páginas com seletores, cores, tipografia e box model, entendendo como a cascata define a aparência dos elementos.',
    outcomes: [
      'Conectar folhas de estilo a documentos HTML',
      'Selecionar elementos e entender a cascata',
      'Trabalhar com cores, unidades e tipografia',
      'Controlar espaçamentos com o box model',
    ],
    modules: [
      { title: 'Introdução ao CSS' },
      { title: 'Seletores e cascata' },
      { title: 'Cores, unidades e tipografia' },
      { title: 'Box model' },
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
    outcomes: [
      'Alinhar e distribuir elementos com Flexbox',
      'Montar layouts bidimensionais com CSS Grid',
      'Adaptar interfaces com design responsivo',
      'Adicionar transições e transformações',
    ],
    modules: [
      { title: 'Flexbox' },
      { title: 'CSS Grid' },
      { title: 'Design responsivo e media queries' },
      { title: 'Transições e transformações' },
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
    outcomes: [
      'Criar temas com variáveis CSS',
      'Organizar estilos com metodologias como BEM',
      'Desenvolver animações com boa performance',
      'Aplicar container queries, :has() e @layer',
    ],
    modules: [
      { title: 'Variáveis CSS e temas' },
      { title: 'Arquitetura e metodologias' },
      { title: 'Animações e performance' },
      { title: 'Container queries, :has() e @layer' },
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

  // JavaScript
  {
    slug: 'javascript-basico',
    title: 'JavaScript Básico',
    technologyId: 'javascript',
    levelId: 'basico',
    description:
      'Aprenda lógica de programação com JavaScript: variáveis, tipos de dados, condicionais, laços e funções, escrevendo seus primeiros programas.',
    outcomes: [
      'Desenvolver o raciocínio lógico para resolver problemas',
      'Trabalhar com variáveis e tipos de dados',
      'Controlar o fluxo com condicionais e laços',
      'Organizar o código em funções',
    ],
    modules: [
      { title: 'Introdução à programação' },
      { title: 'Variáveis e tipos de dados' },
      { title: 'Condicionais e laços de repetição' },
      { title: 'Funções' },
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
    outcomes: [
      'Manipular arrays e objetos com métodos modernos',
      'Alterar a página dinamicamente pelo DOM',
      'Responder a ações do usuário com eventos',
      'Consumir APIs com fetch, promises e async/await',
    ],
    modules: [
      { title: 'Arrays e objetos' },
      { title: 'Manipulação do DOM' },
      { title: 'Eventos' },
      { title: 'Promises, async/await e fetch' },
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
    outcomes: [
      'Entender escopo, closures e o comportamento do this',
      'Usar protótipos e classes com segurança',
      'Organizar aplicações com módulos',
      'Aplicar padrões de projeto e escrever testes',
    ],
    modules: [
      { title: 'Escopo, closures e this' },
      { title: 'Protótipos e classes' },
      { title: 'Módulos e organização de código' },
      { title: 'Padrões de projeto e testes' },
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
