import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Básico — Módulo 5: Layout e responsividade essenciais (aulas 5.1 a 5.3)
// Introdução em espiral: Flexbox e Grid são aprofundados no CSS Intermediário.

export const MODULE_5A: CourseLessonContent = {
  'introducao-ao-flexbox': {
    introduction: [
      'No módulo 4, colocar itens lado a lado exigiu `inline-block`, com seus espaços estranhos entre elementos, ou posicionamento, que não reage ao conteúdo. O **Flexbox** foi criado exatamente para isso: distribuir itens em **uma direção**, uma linha ou uma coluna, controlando o espaço entre eles e o alinhamento.',
      'Nesta aula você vai transformar um elemento em contêiner flex, distribuir e alinhar seus itens e montar um menu e uma barra de cabeçalho. O CSS Intermediário aprofunda o Flexbox com crescimento, encolhimento e ordem dos itens.',
    ],
    objectives: [
      'Diferenciar contêiner flex e itens flex',
      'Aplicar `display: flex` e definir a direção com `flex-direction`',
      'Distribuir os itens no eixo principal com `justify-content` e `gap`',
      'Alinhar os itens no eixo transversal com `align-items`',
      'Permitir a quebra de linha dos itens com `flex-wrap`',
    ],
    priorKnowledge: [
      'Reconhecer os tipos de exibição (aula 4.3).',
      'Aplicar padding e margem (aula 4.1).',
      'Escrever listas no HTML (HTML Básico, aula 4.1).',
    ],
    body: [
      { type: 'heading', text: 'Contêiner e itens' },
      {
        type: 'code',
        sample: css(`
          .menu {
            display: flex;
          }
        `),
        explanation: [
          'O elemento com `display: flex` é o **contêiner**. Seus **filhos diretos** viram **itens flex** e passam a ser distribuídos em linha, lado a lado.',
          'Netos não são afetados: o Flexbox atua só um nível abaixo.',
          'Diferentemente do `inline-block`, não há espaço extra entre os itens, e as margens dos itens não colapsam.',
        ],
      },
      { type: 'heading', text: 'Dois eixos' },
      {
        type: 'paragraph',
        text: 'O Flexbox trabalha com um **eixo principal**, a direção em que os itens são colocados, e um **eixo transversal**, perpendicular a ele. Com `flex-direction: row` (padrão), o eixo principal é horizontal; com `column`, vertical. As propriedades de alinhamento se referem aos eixos, e não a "horizontal" e "vertical": por isso, ao trocar a direção, elas trocam de sentido.',
      },
      {
        type: 'code',
        sample: css(`
          .barra {
            display: flex;
            flex-direction: row;          /* eixo principal: horizontal */
            justify-content: space-between; /* distribui no eixo principal */
            align-items: center;          /* alinha no eixo transversal */
            gap: 1rem;                    /* espaço entre os itens */
          }
        `),
        explanation: [
          '`justify-content`: `flex-start` (padrão), `center`, `flex-end`, `space-between` (espaço só entre os itens), `space-around` e `space-evenly`.',
          '`align-items`: `stretch` (padrão: os itens esticam até a altura da linha), `flex-start`, `center`, `flex-end`, `baseline`.',
          '`gap` define o espaço entre os itens, sem espaço nas bordas e sem margens a ajustar.',
        ],
      },
      { type: 'heading', text: 'Quebra de linha' },
      {
        type: 'code',
        sample: css(`
          .etiquetas {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
          }
        `),
        explanation: [
          'Por padrão (`nowrap`), todos os itens ficam em uma única linha e encolhem para caber, podendo vazar.',
          'Com `wrap`, os itens que não cabem passam para a linha seguinte.',
        ],
      },
      {
        type: 'example',
        title: 'Cabeçalho com logo e menu',
        text: 'Um cabeçalho comum combina dois contêineres flex: um para separar o logo do menu, outro para alinhar os links.',
        sample: html(`
          <header class="topo">
            <a href="/" class="logo">Minha página</a>
            <nav>
              <ul class="menu">
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#projetos">Projetos</a></li>
                <li><a href="#contato">Contato</a></li>
              </ul>
            </nav>
          </header>
        `),
        explanation: [
          '`.topo { display: flex; justify-content: space-between; align-items: center; }` coloca o logo à esquerda e o menu à direita, centralizados verticalmente.',
          '`.menu { display: flex; gap: 1rem; list-style: none; padding: 0; }` coloca os itens do menu lado a lado. São dois contêineres flex: o `header` e a `ul`.',
          'A estrutura semântica (`nav`, `ul`, `li`) permanece; o Flexbox muda apenas a disposição.',
        ],
      },
      {
        type: 'comparison',
        title: 'Itens de menu lado a lado',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .menu li {
                position: absolute;
              }
              .menu li:nth-child(2) { left: 100px; }
              .menu li:nth-child(3) { left: 200px; }
            `),
            comment:
              'Coordenadas fixas: um texto mais longo sobrepõe o item seguinte, e acrescentar um item exige uma nova regra.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .menu li {
                display: inline-block;
                margin-right: 1rem;
              }
            `),
            comment:
              'Os itens acompanham o tamanho do texto, mas há um espaço extra vindo do HTML, uma margem sobrando depois do último item e nenhum controle simples de alinhamento vertical.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .menu {
                display: flex;
                flex-wrap: wrap;
                gap: 1rem;
              }
            `),
            comment:
              'O contêiner distribui os itens, `gap` define o espaço só entre eles e `wrap` evita vazamento em telas estreitas. Acrescentar um item não exige mudar o CSS.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Montando um cabeçalho com Flexbox',
        steps: [
          'Escreva o cabeçalho do exemplo, com logo e um menu de três links.',
          'Aplique Flexbox ao `header` para colocar o logo à esquerda e o menu à direita.',
          'Aplique Flexbox à lista do menu, com `gap: 1rem`, e retire os marcadores e o padding da lista.',
          'Teste `justify-content` com `center`, `space-around` e `space-evenly` e observe as diferenças.',
          'Mude o `flex-direction` do `header` para `column` e observe como `align-items: center` passa a atuar na horizontal.',
        ],
        expected:
          'Com `space-between`, logo e menu ficam nos extremos, alinhados ao centro na vertical. Com `column`, os dois ficam empilhados e centralizados horizontalmente, porque o eixo transversal virou o horizontal.',
        hint: 'No DevTools do Chrome e do Firefox, um botão "flex" ao lado do elemento no painel Elements desenha os eixos e os espaços do contêiner.',
      },
    ],
    mistakes: [
      {
        title: 'Aplicar `display: flex` aos itens em vez do contêiner',
        description: 'Para colocar os `li` lado a lado, o `display: flex` vai na `ul`, o pai.',
      },
      {
        title: 'Pensar em "horizontal" e "vertical"',
        description:
          '`justify-content` age no eixo principal e `align-items` no transversal. Com `flex-direction: column`, eles trocam de direção.',
      },
      {
        title: 'Margens para espaçar itens',
        description: 'Margens deixam sobra no último item. Use `gap` no contêiner.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o Flexbox é mais adequado que o posicionamento para distribuir itens de um menu?',
        answer:
          'Porque o contêiner calcula a posição de cada item a partir do tamanho real do conteúdo e do espaço disponível; com posicionamento, as coordenadas são fixas e não reagem a mudanças.',
      },
      {
        question:
          'Por que as propriedades do Flexbox usam "eixo principal" em vez de "horizontal"?',
        answer:
          'Porque a direção pode mudar com `flex-direction`. Descrever o alinhamento em relação aos eixos permite que a mesma propriedade funcione em linhas e colunas.',
      },
    ],
    summary: [
      '`display: flex` transforma o elemento em contêiner e seus filhos diretos em itens.',
      '`flex-direction` define o eixo principal (`row` ou `column`).',
      '`justify-content` distribui os itens no eixo principal; `align-items` os alinha no transversal.',
      '`gap` define o espaço entre os itens; `flex-wrap: wrap` permite quebrar linhas.',
      'Flexbox é a ferramenta para layouts em uma dimensão.',
    ],
    glossary: [
      { term: 'Contêiner flex', definition: 'Elemento com `display: flex`.' },
      { term: 'Item flex', definition: 'Filho direto de um contêiner flex.' },
      { term: 'Eixo principal', definition: 'Direção em que os itens flex são colocados.' },
      { term: 'Eixo transversal', definition: 'Direção perpendicular ao eixo principal.' },
      { term: '`gap`', definition: 'Espaço entre os itens de um contêiner flex ou grid.' },
    ],
    nextStep:
      'O Flexbox organiza itens em uma direção. Quando o layout precisa de linhas e colunas ao mesmo tempo, como uma galeria ou a estrutura de uma página, o CSS Grid é a ferramenta adequada. Ele é o tema da próxima aula.',
    selfCheck: [
      {
        question:
          'Com `flex-direction: column`, qual propriedade centraliza os itens na horizontal?',
        answer: '`align-items: center`.',
      },
      {
        question:
          'Qual valor de `justify-content` coloca o primeiro item no início, o último no fim e distribui o espaço entre eles?',
        answer: '`space-between`.',
      },
      {
        question: 'Os netos de um contêiner flex são itens flex?',
        answer: 'Não, apenas os filhos diretos.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Flexbox',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/CSS_layout/Flexbox`,
      },
      {
        title: 'Flexbox',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/flexbox',
      },
      {
        title: 'CSS Flexible Box Layout Module Level 1',
        source: 'W3C',
        url: 'https://www.w3.org/TR/css-flexbox-1/',
      },
    ],
  },

  'introducao-ao-css-grid': {
    introduction: [
      'Uma galeria de fotos, um painel de cartões, a estrutura de uma página com cabeçalho, conteúdo, barra lateral e rodapé: todos esses layouts são organizados em **linhas e colunas ao mesmo tempo**. O **CSS Grid** permite descrever essa grade no contêiner e deixar o navegador colocar os itens.',
      'Nesta aula você vai definir colunas e linhas, usar a unidade `fr`, criar grades que se adaptam com `repeat()` e `minmax()` e fazer um item ocupar mais de uma coluna. O CSS Intermediário aprofunda o Grid com áreas nomeadas e posicionamento explícito.',
    ],
    objectives: [
      'Diferenciar o uso de Grid (duas dimensões) e Flexbox (uma dimensão)',
      'Definir colunas com `grid-template-columns` e a unidade `fr`',
      'Criar grades adaptáveis com `repeat()`, `auto-fit` e `minmax()`',
      'Fazer um item ocupar várias colunas com `grid-column: span`',
    ],
    priorKnowledge: [
      'Usar contêineres e `gap` do Flexbox (aula 5.1).',
      'Usar `box-sizing: border-box` e `max-width` (aulas 4.2 e 4.4).',
    ],
    body: [
      { type: 'heading', text: 'Definindo a grade' },
      {
        type: 'code',
        sample: css(`
          .galeria {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 1rem;
          }
        `),
        explanation: [
          '`display: grid` transforma o elemento em contêiner grid; seus filhos diretos viram itens.',
          '`grid-template-columns` define as colunas. Aqui, três colunas iguais.',
          'A unidade `fr` (fração) divide o espaço **que sobra** depois do `gap`: `1fr 2fr` faz a segunda coluna ter o dobro da primeira.',
          'Os itens são colocados automaticamente, da esquerda para a direita, criando novas linhas conforme necessário.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          .pagina {
            display: grid;
            grid-template-columns: 15rem 1fr;
            gap: 2rem;
          }
        `),
        explanation: [
          'Colunas podem misturar unidades: uma barra lateral de 15rem e o conteúdo ocupando o resto.',
          '`grid-template-rows` define as linhas da mesma forma, mas, na maioria dos casos, as linhas podem ficar com a altura do conteúdo.',
        ],
      },
      { type: 'heading', text: 'Repetição e grades adaptáveis' },
      {
        type: 'code',
        sample: css(`
          .cartoes {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
            gap: 1.5rem;
          }
        `),
        explanation: [
          '`repeat(3, 1fr)` equivale a `1fr 1fr 1fr`.',
          '`minmax(16rem, 1fr)`: cada coluna tem no mínimo 16rem e, no máximo, uma fração do espaço.',
          '`auto-fit`: o navegador cria **quantas colunas couberem**. Em uma tela larga, quatro; em um tablet, duas; em um celular, uma. Tudo isso sem nenhuma media query.',
        ],
      },
      { type: 'heading', text: 'Itens que ocupam várias células' },
      {
        type: 'code',
        sample: css(`
          .destaque {
            grid-column: span 2;
          }
        `),
        explanation: [
          'O item ocupa duas colunas; os seguintes continuam sendo colocados automaticamente.',
          'De forma análoga, `grid-row: span 2` ocupa duas linhas.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Grid ou Flexbox?',
        text: 'Pense na direção: se os itens se organizam em **uma** direção e o tamanho de cada um vem do conteúdo (um menu, uma barra de botões), use Flexbox. Se você quer **alinhar em linhas e colunas** ao mesmo tempo (cartões do mesmo tamanho, a estrutura da página), use Grid. Os dois convivem: um cartão dentro de uma grade pode usar Flexbox internamente.',
      },
      {
        type: 'comparison',
        title: 'Galeria de cartões',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .cartao {
                display: inline-block;
                width: 31%;
                margin: 1%;
              }
            `),
            comment:
              'Porcentagens aproximadas para "caber três": sobra espaço irregular, o espaço do HTML entre os elementos atrapalha e, em um celular, os três cartões ficam estreitos demais.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .galeria {
                display: flex;
                flex-wrap: wrap;
                gap: 1rem;
              }
              .cartao {
                width: 300px;
              }
            `),
            comment:
              'Os cartões quebram de linha e têm espaçamento regular, mas a última linha fica desalinhada da grade, e sobra espaço à direita quando a largura não é múltipla de 300px.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .galeria {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
                gap: 1rem;
              }
            `),
            comment:
              'O contêiner define a grade: as colunas preenchem a largura, todos os cartões se alinham em linhas e colunas e o número de colunas se adapta à tela.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma galeria adaptável',
        steps: [
          'Crie uma `section` com a classe `galeria` contendo seis `article`, cada um com um título e um parágrafo.',
          'Transforme a `section` em uma grade de três colunas iguais com `gap: 1rem`.',
          'Faça o primeiro `article` ocupar duas colunas.',
          'Troque a definição das colunas por `repeat(auto-fit, minmax(14rem, 1fr))`.',
          'Reduza a largura da janela aos poucos e observe o número de colunas.',
        ],
        expected:
          'Com três colunas fixas, o primeiro artigo ocupa duas e os demais se acomodam. Com `auto-fit` e `minmax`, o número de colunas diminui conforme a janela encolhe, até uma só coluna em telas estreitas.',
        hint: 'O DevTools tem um botão "grid" no painel Elements que desenha as linhas e numera as colunas.',
      },
    ],
    mistakes: [
      {
        title: 'Definir a largura dos itens em vez das colunas',
        description:
          'No Grid, quem define o tamanho é o contêiner, em `grid-template-columns`. Larguras nos itens costumam brigar com a grade.',
      },
      {
        title: 'Esquecer o `gap` e usar margens',
        description:
          'Margens nos itens somam espaço nas bordas da grade. `gap` cria espaço só entre as células.',
      },
      {
        title: 'Usar Grid para tudo, ou Flexbox para tudo',
        description:
          'Escolha pela dimensão do layout: uma direção (Flexbox) ou linhas e colunas (Grid).',
      },
    ],
    reflection: [
      {
        question:
          'Por que `repeat(auto-fit, minmax(16rem, 1fr))` dispensa media queries em uma galeria?',
        answer:
          'Porque o navegador calcula quantas colunas de pelo menos 16rem cabem na largura disponível e distribui o espaço restante entre elas, recalculando sempre que a largura muda.',
      },
      {
        question: 'Em que situação você usaria Flexbox dentro de um item de Grid?',
        answer:
          'Quando o conteúdo de um item precisa ser organizado em uma direção, por exemplo, uma linha com ícone, título e botão dentro de um cartão que faz parte de uma grade.',
      },
    ],
    summary: [
      '`display: grid` cria uma grade de linhas e colunas no contêiner.',
      '`grid-template-columns` define as colunas; `fr` divide o espaço livre.',
      '`repeat(auto-fit, minmax(min, 1fr))` cria grades que se adaptam à largura.',
      '`grid-column: span n` faz um item ocupar várias colunas.',
      'Grid para duas dimensões; Flexbox para uma.',
    ],
    glossary: [
      { term: 'Contêiner grid', definition: 'Elemento com `display: grid`.' },
      { term: '`fr`', definition: 'Unidade que representa uma fração do espaço livre da grade.' },
      {
        term: '`minmax()`',
        definition: 'Função que define um tamanho mínimo e máximo para uma faixa.',
      },
      { term: '`auto-fit`', definition: 'Valor de `repeat()` que cria quantas colunas couberem.' },
    ],
    nextStep:
      'Grades adaptáveis são o primeiro passo do design responsivo. A próxima aula trata dos outros fundamentos: a meta tag viewport, as medidas fluidas e as imagens que se ajustam à tela.',
    selfCheck: [
      {
        question:
          'Em `grid-template-columns: 200px 1fr 1fr`, em um contêiner de 800px sem gap, qual a largura das colunas com `1fr`?',
        answer: '300px cada: sobram 600px, divididos em duas frações.',
      },
      {
        question: 'Como fazer um item ocupar três colunas?',
        answer: '`grid-column: span 3`.',
      },
      {
        question: 'Para uma barra de botões alinhados em uma linha, Grid ou Flexbox?',
        answer: 'Flexbox, pois o layout tem uma única direção.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Grids',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/CSS_layout/Grids`,
      },
      {
        title: 'Grid',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/grid',
      },
      {
        title: 'CSS Grid Layout Module Level 2',
        source: 'W3C',
        url: 'https://www.w3.org/TR/css-grid-2/',
      },
    ],
  },

  'design-responsivo-viewport-medidas-fluidas-e-imagens-flexiveis': {
    introduction: [
      'Mais da metade dos acessos à web vem de celulares, e as telas vão de 320px a mais de 2.500px de largura. **Design responsivo** é a prática de construir uma única página que se adapta a todas essas larguras, em vez de manter uma versão para cada aparelho.',
      'Nesta aula você vai entender o papel da meta tag viewport, construir layouts com medidas fluidas e fazer imagens se ajustarem ao espaço disponível. A próxima aula completa o tema com as media queries.',
    ],
    objectives: [
      'Explicar o papel da meta tag viewport em dispositivos móveis',
      'Aplicar medidas fluidas (`%`, `max-width`, `rem`) no lugar de larguras fixas',
      'Aplicar `max-width: 100%` e `height: auto` para tornar imagens flexíveis',
      'Verificar o comportamento de uma página em várias larguras com a emulação de dispositivos do DevTools',
    ],
    priorKnowledge: [
      'Escrever a meta tag viewport (HTML Básico, aula 2.3).',
      'Usar `max-width` e `overflow` (aula 4.4).',
      'Criar grades adaptáveis (aula 5.2).',
    ],
    body: [
      { type: 'heading', text: 'A meta tag viewport' },
      {
        type: 'code',
        sample: html(`<meta name="viewport" content="width=device-width, initial-scale=1">`),
        explanation: [
          'Sem essa linha, navegadores móveis desenham a página como se a tela tivesse cerca de 980px e depois a reduzem, deixando o texto minúsculo.',
          '`width=device-width` faz a largura de layout ser a largura real do aparelho; `initial-scale=1` começa sem zoom.',
          'Nunca acrescente `user-scalable=no` ou `maximum-scale=1`: isso impede o zoom, um recurso essencial para pessoas com baixa visão.',
        ],
      },
      { type: 'heading', text: 'Medidas fluidas' },
      {
        type: 'paragraph',
        text: 'Um layout fluido usa medidas que se ajustam ao espaço: porcentagens, `fr`, `max-width`, e não larguras fixas em pixels. Pixels continuam adequados para detalhes como bordas, mas larguras de contêineres, colunas e imagens devem poder encolher.',
      },
      {
        type: 'code',
        sample: css(`
          .conteudo {
            max-width: 70rem;
            margin-inline: auto;
            padding-inline: 1rem;
          }
        `),
        explanation: [
          'Em telas largas, o conteúdo fica limitado a 70rem e centralizado; em telas estreitas, ocupa toda a largura.',
          'O padding lateral impede que o texto encoste na borda da tela do celular.',
        ],
      },
      { type: 'heading', text: 'Imagens flexíveis' },
      {
        type: 'code',
        sample: css(`
          img {
            max-width: 100%;
            height: auto;
          }
        `),
        explanation: [
          'Uma imagem de 1200px em uma tela de 360px ultrapassa a borda. `max-width: 100%` impede que ela fique maior que seu contêiner.',
          '`height: auto` mantém a proporção. Sem ele, se o HTML tiver `height`, a imagem fica distorcida ao encolher.',
          'Os atributos `width` e `height` no HTML continuam recomendados: eles permitem ao navegador reservar o espaço antes do carregamento, evitando que a página "pule".',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Zoom e texto também são responsividade',
        text: 'Uma página responsiva também precisa funcionar com o zoom do navegador em 200% e com o tamanho de fonte aumentado nas configurações. Medidas em `rem` e alturas automáticas garantem isso; alturas fixas e textos em `px` com containers rígidos, não.',
      },
      {
        type: 'comparison',
        title: 'Página de artigo com imagem',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              body {
                width: 960px;
              }
              img {
                width: 900px;
              }
            `),
            comment:
              'Larguras fixas: em um celular, a página fica com rolagem horizontal ou minúscula. É o padrão de sites de antes dos smartphones.',
          },
          {
            verdict: 'correta',
            sample: css(`
              body {
                width: 90%;
              }
              img {
                width: 100%;
              }
            `),
            comment:
              'A página e a imagem acompanham a tela, mas em monitores largos as linhas de texto ficam longas demais, e imagens pequenas são esticadas e perdem nitidez.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .conteudo {
                max-width: 65ch;
                margin-inline: auto;
                padding-inline: 1rem;
              }
              img {
                max-width: 100%;
                height: auto;
              }
            `),
            comment:
              'O conteúdo é fluido até um limite confortável de leitura, e a imagem encolhe quando necessário, mas nunca é esticada além do seu tamanho original.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Tornando uma página fluida',
        steps: [
          'Crie uma página com a meta tag viewport, um título, dois parágrafos e uma imagem larga (com `width` e `height` no HTML).',
          'No DevTools, ative a emulação de dispositivo e escolha uma largura de 360px. Observe a rolagem horizontal.',
          'Aplique `max-width: 100%` e `height: auto` à imagem e um contêiner com `max-width` e `margin-inline: auto` ao conteúdo.',
          'Teste em 360px, 768px e 1280px.',
          'Remova a meta tag viewport e veja a página em modo de dispositivo. Volte a incluí-la.',
        ],
        expected:
          'Com as medidas fluidas, não há rolagem horizontal em nenhuma largura, a imagem mantém a proporção e o texto fica centralizado e limitado em telas largas. Sem a meta tag, o celular emulado mostra a página reduzida, com texto pequeno.',
        hint: 'Se houver rolagem horizontal, procure no DevTools o elemento mais largo que a tela: muitas vezes é uma imagem ou um elemento com `width` fixa.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer a meta tag viewport',
        description: 'Sem ela, nenhuma técnica responsiva funciona bem em celulares.',
      },
      {
        title: 'Bloquear o zoom',
        description: '`user-scalable=no` prejudica a acessibilidade. Não use.',
      },
      {
        title: '`width: 100%` em imagens',
        description: 'Estica imagens pequenas. `max-width: 100%` só reduz quando necessário.',
      },
    ],
    reflection: [
      {
        question:
          'Por que uma única página responsiva é preferível a versões separadas para celular e computador?',
        answer:
          'Porque há um só conteúdo para manter, e a página funciona em qualquer largura, inclusive em aparelhos que não existiam quando ela foi feita.',
      },
      {
        question: 'Por que `max-width` aparece em quase todas as técnicas desta aula?',
        answer:
          'Porque ele permite que o elemento encolha em telas pequenas e, ao mesmo tempo, impõe um limite em telas grandes. É a essência de uma medida fluida.',
      },
    ],
    summary: [
      'A meta tag viewport faz o celular usar sua largura real.',
      'Medidas fluidas (`%`, `fr`, `max-width`, `rem`) substituem larguras fixas.',
      '`img { max-width: 100%; height: auto; }` torna imagens flexíveis.',
      'Não bloqueie o zoom; teste em várias larguras com o DevTools.',
    ],
    glossary: [
      {
        term: 'Design responsivo',
        definition: 'Abordagem em que uma única página se adapta a diferentes tamanhos de tela.',
      },
      { term: 'Viewport', definition: 'Área visível da página no navegador.' },
      {
        term: 'Layout fluido',
        definition: 'Layout com medidas relativas que acompanham o espaço disponível.',
      },
    ],
    nextStep:
      'Medidas fluidas resolvem boa parte do problema, mas às vezes o layout precisa mudar de forma: um menu que vira coluna, uma barra lateral que desce para baixo do conteúdo. A próxima aula apresenta as media queries.',
    selfCheck: [
      {
        question: 'O que acontece em um celular sem a meta tag viewport?',
        answer: 'A página é desenhada com cerca de 980px e reduzida, com texto pequeno.',
      },
      {
        question: 'Por que `height: auto` acompanha `max-width: 100%` em imagens?',
        answer: 'Para manter a proporção quando a largura diminui.',
      },
      {
        question: 'Por que `user-scalable=no` deve ser evitado?',
        answer: 'Porque impede o zoom, prejudicando pessoas com baixa visão.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Responsive design',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/CSS_layout/Responsive_Design`,
      },
      {
        title: 'Responsive design',
        source: 'web.dev (Google)',
        url: 'https://web.dev/articles/responsive-web-design-basics',
      },
      {
        title: 'Understanding Success Criterion 1.4.10: Reflow',
        source: 'W3C (WAI)',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
      },
    ],
  },
};
