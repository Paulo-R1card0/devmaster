import { CourseAcademicRecord } from '../../models/academic.model';
import { BASIC_PROJECT_BRIEFS, NEW_BASIC_PROJECTS } from './basic-projects';
import { INTERMEDIATE_PROJECT_BRIEFS, NEW_INTERMEDIATE_PROJECTS } from './intermediate-projects';
import { CRITERIA } from './rubric-criteria';

const MDN = 'https://developer.mozilla.org/en-US/docs';

export const CSS_ACADEMIC: readonly CourseAcademicRecord[] = [
  // ===========================================================
  // CSS Básico
  // ===========================================================
  {
    slug: 'css-basico',
    area: 'Desenvolvimento web — linguagens de estilo',
    ementa:
      'Papel do CSS e modelo de aplicação de estilos pelo navegador. Sintaxe de regras. Formas de vincular estilos. Ferramentas do desenvolvedor. Seletores de tipo, classe, id, atributo, combinadores, pseudo-classes e pseudo-elementos. Cascata, especificidade, herança e valores iniciais. Formatos de cor e unidades absolutas e relativas. Tipografia e fontes da web. Fundos. Box model, box-sizing, tipos de exibição, dimensões, overflow, colapso de margens e posicionamento. Layout com Flexbox e Grid em nível introdutório. Design responsivo: viewport, medidas fluidas, imagens flexíveis e media queries com abordagem mobile-first. Organização da folha de estilos.',
    justification: [
      'O CSS separa a apresentação da estrutura. Quem não entende como o navegador resolve conflitos entre regras recorre a tentativas, !important e seletores cada vez mais específicos, o que torna o código difícil de manter.',
      'A disciplina constrói o modelo mental necessário para os layouts do curso intermediário: como os estilos chegam a um elemento e como o tamanho de cada caixa é calculado.',
    ],
    generalObjective:
      'Estilizar documentos HTML com regras CSS previsíveis, explicando como cascata, especificidade, herança e box model determinam o resultado exibido.',
    specificObjectives: [
      {
        text: 'Explicar como o navegador combina HTML e CSS para exibir uma página',
        level: 'compreender',
      },
      {
        text: 'Identificar seletor, propriedade e valor em uma regra CSS',
        level: 'lembrar',
      },
      {
        text: 'Escrever regras com seletores de tipo, classe, id, atributo e combinadores',
        level: 'aplicar',
      },
      {
        text: 'Prever o estilo final de um elemento quando várias regras entram em conflito',
        level: 'analisar',
      },
      {
        text: 'Usar unidades e formatos de cor adequados a cada contexto',
        level: 'aplicar',
      },
      {
        text: 'Calcular as dimensões finais de um elemento a partir do box model',
        level: 'aplicar',
      },
      {
        text: 'Inspecionar os estilos aplicados a um elemento com as ferramentas do desenvolvedor',
        level: 'aplicar',
      },
      {
        text: 'Construir a identidade visual de uma página com paleta, tipografia e espaçamentos próprios',
        level: 'criar',
      },
    ],
    competencies: [
      'Escrever regras CSS legíveis e previsíveis',
      'Resolver conflitos de estilo pela cascata, e não por tentativa',
      'Controlar dimensões, espaçamentos e posição dos elementos',
      'Depurar estilos com o DevTools',
    ],
    skills: [
      'Vincular folhas de estilo externas',
      'Usar seletores simples, combinadores, pseudo-classes e pseudo-elementos',
      'Calcular especificidade',
      'Aplicar cores, unidades relativas e fontes da web',
      'Usar padding, border, margin e box-sizing',
      'Posicionar elementos com position e z-index',
    ],
    methodology: [
      'As aulas partem do resultado visual e decompõem a regra que o produz, inspecionando-a no DevTools.',
      'Conflitos de estilo são resolvidos com o algoritmo da cascata, passo a passo, antes de qualquer correção.',
      'Exercícios pedem previsões (qual cor, qual largura) antes da execução, para treinar o raciocínio e não apenas a sintaxe.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente verificam estilos calculados pelo navegador, e não o texto do código, aceitando soluções diferentes que produzem o mesmo resultado.',
      'Questões de interpretação pedem a previsão do estilo final em casos de conflito, com explicação da regra vencedora.',
      'Os projetos são avaliados por autoavaliação com rubrica.',
    ],
    bibliography: {
      basic: [
        {
          title: 'CSS Cascading and Inheritance Level 5',
          source: 'W3C',
          url: 'https://www.w3.org/TR/css-cascade-5/',
        },
        {
          title: 'CSS Box Model Module Level 3',
          source: 'W3C',
          url: 'https://www.w3.org/TR/css-box-3/',
        },
        { title: 'CSS: Cascading Style Sheets', source: 'MDN Web Docs', url: `${MDN}/Web/CSS` },
        {
          title: 'CSS styling basics',
          source: 'MDN Web Docs — Learn web development',
          url: `${MDN}/Learn_web_development/Core/Styling_basics`,
        },
      ],
      complementary: [
        { title: 'Learn CSS', source: 'web.dev (Google)', url: 'https://web.dev/learn/css' },
        {
          title: 'View and change CSS',
          source: 'Chrome for Developers',
          url: 'https://developer.chrome.com/docs/devtools/css',
        },
      ],
    },
    modules: [
      {
        objective:
          'Explicar como o CSS é aplicado a um documento e escrever as primeiras regras no local adequado.',
        justification:
          'Antes de estudar seletores e cascata, o aluno precisa de um modelo de como o navegador encontra e aplica as regras e de uma ferramenta para observar esse processo.',
        competencies: [
          {
            id: 'css-basico.m1.c1',
            text: 'Escrever regras CSS com seletor, propriedade e valor',
            evidence: ['css-basico-completar-regra'],
          },
          {
            id: 'css-basico.m1.c2',
            text: 'Escolher a forma de aplicar estilos e justificar a escolha',
            evidence: ['css-basico-onde-escrever-o-css'],
          },
          {
            id: 'css-basico.m1.c3',
            text: 'Inspecionar e alterar estilos com as ferramentas do desenvolvedor',
          },
        ],
        prerequisites: ['Estrutura de documentos HTML (HTML Básico, módulos 1 e 2).'],
        consolidation: {
          title: 'Estilização inicial inspecionada',
          description:
            'Vincular uma folha externa a uma página, escrever cinco regras e usar o DevTools para mostrar de onde vem cada estilo aplicado.',
          formats: ['questoes-objetivas', 'implementacao', 'autoavaliacao'],
          exercises: ['css-basico-completar-regra', 'css-basico-onde-escrever-o-css'],
        },
        mastery: [
          'Identificar seletor, declaração, propriedade e valor em uma regra.',
          'Explicar por que a folha externa é a forma recomendada na maioria dos projetos.',
          'Localizar no DevTools a regra que define um estilo e desativá-la temporariamente.',
        ],
      },
      {
        objective: 'Selecionar elementos com precisão e prever o resultado de regras em conflito.',
        justification:
          'A cascata é o conceito que mais distingue quem domina CSS de quem o usa por tentativa. Todo o restante do curso pressupõe saber qual regra vence e por quê.',
        competencies: [
          {
            id: 'css-basico.m2.c1',
            text: 'Combinar seletores para atingir exatamente os elementos desejados',
            evidence: ['css-basico-seletores-tipo-classe-id'],
          },
          {
            id: 'css-basico.m2.c2',
            text: 'Prever o resultado de conflitos pela cascata, especificidade e herança',
            evidence: ['css-basico-especificidade-verdadeiro-ou-falso'],
          },
        ],
        consolidation: {
          title: 'Diagnóstico de conflitos',
          description:
            'Analisar um conjunto de regras conflitantes, prever o estilo final de cada elemento, conferir no DevTools e explicar cada divergência.',
          formats: ['interpretacao-de-codigo', 'implementacao', 'autoavaliacao'],
          exercises: [
            'css-basico-seletores-tipo-classe-id',
            'css-basico-especificidade-verdadeiro-ou-falso',
          ],
        },
        mastery: [
          'Calcular a especificidade de um seletor composto.',
          'Explicar a ordem de decisão da cascata: origem e importância, especificidade, ordem.',
          'Prever quais propriedades são herdadas.',
        ],
      },
      {
        objective:
          'Definir a identidade visual de uma página com cores, unidades e tipografia consistentes.',
        justification:
          'Cores e tipografia determinam a legibilidade. As unidades relativas, introduzidas aqui, são a base da responsividade estudada no curso intermediário.',
        competencies: [
          {
            id: 'css-basico.m3.c1',
            text: 'Aplicar cores e tipografia legíveis e consistentes',
            evidence: ['css-basico-cores-e-tipografia'],
          },
          {
            id: 'css-basico.m3.c2',
            text: 'Escolher entre unidades absolutas e relativas conforme o contexto',
          },
        ],
        consolidation: {
          title: 'Projeto: cartão de perfil',
          description:
            'Desenvolver o cartão de perfil do projeto com paleta e escala tipográfica definidas e avaliá-lo com a rubrica.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['css-basico-cores-e-tipografia'],
        },
        mastery: [
          'Converter um tamanho em px para rem e explicar a vantagem para o usuário.',
          'Escolher uma combinação de cores com contraste suficiente para texto.',
          'Definir uma escala tipográfica com no máximo quatro tamanhos.',
        ],
      },
      {
        objective: 'Controlar dimensões, espaçamentos e posição dos elementos com o box model.',
        justification:
          'Todo layout é composto de caixas. Calcular o tamanho de uma caixa e posicioná-la é pré-requisito direto para Flexbox e Grid.',
        competencies: [
          {
            id: 'css-basico.m4.c1',
            text: 'Calcular o tamanho final de um elemento',
            evidence: ['css-basico-calculo-da-largura'],
          },
          {
            id: 'css-basico.m4.c2',
            text: 'Controlar espaçamentos internos e externos',
            evidence: ['css-basico-box-model-cartao'],
          },
          {
            id: 'css-basico.m4.c3',
            text: 'Posicionar elementos com position e z-index',
          },
        ],
        consolidation: {
          title: 'Projeto: página estilizada',
          description:
            'Estilizar a página do projeto aplicando box model e posicionamento, com box-sizing definido globalmente.',
          formats: ['implementacao', 'questoes-objetivas', 'autoavaliacao'],
          exercises: ['css-basico-box-model-cartao', 'css-basico-calculo-da-largura'],
        },
        mastery: [
          'Calcular a largura ocupada por um elemento nos dois valores de box-sizing.',
          'Explicar quando as margens verticais colapsam.',
          'Escolher o valor de position adequado e indicar em relação a que o elemento é posicionado.',
        ],
      },
      {
        objective:
          'Montar layouts essenciais com Flexbox e Grid, adaptá-los a diferentes telas com medidas fluidas e media queries, e organizar a folha de estilos.',
        justification:
          'Com box model e posicionamento o aluno controla elementos isolados, mas ainda não consegue organizar uma página inteira nem adaptá-la ao celular. O módulo apresenta o uso essencial de Flexbox, Grid e media queries; o CSS Intermediário aprofunda cada um.',
        competencies: [
          {
            id: 'css-basico.m5.c1',
            text: 'Organizar elementos em linhas, colunas e grades com Flexbox e Grid',
            evidence: ['css-basico-menu-com-flexbox', 'css-basico-galeria-em-grid'],
          },
          {
            id: 'css-basico.m5.c2',
            text: 'Adaptar uma página a telas pequenas e grandes com medidas fluidas e media queries',
            evidence: ['css-basico-galeria-em-grid', 'css-basico-qual-regra-vale'],
          },
          {
            id: 'css-basico.m5.c3',
            text: 'Organizar uma folha de estilos em seções, com nomes de classe consistentes',
            evidence: ['css-basico-organizar-o-alerta'],
          },
        ],
        prerequisites: ['Box model, display e posicionamento (módulo 4).'],
        consolidation: {
          title: 'Projeto: página responsiva de apresentação',
          description:
            'Construir, de forma independente, a folha de estilos de uma página de apresentação que funcione de 320 px a telas largas, com layout em Flexbox e Grid e CSS organizado.',
          formats: ['implementacao', 'correcao-de-codigo', 'desafio-pratico', 'autoavaliacao'],
          exercises: ['css-basico-menu-com-flexbox', 'css-basico-galeria-em-grid'],
        },
        mastery: [
          'Escolher entre Flexbox e Grid para um layout e justificar a escolha.',
          'Montar uma grade de cartões que muda de uma para três colunas conforme a largura.',
          'Escrever estilos mobile-first, com media queries baseadas no conteúdo.',
          'Reorganizar uma folha de estilos confusa em seções, sem alterar o resultado visual.',
        ],
      },
    ],
    projects: [
      {
        title: 'Cartão de perfil',
        goal: 'Aplicar cores, tipografia, bordas e espaçamentos em um componente pequeno e completo.',
        requirements: [
          'Folha de estilo externa e classes com nomes descritivos.',
          'Paleta com no máximo cinco cores e contraste suficiente para o texto.',
          'Tamanhos de fonte em rem.',
          'Estados de foco e hover visíveis nos botões.',
        ],
        deliverables: ['Arquivos HTML e CSS do cartão.'],
        estimatedHours: 2,
        brief: BASIC_PROJECT_BRIEFS['cartao-de-perfil'],
        rubric: [
          CRITERIA.legibilidadeCss,
          {
            criterion: 'Cores e tipografia',
            levels: {
              'em-desenvolvimento': 'Contraste insuficiente ou muitos tamanhos e cores sem padrão.',
              adequado: 'Paleta e escala tipográfica consistentes, com contraste suficiente.',
              avancado: 'Contraste medido e registrado; decisões de cor explicadas.',
            },
          },
          {
            criterion: 'Espaçamentos',
            levels: {
              'em-desenvolvimento': 'Espaçamentos irregulares ou obtidos com quebras de linha.',
              adequado: 'padding e margin aplicados de forma consistente com box-sizing definido.',
              avancado: 'Escala de espaçamentos definida e reutilizada em todo o componente.',
            },
          },
        ],
      },
      {
        title: 'Página estilizada',
        goal: 'Estilizar uma página completa resolvendo conflitos pela cascata e controlando o box model.',
        requirements: [
          'Seletores de classe como base, sem uso de !important.',
          'Paleta, tipografia e espaçamentos definidos pelo aluno.',
          'Pelo menos um elemento posicionado (por exemplo, cabeçalho fixo ou selo sobre uma imagem).',
        ],
        deliverables: [
          'Arquivos da página.',
          'Texto curto explicando um conflito de cascata resolvido.',
        ],
        estimatedHours: 4,
        brief: BASIC_PROJECT_BRIEFS['pagina-estilizada'],
        rubric: [
          CRITERIA.legibilidadeCss,
          {
            criterion: 'Domínio da cascata',
            levels: {
              'em-desenvolvimento': 'Uso de !important ou de ids para vencer conflitos.',
              adequado: 'Conflitos resolvidos por especificidade e ordem, sem !important.',
              avancado: 'Especificidade baixa e uniforme, explicada no texto entregue.',
            },
          },
          {
            criterion: 'Box model e posicionamento',
            levels: {
              'em-desenvolvimento':
                'Dimensões que estouram o contêiner ou sobreposições acidentais.',
              adequado: 'Dimensões previsíveis e posicionamento com referência correta.',
              avancado: 'Posicionamento que não quebra em telas estreitas, testado e documentado.',
            },
          },
          CRITERIA.aplicacaoConceitos,
        ],
      },
      NEW_BASIC_PROJECTS['css-basico'],
    ],
  },

  // ===========================================================
  // CSS Intermediário
  // ===========================================================
  {
    slug: 'css-intermediario',
    area: 'Desenvolvimento web — layout e design responsivo',
    ementa:
      'Flexbox: eixos, direção, quebra, ordem, alinhamento e distribuição de espaço. CSS Grid: trilhas, unidade fr, posicionamento por linhas, áreas nomeadas e grades automáticas. Critérios de escolha entre Flexbox e Grid. Design responsivo: viewport, abordagem mobile-first, media queries, medidas fluidas e mídias flexíveis. Testes em dispositivos. Transições, estados interativos, transformações 2D e movimento acessível.',
    justification: [
      'Layouts são o principal desafio prático de CSS. Flexbox e Grid substituíram técnicas improvisadas e exigem entender como o espaço disponível é distribuído entre os itens.',
      'Com a maior parte do acesso à web feita por celulares, a responsividade é requisito de qualquer interface, e não uma etapa final do projeto.',
    ],
    generalObjective:
      'Construir layouts responsivos com Flexbox e Grid, decidindo a técnica adequada a cada problema e adaptando a interface a diferentes tamanhos de tela.',
    specificObjectives: [
      {
        text: 'Explicar como o espaço livre é distribuído entre itens flexíveis',
        level: 'compreender',
      },
      {
        text: 'Aplicar Flexbox para alinhar e distribuir componentes em uma dimensão',
        level: 'aplicar',
      },
      {
        text: 'Montar layouts bidimensionais com trilhas, linhas e áreas nomeadas',
        level: 'aplicar',
      },
      {
        text: 'Avaliar se um problema de layout pede Flexbox, Grid ou a combinação dos dois',
        level: 'avaliar',
      },
      {
        text: 'Analisar um layout quebrado em telas estreitas e corrigi-lo com abordagem mobile-first',
        level: 'analisar',
      },
      {
        text: 'Projetar uma interface responsiva com transições que respeitam a preferência de movimento',
        level: 'criar',
      },
    ],
    competencies: [
      'Construir layouts unidimensionais e bidimensionais',
      'Decidir a técnica de layout com critérios explícitos',
      'Adaptar interfaces a diferentes telas',
      'Aplicar movimento que orienta sem prejudicar a acessibilidade',
    ],
    skills: [
      'Configurar contêineres e itens flex',
      'Definir grades com fr, repeat, minmax e auto-fit',
      'Usar grid-template-areas',
      'Escrever media queries mobile-first',
      'Usar clamp(), min() e max()',
      'Criar transições e transformações com prefers-reduced-motion',
    ],
    methodology: [
      'Cada propriedade é estudada com um experimento visual: o aluno altera um valor e observa a redistribuição do espaço.',
      'Os módulos de Grid e responsividade usam os mesmos componentes do módulo de Flexbox, mostrando a integração das técnicas.',
      'Testes em várias larguras de tela fazem parte de toda prática, e não apenas do módulo de responsividade.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente verificam o layout calculado pelo navegador (posição e tamanho dos elementos).',
      'O desafio do cartão de perfil exige integrar vários conceitos do módulo de Flexbox.',
      'Os projetos são avaliados por autoavaliação com rubrica, com testes em larguras de 320 px a telas largas.',
    ],
    bibliography: {
      basic: [
        {
          title: 'CSS Flexible Box Layout Module Level 1',
          source: 'W3C',
          url: 'https://www.w3.org/TR/css-flexbox-1/',
        },
        {
          title: 'CSS Grid Layout Module Level 2',
          source: 'W3C',
          url: 'https://www.w3.org/TR/css-grid-2/',
        },
        {
          title: 'Media Queries Level 4',
          source: 'W3C',
          url: 'https://www.w3.org/TR/mediaqueries-4/',
        },
        {
          title: 'CSS layout',
          source: 'MDN Web Docs — Learn web development',
          url: `${MDN}/Learn_web_development/Core/CSS_layout`,
        },
      ],
      complementary: [
        {
          title: 'Learn CSS — Layout',
          source: 'web.dev (Google)',
          url: 'https://web.dev/learn/css/layout',
        },
        {
          title: 'Every Layout',
          source: 'Heydon Pickering e Andy Bell',
          url: 'https://every-layout.dev/',
        },
      ],
    },
    modules: [
      {
        objective: 'Alinhar, distribuir e ordenar componentes em uma dimensão com Flexbox.',
        justification:
          'Flexbox resolve os problemas de alinhamento mais frequentes (barras de navegação, cartões, centralização) e introduz o conceito de distribuição de espaço livre, retomado em Grid.',
        competencies: [
          {
            id: 'css-intermediario.m1.c1',
            text: 'Configurar eixos, direção e quebra de contêineres flexíveis',
            evidence: [
              'css-intermediario-eixo-principal',
              'css-intermediario-quebra-de-linha',
              'css-intermediario-flex-basis',
            ],
          },
          {
            id: 'css-intermediario.m1.c2',
            text: 'Resolver alinhamentos e distribuições comuns em componentes',
            evidence: ['css-intermediario-cabecalho-flex', 'css-intermediario-cartao-de-perfil'],
          },
        ],
        prerequisites: ['Box model e tipos de exibição (CSS Básico, módulo 4).'],
        consolidation: {
          title: 'Componentes com Flexbox',
          description:
            'Construir um cabeçalho e um cartão com Flexbox e explicar, para cada propriedade usada, em qual eixo ela atua.',
          formats: ['questoes-objetivas', 'implementacao', 'desafio-pratico'],
          exercises: [
            'css-intermediario-eixo-principal',
            'css-intermediario-quebra-de-linha',
            'css-intermediario-cabecalho-flex',
            'css-intermediario-cartao-de-perfil',
          ],
        },
        mastery: [
          'Indicar o eixo principal e o transversal para qualquer valor de flex-direction.',
          'Prever a largura final de itens com flex-grow, flex-shrink e flex-basis.',
          'Centralizar um elemento nos dois eixos sem valores fixos.',
        ],
      },
      {
        objective:
          'Montar layouts em linhas e colunas com CSS Grid e decidir entre Grid e Flexbox.',
        justification:
          'Grid controla as duas dimensões ao mesmo tempo e simplifica a estrutura das páginas. A comparação com Flexbox fecha a base de layout do curso.',
        competencies: [
          {
            id: 'css-intermediario.m2.c1',
            text: 'Definir grades e posicionar itens por linhas e áreas',
            evidence: [
              'css-intermediario-galeria-grid',
              'css-intermediario-linhas-da-grade',
              'css-intermediario-layout-com-areas',
            ],
          },
          {
            id: 'css-intermediario.m2.c2',
            text: 'Criar grades automáticas e escolher entre Grid e Flexbox',
            evidence: [
              'css-intermediario-grid-automatico-verdadeiro-ou-falso',
              'css-intermediario-cartoes-sem-transbordar',
              'css-intermediario-grid-ou-flex',
            ],
          },
        ],
        consolidation: {
          title: 'Projeto: interface com Grid e Flexbox',
          description:
            'Desenvolver o painel do projeto combinando Grid na estrutura e Flexbox nos componentes, justificando cada escolha.',
          formats: ['implementacao', 'questoes-objetivas', 'autoavaliacao'],
          exercises: [
            'css-intermediario-galeria-grid',
            'css-intermediario-grid-automatico-verdadeiro-ou-falso',
          ],
        },
        mastery: [
          'Escrever grid-template-areas para um esboço de página.',
          'Explicar o efeito de repeat(auto-fit, minmax(200px, 1fr)).',
          'Justificar a escolha entre Grid e Flexbox para um layout dado.',
        ],
      },
      {
        objective:
          'Adaptar layouts a diferentes telas com abordagem mobile-first e medidas fluidas.',
        justification:
          'Responsividade aplica Flexbox e Grid a um requisito real: a mesma página precisa funcionar em telas de 320 px a monitores largos.',
        competencies: [
          {
            id: 'css-intermediario.m3.c1',
            text: 'Planejar layouts mobile-first com pontos de quebra definidos pelo conteúdo',
            evidence: ['css-intermediario-mobile-first', 'css-intermediario-media-features'],
          },
          {
            id: 'css-intermediario.m3.c2',
            text: 'Aplicar medidas fluidas e mídias flexíveis',
            evidence: [
              'css-intermediario-tipografia-fluida',
              'css-intermediario-midia-proporcional',
              'css-intermediario-rolagem-horizontal',
            ],
          },
        ],
        consolidation: {
          title: 'Projeto: layout responsivo',
          description:
            'Desenvolver a landing page do projeto e testá-la em 320, 768 e 1280 px, registrando os problemas encontrados e as correções.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['css-intermediario-mobile-first', 'css-intermediario-rolagem-horizontal'],
        },
        mastery: [
          'Escrever estilos base para celular e media queries de min-width.',
          'Explicar o papel da meta viewport.',
          'Criar um tamanho de fonte fluido com clamp() e justificar os limites.',
        ],
      },
      {
        objective:
          'Usar transições e transformações que orientam o usuário e respeitam suas preferências.',
        justification:
          'Movimento comunica mudanças de estado, mas pode prejudicar pessoas com sensibilidade vestibular. O módulo trata técnica e acessibilidade juntas.',
        competencies: [
          {
            id: 'css-intermediario.m4.c1',
            text: 'Animar mudanças de estado com transições e transformações',
            evidence: [
              'css-intermediario-transicao-do-botao',
              'css-intermediario-estados-do-link',
              'css-intermediario-transformacoes',
            ],
          },
          {
            id: 'css-intermediario.m4.c2',
            text: 'Respeitar a preferência de movimento reduzido',
            evidence: ['css-intermediario-movimento-reduzido'],
          },
        ],
        consolidation: {
          title: 'Estados interativos acessíveis',
          description:
            'Adicionar estados de hover, focus e active com transições a um conjunto de botões e conferir o comportamento com prefers-reduced-motion ativado.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['css-intermediario-estados-do-link', 'css-intermediario-movimento-reduzido'],
        },
        mastery: [
          'Escolher duração e função de tempo adequadas a uma interação.',
          'Explicar por que transform é preferível a alterar top e left em animações.',
          'Reduzir ou remover o movimento quando o usuário pede menos animações.',
        ],
      },
      {
        objective:
          'Construir componentes reutilizáveis com variações e estados e manter a folha de estilos fácil de evoluir.',
        justification:
          'Em projetos reais, o mesmo botão ou cartão aparece em dezenas de lugares com pequenas diferenças. Copiar regras para cada caso multiplica a manutenção e os conflitos de especificidade. O módulo ensina a separar base, variações e estados e a refatorar sem mudar o resultado.',
        competencies: [
          {
            id: 'css-intermediario.m5.c1',
            text: 'Criar variações e estados de componentes com custom properties e pseudo-classes',
            evidence: [
              'css-intermediario-variacoes-do-botao',
              'css-intermediario-estados-do-formulario',
              'css-intermediario-componente-cartao',
            ],
          },
          {
            id: 'css-intermediario.m5.c2',
            text: 'Refatorar uma folha de estilos removendo duplicação e especificidade desnecessária',
            evidence: ['css-intermediario-catalogo-integrador'],
          },
        ],
        prerequisites: ['Organização e boas práticas de CSS (CSS Básico, aula 5.5).'],
        consolidation: {
          title: 'Projeto: catálogo de produtos com componentes reutilizáveis',
          description:
            'Desenvolver o catálogo do projeto independente com componentes em base, variações e estados, refatorar a primeira versão e justificar as decisões.',
          formats: ['implementacao', 'correcao-de-codigo', 'autoavaliacao'],
          exercises: ['css-intermediario-catalogo-integrador'],
        },
        mastery: [
          'Criar uma variação de componente alterando apenas custom properties.',
          'Estilizar campos válidos, inválidos, marcados e desativados sem depender de JavaScript.',
          'Organizar um componente em base, variações e estados com nomes consistentes.',
          'Refatorar uma folha de estilos mantendo o resultado visual idêntico.',
        ],
      },
    ],
    projects: [
      {
        title: 'Interface com Grid e Flexbox',
        goal: 'Integrar Grid e Flexbox em uma interface de painel, justificando a técnica usada em cada parte.',
        requirements: [
          'Estrutura da página com Grid e áreas nomeadas.',
          'Componentes internos (menu, cartões, cabeçalho) com Flexbox.',
          'Grade de cartões automática, sem media queries para o número de colunas.',
        ],
        deliverables: [
          'Arquivos do painel.',
          'Esboço do layout com a justificativa de cada técnica.',
        ],
        estimatedHours: 4,
        rubric: [
          {
            criterion: 'Escolha da técnica de layout',
            levels: {
              'em-desenvolvimento':
                'Técnica usada contra sua natureza (por exemplo, Grid simulado com Flexbox e margens).',
              adequado:
                'Grid na estrutura bidimensional e Flexbox nos componentes unidimensionais.',
              avancado: 'Justificativa escrita compara alternativas para cada parte.',
            },
          },
          CRITERIA.legibilidadeCss,
          CRITERIA.responsividade,
        ],
        brief: INTERMEDIATE_PROJECT_BRIEFS['interface-com-grid-e-flexbox'],
      },
      {
        title: 'Layout responsivo',
        goal: 'Construir uma landing page mobile-first que funcione de 320 px a telas largas.',
        requirements: [
          'Estilos base para celular e media queries de min-width.',
          'Tipografia fluida com clamp().',
          'Imagens que não ultrapassam o contêiner.',
          'Estados de foco visíveis e transições que respeitam prefers-reduced-motion.',
        ],
        deliverables: [
          'Arquivos da página.',
          'Registro dos testes em cinco larguras, com o motivo de cada ponto de quebra.',
        ],
        estimatedHours: 5,
        rubric: [
          CRITERIA.responsividade,
          CRITERIA.acessibilidade,
          CRITERIA.legibilidadeCss,
          CRITERIA.aplicacaoConceitos,
        ],
        brief: INTERMEDIATE_PROJECT_BRIEFS['layout-responsivo'],
      },
      NEW_INTERMEDIATE_PROJECTS['css-intermediario'],
    ],
  },

  // ===========================================================
  // CSS Avançado
  // ===========================================================
  {
    slug: 'css-avancado',
    area: 'Desenvolvimento web — arquitetura de estilos',
    ementa:
      'Propriedades personalizadas, escopo e valores de reserva. Cálculos com calc(). Design tokens e temas claro e escuro. Problemas de escala em CSS. Metodologia BEM. Organização de arquivos. Camadas de cascata (@layer). Reset e normalização. Animações com @keyframes e seu controle. Pipeline de renderização: estilo, layout, pintura e composição. Propriedades seguras para animar. Animações acessíveis. Container queries e unidades de contêiner. Seletores :has(), :is() e :where(). Aninhamento nativo. Baseline e @supports na decisão de uso em produção. Cores forçadas e alto contraste. Desempenho de CSS: contain, content-visibility e CSS crítico. Estilos para impressão.',
    justification: [
      'Em projetos grandes, o principal problema do CSS não é a sintaxe, mas a manutenção: estilos que vazam, conflitos imprevisíveis e duplicação. A disciplina trata o CSS como arquitetura.',
      'Recursos recentes da linguagem (camadas, container queries, :has()) mudam decisões que antes dependiam de convenções ou de JavaScript. Avaliá-los exige conhecer também seus limites de suporte.',
    ],
    generalObjective:
      'Projetar arquiteturas de estilo escaláveis, com temas baseados em tokens, animações eficientes e componentes que se adaptam ao contêiner, justificando decisões técnicas.',
    specificObjectives: [
      {
        text: 'Explicar o escopo e a herança de propriedades personalizadas',
        level: 'compreender',
      },
      {
        text: 'Projetar temas claro e escuro a partir de design tokens',
        level: 'criar',
      },
      {
        text: 'Analisar uma folha de estilos e identificar problemas de especificidade e acoplamento',
        level: 'analisar',
      },
      {
        text: 'Avaliar quais propriedades animar com base no custo de renderização',
        level: 'avaliar',
      },
      {
        text: 'Justificar a organização da cascata com camadas e convenções de nomes',
        level: 'avaliar',
      },
      {
        text: 'Projetar uma biblioteca de componentes que se adapta ao espaço disponível',
        level: 'criar',
      },
      {
        text: 'Avaliar a compatibilidade, a robustez em cores forçadas e o custo de carregamento de uma folha de estilos antes de publicá-la',
        level: 'avaliar',
      },
    ],
    competencies: [
      'Projetar sistemas de tema com tokens e propriedades personalizadas',
      'Organizar folhas de estilo para manutenção em equipe',
      'Criar animações eficientes e acessíveis',
      'Construir componentes independentes do layout da página',
    ],
    skills: [
      'Declarar tokens e temas com propriedades personalizadas',
      'Nomear classes com BEM',
      'Ordenar estilos com @layer',
      'Criar animações com @keyframes',
      'Usar container queries e unidades de contêiner',
      'Usar :has(), :is(), :where() e aninhamento nativo',
      'Consultar o status Baseline e escrever recuos com @supports',
      'Adaptar interfaces a cores forçadas e à impressão',
      'Reduzir o custo de renderização com contain e content-visibility',
    ],
    methodology: [
      'As aulas analisam problemas de folhas de estilo reais (vazamentos, conflitos, duplicação) antes de apresentar a técnica que os resolve.',
      'Decisões de desempenho são discutidas com o modelo de renderização do navegador e verificadas no painel de desempenho do DevTools.',
      'Para recursos recentes, cada aula apresenta o suporte dos navegadores e uma estratégia de recuo.',
    ],
    assessment: [
      'Exercícios corrigidos automaticamente verificam valores calculados de propriedades personalizadas e estilos resultantes.',
      'Os projetos exigem justificativa técnica escrita e são avaliados por autoavaliação com rubrica.',
      'Análises de desempenho são avaliadas pelas medições registradas, não por correção automática.',
    ],
    bibliography: {
      basic: [
        {
          title: 'CSS Custom Properties for Cascading Variables Module Level 1',
          source: 'W3C',
          url: 'https://www.w3.org/TR/css-variables-1/',
        },
        {
          title: 'CSS Cascading and Inheritance Level 5 (@layer)',
          source: 'W3C',
          url: 'https://www.w3.org/TR/css-cascade-5/',
        },
        {
          title: 'CSS Containment Module Level 3 (container queries)',
          source: 'W3C',
          url: 'https://www.w3.org/TR/css-contain-3/',
        },
        { title: 'Selectors Level 4', source: 'W3C', url: 'https://www.w3.org/TR/selectors-4/' },
        {
          title: 'Using CSS custom properties (variables)',
          source: 'MDN Web Docs',
          url: `${MDN}/Web/CSS/Guides/Cascading_variables/Using_custom_properties`,
        },
      ],
      complementary: [
        {
          title: 'Rendering performance',
          source: 'web.dev (Google)',
          url: 'https://web.dev/articles/rendering-performance',
        },
        {
          // getbem.com deixou de ser sobre BEM (verificado em 08/12/2026); esta página da
          // MDN apresenta a metodologia BEM ao tratar da organização do CSS.
          title: 'Organizing your CSS (inclui a metodologia BEM)',
          source: 'MDN Web Docs',
          url: `${MDN}/Learn_web_development/Core/Styling_basics/Organizing`,
        },
      ],
    },
    modules: [
      {
        objective:
          'Centralizar decisões de design em propriedades personalizadas e construir temas.',
        justification:
          'Variáveis CSS são a base da arquitetura estudada no restante do curso: tokens, temas e componentes configuráveis dependem delas.',
        competencies: [
          {
            id: 'css-avancado.m1.c1',
            text: 'Declarar e reutilizar propriedades personalizadas com escopo adequado',
            evidence: ['css-avancado-variaveis-e-escopo', 'css-avancado-reserva-e-calc'],
          },
          {
            id: 'css-avancado.m1.c2',
            text: 'Implementar temas claro e escuro com design tokens',
            evidence: ['css-avancado-tokens-semanticos', 'css-avancado-tema-escuro'],
          },
        ],
        prerequisites: ['Cascata e herança (CSS Básico, módulo 2).'],
        consolidation: {
          title: 'Projeto: sistema de temas',
          description:
            'Desenvolver o sistema de temas do projeto, com tokens primitivos e semânticos, e avaliá-lo com a rubrica.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'css-avancado-variaveis-e-escopo',
            'css-avancado-tokens-semanticos',
            'css-avancado-tema-escuro',
          ],
        },
        mastery: [
          'Prever o valor de uma variável redefinida em um elemento descendente.',
          'Diferenciar tokens primitivos de tokens semânticos.',
          'Trocar o tema alterando apenas variáveis, sem duplicar regras.',
        ],
      },
      {
        objective: 'Organizar folhas de estilo previsíveis e fáceis de manter.',
        justification:
          'Com temas e tokens definidos, o próximo problema é a organização das regras. BEM e @layer atacam o mesmo problema, a especificidade, por caminhos diferentes.',
        competencies: [
          {
            id: 'css-avancado.m2.c1',
            text: 'Nomear e organizar componentes com BEM e estrutura de arquivos',
            evidence: [
              'css-avancado-diagnostico-de-folha',
              'css-avancado-nomes-bem',
              'css-avancado-ordem-dos-arquivos',
            ],
          },
          {
            id: 'css-avancado.m2.c2',
            text: 'Controlar a ordem da cascata com camadas',
            evidence: [
              'css-avancado-conflito-de-camadas',
              'css-avancado-organizar-em-camadas',
              'css-avancado-reset-em-camada',
            ],
          },
        ],
        consolidation: {
          title: 'Refatoração de folha de estilos',
          description:
            'Refatorar uma folha de estilos com conflitos usando BEM e @layer, comparando o número de seletores com id e de !important antes e depois.',
          formats: ['correcao-de-codigo', 'autoavaliacao'],
          exercises: [
            'css-avancado-nomes-bem',
            'css-avancado-organizar-em-camadas',
            'css-avancado-reset-em-camada',
          ],
        },
        mastery: [
          'Identificar bloco, elemento e modificador em um componente.',
          'Explicar por que uma regra de uma camada anterior perde mesmo com especificidade maior.',
          'Propor uma estrutura de arquivos para um projeto médio.',
        ],
      },
      {
        objective: 'Criar animações fluidas com base no funcionamento da renderização.',
        justification:
          'Animações mal escolhidas causam travamentos perceptíveis. Entender layout, pintura e composição permite decidir o que animar com segurança.',
        competencies: [
          {
            id: 'css-avancado.m3.c1',
            text: 'Criar e controlar animações com @keyframes',
            evidence: [
              'css-avancado-carregador-animado',
              'css-avancado-controle-da-animacao',
              'css-avancado-pausar-animacao',
            ],
          },
          {
            id: 'css-avancado.m3.c2',
            text: 'Avaliar o custo de renderização de uma animação',
            evidence: [
              'css-avancado-etapa-de-renderizacao',
              'css-avancado-animar-com-transform',
              'css-avancado-pausar-animacao',
            ],
          },
        ],
        prerequisites: ['Transições e transformações (CSS Intermediário, módulo 4).'],
        consolidation: {
          title: 'Análise de desempenho de animações',
          description:
            'Comparar no painel de desempenho uma animação de width e outra de transform e registrar a diferença observada.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: ['css-avancado-animar-com-transform', 'css-avancado-pausar-animacao'],
        },
        mastery: [
          'Descrever as etapas estilo, layout, pintura e composição.',
          'Classificar propriedades pelo custo de animação.',
          'Oferecer alternativa com movimento reduzido para cada animação.',
        ],
      },
      {
        objective:
          'Construir componentes que se adaptam ao contêiner com recursos modernos da linguagem.',
        justification:
          'Container queries completam a componentização: um componente passa a depender do espaço que recebe, e não da largura da tela.',
        competencies: [
          {
            id: 'css-avancado.m4.c1',
            text: 'Adaptar componentes ao contêiner com container queries',
            evidence: ['css-avancado-cartao-adaptavel', 'css-avancado-tipografia-do-conteiner'],
          },
          {
            id: 'css-avancado.m4.c2',
            text: 'Selecionar elementos com :has(), :is() e :where() e usar aninhamento nativo',
            evidence: [
              'css-avancado-formulario-com-has',
              'css-avancado-especificidade-is-where',
              'css-avancado-aninhar-sem-exagero',
            ],
          },
        ],
        consolidation: {
          title: 'Projeto: biblioteca de componentes',
          description:
            'Desenvolver a biblioteca de componentes do projeto e avaliá-la com a rubrica, testando cada componente em contêineres de larguras diferentes.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'css-avancado-cartao-adaptavel',
            'css-avancado-formulario-com-has',
            'css-avancado-aninhar-sem-exagero',
          ],
        },
        mastery: [
          'Explicar a diferença entre media query e container query para um mesmo componente.',
          'Prever a especificidade de :is() e de :where().',
          'Usar :has() para estilizar um elemento a partir de seu conteúdo.',
        ],
      },
      {
        objective:
          'Levar folhas de estilo à produção com decisões de compatibilidade, robustez e desempenho justificadas.',
        justification:
          'Os recursos modernos estudados no curso têm datas de suporte diferentes, e uma interface também é usada com cores forçadas, em papel e em aparelhos lentos. O módulo fecha o curso ensinando a decidir com dados (Baseline, medições) e a testar fora do cenário padrão.',
        competencies: [
          {
            id: 'css-avancado.m5.c1',
            text: 'Avaliar o suporte de um recurso com Baseline e escrever recuos com @supports',
            evidence: ['css-avancado-recuo-com-supports', 'css-avancado-listas-longas'],
          },
          {
            id: 'css-avancado.m5.c2',
            text: 'Adaptar interfaces a cores forçadas, impressão e carregamento eficiente',
            evidence: ['css-avancado-cores-forcadas', 'css-avancado-versao-impressa'],
          },
        ],
        prerequisites: [
          'Container queries e novos seletores (módulo 4).',
          'Pipeline de renderização (módulo 3).',
        ],
        consolidation: {
          title: 'Revisão de prontidão para produção',
          description:
            'Revisar a biblioteca de componentes do módulo 4: registrar o status Baseline de cada recurso usado, testar a página com cores forçadas emuladas no DevTools, criar uma folha de impressão e medir o efeito de content-visibility em uma lista longa.',
          formats: ['implementacao', 'autoavaliacao'],
          exercises: [
            'css-avancado-recuo-com-supports',
            'css-avancado-cores-forcadas',
            'css-avancado-listas-longas',
            'css-avancado-versao-impressa',
          ],
        },
        mastery: [
          'Classificar um recurso como Baseline amplamente disponível, recentemente disponível ou limitado e justificar seu uso.',
          'Escrever um bloco @supports com recuo que mantém o conteúdo utilizável.',
          'Prever o que muda em um componente no modo de cores forçadas.',
          'Explicar quando content-visibility: auto melhora a renderização e o que ele preserva.',
        ],
      },
    ],
    projects: [
      {
        title: 'Sistema de temas',
        goal: 'Projetar um sistema de tokens que permita alternar temas sem duplicar regras de componentes.',
        requirements: [
          'Tokens primitivos (paleta) e semânticos (fundo, texto, destaque).',
          'Tema escuro automático com prefers-color-scheme e alternância manual.',
          'Componentes que usam apenas tokens semânticos.',
          'Contraste suficiente nos dois temas.',
        ],
        deliverables: ['Arquivos do projeto.', 'Tabela dos tokens com seus valores em cada tema.'],
        estimatedHours: 5,
        rubric: [
          {
            criterion: 'Arquitetura dos tokens',
            levels: {
              'em-desenvolvimento': 'Cores escritas diretamente nos componentes.',
              adequado: 'Componentes usam somente tokens semânticos ligados à paleta.',
              avancado: 'Novo tema criado alterando apenas variáveis, com a demonstração entregue.',
            },
          },
          CRITERIA.acessibilidade,
          CRITERIA.legibilidadeCss,
        ],
      },
      {
        title: 'Biblioteca de componentes',
        goal: 'Projetar componentes com BEM, @layer e container queries que funcionem em qualquer espaço disponível.',
        requirements: [
          'Botões, cartões e formulário nomeados com BEM.',
          'Camadas declaradas explicitamente (reset, base, componentes, utilitários).',
          'Cartão que muda de layout com container query.',
          'Página de demonstração com os componentes em contêineres de larguras diferentes.',
        ],
        deliverables: ['Arquivos da biblioteca.', 'Página de demonstração.', 'Guia curto de uso.'],
        estimatedHours: 8,
        rubric: [
          {
            criterion: 'Organização da cascata',
            levels: {
              'em-desenvolvimento':
                'Conflitos resolvidos por especificidade crescente ou !important.',
              adequado: 'Camadas e nomes BEM tornam a ordem de aplicação previsível.',
              avancado:
                'Guia de uso explica as regras de organização e como estender a biblioteca.',
            },
          },
          {
            criterion: 'Independência dos componentes',
            levels: {
              'em-desenvolvimento':
                'Componentes dependem da largura da tela ou do contexto da página.',
              adequado: 'Componentes se adaptam ao contêiner e funcionam isoladamente.',
              avancado: 'Estratégia de recuo documentada para navegadores sem suporte.',
            },
          },
          CRITERIA.legibilidadeCss,
        ],
      },
    ],
  },
];
