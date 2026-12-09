import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';
import { MODULE_2A } from './html-intermediario.m2a.lessons';
import { MODULE_2B } from './html-intermediario.m2b.lessons';
import { MODULE_3A } from './html-intermediario.m3a.lessons';
import { MODULE_3B } from './html-intermediario.m3b.lessons';
import { MODULE_4A } from './html-intermediario.m4a.lessons';
import { MODULE_4B } from './html-intermediario.m4b.lessons';
import { MODULE_5 } from './html-intermediario.m5.lessons';

// HTML Intermediário — Módulo 1: HTML semântico

const MODULE_1: CourseLessonContent = {
  'por-que-a-semantica-importa': {
    introduction: [
      'No curso básico você aprendeu a montar páginas que funcionam. Agora o objetivo é montar páginas que **comunicam** bem: não apenas para quem as vê, mas também para leitores de tela, mecanismos de busca, extensões de navegador e para outros desenvolvedores que vão manter o seu código.',
      'Semântica é a escolha de elementos pelo **significado** do conteúdo, e não pela aparência. Nesta aula você vai entender por que essa escolha faz diferença concreta e como reconhecer um HTML pouco semântico.',
    ],
    objectives: [
      'Definir HTML semântico e diferenciá-lo de marcação genérica',
      'Explicar como a semântica afeta acessibilidade, SEO e manutenção',
      'Reconhecer o problema da "sopa de divs"',
      'Comparar o comportamento nativo de elementos semânticos com o de elementos genéricos',
    ],
    priorKnowledge: [
      'Estrutura básica de um documento HTML e anatomia de um elemento (HTML Básico, módulo 1).',
      'Títulos, parágrafos, links e listas (HTML Básico, módulos 3 e 4).',
      'Estrutura semântica de uma página e acessibilidade básica (HTML Básico, aulas 5.4 e 5.5).',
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
      {
        type: 'comparison',
        title: 'Um botão, três implementações',
        text: 'As três versões parecem iguais depois de estilizadas. Teste cada uma usando apenas o teclado.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(
              `
            <div class="botao" onclick="salvar()">Salvar</div>
          `,
              'Div clicável',
            ),
            comment:
              'Funciona com o mouse e nada mais: não recebe foco com `Tab`, não reage a `Enter` nem a `Espaço` e é anunciado pelo leitor de tela como texto comum. Quem não usa mouse não consegue salvar.',
          },
          {
            verdict: 'correta',
            sample: html(
              `
            <div class="botao" role="button" tabindex="0" onclick="salvar()">Salvar</div>
          `,
              'Div com ARIA',
            ),
            comment:
              'Agora é anunciado como botão e recebe foco. Mas `Enter` e `Espaço` continuam sem efeito: seria preciso escrever JavaScript para isso, além de estilos de foco. Funciona, à custa de recriar o que já existe.',
          },
          {
            verdict: 'melhor',
            sample: html(
              `
            <button type="button" class="botao" onclick="salvar()">Salvar</button>
          `,
              'Elemento nativo',
            ),
            comment:
              'O `<button>` já é focável, responde ao teclado, é anunciado como botão e pode ser desativado com `disabled`. Escolher o elemento pelo significado entrega todo esse comportamento sem código extra.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Encontrando a sopa de divs',
        steps: [
          'Abra uma página de sua escolha e, nas ferramentas do desenvolvedor, examine a aba **Elements**.',
          'Localize três elementos interativos (botões, links, campos) e anote qual tag cada um usa.',
          'Navegue pela página apenas com `Tab` e verifique se todos esses elementos recebem foco.',
          'Para cada elemento construído com `<div>` ou `<span>`, escreva qual elemento semântico deveria ser usado.',
        ],
        expected:
          'Você terá uma pequena tabela com elemento, tag usada, se recebe foco e a tag recomendada. Em geral, ações devem ser `<button>`, navegação para outro endereço deve ser `<a href>`, e campos devem ser `<input>`, `<select>` ou `<textarea>` com rótulo.',
        hint: 'Uma regra prática: se clicar leva a outro endereço, é link; se executa uma ação na mesma página, é botão.',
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
    reflection: [
      {
        question: 'A semântica não muda a aparência da página. Então, para quem ela faz diferença?',
        answer:
          'Para tudo o que lê a página sem olhar para ela: leitores de tela, que anunciam papéis e permitem saltar entre regiões; buscadores, que entendem a hierarquia do conteúdo; o próprio navegador, que oferece comportamento nativo; e outros desenvolvedores, que entendem a estrutura pelo código.',
      },
      {
        question: 'Por que usar `<div>` não é um erro em si?',
        answer:
          'Porque `<div>` existe justamente para agrupar sem atribuir significado, por exemplo para fins de layout. O problema é usá-lo quando existe um elemento que descreve o conteúdo, como `<nav>`, `<button>` ou `<article>`.',
      },
    ],
    glossary: [
      {
        term: 'HTML semântico',
        definition:
          'Uso de elementos escolhidos pelo significado do conteúdo, e não pela aparência.',
      },
      {
        term: 'Sopa de divs',
        definition:
          'Marcação formada quase só por `<div>` e `<span>`, sem informar o papel de cada parte.',
      },
      {
        term: 'Comportamento nativo',
        definition:
          'Funcionalidade que o navegador fornece automaticamente a um elemento, como foco e ativação por teclado em `<button>`.',
      },
      {
        term: 'Tecnologia assistiva',
        definition:
          'Software ou equipamento que ajuda pessoas com deficiência a usar o computador, como leitores de tela.',
      },
    ],
    nextStep:
      'A próxima aula aplica a semântica ao esqueleto da página: as grandes regiões `<header>`, `<nav>`, `<main>` e `<footer>`.',
    selfCheck: [
      {
        question: 'Qual elemento usar para uma ação que abre um menu na mesma página?',
        answer: '`<button>`, porque executa uma ação sem levar a outro endereço.',
      },
      {
        question: 'Escolher `<h2>` porque o texto deve ficar maior é uma decisão semântica?',
        answer:
          'Não. O nível do título deve refletir a hierarquia do conteúdo; o tamanho é ajustado com CSS.',
      },
      {
        question:
          'Cite dois públicos beneficiados pela semântica além dos usuários de leitores de tela.',
        answer:
          'Buscadores e desenvolvedores que mantêm o código (também o próprio navegador, com o comportamento nativo).',
      },
    ],
    estimatedMinutes: 50,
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
      'Relacionar cada elemento de estrutura ao ponto de referência que ele expõe às tecnologias assistivas',
    ],
    priorKnowledge: [
      'O que é HTML semântico e por que ele importa (aula 1.1).',
      'Primeiro contato com `header`, `nav`, `main` e `footer` (HTML Básico, aula 5.4).',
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
      {
        type: 'comparison',
        title: 'Cabeçalho e menu de uma loja',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div id="header">
                <div class="menu"><a href="/">Início</a> <a href="/ofertas">Ofertas</a></div>
              </div>
              <div id="main">...</div>
              <main>...</main>
            `),
            comment:
              'Os `div` com `id="header"` e `id="main"` não criam pontos de referência, e há um segundo conteúdo principal. Leitores de tela não conseguem saltar para as regiões.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <header>
                <nav>
                  <a href="/">Início</a> <a href="/ofertas">Ofertas</a>
                </nav>
              </header>
              <main>...</main>
            `),
            comment:
              'Regiões reconhecidas e um único `main`. Se a página tiver outro `nav` (no rodapé, por exemplo), os dois serão anunciados apenas como "navegação".',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <header>
                <nav aria-label="Principal">
                  <ul>
                    <li><a href="/" aria-current="page">Início</a></li>
                    <li><a href="/ofertas">Ofertas</a></li>
                  </ul>
                </nav>
              </header>
              <main>...</main>
              <footer>
                <nav aria-label="Institucional">...</nav>
              </footer>
            `),
            comment:
              'Cada `nav` tem um nome que o distingue, os links ficam em lista (o leitor de tela anuncia a quantidade) e `aria-current` indica a página atual.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Do rascunho ao esqueleto',
        text: 'Uma padaria quer um site com: logotipo e menu (Início, Produtos, Contato), uma área principal com a apresentação da padaria e, no fim, endereço, telefone e links para redes sociais.',
        steps: [
          'Escreva o esqueleto da página usando `<header>`, `<nav>`, `<main>` e `<footer>`, sem nenhuma `<div>`.',
          'Os links das redes sociais no rodapé formam um segundo grupo de navegação? Decida e justifique.',
          'Se usar dois `<nav>`, diferencie-os com `aria-label`.',
          'Abra a página e, no DevTools, confira as regiões no painel **Accessibility** (Acessibilidade).',
        ],
        expected:
          'O `<header>` contém o logotipo e o `<nav>` principal; o `<main>` aparece uma única vez, fora do cabeçalho e do rodapé; o `<footer>` reúne endereço e telefone. Os links de redes sociais podem ficar como uma lista simples, já que não navegam pelo site; se optar por um `<nav>`, ele precisa de um `aria-label` diferente do principal.',
        hint: '`<main>` não deve ficar dentro de `<header>`, `<footer>`, `<nav>`, `<article>` ou `<aside>`. Ele é irmão do cabeçalho e do rodapé.',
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
    reflection: [
      {
        question:
          'Por que a regra de um único `<main>` visível é importante para quem usa leitor de tela?',
        answer:
          'Porque os leitores de tela oferecem um atalho para "ir ao conteúdo principal". Se houver mais de um `<main>`, o atalho fica ambíguo e o usuário não sabe onde está o conteúdo que procura.',
      },
      {
        question:
          'Um `<header>` dentro de um `<article>` contradiz a ideia de que o cabeçalho fica no topo da página?',
        answer:
          'Não. O `<header>` representa a introdução do conteúdo em que está inserido. Dentro de um artigo, ele reúne o título, o autor e a data daquele artigo; não precisa ser o cabeçalho do site.',
      },
    ],
    glossary: [
      {
        term: 'Ponto de referência (landmark)',
        definition:
          'Região da página exposta às tecnologias assistivas, que permite saltar diretamente para ela.',
      },
      {
        term: '`<main>`',
        definition: 'Elemento que envolve o conteúdo principal e exclusivo da página.',
      },
      {
        term: '`<nav>`',
        definition: 'Elemento para blocos importantes de links de navegação.',
      },
      {
        term: '`aria-label`',
        definition:
          'Atributo que dá um nome acessível a um elemento, útil para diferenciar regiões do mesmo tipo.',
      },
    ],
    nextStep:
      'Com o esqueleto definido, a próxima aula organiza o que fica dentro do `<main>`: `<section>`, `<article>` e `<aside>`.',
    selfCheck: [
      {
        question: 'Quantos `<main>` visíveis uma página deve ter?',
        answer: 'Um.',
      },
      {
        question: 'Todo grupo de links precisa de um `<nav>`?',
        answer: 'Não. Apenas blocos de navegação importantes, como o menu principal ou um sumário.',
      },
      {
        question: 'Onde fica o menu principal: dentro ou fora do `<main>`?',
        answer:
          'Fora. Normalmente dentro do `<header>` do site, já que se repete em todas as páginas.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<main>: The Main element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/main`,
      },
      {
        title: '<nav>: The Navigation Section element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/nav`,
      },
      {
        title: 'Document and website structure',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Structuring_documents`,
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
      'Escolher entre `<div>` e um elemento de seção conforme o agrupamento tenha ou não significado',
    ],
    priorKnowledge: [
      'Elementos de estrutura `<header>`, `<nav>`, `<main>` e `<footer>` (aula 1.2).',
      'Hierarquia de títulos `<h1>` a `<h6>` (HTML Básico).',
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
      {
        type: 'comparison',
        title: 'Lista de notícias com um bloco lateral',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <section>
                <section><b>Prefeitura amplia ciclovias</b> ...</section>
                <section><b>Feira do livro começa sábado</b> ...</section>
              </section>
              <section>Anúncio</section>
            `),
            comment:
              '`section` usado como `div`, sem títulos; as notícias, que fazem sentido sozinhas, não são `article`, e o anúncio não está marcado como conteúdo complementar.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <section>
                <h2>Últimas notícias</h2>
                <article><h3>Prefeitura amplia ciclovias</h3> ...</article>
                <article><h3>Feira do livro começa sábado</h3> ...</article>
              </section>
              <aside>Anúncio</aside>
            `),
            comment:
              'Cada notícia é um `article` com título, a seção tem título e o anúncio fica em `aside`.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <section aria-labelledby="t-noticias">
                <h2 id="t-noticias">Últimas notícias</h2>
                <article aria-labelledby="n1">
                  <h3 id="n1"><a href="/noticias/ciclovias">Prefeitura amplia ciclovias</a></h3>
                  <p><time datetime="2027-03-14">14 de março</time></p>
                </article>
              </section>
              <aside aria-label="Publicidade">...</aside>
            `),
            comment:
              'A seção e os artigos recebem nome a partir dos próprios títulos, a data é legível por máquina e o `aside` informa o que contém.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Classificando os blocos de um blog',
        text: 'Uma página de blog contém: a lista dos três posts mais recentes, cada um com título, resumo e data; um bloco "Sobre a autora" na lateral; uma área "Posts populares" e um agrupamento usado apenas para criar duas colunas.',
        steps: [
          'Para cada bloco, escolha entre `<article>`, `<section>`, `<aside>` e `<div>`.',
          'Aplique o teste da distribuição independente a cada post: ele faria sentido publicado sozinho?',
          'Verifique se cada `<section>` escolhida tem um título.',
          'Escreva a marcação de um dos posts.',
        ],
        expected:
          'Cada post é um `<article>` (faria sentido sozinho), possivelmente dentro de uma `<section>` com o título "Posts recentes". "Sobre a autora" e "Posts populares" são `<aside>`, pois complementam o conteúdo principal. O agrupamento para colunas é uma `<div>`, porque não tem significado.',
        hint: 'Pergunte: "se eu remover este bloco, o conteúdo principal perde sentido?" Se não perde, pode ser um `<aside>`.',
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
    reflection: [
      {
        question: 'Um comentário de leitor dentro de um post pode ser um `<article>`? Por quê?',
        answer:
          'Sim. O comentário é uma unidade independente, com autor e data, que faria sentido isolado, por exemplo em uma lista de comentários recentes. `<article>` pode ser aninhado em outro `<article>` quando o conteúdo interno está relacionado ao externo.',
      },
      {
        question: 'Por que uma `<section>` sem título costuma indicar uma escolha errada?',
        answer:
          'Porque `<section>` representa uma parte temática do documento, e todo tema pode ser nomeado. Se não há título possível, provavelmente o agrupamento é apenas visual e o elemento adequado é uma `<div>`.',
      },
    ],
    glossary: [
      {
        term: '`<article>`',
        definition:
          'Conteúdo independente e autocontido, como um post, uma notícia ou um comentário.',
      },
      {
        term: '`<section>`',
        definition: 'Agrupamento temático dentro de um todo maior, normalmente com um título.',
      },
      {
        term: '`<aside>`',
        definition:
          'Conteúdo relacionado ao principal, mas secundário, que pode ser removido sem prejuízo.',
      },
      {
        term: 'Teste da distribuição independente',
        definition:
          'Pergunta para identificar um `<article>`: o conteúdo faria sentido publicado sozinho, em outro lugar?',
      },
    ],
    nextStep:
      'A próxima aula desce para o nível do texto: elementos como `<time>`, `<mark>` e `<abbr>` dão significado a trechos dentro dos parágrafos.',
    selfCheck: [
      {
        question:
          'Um cartão de produto em uma loja virtual é melhor representado por qual elemento?',
        answer:
          '`<article>`: o produto faz sentido isolado, por exemplo compartilhado ou listado em outra página.',
      },
      {
        question: 'Uma `<div>` usada só para criar duas colunas deve virar `<section>`?',
        answer: 'Não. O agrupamento é apenas visual; `<div>` é o elemento certo.',
      },
      {
        question: 'Qual elemento usar para um quadro de "Leia também" ao lado de uma notícia?',
        answer: '`<aside>`, porque é complementar ao conteúdo principal.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: '<article>: The Article Contents element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/article`,
      },
      {
        title: '<section>: The Generic Section element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/section`,
      },
      {
        title: '<aside>: The Aside element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/aside`,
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
    priorKnowledge: [
      'Parágrafos, títulos e o conceito de HTML semântico (aula 1.1).',
      'Atributos e seus valores (HTML Básico, aula 1.4).',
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
      {
        type: 'comparison',
        title: 'Aviso com data, sigla e destaque',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p><b>ATENÇÃO:</b> o simulado do <span class="sigla">ENEM</span> será em <i>9/11</i>.</p>
            `),
            comment:
              'Os elementos só mudam a aparência: o leitor de tela não sabe que há um aviso importante, a sigla não é explicada e a data é ambígua (9 de novembro ou 11 de setembro?).',
          },
          {
            verdict: 'correta',
            sample: html(`
              <p><strong>Atenção:</strong> o simulado do <abbr title="Exame Nacional do Ensino Médio">ENEM</abbr> será em <time datetime="2027-11-09">9 de novembro</time>.</p>
            `),
            comment:
              '`strong` marca a importância, `time` fornece a data sem ambiguidade. O `title` do `abbr` só aparece ao passar o mouse e não é lido de forma consistente.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <p><strong>Atenção:</strong> o simulado do Exame Nacional do Ensino Médio (<abbr>Enem</abbr>) da escola será em <time datetime="2027-11-09">9 de novembro de 2027</time>.</p>
            `),
            comment:
              'A sigla é explicada no próprio texto na primeira ocorrência, visível para todos, e a data aparece completa para as pessoas e precisa para as máquinas.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Marcando o texto de uma notícia',
        text: 'Marque o parágrafo abaixo com os elementos semânticos adequados, sem usar `<b>`, `<i>` ou `<span>`.',
        steps: [
          'Marque a data com `<time>` e um `datetime` no formato AAAA-MM-DD.',
          'Explique a sigla na primeira ocorrência com `<abbr title="...">`.',
          'Marque o aviso essencial com `<strong>` e o título da obra citada com `<cite>`.',
          'Marque o atalho de teclado com `<kbd>`.',
        ],
        sample: text(
          `
        Em 15 de março de 2026, a OMS publicou o relatório Saúde Digital.
        Atenção: o arquivo só estará disponível até sexta-feira.
        Para salvar o relatório, pressione Ctrl + S.
      `,
        ),
        expected:
          'A data fica como `<time datetime="2026-03-15">15 de março de 2026</time>`; a sigla, como `<abbr title="Organização Mundial da Saúde">OMS</abbr>`; o título do relatório, como `<cite>Saúde Digital</cite>`; o aviso, com `<strong>`; e as teclas, como `<kbd>Ctrl</kbd> + <kbd>S</kbd>`.',
        hint: 'O `datetime` precisa estar em um formato que máquinas entendam (ano-mês-dia), mesmo que o texto visível esteja em português.',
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
    reflection: [
      {
        question:
          '`<strong>` e `<b>` aparecem em negrito por padrão. Por que, então, não são equivalentes?',
        answer:
          'Porque descrevem significados diferentes: `<strong>` indica que o trecho é importante, sério ou urgente; `<b>` apenas chama a atenção para palavras sem atribuir importância, como termos-chave de um resumo. A aparência pode ser mudada com CSS; o significado é o que as tecnologias assistivas e os programas usam.',
      },
      {
        question:
          'Qual problema o atributo `datetime` resolve, se a data já está escrita no texto?',
        answer:
          'O texto visível é escrito para pessoas e pode ter muitos formatos ("ontem", "15/03", "15 de março"). O `datetime` oferece a mesma informação em um formato padronizado, que calendários, buscadores e scripts conseguem interpretar sem ambiguidade.',
      },
    ],
    glossary: [
      {
        term: '`<time>`',
        definition:
          'Representa uma data ou um horário; o atributo `datetime` traz o valor legível por máquinas.',
      },
      {
        term: '`<mark>`',
        definition:
          'Destaca um trecho pela relevância no contexto atual, como os termos de uma busca.',
      },
      {
        term: '`<abbr>`',
        definition:
          'Marca uma abreviação ou sigla; o atributo `title` pode trazer a forma por extenso.',
      },
      {
        term: '`<cite>`',
        definition: 'Marca o título de uma obra citada, como um livro, um filme ou um artigo.',
      },
      {
        term: '`<kbd>`',
        definition:
          'Representa uma entrada do usuário, normalmente uma tecla ou combinação de teclas.',
      },
    ],
    nextStep:
      'Com elementos de região, seção e texto à disposição, a última aula do módulo reúne tudo em um método para planejar a estrutura de uma página inteira.',
    selfCheck: [
      {
        question: 'Qual elemento marca os termos pesquisados em uma página de resultados?',
        answer: '`<mark>`.',
      },
      {
        question: 'O `datetime` de 15 de março de 2026 é escrito como?',
        answer: '`2026-03-15`.',
      },
      {
        question: 'O nome do autor de um livro deve ir em `<cite>`?',
        answer: 'Não. `<cite>` marca o título da obra; o nome do autor fica como texto comum.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<time>: The (Date) Time element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/time`,
      },
      {
        title: 'Advanced text formatting',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Advanced_text_features`,
      },
      {
        title: '<mark>: The Mark Text element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/mark`,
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
    priorKnowledge: [
      'Elementos de estrutura, de seção e de texto (aulas 1.2 a 1.4).',
      'Uso do painel de acessibilidade do DevTools (aula 1.2).',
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
      {
        type: 'comparison',
        title: 'Planejamento de uma página de evento',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="topo">...</div>
              <div class="conteudo">
                <div class="titulo">Semana da Tecnologia</div>
                <div class="bloco">Programação</div>
                <div class="bloco">Inscrição</div>
              </div>
            `),
            comment:
              'Escrito direto, sem planejamento: tudo é `div`, não há títulos nem regiões, e a estrutura só existe no CSS.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <header>...</header>
              <main>
                <h1>Semana da Tecnologia</h1>
                <section><h2>Programação</h2> ...</section>
                <section><h2>Inscrição</h2> ...</section>
              </main>
              <footer>...</footer>
            `),
            comment:
              'Regiões e hierarquia de títulos corretas. Falta decidir como cada palestra é marcada e como chegar às seções.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <header>...</header>
              <main>
                <h1>Semana da Tecnologia</h1>
                <p><time datetime="2027-05-10">10</time> a <time datetime="2027-05-14">14 de maio</time> · Auditório central</p>
                <nav aria-label="Nesta página">
                  <a href="#programacao">Programação</a> <a href="#inscricao">Inscrição</a>
                </nav>
                <section id="programacao" aria-labelledby="h-prog">
                  <h2 id="h-prog">Programação</h2>
                  <article><h3>Acessibilidade na prática</h3> ...</article>
                </section>
                <section id="inscricao" aria-labelledby="h-insc">
                  <h2 id="h-insc">Inscrição</h2> ...
                </section>
              </main>
              <footer>...</footer>
            `),
            comment:
              'O plano define também cada palestra como `article`, as datas com `time` e uma navegação interna para as seções: a estrutura atende quem lê, quem navega por regiões e quem procura um trecho específico.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Planejando uma página de evento',
        text: 'Planeje a página de um evento de tecnologia antes de escrever qualquer tag. O conteúdo é: nome do evento, data e local, programação com quatro palestras (título, palestrante e horário), uma seção de perguntas frequentes, um formulário de inscrição e um rodapé com contatos.',
        steps: [
          'Faça o inventário do conteúdo em uma lista, sem pensar em aparência.',
          'Monte a hierarquia de títulos como um sumário: um `<h1>` e os níveis abaixo dele, sem pular níveis.',
          'Ao lado de cada item, escreva o elemento escolhido e o motivo.',
          'Escreva o HTML e revise-o com o painel de acessibilidade e com a página sem CSS.',
        ],
        expected:
          'O `<h1>` é o nome do evento; "Programação", "Perguntas frequentes" e "Inscrição" são `<h2>`, cada um com uma `<section>`; cada palestra pode ser um `<article>` com `<h3>` e o horário em `<time>`. O cabeçalho do site, o `<main>` único e o `<footer>` com contatos completam a estrutura. Lida sem CSS, a página continua compreensível de cima a baixo.',
        hint: 'Se você não consegue dar um título a um bloco, ele provavelmente não precisa de `<section>`.',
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
    reflection: [
      {
        question: 'Por que começar pelo layout visual tende a produzir HTML pior?',
        answer:
          'Porque o layout leva a pensar em posições ("coluna da esquerda", "faixa azul"), e não no papel do conteúdo. O resultado costuma ser uma estrutura que só faz sentido com aquele CSS. Planejar pelo conteúdo produz uma estrutura que se mantém quando o layout muda, por exemplo no celular.',
      },
      {
        question:
          'Ler a página sem CSS é um bom teste de estrutura. O que você observa nessa leitura?',
        answer:
          'Se a ordem do conteúdo faz sentido, se os títulos formam um sumário coerente e se cada parte é identificável. É aproximadamente o que um leitor de tela ou um buscador percebe da página.',
      },
    ],
    glossary: [
      {
        term: 'Inventário de conteúdo',
        definition: 'Lista de tudo o que a página precisa conter, feita antes da marcação.',
      },
      {
        term: 'Hierarquia de títulos',
        definition:
          'Organização de `<h1>` a `<h6>` como um sumário, refletindo a relação entre os assuntos.',
      },
      {
        term: 'Ordem do documento',
        definition:
          'Sequência em que os elementos aparecem no HTML, seguida por leitores de tela e pela navegação por teclado.',
      },
    ],
    nextStep:
      'O módulo 2, **Formulários e validação nativa**, aplica o mesmo cuidado com o significado a elementos interativos: campos, rótulos, botões e validação.',
    selfCheck: [
      {
        question: 'Uma página pode ter dois `<h1>`?',
        answer: 'Recomenda-se um único `<h1>`, que descreve o assunto da página como um todo.',
      },
      {
        question: 'Depois de um `<h2>`, é correto usar um `<h4>`?',
        answer: 'Não. Pular níveis quebra a hierarquia; o próximo nível deve ser `<h3>`.',
      },
      {
        question: 'Qual é o primeiro passo do método desta aula?',
        answer: 'Fazer o inventário do conteúdo, antes de escolher elementos ou pensar no layout.',
      },
    ],
    estimatedMinutes: 60,
    references: [
      {
        title: 'Document and website structure',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Structuring_documents`,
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

export const CONTENT: CourseLessonContent = {
  ...MODULE_1,
  ...MODULE_2A,
  ...MODULE_2B,
  ...MODULE_3A,
  ...MODULE_3B,
  ...MODULE_4A,
  ...MODULE_4B,
  ...MODULE_5,
};
