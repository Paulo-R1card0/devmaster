import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Básico — Módulo 4: Box model e posicionamento (aulas 4.4 a 4.6)

export const MODULE_4B: CourseLessonContent = {
  'largura-altura-e-overflow': {
    introduction: [
      'Uma caixa com altura fixa parece organizada até que alguém escreve um texto maior, aumenta o tamanho da fonte ou abre a página em um celular. Aí o conteúdo vaza por cima do elemento seguinte. Definir dimensões bem é, em grande parte, decidir **o que acontece quando o conteúdo não cabe**.',
      'Nesta aula você vai usar `width`, `height` e seus limites `min-` e `max-`, comparar medidas fixas e relativas e controlar o conteúdo excedente com `overflow`.',
    ],
    objectives: [
      'Aplicar `width`, `height`, `max-width` e `min-height` a elementos de bloco',
      'Diferenciar a altura definida pelo conteúdo de uma altura fixa',
      'Controlar o conteúdo excedente com os valores de `overflow`',
      'Escolher limites (`max-width`, `min-height`) em vez de medidas fixas quando o conteúdo varia',
    ],
    priorKnowledge: [
      'Usar `box-sizing: border-box` (aula 4.2).',
      'Reconhecer elementos de bloco e inline (aula 4.3).',
      'Usar unidades `%`, `rem` e `ch` (aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'Largura: automática, fixa ou limitada' },
      {
        type: 'list',
        items: [
          '`width: auto` (padrão em blocos): ocupa toda a largura disponível, descontadas as margens.',
          '`width: 600px`: largura fixa. Em uma tela de 360px, a caixa passa da borda e gera rolagem horizontal.',
          '`width: 80%`: proporcional ao elemento pai.',
          '`max-width: 600px`: ocupa a largura disponível, **até** 600px. Em telas pequenas, encolhe; em telas grandes, para de crescer.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          .artigo {
            max-width: 65ch;
            margin-inline: auto;
            padding-inline: 1rem;
          }
        `),
        explanation: [
          '`65ch` limita a linha a cerca de 65 caracteres, uma medida confortável para leitura.',
          'Combinado com `margin-inline: auto`, o artigo fica centralizado em telas largas e ocupa toda a largura em telas estreitas.',
        ],
      },
      { type: 'heading', text: 'Altura: deixe o conteúdo decidir' },
      {
        type: 'paragraph',
        text: 'Por padrão, `height: auto`: a caixa cresce para caber o conteúdo. Fixar a altura raramente é necessário e é a principal causa de texto vazando. Quando você precisa de uma altura mínima, por exemplo para alinhar visualmente cartões, use `min-height`: a caixa tem pelo menos aquela altura, mas cresce se o conteúdo for maior.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Porcentagem na altura',
        text: '`height: 50%` só funciona se o elemento pai tiver uma altura definida. Com o pai em `height: auto`, a porcentagem é ignorada. Para alturas relativas à janela, há a unidade `vh` (1vh = 1% da altura da janela), mas use `min-height`, e não `height`, para não cortar conteúdo.',
      },
      { type: 'heading', text: 'Quando o conteúdo não cabe: `overflow`' },
      {
        type: 'code',
        sample: css(`
          .visivel  { overflow: visible; } /* padrão: o conteúdo vaza para fora */
          .oculto   { overflow: hidden; }  /* o excedente é cortado */
          .rolagem  { overflow: scroll; }  /* barras de rolagem sempre */
          .auto     { overflow: auto; }    /* barras só se necessário */

          .codigo {
            overflow-x: auto; /* rolagem apenas na horizontal */
          }
        `),
        explanation: [
          '`visible` é o padrão: o conteúdo continua sendo desenhado fora da caixa, sobre os elementos seguintes.',
          '`hidden` corta o conteúdo. Texto cortado é texto perdido: use apenas para elementos decorativos.',
          '`auto` mostra barras de rolagem só quando o conteúdo excede a caixa. É a escolha mais segura para tabelas largas e blocos de código.',
          '`overflow-x` e `overflow-y` controlam cada eixo separadamente.',
        ],
      },
      {
        type: 'example',
        title: 'Tabela larga em tela estreita',
        text: 'Uma tabela com muitas colunas não cabe em um celular. Envolver a tabela em um contêiner com rolagem horizontal mantém o restante da página no lugar.',
        sample: html(`
          <div class="tabela-rolavel">
            <table>...</table>
          </div>
        `),
        explanation: [
          'Com `.tabela-rolavel { overflow-x: auto; }`, só a tabela rola; a página não ganha rolagem horizontal.',
        ],
      },
      {
        type: 'comparison',
        title: 'Cartões com textos de tamanhos diferentes',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .cartao {
                width: 300px;
                height: 200px;
              }
            `),
            comment:
              'Com largura e altura fixas, um texto maior vaza para fora do cartão e sobrepõe o próximo. Em telas menores que 300px, o cartão ultrapassa a borda.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .cartao {
                width: 300px;
                height: 200px;
                overflow: auto;
              }
            `),
            comment:
              'O texto não vaza mais, mas cada cartão pode ganhar sua própria barra de rolagem, o que dificulta a leitura. A largura fixa continua causando problema em telas pequenas.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .cartao {
                max-width: 300px;
                min-height: 200px;
              }
            `),
            comment:
              'O cartão encolhe em telas estreitas e cresce quando o texto é maior. A altura mínima mantém a aparência uniforme nos casos comuns, sem cortar nada.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Testando os limites de uma caixa',
        steps: [
          'Crie um `div` com a classe `caixa`, borda visível, `width: 400px` e `height: 120px`, contendo três parágrafos.',
          'Observe o texto vazando. Experimente `overflow: hidden` e `overflow: auto`.',
          'Troque as medidas por `max-width: 400px` e `min-height: 120px` e remova o `overflow`.',
          'No DevTools, ative a emulação de dispositivo e reduza a largura para 320px. Compare as duas versões.',
        ],
        expected:
          'Com altura fixa, o texto vaza (`visible`), é cortado (`hidden`) ou ganha rolagem (`auto`). Com `max-width` e `min-height`, a caixa cresce para caber o texto e encolhe para caber em 320px, sem rolagem horizontal.',
        hint: 'A emulação de dispositivo fica no ícone de celular e tablet, no canto superior do DevTools.',
      },
    ],
    mistakes: [
      {
        title: 'Altura fixa em caixas com texto',
        description:
          'O texto muda com a fonte, o idioma e o zoom. Prefira `min-height` ou deixe a altura automática.',
      },
      {
        title: 'Usar `overflow: hidden` para "consertar" um vazamento',
        description:
          'O conteúdo some, inclusive para quem precisa dele. Investigue por que ele não cabe antes de cortá-lo.',
      },
      {
        title: 'Largura fixa maior que telas pequenas',
        description: '`width: 800px` gera rolagem horizontal em celulares. Use `max-width`.',
      },
    ],
    reflection: [
      {
        question: 'Por que `max-width` é mais adequado que `width` para a maioria dos contêineres?',
        answer:
          'Porque ele define um limite sem impedir que a caixa encolha. A mesma regra funciona em telas largas e estreitas.',
      },
      {
        question: 'Em que caso `overflow: hidden` é aceitável?',
        answer:
          'Quando o conteúdo cortado é apenas decorativo, como uma imagem de fundo ou um efeito visual, e nenhuma informação se perde.',
      },
    ],
    summary: [
      'Blocos têm `width: auto` (largura disponível) e `height: auto` (altura do conteúdo).',
      '`max-width` limita a largura sem impedir que a caixa encolha.',
      '`min-height` garante uma altura mínima sem cortar conteúdo.',
      '`overflow` define o que acontece com o excedente: `visible`, `hidden`, `scroll` ou `auto`.',
      'Para conteúdo largo, como tabelas, use um contêiner com `overflow-x: auto`.',
    ],
    glossary: [
      { term: '`max-width`', definition: 'Largura máxima que um elemento pode atingir.' },
      {
        term: '`min-height`',
        definition: 'Altura mínima de um elemento, que pode crescer além dela.',
      },
      { term: 'Overflow', definition: 'Conteúdo que excede as dimensões da caixa.' },
      { term: '`vh`', definition: 'Unidade igual a 1% da altura da janela.' },
    ],
    nextStep:
      'Ao empilhar caixas com margens, às vezes o espaço entre elas é menor do que a soma das margens. A próxima aula explica esse comportamento: o colapso de margens.',
    selfCheck: [
      {
        question: 'Qual o efeito de `max-width: 500px` em uma tela de 320px?',
        answer:
          'A caixa ocupa a largura disponível, menor que 500px; o limite só atua em telas maiores.',
      },
      {
        question: 'Qual valor de `overflow` mostra a barra de rolagem apenas quando necessário?',
        answer: '`auto`.',
      },
      {
        question: 'Por que `height: 50%` pode não ter efeito?',
        answer: 'Porque o pai não tem altura definida.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Sizing items in CSS',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Sizing`,
      },
      {
        title: 'Overflowing content',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Overflow`,
      },
      {
        title: 'Overflow',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/overflow',
      },
    ],
  },

  'colapso-de-margens': {
    introduction: [
      'Um título tem `margin-bottom: 24px` e o parágrafo seguinte tem `margin-top: 16px`. Quanto espaço há entre eles: 40px? Não: **24px**. Quando margens verticais de blocos se encontram, elas se combinam em uma só, do tamanho da maior. Esse comportamento, o colapso de margens, é intencional, mas surpreende quem não o conhece.',
      'Nesta aula você vai prever quando o colapso acontece, reconhecer os casos que confundem (como a margem de um filho que "escapa" do pai) e organizar o espaçamento para evitá-los.',
    ],
    objectives: [
      'Explicar o que é colapso de margens e quando ele ocorre',
      'Calcular o espaço resultante entre blocos com margens verticais',
      'Identificar o colapso entre pai e primeiro ou último filho',
      'Organizar o espaçamento vertical com margens em uma única direção',
    ],
    priorKnowledge: ['Aplicar margens (aula 4.1).', 'Reconhecer elementos de bloco (aula 4.3).'],
    body: [
      { type: 'heading', text: 'A regra' },
      {
        type: 'paragraph',
        text: 'Quando a margem inferior de um bloco encontra a margem superior do bloco seguinte, no fluxo normal, as duas se fundem em uma só margem, com o valor da **maior**. Isso vale apenas para margens **verticais** de elementos de **bloco**. Margens horizontais nunca colapsam.',
      },
      {
        type: 'code',
        sample: css(`
          h2 { margin-bottom: 24px; }
          p  { margin-top: 16px; }
          /* espaço entre h2 e p: 24px, e não 40px */
        `),
        explanation: [
          'O comportamento foi pensado para texto: o espaço entre parágrafos fica uniforme, mesmo quando cada um declara margem em cima e embaixo.',
        ],
      },
      { type: 'heading', text: 'Os três casos' },
      {
        type: 'list',
        items: [
          '**Irmãos adjacentes**: a margem inferior de um e a superior do seguinte colapsam.',
          '**Pai e primeiro/último filho**: se o pai não tem borda, padding nem conteúdo inline separando-os, a margem superior do primeiro filho colapsa com a do pai e "escapa" para fora dele. O mesmo vale para a margem inferior do último filho.',
          '**Bloco vazio**: um bloco sem altura, padding ou borda tem suas margens superior e inferior fundidas.',
        ],
      },
      {
        type: 'example',
        title: 'A margem que escapa do cartão',
        text: 'Um cartão com fundo colorido contém um `h2` com `margin-top: 2rem`. Em vez de criar espaço dentro do cartão, acima do título, a margem aparece acima do cartão inteiro.',
        sample: html(`
          <div class="cartao">
            <h2>Título</h2>
            <p>Texto do cartão.</p>
          </div>
        `),
        explanation: [
          'Como `.cartao` não tem padding nem borda no topo, a margem do `h2` colapsa com a margem do cartão.',
          'Dar `padding` ao cartão separa as duas margens: o colapso deixa de ocorrer, e o espaço interno vem do padding, que é o lugar certo para ele.',
        ],
      },
      { type: 'heading', text: 'Quando o colapso não acontece' },
      {
        type: 'list',
        items: [
          'Entre elementos com padding ou borda separando as margens.',
          'Em elementos `inline-block`, posicionados com `absolute` ou `fixed`, ou flutuantes.',
          'Entre filhos de um contêiner Flexbox ou Grid (módulo 5).',
          'Quando o pai cria um novo contexto de formatação, por exemplo com `display: flow-root` ou `overflow` diferente de `visible`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Espaçamento entre seções de um artigo',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              h2 { margin-top: 40px; margin-bottom: 40px; }
              p  { margin-top: 20px; margin-bottom: 20px; }
            `),
            comment:
              'Margens nas duas direções em todos os elementos. Para ajustar o espaço entre título e parágrafo, é preciso calcular qual margem vai "vencer" o colapso; mudanças têm efeitos difíceis de prever.',
          },
          {
            verdict: 'correta',
            sample: css(`
              h2 { margin: 40px 0 16px; }
              p  { margin: 0 0 16px; }
            `),
            comment:
              'Valores explícitos para cada lado deixam o resultado mais previsível, mas o primeiro título ainda empurra a seção com 40px de margem, que pode escapar do contêiner.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              h2, p { margin-top: 0; }
              h2    { margin-bottom: 1rem; }
              p     { margin-bottom: 1rem; }
              p + h2 { margin-top: 2.5rem; }
            `),
            comment:
              'As margens vão em uma única direção (para baixo), e o espaço extra antes de um novo título é dado por um combinador (aula 2.2). Sem margens se encontrando, não há colapso a calcular, e nenhuma margem escapa pelo topo.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo o espaço',
        steps: [
          'Crie dois parágrafos: o primeiro com `margin-bottom: 30px`, o segundo com `margin-top: 20px`. Preveja o espaço entre eles e confira no DevTools.',
          'Crie um `div` com fundo colorido contendo um `h2` com `margin-top: 40px`. Observe onde aparece o espaço.',
          'Acrescente `padding: 1rem` ao `div` e observe a mudança.',
          'Reescreva o espaçamento do primeiro passo usando margens só para baixo.',
        ],
        expected:
          'O espaço entre os parágrafos é 30px (a maior margem). A margem do `h2` aparece acima do `div`, fora do fundo. Com padding, a margem fica dentro do `div`, acima do título. Com margens só para baixo, o espaço é exatamente o valor declarado.',
        hint: 'No DevTools, a margem aparece em laranja ao passar o mouse pelo elemento. Observe onde ela começa e termina.',
      },
    ],
    mistakes: [
      {
        title: 'Somar margens verticais',
        description: 'Entre blocos adjacentes, o espaço é o da maior margem, e não a soma.',
      },
      {
        title: 'Achar que o colapso também vale para margens horizontais',
        description: 'Margens laterais sempre se somam.',
      },
      {
        title: 'Corrigir a margem que escapa com valores negativos ou ajustes no pai',
        description:
          'A solução simples é dar padding ao pai ou retirar a margem superior do primeiro filho.',
      },
    ],
    reflection: [
      {
        question: 'Por que o colapso de margens é útil em textos?',
        answer:
          'Porque o espaço entre parágrafos, títulos e listas fica uniforme mesmo quando cada elemento declara margens em cima e embaixo; sem colapso, o espaço dobraria entre eles.',
      },
      {
        question: 'Por que usar margens em uma única direção simplifica o espaçamento?',
        answer:
          'Porque as margens de elementos vizinhos nunca se encontram; o espaço entre dois elementos passa a depender de uma única declaração.',
      },
    ],
    summary: [
      'Margens verticais adjacentes de blocos se fundem com o valor da maior.',
      'Margens horizontais não colapsam.',
      'A margem do primeiro ou último filho pode escapar do pai sem padding ou borda.',
      'Padding, borda, Flexbox e Grid impedem o colapso.',
      'Margens em uma única direção evitam surpresas.',
    ],
    glossary: [
      {
        term: 'Colapso de margens',
        definition: 'Fusão de margens verticais adjacentes em uma única margem.',
      },
      {
        term: 'Margens adjacentes',
        definition: 'Margens que se encontram sem conteúdo, padding ou borda entre elas.',
      },
      {
        term: '`flow-root`',
        definition: 'Valor de `display` que cria um novo contexto de formatação de bloco.',
      },
    ],
    nextStep:
      'Até aqui, todas as caixas seguiram o fluxo normal. A próxima aula mostra como tirar elementos do fluxo ou deslocá-los com a propriedade `position`.',
    selfCheck: [
      {
        question:
          'Um bloco tem `margin-bottom: 10px` e o seguinte `margin-top: 25px`. Qual o espaço entre eles?',
        answer: '25px.',
      },
      {
        question:
          'Dois elementos `inline-block` lado a lado, com margens laterais de 10px cada. Qual o espaço?',
        answer: '20px: margens horizontais não colapsam.',
      },
      {
        question: 'Qual mudança impede que a margem do primeiro filho escape do pai?',
        answer: 'Dar padding (ou borda) superior ao pai.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'Mastering margin collapsing',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Box_model/Margin_collapsing`,
      },
      {
        title: 'Box Model — Margin collapse',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/box-model',
      },
      {
        title: 'CSS 2.2 — Collapsing margins',
        source: 'W3C',
        url: 'https://www.w3.org/TR/CSS22/box.html#collapsing-margins',
      },
    ],
  },

  'posicionamento-relative-absolute-fixed-e-sticky': {
    introduction: [
      'Um selo de "Novo" no canto de um cartão, um cabeçalho que acompanha a rolagem, um botão de "voltar ao topo" sempre visível: nenhum desses efeitos é obtido só com o fluxo normal. Para eles existe a propriedade `position`, que permite deslocar uma caixa ou retirá-la do fluxo.',
      'Nesta aula você vai comparar os cinco valores de `position`, entender o que é o **bloco de contenção** de um elemento posicionado e controlar a sobreposição com `z-index`.',
    ],
    objectives: [
      'Diferenciar os valores `static`, `relative`, `absolute`, `fixed` e `sticky`',
      'Identificar o bloco de contenção de um elemento com `position: absolute`',
      'Posicionar elementos com `top`, `right`, `bottom` e `left`',
      'Controlar a ordem de sobreposição com `z-index`',
      'Avaliar quando o posicionamento é adequado e quando o fluxo normal é suficiente',
    ],
    priorKnowledge: [
      'Reconhecer o fluxo normal e os tipos de exibição (aula 4.3).',
      'Usar `overflow` (aula 4.4).',
    ],
    body: [
      { type: 'heading', text: 'Os cinco valores' },
      {
        type: 'list',
        items: [
          '`static` (padrão): o elemento segue o fluxo normal; `top`, `left` etc. não têm efeito.',
          '`relative`: o elemento continua no fluxo, ocupando seu espaço original, mas pode ser deslocado visualmente com `top`, `left` etc. Seu uso mais comum é servir de referência para filhos `absolute`.',
          '`absolute`: o elemento sai do fluxo (os vizinhos ocupam o espaço como se ele não existisse) e é posicionado em relação ao seu **bloco de contenção**.',
          '`fixed`: sai do fluxo e é posicionado em relação à janela; permanece no lugar durante a rolagem.',
          '`sticky`: segue o fluxo até atingir o limite definido (por exemplo, `top: 0`) durante a rolagem; a partir daí, "gruda" como se fosse fixo, dentro do seu elemento pai.',
        ],
      },
      { type: 'heading', text: 'O bloco de contenção' },
      {
        type: 'paragraph',
        text: 'Um elemento `absolute` é posicionado em relação ao **ancestral posicionado mais próximo**, isto é, o ancestral mais próximo com `position` diferente de `static`. Se não houver nenhum, a referência é o bloco inicial, do tamanho da janela, e o elemento "foge" para o canto da página. Por isso a dupla `relative` no pai e `absolute` no filho é tão comum.',
      },
      {
        type: 'code',
        sample: css(`
          .cartao {
            position: relative;
          }

          .selo {
            position: absolute;
            top: 0.75rem;
            right: 0.75rem;
          }
        `),
        explanation: [
          '`.cartao` com `relative` não se move (não há deslocamento), mas passa a ser o bloco de contenção do selo.',
          'O selo fica a 0,75rem do topo e da direita **do cartão**, não da página.',
        ],
      },
      { type: 'heading', text: 'Cabeçalho fixo ou aderente' },
      {
        type: 'code',
        sample: css(`
          .cabecalho {
            position: sticky;
            top: 0;
            background-color: #ffffff;
          }
        `),
        explanation: [
          'O cabeçalho rola normalmente até encostar no topo da janela e então permanece visível.',
          'Diferentemente de `fixed`, ele continua ocupando seu espaço no fluxo: o conteúdo abaixo não fica escondido atrás dele.',
          'O fundo é necessário para que o conteúdo rolado por baixo não apareça através do cabeçalho.',
          '`sticky` não funciona se um ancestral tiver `overflow` diferente de `visible` entre ele e a área de rolagem.',
        ],
      },
      { type: 'heading', text: 'Sobreposição: `z-index`' },
      {
        type: 'paragraph',
        text: 'Elementos posicionados podem se sobrepor. Por padrão, o que vem depois no HTML aparece por cima. `z-index` muda essa ordem: um valor maior fica à frente. Ele só tem efeito em elementos posicionados (ou itens de Flexbox e Grid). Use valores pequenos e organizados (1, 10, 100); números como 99999 indicam que ninguém sabe mais qual elemento está sobre qual.',
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Posicionamento não é ferramenta de layout geral',
        text: 'Montar uma página inteira com `absolute` e coordenadas parece preciso, mas quebra assim que o texto muda de tamanho ou a tela muda de largura, porque os elementos não "sabem" uns dos outros. Para distribuir elementos lado a lado, use o fluxo normal, Flexbox ou Grid. Reserve `position` para sobreposições pontuais.',
      },
      {
        type: 'comparison',
        title: 'Um selo no canto do cartão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .selo {
                position: absolute;
                top: 10px;
                right: 10px;
              }
            `),
            comment:
              'Sem um ancestral posicionado, o selo é posicionado em relação à janela: todos os selos de todos os cartões vão parar no mesmo canto da página.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .selo {
                position: relative;
                top: -180px;
                left: 220px;
              }
            `),
            comment:
              'O selo aparece no lugar em uma tela específica, mas continua ocupando seu espaço original (um vazio no cartão) e sai do lugar assim que o texto ou a largura do cartão mudam.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .cartao {
                position: relative;
              }

              .selo {
                position: absolute;
                top: 0.75rem;
                right: 0.75rem;
              }
            `),
            comment:
              'O cartão é o bloco de contenção, e o selo acompanha cada cartão, qualquer que seja seu tamanho. O selo sai do fluxo, sem deixar espaço vazio.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Cartão com selo e cabeçalho aderente',
        steps: [
          'Crie uma página com um `header` e vários cartões com texto suficiente para gerar rolagem.',
          'Em um dos cartões, acrescente um `span` com a classe `selo` e o texto "Novo". Posicione-o no canto superior direito do cartão.',
          'Faça o `header` permanecer visível durante a rolagem com `sticky`.',
          'Troque `sticky` por `fixed` e observe o que acontece com o primeiro cartão. Volte para `sticky`.',
          'Remova `position: relative` do cartão e observe para onde o selo vai.',
        ],
        expected:
          'Com `relative` no cartão e `absolute` no selo, o selo fica no canto do cartão. O cabeçalho `sticky` acompanha a rolagem sem cobrir conteúdo; com `fixed`, ele sai do fluxo e cobre o início do primeiro cartão. Sem `relative` no cartão, o selo vai para o canto da página.',
        hint: 'Se o cabeçalho `sticky` não grudar, confira se você definiu `top: 0`.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o ancestral posicionado',
        description:
          'Sem `position: relative` (ou outro valor) no pai, um elemento `absolute` é posicionado em relação à página.',
      },
      {
        title: '`sticky` sem `top`',
        description:
          'Sem um limite (`top`, `bottom`...), o elemento não sabe onde grudar e se comporta como `relative`.',
      },
      {
        title: 'Montar layouts com coordenadas',
        description:
          'Elementos `absolute` não reagem ao tamanho dos vizinhos. Use fluxo normal, Flexbox ou Grid para o layout.',
      },
    ],
    reflection: [
      {
        question: 'Por que `fixed` pode esconder conteúdo e `sticky` não?',
        answer:
          'Porque `fixed` retira o elemento do fluxo, e o conteúdo seguinte sobe para ocupar o espaço, ficando por trás dele. `sticky` mantém o espaço reservado no fluxo.',
      },
      {
        question: 'Por que `relative` sem deslocamento é útil?',
        answer:
          'Porque transforma o elemento em bloco de contenção dos filhos `absolute`, sem mudar sua posição.',
      },
    ],
    summary: [
      '`static` é o padrão; `relative` desloca sem sair do fluxo.',
      '`absolute` sai do fluxo e se posiciona em relação ao ancestral posicionado mais próximo.',
      '`fixed` se posiciona em relação à janela; `sticky` gruda ao atingir um limite.',
      '`z-index` controla a sobreposição de elementos posicionados.',
      'Use posicionamento para sobreposições pontuais, não para o layout inteiro.',
    ],
    glossary: [
      {
        term: 'Bloco de contenção',
        definition: 'Área usada como referência para posicionar e dimensionar um elemento.',
      },
      {
        term: 'Ancestral posicionado',
        definition: 'Ancestral com `position` diferente de `static`.',
      },
      { term: '`z-index`', definition: 'Propriedade que define a ordem de sobreposição.' },
      {
        term: '`sticky`',
        definition: 'Posicionamento que segue o fluxo até atingir um limite de rolagem.',
      },
    ],
    nextStep:
      'Com o box model e o posicionamento, você controla cada caixa. Para distribuir várias caixas em linhas e colunas, o CSS oferece ferramentas próprias: o módulo 5 começa pelo Flexbox.',
    selfCheck: [
      {
        question:
          'Um elemento `absolute` sem ancestral posicionado é posicionado em relação a quê?',
        answer: 'Ao bloco de contenção inicial, do tamanho da janela.',
      },
      {
        question:
          'Qual valor de `position` mantém o elemento visível na rolagem sem tirá-lo do fluxo?',
        answer: '`sticky`.',
      },
      {
        question: '`z-index: 10` tem efeito em um elemento `static`?',
        answer: 'Não, porque `z-index` exige um elemento posicionado (ou item de Flexbox/Grid).',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Positioning',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/CSS_layout/Positioning`,
      },
      {
        title: 'position',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/position`,
      },
      {
        title: 'Z-index and stacking contexts',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/z-index',
      },
    ],
  },
};
