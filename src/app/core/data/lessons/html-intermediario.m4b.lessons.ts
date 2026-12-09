import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Intermediário — Módulo 4: Metadados e SEO básico (aulas 4.4 e 4.5)

export const MODULE_4B: CourseLessonContent = {
  'favicon-e-icones-do-site': {
    introduction: [
      'O favicon é o pequeno ícone que aparece na aba, nos favoritos, no histórico e, às vezes, nos resultados de busca. Quando a página é adicionada à tela inicial de um celular, entra outro ícone, maior. Sem nenhum deles, o navegador mostra um ícone genérico, e entre dez abas abertas fica difícil encontrar a sua.',
      'Nesta aula você vai declarar um conjunto pequeno de ícones que cobre os casos mais comuns, sem a lista enorme de tamanhos que alguns geradores produzem.',
    ],
    objectives: [
      'Declarar o favicon e o ícone para tela inicial com `link rel="icon"` e `rel="apple-touch-icon"`',
      'Escolher formatos e tamanhos de ícones para cada uso',
      'Criar um favicon em SVG que acompanha o tema escuro do sistema',
      'Diagnosticar por que um favicon não aparece',
    ],
    priorKnowledge: [
      'Elementos `link` no `head` (aula 4.1).',
      'Formatos de imagem (HTML Básico, aula 3.4).',
    ],
    body: [
      { type: 'heading', text: 'Um conjunto mínimo e suficiente' },
      {
        type: 'code',
        sample: html(`
          <link rel="icon" href="/favicon.ico" sizes="32x32">
          <link rel="icon" href="/icone.svg" type="image/svg+xml">
          <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        `),
        explanation: [
          '`favicon.ico` de 32 × 32 pixels: aceito por todos os navegadores, inclusive os antigos. Muitos procuram `/favicon.ico` na raiz do site mesmo sem a declaração.',
          '`icone.svg`: um único arquivo vetorial que fica nítido em qualquer tamanho e densidade de tela. Os navegadores que o aceitam preferem o SVG.',
          '`apple-touch-icon.png` de 180 × 180 pixels: usado quando a página é adicionada à tela inicial no iPhone e no iPad, e por outros sistemas que procuram esse nome.',
        ],
      },
      { type: 'heading', text: 'Desenhando para tamanhos pequenos' },
      {
        type: 'list',
        items: [
          'Em 16 × 16 pixels, cabe uma forma ou uma letra, não uma logomarca com texto.',
          'Use contraste alto e poucas cores; detalhes finos desaparecem.',
          'Teste sobre fundo claro e escuro: as abas mudam de cor com o tema do navegador.',
          'No ícone de tela inicial, deixe margem e use fundo opaco: o sistema arredonda os cantos e pode preencher a transparência com preto.',
        ],
      },
      { type: 'heading', text: 'Favicon em SVG que acompanha o tema' },
      {
        type: 'code',
        sample: text(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
            <style>
              rect { fill: #1d4ed8; }
              @media (prefers-color-scheme: dark) {
                rect { fill: #93c5fd; }
              }
            </style>
            <rect x="4" y="4" width="24" height="24" rx="6"/>
          </svg>
        `),
        explanation: [
          'O SVG pode conter CSS. A media query `prefers-color-scheme` troca a cor quando o sistema está no tema escuro.',
          'Quem recebe o `.ico` vê a versão fixa; o SVG é uma melhoria para quem o aceita.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Quando o favicon não aparece',
        text: 'Navegadores guardam favicons em cache por muito tempo. Antes de procurar o erro, abra o endereço do ícone diretamente: se ele não carregar, o caminho está errado. Se carregar, teste em uma janela anônima ou mude o nome do arquivo.',
      },
      {
        type: 'comparison',
        title: 'Declaração dos ícones de um site',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <link rel="shortcut icon" href="logo-completo-com-texto.png">
            `),
            comment:
              'Usa a logomarca inteira, com texto, que fica ilegível em 16 pixels. `shortcut` é um valor antigo, desnecessário hoje, e não há ícone para a tela inicial.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <link rel="icon" href="/favicon.ico" sizes="32x32">
              <link rel="apple-touch-icon" href="/apple-touch-icon.png">
            `),
            comment:
              'Funciona em todos os navegadores e na tela inicial. O `.ico` pode ficar borrado em telas de alta densidade.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <link rel="icon" href="/favicon.ico" sizes="32x32">
              <link rel="icon" href="/icone.svg" type="image/svg+xml">
              <link rel="apple-touch-icon" href="/apple-touch-icon.png">
            `),
            comment:
              'Acrescenta o SVG, nítido em qualquer tela e capaz de se adaptar ao tema escuro, mantendo o `.ico` para os navegadores que não o aceitam.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'O ícone do seu site',
        steps: [
          'Escreva no laboratório um SVG de 32 × 32 com uma forma simples ou uma letra, e veja-o em tamanho grande.',
          'Acrescente a media query `prefers-color-scheme: dark` com uma segunda cor.',
          'Salve o arquivo como `icone.svg` em um projeto seu e declare-o no `head` junto com o `.ico`.',
          'Abra a página, mude o tema do sistema e observe a aba.',
        ],
        sample: html(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="256" height="256">
            <style>
              circle { fill: #047857; }
            </style>
            <circle cx="16" cy="16" r="12"/>
          </svg>
        `),
        expected:
          'O ícone aparece na aba, e a cor muda quando o tema do sistema muda (em navegadores que aceitam favicon em SVG).',
        hint: 'Os atributos `width` e `height` do exemplo só servem para ver o ícone grande no laboratório; retire-os no arquivo final.',
      },
    ],
    mistakes: [
      {
        title: 'Logomarca com texto como favicon',
        description: 'Em 16 pixels o texto vira um borrão. Use um símbolo ou uma letra.',
      },
      {
        title: 'Caminho errado sem perceber',
        description:
          'O navegador não mostra erro visível; o ícone genérico continua. Abra o endereço do ícone diretamente para conferir.',
      },
      {
        title: 'Dezenas de tamanhos declarados',
        description:
          'Listas longas, herdadas de geradores antigos, aumentam o `head` sem benefício. Três declarações cobrem os casos comuns.',
      },
    ],
    reflection: [
      {
        question: 'Por que manter o `.ico` se o SVG é melhor?',
        answer:
          'Porque nem todos os navegadores aceitam favicon em SVG, e alguns programas procuram `/favicon.ico` na raiz sem ler o `head`. O `.ico` garante o mínimo; o SVG melhora onde é aceito.',
      },
      {
        question: 'Que relação o favicon tem com a usabilidade?',
        answer:
          'Ele permite reconhecer a aba e o favorito sem ler o texto, que costuma estar cortado. Um ícone claro e distinto economiza tempo de quem trabalha com várias abas.',
      },
    ],
    summary: [
      'Três declarações cobrem os casos comuns: `.ico` de 32 pixels, SVG e `apple-touch-icon` de 180 pixels.',
      'Ícones pequenos precisam de formas simples e contraste alto.',
      'Um favicon em SVG pode mudar de cor com `prefers-color-scheme`.',
      'Para diagnosticar, abra o endereço do ícone e lembre-se do cache.',
    ],
    glossary: [
      {
        term: 'Favicon',
        definition: 'Ícone do site exibido em abas, favoritos e histórico.',
      },
      {
        term: 'ICO',
        definition:
          'Formato de arquivo de ícone aceito por todos os navegadores, que pode conter vários tamanhos.',
      },
      {
        term: 'Apple touch icon',
        definition: 'Ícone usado quando a página é adicionada à tela inicial de um dispositivo.',
      },
      {
        term: 'Densidade de tela',
        definition:
          'Quantidade de pixels físicos por pixel CSS; telas densas exigem imagens maiores para ficarem nítidas.',
      },
    ],
    nextStep:
      'Com o `head` completo, falta a parte que mais pesa para buscadores: o conteúdo e a estrutura do `body`. A próxima aula reúne as boas práticas de SEO no HTML.',
    selfCheck: [
      {
        question: 'Que tamanho de imagem usar no `apple-touch-icon`?',
        answer: '180 × 180 pixels.',
      },
      {
        question: 'Como fazer um favicon que muda de cor no tema escuro?',
        answer: 'Com um favicon em SVG que contém a media query `prefers-color-scheme: dark`.',
      },
      {
        question: 'O ícone não aparece. Qual é o primeiro teste?',
        answer: 'Abrir o endereço do arquivo diretamente para ver se o caminho está correto.',
      },
    ],
    estimatedMinutes: 30,
    references: [
      {
        title: "What's in the head? Web page metadata — Adding custom icons",
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Webpage_metadata`,
      },
      {
        title: 'Attribute rel: icon',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Attributes/rel`,
      },
      {
        title: 'Define a favicon to show in search results',
        source: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/favicon-in-search',
      },
    ],
  },

  'boas-praticas-de-seo-na-estrutura-do-html': {
    introduction: [
      'SEO (otimização para buscadores) tem fama de conjunto de truques. Os próprios buscadores dizem o contrário: eles tentam mostrar as páginas mais úteis para quem busca, e o que mais ajuda é conteúdo claro, escrito para pessoas, em HTML que um programa consegue entender. Boa parte disso você já aprendeu: títulos hierárquicos, elementos semânticos, textos alternativos e links descritivos.',
      'Nesta aula você vai revisar a estrutura de uma página com o olhar de um buscador e de um leitor de tela, que se parecem bastante, e separar o que de fato ajuda do que é mito.',
    ],
    objectives: [
      'Relacionar elementos semânticos, títulos e links descritivos com a compreensão da página por buscadores',
      'Avaliar a estrutura de uma página quanto a títulos, links, imagens e endereços',
      'Diferenciar práticas recomendadas de mitos e práticas consideradas spam',
      'Revisar uma página real e propor correções priorizadas',
    ],
    priorKnowledge: [
      'Elementos semânticos e hierarquia de títulos (aulas 1.1 a 1.3).',
      '`title`, `description` e `canonical` (aulas 4.1 e 4.2).',
    ],
    body: [
      { type: 'heading', text: 'Como o buscador lê uma página' },
      {
        type: 'paragraph',
        text: 'O robô do buscador baixa o HTML, segue os links para descobrir outras páginas e tenta entender do que cada uma trata. Ele não "vê" o design: lê texto, títulos, links, textos alternativos e a estrutura. Um leitor de tela faz algo muito parecido. Por isso, quase tudo o que torna uma página acessível também a torna compreensível para buscadores.',
      },
      { type: 'heading', text: 'O que ajuda' },
      {
        type: 'list',
        items: [
          '**Um título principal que diz o assunto**: o `h1`, coerente com o `title`, e títulos de seção (`h2`, `h3`) que descrevem o conteúdo que introduzem.',
          '**Links com texto descritivo**: "Tabela de preços dos planos" diz para onde o link leva; "clique aqui" não diz nada a ninguém.',
          '**Links de verdade**: `<a href>`. O buscador segue `href`; um `div` com evento de clique não é um link para ele.',
          '**Texto alternativo nas imagens** que transmitem informação, e nomes de arquivo legíveis (`mochila-azul.jpg`, não `IMG_4821.jpg`).',
          '**Endereços legíveis**: `/cursos/fotografia` é melhor que `/pagina.php?id=372`.',
          '**Conteúdo em texto**: informações dentro de imagens ou só disponíveis depois de cliques e scripts são mais difíceis de indexar.',
          '**Idioma correto**: o atributo `lang` no `html`, para que a página apareça para quem busca no idioma certo.',
        ],
      },
      { type: 'heading', text: 'O que não ajuda (ou prejudica)' },
      {
        type: 'list',
        items: [
          '`<meta name="keywords">`: ignorada pelo Google há muitos anos.',
          'Repetir palavras-chave no texto, no `title` ou em textos alternativos: é considerado spam.',
          'Texto escondido (mesma cor do fundo, fora da tela) para buscadores: viola as diretrizes e pode tirar a página dos resultados.',
          'Vários `h1` só "para dar peso": a hierarquia confusa prejudica a leitura sem benefício.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'HTML é só uma parte',
        text: 'Velocidade, uso em celular, conteúdo original e links de outros sites também contam, e nada disso se resolve só com marcação. Esta aula trata da parte que depende do HTML. Desconfie de promessas de "primeira posição garantida".',
      },
      { type: 'heading', text: 'Exemplo: a mesma página, duas estruturas' },
      {
        type: 'comparison',
        title: 'Página de um curso',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="topo"><img src="IMG_0042.png"></div>
              <div class="titulo-grande">Fotografia</div>
              <div class="texto">Curso, curso de fotografia, fotografia curso barato.</div>
              <div onclick="location='/inscricao'">Clique aqui</div>
            `),
            comment:
              'Nenhum título real, imagem sem `alt` e com nome sem sentido, texto com palavras repetidas e um "link" que o buscador não segue e o teclado não alcança.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <header><img src="logo-escola-foco.svg" alt="Escola Foco"></header>
              <main>
                <h1>Curso de fotografia</h1>
                <p>Aprenda a fotografar com o celular em 6 encontros.</p>
                <a href="/inscricao">Clique aqui</a>
              </main>
            `),
            comment:
              'Estrutura semântica, `h1` e imagem com `alt`. O link é real, mas "Clique aqui" não descreve o destino.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <header><img src="logo-escola-foco.svg" alt="Escola Foco"></header>
              <main>
                <h1>Curso de fotografia para iniciantes</h1>
                <p>Aprenda a fotografar com o celular em 6 encontros aos sábados, no Recife.</p>
                <h2>Conteúdo</h2>
                <ul>
                  <li>Luz natural e enquadramento</li>
                  <li>Edição no próprio celular</li>
                </ul>
                <a href="/cursos/fotografia/inscricao">Inscreva-se no curso de fotografia</a>
              </main>
            `),
            comment:
              'Título específico, texto informativo, seções com títulos, lista do conteúdo e um link que descreve o destino, com endereço legível.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Revisão de SEO de uma página',
        steps: [
          'Escolha uma página de um projeto seu ou a página de um pequeno negócio local.',
          'Instale ou use uma extensão de visualização de títulos (ou o painel de acessibilidade do DevTools) e liste os títulos da página em ordem.',
          'Faça a lista de verificação: `title` específico, `description`, um `h1` coerente, títulos de seção descritivos, `alt` nas imagens informativas, textos de link, `lang`, `canonical`.',
          'Priorize três correções pelo impacto para quem lê e escreva a versão corrigida do trecho mais problemático.',
        ],
        expected:
          'Uma lista com os problemas encontrados, as três correções priorizadas com justificativa e o trecho reescrito.',
        hint: 'Leia só os títulos e os textos de link da página: se fizerem sentido sozinhos, a estrutura está boa para buscadores e leitores de tela.',
      },
    ],
    mistakes: [
      {
        title: 'Acreditar na meta keywords',
        description:
          'Ela é ignorada pelos principais buscadores. O conteúdo visível é o que conta.',
      },
      {
        title: 'Escrever para o robô',
        description:
          'Textos repetitivos afastam as pessoas e são penalizados como spam. Escreva para quem vai ler.',
      },
      {
        title: 'Navegação só com JavaScript',
        description:
          'Elementos clicáveis sem `href` não são seguidos pelos robôs. Use `<a href>` para navegar.',
      },
    ],
    reflection: [
      {
        question: 'Por que acessibilidade e SEO costumam andar juntos?',
        answer:
          'Porque leitores de tela e robôs de busca dependem da mesma coisa: estrutura e texto que um programa consegue interpretar. Títulos hierárquicos, `alt`, links descritivos e elementos semânticos ajudam os dois.',
      },
      {
        question: 'Uma página com o HTML perfeito vai aparecer em primeiro lugar?',
        answer:
          'Não necessariamente. O HTML permite que o buscador entenda a página; a posição depende também da utilidade do conteúdo, da concorrência, da velocidade e de links de outros sites.',
      },
    ],
    summary: [
      'Buscadores leem texto, títulos, links e textos alternativos, como um leitor de tela.',
      'Ajudam: `h1` claro, títulos descritivos, links reais e descritivos, `alt`, endereços legíveis e `lang`.',
      'Não ajudam: meta keywords, repetição de palavras e texto escondido, que é considerado spam.',
      'HTML bem estruturado é necessário, mas não garante posição nos resultados.',
    ],
    glossary: [
      {
        term: 'SEO',
        definition:
          'Otimização para buscadores: práticas que ajudam páginas a serem encontradas e compreendidas.',
      },
      {
        term: 'Texto âncora',
        definition: 'O texto clicável de um link, que indica o destino a pessoas e buscadores.',
      },
      {
        term: 'Spam (em busca)',
        definition:
          'Práticas que tentam manipular resultados, como repetição de palavras e texto escondido.',
      },
    ],
    nextStep:
      'O módulo 5 trata de documentos extensos e da integração com CSS e JavaScript: sumários, âncoras, ganchos para estilos e scripts, e manutenção do HTML.',
    selfCheck: [
      {
        question: 'A `meta name="keywords"` ajuda no Google?',
        answer: 'Não, ela é ignorada.',
      },
      {
        question: 'Por que `<div onclick>` é pior que `<a href>` para navegação?',
        answer:
          'Porque buscadores seguem `href`, não eventos de clique, e o `div` não é acessível por teclado nem anunciado como link.',
      },
      {
        question: 'Cite duas práticas de HTML que ajudam ao mesmo tempo a acessibilidade e o SEO.',
        answer:
          'Por exemplo: títulos hierárquicos e descritivos; textos de link que descrevem o destino; `alt` em imagens informativas.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Search Engine Optimization (SEO) Starter Guide',
        source: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
      },
      {
        title: 'Spam policies for Google web search',
        source: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/essentials/spam-policies',
      },
      {
        title: 'Make your links crawlable',
        source: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable',
      },
    ],
  },
};
