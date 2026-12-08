import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, MDN, text } from './helpers';

// CSS Básico — Módulo 3: Cores, unidades e tipografia (aulas 3.1 a 3.3)

export const MODULE_3A: CourseLessonContent = {
  'formatos-de-cor-nomes-hexadecimal-rgb-e-hsl': {
    introduction: [
      'Cor é uma das primeiras coisas que se quer mudar em uma página, e o CSS aceita várias formas de escrevê-la: `red`, `#ff0000`, `rgb(255 0 0)`, `hsl(0 100% 50%)`. Todas podem representar a mesma cor, mas cada uma facilita uma tarefa diferente. Além disso, escolher cores não é só questão de gosto: texto com pouco contraste fica ilegível para muita gente.',
      'Nesta aula você vai escrever cores nos quatro formatos principais, converter entre eles quando necessário, usar transparência e verificar o contraste entre texto e fundo.',
    ],
    objectives: [
      'Escrever cores com nomes, hexadecimal, `rgb()` e `hsl()`',
      'Interpretar os componentes de uma cor hexadecimal e de uma cor em `hsl()`',
      'Usar o canal alfa para criar cores transparentes',
      'Verificar o contraste entre texto e fundo segundo a WCAG',
      'Escolher o formato de cor adequado à tarefa',
    ],
    priorKnowledge: ['Escrever regras com seletores de classe (aula 2.1).'],
    body: [
      { type: 'heading', text: 'Como a tela forma cores' },
      {
        type: 'paragraph',
        text: 'Cada pixel da tela combina três luzes: **vermelha, verde e azul** (RGB). Cada canal vai de 0 (apagado) a 255 (intensidade máxima). Todos em 0 formam o preto; todos em 255, o branco. Os formatos de cor do CSS são maneiras diferentes de descrever essas três intensidades.',
      },
      { type: 'heading', text: 'Nomes de cores' },
      {
        type: 'paragraph',
        text: 'O CSS reconhece cerca de 140 nomes, como `red`, `navy`, `tomato` e `rebeccapurple`. São práticos para testes rápidos, mas as cores de um projeto raramente coincidem com um nome, e alguns nomes enganam: `darkgray` é **mais claro** que `gray`.',
      },
      { type: 'heading', text: 'Hexadecimal' },
      {
        type: 'code',
        sample: css(`
          .titulo { color: #2563eb; }  /* vermelho 25, verde 63, azul eb */
          .fundo  { background-color: #fff; }  /* forma curta de #ffffff */
        `),
        explanation: [
          'Depois do `#`, três pares de dígitos hexadecimais (0 a 9 e a a f) indicam vermelho, verde e azul. `ff` vale 255, e `00` vale 0.',
          'Quando os dígitos de cada par são iguais, existe a forma curta: `#ffcc00` vira `#fc0`.',
          'É o formato mais usado em ferramentas de design, por isso aparece em quase todo projeto.',
        ],
      },
      { type: 'heading', text: '`rgb()`' },
      {
        type: 'code',
        sample: css(`
          .titulo { color: rgb(37 99 235); }
          .sobreposicao { background-color: rgb(0 0 0 / 50%); }
        `),
        explanation: [
          'Os três números são os canais em decimal (0 a 255). `#2563eb` e `rgb(37 99 235)` são a mesma cor.',
          'Depois da barra, o **canal alfa** define a opacidade: `0%` é transparente e `100%` é opaco. Também se escreve como número de 0 a 1 (`/ 0.5`).',
          'A sintaxe antiga, com vírgulas (`rgba(0, 0, 0, 0.5)`), continua válida e aparece em muitos códigos.',
        ],
      },
      { type: 'heading', text: '`hsl()`: pensar em matiz, saturação e luminosidade' },
      {
        type: 'code',
        sample: css(`
          .botao        { background-color: hsl(221 83% 53%); }
          .botao:hover  { background-color: hsl(221 83% 43%); }
          .botao-suave  { background-color: hsl(221 83% 93%); }
        `),
        explanation: [
          '**Matiz** (*hue*), de 0 a 360: a posição no círculo de cores. 0 é vermelho, 120 é verde, 240 é azul.',
          '**Saturação**, de 0% (cinza) a 100% (cor pura).',
          '**Luminosidade**, de 0% (preto) a 100% (branco); 50% é a cor "normal".',
          'A vantagem: para criar variações mais escuras ou mais claras da mesma cor, basta mudar a luminosidade. Em hexadecimal, isso exigiria recalcular os três canais.',
        ],
      },
      { type: 'heading', text: 'Contraste' },
      {
        type: 'paragraph',
        text: 'A WCAG define uma **razão de contraste** entre a cor do texto e a do fundo, que vai de 1:1 (nenhum contraste) a 21:1 (preto no branco). Para o nível AA, o texto normal precisa de pelo menos **4,5:1**, e o texto grande (a partir de 24px, ou 18,66px em negrito), de **3:1**. Cinza-claro sobre branco, muito comum em sites, costuma ficar abaixo do mínimo.',
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Verificando o contraste',
        text: 'No DevTools do Chrome e do Edge, ao clicar na amostra de cor de uma propriedade `color`, o seletor de cores mostra a razão de contraste com o fundo e indica se ela atende aos níveis AA e AAA. O Contrast Checker da WebAIM faz o mesmo a partir de dois códigos de cor.',
      },
      {
        type: 'comparison',
        title: 'Cores de um aviso',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .aviso {
                color: #aaaaaa;
                background-color: white;
              }
            `),
            comment:
              'Cinza-claro sobre branco tem razão de contraste de cerca de 2,3:1, bem abaixo do mínimo de 4,5:1. Muitas pessoas não conseguem ler, principalmente no celular sob luz forte.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .aviso {
                color: #b91c1c;
                background-color: #ffffff;
              }
            `),
            comment:
              'Vermelho-escuro sobre branco ultrapassa 4,5:1. Mas se o vermelho for o único indicador de que é um aviso, quem não distingue cores não percebe a diferença.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .aviso {
                color: hsl(0 72% 35%);
                background-color: hsl(0 86% 97%);
                border-left: 4px solid hsl(0 72% 35%);
              }
            `),
            comment:
              'Contraste suficiente, fundo e borda derivados da mesma matiz em `hsl()` e um segundo indicador além da cor (a borda), reforçado pelo texto do próprio aviso, como "Atenção:".',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma paleta a partir de uma cor',
        steps: [
          'Escolha uma cor principal e escreva-a em `hsl()`.',
          'Crie três variações mudando apenas a luminosidade: uma escura (para texto), a principal (para botões) e uma muito clara (para fundos).',
          'Aplique-as em um cartão: fundo claro, título na cor escura e um botão na cor principal com texto branco.',
          'Verifique no DevTools o contraste do título sobre o fundo e do texto branco sobre o botão.',
        ],
        expected:
          'As três variações têm a mesma matiz e saturação, por isso combinam entre si. O título escuro sobre o fundo claro passa com folga de 4,5:1. O texto branco sobre a cor principal depende da cor escolhida: se não atingir 4,5:1, escureça a cor principal (diminua a luminosidade) até atingir.',
        hint: 'Luminosidade perto de 20% para texto, entre 40% e 50% para botões e acima de 90% para fundos costuma funcionar bem.',
      },
    ],
    mistakes: [
      {
        title: 'Escolher cores sem verificar o contraste',
        description:
          'O que parece legível no seu monitor pode não ser em outro, ou para outra pessoa. Meça a razão de contraste.',
      },
      {
        title: 'Informação transmitida só pela cor',
        description:
          'Campos com erro marcados apenas em vermelho não são percebidos por quem não distingue cores. Acrescente texto, ícone ou borda.',
      },
      {
        title: 'Hexadecimal com dígitos inválidos',
        description:
          '`#2563eg` é inválido (`g` não é hexadecimal), e o navegador descarta a declaração inteira.',
      },
    ],
    reflection: [
      {
        question: 'Por que `hsl()` é útil para montar paletas?',
        answer:
          'Porque separa a matiz da luminosidade e da saturação. Variações de uma mesma cor são obtidas mudando um único número, de forma previsível, enquanto em hexadecimal os três canais mudam juntos.',
      },
      {
        question: 'Por que o contraste é uma questão de acessibilidade, e não só de estética?',
        answer:
          'Porque determina se a pessoa consegue ler o conteúdo. Baixa visão, daltonismo, telas de baixa qualidade e luz forte reduzem a percepção de contraste; abaixo do mínimo, o texto simplesmente deixa de ser lido por parte do público.',
      },
    ],
    summary: [
      'Cores são combinações de vermelho, verde e azul; o CSS aceita nomes, hexadecimal, `rgb()` e `hsl()`.',
      'O canal alfa (`/ 50%`) define a opacidade.',
      '`hsl()` facilita criar variações de uma cor alterando a luminosidade.',
      'Texto normal precisa de contraste mínimo de 4,5:1 (WCAG AA); texto grande, de 3:1.',
      'Não transmita informação apenas pela cor.',
    ],
    glossary: [
      { term: 'RGB', definition: 'Modelo de cor por intensidades de vermelho, verde e azul.' },
      { term: 'Hexadecimal', definition: 'Notação em base 16 usada para escrever os canais RGB.' },
      { term: 'HSL', definition: 'Modelo de cor por matiz, saturação e luminosidade.' },
      { term: 'Canal alfa', definition: 'Componente que define a opacidade de uma cor.' },
      {
        term: 'Razão de contraste',
        definition: 'Medida da diferença de luminância entre duas cores, de 1:1 a 21:1.',
      },
    ],
    nextStep:
      'Cores definidas, a próxima aula trata das medidas: as unidades `px`, `em`, `rem` e `%`, e por que a escolha da unidade afeta a forma como a página responde ao zoom e às preferências da pessoa.',
    selfCheck: [
      {
        question: 'Qual cor é `#000000`?',
        answer: 'Preto: os três canais em zero.',
      },
      {
        question: 'Como escurecer `hsl(150 60% 50%)` mantendo a mesma cor?',
        answer: 'Diminuindo a luminosidade, por exemplo `hsl(150 60% 35%)`.',
      },
      {
        question: 'Qual o contraste mínimo para texto normal no nível AA?',
        answer: '4,5:1.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<color>',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/color_value`,
      },
      {
        title: 'Understanding SC 1.4.3: Contrast (Minimum)',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
      },
      {
        title: 'Contrast Checker',
        source: 'WebAIM',
        url: 'https://webaim.org/resources/contrastchecker/',
      },
    ],
  },

  'unidades-absolutas-e-relativas-px-em-rem-e': {
    introduction: [
      'Muitas pessoas aumentam o tamanho padrão da fonte no navegador ou no celular para ler com conforto. Um site que define todos os textos em pixels ignora essa preferência. A escolha da **unidade** decide se a página se adapta à pessoa ou obriga a pessoa a se adaptar à página.',
      'Nesta aula você vai usar `px`, `em`, `rem` e `%`, calcular o valor final de medidas relativas e escolher a unidade adequada a cada propriedade.',
    ],
    objectives: [
      'Diferenciar unidades absolutas de unidades relativas',
      'Calcular o valor em pixels de medidas em `em`, `rem` e `%`',
      'Usar `rem` para tamanhos de fonte que respeitam a preferência da pessoa',
      'Escolher a unidade adequada para fontes, espaçamentos, larguras e bordas',
    ],
    priorKnowledge: [
      'Prever valores herdados (aula 2.5).',
      'Ler valores calculados na aba Computed do DevTools (aula 2.5).',
    ],
    body: [
      { type: 'heading', text: 'Unidades absolutas: `px`' },
      {
        type: 'paragraph',
        text: 'O `px` é a unidade absoluta usada na tela. Apesar do nome, um `px` do CSS não é um pixel físico: em telas de alta densidade, ele corresponde a vários pixels. O importante é que ele **não depende** de nenhum outro valor da página. Unidades como `cm`, `mm` e `pt` também existem, mas são úteis principalmente para impressão.',
      },
      { type: 'heading', text: '`rem`: relativo à raiz' },
      {
        type: 'paragraph',
        text: '`1rem` é igual ao tamanho de fonte do elemento raiz (`html`), que por padrão vem da configuração do navegador: normalmente **16px**. Se a pessoa configurar o navegador para 20px, todo tamanho em `rem` cresce na mesma proporção.',
      },
      {
        type: 'code',
        sample: css(`
          body { font-size: 1rem; }      /* 16px por padrão */
          h1   { font-size: 2rem; }      /* 32px */
          .nota { font-size: 0.875rem; } /* 14px */
        `),
      },
      { type: 'heading', text: '`em`: relativo ao próprio elemento' },
      {
        type: 'paragraph',
        text: 'Em `font-size`, `1em` é o tamanho de fonte do **pai**. Em outras propriedades, como `padding`, `1em` é o tamanho de fonte do **próprio elemento**. Isso torna o `em` útil para espaçamentos que devem acompanhar o tamanho do texto, mas perigoso em fontes aninhadas, porque os valores se multiplicam.',
      },
      {
        type: 'example',
        title: 'O efeito composto do `em`',
        text: 'Cada nível de lista aumenta a fonte em relação ao anterior.',
        sample: css(`
          li { font-size: 1.2em; }
        `),
        explanation: [
          'Com o `body` em 16px: o primeiro nível tem 19,2px; o segundo, 23,04px; o terceiro, 27,65px.',
          'Com `1.2rem`, todos os níveis teriam 19,2px, porque a referência é sempre a raiz.',
          'Por isso, use `rem` para tamanhos de fonte e reserve `em` para medidas que devem acompanhar a fonte do próprio elemento, como o `padding` de um botão.',
        ],
      },
      { type: 'heading', text: 'Porcentagem' },
      {
        type: 'paragraph',
        text: 'A `%` é relativa a uma medida do **contexto**, que depende da propriedade. Em `width`, é a largura do bloco que contém o elemento; em `font-size`, a fonte do pai. Larguras em `%` permitem que o elemento acompanhe o espaço disponível, base do design responsivo do módulo 5.',
      },
      {
        type: 'code',
        sample: css(`
          .conteudo {
            width: 90%;
            max-width: 60rem;
          }
        `),
        explanation: [
          'A caixa ocupa 90% da largura disponível, mas nunca passa de 60rem (960px no padrão), o que mantém as linhas de texto com um comprimento confortável em telas largas.',
        ],
      },
      { type: 'heading', text: 'Qual unidade usar' },
      {
        type: 'code',
        sample: text(
          `
          Tamanho de fonte             → rem
          Espaçamentos (margin, padding) → rem, ou em quando devem acompanhar a fonte do elemento
          Larguras de blocos           → % ou rem, com max-width
          Bordas finas e sombras       → px
          Altura de linha              → número sem unidade (1.5)
          `,
          'Guia prático',
        ),
        explanation: [
          'A altura de linha sem unidade é multiplicada pela fonte de cada elemento. Com unidade (`24px`), o valor fixo seria herdado por títulos maiores, e as linhas se sobreporiam.',
        ],
      },
      {
        type: 'comparison',
        title: 'Tamanho do texto de um artigo',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              body { font-size: 14px; }
              h1 { font-size: 28px; }
              p { line-height: 20px; }
            `),
            comment:
              'Tudo em pixels: quem configurou o navegador para fontes maiores continua vendo 14px. A altura de linha fixa também não acompanha títulos e textos maiores.',
          },
          {
            verdict: 'correta',
            sample: css(`
              body { font-size: 1rem; }
              h1 { font-size: 2em; }
              p { line-height: 1.5; }
            `),
            comment:
              'O texto respeita a preferência da pessoa e a altura de linha é proporcional. O `2em` funciona aqui, mas, se o `h1` ficar dentro de um elemento com fonte maior, o tamanho muda junto.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              body { font-size: 1rem; line-height: 1.5; }
              h1 { font-size: 2rem; line-height: 1.2; }
            `),
            comment:
              'Tamanhos em `rem`, previsíveis em qualquer lugar da página, e alturas de linha sem unidade, declaradas no `body` e ajustadas para títulos, que ficam melhor com linhas mais justas.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Testando a preferência de tamanho',
        steps: [
          'Crie um artigo com `h1`, dois parágrafos e um botão. Defina os tamanhos em `px`.',
          'Nas configurações do navegador, aumente o tamanho da fonte (em "Aparência", "Tamanho da fonte") e recarregue. Observe.',
          'Reescreva os tamanhos de fonte em `rem` e o `padding` do botão em `em`. Recarregue com a configuração aumentada.',
          'Volte a configuração ao normal e calcule, com o DevTools, o valor em pixels do `padding` do botão.',
        ],
        expected:
          'Com `px`, o texto não muda quando a configuração aumenta. Com `rem`, todo o texto cresce na mesma proporção, e o `padding` em `em` do botão cresce junto com a fonte do botão. Com a configuração padrão, um `padding: 0.75em` em um botão de `1rem` vale 12px.',
        hint: 'O zoom do navegador (Ctrl e +) amplia tudo, inclusive medidas em `px`. Para este teste, use a configuração de tamanho da fonte, que só afeta unidades relativas.',
      },
    ],
    mistakes: [
      {
        title: 'Fontes em `px`',
        description:
          'Ignoram a preferência de tamanho de fonte configurada pela pessoa. Use `rem`.',
      },
      {
        title: '`em` aninhado em fontes',
        description:
          'Valores em `em` se multiplicam a cada nível. Em listas e componentes aninhados, o texto cresce ou encolhe sem controle.',
      },
      {
        title: 'Altura de linha com unidade',
        description:
          '`line-height: 20px` é herdado como valor fixo; títulos maiores ficam com linhas sobrepostas. Use números sem unidade.',
      },
    ],
    reflection: [
      {
        question: 'Por que o `rem` é considerado uma escolha de acessibilidade?',
        answer:
          'Porque acompanha o tamanho de fonte configurado pela pessoa no navegador. Quem precisa de letras maiores ajusta uma única configuração e o site inteiro responde, sem depender do zoom.',
      },
      {
        question: 'Em que caso o `em` é mais adequado que o `rem`?',
        answer:
          'Em medidas que devem crescer junto com a fonte do próprio elemento, como o `padding` de um botão: se existir uma variação de botão maior, o espaçamento interno acompanha automaticamente.',
      },
    ],
    summary: [
      '`px` é absoluto; `rem`, `em` e `%` são relativos.',
      '`rem` usa a fonte da raiz (16px por padrão, ou o que a pessoa configurou).',
      '`em` usa a fonte do pai em `font-size` e a do próprio elemento nas demais propriedades, e se multiplica quando aninhado.',
      '`%` depende da propriedade; em `width`, é a largura do bloco que contém.',
      'Fontes em `rem`, alturas de linha sem unidade, bordas em `px`.',
    ],
    glossary: [
      {
        term: 'Unidade absoluta',
        definition: 'Unidade que não depende de outros valores, como `px`.',
      },
      {
        term: 'Unidade relativa',
        definition: 'Unidade calculada a partir de outro valor, como `rem` e `%`.',
      },
      { term: '`rem`', definition: 'Tamanho de fonte do elemento raiz.' },
      { term: '`em`', definition: 'Tamanho de fonte do elemento (ou do pai, em `font-size`).' },
    ],
    nextStep:
      'Com cores e unidades, falta escolher as fontes. A próxima aula trata das famílias de fontes, das pilhas de alternativas e do carregamento de fontes da web.',
    selfCheck: [
      {
        question: 'Com a raiz em 16px, quanto vale `1.5rem`?',
        answer: '24px.',
      },
      {
        question:
          'Um parágrafo dentro de um `div` com fonte de 20px tem `font-size: 0.8em`. Qual o tamanho final?',
        answer: '16px (0,8 × 20).',
      },
      {
        question: 'Qual unidade usar em `line-height`?',
        answer: 'Nenhuma: um número como `1.5`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Values and units',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Values_and_units`,
      },
      {
        title: 'Sizing units',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/sizing',
      },
      {
        title: 'line-height',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/line-height`,
      },
    ],
  },

  'familias-de-fontes-e-fontes-da-web': {
    introduction: [
      'A fonte define o tom da página antes mesmo de o texto ser lido. Mas o CSS não envia fontes junto com a página: ele **pede** uma fonte, e o computador da pessoa pode não tê-la. Por isso, escolher fontes na web é escolher uma lista de alternativas e, quando necessário, carregar a fonte desejada.',
      'Nesta aula você vai declarar pilhas de fontes com `font-family`, usar as fontes do sistema, carregar uma fonte da web com `@font-face` e avaliar o custo de desempenho de cada fonte carregada.',
    ],
    objectives: [
      'Escrever pilhas de fontes com `font-family` terminadas em uma família genérica',
      'Diferenciar as famílias genéricas `serif`, `sans-serif` e `monospace`',
      'Carregar uma fonte da web com `@font-face` e `font-display`',
      'Avaliar o impacto de fontes da web no carregamento da página',
    ],
    priorKnowledge: [
      'Aproveitar a herança declarando estilos no `body` (aula 2.5).',
      'Usar caminhos relativos para recursos (HTML Básico, aula 3.3).',
    ],
    body: [
      { type: 'heading', text: 'Pilhas de fontes' },
      {
        type: 'code',
        sample: css(`
          body {
            font-family: "Source Sans 3", Arial, Helvetica, sans-serif;
          }
        `),
        explanation: [
          'O navegador tenta cada fonte da lista, da esquerda para a direita, e usa a primeira disponível.',
          'Nomes com espaços ficam entre aspas.',
          'A lista **termina sempre com uma família genérica**, que garante uma fonte do mesmo estilo se nenhuma das anteriores existir.',
        ],
      },
      { type: 'heading', text: 'Famílias genéricas' },
      {
        type: 'list',
        items: [
          '`serif`: letras com serifas (pequenos traços nas pontas), como Georgia e Times New Roman. Comuns em textos longos impressos e em títulos com tom clássico.',
          '`sans-serif`: sem serifas, como Arial e Helvetica. Comuns em interfaces e textos na tela.',
          '`monospace`: todas as letras com a mesma largura, como Consolas e Courier New. Usadas para código, porque alinham colunas.',
          '`system-ui`: a fonte da interface do sistema operacional da pessoa.',
        ],
      },
      {
        type: 'example',
        title: 'Fontes do sistema',
        text: 'Uma pilha de fontes do sistema usa fontes já instaladas, não baixa nada e tem a aparência nativa de cada aparelho.',
        sample: css(`
          body {
            font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          }
        `),
        explanation: [
          '`system-ui` resolve para a fonte do sistema nos navegadores atuais; os nomes seguintes cobrem sistemas mais antigos.',
          'Muitos sites grandes usam essa abordagem justamente por não ter custo de carregamento.',
        ],
      },
      { type: 'heading', text: 'Fontes da web com `@font-face`' },
      {
        type: 'code',
        sample: css(`
          @font-face {
            font-family: "Source Sans 3";
            src: url("../fontes/source-sans-3.woff2") format("woff2");
            font-weight: 400;
            font-style: normal;
            font-display: swap;
          }
        `),
        explanation: [
          '`@font-face` declara uma fonte a partir de um arquivo, que fica no seu site como qualquer outro recurso.',
          '`font-family` dá o nome a ser usado nas pilhas; `src` indica o arquivo. O formato **WOFF2** é compactado e aceito por todos os navegadores atuais.',
          'Cada peso e estilo (normal, negrito, itálico) é um arquivo e uma regra `@font-face` diferente.',
          '`font-display: swap` mostra o texto com a fonte alternativa enquanto a fonte da web carrega, em vez de deixá-lo invisível.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Licença e desempenho',
        text: 'Use apenas fontes com licença que permita o uso na web, como as de catálogos de fontes livres. Cada arquivo de fonte é um download a mais: duas famílias com quatro pesos cada podem somar centenas de kilobytes. Escolha poucos pesos e confira o tamanho na aba Network.',
      },
      {
        type: 'comparison',
        title: 'Declarando a fonte do site',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              body {
                font-family: "Minha Fonte Bonita";
              }
            `),
            comment:
              'A fonte só existe no computador de quem fez o site. Para todas as outras pessoas, o navegador usa a fonte padrão, geralmente com serifa, e o resultado é imprevisível.',
          },
          {
            verdict: 'correta',
            sample: css(`
              body {
                font-family: Arial, sans-serif;
              }
            `),
            comment:
              'A pilha termina em uma família genérica, e o resultado é previsível em qualquer aparelho. É uma escolha segura, ainda que sem identidade própria.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              @font-face {
                font-family: "Source Sans 3";
                src: url("../fontes/source-sans-3.woff2") format("woff2");
                font-display: swap;
              }

              body {
                font-family: "Source Sans 3", system-ui, sans-serif;
              }
            `),
            comment:
              'A fonte de identidade é carregada pelo site, em formato compacto, sem deixar o texto invisível; se falhar, a pilha cai para a fonte do sistema.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Testando a pilha de fontes',
        steps: [
          'Aplique ao `body` a pilha `font-family: "Fonte Inexistente", Georgia, serif;` e observe o texto.',
          'Troque `Georgia` por outro nome inexistente e observe de novo.',
          'Aplique `monospace` a um bloco `pre` com algumas linhas de código e compare o alinhamento das colunas com o restante do texto.',
          'No DevTools, selecione um parágrafo e veja, na aba Computed, a seção **Rendered Fonts**, que mostra a fonte realmente usada.',
        ],
        expected:
          'Na primeira versão, o texto aparece em Georgia (se instalada). Na segunda, em uma fonte serifada qualquer do sistema, garantida pela família genérica. O bloco em `monospace` alinha os caracteres em colunas. Rendered Fonts mostra o nome da fonte efetivamente usada, que pode não ser a primeira da lista.',
        hint: 'No Firefox, a informação equivalente está na aba Fonts do inspetor.',
      },
    ],
    mistakes: [
      {
        title: 'Pilha sem família genérica',
        description:
          'Se nenhuma fonte da lista existir, o navegador usa a padrão, que pode ter outro estilo. Termine sempre com `serif`, `sans-serif` ou `monospace`.',
      },
      {
        title: 'Carregar pesos que não são usados',
        description:
          'Cada peso é um arquivo. Carregar seis pesos e usar dois deixa a página mais lenta sem benefício.',
      },
      {
        title: 'Aspas nas famílias genéricas',
        description:
          '`"sans-serif"` entre aspas é tratado como o nome de uma fonte chamada "sans-serif", e não como a família genérica.',
      },
    ],
    reflection: [
      {
        question: 'Por que a família genérica no fim da pilha é obrigatória na prática?',
        answer:
          'Porque não se sabe quais fontes o aparelho de cada pessoa tem. A família genérica garante que, no pior caso, o texto use uma fonte com o mesmo estilo planejado.',
      },
      {
        question: 'Quais são as vantagens e desvantagens de usar só fontes do sistema?',
        answer:
          'Vantagens: nenhum download, texto exibido imediatamente e aparência familiar a cada usuário. Desvantagem: a aparência varia entre sistemas, e o site não tem uma identidade tipográfica própria.',
      },
    ],
    summary: [
      '`font-family` recebe uma pilha de alternativas, terminada em uma família genérica.',
      'Famílias genéricas: `serif`, `sans-serif`, `monospace` e `system-ui`.',
      '`@font-face` carrega fontes do próprio site; prefira WOFF2 e `font-display: swap`.',
      'Cada fonte carregada tem custo de desempenho e exige licença adequada.',
    ],
    glossary: [
      { term: 'Pilha de fontes', definition: 'Lista de fontes alternativas em `font-family`.' },
      {
        term: 'Família genérica',
        definition: 'Categoria de fonte garantida pelo navegador, como `sans-serif`.',
      },
      { term: 'Fonte da web', definition: 'Fonte carregada pela página com `@font-face`.' },
      { term: 'WOFF2', definition: 'Formato compactado de fontes para a web.' },
      { term: 'Serifa', definition: 'Pequeno traço nas extremidades das letras.' },
    ],
    nextStep:
      'A fonte está escolhida. A próxima aula ajusta como ela é usada: tamanho, peso, altura de linha, alinhamento e comprimento de linha, que juntos determinam a legibilidade do texto.',
    selfCheck: [
      {
        question: 'Qual família genérica usar para trechos de código?',
        answer: '`monospace`.',
      },
      {
        question: 'Por que usar `font-display: swap`?',
        answer:
          'Para exibir o texto com uma fonte alternativa enquanto a fonte da web carrega, em vez de deixá-lo invisível.',
      },
      {
        question: 'Qual formato de arquivo de fonte é recomendado?',
        answer: 'WOFF2.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Fundamental text and font styling',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Text_styling/Fundamentals`,
      },
      {
        title: '@font-face',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/At-rules/@font-face`,
      },
      {
        title: 'Typography',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/typography',
      },
    ],
  },
};
