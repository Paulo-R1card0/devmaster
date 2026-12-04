import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Intermediário — Módulo 1: HTML semântico

export const CONTENT: CourseLessonContent = {
  'por-que-a-semantica-importa': {
    introduction: [
      'No curso básico você aprendeu a montar páginas que funcionam. Agora o objetivo é montar páginas que **comunicam** bem: não apenas para quem as vê, mas também para leitores de tela, mecanismos de busca, extensões de navegador e para outros desenvolvedores que vão manter o seu código.',
      'Semântica é a escolha de elementos pelo **significado** do conteúdo, e não pela aparência. Nesta aula você vai entender por que essa escolha faz diferença concreta e como reconhecer um HTML pouco semântico.',
    ],
    objectives: [
      'Definir HTML semântico e diferenciá-lo de marcação genérica',
      'Explicar como a semântica afeta acessibilidade, SEO e manutenção',
      'Reconhecer o problema da "sopa de divs"',
      'Entender que o navegador oferece comportamentos nativos a elementos semânticos',
    ],
    body: [
      { type: 'heading', text: 'O que muda quando escolhemos a tag certa' },
      {
        type: 'paragraph',
        text: 'Visualmente, uma `<div>` estilizada pode ficar idêntica a um `<button>`, e um `<span>` grande pode parecer um `<h2>`. A diferença está no que o navegador **sabe** sobre o elemento. Elementos genéricos como `<div>` e `<span>` não dizem nada sobre o conteúdo. Elementos semânticos carregam um papel: título, navegação, artigo, botão, lista.',
      },
      {
        type: 'paragraph',
        text: 'Compare dois trechos que exibem o mesmo menu na tela:',
      },
      {
        type: 'code',
        sample: html(
          `
          <!-- Genérico: nenhum elemento descreve o que é -->
          <div class="menu">
            <div class="item" onclick="location.href='/cursos'">Cursos</div>
            <div class="item" onclick="location.href='/trilhas'">Trilhas</div>
          </div>

          <!-- Semântico: navegação com uma lista de links -->
          <nav aria-label="Principal">
            <ul>
              <li><a href="/cursos">Cursos</a></li>
              <li><a href="/trilhas">Trilhas</a></li>
            </ul>
          </nav>
          `,
        ),
        explanation: [
          'No primeiro trecho, os "itens" não recebem foco pelo teclado, não aparecem como links para leitores de tela e não podem ser abertos em nova aba.',
          'No segundo, `<nav>` identifica uma região de navegação, `<ul>` informa quantos itens existem e `<a>` traz de graça foco, ativação com Enter, menu de contexto e histórico.',
          '`aria-label` dá um nome à navegação, útil quando a página tem mais de uma. Você verá ARIA em detalhes no curso avançado.',
        ],
      },
      { type: 'heading', text: 'Quem se beneficia da semântica' },
      {
        type: 'list',
        items: [
          '**Pessoas que usam tecnologias assistivas.** Leitores de tela permitem pular de título em título, listar todos os links ou ir direto ao conteúdo principal. Isso só funciona se a página usar `<h1>`–`<h6>`, `<a>` e `<main>` corretamente.',
          '**Mecanismos de busca.** Robôs de indexação usam a estrutura para entender o que é o assunto principal, o que é menu e o que é rodapé.',
          '**Recursos do navegador.** O modo de leitura, a tradução automática e o preenchimento de formulários dependem de marcação significativa.',
          '**Quem mantém o código.** Ler `<article>` e `<footer>` é muito mais rápido do que decifrar dezenas de `<div class="wrapper-inner-2">`.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'A primeira regra',
        text: 'Se existe um elemento HTML nativo com o significado e o comportamento de que você precisa, use-o, em vez de recriar esse comportamento com `<div>`, CSS e JavaScript.',
      },
      { type: 'heading', text: 'A "sopa de divs"' },
      {
        type: 'paragraph',
        text: 'O nome descreve páginas construídas quase só com `<div>` e `<span>`. Elas funcionam visualmente, mas têm três custos: exigem JavaScript extra para comportamentos que o HTML já oferece, ficam inacessíveis e são difíceis de manter. `<div>` não é proibida: ela continua sendo a escolha certa para agrupar elementos **apenas para estilização**, quando não existe significado a expressar.',
      },
      {
        type: 'example',
        title: 'Descobrindo a estrutura que o navegador enxerga',
        text: 'Abra uma página qualquer, pressione `F12` e procure no painel **Elements** a aba **Accessibility** (no Chrome, ela fica ao lado de Styles). Selecione um botão ou link e observe o **role** e o **name** calculados. Repita com uma `<div>` clicável: o role aparece como genérico, sem nome acessível útil.',
        explanation: [
          'Essa é a mesma informação que um leitor de tela recebe.',
          'Use esse painel sempre que tiver dúvida se um elemento está sendo reconhecido corretamente.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Uma forma rápida de avaliar a semântica de uma página é desativar o CSS. Se o conteúdo continua compreensível, com títulos, listas e links reconhecíveis, a estrutura está boa.',
      },
    ],
    mistakes: [
      {
        title: 'Escolher o título pelo tamanho da fonte',
        description:
          'Usar `<h4>` porque "o `<h2>` é grande demais" quebra a hierarquia que leitores de tela usam para navegar. Escolha o nível pelo lugar na estrutura e ajuste o tamanho com CSS.',
      },
      {
        title: 'Criar botões com `<div>`',
        description:
          'Uma `<div onclick>` não recebe foco pelo teclado nem responde a Enter e Espaço. Para ações, use `<button>`; para navegar até outro endereço, use `<a href>`.',
        sample: html(
          `<!-- Evite -->\n<div class="btn" onclick="salvar()">Salvar</div>\n\n<!-- Prefira -->\n<button type="button" onclick="salvar()">Salvar</button>`,
        ),
      },
      {
        title: 'Achar que semântica é só para SEO',
        description:
          'Os efeitos mais imediatos da semântica estão na acessibilidade e na manutenção. Uma página bem estruturada pode ser usada por mais pessoas e é mais fácil de evoluir.',
      },
    ],
    summary: [
      'HTML semântico escolhe elementos pelo significado do conteúdo, não pela aparência.',
      'Elementos semânticos informam o papel do conteúdo a navegadores, leitores de tela e buscadores.',
      'Elementos nativos como `<button>`, `<a>` e `<nav>` já trazem comportamento e acessibilidade.',
      '`<div>` e `<span>` continuam úteis para agrupar elementos apenas por questões de estilo.',
    ],
    references: [
      {
        title: 'Semantics in HTML',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Glossary/Semantics`,
      },
      {
        title: 'Semantic HTML',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/html/semantic-html',
      },
    ],
  },

  'elementos-de-estrutura-header-nav-main-e-footer': {
    introduction: [
      'Quase todo site segue o mesmo desenho: um cabeçalho com logotipo e menu, uma área de conteúdo principal e um rodapé. O HTML tem elementos específicos para cada uma dessas regiões, e usá-los cria **pontos de referência** (landmarks) que permitem a qualquer pessoa entender e navegar pela página rapidamente.',
      'Nesta aula você vai aprender quando usar `<header>`, `<nav>`, `<main>` e `<footer>`, e quais regras evitam os erros mais comuns.',
    ],
    objectives: [
      'Montar o layout geral de uma página com `<header>`, `<nav>`, `<main>` e `<footer>`',
      'Aplicar a regra de um único `<main>` visível por página',
      'Decidir quais grupos de links merecem um `<nav>`',
      'Entender o papel desses elementos como pontos de referência',
    ],
    body: [
      { type: 'heading', text: 'O esqueleto de uma página' },
      {
        type: 'code',
        sample: html(
          `
          <body>
            <header>
              <a href="/"><img src="logo.svg" alt="DevMaster"></a>
              <nav aria-label="Principal">
                <ul>
                  <li><a href="/cursos">Cursos</a></li>
                  <li><a href="/trilhas">Trilhas</a></li>
                  <li><a href="/sobre">Sobre</a></li>
                </ul>
              </nav>
            </header>

            <main>
              <h1>Cursos de Front-end</h1>
              <p>Aprenda HTML, CSS e JavaScript do básico ao avançado.</p>
            </main>

            <footer>
              <p>© 2026 DevMaster</p>
              <a href="/contato">Contato</a>
            </footer>
          </body>
          `,
          'index.html',
        ),
        explanation: [
          '`<header>` agrupa o conteúdo introdutório: logotipo, título do site, busca e navegação principal.',
          '`<nav>` marca um bloco de **links de navegação importantes**. Os links ficam em uma lista para que o leitor de tela anuncie "lista com 3 itens".',
          '`<main>` envolve o conteúdo central e exclusivo da página, aquilo que muda de uma página para outra.',
          '`<footer>` reúne informações de encerramento: direitos autorais, contato, links secundários.',
        ],
      },
      { type: 'heading', text: 'Regras do `<main>`' },
      {
        type: 'list',
        items: [
          'Deve haver **apenas um** `<main>` visível por página.',
          'Ele não deve ficar dentro de `<header>`, `<footer>`, `<nav>`, `<article>` ou `<aside>`.',
          'Não coloque nele conteúdo que se repete em todas as páginas, como o menu ou o rodapé.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Link para pular a navegação',
        text: 'Com um `<main id="conteudo">`, você pode adicionar no início da página um link `<a href="#conteudo">Pular para o conteúdo</a>`. Quem navega pelo teclado evita passar por todos os itens do menu em cada página. O DevMaster usa esse recurso.',
      },
      { type: 'heading', text: '`<header>` e `<footer>` não são só da página' },
      {
        type: 'paragraph',
        text: 'Esses dois elementos representam o cabeçalho e o rodapé **do conteúdo em que estão**. No `<body>`, são o cabeçalho e o rodapé do site. Dentro de um `<article>`, por exemplo, são o cabeçalho e o rodapé daquele artigo:',
      },
      {
        type: 'code',
        sample: html(
          `
          <article>
            <header>
              <h2>Novidades do curso de CSS</h2>
              <p>Publicado em <time datetime="2026-03-10">10 de março de 2026</time></p>
            </header>
            <p>O módulo de Grid ganhou três novas aulas...</p>
            <footer>
              <p>Escrito pela equipe DevMaster</p>
            </footer>
          </article>
          `,
        ),
        explanation: [
          'Aqui, `<header>` e `<footer>` pertencem ao artigo, não ao site.',
          'Uma página pode ter vários `<header>` e `<footer>`, desde que cada um faça sentido no seu contexto.',
        ],
      },
      { type: 'heading', text: 'Quando usar `<nav>`' },
      {
        type: 'paragraph',
        text: '`<nav>` é para **blocos principais de navegação**: o menu do site, um sumário da página, a paginação de resultados, a trilha de navegação (breadcrumb). Nem todo grupo de links precisa dele. Os links legais no rodapé, por exemplo, podem ficar só no `<footer>`. Quando houver mais de um `<nav>`, diferencie-os com `aria-label`, como "Principal" e "Rodapé".',
      },
      {
        type: 'example',
        title: 'Navegando por pontos de referência',
        text: 'Leitores de tela oferecem atalhos para pular entre regiões. No NVDA (Windows), a tecla `D` salta para o próximo ponto de referência; no VoiceOver (macOS), o rotor lista todas as regiões. Com a estrutura desta aula, o usuário ouviria algo como "banner", "navegação Principal", "principal" e "informações de conteúdo", e poderia ir direto ao que procura.',
        explanation: [
          '`<header>` do body vira o ponto de referência **banner**; `<footer>` do body vira **contentinfo**.',
          'Dentro de `<article>` ou `<section>`, eles não criam esses pontos de referência, justamente para não poluir a navegação.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Usar mais de um `<main>`',
        description:
          'Dois `<main>` visíveis confundem tecnologias assistivas sobre qual é o conteúdo principal. Se a página tem várias áreas importantes, divida o `<main>` em `<section>` ou `<article>`.',
      },
      {
        title: 'Envolver todo link em `<nav>`',
        description:
          'Um link solto no meio de um parágrafo ou uma lista de redes sociais no rodapé não é um bloco principal de navegação. Excesso de `<nav>` torna a lista de pontos de referência longa e pouco útil.',
      },
      {
        title: 'Colocar o menu dentro do `<main>`',
        description:
          'O menu se repete em todas as páginas e, por isso, não faz parte do conteúdo principal. Ele deve ficar no `<header>` ou logo antes do `<main>`.',
        sample: text(
          `body\n├── header (logo + nav)\n├── main   (conteúdo exclusivo)\n└── footer`,
          'Estrutura recomendada',
        ),
      },
    ],
    summary: [
      '`<header>`, `<nav>`, `<main>` e `<footer>` descrevem as grandes regiões da página.',
      'Use um único `<main>` visível, sem colocá-lo dentro de outras regiões.',
      '`<header>` e `<footer>` se referem ao conteúdo em que estão: o site ou um artigo.',
      'Reserve `<nav>` para blocos de navegação importantes e nomeie-os com `aria-label` quando houver mais de um.',
    ],
    references: [
      {
        title: '<main>: The Main element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/main`,
      },
      {
        title: '<nav>: The Navigation Section element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/nav`,
      },
      {
        title: 'Document and website structure',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/HTML/Introduction_to_HTML/Document_and_website_structure`,
      },
    ],
  },

  'secoes-de-conteudo-section-article-e-aside': {
    introduction: [
      'Depois de definir as grandes regiões da página, é hora de organizar o que vai dentro do `<main>`. Três elementos dividem o conteúdo em partes com significado: `<section>`, `<article>` e `<aside>`. Eles são frequentemente confundidos, e a escolha errada costuma vir da pergunta errada: "qual fica melhor?" em vez de "o que este conteúdo é?".',
      'Nesta aula você vai aprender um critério prático para escolher entre os três e quando, afinal, uma `<div>` é a resposta certa.',
    ],
    objectives: [
      'Diferenciar `<section>`, `<article>` e `<aside>` pelo significado',
      'Aplicar o teste da distribuição independente para identificar um `<article>`',
      'Garantir que cada seção tenha um título',
      'Saber quando usar `<div>` em vez de um elemento de seção',
    ],
    body: [
      { type: 'heading', text: '`<article>`: conteúdo independente' },
      {
        type: 'paragraph',
        text: 'Um `<article>` é um conteúdo **completo em si mesmo**, que faria sentido se fosse retirado da página e publicado em outro lugar. O teste é imaginar o trecho sozinho em um feed ou compartilhado em uma rede social: ele se sustenta? Exemplos: uma postagem de blog, uma notícia, um comentário, o card de um produto, uma avaliação.',
      },
      {
        type: 'code',
        sample: html(
          `
          <article class="curso">
            <h3>CSS Intermediário</h3>
            <p>Crie layouts modernos com Flexbox e Grid.</p>
            <a href="/cursos/css-intermediario">Ver curso</a>
          </article>
          `,
        ),
        explanation: [
          'O card faz sentido sozinho: tem título, descrição e um link.',
          'Uma lista de cursos é, portanto, uma sequência de `<article>`.',
        ],
      },
      { type: 'heading', text: '`<section>`: um tema dentro de um todo' },
      {
        type: 'paragraph',
        text: 'Uma `<section>` agrupa conteúdo sobre **um mesmo tema** que faz parte de algo maior. Ela não se sustenta sozinha: é um capítulo, não o livro. Toda `<section>` deve ter um título (`<h2>`–`<h6>`) que diga do que ela trata.',
      },
      {
        type: 'code',
        sample: html(
          `
          <main>
            <h1>Curso de CSS Intermediário</h1>

            <section>
              <h2>Sobre o curso</h2>
              <p>Você vai dominar Flexbox, Grid e design responsivo.</p>
            </section>

            <section>
              <h2>Conteúdo programático</h2>
              <ol>
                <li>Flexbox</li>
                <li>CSS Grid</li>
              </ol>
            </section>
          </main>
          `,
        ),
        explanation: [
          'Cada seção é uma parte temática da página do curso.',
          'Os títulos `<h2>` criam o "sumário" que leitores de tela e buscadores usam.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Se você não consegue dar um título a um bloco, provavelmente ele não é uma `<section>`. Para agrupar elementos só para aplicar estilo ou montar o layout, use `<div>`.',
      },
      { type: 'heading', text: '`<aside>`: conteúdo relacionado, mas secundário' },
      {
        type: 'paragraph',
        text: 'O `<aside>` contém informação **tangencial**: relacionada ao conteúdo ao redor, mas dispensável para entendê-lo. Pense em uma caixa de "Saiba mais", uma lista de artigos relacionados, um glossário lateral ou uma biografia do autor. Se você removesse o `<aside>`, o conteúdo principal continuaria completo.',
      },
      {
        type: 'paragraph',
        text: 'Atenção: `<aside>` não significa "coluna lateral". O nome descreve o papel, não a posição. Um bloco de destaque no meio do texto pode ser `<aside>`; e uma coluna lateral com o formulário principal da página não é.',
      },
      {
        type: 'example',
        title: 'Uma página de artigo completa',
        text: 'Veja os três elementos trabalhando juntos em uma página de blog:',
        sample: html(
          `
          <main>
            <article>
              <header>
                <h1>Flexbox ou Grid: qual usar?</h1>
              </header>

              <section>
                <h2>Quando o Flexbox brilha</h2>
                <p>Em componentes que se organizam em uma única direção...</p>
              </section>

              <section>
                <h2>Quando o Grid é melhor</h2>
                <p>Em layouts com linhas e colunas ao mesmo tempo...</p>
              </section>

              <aside>
                <h2>Leia também</h2>
                <ul>
                  <li><a href="/blog/media-queries">Guia de media queries</a></li>
                </ul>
              </aside>
            </article>
          </main>
          `,
        ),
        explanation: [
          'O `<article>` é o post inteiro, que poderia ser publicado em outro site.',
          'As `<section>` são as partes temáticas do post.',
          'O `<aside>` sugere leituras relacionadas, sem ser parte essencial do texto.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'O conteúdo faria sentido publicado sozinho? Use `<article>`.',
          'É uma parte temática com título de algo maior? Use `<section>`.',
          'É complementar e poderia ser removido sem prejuízo? Use `<aside>`.',
          'Nenhuma das anteriores e o agrupamento é só visual? Use `<div>`.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Trocar todas as `<div>` por `<section>`',
        description:
          'Isso não torna a página mais semântica; apenas cria seções sem título e sem sentido. `<div>` continua sendo o elemento correto para contêineres de layout.',
      },
      {
        title: 'Seções sem título',
        description:
          'Uma `<section>` sem `<h2>`–`<h6>` aparece para leitores de tela como uma região sem nome. Se o design não mostra o título, ele ainda pode existir no HTML e ser ocultado visualmente com uma classe como `.sr-only`.',
      },
      {
        title: 'Usar `<aside>` para o conteúdo principal',
        description:
          'Colocar em um `<aside>` algo essencial, como o resumo de um pedido em uma página de pagamento, sinaliza que o conteúdo pode ser ignorado, o que é o oposto do desejado.',
      },
    ],
    summary: [
      '`<article>` é conteúdo independente, que faria sentido publicado sozinho.',
      '`<section>` é uma parte temática de algo maior e deve ter um título.',
      '`<aside>` é conteúdo complementar, que pode ser removido sem prejudicar o principal.',
      '`<div>` continua sendo a escolha certa para agrupamentos apenas visuais.',
    ],
    references: [
      {
        title: '<article>: The Article Contents element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/article`,
      },
      {
        title: '<section>: The Generic Section element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/section`,
      },
      {
        title: '<aside>: The Aside element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/aside`,
      },
    ],
  },

  'elementos-de-texto-semanticos-time-mark-abbr-e-outros': {
    introduction: [
      'A semântica não para na estrutura da página. Dentro de um parágrafo também existem informações com significado próprio: uma data, um trecho destacado, uma sigla, uma citação, um termo técnico. O HTML tem elementos para marcar cada uma delas, e usá-los torna o texto mais preciso para pessoas e máquinas.',
      'Nesta aula você vai conhecer os elementos de texto mais úteis no dia a dia e a diferença entre pares que costumam ser confundidos, como `<strong>` e `<b>`.',
    ],
    objectives: [
      'Marcar datas e horários legíveis por máquinas com `<time>`',
      'Diferenciar `<strong>`, `<em>`, `<b>`, `<i>` e `<mark>`',
      'Explicar siglas com `<abbr>` e citações com `<blockquote>`, `<q>` e `<cite>`',
      'Representar código e teclas com `<code>` e `<kbd>`',
    ],
    body: [
      { type: 'heading', text: 'Datas e horários com `<time>`' },
      {
        type: 'paragraph',
        text: 'Para nós, "10 de março" e "10/03" são a mesma data. Para um programa, não. O elemento `<time>` permite escrever a data do jeito que for melhor para o leitor e, no atributo `datetime`, informar o valor em um formato padrão que qualquer sistema entende:',
      },
      {
        type: 'code',
        sample: html(
          `
          <p>A turma começa em <time datetime="2026-03-10">10 de março</time>.</p>
          <p>Aula ao vivo às <time datetime="19:30">19h30</time>.</p>
          <p>Publicado em <time datetime="2026-03-10T19:30-03:00">10/03/2026, às 19h30</time>.</p>
          <p>Duração: <time datetime="PT1H30M">1 hora e meia</time>.</p>
          `,
        ),
        explanation: [
          'Datas usam o formato `AAAA-MM-DD`; horários, `HH:MM`.',
          'Data e hora juntas são separadas por `T`, e o fuso pode ser indicado no fim (`-03:00` é o horário de Brasília).',
          'Durações começam com `P` (período): `PT1H30M` significa 1 hora e 30 minutos.',
          'Mecanismos de busca e agendas usam esses valores para exibir eventos corretamente.',
        ],
      },
      { type: 'heading', text: 'Ênfase, importância e destaque' },
      {
        type: 'paragraph',
        text: 'Quatro elementos deixam o texto em negrito ou itálico por padrão, mas cada um significa algo diferente. A aparência pode ser trocada pelo CSS; o significado, não.',
      },
      {
        type: 'list',
        items: [
          '`<strong>`: **importância**, seriedade ou urgência. Ex.: "**Atenção:** salve o arquivo antes de fechar".',
          '`<em>`: **ênfase** que muda o sentido da frase, como a entonação ao falar. "Eu não disse isso" com ênfase em "eu" sugere que outra pessoa disse; com ênfase em "não", nega a afirmação.',
          '`<b>`: chama atenção visualmente **sem** dar importância extra, como palavras-chave em um resumo.',
          '`<i>`: texto em outra "voz": termos em outro idioma, nomes científicos, pensamentos. Use com `lang` quando for outro idioma: `<i lang="en">deploy</i>`.',
          '`<mark>`: trecho **marcado por relevância** no contexto atual, como o termo pesquisado nos resultados de busca.',
        ],
      },
      {
        type: 'code',
        sample: html(
          `
          <p><strong>Importante:</strong> o prazo de inscrição termina hoje.</p>
          <p>Você <em>precisa</em> fechar todas as tags.</p>
          <p>Resultados para "grid": o módulo de <mark>Grid</mark> tem cinco aulas.</p>
          <p>Faça o <i lang="en">commit</i> antes de trocar de branch.</p>
          `,
        ),
      },
      { type: 'heading', text: 'Siglas, citações e termos' },
      {
        type: 'code',
        sample: html(
          `
          <p>As diretrizes da <abbr title="Web Content Accessibility Guidelines">WCAG</abbr>
            orientam a acessibilidade na web.</p>

          <blockquote cite="https://www.w3.org/standards/">
            <p>Os padrões web são criados para garantir o crescimento da web a longo prazo.</p>
          </blockquote>
          <p>— Texto adaptado de <cite>W3C Standards</cite></p>

          <p>Como diz a documentação, <q>o HTML descreve o significado do conteúdo</q>.</p>

          <p><dfn>Semântica</dfn> é o significado atribuído a cada elemento da página.</p>
          `,
        ),
        explanation: [
          '`<abbr>` marca uma abreviação; o atributo `title` traz a forma completa. Prefira também escrever o nome completo na primeira vez em que a sigla aparecer no texto.',
          '`<blockquote>` é para citações longas, em bloco. O atributo `cite` guarda a URL da fonte, mas não aparece na tela.',
          '`<q>` é para citações curtas dentro de uma frase; o navegador adiciona as aspas automaticamente.',
          '`<cite>` marca o **título de uma obra** (livro, artigo, filme), não o nome de uma pessoa.',
          '`<dfn>` indica o termo que está sendo definido naquele trecho.',
        ],
      },
      { type: 'heading', text: 'Código e teclado' },
      {
        type: 'code',
        sample: html(
          `
          <p>Use a propriedade <code>display: flex</code> no contêiner.</p>
          <p>Para salvar, pressione <kbd>Ctrl</kbd> + <kbd>S</kbd>.</p>
          <pre><code>const total = 10;
          console.log(total);</code></pre>
          `,
        ),
        explanation: [
          '`<code>` marca trechos de código no meio do texto.',
          '`<kbd>` representa teclas ou comandos digitados pelo usuário.',
          '`<pre>` preserva espaços e quebras de linha; envolvê-lo em `<code>` indica que o bloco é código.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Elementos de texto não substituem a estrutura. Eles ficam **dentro** de parágrafos, itens de lista e títulos, refinando o significado de palavras e frases.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `<strong>` em todo lugar só para deixar em negrito',
        description:
          'Se tudo é importante, nada é importante. Para negrito puramente visual, use CSS (`font-weight: bold`) ou `<b>` quando houver motivo de destaque sem importância.',
      },
      {
        title: 'Datas no `datetime` em formato brasileiro',
        description:
          'O atributo `datetime` exige o formato padrão: `2026-03-10`, e não `10/03/2026`. O texto visível pode estar no formato que você preferir.',
        sample: html(
          `<!-- Errado -->\n<time datetime="10/03/2026">10 de março</time>\n\n<!-- Certo -->\n<time datetime="2026-03-10">10 de março</time>`,
        ),
      },
      {
        title: 'Usar `<cite>` para o nome do autor',
        description:
          'Pela especificação, `<cite>` identifica o título de uma obra. O nome da pessoa pode ficar em texto comum ou em um elemento de assinatura do seu layout.',
      },
    ],
    summary: [
      '`<time datetime>` apresenta datas de forma amigável e legível por máquinas ao mesmo tempo.',
      '`<strong>` indica importância, `<em>` muda a ênfase, `<mark>` destaca por relevância.',
      '`<b>` e `<i>` têm usos próprios e não equivalem a `<strong>` e `<em>`.',
      '`<abbr>`, `<blockquote>`, `<q>`, `<cite>` e `<dfn>` dão significado a siglas, citações e definições.',
      '`<code>`, `<pre>` e `<kbd>` representam código e entradas de teclado.',
    ],
    references: [
      {
        title: '<time>: The (Date) Time element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/time`,
      },
      {
        title: 'Advanced text formatting',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/HTML/Introduction_to_HTML/Advanced_text_formatting`,
      },
      {
        title: '<mark>: The Mark Text element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/mark`,
      },
    ],
  },

  'planejando-a-estrutura-de-uma-pagina': {
    introduction: [
      'Profissionais raramente começam uma página escrevendo tags. Primeiro eles entendem o **conteúdo**: o que precisa ser comunicado, em que ordem e com que importância. Só então escolhem os elementos. Esse planejamento evita retrabalho e produz páginas semânticas desde o início.',
      'Nesta aula você vai aplicar tudo o que viu no módulo em um processo de quatro passos, transformando o rascunho de uma página real em HTML bem estruturado.',
    ],
    objectives: [
      'Planejar a estrutura de uma página a partir do conteúdo, não do visual',
      'Construir uma hierarquia de títulos coerente',
      'Escolher os elementos de região e de seção adequados para cada bloco',
      'Revisar a estrutura com o painel de acessibilidade e a página sem CSS',
    ],
    body: [
      { type: 'heading', text: 'Passo 1: inventário de conteúdo' },
      {
        type: 'paragraph',
        text: 'Liste tudo o que a página precisa ter, sem pensar em layout. Vamos usar como exemplo a página de um evento de tecnologia:',
      },
      {
        type: 'list',
        items: [
          'Logotipo e menu do site.',
          'Nome do evento, data e local.',
          'Descrição do evento.',
          'Programação com as palestras e horários.',
          'Perfis dos palestrantes.',
          'Perguntas frequentes.',
          'Bloco "Eventos anteriores".',
          'Rodapé com contato e redes sociais.',
        ],
      },
      { type: 'heading', text: 'Passo 2: hierarquia de títulos' },
      {
        type: 'paragraph',
        text: 'Monte o sumário da página como se fosse um livro. Só existe um `<h1>`, o assunto da página. Os blocos principais ganham `<h2>`, e suas subdivisões, `<h3>`. Nunca pule níveis (de `<h2>` direto para `<h4>`).',
      },
      {
        type: 'code',
        sample: text(
          `
          h1  Front-end Summit 2026
            h2  Sobre o evento
            h2  Programação
              h3  Manhã
              h3  Tarde
            h2  Palestrantes
              h3  Marina Costa
              h3  Rafael Lima
            h2  Perguntas frequentes
            h2  Eventos anteriores
          `,
          'Sumário da página',
        ),
        explanation: [
          'Esse sumário é exatamente o que um leitor de tela apresenta ao listar os títulos da página.',
          'Se o sumário não faz sentido lido em voz alta, a estrutura precisa ser revista antes de escrever o HTML.',
        ],
      },
      { type: 'heading', text: 'Passo 3: escolhendo os elementos' },
      {
        type: 'paragraph',
        text: 'Para cada bloco do inventário, aplique as perguntas do módulo: é uma região do site? É conteúdo independente? É uma parte temática? É complementar?',
      },
      {
        type: 'list',
        items: [
          'Logotipo e menu: `<header>` com `<nav>`.',
          'Todo o conteúdo do evento: `<main>`.',
          'Sobre, Programação, Palestrantes e Perguntas: `<section>`, cada uma com seu `<h2>`.',
          'Cada palestrante: `<article>`, pois o perfil faz sentido sozinho.',
          'Data e horários: `<time>`.',
          'Eventos anteriores: `<aside>`, pois é complementar.',
          'Contato e redes: `<footer>`.',
        ],
      },
      { type: 'heading', text: 'Passo 4: escrevendo o HTML' },
      {
        type: 'code',
        sample: html(
          `
          <body>
            <header>
              <a href="/"><img src="logo.svg" alt="Front-end Summit"></a>
              <nav aria-label="Principal">
                <ul>
                  <li><a href="#programacao">Programação</a></li>
                  <li><a href="#palestrantes">Palestrantes</a></li>
                </ul>
              </nav>
            </header>

            <main>
              <h1>Front-end Summit 2026</h1>
              <p>
                <time datetime="2026-08-15">15 de agosto de 2026</time>,
                em São Paulo.
              </p>

              <section id="programacao">
                <h2>Programação</h2>
                <h3>Manhã</h3>
                <ul>
                  <li><time datetime="09:00">9h</time> — HTML semântico na prática</li>
                  <li><time datetime="10:30">10h30</time> — Layouts com CSS Grid</li>
                </ul>
              </section>

              <section id="palestrantes">
                <h2>Palestrantes</h2>
                <article>
                  <h3>Marina Costa</h3>
                  <p>Desenvolvedora front-end e especialista em acessibilidade.</p>
                </article>
              </section>

              <aside>
                <h2>Eventos anteriores</h2>
                <p><a href="/2025">Veja como foi a edição de 2025</a>.</p>
              </aside>
            </main>

            <footer>
              <p>Contato: <a href="mailto:contato@exemplo.com">contato@exemplo.com</a></p>
            </footer>
          </body>
          `,
          'evento.html',
        ),
        explanation: [
          'Os links do menu apontam para os `id` das seções, criando uma navegação interna.',
          'Cada palestrante é um `<article>` com seu próprio `<h3>`.',
          'O `<aside>` está dentro do `<main>` porque é complementar ao conteúdo desta página, e não ao site inteiro.',
        ],
      },
      {
        type: 'example',
        title: 'Revisando a estrutura',
        text: 'Abra a página no navegador e faça duas verificações. Primeiro, use a extensão de sua preferência ou o painel **Accessibility** do DevTools para listar os títulos e as regiões: o resultado deve repetir o sumário do passo 2. Depois, imagine a página sem CSS: a ordem do conteúdo continua lógica?',
        explanation: [
          'Se um título estiver fora de ordem ou uma região estiver faltando, corrija o HTML antes de começar a estilizar.',
          'Mudanças estruturais ficam muito mais caras depois que o CSS e o JavaScript dependem do HTML.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Quando o design pedir uma ordem visual diferente da ordem do conteúdo (por exemplo, a imagem antes do título), resolva com CSS. A ordem no HTML deve seguir a lógica de leitura.',
      },
    ],
    mistakes: [
      {
        title: 'Começar pelo layout',
        description:
          'Estruturar a página a partir de "coluna da esquerda" e "coluna da direita" leva a `<div>` genéricas e a `<aside>` usados pela posição. Comece sempre pelo significado do conteúdo.',
      },
      {
        title: 'Vários `<h1>` na mesma página',
        description:
          'Apesar de tecnicamente permitido, usar mais de um `<h1>` dificulta identificar o assunto da página. Mantenha um único `<h1>` e organize o resto com `<h2>` e `<h3>`.',
      },
      {
        title: 'Pular níveis de título',
        description:
          'Ir de `<h2>` para `<h4>` dá a impressão de que uma seção está faltando. Se o `<h3>` parece grande demais, ajuste o tamanho no CSS.',
      },
    ],
    summary: [
      'Planeje a página a partir de um inventário do conteúdo, antes de escrever tags.',
      'Monte a hierarquia de títulos como um sumário, com um único `<h1>` e sem pular níveis.',
      'Escolha cada elemento respondendo o que o conteúdo é, não onde ele aparece.',
      'Revise a estrutura com o painel de acessibilidade e a leitura sem CSS antes de estilizar.',
    ],
    references: [
      {
        title: 'Document and website structure',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/HTML/Introduction_to_HTML/Document_and_website_structure`,
      },
      {
        title: 'Headings and sections',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/html/headings-and-sections',
      },
      {
        title: 'Page Structure Tutorial',
        source: 'W3C Web Accessibility Initiative (em inglês)',
        url: 'https://www.w3.org/WAI/tutorials/page-structure/',
      },
    ],
  },
};
