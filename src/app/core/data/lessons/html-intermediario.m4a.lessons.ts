import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN } from './helpers';

// HTML Intermediário — Módulo 4: Metadados e SEO básico (aulas 4.1 a 4.3)

export const MODULE_4A: CourseLessonContent = {
  'o-head-em-detalhes': {
    introduction: [
      'O `head` não aparece na página, mas decide muito do que acontece com ela: como os caracteres são lidos, como a página se ajusta ao celular, o texto da aba e do resultado de busca, a imagem mostrada quando o link é compartilhado, o ícone, os estilos e os scripts. No HTML Básico (aula 2.3) você escreveu os metadados essenciais; nesta aula, o objetivo é organizar o `head` de uma página real e entender a função e a ordem de cada elemento.',
    ],
    objectives: [
      'Organizar os elementos do `head` em uma ordem que respeita as exigências do navegador',
      'Explicar a função de `meta`, `link`, `title`, `style` e `script` no `head`',
      'Configurar a URL canônica e as instruções para robôs de busca',
      'Identificar no DevTools os metadados que o navegador efetivamente leu',
    ],
    priorKnowledge: [
      '`charset`, `title`, `viewport` e o atributo `lang` (HTML Básico, aulas 2.2 e 2.3).',
      'Conectar CSS e JavaScript a uma página (CSS Básico, aula 1.3; JavaScript Básico, aula 1.3).',
    ],
    body: [
      { type: 'heading', text: 'Os tipos de elemento do `head`' },
      {
        type: 'list',
        items: [
          '`meta`: metadados em pares nome e valor (`name` e `content`), ou instruções ao navegador (`charset`, `http-equiv`).',
          '`title`: o título do documento, obrigatório e único.',
          '`link`: relação com outro recurso, definida por `rel`: folha de estilos, ícone, URL canônica, manifesto.',
          '`style` e `script`: estilos e scripts. Scripts no `head` usam `defer` para não bloquear a página (aula 5.3).',
          '`base`: muda a base de todos os endereços relativos. Raramente necessário e fonte de erros: evite.',
        ],
      },
      { type: 'heading', text: 'Um `head` completo, na ordem certa' },
      {
        type: 'code',
        sample: html(`
          <!DOCTYPE html>
          <html lang="pt-BR">
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Curso de Fotografia para Iniciantes | Escola Foco</title>
            <meta name="description" content="Aprenda a fotografar com o celular em 6 encontros presenciais no Recife. Turmas aos sábados, a partir de março.">
            <link rel="canonical" href="https://escolafoco.com.br/cursos/fotografia-iniciantes">

            <link rel="icon" href="/favicon.ico" sizes="32x32">
            <link rel="stylesheet" href="/css/site.css">
            <script src="/js/site.js" defer></script>

            <meta property="og:title" content="Curso de Fotografia para Iniciantes">
            <!-- demais metadados de compartilhamento: aula 4.3 -->
          </head>
        `),
        explanation: [
          '`charset` vem primeiro: a especificação exige que ele esteja nos primeiros 1024 bytes do documento. Se aparecer depois de textos com acento, o navegador pode já tê-los lido com a codificação errada.',
          '`viewport` logo em seguida, para que o layout seja calculado com a largura certa desde o início.',
          '`title` e `description` identificam a página; o `canonical` indica o endereço "oficial" dela.',
          'Depois, os recursos: ícone, CSS e scripts com `defer`. Por fim, os metadados de compartilhamento, que só interessam a quem lê o código-fonte, como os robôs das redes sociais.',
        ],
      },
      { type: 'heading', text: 'URL canônica' },
      {
        type: 'paragraph',
        text: 'A mesma página costuma ser acessível por vários endereços: com e sem `www`, com parâmetros de campanha (`?utm_source=...`), com e sem barra no final. Para os buscadores, esses endereços parecem páginas duplicadas. O `link rel="canonical"` informa qual é o endereço principal, aquele que deve aparecer nos resultados. Use sempre um endereço absoluto.',
      },
      { type: 'heading', text: 'Instruções para robôs: `meta name="robots"`' },
      {
        type: 'code',
        sample: html(`
          <!-- Página de confirmação de inscrição: não deve aparecer na busca -->
          <meta name="robots" content="noindex">
        `),
        explanation: [
          '`noindex` pede que a página não apareça nos resultados; `nofollow` pede que os links dela não sejam seguidos.',
          'Sem a meta tag, o padrão é indexar e seguir. Não é preciso escrever `content="index, follow"`.',
          'É um pedido, não uma proteção: páginas privadas precisam de autenticação, porque qualquer pessoa com o endereço consegue abri-las.',
        ],
      },
      {
        type: 'comparison',
        title: 'Início do `head` de uma página com acentos no título',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <head>
                <title>Programação e Educação</title>
                <link rel="stylesheet" href="site.css">
                <script src="app.js"></script>
                <meta charset="utf-8">
              </head>
            `),
            comment:
              'O `charset` vem depois do título com acentos, e o script sem `defer` bloqueia a leitura da página até ser baixado e executado. Não há `viewport`: no celular, a página aparece reduzida.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>Programação e Educação</title>
                <link rel="stylesheet" href="site.css">
                <script src="app.js" defer></script>
              </head>
            `),
            comment:
              'Codificação e viewport primeiro, script sem bloquear. O título, porém, é genérico, e não há descrição.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>Oficinas de programação para professores | Rede Saber</title>
                <meta name="description" content="Oficinas gratuitas de 4 horas para professores do ensino médio usarem programação em sala de aula.">
                <link rel="canonical" href="https://redesaber.org.br/oficinas">
                <link rel="stylesheet" href="site.css">
                <script src="app.js" defer></script>
              </head>
            `),
            comment:
              'A mesma ordem correta, com título específico, descrição útil e endereço canônico definido.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Auditando o `head` de sites reais',
        steps: [
          'Abra três sites que você usa (um de notícias, uma loja e um site de governo) e veja o código-fonte com Ctrl+U (Cmd+Option+U no macOS).',
          'Para cada um, anote: a posição do `charset`, se há `viewport`, `description` e `canonical`, e quantos scripts estão no `head` sem `defer` ou `async`.',
          'No laboratório, escreva o `head` completo de uma página de "Sobre nós" de uma organização fictícia, na ordem desta aula.',
        ],
        sample: html(`
          <!DOCTYPE html>
          <html lang="pt-BR">
          <head>
            <!-- escreva o head completo aqui -->
          </head>
          <body>
            <h1>Sobre nós</h1>
          </body>
          </html>
        `),
        expected:
          'Os sites grandes costumam ter `charset` no início, `viewport`, `description` e `canonical`; vários ainda carregam scripts bloqueantes. O seu `head` começa com `charset` e `viewport` e tem título, descrição e canônico específicos da página.',
        hint: 'Use Ctrl+F no código-fonte para procurar `canonical` e `description`.',
      },
    ],
    mistakes: [
      {
        title: '`charset` depois de conteúdo com acentos',
        description:
          'O navegador pode interpretar os primeiros caracteres com a codificação errada. Ele deve ser o primeiro elemento do `head`.',
      },
      {
        title: '`noindex` para "esconder" páginas',
        description:
          '`robots` só orienta buscadores. Conteúdo privado precisa de autenticação no servidor.',
      },
      {
        title: '`canonical` com endereço relativo',
        description:
          'Use o endereço absoluto, com protocolo e domínio, para evitar interpretações diferentes.',
      },
    ],
    reflection: [
      {
        question:
          'Por que a ordem dos elementos no `head` importa, se nada dele aparece na página?',
        answer:
          'Porque o navegador lê o documento em sequência e toma decisões no caminho: a codificação precisa ser conhecida antes de ler texto, a largura antes de montar o layout, e scripts sem `defer` interrompem a leitura. A ordem afeta a correção e a velocidade.',
      },
      {
        question:
          'Que problema a URL canônica resolve para um site que usa links com parâmetros de campanha?',
        answer:
          'Cada parâmetro gera um endereço diferente para a mesma página. Sem a canônica, os buscadores podem tratar as versões como duplicadas e dividir a relevância entre elas; com ela, todas apontam para o endereço principal.',
      },
    ],
    summary: [
      '`charset` deve ser o primeiro elemento do `head`, seguido do `viewport`.',
      '`title` e `meta description` identificam a página; `link rel="canonical"` define seu endereço principal.',
      '`meta name="robots"` orienta buscadores, mas não protege conteúdo.',
      'Recursos (ícones, CSS e scripts com `defer`) vêm depois dos metadados essenciais.',
    ],
    glossary: [
      {
        term: 'Metadado',
        definition:
          'Informação sobre o documento, lida por navegadores, buscadores e outros programas.',
      },
      {
        term: 'URL canônica',
        definition:
          'Endereço principal de uma página com várias versões, indicado com `link rel="canonical"`.',
      },
      {
        term: 'Indexação',
        definition:
          'Inclusão de uma página no índice de um buscador, que permite que ela apareça nos resultados.',
      },
      {
        term: 'Robô (crawler)',
        definition: 'Programa que percorre páginas para indexá-las ou gerar pré-visualizações.',
      },
    ],
    nextStep:
      'Dois elementos do `head` aparecem diretamente para as pessoas: o título e a descrição, exibidos nos resultados de busca. A próxima aula trata de como escrevê-los.',
    selfCheck: [
      {
        question: 'Qual deve ser o primeiro elemento do `head`?',
        answer: '`<meta charset="utf-8">`.',
      },
      {
        question: 'Como pedir que uma página não apareça nos resultados de busca?',
        answer: 'Com `<meta name="robots" content="noindex">`.',
      },
      {
        question: 'Para que serve `link rel="canonical"`?',
        answer: 'Para indicar o endereço principal de uma página acessível por vários endereços.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: "What's in the head? Web page metadata",
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Webpage_metadata`,
      },
      {
        title: '<meta>: The metadata element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/meta`,
      },
      {
        title: 'How to specify a canonical URL',
        source: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
      },
    ],
  },

  'title-e-meta-description': {
    introduction: [
      'O título é a primeira coisa que alguém lê sobre a sua página: na aba do navegador, nos favoritos, no histórico e, principalmente, no resultado de busca, onde ele compete com outros nove resultados pelo clique. A descrição costuma aparecer logo abaixo. Escrever bem esses dois textos não é um truque de SEO: é dizer com clareza o que a página oferece.',
      'Nesta aula você vai escrever títulos e descrições específicos para cada página, com critérios de tamanho e estrutura, e entender o que os buscadores fazem com eles.',
    ],
    objectives: [
      'Escrever títulos únicos e específicos, com o assunto da página antes do nome do site',
      'Escrever descrições que resumem o conteúdo e ajudam a decidir o clique',
      'Avaliar títulos e descrições quanto a clareza, tamanho e repetição',
      'Explicar por que os buscadores podem reescrever títulos e descrições',
    ],
    priorKnowledge: ['Elementos do `head` e sua ordem (aula 4.1).'],
    body: [
      { type: 'heading', text: 'Onde o título aparece' },
      {
        type: 'list',
        items: [
          'Na aba do navegador, onde só os primeiros caracteres cabem quando há várias abas.',
          'Em favoritos e no histórico.',
          'No resultado de busca, como o link em destaque.',
          'Na primeira coisa que o leitor de tela anuncia ao abrir a página.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Por isso o título precisa funcionar **cortado**: comece pelo assunto específico da página e termine com o nome do site. "Contato | Clínica Vida" ajuda quem tem dez abas abertas; "Clínica Vida | Contato" mostra só "Clínica Vida" em todas as abas do site.',
      },
      { type: 'heading', text: 'Critérios para o título' },
      {
        type: 'list',
        items: [
          '**Único**: cada página tem o seu. Títulos iguais em várias páginas impedem distinguir os resultados.',
          '**Específico**: descreve o conteúdo daquela página, não do site todo.',
          '**Curto**: os buscadores cortam títulos longos (o Google mede pela largura em pixels, o que dá em torno de 50 a 60 caracteres). Coloque o essencial no início.',
          '**Natural**: escrito para pessoas. Repetir palavras-chave ("Curso de inglês, inglês online, aprender inglês") é considerado spam pelos buscadores.',
        ],
      },
      { type: 'heading', text: 'A meta description' },
      {
        type: 'code',
        sample: html(`
          <title>Inscrições para o vestibular 2027 | Faculdade Horizonte</title>
          <meta name="description"
                content="Inscrições abertas até 15 de outubro. Veja cursos, taxa de inscrição, documentos necessários e o calendário das provas.">
        `),
        explanation: [
          'A descrição resume a página em uma ou duas frases, em torno de 150 caracteres, que é o que costuma caber no resultado.',
          'Ela não é usada pelo Google para classificar a página, mas influencia a decisão de clicar: diz o que a pessoa vai encontrar.',
          'Cada página precisa da sua descrição. Uma descrição genérica repetida em todo o site é pior do que nenhuma.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Os buscadores podem reescrever',
        text: 'O Google usa o `title` na maioria dos casos, mas pode substituí-lo por um título da página (como o `h1`) quando o original é vago, longo demais ou repetido. A descrição é substituída com mais frequência, por trechos do conteúdo que respondem melhor à busca feita. Títulos e descrições claros e coerentes com o conteúdo são os que tendem a ser mantidos.',
      },
      {
        type: 'comparison',
        title: 'Título e descrição da página de um produto',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <title>Loja Aurora - A melhor loja - Produtos - Mochilas - Mochila</title>
              <meta name="description" content="Loja Aurora. A melhor loja do Brasil.">
            `),
            comment:
              'Título longo, com repetições e o nome da loja primeiro: cortado, não diz qual é o produto. A descrição é genérica e serviria a qualquer página do site.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <title>Mochila para notebook 15 polegadas | Loja Aurora</title>
              <meta name="description" content="Mochila para notebook de até 15 polegadas.">
            `),
            comment:
              'Título específico, com o produto primeiro. A descrição apenas repete o título e não ajuda a decidir.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <title>Mochila impermeável para notebook 15" | Loja Aurora</title>
              <meta name="description" content="Mochila impermeável com compartimento acolchoado para notebook de até 15 polegadas, alça peitoral e 25 litros. Frete grátis para o Nordeste.">
            `),
            comment:
              'O título traz o diferencial do produto, e a descrição informa o que pesa na escolha: proteção, capacidade e frete.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Títulos e descrições de um site institucional',
        steps: [
          'Escolha uma organização (real ou fictícia) e liste quatro páginas: Início, Sobre, Serviços e Contato.',
          'Escreva o `title` e a `meta description` de cada página, seguindo os critérios da aula.',
          'Verifique se todos os títulos são diferentes e se continuam compreensíveis cortados em 30 caracteres.',
          'Pesquise o nome de uma organização conhecida no seu buscador e compare os títulos e descrições exibidos com o código-fonte das páginas.',
        ],
        expected:
          'Quatro títulos únicos, com o assunto antes do nome da organização, e quatro descrições específicas de cerca de 150 caracteres. Na comparação, é comum encontrar descrições reescritas pelo buscador.',
        hint: 'Na página inicial, o nome da organização pode vir primeiro, seguido do que ela faz: "Clínica Vida | Fisioterapia e pilates em Natal".',
      },
    ],
    mistakes: [
      {
        title: 'O mesmo título em todas as páginas',
        description:
          'Abas, favoritos e resultados ficam iguais. Cada página precisa de um título que a identifique.',
      },
      {
        title: 'Nome do site no início',
        description:
          'Com o título cortado, só o nome do site aparece. Comece pelo assunto da página.',
      },
      {
        title: 'Repetir palavras-chave',
        description:
          'Listas de palavras repetidas prejudicam a leitura e são tratadas como spam pelos buscadores.',
      },
    ],
    reflection: [
      {
        question: 'Por que um bom título beneficia quem usa leitor de tela?',
        answer:
          'Porque é a primeira informação anunciada ao abrir a página ou mudar de aba. Um título específico confirma que a pessoa chegou ao lugar certo sem precisar explorar o conteúdo.',
      },
      {
        question: 'Se a descrição não influencia a classificação, por que vale a pena escrevê-la?',
        answer:
          'Porque ela influencia a decisão de clicar. Uma descrição que diz exatamente o que a página oferece atrai as pessoas certas e evita cliques de quem não encontraria o que procura.',
      },
    ],
    summary: [
      'O título aparece em abas, favoritos, histórico, resultados de busca e é anunciado por leitores de tela.',
      'Escreva títulos únicos e específicos, com o assunto antes do nome do site.',
      'A descrição resume a página em cerca de 150 caracteres e ajuda a decidir o clique.',
      'Buscadores podem reescrever títulos vagos e descrições genéricas.',
    ],
    glossary: [
      {
        term: 'Resultado de busca (snippet)',
        definition: 'Bloco que representa uma página na busca: título, endereço e descrição.',
      },
      {
        term: 'Meta description',
        definition: 'Resumo da página no `head`, usado como sugestão de descrição nos resultados.',
      },
      {
        term: 'Palavra-chave',
        definition: 'Termo que as pessoas usam para buscar um assunto.',
      },
    ],
    nextStep:
      'Quando o link é compartilhado em uma rede social ou aplicativo de mensagens, outros metadados entram em cena. A próxima aula trata do Open Graph.',
    selfCheck: [
      {
        question:
          'Qual título funciona melhor cortado: "Ateliê Lua | Aulas de cerâmica" ou "Aulas de cerâmica | Ateliê Lua"?',
        answer: '"Aulas de cerâmica | Ateliê Lua", porque o assunto da página aparece primeiro.',
      },
      {
        question: 'A meta description é usada pelo Google para classificar páginas?',
        answer: 'Não. Ela influencia o clique, não a classificação.',
      },
      {
        question: 'O que pode acontecer com um título vago ou repetido em vários resultados?',
        answer: 'O buscador pode substituí-lo por outro texto da página, como o `h1`.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'Influencing your title links in search results',
        source: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/title-link',
      },
      {
        title: 'Control your snippets in search results',
        source: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/snippet',
      },
      {
        title: '<title>: The Document Title element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/title`,
      },
    ],
  },

  'open-graph-e-pre-visualizacao-em-redes-sociais': {
    introduction: [
      'Quando um link é colado em um aplicativo de mensagens ou em uma rede social, aparece um cartão com imagem, título e descrição. Esse cartão não é montado olhando a página como uma pessoa olharia: um robô baixa o HTML e lê metadados específicos, definidos pelo protocolo **Open Graph**. Sem eles, o cartão pode sair sem imagem ou com a primeira imagem encontrada, às vezes um ícone qualquer.',
      'Nesta aula você vai configurar os metadados Open Graph essenciais, preparar a imagem de compartilhamento e conferir o resultado com as ferramentas das plataformas.',
    ],
    objectives: [
      'Configurar os metadados `og:title`, `og:description`, `og:image`, `og:url` e `og:type`',
      'Criar uma imagem de compartilhamento com dimensões e endereço adequados',
      'Diferenciar os metadados de busca dos metadados de compartilhamento',
      'Verificar a pré-visualização com as ferramentas de depuração das plataformas',
    ],
    priorKnowledge: ['`title` e `meta description` (aula 4.2).'],
    body: [
      { type: 'heading', text: 'Os metadados essenciais' },
      {
        type: 'code',
        sample: html(`
          <meta property="og:type" content="website">
          <meta property="og:url" content="https://escolafoco.com.br/cursos/fotografia-iniciantes">
          <meta property="og:title" content="Curso de Fotografia para Iniciantes">
          <meta property="og:description" content="6 encontros aos sábados para aprender a fotografar com o celular.">
          <meta property="og:image" content="https://escolafoco.com.br/img/compartilhar/fotografia.jpg">
          <meta property="og:image:alt" content="Pessoa fotografando uma flor com o celular.">
          <meta property="og:site_name" content="Escola Foco">
          <meta property="og:locale" content="pt_BR">
        `),
        explanation: [
          'O Open Graph usa o atributo `property`, e não `name`, como as outras meta tags.',
          '`og:url` e `og:image` precisam de endereços **absolutos**: o robô não sabe resolver caminhos relativos a partir do contexto em que o link foi colado.',
          '`og:title` pode ser diferente do `title`: sem o nome do site no fim, porque o cartão já mostra o domínio ou `og:site_name`.',
          '`og:type` usa `website` para páginas comuns e `article` para notícias e posts.',
          '`og:image:alt` é o texto alternativo da imagem do cartão, usado por algumas plataformas.',
        ],
      },
      { type: 'heading', text: 'A imagem de compartilhamento' },
      {
        type: 'list',
        items: [
          'Proporção próxima de 1,91:1; o tamanho de **1200 × 630 pixels** é o mais aceito entre as plataformas.',
          'Texto importante no centro: cada plataforma corta as bordas de um jeito.',
          'Arquivo em JPEG ou PNG, de preferência com menos de 1 MB, servido por `https`.',
          'Uma imagem própria para cada página importante. A logomarca sozinha em todos os cartões não diz nada sobre o conteúdo.',
        ],
      },
      { type: 'heading', text: 'Outras plataformas' },
      {
        type: 'paragraph',
        text: 'A maioria das plataformas lê o Open Graph. O X (antigo Twitter) também tem metadados próprios, com prefixo `twitter:`; quando eles faltam, usa os equivalentes do Open Graph. O único que costuma valer a pena acrescentar é o tipo de cartão: `<meta name="twitter:card" content="summary_large_image">`, para exibir a imagem grande.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Robôs não executam o seu JavaScript',
        text: 'Os robôs de pré-visualização leem o HTML entregue pelo servidor e, em geral, não executam scripts. Metadados inseridos por JavaScript depois do carregamento não aparecem no cartão.',
      },
      { type: 'heading', text: 'Conferindo e atualizando o cartão' },
      {
        type: 'paragraph',
        text: 'As plataformas guardam o cartão em cache por dias. Depois de corrigir os metadados, use as ferramentas de depuração (o Sharing Debugger da Meta, o Post Inspector do LinkedIn) para ver o que o robô leu, identificar erros, como imagem inacessível, e pedir uma nova leitura.',
      },
      {
        type: 'comparison',
        title: 'Metadados de compartilhamento de um artigo',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <meta name="og:title" content="Artigo">
              <meta name="og:image" content="img/capa.jpg">
            `),
            comment:
              'Usa `name` no lugar de `property`, o título é genérico e a imagem tem endereço relativo: em muitas plataformas, o cartão sai sem imagem.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <meta property="og:title" content="Como escolher a primeira linguagem de programação">
              <meta property="og:description" content="Critérios práticos para decidir por onde começar.">
              <meta property="og:image" content="https://blog.exemplo.com/img/capa-linguagens.jpg">
            `),
            comment:
              'Título, descrição e imagem corretos. Faltam o endereço canônico do cartão, o tipo e o texto alternativo da imagem.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <meta property="og:type" content="article">
              <meta property="og:url" content="https://blog.exemplo.com/primeira-linguagem">
              <meta property="og:title" content="Como escolher a primeira linguagem de programação">
              <meta property="og:description" content="Critérios práticos para decidir por onde começar, com exemplos de projetos para cada linguagem.">
              <meta property="og:image" content="https://blog.exemplo.com/img/capa-linguagens-1200x630.jpg">
              <meta property="og:image:alt" content="Logotipos de linguagens de programação dispostos em círculo.">
              <meta name="twitter:card" content="summary_large_image">
            `),
            comment:
              'O cartão aponta para o endereço oficial, é identificado como artigo, usa uma imagem no tamanho recomendado com texto alternativo e pede o cartão grande no X.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'O cartão da sua página',
        steps: [
          'Escolha a página de um projeto seu ou da aula anterior e escreva os metadados Open Graph essenciais.',
          'Crie uma imagem de 1200 × 630 pixels em um editor gratuito, com o título da página em letras grandes no centro.',
          'Se a página estiver publicada (por exemplo, no GitHub Pages), cole o link na ferramenta de depuração de uma plataforma e confira o cartão.',
          'Se não estiver publicada, revise o código: `property` em todas as tags `og:`, endereços absolutos e imagem no tamanho certo.',
        ],
        expected:
          'O cartão exibe a imagem, o título e a descrição definidos. A ferramenta de depuração não aponta avisos de propriedades obrigatórias ausentes.',
        hint: 'Ferramentas de depuração só acessam páginas publicadas na internet: um arquivo no seu computador não pode ser lido por elas.',
      },
    ],
    mistakes: [
      {
        title: '`name` em vez de `property`',
        description:
          'As tags do Open Graph usam `property`. Com `name`, várias plataformas as ignoram.',
      },
      {
        title: 'Imagem com endereço relativo',
        description: 'O robô não resolve `img/capa.jpg`. Use o endereço completo, com `https`.',
      },
      {
        title: 'Metadados inseridos por JavaScript',
        description:
          'Os robôs de pré-visualização geralmente não executam scripts. Os metadados precisam estar no HTML entregue pelo servidor.',
      },
    ],
    reflection: [
      {
        question: 'Por que o `og:title` pode ser diferente do `title`?',
        answer:
          'Porque são lidos em contextos diferentes. O `title` precisa identificar a página em abas e resultados e costuma terminar com o nome do site; no cartão, o domínio ou o nome do site já aparece, e o título pode ser mais direto.',
      },
      {
        question:
          'Que vantagem uma imagem de compartilhamento própria tem sobre a logomarca do site?',
        answer:
          'Ela comunica o conteúdo daquela página e se destaca entre outros cartões. A logomarca repetida em todos os links não ajuda a pessoa a decidir se o conteúdo interessa.',
      },
    ],
    summary: [
      'O Open Graph define os metadados lidos para montar cartões de links compartilhados.',
      'Use `property` e endereços absolutos em `og:url` e `og:image`.',
      'A imagem de 1200 × 630 pixels, com o essencial no centro, é aceita pela maioria das plataformas.',
      'Os metadados precisam estar no HTML do servidor; ferramentas de depuração mostram o que foi lido.',
    ],
    glossary: [
      {
        term: 'Open Graph',
        definition:
          'Protocolo de metadados que descreve como uma página aparece ao ser compartilhada.',
      },
      {
        term: 'Cartão de pré-visualização',
        definition: 'Bloco com imagem, título e descrição exibido quando um link é compartilhado.',
      },
      {
        term: 'Cache',
        definition: 'Cópia guardada de um conteúdo para evitar buscá-lo de novo.',
      },
    ],
    nextStep:
      'Outro elemento visual definido no `head` aparece em abas, favoritos e na tela inicial do celular. A próxima aula trata do favicon e dos ícones do site.',
    selfCheck: [
      {
        question: 'Qual atributo as tags do Open Graph usam para o nome da propriedade?',
        answer: '`property`.',
      },
      {
        question: 'Que tamanho de imagem é o mais aceito para `og:image`?',
        answer: '1200 × 630 pixels.',
      },
      {
        question: 'Por que um cartão pode continuar mostrando a imagem antiga depois da correção?',
        answer:
          'Porque a plataforma guarda o cartão em cache. A ferramenta de depuração permite pedir uma nova leitura.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'The Open Graph protocol',
        source: 'ogp.me',
        url: 'https://ogp.me/',
      },
      {
        title: "What's in the head? Web page metadata",
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Webpage_metadata`,
      },
    ],
  },
};
