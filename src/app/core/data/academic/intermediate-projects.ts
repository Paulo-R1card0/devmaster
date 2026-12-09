import { ProjectAcademicRecord, ProjectBrief } from '../../models/academic.model';
import { CRITERIA } from './rubric-criteria';

// =============================================================
// Enunciados completos dos projetos dos cursos intermediários (Etapa 10).
//
// Como nos cursos básicos, cada curso tem três projetos em progressão de
// autonomia: guiado -> parcialmente guiado -> independente (módulo 5).
// Os projetos exigem apenas aulas já estudadas (`prerequisiteLessons`),
// e os critérios são conferidos pelo próprio aluno, sem nota automática.
// =============================================================

export const INTERMEDIATE_PROJECT_BRIEFS: Readonly<Record<string, ProjectBrief>> = {
  // -----------------------------------------------------------
  // HTML Intermediário
  // -----------------------------------------------------------
  'formulario-de-cadastro': {
    slug: 'formulario-de-cadastro',
    level: 'guiado',
    context: [
      'Uma biblioteca comunitária vai abrir o cadastro de leitores pela internet. Hoje o cadastro é feito em papel, e muitos dados chegam incompletos ou ilegíveis.',
      'O formulário será usado por pessoas de todas as idades, em celulares e computadores, e algumas delas navegam apenas pelo teclado ou com leitor de tela.',
    ],
    problem:
      'Construir um formulário de cadastro que colete dados corretos e completos, que possa ser preenchido rapidamente no celular e usado por qualquer pessoa, apenas com HTML.',
    competencies: [
      'Associar rótulos a todos os campos e agrupar opções com fieldset e legend.',
      'Escolher o tipo de campo e o autocomplete adequados a cada dado.',
      'Aplicar validação nativa coerente com cada dado e testá-la.',
      'Configurar o envio do formulário (action, method, name e botões).',
    ],
    prerequisiteLessons: ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6'],
    functionalRequirements: [
      'O formulário pede nome completo, e-mail, telefone, data de nascimento e CEP, com os tipos e o autocomplete adequados.',
      'O leitor escolhe uma forma de contato preferida (e-mail, telefone ou WhatsApp) e marca os gêneros literários de interesse (vários).',
      'Há um campo de bairro com sugestões (datalist) que aceita qualquer texto.',
      'Campos obrigatórios são indicados no rótulo e validados pelo navegador; os opcionais aparecem como opcionais.',
      'Os dados são enviados com method="post" para um endereço fictício (por exemplo, "/cadastro").',
    ],
    steps: [
      {
        title: 'Liste os dados antes de escrever o HTML',
        instructions: [
          'Faça uma tabela com cada dado, o tipo de campo, o valor de autocomplete e se é obrigatório.',
          'Para cada dado, pergunte: é texto livre, um número de verdade (quantidade) ou um código (CEP, telefone)?',
          'Confira a escolha com a aula 2.3: CEP e telefone não usam type="number".',
        ],
      },
      {
        title: 'Monte a estrutura do formulário',
        instructions: [
          'Escreva o form com action="/cadastro" e method="post".',
          'Para cada campo, escreva primeiro o label com for, depois o input com o mesmo id e um name.',
          'Agrupe os dados pessoais e os dados de contato em dois fieldset, cada um com legend.',
        ],
      },
      {
        title: 'Acrescente as escolhas',
        instructions: [
          'Forma de contato: botões de opção com o mesmo name, dentro de um fieldset com legend.',
          'Gêneros literários: caixas de seleção com o mesmo name e value diferentes.',
          'Bairro: input com list ligado a um datalist com algumas opções.',
        ],
      },
      {
        title: 'Configure a validação',
        instructions: [
          'Use required nos obrigatórios e escreva "(obrigatório)" ou um asterisco explicado no rótulo.',
          'Use pattern no CEP (por exemplo, oito dígitos com hífen opcional) e min/max na data de nascimento.',
          'Escreva uma instrução visível perto dos campos com formato específico, ligada com aria-describedby.',
        ],
      },
      {
        title: 'Configure os botões',
        instructions: [
          'Use um button type="submit" com um texto que diga a ação ("Criar cadastro").',
          'Não inclua botão de limpar: ele pode apagar o trabalho com um clique acidental.',
        ],
      },
      {
        title: 'Teste e registre',
        instructions: [
          'Tente enviar com o formulário vazio, com um e-mail sem @ e com um CEP de 5 dígitos; anote a mensagem de cada caso.',
          'Preencha o formulário inteiro só com o teclado (Tab, setas, Espaço).',
          'Abra a aba Rede do DevTools e confira os nomes e valores enviados.',
        ],
      },
    ],
    criteria: [
      { aspect: 'correcao', description: 'O documento passa no validador do W3C sem erros.' },
      {
        aspect: 'acessibilidade',
        description:
          'Todo campo tem um label associado, e os grupos de opções estão em fieldset com legend.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Cada dado usa o tipo de campo e o autocomplete adequados; CEP e telefone não usam type="number".',
      },
      {
        aspect: 'correcao',
        description:
          'Enviar com dados vazios ou inválidos é bloqueado pelo navegador, e os testes estão registrados.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'O formulário inteiro pode ser preenchido e enviado só com o teclado, e as instruções de formato estão ligadas aos campos.',
      },
      {
        aspect: 'legibilidade',
        description:
          'Código indentado, com cada label junto do seu campo e os grupos fáceis de localizar.',
      },
      {
        aspect: 'justificativa',
        description:
          'A tabela de dados explica a escolha de tipo, autocomplete e validação de cada campo.',
      },
    ],
    extraChallenges: [
      'Acrescente um campo de senha com minlength e autocomplete="new-password", e uma instrução sobre o tamanho mínimo.',
      'Use optgroup em um select de "Como conheceu a biblioteca", agrupando as opções por tipo.',
      'Peça a outra pessoa para preencher o formulário no celular e registre o que poderia ser mais fácil.',
    ],
  },

  'estrutura-de-um-site-institucional': {
    slug: 'estrutura-de-um-site-institucional',
    level: 'parcialmente-guiado',
    context: [
      'Uma cooperativa de agricultura familiar quer um site simples com as páginas Início, Sobre, Produtos e Contato. A equipe que fará o visual ainda não foi contratada.',
      'Seu trabalho é entregar o HTML pronto para receber CSS: semântico, com mídia acessível e com os metadados para buscadores e redes sociais.',
    ],
    problem:
      'Estruturar um site de quatro páginas com HTML semântico, mídia acessível e metadados completos, de forma consistente entre as páginas.',
    competencies: [
      'Planejar a estrutura semântica de várias páginas com regiões consistentes.',
      'Inserir vídeo, imagens com legenda e um mapa incorporado de forma acessível e segura.',
      'Escrever title, meta description e metatags Open Graph únicas para cada página.',
      'Indicar a página atual na navegação.',
    ],
    prerequisiteLessons: [
      '1.2',
      '1.3',
      '1.5',
      '2.2',
      '3.1',
      '3.3',
      '3.4',
      '3.5',
      '4.1',
      '4.2',
      '4.3',
      '4.4',
      '4.5',
    ],
    functionalRequirements: [
      'As quatro páginas compartilham o mesmo cabeçalho, navegação principal e rodapé.',
      'A navegação indica a página atual com aria-current="page".',
      'A página Sobre tem um vídeo com controles e legendas; a página Produtos tem imagens em figure com figcaption.',
      'A página Contato tem um mapa incorporado em iframe com title e permissões restritas, e um formulário simples de mensagem.',
      'Cada página tem title, meta description e Open Graph (título, descrição e imagem) próprios, e todas têm favicon.',
    ],
    steps: [
      {
        title: 'Planeje as páginas',
        instructions: [
          'Esboce, no papel ou em texto, as regiões e as seções de cada página e o título de cada seção.',
          'Decida o que é comum a todas as páginas e escreva essa parte primeiro em Início.',
        ],
      },
      {
        title: 'Construa a primeira página completa',
        instructions: [
          'Escreva Início com head completo (charset, viewport, title, description, Open Graph, favicon) e o corpo semântico.',
          'Valide e só então copie a estrutura comum para as outras páginas.',
        ],
      },
      {
        title: 'Acrescente a mídia',
        instructions: [
          'Escolha você mesmo os atributos do vídeo, das imagens e do iframe, com base nas aulas do módulo 3.',
          'Para cada mídia, registre que alternativa existe para quem não pode vê-la ou ouvi-la.',
        ],
      },
      {
        title: 'Revise os metadados e a consistência',
        instructions: [
          'Confira que nenhum title ou description se repete entre as páginas.',
          'Navegue pelas quatro páginas só com o teclado e com a lista de pontos de referência de um leitor de tela ou extensão.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description: 'As quatro páginas passam no validador do W3C sem erros.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Header, nav, main e footer se repetem nas quatro páginas, e cada seção tem um título próprio.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'O vídeo tem legenda, as imagens têm alt coerente com a figcaption, e o iframe tem title.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Cada página tem title, description e Open Graph únicos, com imagem em endereço absoluto.',
      },
      {
        aspect: 'correcao',
        description:
          'A navegação indica a página atual com aria-current, e todos os links funcionam.',
      },
      {
        aspect: 'organizacao',
        description:
          'Arquivos em pastas (páginas, imagens, mídia), com nomes sem espaços nem acentos.',
      },
      {
        aspect: 'justificativa',
        description:
          'O esboço explica as escolhas de seções, as permissões do iframe e a alternativa de cada mídia.',
      },
    ],
    extraChallenges: [
      'Acrescente uma página de perguntas frequentes com sumário e âncoras para cada pergunta.',
      'Inclua um áudio com transcrição (por exemplo, o depoimento de um cooperado).',
      'Confira a pré-visualização de uma página publicada em uma ferramenta de depuração de compartilhamento.',
    ],
  },

  'portal-informativo-acessivel': {
    slug: 'portal-informativo-acessivel',
    level: 'independente',
    context: [
      'A secretaria de uma escola pública publica avisos, calendário, regulamentos e formulários em arquivos soltos, difíceis de achar e de ler no celular.',
      'Você vai propor e construir um portal informativo em HTML que reúna essas informações. As decisões de estrutura, conteúdo e páginas são suas.',
    ],
    problem:
      'Planejar e construir um portal informativo com várias páginas, documentos extensos navegáveis e formulários, pronto para receber CSS e JavaScript e utilizável por qualquer pessoa.',
    competencies: [
      'Planejar a arquitetura de informação de um site a partir do conteúdo.',
      'Estruturar documentos extensos com sumário, âncoras e link de pular conteúdo.',
      'Preparar o HTML para CSS e JavaScript com classes, ids e atributos data-* estáveis.',
      'Revisar e manter o HTML com validação e padrões consistentes.',
    ],
    prerequisiteLessons: ['1.5', '2.2', '2.6', '3.5', '4.2', '4.5', '5.1', '5.2', '5.3', '5.4'],
    functionalRequirements: [
      'O portal tem pelo menos quatro páginas, entre elas um documento extenso (por exemplo, um regulamento) com sumário e âncoras.',
      'Todas as páginas têm link de pular para o conteúdo, regiões semânticas e metadados próprios.',
      'Há pelo menos um formulário (por exemplo, solicitação de documento) com validação nativa.',
      'Os avisos usam um padrão de marcação repetido (o mesmo componente em todas as ocorrências), com data em time e categoria em data-*.',
      'CSS e JavaScript (mesmo que mínimos) são carregados de arquivos externos, com o script em defer.',
    ],
    steps: [
      {
        title: 'Planeje o portal',
        instructions: [
          'Liste o conteúdo, agrupe-o em páginas e desenhe a navegação.',
          'Defina os padrões repetidos (aviso, item de calendário) antes de escrevê-los.',
        ],
      },
      {
        title: 'Construa e valide',
        instructions: [
          'Implemente as páginas seguindo o seu plano e valide cada uma.',
          'Teste a navegação pelo teclado, o link de pular e o sumário do documento extenso.',
        ],
      },
      {
        title: 'Revise como mantenedor',
        instructions: [
          'Faça uma revisão como na aula 5.4: padrões repetidos, nomes de classes, metadados e links.',
          'Registre as decisões e os problemas encontrados e corrigidos.',
        ],
      },
    ],
    criteria: [
      { aspect: 'correcao', description: 'Todas as páginas passam no validador do W3C sem erros.' },
      {
        aspect: 'aplicacao',
        description:
          'O documento extenso tem sumário com links para todas as seções, e todas as páginas têm link de pular funcional.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Os avisos seguem o mesmo padrão de marcação em todas as ocorrências, com time e data-* consistentes.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'O portal pode ser usado só com o teclado, e cada página tem um único h1 e títulos em ordem.',
      },
      {
        aspect: 'organizacao',
        description:
          'Arquivos HTML, CSS, JavaScript e imagens em pastas, com CSS e script externos (script com defer).',
      },
      {
        aspect: 'legibilidade',
        description: 'Nomes de classes descrevem a função do elemento, e o código está indentado.',
      },
      {
        aspect: 'justificativa',
        description:
          'Um texto explica a arquitetura de informação, os padrões repetidos e as decisões de acessibilidade.',
      },
    ],
    extraChallenges: [
      'Acrescente uma página de calendário com uma tabela de eventos, usando caption, th e scope.',
      'Escreva um pequeno guia de estilo do HTML do portal (padrões de aviso, nomes de classes) para outra pessoa manter o site.',
      'Teste o portal com um leitor de tela e registre o que foi anunciado em cada página.',
    ],
  },

  // -----------------------------------------------------------
  // CSS Intermediário
  // -----------------------------------------------------------
  'interface-com-grid-e-flexbox': {
    slug: 'interface-com-grid-e-flexbox',
    level: 'guiado',
    context: [
      'Uma escola de idiomas quer um painel para os professores acompanharem as turmas: menu lateral, cabeçalho com a busca e cartões com os números da semana.',
      'O HTML já está pronto e semântico. O seu trabalho é o layout, escolhendo a técnica adequada para cada parte.',
    ],
    problem:
      'Construir o layout de um painel combinando Grid na estrutura da página e Flexbox nos componentes, com uma grade de cartões que se adapta ao espaço sem media queries.',
    competencies: [
      'Definir a estrutura de uma página com Grid e áreas nomeadas.',
      'Alinhar componentes de uma dimensão com Flexbox.',
      'Criar grades automáticas com repeat, auto-fit e minmax.',
      'Escolher e justificar a técnica de layout de cada parte.',
    ],
    prerequisiteLessons: ['1.1', '1.2', '1.3', '1.4', '1.5', '2.1', '2.3', '2.4', '2.5'],
    functionalRequirements: [
      'A página tem cabeçalho no topo, menu lateral à esquerda e conteúdo principal, organizados com grid-template-areas.',
      'O cabeçalho alinha o nome do painel à esquerda e a busca à direita, centralizados na vertical.',
      'Os itens do menu ficam um abaixo do outro, com ícone (ou marcador) e texto alinhados.',
      'Os cartões de números ficam em uma grade automática que muda o número de colunas conforme a largura disponível.',
      'Cada cartão alinha o título no topo e o número na base, mesmo com textos de tamanhos diferentes.',
    ],
    steps: [
      {
        title: 'Desenhe as áreas',
        instructions: [
          'Esboce a página e escreva as strings de grid-template-areas: "cabecalho cabecalho" e "menu conteudo".',
          'Defina as colunas (por exemplo, 220px 1fr) e associe cada região com grid-area.',
          'Confira na ferramenta de Grid do DevTools se as áreas estão onde você esperava.',
        ],
      },
      {
        title: 'Organize o cabeçalho e o menu',
        instructions: [
          'No cabeçalho, use display: flex, justify-content: space-between e align-items: center.',
          'No menu, use Flexbox na direção de coluna, com gap entre os itens.',
          'Em cada item do menu, alinhe o marcador e o texto com align-items: center.',
        ],
      },
      {
        title: 'Crie a grade de cartões',
        instructions: [
          'Use grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) e gap.',
          'Redimensione a janela e observe o número de colunas mudar sem media query.',
        ],
      },
      {
        title: 'Alinhe o conteúdo dos cartões',
        instructions: [
          'Transforme cada cartão em um contêiner flexível em coluna.',
          'Separe o título e o número com justify-content: space-between (aula 1.3), para o número ficar na base.',
          'Teste com um título longo em um dos cartões.',
        ],
      },
      {
        title: 'Justifique as escolhas',
        instructions: [
          'Para cada parte (página, cabeçalho, menu, grade, cartão), escreva a técnica usada e por quê.',
          'Compare com uma alternativa: o que mudaria se a grade de cartões fosse feita com Flexbox e flex-wrap?',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'Nenhum elemento transborda ou se sobrepõe entre 320px e 1440px de largura (com o menu podendo ir para cima no celular).',
      },
      {
        aspect: 'aplicacao',
        description:
          'A estrutura usa grid-template-areas, e a grade de cartões usa repeat(auto-fit, minmax()) sem media query para as colunas.',
      },
      {
        aspect: 'aplicacao',
        description: 'Cabeçalho, menu e cartões usam Flexbox para os alinhamentos de uma dimensão.',
      },
      {
        aspect: 'responsividade',
        description: 'Com um título longo, os números dos cartões continuam alinhados na base.',
      },
      {
        aspect: 'legibilidade',
        description:
          'CSS organizado por região (layout, cabeçalho, menu, cartões), sem regras repetidas.',
      },
      {
        aspect: 'justificativa',
        description:
          'O texto justifica a técnica de cada parte e compara pelo menos uma alternativa.',
      },
    ],
    extraChallenges: [
      'Faça o menu lateral virar uma barra horizontal no topo em telas estreitas, trocando só as áreas da grade.',
      'Destaque um cartão ocupando duas colunas com grid-column: span 2, sem quebrar a grade em telas estreitas.',
      'Use subgrid (se o navegador suportar) para alinhar os títulos de todos os cartões.',
    ],
  },

  'layout-responsivo': {
    slug: 'layout-responsivo',
    level: 'parcialmente-guiado',
    context: [
      'Um cursinho popular vai abrir inscrições e precisa de uma landing page. A maior parte do público acessa pelo celular, muitas vezes com internet lenta.',
      'A página precisa funcionar de 320px a telas largas e ser agradável para quem é sensível a movimento.',
    ],
    problem:
      'Construir uma landing page mobile-first, com tipografia fluida, mídias flexíveis e interações com transições que respeitam a preferência de movimento reduzido.',
    competencies: [
      'Planejar o layout mobile-first com pontos de quebra definidos pelo conteúdo.',
      'Aplicar medidas fluidas com clamp() e mídias flexíveis com aspect-ratio e object-fit.',
      'Criar estados interativos acessíveis com transições e transformações.',
      'Respeitar a preferência prefers-reduced-motion.',
    ],
    prerequisiteLessons: [
      '2.4',
      '2.5',
      '3.1',
      '3.2',
      '3.3',
      '3.4',
      '3.5',
      '4.1',
      '4.2',
      '4.3',
      '4.4',
    ],
    functionalRequirements: [
      'A página tem um destaque inicial (título, texto e botão de inscrição), uma seção de benefícios em cartões, depoimentos e um rodapé.',
      'O CSS base atende ao celular, e as media queries usam min-width em pontos definidos pelo conteúdo.',
      'Os títulos usam tamanho fluido com clamp(), e as imagens mantêm a proporção sem distorcer nem transbordar.',
      'Botões e links têm estados de hover, focus-visible e active, com transições curtas.',
      'Com prefers-reduced-motion: reduce, nenhum elemento se desloca nem anima continuamente.',
    ],
    steps: [
      {
        title: 'Comece pelo celular',
        instructions: [
          'Escreva o CSS na largura de 320px, sem media queries, até a página ficar boa.',
          'Aumente a largura aos poucos no modo responsivo do DevTools e anote onde o conteúdo começa a ficar ruim: esses são os pontos de quebra.',
        ],
      },
      {
        title: 'Torne as medidas fluidas',
        instructions: [
          'Defina os tamanhos de título com clamp() e as larguras de leitura com min() ou max-width.',
          'Configure as imagens com proporção fixa e object-fit onde for necessário.',
        ],
      },
      {
        title: 'Acrescente as interações',
        instructions: [
          'Crie os estados de foco e hover dos botões e cartões; decida você as transições e transformações.',
          'Escreva a media query de movimento reduzido e teste-a emulando a preferência no DevTools.',
        ],
      },
      {
        title: 'Teste e registre',
        instructions: [
          'Teste em 320, 375, 768, 1024 e 1440px e procure rolagem horizontal em cada largura.',
          'Registre os pontos de quebra escolhidos e o motivo de cada um.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description: 'Não há rolagem horizontal em nenhuma das cinco larguras testadas.',
      },
      {
        aspect: 'responsividade',
        description:
          'O CSS é mobile-first: a base atende ao celular, e as media queries usam min-width.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Os títulos usam clamp() com rem e vw, e as imagens usam aspect-ratio ou dimensões que evitam saltos no carregamento.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'Todos os elementos interativos têm foco visível, e com movimento reduzido nada se desloca nem anima continuamente.',
      },
      {
        aspect: 'legibilidade',
        description:
          'Media queries agrupadas de forma consistente e CSS sem valores mágicos repetidos.',
      },
      {
        aspect: 'justificativa',
        description:
          'O registro explica cada ponto de quebra a partir do comportamento do conteúdo.',
      },
    ],
    extraChallenges: [
      'Ofereça um tema escuro com prefers-color-scheme.',
      'Use @media (hover: hover) para aplicar efeitos de hover só em dispositivos com mouse.',
      'Meça a página com o Lighthouse no modo celular e registre uma melhoria feita a partir do relatório.',
    ],
  },

  'catalogo-de-produtos-com-componentes-reutilizaveis': {
    slug: 'catalogo-de-produtos-com-componentes-reutilizaveis',
    level: 'independente',
    context: [
      'Uma feira de economia solidária quer um catálogo on-line dos produtos dos expositores. Novos produtos e seções serão acrescentados por outras pessoas depois que você entregar.',
      'O desafio é um CSS que outras pessoas consigam reutilizar e manter: componentes previsíveis, variações claras e nenhum valor repetido sem motivo.',
    ],
    problem:
      'Construir um catálogo responsivo com componentes reutilizáveis (cartão, botão, etiqueta, filtro), variações por custom properties e um CSS fácil de manter.',
    competencies: [
      'Criar componentes com base, variações e composição.',
      'Definir variações e estados com custom properties e pseudo-classes.',
      'Organizar e refatorar a folha de estilos, reduzindo duplicação e especificidade.',
      'Combinar Grid, Flexbox e responsividade em uma interface completa.',
    ],
    prerequisiteLessons: ['2.4', '3.1', '3.3', '3.4', '4.2', '4.4', '5.1', '5.2', '5.3', '5.4'],
    functionalRequirements: [
      'O catálogo exibe pelo menos oito produtos em cartões, em uma grade que se adapta da tela do celular à tela larga.',
      'Há pelo menos duas variações do cartão (por exemplo, "destaque" e "esgotado") e três variações de botão.',
      'Há uma barra de filtros com etiquetas selecionáveis (caixas de seleção estilizadas com :checked) e um campo de busca com estados de foco e de erro.',
      'As cores, espaçamentos e raios estão definidos uma vez em custom properties.',
      'Nenhum componente depende do contexto em que está nem define margens externas.',
    ],
    steps: [
      {
        title: 'Inventarie os componentes',
        instructions: [
          'Liste os componentes, as variações e os estados de cada um antes de escrever o CSS.',
          'Defina as custom properties globais (cores, espaçamentos, raios).',
        ],
      },
      {
        title: 'Construa os componentes isolados',
        instructions: [
          'Escreva cada componente e as suas variações em uma página de teste, fora do catálogo.',
          'Monte o catálogo combinando os componentes e verifique se nada precisou ser reescrito.',
        ],
      },
      {
        title: 'Refatore e documente',
        instructions: [
          'Revise o CSS como na aula 5.4: duplicação, especificidade, !important e valores repetidos.',
          'Escreva um guia curto de uso dos componentes para quem vai manter o catálogo.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'O catálogo funciona de 320px a telas largas, sem rolagem horizontal nem sobreposições.',
      },
      {
        aspect: 'aplicacao',
        description:
          'As variações redefinem custom properties do componente, sem repetir as declarações da base.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Os estados (foco, erro, selecionado, desativado) usam pseudo-classes, sem classes de estado desnecessárias.',
      },
      {
        aspect: 'organizacao',
        description:
          'Não há seletores de id nem !important, e nenhum seletor de componente depende do contexto.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'Os filtros e botões funcionam pelo teclado com foco visível, e o contraste das cores é suficiente.',
      },
      {
        aspect: 'legibilidade',
        description: 'O CSS está organizado em seções (variáveis, base, layout, componentes).',
      },
      {
        aspect: 'justificativa',
        description:
          'O guia de uso explica cada componente, as variações disponíveis e como criar uma nova.',
      },
    ],
    extraChallenges: [
      'Crie um tema alternativo trocando só os valores das custom properties.',
      'Acrescente uma variação "compacta" do cartão para listas, sem alterar a base.',
      'Peça a outra pessoa para criar um produto novo usando só o seu guia e registre as dúvidas dela.',
    ],
  },

  // -----------------------------------------------------------
  // JavaScript Intermediário
  // -----------------------------------------------------------
  'catalogo-interativo-com-filtros': {
    slug: 'catalogo-interativo-com-filtros',
    level: 'guiado',
    context: [
      'Uma livraria de bairro tem o catálogo em uma planilha e quer uma página em que os clientes possam buscar livros, filtrar por gênero e guardar uma lista de desejos.',
      'Os dados já estão em um array de objetos. A página deve ser sempre um reflexo desses dados, e a lista de desejos precisa continuar lá quando o cliente voltar.',
    ],
    problem:
      'Construir um catálogo que renderiza os livros a partir de dados, filtra por busca e por gênero, e guarda a lista de desejos no navegador com segurança.',
    competencies: [
      'Transformar e filtrar dados com métodos de array.',
      'Renderizar listas no DOM a partir de dados, sem innerHTML com dados externos.',
      'Tratar eventos de formulário, teclado e clique, inclusive com delegação.',
      'Persistir dados com localStorage e JSON, tratando dados ausentes ou corrompidos.',
    ],
    prerequisiteLessons: ['1.3', '1.4', '1.5', '2.2', '2.4', '2.5', '3.1', '3.3', '3.4', '3.5'],
    functionalRequirements: [
      'Os livros (pelo menos oito, com título, autor, gênero e preço) são exibidos em cartões criados a partir de um array.',
      'Um campo de busca filtra por título ou autor enquanto o cliente digita, sem diferenciar maiúsculas e minúsculas.',
      'Botões de gênero filtram o catálogo, e o filtro ativo fica indicado (aria-pressed).',
      'Cada cartão tem um botão para adicionar ou remover da lista de desejos; o total de livros na lista aparece no topo.',
      'A lista de desejos é salva no localStorage e recuperada ao abrir a página, mesmo que o valor salvo esteja corrompido.',
      'Quando nenhum livro corresponde aos filtros, aparece uma mensagem clara.',
    ],
    steps: [
      {
        title: 'Prepare os dados e o estado',
        instructions: [
          'Escreva o array de livros, cada um com um id único.',
          'Crie um objeto de estado com a busca, o gênero selecionado e os ids da lista de desejos.',
          'Escreva no console o resultado de uma função que filtra o array a partir do estado e confira com dois exemplos.',
        ],
      },
      {
        title: 'Renderize a partir do estado',
        instructions: [
          'Escreva render(): limpe o contêiner e crie um cartão para cada livro filtrado com createElement e textContent.',
          'Mostre a mensagem de "nenhum livro encontrado" quando o resultado for vazio.',
          'Chame render() uma vez ao carregar e confira a página.',
        ],
      },
      {
        title: 'Conecte a busca e os filtros',
        instructions: [
          'No evento input do campo de busca, atualize estado.busca e chame render().',
          'Nos botões de gênero, atualize estado.genero e o atributo aria-pressed de cada botão: "true" no filtro ativo e "false" nos demais. Esse atributo informa aos leitores de tela qual botão está selecionado, o que a cor sozinha não faz.',
          'Normalize a comparação com toLowerCase() (e, se quiser, ignore acentos).',
        ],
      },
      {
        title: 'Lista de desejos com delegação',
        instructions: [
          'Registre um único ouvinte de clique no contêiner de cartões e identifique o botão com closest e data-id.',
          'Adicione ou remova o id da lista de desejos sem modificar o array de livros.',
          'Atualize o contador no topo dentro de render(), como valor derivado.',
        ],
      },
      {
        title: 'Persista com segurança',
        instructions: [
          'Salve a lista de desejos com JSON.stringify sempre que ela mudar.',
          'Ao carregar, leia com uma função que trate ausência, JSON inválido e formato inesperado (aula 3.5).',
          'Teste salvando um valor corrompido e recarregando a página.',
        ],
      },
      {
        title: 'Revise',
        instructions: [
          'Use a página só com o teclado: busca, filtros e botões dos cartões.',
          'Escreva um texto curto explicando como estado, renderização e eventos se relacionam no seu código.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'Busca, filtros e lista de desejos funcionam juntos, e a lista permanece após recarregar a página.',
      },
      {
        aspect: 'aplicacao',
        description:
          'A interface é sempre recriada a partir do estado; nenhum dado é lido de volta do DOM.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Os cartões são criados com createElement e textContent, e os cliques são tratados por delegação.',
      },
      {
        aspect: 'resolucao',
        description:
          'Um valor corrompido no localStorage não quebra a página: ela abre com a lista de desejos vazia.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'Todos os controles funcionam pelo teclado, e o filtro ativo é anunciado com aria-pressed.',
      },
      {
        aspect: 'legibilidade',
        description: 'Funções com nomes que dizem o que fazem, cada uma com uma responsabilidade.',
      },
      {
        aspect: 'justificativa',
        description: 'O texto explica a relação entre estado, renderização e eventos no código.',
      },
    ],
    extraChallenges: [
      'Ordene o catálogo por título ou por preço sem modificar o array original (toSorted).',
      'Guarde também o último filtro usado e restaure-o ao abrir a página.',
      'Mostre a soma dos preços da lista de desejos formatada em reais com Intl.NumberFormat.',
    ],
  },

  'aplicacao-com-consumo-de-api': {
    slug: 'aplicacao-com-consumo-de-api',
    level: 'parcialmente-guiado',
    context: [
      'O grêmio estudantil quer uma página para os alunos consultarem os cursos livres oferecidos pela rede de escolas, por nível e por área.',
      'Os dados vêm de uma API. A conexão nas escolas é instável, então a página precisa deixar claro o que está acontecendo: carregando, sem resultados ou com erro.',
    ],
    problem:
      'Construir uma página de busca que consome uma API com fetch e async/await, trata todos os estados da requisição e exibe os resultados com segurança.',
    competencies: [
      'Consumir uma API com fetch, interpretando status HTTP e cabeçalhos.',
      'Escrever código assíncrono com async/await e try...catch.',
      'Representar os estados de carregamento, vazio, erro e sucesso na interface.',
      'Cancelar buscas obsoletas para que uma resposta antiga não sobrescreva a nova.',
    ],
    prerequisiteLessons: ['2.5', '3.3', '4.1', '4.2', '4.3', '4.4', '4.5'],
    functionalRequirements: [
      'Use a API simulada do laboratório (https://api.devmaster.example/cursos, com os filtros nivel, area e busca). Ela só responde dentro do laboratório da plataforma. Se preferir trabalhar em arquivos no seu computador, use uma API pública sem chave que aceite requisições do navegador (CORS) e registre qual foi usada.',
      'Um formulário permite filtrar por nível e área e buscar por texto; o envio não recarrega a página.',
      'Enquanto a requisição está em andamento, a página mostra "Carregando..." e o botão de busca fica desativado.',
      'Resultado vazio, erro HTTP e falha de rede têm mensagens diferentes e claras; nos erros, há um botão para tentar de novo.',
      'Os resultados mostram título, nível e carga horária de cada curso, sem innerHTML com dados da API.',
      'Uma busca nova cancela a anterior com AbortController.',
    ],
    steps: [
      {
        title: 'Explore a API',
        instructions: [
          'No laboratório, faça requisições de teste e anote o formato da resposta, os filtros e o cabeçalho X-Total-Count.',
          'Provoque os casos de erro com os parâmetros status=500, falha=rede e atraso=3000 e anote o que acontece em cada um.',
        ],
      },
      {
        title: 'Escreva a busca',
        instructions: [
          'Escreva uma função async que monta o endereço com URLSearchParams, chama fetch e verifica resposta.ok.',
          'Decida como representar os estados na interface e escreva uma função que exibe cada um.',
        ],
      },
      {
        title: 'Trate os casos difíceis',
        instructions: [
          'Implemente o cancelamento da busca anterior e o botão de tentar de novo.',
          'Teste todos os estados com os parâmetros da API simulada e registre o resultado.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'Carregando, vazio, erro HTTP, falha de rede e sucesso são exibidos corretamente, conforme o registro de testes.',
      },
      {
        aspect: 'aplicacao',
        description:
          'O código usa async/await com try...catch e verifica resposta.ok antes de ler o corpo.',
      },
      {
        aspect: 'resolucao',
        description:
          'Buscas rápidas seguidas não exibem resultados fora de ordem (a busca antiga é cancelada).',
      },
      {
        aspect: 'acessibilidade',
        description:
          'As mudanças de estado são anunciadas (role="status" ou aria-live), e o formulário funciona pelo teclado.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Os dados da API são exibidos com textContent ou createElement, nunca com innerHTML.',
      },
      {
        aspect: 'legibilidade',
        description:
          'Busca, exibição dos estados e renderização dos resultados estão em funções separadas.',
      },
      {
        aspect: 'justificativa',
        description:
          'O registro de testes descreve cada estado provocado e explica como o cancelamento foi implementado.',
      },
    ],
    extraChallenges: [
      'Mostre o total de resultados a partir do cabeçalho X-Total-Count.',
      'Atualize o endereço da página com os filtros (history.replaceState) para que a busca possa ser compartilhada.',
      'Acrescente um formulário que cria uma tarefa com POST em /tarefas e trata a resposta 422.',
    ],
  },

  'planejador-de-estudos-com-importacao-e-exportacao': {
    slug: 'planejador-de-estudos-com-importacao-e-exportacao',
    level: 'independente',
    context: [
      'Um grupo de estudos para o vestibular quer um planejador simples: cada pessoa registra as atividades da semana, acompanha o progresso e troca o plano com os colegas.',
      'Não há servidor: os dados ficam no navegador, e a troca de planos é feita copiando e colando um texto em JSON. Os dados importados podem vir de qualquer pessoa, então precisam ser conferidos.',
    ],
    problem:
      'Planejar e construir uma aplicação de planejamento de estudos organizada em estado, renderização e eventos, que persiste os dados, exporta e importa planos em JSON validando tudo o que vem de fora.',
    competencies: [
      'Organizar uma aplicação em estado, ações, renderização, persistência e eventos.',
      'Usar closures quando uma função precisa guardar estado.',
      'Validar e normalizar dados externos (armazenamento e importação).',
      'Investigar e corrigir falhas com as ferramentas do navegador.',
    ],
    prerequisiteLessons: ['1.3', '1.5', '2.5', '3.3', '3.4', '3.5', '5.1', '5.2', '5.3', '5.4'],
    functionalRequirements: [
      'O aluno adiciona atividades com título, matéria, dia da semana e duração em minutos; pode marcar como feita, editar a duração e remover.',
      'A página mostra as atividades agrupadas por dia e o total de minutos planejados e concluídos na semana.',
      'Os dados são salvos no navegador com um formato versionado e recuperados ao abrir a página.',
      'O botão "Exportar" gera o plano em JSON em uma área de texto, pronto para copiar.',
      'O botão "Importar" lê um JSON colado, valida cada atividade e mostra quantas foram importadas e quantas foram rejeitadas, com o motivo, sem quebrar a aplicação.',
    ],
    steps: [
      {
        title: 'Projete os dados e as funções',
        instructions: [
          'Defina o formato de uma atividade e do plano salvo (com número de versão).',
          'Liste as ações (adicionar, alternar, remover, importar) e o que cada uma altera no estado.',
        ],
      },
      {
        title: 'Construa em camadas',
        instructions: [
          'Implemente estado e ações, depois a renderização, a persistência e, por último, os eventos.',
          'Escreva a validação da importação com casos de teste no console (dados válidos, faltando campos, com tipos errados, JSON inválido).',
        ],
      },
      {
        title: 'Depure e documente',
        instructions: [
          'Provoque falhas (dados corrompidos, importação inválida) e investigue-as com pontos de interrupção e a aba de armazenamento.',
          'Registre os testes feitos e um defeito encontrado: o sintoma, a causa e a correção.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'Adicionar, marcar, editar, remover, exportar e importar funcionam, e os dados permanecem após recarregar.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Estado, ações, renderização, persistência e eventos estão separados, e os totais são calculados a partir do estado.',
      },
      {
        aspect: 'resolucao',
        description:
          'A importação rejeita atividades inválidas com o motivo, aceita as válidas e nunca quebra a aplicação.',
      },
      {
        aspect: 'resolucao',
        description:
          'Dados salvos ausentes, corrompidos ou de versão antiga são tratados ao abrir a página.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'Todos os controles funcionam pelo teclado, e as mensagens de importação são anunciadas (role="status").',
      },
      {
        aspect: 'legibilidade',
        description:
          'Funções curtas com nomes claros, e nenhum dado externo inserido com innerHTML.',
      },
      {
        aspect: 'justificativa',
        description:
          'O registro de testes descreve os casos de validação e um defeito investigado (sintoma, causa e correção).',
      },
    ],
    extraChallenges: [
      'Permita baixar o plano como arquivo .json com Blob e URL.createObjectURL.',
      'Mostre uma barra de progresso da semana com o elemento progress.',
      'Ao importar, ofereça as opções "substituir o plano" e "juntar com o plano atual", sem duplicar atividades.',
    ],
  },
};

/** Planos dos projetos criados na Etapa 10 (o JS guiado substitui "Lista de tarefas"). */
export const NEW_INTERMEDIATE_PROJECTS: Readonly<Record<string, ProjectAcademicRecord>> = {
  'html-intermediario': {
    title: 'Portal informativo acessível',
    goal: 'Planejar e construir um portal com várias páginas, documentos extensos navegáveis e HTML preparado para CSS e JavaScript.',
    requirements: [
      'Pelo menos quatro páginas com estrutura semântica e metadados próprios.',
      'Documento extenso com sumário, âncoras e link de pular conteúdo.',
      'Padrões de marcação repetidos com classes e atributos data-* consistentes.',
      'CSS e JavaScript externos, com o script carregado em defer.',
    ],
    deliverables: [
      'Pasta do portal com as páginas, o CSS e o JavaScript.',
      'Texto com a arquitetura de informação e as decisões de acessibilidade.',
      'Registro da revisão final (validação, teclado e padrões).',
    ],
    estimatedHours: 6,
    rubric: [
      CRITERIA.semantica,
      CRITERIA.acessibilidade,
      {
        criterion: 'Manutenção do HTML',
        levels: {
          'em-desenvolvimento':
            'O mesmo componente aparece com marcações diferentes, e classes descrevem só a aparência.',
          adequado:
            'Padrões repetidos consistentes, classes que descrevem a função e dados do script em data-*.',
          avancado:
            'Guia de estilo do HTML permite que outra pessoa acrescente conteúdo sem quebrar os padrões.',
        },
      },
      CRITERIA.organizacaoArquivos,
    ],
    brief: INTERMEDIATE_PROJECT_BRIEFS['portal-informativo-acessivel'],
  },
  'css-intermediario': {
    title: 'Catálogo de produtos com componentes reutilizáveis',
    goal: 'Construir um catálogo responsivo com componentes reutilizáveis, variações por custom properties e um CSS fácil de manter.',
    requirements: [
      'Componentes com base, variações e estados, sem dependência de contexto.',
      'Custom properties para cores, espaçamentos e raios.',
      'Grade responsiva e estados acessíveis com pseudo-classes.',
      'Folha de estilos sem seletores de id nem !important.',
    ],
    deliverables: [
      'Arquivos do catálogo.',
      'Página de teste dos componentes isolados.',
      'Guia curto de uso dos componentes.',
    ],
    estimatedHours: 6,
    rubric: [
      {
        criterion: 'Componentes reutilizáveis',
        levels: {
          'em-desenvolvimento':
            'Estilos dependem do contexto (seletores encadeados, ids) ou cada variação repete a base.',
          adequado: 'Base, variações e estados separados; variações só trocam custom properties.',
          avancado: 'Outra pessoa consegue criar uma variação nova apenas com o guia de uso.',
        },
      },
      CRITERIA.legibilidadeCss,
      CRITERIA.responsividade,
      CRITERIA.acessibilidade,
    ],
    brief: INTERMEDIATE_PROJECT_BRIEFS['catalogo-de-produtos-com-componentes-reutilizaveis'],
  },
  'javascript-intermediario-catalogo': {
    title: 'Catálogo interativo com filtros',
    goal: 'Integrar dados, renderização, eventos com delegação e persistência segura em um catálogo com busca, filtros e lista de desejos.',
    requirements: [
      'Cartões renderizados a partir de um array, com createElement e textContent.',
      'Busca e filtros que atualizam o estado e renderizam de novo.',
      'Delegação de eventos nos botões dos cartões.',
      'Lista de desejos salva no localStorage, com tratamento de dados inválidos.',
    ],
    deliverables: [
      'Arquivos da aplicação.',
      'Texto curto explicando a relação entre estado, renderização e eventos.',
    ],
    estimatedHours: 6,
    rubric: [
      {
        criterion: 'Fonte única de verdade',
        levels: {
          'em-desenvolvimento': 'O estado é lido do DOM ou fica dividido entre DOM e variáveis.',
          adequado:
            'O estado é a única fonte, e a interface é recriada a partir dele a cada mudança.',
          avancado: 'Ações que alteram o estado são separadas da renderização e da persistência.',
        },
      },
      CRITERIA.tratamentoErros,
      CRITERIA.acessibilidade,
      CRITERIA.legibilidadeJs,
    ],
    brief: INTERMEDIATE_PROJECT_BRIEFS['catalogo-interativo-com-filtros'],
  },
  'javascript-intermediario': {
    title: 'Planejador de estudos com importação e exportação',
    goal: 'Planejar e construir uma aplicação organizada em camadas, com persistência versionada e importação validada de dados externos.',
    requirements: [
      'Estado, ações, renderização, persistência e eventos separados.',
      'Dados salvos com versão e recuperados com tratamento de dados inválidos.',
      'Exportação e importação em JSON, com validação de cada atividade importada.',
      'Totais calculados a partir do estado.',
    ],
    deliverables: [
      'Arquivos da aplicação.',
      'Registro dos testes de validação e de um defeito investigado.',
    ],
    estimatedHours: 8,
    rubric: [
      {
        criterion: 'Organização da aplicação',
        levels: {
          'em-desenvolvimento': 'Dados, página e eventos misturados nos mesmos ouvintes.',
          adequado: 'Camadas separadas, com renderização a partir do estado e valores derivados.',
          avancado:
            'Funções pequenas e testáveis no console, com a validação isolada da interface.',
        },
      },
      CRITERIA.tratamentoErros,
      CRITERIA.legibilidadeJs,
      CRITERIA.acessibilidade,
    ],
    brief: INTERMEDIATE_PROJECT_BRIEFS['planejador-de-estudos-com-importacao-e-exportacao'],
  },
};
