import { CourseAcademicRecord } from '../../models/academic.model';
import { BASIC_PROJECT_BRIEFS, NEW_BASIC_PROJECTS } from './basic-projects';
import { INTERMEDIATE_PROJECT_BRIEFS, NEW_INTERMEDIATE_PROJECTS } from './intermediate-projects';
import { CRITERIA } from './rubric-criteria';

const MDN = 'https://developer.mozilla.org/en-US/docs';
const WHATWG = 'https://html.spec.whatwg.org/multipage';

export const HTML_ACADEMIC: readonly CourseAcademicRecord[] = [
  // ===========================================================
  // HTML Básico
  // ===========================================================
  {
    slug: 'html-basico',
    area: 'Desenvolvimento web — linguagens de marcação',
    ementa:
      'Funcionamento da web: cliente, servidor, URL e o papel do navegador. Papéis de HTML, CSS e JavaScript. Ambiente de desenvolvimento. Anatomia de um elemento: tags, atributos e aninhamento. Estrutura obrigatória do documento e metadados essenciais. Validação. Hierarquia de títulos, parágrafos e ênfase. Links com caminhos absolutos e relativos. Imagens e texto alternativo. Organização de arquivos de um site. Listas ordenadas, não ordenadas, aninhadas e de definição. Tabelas de dados com cabeçalhos e legendas. Formulários: rótulos, tipos de campo, controles de seleção e validação nativa. Estrutura semântica de páginas. Acessibilidade básica.',
    justification: [
      'Todo conteúdo exibido na web parte de um documento HTML. Antes de estilizar ou programar, é preciso saber descrever a estrutura de uma informação de forma que navegadores, buscadores e tecnologias assistivas a interpretem corretamente.',
      'A disciplina forma o vocabulário técnico usado em todos os cursos seguintes (elemento, atributo, documento, caminho) e o hábito de validar o próprio código desde a primeira página.',
    ],
    generalObjective:
      'Construir documentos HTML válidos e bem estruturados, com textos, links, imagens, listas e tabelas, explicando o papel de cada elemento e como o navegador o interpreta.',
    specificObjectives: [
      {
        text: 'Descrever o caminho de uma requisição entre navegador e servidor e o papel do HTML nesse processo',
        level: 'compreender',
      },
      {
        text: 'Identificar as partes de um elemento HTML: tag de abertura, conteúdo, atributos e tag de fechamento',
        level: 'lembrar',
      },
      {
        text: 'Escrever documentos com a estrutura obrigatória e metadados essenciais, sem erros no validador',
        level: 'aplicar',
      },
      {
        text: 'Organizar textos em hierarquia de títulos coerente com o conteúdo, e não com o tamanho visual',
        level: 'aplicar',
      },
      {
        text: 'Diferenciar caminhos absolutos e relativos e o destino de cada um',
        level: 'compreender',
      },
      {
        text: 'Classificar informações como lista ou tabela de acordo com sua natureza',
        level: 'compreender',
      },
      {
        text: 'Construir um pequeno site de várias páginas com arquivos organizados em pastas',
        level: 'criar',
      },
    ],
    competencies: [
      'Estruturar informação em documentos HTML válidos',
      'Interpretar a relação entre documento, navegador e servidor',
      'Produzir conteúdo acessível desde a marcação (títulos, textos alternativos, cabeçalhos de tabela)',
      'Organizar e referenciar os arquivos de um site',
    ],
    skills: [
      'Usar um editor de código e o navegador para escrever e visualizar páginas',
      'Escrever tags, atributos e aninhamentos corretamente',
      'Configurar charset, title, viewport e idioma do documento',
      'Validar o HTML e interpretar as mensagens do validador',
      'Criar links internos, externos e para âncoras',
      'Montar listas e tabelas com cabeçalhos e legendas',
    ],
    methodology: [
      'Cada elemento é apresentado pelo problema que resolve, com o código mínimo que o demonstra e o resultado esperado no navegador.',
      'As práticas orientadas pedem pequenas modificações em um documento já funcional, para que o aluno observe a consequência de cada mudança.',
      'O validador é usado como instrumento de aprendizagem: as mensagens de erro são lidas e explicadas, não apenas corrigidas.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente verificam a estrutura do documento, a presença e os valores de atributos e a hierarquia de títulos.',
      'Questões objetivas e de verdadeiro ou falso verificam o vocabulário e a interpretação de trechos de código, com justificativa para cada alternativa.',
      'Os dois projetos são avaliados por autoavaliação com rubrica; a plataforma não atribui nota a eles.',
      'Um módulo é considerado dominado quando o aluno atende aos critérios de domínio descritos no plano do módulo.',
    ],
    bibliography: {
      basic: [
        { title: 'HTML Living Standard', source: 'WHATWG', url: `${WHATWG}/` },
        {
          title: 'HTML: HyperText Markup Language',
          source: 'MDN Web Docs',
          url: `${MDN}/Web/HTML`,
        },
        {
          title: 'Structuring content with HTML',
          source: 'MDN Web Docs — Learn web development',
          url: `${MDN}/Learn_web_development/Core/Structuring_content`,
        },
      ],
      complementary: [
        { title: 'Learn HTML', source: 'web.dev (Google)', url: 'https://web.dev/learn/html' },
        {
          title: 'Markup Validation Service',
          source: 'W3C',
          url: 'https://validator.w3.org/',
        },
      ],
    },
    modules: [
      {
        objective:
          'Explicar o que acontece entre digitar um endereço e ver uma página, e preparar o ambiente para escrever HTML.',
        justification:
          'Sem um modelo mental de cliente, servidor e documento, o aluno escreve HTML sem saber quem o lê. Este módulo dá esse modelo e o primeiro documento funcional, que será detalhado no módulo 2.',
        competencies: [
          {
            id: 'html-basico.m1.c1',
            text: 'Explicar os papéis do navegador, do servidor e das três linguagens da web',
            evidence: ['html-basico-papel-de-cada-linguagem'],
          },
          {
            id: 'html-basico.m1.c2',
            text: 'Criar um documento HTML mínimo e visualizá-lo no navegador',
            evidence: [
              'html-basico-primeiro-documento',
              'html-basico-estrutura-verdadeiro-ou-falso',
            ],
          },
        ],
        consolidation: {
          title: 'Primeiro documento comentado',
          description:
            'Criar um documento com título e dois parágrafos e escrever, em comentários HTML, o que cada parte da estrutura faz e quem a utiliza (navegador, buscador, leitor de tela).',
          formats: ['questoes-objetivas', 'implementacao', 'autoavaliacao'],
          exercises: [
            'html-basico-papel-de-cada-linguagem',
            'html-basico-primeiro-documento',
            'html-basico-estrutura-verdadeiro-ou-falso',
          ],
        },
        mastery: [
          'Descrever, sem consultar, o caminho de uma requisição HTTP até a página exibida.',
          'Dizer qual das três linguagens resolve um problema apresentado (estrutura, aparência ou comportamento).',
          'Criar, salvar e abrir no navegador um documento com a estrutura mínima.',
        ],
      },
      {
        objective:
          'Escrever documentos HTML completos e válidos, com tags, atributos e metadados corretos.',
        justification:
          'A estrutura obrigatória e as regras de aninhamento são a gramática da linguagem. Erros aqui se propagam para CSS e JavaScript, que dependem de uma árvore de elementos correta.',
        competencies: [
          {
            id: 'html-basico.m2.c1',
            text: 'Identificar e escrever corretamente elementos, atributos e aninhamentos',
            evidence: ['html-basico-completar-atributos', 'html-basico-anatomia-do-elemento'],
          },
          {
            id: 'html-basico.m2.c2',
            text: 'Validar um documento e corrigir os erros apontados pelo validador',
          },
        ],
        prerequisites: ['Criar e abrir um arquivo .html no navegador (aula 1.4).'],
        consolidation: {
          title: 'Diagnóstico de um documento com erros',
          description:
            'Receber um documento com erros de aninhamento, atributos sem aspas e metadados ausentes, validá-lo, corrigir cada erro e registrar a causa de cada um.',
          formats: ['correcao-de-codigo', 'questoes-objetivas', 'autoavaliacao'],
          exercises: ['html-basico-completar-atributos', 'html-basico-anatomia-do-elemento'],
        },
        mastery: [
          'Apontar, em um trecho de código, o nome do elemento, os atributos e seus valores.',
          'Escrever de memória a estrutura obrigatória com charset, viewport, title e lang.',
          'Obter zero erros no validador e explicar cada erro corrigido.',
        ],
      },
      {
        objective:
          'Organizar o conteúdo textual de uma página e conectá-la a outras páginas e imagens.',
        justification:
          'Títulos, links e imagens formam a maior parte do conteúdo da web. A hierarquia de títulos e o texto alternativo são também os primeiros requisitos de acessibilidade.',
        competencies: [
          {
            id: 'html-basico.m3.c1',
            text: 'Organizar textos em hierarquia de títulos coerente',
            evidence: ['html-basico-hierarquia-de-titulos'],
          },
          {
            id: 'html-basico.m3.c2',
            text: 'Criar links com caminhos corretos e imagens com texto alternativo adequado',
            evidence: ['html-basico-links-relativos-e-absolutos', 'html-basico-texto-alternativo'],
          },
        ],
        consolidation: {
          title: 'Projeto: página pessoal',
          description:
            'Desenvolver a página pessoal do projeto do curso e avaliá-la com a rubrica, conferindo a hierarquia de títulos e todos os caminhos.',
          formats: ['implementacao', 'questoes-objetivas', 'autoavaliacao'],
          exercises: [
            'html-basico-hierarquia-de-titulos',
            'html-basico-links-relativos-e-absolutos',
            'html-basico-texto-alternativo',
          ],
        },
        mastery: [
          'Produzir um esboço de títulos (h1 a h3) que resume a página sem saltos de nível.',
          'Prever o destino de um link relativo a partir da pasta em que o arquivo está.',
          'Escrever um texto alternativo que transmite a função da imagem no contexto.',
        ],
      },
      {
        objective:
          'Apresentar conjuntos de informações com listas e tabelas escolhidas pela natureza dos dados.',
        justification:
          'Listas e tabelas transmitem relações entre informações (sequência, agrupamento, cruzamento de dados). Escolher a estrutura certa é uma decisão de significado, não de aparência.',
        competencies: [
          {
            id: 'html-basico.m4.c1',
            text: 'Montar listas ordenadas, não ordenadas, aninhadas e de definição',
            evidence: ['html-basico-listas-da-receita'],
          },
          {
            id: 'html-basico.m4.c2',
            text: 'Construir tabelas de dados acessíveis e justificar quando usá-las',
          },
        ],
        consolidation: {
          title: 'Projeto: cronograma de estudos',
          description:
            'Desenvolver o cronograma do projeto do curso, justificando por escrito por que cada informação está em lista ou em tabela.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['html-basico-listas-da-receita'],
        },
        mastery: [
          'Escolher o tipo de lista adequado a um conjunto de itens e justificar.',
          'Montar uma tabela com caption, thead, tbody e th com scope.',
          'Recusar o uso de tabela para fins de layout, explicando o problema que ele causa.',
        ],
      },
      {
        objective:
          'Coletar dados com formulários rotulados, com tipos de campo adequados e validação nativa, e estruturar páginas completas com elementos semânticos e acessibilidade básica.',
        justification:
          'Sem formulários, o aluno não consegue construir páginas que recebem dados; sem estrutura semântica, as páginas não são compreendidas por leitores de tela e buscadores. O módulo apresenta o essencial de cada tema; o HTML Intermediário retoma ambos com profundidade.',
        competencies: [
          {
            id: 'html-basico.m5.c1',
            text: 'Construir formulários com rótulos, tipos de campo adequados e validação nativa',
            evidence: ['html-basico-formulario-de-inscricao', 'html-basico-corrigir-validacao'],
          },
          {
            id: 'html-basico.m5.c2',
            text: 'Estruturar uma página com elementos semânticos e verificar sua acessibilidade básica',
            evidence: [
              'html-basico-elemento-semantico',
              'html-basico-acessibilidade-verdadeiro-ou-falso',
            ],
          },
        ],
        prerequisites: ['Links, imagens, listas e tabelas (módulos 3 e 4).'],
        consolidation: {
          title: 'Projeto: página de inscrição em evento',
          description:
            'Construir, de forma independente, a página de um evento com estrutura semântica e um formulário de inscrição validado pelo navegador, conferida com a lista de checagem de acessibilidade básica.',
          formats: ['implementacao', 'correcao-de-codigo', 'desafio-pratico', 'autoavaliacao'],
          exercises: ['html-basico-formulario-de-inscricao', 'html-basico-corrigir-validacao'],
        },
        mastery: [
          'Associar cada campo a um rótulo visível e explicar por que o placeholder não substitui o rótulo.',
          'Escolher o tipo de campo e as regras de validação adequados a cada dado pedido.',
          'Estruturar uma página com header, nav, main e footer, com um único main e títulos em ordem.',
          'Conferir uma página com a lista de checagem de acessibilidade básica e corrigir o que falhar.',
        ],
      },
    ],
    projects: [
      {
        title: 'Página pessoal',
        goal: 'Aplicar a estrutura do documento, a hierarquia de títulos, links e imagens em uma página real sobre o próprio aluno.',
        requirements: [
          'Documento com estrutura completa (DOCTYPE, lang, charset, viewport, title).',
          'Hierarquia de títulos sem saltos, com um único h1.',
          'Pelo menos um link externo, um link para outra página do site e uma imagem com texto alternativo.',
          'Arquivos organizados em pastas, com caminhos relativos.',
        ],
        deliverables: [
          'Pasta do site com index.html e a pasta de imagens.',
          'Relatório do validador sem erros.',
        ],
        estimatedHours: 3,
        brief: BASIC_PROJECT_BRIEFS['pagina-pessoal'],
        rubric: [
          CRITERIA.estruturaHtml,
          {
            criterion: 'Hierarquia de títulos',
            levels: {
              'em-desenvolvimento':
                'Títulos escolhidos pelo tamanho, com saltos de nível ou mais de um h1.',
              adequado: 'Um h1 e subtítulos em ordem, de modo que o esboço resume a página.',
              avancado:
                'Esboço conferido com uma ferramenta de estrutura de títulos e justificado por escrito.',
            },
          },
          {
            criterion: 'Links e imagens',
            levels: {
              'em-desenvolvimento': 'Algum link ou imagem quebra ao abrir o site em outra pasta.',
              adequado:
                'Todos os caminhos funcionam; textos de link descrevem o destino; alt coerente com a função.',
              avancado:
                'Imagens com width e height, alt vazio para imagens decorativas e links externos identificados.',
            },
          },
          CRITERIA.organizacaoArquivos,
        ],
      },
      {
        title: 'Cronograma de estudos',
        goal: 'Decidir entre listas e tabelas conforme a natureza da informação e construir uma tabela de dados acessível.',
        requirements: [
          'Tabela com caption, thead, tbody e cabeçalhos com scope.',
          'Lista de metas com o tipo de lista adequado (ordenada se houver prioridade).',
          'Pelo menos uma célula mesclada usada com propósito.',
        ],
        deliverables: [
          'Arquivo HTML do cronograma.',
          'Parágrafo justificando as escolhas de estrutura.',
        ],
        estimatedHours: 2,
        brief: BASIC_PROJECT_BRIEFS['cronograma-de-estudos'],
        rubric: [
          CRITERIA.estruturaHtml,
          {
            criterion: 'Estrutura da tabela',
            levels: {
              'em-desenvolvimento':
                'Tabela sem cabeçalhos marcados com th ou usada para posicionar conteúdo.',
              adequado:
                'caption, thead, tbody e th com scope corretos; dados legíveis linha a linha.',
              avancado:
                'Mesclagens que preservam a leitura por leitor de tela, verificadas e explicadas.',
            },
          },
          {
            criterion: 'Escolha entre lista e tabela',
            levels: {
              'em-desenvolvimento': 'A escolha não corresponde à natureza dos dados.',
              adequado: 'Cada informação está na estrutura adequada.',
              avancado: 'A justificativa escrita compara alternativas e cita o critério usado.',
            },
          },
        ],
      },
      NEW_BASIC_PROJECTS['html-basico'],
    ],
  },

  // ===========================================================
  // HTML Intermediário
  // ===========================================================
  {
    slug: 'html-intermediario',
    area: 'Desenvolvimento web — linguagens de marcação',
    ementa:
      'Semântica e significado dos elementos. Elementos de seção e de agrupamento (header, nav, main, section, article, aside, footer). Elementos semânticos de texto. Planejamento da estrutura a partir do conteúdo. Formulários: envio, rótulos, agrupamentos, tipos de campo, botões e validação nativa. Áudio, vídeo, legendas e transcrições. Incorporação com iframe e seus riscos. Figuras. Metadados do head, título e descrição, Open Graph, ícones do site e fundamentos de SEO na estrutura do HTML.',
    justification: [
      'Saber escrever HTML válido não basta: a mesma página pode ser estruturada de forma que buscadores, leitores de tela e outros desenvolvedores entendam seu conteúdo, ou de forma que só pareça correta na tela.',
      'Formulários são o principal canal de entrada de dados na web. Construí-los com rótulos, agrupamentos e validação nativa evita erros de usuário e prepara a validação com JavaScript estudada depois.',
    ],
    generalObjective:
      'Planejar e construir páginas semânticas, formulários acessíveis com validação nativa, mídia com alternativas e metadados adequados, justificando a escolha de cada elemento.',
    specificObjectives: [
      {
        text: 'Explicar como a semântica afeta acessibilidade, buscadores e manutenção',
        level: 'compreender',
      },
      {
        text: 'Analisar uma página construída com div e propor os elementos semânticos adequados',
        level: 'analisar',
      },
      {
        text: 'Implementar formulários com rótulos associados, agrupamentos e tipos de campo adequados',
        level: 'aplicar',
      },
      {
        text: 'Aplicar validação nativa e prever quando o navegador bloqueia o envio',
        level: 'aplicar',
      },
      {
        text: 'Avaliar os riscos de incorporar conteúdo externo e restringi-lo com atributos de segurança',
        level: 'avaliar',
      },
      {
        text: 'Projetar a estrutura semântica e os metadados de um site institucional',
        level: 'criar',
      },
    ],
    competencies: [
      'Estruturar páginas com elementos que descrevem o papel do conteúdo',
      'Construir formulários acessíveis e validados pelo navegador',
      'Incorporar mídia e conteúdo externo com alternativas e segurança',
      'Configurar metadados para buscadores e compartilhamento',
    ],
    skills: [
      'Usar header, nav, main, section, article, aside e footer',
      'Associar label a cada campo e agrupar campos com fieldset e legend',
      'Escolher tipos de input e atributos de validação',
      'Inserir vídeo e áudio com controles, fontes alternativas e legendas',
      'Incorporar conteúdo com iframe usando title, loading e sandbox',
      'Escrever title, meta description e tags Open Graph',
    ],
    methodology: [
      'As aulas comparam a mesma página estruturada de forma genérica e semântica, analisando o que muda para cada leitor do documento.',
      'Formulários são construídos de forma incremental: estrutura, rótulos, tipos de campo, envio e, por fim, validação.',
      'Decisões ambíguas (section ou article, aside ou não) são discutidas com critérios, em vez de regras decoradas.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente verificam elementos semânticos, associação de rótulos e atributos de validação.',
      'O desafio de página semântica exige combinar vários elementos em uma estrutura coerente.',
      'Os projetos são avaliados por autoavaliação com rubrica, incluindo justificativa escrita das escolhas semânticas.',
    ],
    bibliography: {
      basic: [
        {
          title: 'HTML Living Standard — Sections',
          source: 'WHATWG',
          url: `${WHATWG}/sections.html`,
        },
        { title: 'HTML Living Standard — Forms', source: 'WHATWG', url: `${WHATWG}/forms.html` },
        {
          title: 'Web forms',
          source: 'MDN Web Docs — Learn web development',
          url: `${MDN}/Learn_web_development/Extensions/Forms`,
        },
      ],
      complementary: [
        { title: 'Learn Forms', source: 'web.dev (Google)', url: 'https://web.dev/learn/forms' },
        {
          title: 'SEO Starter Guide',
          source: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
        },
        { title: 'The Open Graph protocol', source: 'ogp.me', url: 'https://ogp.me/' },
      ],
    },
    modules: [
      {
        objective:
          'Estruturar páginas com elementos semânticos escolhidos a partir do papel de cada parte do conteúdo.',
        justification:
          'A semântica é a base de tudo o que vem depois no curso: formulários, mídia e metadados são inseridos em uma estrutura que precisa fazer sentido para pessoas e programas.',
        competencies: [
          {
            id: 'html-intermediario.m1.c1',
            text: 'Explicar o efeito da semântica para acessibilidade, buscadores e manutenção',
            evidence: [
              'html-intermediario-semantica-verdadeiro-ou-falso',
              'html-intermediario-article-ou-section',
            ],
          },
          {
            id: 'html-intermediario.m1.c2',
            text: 'Construir a estrutura semântica completa de uma página',
            evidence: [
              'html-intermediario-pagina-semantica',
              'html-intermediario-texto-semantico',
              'html-intermediario-planejar-estrutura',
            ],
          },
        ],
        consolidation: {
          title: 'Reestruturação semântica',
          description:
            'Reescrever uma página feita apenas com div usando elementos semânticos, registrando a justificativa de cada substituição.',
          formats: ['questoes-objetivas', 'desafio-pratico', 'autoavaliacao'],
          exercises: [
            'html-intermediario-semantica-verdadeiro-ou-falso',
            'html-intermediario-pagina-semantica',
          ],
        },
        mastery: [
          'Esboçar a estrutura semântica de uma página a partir de uma lista de conteúdos.',
          'Diferenciar section, article e aside com um critério explícito.',
          'Usar um único main e regiões nomeadas quando houver mais de um nav.',
        ],
      },
      {
        objective:
          'Construir formulários acessíveis, com campos adequados ao tipo de dado e validação nativa.',
        justification:
          'Formulários concentram a maior parte dos problemas de acessibilidade e de qualidade de dados. A ordem do módulo segue a construção real: estrutura, rótulos, campos, envio e validação.',
        competencies: [
          {
            id: 'html-intermediario.m2.c1',
            text: 'Associar rótulos e agrupar campos de forma acessível',
            evidence: [
              'html-intermediario-formulario-newsletter',
              'html-intermediario-dados-enviados',
              'html-intermediario-controles-de-selecao',
              'html-intermediario-botoes-do-formulario',
            ],
          },
          {
            id: 'html-intermediario.m2.c2',
            text: 'Aplicar validação nativa adequada a cada campo',
            evidence: ['html-intermediario-validacao-nativa', 'html-intermediario-autocomplete'],
          },
        ],
        prerequisites: ['Estrutura semântica de página (módulo 1).'],
        consolidation: {
          title: 'Projeto: formulário de cadastro',
          description:
            'Construir o formulário de cadastro do projeto, testá-lo apenas com o teclado e enviar dados inválidos para conferir cada mensagem de validação.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'html-intermediario-formulario-newsletter',
            'html-intermediario-validacao-nativa',
          ],
        },
        mastery: [
          'Todo campo tem um rótulo visível associado por for e id.',
          'Escolher o tipo de input pelo dado esperado e explicar o efeito no teclado de celulares.',
          'Prever se o navegador permite ou bloqueia o envio para um conjunto de valores.',
        ],
      },
      {
        objective:
          'Incorporar áudio, vídeo e conteúdo externo com alternativas e controle de riscos.',
        justification:
          'Mídia sem legenda exclui pessoas, e conteúdo incorporado executa código de terceiros. O módulo trata as duas questões junto com a sintaxe.',
        competencies: [
          {
            id: 'html-intermediario.m3.c1',
            text: 'Inserir áudio e vídeo com controles, fontes alternativas, legendas e transcrição',
            evidence: [
              'html-intermediario-video-acessivel',
              'html-intermediario-legendas',
              'html-intermediario-figura',
              'html-intermediario-audio-com-fontes',
            ],
          },
          {
            id: 'html-intermediario.m3.c2',
            text: 'Incorporar conteúdo externo com iframe restrito e título descritivo',
            evidence: ['html-intermediario-iframe-seguro'],
          },
        ],
        consolidation: {
          title: 'Página de mídia acessível',
          description:
            'Montar uma página com um vídeo legendado, um áudio com transcrição e um mapa incorporado, e conferir a lista de verificação de acessibilidade de mídia.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['html-intermediario-video-acessivel', 'html-intermediario-iframe-seguro'],
        },
        mastery: [
          'Oferecer legenda para vídeo e transcrição para áudio.',
          'Explicar o que o atributo sandbox restringe em um iframe.',
          'Usar figure e figcaption quando a legenda faz parte do conteúdo.',
        ],
      },
      {
        objective: 'Configurar os metadados lidos por navegadores, buscadores e redes sociais.',
        justification:
          'Os metadados determinam como a página aparece antes de ser aberta: na aba, no resultado de busca e no link compartilhado. Este módulo aprofunda o head visto em HTML Básico.',
        competencies: [
          {
            id: 'html-intermediario.m4.c1',
            text: 'Escrever título e descrição eficazes e configurar a pré-visualização de links',
            evidence: [
              'html-intermediario-ordem-do-head',
              'html-intermediario-open-graph',
              'html-intermediario-titulo-e-descricao',
              'html-intermediario-icones-do-site',
            ],
          },
          {
            id: 'html-intermediario.m4.c2',
            text: 'Relacionar a estrutura do HTML com fundamentos de SEO',
            evidence: ['html-intermediario-revisao-de-seo'],
          },
        ],
        prerequisites: ['Metadados essenciais (HTML Básico, aula 2.3).'],
        consolidation: {
          title: 'Projeto: estrutura de um site institucional',
          description:
            'Desenvolver o site institucional do projeto, com metadados por página, e avaliá-lo com a rubrica.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['html-intermediario-open-graph', 'html-intermediario-revisao-de-seo'],
        },
        mastery: [
          'Cada página tem title único e descrição que resume seu conteúdo.',
          'Configurar og:title, og:description e og:image e explicar onde aparecem.',
          'Apontar quais escolhas de estrutura ajudam buscadores a entender a página.',
        ],
      },
      {
        objective:
          'Organizar documentos extensos e preparar o HTML para receber estilos e scripts de forma estável e sustentável.',
        justification:
          'Páginas reais crescem: guias, documentações e portais precisam de navegação interna, e o HTML é a base em que CSS e JavaScript se apoiam. Ganchos frágeis e scripts carregados na ordem errada estão entre as causas mais comuns de defeitos difíceis de encontrar.',
        competencies: [
          {
            id: 'html-intermediario.m5.c1',
            text: 'Estruturar documentos extensos com sumário, âncoras e link de pular conteúdo',
            evidence: ['html-intermediario-sumario', 'html-intermediario-portal-integrador'],
          },
          {
            id: 'html-intermediario.m5.c2',
            text: 'Preparar o HTML para CSS e JavaScript com ganchos estáveis e carregamento adequado',
            evidence: ['html-intermediario-atributos-data', 'html-intermediario-defer-ou-async'],
          },
        ],
        prerequisites: [
          'Seletores de classe e id (CSS Básico, aula 2.1).',
          'Conectando JavaScript a uma página (JavaScript Básico, aula 1.3).',
        ],
        consolidation: {
          title: 'Projeto: portal informativo acessível',
          description:
            'Desenvolver o portal do projeto independente, com sumário, regiões, mídia e metadados, revisá-lo com validador e lista de checagem e justificar as decisões de estrutura.',
          formats: ['implementacao', 'correcao-de-codigo', 'autoavaliacao'],
          exercises: ['html-intermediario-portal-integrador'],
        },
        mastery: [
          'Criar um sumário cujos links levam a cada seção e um link de pular conteúdo visível ao receber foco.',
          'Usar classes para estilo e atributos data-* para comportamento, explicando a diferença.',
          'Escolher entre defer, async e type="module" prevendo quando o script é executado.',
          'Validar um documento e corrigir os erros apontados sem alterar o conteúdo.',
        ],
      },
    ],
    projects: [
      {
        title: 'Formulário de cadastro',
        goal: 'Integrar estrutura, rótulos, tipos de campo e validação nativa em um formulário completo e utilizável apenas pelo teclado.',
        requirements: [
          'Campos de texto, e-mail, telefone, data, seleção única e múltipla, com autocomplete adequado.',
          'Rótulo visível associado a cada campo; grupos com fieldset e legend.',
          'Validação nativa com required, pattern ou min/max onde fizer sentido.',
          'Botão de envio com tipo e texto corretos, sem botão de limpar.',
        ],
        deliverables: [
          'Arquivo HTML do formulário.',
          'Tabela dos dados com o tipo de campo, o autocomplete e a validação de cada um.',
          'Lista dos testes feitos com dados inválidos e o resultado de cada um.',
        ],
        estimatedHours: 3,
        rubric: [
          CRITERIA.acessibilidade,
          {
            criterion: 'Tipos de campo',
            levels: {
              'em-desenvolvimento': 'Campos de texto genéricos para dados que têm tipo próprio.',
              adequado: 'Tipo de input adequado a cada dado, com autocomplete quando aplicável.',
              avancado:
                'Escolhas justificadas considerando teclado móvel, preenchimento automático e mensagens.',
            },
          },
          {
            criterion: 'Validação nativa',
            levels: {
              'em-desenvolvimento': 'Dados obviamente inválidos podem ser enviados.',
              adequado:
                'Regras de validação coerentes com o dado e testadas com valores inválidos.',
              avancado: 'Instruções visíveis antes do erro e casos-limite testados e documentados.',
            },
          },
        ],
        brief: INTERMEDIATE_PROJECT_BRIEFS['formulario-de-cadastro'],
      },
      {
        title: 'Estrutura de um site institucional',
        goal: 'Projetar a estrutura semântica, a mídia e os metadados de um site com várias páginas.',
        requirements: [
          'Quatro páginas com estrutura semântica coerente entre si.',
          'Navegação principal marcada como nav, com indicação da página atual (aria-current).',
          'Pelo menos uma mídia incorporada com alternativa textual.',
          'title, meta description e Open Graph em cada página.',
        ],
        deliverables: [
          'Pasta do site com as quatro páginas.',
          'Esboço da estrutura de cada página com a justificativa das escolhas semânticas.',
        ],
        estimatedHours: 5,
        rubric: [
          CRITERIA.semantica,
          CRITERIA.acessibilidade,
          {
            criterion: 'Metadados',
            levels: {
              'em-desenvolvimento': 'Títulos repetidos entre páginas ou descrições ausentes.',
              adequado:
                'title e description únicos e informativos; Open Graph completo em cada página.',
              avancado:
                'Pré-visualização conferida em um validador de cartões e ajustada conforme o resultado.',
            },
          },
          CRITERIA.organizacaoArquivos,
        ],
        brief: INTERMEDIATE_PROJECT_BRIEFS['estrutura-de-um-site-institucional'],
      },
      NEW_INTERMEDIATE_PROJECTS['html-intermediario'],
    ],
  },

  // ===========================================================
  // HTML Avançado
  // ===========================================================
  {
    slug: 'html-avancado',
    area: 'Desenvolvimento web — acessibilidade, desempenho e componentes',
    ementa:
      'Princípios e critérios da WCAG. Navegação por teclado e gestão do foco. Leitores de tela e árvore de acessibilidade. Papéis, estados e propriedades ARIA e a regra de preferir a semântica nativa. Auditoria de acessibilidade. Imagens responsivas (srcset, sizes, picture) e formatos modernos. Carregamento sob demanda e prioridade de recursos. Medição de desempenho. Elementos interativos nativos (details, dialog, popover, progress, meter) e o atributo inert. Templates, Custom Elements, Shadow DOM, slots e critérios para adotar Web Components. Política de segurança de conteúdo (CSP) e integridade de recursos (SRI). Internacionalização: idioma, direção e texto bidirecional. Aprimoramento progressivo. Controles de formulário personalizados com ElementInternals.',
    justification: [
      'Em projetos profissionais, acessibilidade e desempenho são requisitos de qualidade e, em muitos contextos, obrigações legais. Eles dependem de decisões tomadas no HTML, antes de qualquer estilo ou script.',
      'A plataforma web oferece hoje elementos e APIs que substituem componentes antes feitos com bibliotecas. Avaliar quando usá-los exige entender o que cada um garante e seus limites.',
    ],
    generalObjective:
      'Avaliar e construir interfaces HTML acessíveis, eficientes e componentizadas, justificando decisões com base em especificações e medições.',
    specificObjectives: [
      {
        text: 'Avaliar uma página com os critérios da WCAG e priorizar as correções',
        level: 'avaliar',
      },
      {
        text: 'Analisar a árvore de acessibilidade para explicar o que um leitor de tela anuncia',
        level: 'analisar',
      },
      {
        text: 'Aplicar ARIA apenas quando a semântica nativa não atende, sem contradizê-la',
        level: 'aplicar',
      },
      {
        text: 'Decidir entre srcset, sizes e picture para servir a imagem adequada a cada contexto',
        level: 'avaliar',
      },
      {
        text: 'Substituir componentes improvisados por elementos interativos nativos',
        level: 'aplicar',
      },
      {
        text: 'Criar componentes reutilizáveis com Custom Elements, Shadow DOM e slots',
        level: 'criar',
      },
      {
        text: 'Avaliar a robustez de uma página quanto a segurança de recursos, idiomas e falhas de JavaScript',
        level: 'avaliar',
      },
    ],
    competencies: [
      'Auditar e corrigir a acessibilidade de interfaces',
      'Otimizar o carregamento de imagens e recursos com base em medições',
      'Usar elementos interativos nativos com gestão correta do foco',
      'Projetar componentes reutilizáveis com padrões da plataforma web',
    ],
    skills: [
      'Navegar e testar páginas apenas com teclado',
      'Inspecionar a árvore de acessibilidade no DevTools',
      'Usar roles, estados e propriedades ARIA',
      'Escrever srcset, sizes e picture',
      'Usar dialog, details, popover e inert',
      'Registrar Custom Elements com template e slots',
      'Escrever políticas CSP e atributos integrity',
      'Marcar idioma e direção com lang, dir e bdi',
    ],
    methodology: [
      'Cada recurso é estudado a partir de um problema real de uso ou de desempenho, com medição antes e depois da mudança.',
      'As aulas de acessibilidade incluem testes com teclado e com a árvore de acessibilidade, e não apenas leitura de critérios.',
      'Decisões técnicas são discutidas com seus custos: compatibilidade, complexidade e manutenção.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente verificam elementos nativos, atributos ARIA e o comportamento de foco.',
      'O projeto de auditoria exige um relatório com critérios da WCAG, evidências e correções, avaliado por rubrica.',
      'Decisões de desempenho são avaliadas com medições registradas pelo aluno, não por correção automática.',
    ],
    bibliography: {
      basic: [
        {
          title: 'Web Content Accessibility Guidelines (WCAG) 2.2',
          source: 'W3C',
          url: 'https://www.w3.org/TR/WCAG22/',
        },
        {
          title: 'Accessible Rich Internet Applications (WAI-ARIA) 1.2',
          source: 'W3C',
          url: 'https://www.w3.org/TR/wai-aria-1.2/',
        },
        {
          title: 'ARIA Authoring Practices Guide',
          source: 'W3C WAI',
          url: 'https://www.w3.org/WAI/ARIA/apg/',
        },
        { title: 'Web Components', source: 'MDN Web Docs', url: `${MDN}/Web/API/Web_components` },
      ],
      complementary: [
        {
          title: 'Learn Accessibility',
          source: 'web.dev (Google)',
          url: 'https://web.dev/learn/accessibility',
        },
        {
          title: 'Learn Images',
          source: 'web.dev (Google)',
          url: 'https://web.dev/learn/images',
        },
        {
          title: 'Inclusive Components',
          source: 'Heydon Pickering',
          url: 'https://inclusive-components.design/',
        },
      ],
    },
    modules: [
      {
        objective:
          'Avaliar e corrigir a acessibilidade de páginas com critérios da WCAG e testes práticos.',
        justification:
          'A acessibilidade orienta todas as decisões dos módulos seguintes: imagens, elementos interativos e componentes precisam funcionar para todas as pessoas.',
        competencies: [
          {
            id: 'html-avancado.m1.c1',
            text: 'Garantir operação completa por teclado com foco visível e ordem lógica',
            evidence: ['html-avancado-botao-acessivel', 'html-avancado-nome-acessivel'],
          },
          {
            id: 'html-avancado.m1.c2',
            text: 'Usar ARIA somente quando a semântica nativa não atende',
            evidence: ['html-avancado-primeira-regra-aria', 'html-avancado-nome-acessivel'],
          },
          {
            id: 'html-avancado.m1.c3',
            text: 'Conduzir uma auditoria e registrar problemas com critérios da WCAG',
            evidence: [
              'html-avancado-classificar-criterios',
              'html-avancado-relatorio-de-auditoria',
            ],
          },
        ],
        consolidation: {
          title: 'Projeto: auditoria e correção de acessibilidade',
          description:
            'Auditar a página fornecida no projeto, classificar cada problema pelo critério da WCAG e aplicar as correções.',
          formats: ['implementacao', 'questoes-objetivas', 'autoavaliacao'],
          exercises: [
            'html-avancado-botao-acessivel',
            'html-avancado-primeira-regra-aria',
            'html-avancado-relatorio-de-auditoria',
          ],
        },
        mastery: [
          'Percorrer uma página inteira só com teclado e apontar onde o foco se perde.',
          'Explicar o que um leitor de tela anuncia para um controle, usando a árvore de acessibilidade.',
          'Justificar cada atributo ARIA usado ou removido.',
        ],
      },
      {
        objective:
          'Reduzir o custo de carregamento escolhendo imagens e prioridades com base em medições.',
        justification:
          'Imagens são, em geral, os maiores recursos de uma página. Servir o arquivo adequado e priorizar o que aparece primeiro tem efeito direto na experiência e pode ser medido.',
        competencies: [
          {
            id: 'html-avancado.m2.c1',
            text: 'Servir imagens adequadas a cada tela e resolução com srcset, sizes e picture',
            evidence: ['html-avancado-escolha-do-srcset', 'html-avancado-direcao-de-arte'],
          },
          {
            id: 'html-avancado.m2.c2',
            text: 'Controlar a prioridade de carregamento e medir o resultado',
            evidence: [
              'html-avancado-lazy-sem-prejudicar-lcp',
              'html-avancado-prioridade-de-recursos',
              'html-avancado-ler-relatorio-lighthouse',
            ],
          },
        ],
        prerequisites: ['Imagens e texto alternativo (HTML Básico, aula 3.4).'],
        consolidation: {
          title: 'Relatório de otimização',
          description:
            'Medir uma página com o Lighthouse, aplicar imagens responsivas e carregamento sob demanda e comparar as medições antes e depois.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'html-avancado-direcao-de-arte',
            'html-avancado-prioridade-de-recursos',
            'html-avancado-ler-relatorio-lighthouse',
          ],
        },
        mastery: [
          'Calcular qual arquivo o navegador escolhe para uma combinação de sizes e largura de tela.',
          'Decidir quando usar loading="lazy" e quando não usar.',
          'Registrar medições comparáveis antes e depois de uma mudança.',
        ],
      },
      {
        objective:
          'Resolver interações comuns com elementos nativos, que já trazem teclado e semântica.',
        justification:
          'Modais, acordeões e menus improvisados são fonte frequente de falhas de acessibilidade. Os elementos nativos reduzem código e transferem ao navegador o comportamento correto.',
        competencies: [
          {
            id: 'html-avancado.m3.c1',
            text: 'Substituir componentes improvisados por details, dialog e popover',
            evidence: [
              'html-avancado-acordeao-nativo',
              'html-avancado-modal-acessivel',
              'html-avancado-popover-ou-dialog',
              'html-avancado-progress-ou-meter',
            ],
          },
          {
            id: 'html-avancado.m3.c2',
            text: 'Controlar o foco de partes inativas da página com inert',
            evidence: ['html-avancado-painel-inerte'],
          },
        ],
        prerequisites: [
          'Manipulação do DOM e eventos (JavaScript Intermediário, módulos 2 e 3) para abrir e fechar dialog por script.',
        ],
        consolidation: {
          title: 'Substituição de componentes',
          description:
            'Trocar um modal e um acordeão feitos com div por dialog e details, comparando o comportamento de teclado antes e depois.',
          formats: ['correcao-de-codigo', 'autoavaliacao'],
          exercises: ['html-avancado-modal-acessivel', 'html-avancado-painel-inerte'],
        },
        mastery: [
          'Explicar a diferença entre show() e showModal() para o foco e o restante da página.',
          'Escolher entre dialog e popover para uma situação dada.',
          'Diferenciar progress e meter pelo significado do valor.',
        ],
      },
      {
        objective: 'Criar componentes reutilizáveis com os padrões de Web Components.',
        justification:
          'Web Components permitem encapsular estrutura e estilo sem bibliotecas. O módulo fecha o curso discutindo também quando não usá-los.',
        competencies: [
          {
            id: 'html-avancado.m4.c1',
            text: 'Criar e registrar Custom Elements com template, Shadow DOM e slots',
            evidence: [
              'html-avancado-lista-com-template',
              'html-avancado-elemento-personalizado',
              'html-avancado-o-que-o-shadow-isola',
              'html-avancado-cartao-com-slots',
            ],
          },
          {
            id: 'html-avancado.m4.c2',
            text: 'Avaliar quando Web Components são a solução adequada',
            evidence: ['html-avancado-decidir-web-component'],
          },
        ],
        prerequisites: ['Classes em JavaScript (JavaScript Avançado, módulo 2).'],
        consolidation: {
          title: 'Projeto: biblioteca de componentes nativos',
          description:
            'Desenvolver a biblioteca de componentes do projeto e avaliá-la com a rubrica, incluindo testes de teclado.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['html-avancado-cartao-com-slots', 'html-avancado-decidir-web-component'],
        },
        mastery: [
          'Registrar um Custom Element que recebe conteúdo por slots.',
          'Explicar o que o Shadow DOM isola e o que não isola.',
          'Argumentar a favor ou contra Web Components em um cenário dado.',
        ],
      },
      {
        objective:
          'Tornar páginas e componentes robustos diante de recursos comprometidos, de vários idiomas e de falhas de JavaScript.',
        justification:
          'Uma página pronta para produção precisa limitar o que scripts podem fazer, atender a pessoas que leem em outros idiomas e direções e continuar funcionando quando o JavaScript falha. O módulo usa a política do próprio laboratório como estudo de caso e fecha os Web Components com controles associados a formulários.',
        competencies: [
          {
            id: 'html-avancado.m5.c1',
            text: 'Avaliar políticas CSP e proteger recursos externos com SRI',
            evidence: ['html-avancado-diretivas-csp'],
          },
          {
            id: 'html-avancado.m5.c2',
            text: 'Construir páginas multilíngues e componentes de formulário com aprimoramento progressivo',
            evidence: [
              'html-avancado-idioma-e-direcao',
              'html-avancado-funciona-sem-script',
              'html-avancado-campo-personalizado',
            ],
          },
        ],
        prerequisites: [
          'Web Components (módulo 4).',
          'Dados não confiáveis e postMessage (JavaScript Avançado, módulo 5, recomendado).',
        ],
        consolidation: {
          title: 'Revisão de robustez',
          description:
            'Revisar uma página de exemplo: propor a CSP e os atributos integrity, marcar idioma e direção dos trechos, garantir o funcionamento sem JavaScript e transformar um controle improvisado em controle associado ao formulário.',
          formats: ['interpretacao-de-codigo', 'implementacao', 'autoavaliacao'],
          exercises: [
            'html-avancado-diretivas-csp',
            'html-avancado-funciona-sem-script',
            'html-avancado-campo-personalizado',
          ],
        },
        mastery: [
          'Prever o que uma CSP dada bloqueia e justificar cada diretiva.',
          'Calcular e aplicar um atributo integrity com crossorigin.',
          'Isolar dados de direção desconhecida com bdi ou dir="auto".',
          'Construir um controle personalizado com valor, validação e rótulo nativos.',
        ],
      },
    ],
    projects: [
      {
        title: 'Auditoria e correção de acessibilidade',
        goal: 'Avaliar uma página com critérios da WCAG, registrar evidências e corrigir os problemas em ordem de impacto.',
        requirements: [
          'Teste completo com teclado e inspeção da árvore de acessibilidade.',
          'Cada problema registrado com o critério da WCAG, a evidência e o impacto.',
          'Correções aplicadas, preferindo semântica nativa a ARIA.',
        ],
        deliverables: ['Relatório de auditoria.', 'Página corrigida.'],
        estimatedHours: 5,
        rubric: [
          {
            criterion: 'Identificação dos problemas',
            levels: {
              'em-desenvolvimento': 'Problemas listados sem critério da WCAG ou sem evidência.',
              adequado: 'Cada problema tem critério, evidência reproduzível e impacto descrito.',
              avancado:
                'Problemas priorizados por impacto, incluindo falhas que ferramentas automáticas não detectam.',
            },
          },
          {
            criterion: 'Qualidade das correções',
            levels: {
              'em-desenvolvimento': 'Correções com ARIA redundante ou que criam novos problemas.',
              adequado:
                'Correções resolvem os problemas usando a semântica nativa quando possível.',
              avancado:
                'Cada correção é verificada novamente e o resultado registrado no relatório.',
            },
          },
          CRITERIA.acessibilidade,
        ],
      },
      {
        title: 'Biblioteca de componentes nativos',
        goal: 'Projetar componentes reutilizáveis com elementos nativos e Web Components, justificando as escolhas de arquitetura.',
        requirements: [
          'Modal com dialog, acordeão com details e cartão como Custom Element com slots.',
          'Operação completa por teclado e foco devolvido ao fechar o modal.',
          'Documentação de uso de cada componente.',
        ],
        deliverables: [
          'Arquivos dos componentes e página de demonstração.',
          'Documentação de uso.',
        ],
        estimatedHours: 8,
        rubric: [
          CRITERIA.acessibilidade,
          {
            criterion: 'Encapsulamento e reutilização',
            levels: {
              'em-desenvolvimento':
                'Componentes dependem de estilos ou estrutura externos para funcionar.',
              adequado:
                'Componentes funcionam em outra página recebendo apenas o conteúdo pelos slots.',
              avancado: 'API do componente documentada, com atributos e eventos explicados.',
            },
          },
          {
            criterion: 'Justificativa técnica',
            levels: {
              'em-desenvolvimento': 'Escolhas não explicadas.',
              adequado: 'Cada componente explica por que usa elemento nativo ou Web Component.',
              avancado: 'A justificativa compara alternativas e seus custos de manutenção.',
            },
          },
        ],
      },
    ],
  },
];
