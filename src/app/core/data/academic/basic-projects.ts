import { ProjectAcademicRecord, ProjectBrief } from '../../models/academic.model';
import { CRITERIA } from './rubric-criteria';

// =============================================================
// Enunciados completos dos projetos dos cursos básicos (Etapa 9).
//
// Cada curso básico tem três projetos em progressão de autonomia:
// guiado -> parcialmente guiado -> independente. Os projetos exigem
// apenas aulas já estudadas (`prerequisiteLessons`), e os testes de
// dados conferem que nenhuma delas é de um módulo posterior.
//
// Os critérios são conferidos pelo próprio aluno; nenhum recebe nota
// automática. A rubrica (três níveis) orienta a autoavaliação.
// =============================================================

export const BASIC_PROJECT_BRIEFS: Readonly<Record<string, ProjectBrief>> = {
  // -----------------------------------------------------------
  // HTML Básico
  // -----------------------------------------------------------
  'pagina-pessoal': {
    slug: 'pagina-pessoal',
    level: 'guiado',
    context: [
      'Você quer ter um endereço para mostrar quem é e o que está estudando: em um processo seletivo, num grupo de estudos ou para colegas de curso.',
      'Ainda não há CSS: o desafio é uma página bem estruturada, que faça sentido mesmo sem aparência personalizada.',
    ],
    problem:
      'Criar uma página de apresentação pessoal que qualquer navegador e qualquer leitor de tela consigam interpretar corretamente.',
    competencies: [
      'Montar a estrutura completa de um documento HTML.',
      'Organizar o conteúdo com uma hierarquia de títulos coerente.',
      'Criar links relativos e absolutos e inserir imagens com texto alternativo adequado.',
      'Organizar os arquivos do site em pastas.',
    ],
    prerequisiteLessons: ['2.2', '2.3', '2.5', '3.1', '3.2', '3.3', '3.4', '3.5', '4.1'],
    functionalRequirements: [
      'A página apresenta seu nome, uma foto ou ilustração e um texto curto sobre você.',
      'Há uma seção com seus interesses de estudo, em lista.',
      'Há links para pelo menos um perfil ou site externo e para uma segunda página do site (por exemplo, "projetos.html").',
      'A segunda página existe e tem um link de volta para a página inicial.',
    ],
    steps: [
      {
        title: 'Organize as pastas',
        instructions: [
          'Crie uma pasta "pagina-pessoal" com os arquivos index.html e projetos.html e uma subpasta "img".',
          'Coloque a imagem na pasta "img" com um nome sem espaços nem acentos, como "foto-perfil.jpg".',
        ],
      },
      {
        title: 'Escreva o esqueleto do documento',
        instructions: [
          'Em index.html, escreva DOCTYPE, html com lang="pt-BR", head e body.',
          'No head, inclua charset UTF-8, viewport e um title que identifique a página, como "Ana Souza | Página pessoal".',
          'Abra o arquivo no navegador e confira o título na aba.',
        ],
      },
      {
        title: 'Planeje os títulos antes do texto',
        instructions: [
          'Escreva só os títulos: um h1 com seu nome e um h2 para cada seção ("Sobre mim", "O que estou estudando", "Onde me encontrar").',
          'Leia os títulos em sequência: eles precisam funcionar como um sumário da página.',
        ],
      },
      {
        title: 'Preencha o conteúdo',
        instructions: [
          'Escreva parágrafos curtos em "Sobre mim"; use strong ou em apenas quando a ênfase mudar o sentido.',
          'Liste seus interesses com ul e li.',
          'Insira a imagem com caminho relativo ("img/foto-perfil.jpg") e um alt que descreva o que ela mostra.',
        ],
      },
      {
        title: 'Crie os links',
        instructions: [
          'Link externo: endereço absoluto começando com https://, com texto que diga o destino (evite "clique aqui").',
          'Link interno: caminho relativo para projetos.html; nessa página, um link de volta para index.html.',
          'Clique em todos os links e confira que nenhum está quebrado.',
        ],
      },
      {
        title: 'Valide e revise',
        instructions: [
          'Passe as duas páginas pelo validador do W3C e corrija os erros apontados.',
          'Mova a pasta inteira para outro lugar do computador e abra de novo: imagens e links devem continuar funcionando.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description: 'As duas páginas passam no validador do W3C sem erros.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Há um único h1, e os níveis de título seguem a ordem, sem saltos (h2 depois de h1, h3 depois de h2).',
      },
      {
        aspect: 'correcao',
        description:
          'Todos os links e imagens funcionam depois de mover a pasta do site para outro lugar.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'A imagem tem alt coerente com a função dela, e o texto de cada link indica o destino.',
      },
      {
        aspect: 'organizacao',
        description: 'Arquivos em pastas, com nomes sem espaços nem acentos.',
      },
      {
        aspect: 'legibilidade',
        description: 'Código indentado de forma consistente, com cada elemento filho recuado.',
      },
      {
        aspect: 'justificativa',
        description: 'Um texto curto explica a escolha do alt da imagem e dos textos dos links.',
      },
    ],
    extraChallenges: [
      'Acrescente uma tabela simples com sua rotina de estudos da semana (cabeçalhos com th).',
      'Use uma lista de definição (dl) para explicar três termos que você aprendeu.',
      'Escreva um comentário no topo do index.html explicando a organização das pastas.',
    ],
  },

  'cronograma-de-estudos': {
    slug: 'cronograma-de-estudos',
    level: 'parcialmente-guiado',
    context: [
      'Organizar o tempo é parte de aprender programação. Um cronograma visível ajuda a manter a constância e a perceber quando o plano está irreal.',
      'O mesmo conteúdo poderia ser escrito como lista ou como tabela: decidir qual estrutura usar, e por quê, é o centro deste projeto.',
    ],
    problem:
      'Representar um plano semanal de estudos e uma lista de metas de modo que a informação possa ser lida linha a linha e coluna a coluna, inclusive por leitor de tela.',
    competencies: [
      'Escolher entre lista e tabela conforme a natureza da informação.',
      'Construir uma tabela de dados com legenda, cabeçalhos e escopo.',
      'Mesclar células apenas quando isso preserva o significado.',
      'Justificar por escrito decisões de estrutura.',
    ],
    prerequisiteLessons: ['2.2', '2.5', '3.1', '4.1', '4.2', '4.3', '4.4', '4.5'],
    functionalRequirements: [
      'A tabela mostra, para cada dia da semana, o horário e o assunto de estudo.',
      'Há uma lista de metas para o mês.',
      'Há um parágrafo final explicando por que cada informação está em lista ou em tabela.',
    ],
    steps: [
      {
        title: 'Classifique as informações',
        instructions: [
          'Anote tudo o que o cronograma terá. Para cada item, pergunte: ele se cruza com outra dimensão (dia × horário) ou é uma sequência simples?',
          'Decida a estrutura de cada parte antes de escrever código.',
        ],
      },
      {
        title: 'Monte a tabela',
        instructions: [
          'Defina as linhas e colunas e escreva a legenda (caption).',
          'Separe cabeçalho e corpo e marque os cabeçalhos com th e o scope adequado.',
          'Se um mesmo assunto ocupar dois horários seguidos, avalie se a mesclagem ajuda ou atrapalha a leitura.',
        ],
      },
      {
        title: 'Escreva as metas',
        instructions: [
          'Escolha entre lista ordenada e não ordenada: as metas têm prioridade ou sequência?',
          'Se alguma meta tiver subitens, use uma lista aninhada.',
        ],
      },
      {
        title: 'Revise e justifique',
        instructions: [
          'Valide o HTML.',
          'Leia a tabela célula a célula, imaginando que não pode vê-la inteira: cada dado é compreensível com seus cabeçalhos?',
          'Escreva o parágrafo de justificativa.',
        ],
      },
    ],
    criteria: [
      { aspect: 'correcao', description: 'O documento passa no validador do W3C sem erros.' },
      {
        aspect: 'aplicacao',
        description: 'A tabela tem caption, thead, tbody e th com scope em todos os cabeçalhos.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Há pelo menos uma célula mesclada (rowspan ou colspan), e ela não deixa nenhum dado sem cabeçalho.',
      },
      {
        aspect: 'resolucao',
        description: 'O tipo de lista das metas corresponde à existência ou não de uma ordem.',
      },
      {
        aspect: 'justificativa',
        description: 'O parágrafo final explica cada escolha entre lista e tabela com um critério.',
      },
      {
        aspect: 'legibilidade',
        description: 'Indentação que deixa visível a hierarquia de linhas e células.',
      },
    ],
    extraChallenges: [
      'Acrescente uma linha de totais com as horas de estudo por semana, em tfoot.',
      'Crie uma segunda versão do cronograma só com listas e compare, por escrito, qual é mais fácil de consultar.',
    ],
  },

  'pagina-de-inscricao-em-evento': {
    slug: 'pagina-de-inscricao-em-evento',
    level: 'independente',
    context: [
      'Uma associação de estudantes vai promover um encontro gratuito sobre carreira em tecnologia e precisa de uma página com as informações do evento e um formulário de inscrição.',
      'Você recebe só os requisitos: a organização da página, o texto e os campos ficam a seu critério.',
    ],
    problem:
      'Construir uma página semântica e acessível que informe o evento e colete inscrições com campos adequados e validação nativa.',
    competencies: [
      'Planejar a estrutura semântica de uma página a partir do conteúdo.',
      'Construir formulários com rótulos, agrupamentos e tipos de campo adequados.',
      'Aplicar validação nativa do HTML.',
      'Verificar a acessibilidade básica com teclado e leitura do conteúdo.',
    ],
    prerequisiteLessons: [
      '2.3',
      '2.5',
      '3.1',
      '3.3',
      '3.4',
      '4.1',
      '4.3',
      '5.1',
      '5.2',
      '5.3',
      '5.4',
      '5.5',
    ],
    functionalRequirements: [
      'A página informa nome, data, horário, local e programação do evento.',
      'O formulário pede nome, e-mail, a modalidade de participação (presencial ou on-line) e a confirmação de que a pessoa leu as regras do evento.',
      'O formulário pede pelo menos uma informação opcional (por exemplo, área de interesse), claramente indicada como opcional.',
      'Enviar com campos obrigatórios vazios ou inválidos mostra a mensagem do navegador e não envia.',
      'Toda a página pode ser usada apenas com o teclado.',
    ],
    steps: [
      {
        title: 'Planeje antes de codificar',
        instructions: [
          'Liste o conteúdo e esboce as regiões da página (cabeçalho, conteúdo principal, rodapé) e as seções.',
          'Liste os campos do formulário com o tipo de dado de cada um e se é obrigatório.',
        ],
      },
      {
        title: 'Construa e teste',
        instructions: [
          'Implemente a página e o formulário seguindo seu planejamento.',
          'Teste o formulário com dados vazios, inválidos e válidos, e anote o que aconteceu em cada caso.',
        ],
      },
      {
        title: 'Revise a acessibilidade',
        instructions: [
          'Percorra a página só com Tab, Shift+Tab, Enter e Espaço.',
          'Valide o HTML e registre as decisões principais em um texto curto.',
        ],
      },
    ],
    criteria: [
      { aspect: 'correcao', description: 'O documento passa no validador do W3C sem erros.' },
      {
        aspect: 'aplicacao',
        description:
          'A página usa header, main e footer, e cada seção do conteúdo tem um título próprio.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'Cada campo tem um label associado, e as opções de modalidade estão em fieldset com legend.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Os tipos de campo e os atributos de validação (required, type, minlength etc.) correspondem aos dados pedidos.',
      },
      {
        aspect: 'resolucao',
        description:
          'Há um registro dos testes com dados vazios, inválidos e válidos e do resultado de cada um.',
      },
      {
        aspect: 'acessibilidade',
        description: 'Todos os controles são alcançados e acionados apenas com o teclado.',
      },
      {
        aspect: 'legibilidade',
        description:
          'Código indentado de forma consistente, com o formulário e cada seção fáceis de localizar.',
      },
      {
        aspect: 'justificativa',
        description:
          'O texto de decisões explica a estrutura escolhida e o tipo de pelo menos três campos.',
      },
    ],
    extraChallenges: [
      'Acrescente a programação do evento em uma tabela com horário, atividade e responsável.',
      'Inclua um campo de data de nascimento com limites mínimo e máximo coerentes.',
      'Peça a outra pessoa para se inscrever usando só o teclado e registre as dificuldades observadas.',
    ],
  },

  // -----------------------------------------------------------
  // CSS Básico
  // -----------------------------------------------------------
  'cartao-de-perfil': {
    slug: 'cartao-de-perfil',
    level: 'guiado',
    context: [
      'Cartões de perfil aparecem em redes profissionais, páginas de equipe e fóruns. São pequenos, mas reúnem quase tudo o que o básico de CSS ensina: cores, tipografia, espaçamentos e estados de interação.',
    ],
    problem:
      'Estilizar um cartão de apresentação legível, com contraste suficiente e botões cujo foco seja visível para quem navega pelo teclado.',
    competencies: [
      'Escrever CSS em folha de estilo externa com seletores de classe descritivos.',
      'Aplicar cores com contraste suficiente e tipografia em unidades relativas.',
      'Controlar espaçamentos com o box model e box-sizing.',
      'Estilizar estados de hover e foco.',
    ],
    prerequisiteLessons: ['1.3', '1.4', '2.1', '2.3', '3.1', '3.2', '3.4', '4.1', '4.2'],
    functionalRequirements: [
      'O cartão mostra foto, nome, uma descrição curta e dois botões ou links (por exemplo, "Ver portfólio" e "Enviar mensagem").',
      'Ao passar o mouse e ao receber foco pelo teclado, os botões mudam de aparência de forma perceptível.',
      'O texto é legível sobre o fundo escolhido.',
    ],
    steps: [
      {
        title: 'Escreva o HTML do cartão',
        instructions: [
          'Crie um elemento com a classe "cartao" contendo img, h2, p e dois links com a classe "cartao__acao".',
          'Ligue um arquivo "estilos.css" no head com link rel="stylesheet".',
        ],
      },
      {
        title: 'Defina a paleta e a tipografia',
        instructions: [
          'Escolha até cinco cores: fundo da página, fundo do cartão, texto, destaque e texto do botão.',
          'Confira o contraste entre texto e fundo em um verificador de contraste (meta: pelo menos 4,5:1 para texto comum).',
          'No body, defina a família de fontes terminando em sans-serif; use rem para os tamanhos de fonte.',
        ],
      },
      {
        title: 'Monte a caixa do cartão',
        instructions: [
          'Aplique box-sizing: border-box a todos os elementos.',
          'Dê ao cartão largura máxima, padding, borda e border-radius.',
          'Ajuste as margens entre foto, nome, descrição e botões; use o DevTools para conferir as medidas.',
        ],
      },
      {
        title: 'Estilize os botões e seus estados',
        instructions: [
          'Dê aos links de ação padding, cor de fundo e display: inline-block.',
          'Crie regras :hover e :focus-visible; no foco, use outline com cor de contraste.',
          'Teste com o mouse e com a tecla Tab.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'organizacao',
        description: 'Todo o CSS está em arquivo externo; não há atributos style no HTML.',
      },
      {
        aspect: 'legibilidade',
        description:
          'Classes com nomes que descrevem a função (cartao, cartao__acao), não a aparência.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'Contraste entre texto e fundo de pelo menos 4,5:1, conferido em um verificador.',
      },
      { aspect: 'aplicacao', description: 'Tamanhos de fonte em rem.' },
      {
        aspect: 'acessibilidade',
        description: 'O foco pelo teclado é visível em todos os botões.',
      },
      {
        aspect: 'correcao',
        description:
          'Medidas conferidas no DevTools: a largura total do cartão corresponde ao que foi planejado.',
      },
      {
        aspect: 'justificativa',
        description:
          'Um comentário no topo do CSS registra a paleta escolhida e a razão de contraste conferida.',
      },
    ],
    extraChallenges: [
      'Crie uma variação do cartão em destaque, reutilizando as regras base e mudando só o necessário.',
      'Coloque um selo "Disponível" sobre a foto com position: absolute.',
    ],
  },

  'pagina-estilizada': {
    slug: 'pagina-estilizada',
    level: 'parcialmente-guiado',
    context: [
      'Uma página HTML bem estruturada já existe: pode ser a sua página pessoal do curso de HTML ou outra página sua. Falta dar a ela uma identidade visual consistente.',
    ],
    problem:
      'Estilizar uma página completa resolvendo conflitos pela cascata e pela especificidade, sem recorrer a !important, e controlando dimensões com o box model.',
    competencies: [
      'Organizar regras de forma que a cascata trabalhe a favor.',
      'Diagnosticar conflitos de estilo com o DevTools.',
      'Aplicar o box model e o posicionamento.',
      'Definir uma identidade visual coerente: paleta, tipografia e espaçamentos.',
    ],
    prerequisiteLessons: [
      '1.3',
      '1.4',
      '2.1',
      '2.2',
      '2.4',
      '2.5',
      '3.1',
      '3.2',
      '3.3',
      '3.4',
      '4.1',
      '4.2',
      '4.3',
      '4.6',
    ],
    functionalRequirements: [
      'Todas as partes da página têm estilo coerente: títulos, textos, links, listas e imagens.',
      'Pelo menos um elemento usa posicionamento (por exemplo, cabeçalho fixo ou selo sobre uma imagem) sem cobrir conteúdo.',
      'A página continua legível com o zoom do navegador em 200%.',
    ],
    steps: [
      {
        title: 'Defina a identidade',
        instructions: [
          'Registre em comentário no topo do CSS: paleta, fontes e escala de espaçamentos.',
        ],
      },
      {
        title: 'Estilize do geral para o específico',
        instructions: [
          'Comece pelos seletores de tipo (body, títulos, links) e depois crie classes para os casos particulares.',
          'Quando uma regra não funcionar, use o DevTools para descobrir qual declaração venceu e por quê, antes de mudar o código.',
        ],
      },
      {
        title: 'Posicione e revise',
        instructions: [
          'Implemente o elemento posicionado e confira que ele não esconde conteúdo ao rolar a página.',
          'Teste com zoom de 200% e corrija cortes e sobreposições.',
        ],
      },
    ],
    criteria: [
      { aspect: 'aplicacao', description: 'Não há !important nem atributos style.' },
      {
        aspect: 'aplicacao',
        description: 'Seletores de classe como base, sem seletores de id para estilizar.',
      },
      {
        aspect: 'correcao',
        description: 'O elemento posicionado não cobre conteúdo em nenhum ponto da rolagem.',
      },
      {
        aspect: 'correcao',
        description: 'Com zoom de 200%, nenhum texto fica cortado ou sobreposto.',
      },
      {
        aspect: 'organizacao',
        description:
          'O CSS está agrupado por partes da página, com comentários separando as seções.',
      },
      {
        aspect: 'justificativa',
        description:
          'Um texto curto descreve um conflito de cascata encontrado, como foi diagnosticado no DevTools e como foi resolvido.',
      },
    ],
    extraChallenges: [
      'Estilize uma tabela com linhas alternadas usando :nth-child.',
      'Limite a altura de um bloco de texto longo com overflow: auto e confira que ele continua rolável pelo teclado.',
    ],
  },

  'pagina-responsiva-de-apresentacao': {
    slug: 'pagina-responsiva-de-apresentacao',
    level: 'independente',
    context: [
      'Um pequeno negócio do seu bairro (uma padaria, uma oficina ou um ateliê) precisa de uma página de apresentação que funcione bem no celular, onde a maioria dos clientes vai abri-la.',
      'Você decide o conteúdo, o layout e a identidade visual a partir dos requisitos.',
    ],
    problem:
      'Construir uma página que se adapte de telas de 320 px a monitores largos, com layout em Flexbox e Grid, sem rolagem horizontal.',
    competencies: [
      'Planejar um layout mobile-first.',
      'Usar Flexbox para alinhar elementos em uma direção e Grid para organizar em duas.',
      'Escrever media queries a partir das necessidades do conteúdo.',
      'Organizar o CSS de um projeto inteiro.',
    ],
    prerequisiteLessons: [
      '1.3',
      '2.1',
      '2.3',
      '2.4',
      '3.1',
      '3.2',
      '3.4',
      '4.1',
      '4.2',
      '4.4',
      '5.1',
      '5.2',
      '5.3',
      '5.4',
      '5.5',
    ],
    functionalRequirements: [
      'A página tem cabeçalho com nome e navegação, uma seção de apresentação, uma grade de produtos ou serviços (pelo menos seis itens) e um rodapé com contato.',
      'Em telas estreitas, os itens da grade ficam em uma coluna; em telas largas, em várias.',
      'Não há rolagem horizontal em nenhuma largura entre 320 px e 1440 px.',
      'Imagens nunca ultrapassam a largura do contêiner.',
    ],
    steps: [
      {
        title: 'Planeje o layout',
        instructions: [
          'Esboce a página em duas larguras: celular e tela larga. Marque onde usará Flexbox e onde usará Grid.',
        ],
      },
      {
        title: 'Construa do menor para o maior',
        instructions: [
          'Escreva primeiro o CSS para telas pequenas e acrescente media queries com min-width quando o conteúdo pedir.',
        ],
      },
      {
        title: 'Teste e documente',
        instructions: [
          'Teste no modo de dispositivo do DevTools em 320, 375, 768, 1024 e 1440 px e registre o que corrigiu.',
          'Escreva um texto curto justificando os pontos de quebra escolhidos.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'responsividade',
        description: 'Sem rolagem horizontal em 320, 375, 768, 1024 e 1440 px.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Flexbox é usado em pelo menos um alinhamento em linha (por exemplo, a navegação) e Grid na grade de itens.',
      },
      {
        aspect: 'responsividade',
        description: 'O CSS base serve para telas pequenas, e as media queries usam min-width.',
      },
      {
        aspect: 'correcao',
        description: 'A meta viewport está presente e as imagens são flexíveis (max-width: 100%).',
      },
      {
        aspect: 'organizacao',
        description:
          'CSS organizado em seções (base, layout, componentes), com classes de nomes consistentes.',
      },
      {
        aspect: 'acessibilidade',
        description: 'Links da navegação têm foco visível, e o texto mantém contraste suficiente.',
      },
      {
        aspect: 'justificativa',
        description: 'Um texto curto explica cada ponto de quebra pelo comportamento do conteúdo.',
      },
    ],
    extraChallenges: [
      'Faça a grade se adaptar sem media query, com repeat(auto-fit, minmax(...)).',
      'Mantenha o cabeçalho visível durante a rolagem com position: sticky.',
      'Use tamanhos de fonte que cresçam levemente em telas largas, mantendo rem como base.',
    ],
  },

  // -----------------------------------------------------------
  // JavaScript Básico
  // -----------------------------------------------------------
  'jogo-de-adivinhacao': {
    slug: 'jogo-de-adivinhacao',
    level: 'guiado',
    context: [
      'Jogos simples são uma ótima forma de praticar lógica: as regras são claras, e o resultado de cada decisão do código aparece na hora.',
      'O jogo roda com prompt e alert, aprendidos no módulo 1; ainda não é preciso alterar a página.',
    ],
    problem:
      'Programar um jogo em que o computador sorteia um número de 1 a 100 e o jogador tenta adivinhá-lo, recebendo dicas de "maior" ou "menor" até acertar.',
    competencies: [
      'Descrever um algoritmo em português antes de codificar.',
      'Converter e validar a entrada do usuário.',
      'Combinar condicionais e laços de repetição.',
      'Usar contadores.',
    ],
    prerequisiteLessons: ['1.1', '1.3', '1.4', '2.1', '2.5', '3.1', '3.2', '3.4'],
    functionalRequirements: [
      'O programa sorteia um número inteiro de 1 a 100.',
      'A cada palpite, mostra se o número secreto é maior ou menor.',
      'Ao acertar, informa quantas tentativas foram usadas.',
      'Palpites vazios, não numéricos ou fora de 1 a 100 recebem uma mensagem e não contam como tentativa.',
      'Se o jogador cancelar o prompt, o jogo termina com uma mensagem de despedida.',
    ],
    steps: [
      {
        title: 'Escreva o algoritmo em português',
        instructions: [
          'Em um comentário no topo do arquivo, descreva os passos: sortear, pedir palpite, validar, comparar, repetir até acertar, informar o total.',
          'Identifique qual passo se repete: ele será o corpo do laço.',
        ],
      },
      {
        title: 'Prepare os arquivos e o sorteio',
        instructions: [
          'Crie index.html com um script "jogo.js" ligado ao final do body.',
          'Sorteie o número com const secreto = Math.floor(Math.random() * 100) + 1; (Math.random gera de 0 até quase 1; multiplicar por 100, arredondar para baixo e somar 1 resulta em 1 a 100).',
          'Durante o desenvolvimento, mostre o número no console para conseguir testar.',
        ],
      },
      {
        title: 'Monte o laço',
        instructions: [
          'Crie let tentativas = 0 e let acertou = false.',
          'Use while (!acertou) para repetir a pergunta.',
          'Dentro do laço, leia o palpite com prompt. Se o resultado for null (cancelou), mostre a despedida e use break.',
        ],
      },
      {
        title: 'Valide e compare',
        instructions: [
          'Converta o texto com Number(). Se Number.isNaN(palpite) for true, ou se o valor estiver fora de 1 a 100, mostre um aviso e use continue, sem somar tentativa.',
          'Some 1 a tentativas só depois da validação.',
          'Compare com if, else if e else: maior, menor ou acerto. No acerto, mude acertou para true.',
        ],
      },
      {
        title: 'Teste todos os caminhos',
        instructions: [
          'Teste: acerto na primeira tentativa, palpites maiores e menores, texto, campo vazio, 0, 101 e cancelar.',
          'Retire o console.log do número secreto antes de entregar.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'O número sorteado está sempre entre 1 e 100, e as dicas de maior e menor estão corretas.',
      },
      {
        aspect: 'resolucao',
        description:
          'Entradas vazias, não numéricas e fora do intervalo recebem aviso e não contam como tentativa.',
      },
      {
        aspect: 'correcao',
        description: 'Cancelar o prompt encerra o jogo sem erro no console.',
      },
      {
        aspect: 'aplicacao',
        description: 'O total de tentativas informado no acerto corresponde aos palpites válidos.',
      },
      {
        aspect: 'legibilidade',
        description:
          'Variáveis com nomes descritivos, const onde o valor não muda e indentação consistente.',
      },
      {
        aspect: 'justificativa',
        description: 'O algoritmo em português está no topo do arquivo e corresponde ao código.',
      },
    ],
    extraChallenges: [
      'Limite o jogo a 7 tentativas e revele o número quando elas acabarem.',
      'Pergunte, ao final, se o jogador quer jogar de novo, usando do...while.',
      'Explique por escrito por que 7 tentativas sempre bastam se o jogador dividir o intervalo ao meio a cada palpite.',
    ],
  },

  calculadora: {
    slug: 'calculadora',
    level: 'parcialmente-guiado',
    context: [
      'Uma calculadora parece simples, mas exige decisões: como organizar as operações, onde validar os dados e o que fazer com uma divisão por zero.',
      'A entrada e a saída usam prompt e alert. A versão com campos na página é um desafio adicional, para depois do módulo 5.',
    ],
    problem:
      'Construir uma calculadora das quatro operações, organizada em funções reutilizáveis, que nunca mostre um resultado incorreto ou sem sentido.',
    competencies: [
      'Decompor um programa em funções com parâmetros e retorno.',
      'Separar cálculo de entrada e saída de dados.',
      'Validar entradas e tratar casos especiais.',
      'Depurar com console e DevTools.',
    ],
    prerequisiteLessons: [
      '1.4',
      '1.5',
      '2.2',
      '2.5',
      '3.1',
      '3.3',
      '3.4',
      '4.1',
      '4.2',
      '4.3',
      '4.5',
    ],
    functionalRequirements: [
      'O usuário informa dois números e escolhe a operação: soma, subtração, multiplicação ou divisão.',
      'O resultado é exibido com a operação completa, como "8 ÷ 2 = 4".',
      'Valores inválidos e operações desconhecidas geram uma mensagem clara, sem calcular.',
      'A divisão por zero é informada como impossível, em vez de mostrar Infinity.',
    ],
    steps: [
      {
        title: 'Desenhe as funções',
        instructions: [
          'Liste as funções que o programa terá, com os parâmetros e o retorno de cada uma, antes de escrever o código.',
          'Separe as funções que calculam (sem prompt nem alert) das que conversam com o usuário.',
        ],
      },
      {
        title: 'Implemente e teste as funções de cálculo',
        instructions: [
          'Teste cada função no console com valores conhecidos antes de ligá-la à entrada do usuário.',
          'Decida onde tratar a divisão por zero e justifique.',
        ],
      },
      {
        title: 'Ligue a entrada e a saída',
        instructions: [
          'Leia os valores, valide, escolha a operação (switch é uma boa opção) e mostre o resultado.',
          'Registre uma sessão de depuração: um erro que apareceu, como você o encontrou (console ou ponto de parada) e como o corrigiu.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'As quatro operações produzem resultados corretos, incluindo números negativos e decimais.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Cada operação é uma função com parâmetros e return, sem prompt nem alert dentro dela.',
      },
      {
        aspect: 'resolucao',
        description:
          'Valores inválidos, operação desconhecida e divisão por zero geram mensagens específicas.',
      },
      {
        aspect: 'organizacao',
        description: 'Cálculo, validação e exibição estão em partes separadas do código.',
      },
      {
        aspect: 'legibilidade',
        description: 'Funções e variáveis com nomes que dizem o que fazem; sem código repetido.',
      },
      {
        aspect: 'justificativa',
        description:
          'O registro da sessão de depuração descreve o sintoma, a investigação e a correção.',
      },
    ],
    extraChallenges: [
      'Depois do módulo 5, troque prompt e alert por campos e um botão na página, reaproveitando as mesmas funções de cálculo.',
      'Acrescente a operação de potência e a de resto da divisão.',
      'Mostre resultados decimais com no máximo duas casas.',
    ],
  },

  'lista-de-compras-interativa': {
    slug: 'lista-de-compras-interativa',
    level: 'independente',
    context: [
      'Uma família quer uma lista de compras no navegador: acrescentar itens, marcar o que já foi comprado e não perder a lista ao fechar a página.',
      'Você recebe os requisitos e planeja os dados, as funções e a interação.',
    ],
    problem:
      'Construir uma lista de compras que guarde os itens como dados (array de objetos), mostre-os na página e salve o estado no navegador.',
    competencies: [
      'Representar dados com arrays e objetos.',
      'Selecionar e criar elementos do DOM com segurança.',
      'Responder a eventos e validar formulários.',
      'Salvar e ler dados com JSON e localStorage, tratando falhas.',
    ],
    prerequisiteLessons: [
      '1.3',
      '2.3',
      '3.1',
      '4.1',
      '4.2',
      '4.4',
      '4.5',
      '5.1',
      '5.2',
      '5.3',
      '5.4',
      '5.5',
      '5.6',
    ],
    functionalRequirements: [
      'Um formulário acrescenta itens com nome e quantidade.',
      'Nome vazio ou quantidade menor que 1 não é aceito, e uma mensagem explica o motivo perto do campo.',
      'Cada item pode ser marcado como comprado e removido.',
      'A página mostra quantos itens faltam comprar.',
      'Ao recarregar a página, a lista continua como estava; se os dados salvos estiverem corrompidos, a lista começa vazia, sem erro.',
    ],
    steps: [
      {
        title: 'Modele os dados',
        instructions: [
          'Defina o formato de um item (quais propriedades) e onde a lista fica guardada.',
          'Decida quais funções vão alterar os dados e qual vai desenhar a lista na página.',
        ],
      },
      {
        title: 'Construa a interação',
        instructions: [
          'Implemente acrescentar, marcar e remover, sempre alterando os dados e desenhando a lista de novo.',
          'Use textContent para mostrar textos digitados pelo usuário.',
        ],
      },
      {
        title: 'Persista e teste',
        instructions: [
          'Salve a lista em JSON no localStorage a cada alteração e leia ao abrir a página, com try...catch.',
          'Teste: lista vazia, itens com nomes longos, recarregar a página e um valor corrompido gravado à mão no DevTools.',
        ],
      },
    ],
    criteria: [
      {
        aspect: 'correcao',
        description:
          'Acrescentar, marcar, remover e a contagem de itens restantes funcionam sem erros no console.',
      },
      {
        aspect: 'aplicacao',
        description:
          'Os itens ficam em um array de objetos, e a página é desenhada a partir desses dados.',
      },
      {
        aspect: 'resolucao',
        description:
          'Dados inválidos no formulário são recusados com mensagem junto ao campo, e o envio não recarrega a página.',
      },
      {
        aspect: 'correcao',
        description:
          'A lista sobrevive ao recarregamento, e dados salvos corrompidos não quebram a página.',
      },
      {
        aspect: 'acessibilidade',
        description:
          'Campos com label, botões com texto que diz a ação ("Remover arroz") e uso completo pelo teclado.',
      },
      {
        aspect: 'organizacao',
        description:
          'Funções pequenas, cada uma com uma responsabilidade (dados, desenho, armazenamento).',
      },
      {
        aspect: 'legibilidade',
        description: 'Textos do usuário inseridos com textContent, não com innerHTML.',
      },
      {
        aspect: 'justificativa',
        description: 'Um texto curto explica o formato dos dados e a estratégia de salvamento.',
      },
    ],
    extraChallenges: [
      'Agrupe os itens por categoria (hortifrúti, limpeza, mercearia).',
      'Acrescente um botão "Limpar comprados" que remova todos os itens marcados.',
      'Permita editar a quantidade de um item já cadastrado.',
    ],
  },
};

/** Projetos independentes criados na Etapa 9 (planos completos, com rubrica). */
export const NEW_BASIC_PROJECTS: Readonly<Record<string, ProjectAcademicRecord>> = {
  'html-basico': {
    title: 'Página de inscrição em evento',
    goal: 'Integrar estrutura semântica, formulários com validação nativa e acessibilidade básica em uma página planejada pelo próprio aluno.',
    requirements: [
      'Estrutura semântica com header, main, footer e seções tituladas.',
      'Formulário com label em todos os campos e fieldset com legend nos grupos de opções.',
      'Tipos de campo e atributos de validação coerentes com os dados.',
      'Documento sem erros no validador do W3C.',
    ],
    deliverables: [
      'Arquivo HTML da página.',
      'Registro dos testes do formulário (dados vazios, inválidos e válidos).',
      'Texto curto com as decisões de estrutura e de tipos de campo.',
    ],
    estimatedHours: 4,
    rubric: [
      CRITERIA.semantica,
      CRITERIA.acessibilidade,
      {
        criterion: 'Formulário e validação nativa',
        levels: {
          'em-desenvolvimento':
            'Campos genéricos (todos type="text") ou obrigatórios sem required; algum campo sem rótulo.',
          adequado:
            'Tipo e validação adequados a cada dado, rótulos associados e grupos com fieldset e legend.',
          avancado:
            'Testes registrados mostram cada mensagem de validação, e as escolhas de tipo são justificadas.',
        },
      },
    ],
    brief: BASIC_PROJECT_BRIEFS['pagina-de-inscricao-em-evento'],
  },
  'css-basico': {
    title: 'Página responsiva de apresentação',
    goal: 'Planejar e construir uma página mobile-first com Flexbox, Grid e media queries, sem rolagem horizontal de 320 px a telas largas.',
    requirements: [
      'CSS base para telas pequenas e media queries com min-width.',
      'Flexbox em alinhamentos de uma direção e Grid na grade de itens.',
      'Meta viewport e imagens flexíveis.',
      'CSS externo, organizado em seções.',
    ],
    deliverables: [
      'Arquivos HTML e CSS da página.',
      'Registro dos testes nas larguras 320, 375, 768, 1024 e 1440 px.',
      'Texto curto justificando os pontos de quebra.',
    ],
    estimatedHours: 5,
    rubric: [
      CRITERIA.responsividade,
      CRITERIA.legibilidadeCss,
      {
        criterion: 'Escolha entre Flexbox e Grid',
        levels: {
          'em-desenvolvimento':
            'Layout montado com larguras fixas ou com a mesma técnica para todos os casos, sem critério.',
          adequado:
            'Flexbox nos alinhamentos de uma direção e Grid nas organizações em linhas e colunas.',
          avancado:
            'Cada escolha é justificada pelo comportamento do conteúdo, inclusive comparando alternativas.',
        },
      },
    ],
    brief: BASIC_PROJECT_BRIEFS['pagina-responsiva-de-apresentacao'],
  },
  'javascript-basico': {
    title: 'Lista de compras interativa',
    goal: 'Integrar arrays, objetos, DOM, eventos, validação e armazenamento local em uma aplicação planejada pelo próprio aluno.',
    requirements: [
      'Dados em array de objetos; a página é desenhada a partir dos dados.',
      'Eventos com addEventListener e validação do formulário com mensagens junto aos campos.',
      'Textos do usuário inseridos com textContent.',
      'Salvamento em JSON no localStorage, com leitura protegida por try...catch.',
    ],
    deliverables: [
      'Arquivos HTML, CSS e JavaScript.',
      'Registro dos testes (lista vazia, recarregamento, dado corrompido).',
      'Texto curto explicando o formato dos dados e a estratégia de salvamento.',
    ],
    estimatedHours: 6,
    rubric: [
      CRITERIA.legibilidadeJs,
      CRITERIA.tratamentoErros,
      {
        criterion: 'Dados e interface',
        levels: {
          'em-desenvolvimento':
            'O estado fica espalhado pelos elementos da página, e partes da lista se desencontram dos dados.',
          adequado:
            'Os dados ficam em um array de objetos, e a lista é redesenhada a partir deles a cada alteração.',
          avancado:
            'Funções de dados, desenho e armazenamento separadas e justificadas por escrito.',
        },
      },
    ],
    brief: BASIC_PROJECT_BRIEFS['lista-de-compras-interativa'],
  },
};
