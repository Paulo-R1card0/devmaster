import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, MDN } from './helpers';

// CSS Básico — Módulo 3: Cores, unidades e tipografia (aulas 3.4 e 3.5)

export const MODULE_3B: CourseLessonContent = {
  'tamanho-peso-altura-de-linha-e-alinhamento-do-texto': {
    introduction: [
      'Um mesmo texto pode ser cansativo ou agradável de ler, dependendo de detalhes que passam despercebidos: o tamanho da letra, o espaço entre as linhas, o comprimento de cada linha e o alinhamento. Esses detalhes formam a **legibilidade**, e o CSS controla cada um deles.',
      'Nesta aula você vai ajustar `font-size`, `font-weight`, `line-height`, `text-align` e o comprimento da linha, montar uma escala de tamanhos para títulos e avaliar a legibilidade de um bloco de texto.',
    ],
    objectives: [
      'Ajustar tamanho, peso e estilo da fonte com `font-size`, `font-weight` e `font-style`',
      'Definir a altura de linha adequada para textos e títulos',
      'Limitar o comprimento da linha com `max-width` em `ch`',
      'Escolher o alinhamento de texto adequado ao conteúdo',
      'Avaliar a legibilidade de um bloco de texto com critérios explícitos',
    ],
    priorKnowledge: [
      'Usar `rem` e alturas de linha sem unidade (aula 3.2).',
      'Declarar pilhas de fontes (aula 3.3).',
    ],
    body: [
      { type: 'heading', text: 'Tamanho e escala' },
      {
        type: 'paragraph',
        text: 'Para texto corrido na tela, **16px (1rem) é o ponto de partida** recomendado; tamanhos menores cansam a leitura. Os títulos ficam maiores seguindo uma **escala**: cada nível é o anterior multiplicado por um fator constante, o que dá proporção ao conjunto.',
      },
      {
        type: 'code',
        sample: css(`
          body { font-size: 1rem; }       /* 16px */
          h3   { font-size: 1.25rem; }    /* 20px */
          h2   { font-size: 1.563rem; }   /* 25px */
          h1   { font-size: 1.953rem; }   /* 31,25px */
        `),
        explanation: [
          'Cada tamanho é o anterior multiplicado por 1,25. Escalas com fatores entre 1,2 e 1,333 são comuns em interfaces.',
          'A escala é uma convenção de projeto: o importante é usar sempre os mesmos tamanhos, em vez de escolher valores soltos a cada elemento.',
        ],
      },
      { type: 'heading', text: 'Peso e estilo' },
      {
        type: 'code',
        sample: css(`
          .rotulo   { font-weight: 600; }
          .destaque { font-weight: bold; }  /* equivale a 700 */
          .legenda  { font-style: italic; }
        `),
        explanation: [
          '`font-weight` aceita números de 100 a 900 (400 é o normal, 700 o negrito) ou as palavras `normal` e `bold`.',
          'O peso só aparece se a fonte tiver aquele peso disponível; caso contrário, o navegador aproxima ou simula, com resultado pior.',
          'Lembre-se da aula 3.2 do HTML Básico: `strong` e `em` dão significado; `font-weight` e `font-style` dão apenas aparência.',
        ],
      },
      { type: 'heading', text: 'Altura de linha' },
      {
        type: 'paragraph',
        text: 'Para texto corrido, uma altura de linha entre **1,5 e 1,7** facilita encontrar o começo da linha seguinte. A WCAG usa 1,5 como referência para o espaçamento de texto. Títulos, com letras maiores e poucas linhas, ficam melhor com valores menores, entre 1,1 e 1,3.',
      },
      { type: 'heading', text: 'Comprimento da linha' },
      {
        type: 'paragraph',
        text: 'Linhas muito longas fazem o olho se perder ao voltar para o início da próxima; linhas muito curtas quebram a leitura a todo momento. O intervalo confortável é de cerca de **45 a 75 caracteres** por linha. A unidade `ch`, que equivale à largura do caractere "0" na fonte atual, permite expressar isso diretamente.',
      },
      {
        type: 'code',
        sample: css(`
          .artigo p {
            max-width: 65ch;
          }
        `),
      },
      { type: 'heading', text: 'Alinhamento' },
      {
        type: 'list',
        items: [
          '`text-align: left` (o padrão em português) mantém uma margem esquerda regular, onde o olho começa cada linha.',
          '`center` é adequado para textos curtos, como títulos e chamadas. Em parágrafos longos, cada linha começa em um lugar diferente, o que cansa.',
          '`justify` alinha as duas margens esticando os espaços entre palavras. Na web, sem hifenização refinada, cria "rios" de espaço em branco, que prejudicam a leitura, principalmente para pessoas com dislexia.',
          '`text-align: start` alinha ao início conforme a direção do idioma, útil em sites com idiomas escritos da direita para a esquerda.',
        ],
      },
      {
        type: 'comparison',
        title: 'Um parágrafo de artigo',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .artigo p {
                font-size: 13px;
                line-height: 1.1;
                text-align: justify;
              }
            `),
            comment:
              'Letra pequena, linhas apertadas e justificação com espaços irregulares. Em telas largas, as linhas ainda podem passar de 150 caracteres.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .artigo p {
                font-size: 1rem;
                line-height: 1.6;
              }
            `),
            comment:
              'Tamanho e altura de linha adequados, alinhado à esquerda. Mas, sem limite de largura, as linhas ficam longas demais em monitores grandes.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .artigo p {
                font-size: 1.125rem;
                line-height: 1.6;
                max-width: 65ch;
              }
            `),
            comment:
              'Fonte confortável para leitura longa, espaçamento generoso e linhas limitadas a cerca de 65 caracteres em qualquer tela.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Ajustando a legibilidade de um artigo',
        steps: [
          'Crie um artigo com `h1`, `h2` e quatro parágrafos longos (use um texto real, como a introdução de uma notícia).',
          'Abra com a janela larga e conte, aproximadamente, quantos caracteres cabem em uma linha.',
          'Aplique uma escala de títulos com fator 1,25, `line-height: 1.6` nos parágrafos e `1.2` nos títulos, e `max-width: 65ch` nos parágrafos.',
          'Compare o antes e o depois e anote três diferenças na experiência de leitura.',
        ],
        expected:
          'Antes, em uma janela larga, as linhas passam facilmente de 120 caracteres. Depois, ficam com cerca de 65, com espaço vertical que facilita voltar ao início da linha seguinte. Os títulos se diferenciam por proporção, e não por tamanhos escolhidos ao acaso.',
        hint: 'Se o parágrafo encolher mas continuar encostado à esquerda e isso não for o desejado, centralize o bloco com `margin-inline: auto`, propriedade de margem que a aula 4.1 explica.',
      },
    ],
    mistakes: [
      {
        title: 'Texto de leitura menor que 16px',
        description:
          'Fontes pequenas cansam a leitura e prejudicam quem tem baixa visão. Use 1rem ou mais para texto corrido.',
      },
      {
        title: 'Parágrafos longos centralizados ou justificados',
        description:
          'Centralizado, cada linha começa em um lugar; justificado, os espaços ficam irregulares. Alinhe textos longos à esquerda.',
      },
      {
        title: 'Linhas sem limite de comprimento',
        description:
          'Em telas largas, o texto se estende por toda a largura. Limite com `max-width` em `ch`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que usar uma escala de tamanhos, e não escolher o tamanho de cada título "a olho"?',
        answer:
          'Porque a escala garante proporção e consistência: os mesmos níveis de título têm sempre o mesmo tamanho, a diferença entre os níveis é perceptível e novas páginas seguem o padrão sem novas decisões.',
      },
      {
        question: 'Que critérios você usaria para avaliar a legibilidade de um texto na tela?',
        answer:
          'Tamanho mínimo de 16px, altura de linha entre 1,5 e 1,7, comprimento de linha entre 45 e 75 caracteres, alinhamento à esquerda para textos longos e contraste de pelo menos 4,5:1.',
      },
    ],
    summary: [
      'Texto corrido com 1rem ou mais; títulos em uma escala proporcional.',
      '`font-weight` de 100 a 900 depende dos pesos disponíveis na fonte.',
      'Altura de linha de 1,5 a 1,7 para textos e de 1,1 a 1,3 para títulos.',
      'Linhas de 45 a 75 caracteres, com `max-width` em `ch`.',
      'Textos longos alinhados à esquerda; `center` só para textos curtos.',
    ],
    glossary: [
      { term: 'Legibilidade', definition: 'Facilidade com que um texto pode ser lido.' },
      {
        term: 'Escala tipográfica',
        definition: 'Conjunto de tamanhos proporcionais para os níveis de texto.',
      },
      {
        term: 'Altura de linha',
        definition: 'Distância vertical entre as linhas de um texto (`line-height`).',
      },
      { term: '`ch`', definition: 'Unidade igual à largura do caractere "0" da fonte atual.' },
    ],
    nextStep:
      'O texto está legível. A última aula do módulo trata do que fica por trás dele: cores e imagens de fundo, e como usá-las sem prejudicar a leitura.',
    selfCheck: [
      {
        question: 'Qual altura de linha é recomendada para parágrafos?',
        answer: 'Entre 1,5 e 1,7.',
      },
      {
        question: 'Como limitar um parágrafo a cerca de 70 caracteres por linha?',
        answer: 'Com `max-width: 70ch`.',
      },
      {
        question: 'Por que evitar `text-align: justify` em textos da web?',
        answer: 'Porque cria espaços irregulares entre as palavras, que atrapalham a leitura.',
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
        title: 'Understanding SC 1.4.12: Text Spacing',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html',
      },
      {
        title: 'Typography',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/typography',
      },
    ],
  },

  'cores-e-imagens-de-fundo': {
    introduction: [
      'Fundos dão identidade às seções de uma página: uma faixa colorida no topo, uma foto atrás do título, um degradê suave em um cartão. Mas o fundo fica atrás do texto, e um fundo mal escolhido pode tornar o conteúdo ilegível.',
      'Nesta aula você vai aplicar cores, imagens e degradês de fundo, controlar o tamanho, a repetição e a posição das imagens e garantir que o texto sobre o fundo continue legível.',
    ],
    objectives: [
      'Aplicar cores de fundo com `background-color`',
      'Aplicar imagens de fundo e controlar repetição, posição e tamanho',
      'Criar degradês com `linear-gradient()`',
      'Garantir o contraste do texto sobre imagens com uma camada de cor',
      'Diferenciar imagens de conteúdo (`img`) de imagens decorativas de fundo',
    ],
    priorKnowledge: [
      'Escrever cores com transparência (aula 3.1).',
      'Usar caminhos relativos e texto alternativo (HTML Básico, aulas 3.3 e 3.4).',
    ],
    body: [
      { type: 'heading', text: 'Cor de fundo' },
      {
        type: 'code',
        sample: css(`
          .faixa {
            background-color: hsl(221 83% 96%);
          }
        `),
        explanation: [
          'O fundo cobre a área de conteúdo e o espaçamento interno (`padding`) do elemento, até a borda.',
          '`background` não é herdado: o filho parece ter a mesma cor porque é transparente por padrão e deixa ver o fundo do pai.',
        ],
      },
      { type: 'heading', text: 'Imagem de fundo' },
      {
        type: 'code',
        sample: css(`
          .destaque {
            background-image: url("../imagens/biblioteca.jpg");
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            background-color: #1e293b;
          }
        `),
        explanation: [
          '`url()` usa caminho **relativo ao arquivo CSS**, e não ao HTML. Se o CSS está em `css/estilos.css`, a imagem em `imagens/` é acessada com `../imagens/`.',
          'Por padrão, a imagem se repete em mosaico. `no-repeat` mostra uma única cópia.',
          '`background-size: cover` amplia a imagem até cobrir todo o elemento, cortando o que sobrar; `contain` mostra a imagem inteira, podendo deixar espaços.',
          '`background-position: center` escolhe qual parte da imagem fica visível quando há corte.',
          'A cor de fundo aparece enquanto a imagem carrega ou se ela falhar. Escolha uma cor que mantenha o contraste do texto.',
        ],
      },
      { type: 'heading', text: 'Degradês' },
      {
        type: 'code',
        sample: css(`
          .cartao {
            background-image: linear-gradient(135deg, hsl(221 83% 53%), hsl(262 83% 58%));
          }
        `),
        explanation: [
          '`linear-gradient()` cria uma imagem que passa gradualmente de uma cor para outra. O primeiro valor é a direção (ângulo ou `to right`, `to bottom`).',
          'Por ser uma **imagem**, o degradê usa `background-image`, e não `background-color`.',
        ],
      },
      { type: 'heading', text: 'Texto sobre imagens' },
      {
        type: 'paragraph',
        text: 'Uma foto tem áreas claras e escuras, e o contraste do texto varia ao longo dela. A técnica mais segura é sobrepor uma **camada de cor semitransparente** entre a imagem e o texto. O CSS permite empilhar várias imagens de fundo, separadas por vírgula; a primeira fica por cima.',
      },
      {
        type: 'code',
        sample: css(`
          .destaque {
            background-image:
              linear-gradient(rgb(15 23 42 / 70%), rgb(15 23 42 / 70%)),
              url("../imagens/biblioteca.jpg");
            background-size: cover;
            background-position: center;
            color: #ffffff;
          }
        `),
        explanation: [
          'O degradê de uma única cor semitransparente escurece a foto de maneira uniforme.',
          'Com 70% de opacidade sobre a foto, o texto branco mantém contraste alto mesmo nas áreas claras da imagem.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Conteúdo ou decoração?',
        text: 'Imagens de fundo não têm texto alternativo e não são anunciadas por leitores de tela. Se a imagem transmite informação, como a foto de um produto ou de uma pessoa, ela deve ser um `img` no HTML, com `alt`. Use `background-image` apenas para decoração.',
      },
      {
        type: 'comparison',
        title: 'O título sobre a foto da capa',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .capa {
                background: url("biblioteca.jpg");
                color: #ffffff;
              }
            `),
            comment:
              'A imagem se repete em mosaico, o caminho pode não corresponder à pasta do CSS e o texto branco desaparece nas partes claras da foto. Se a imagem não carregar, o texto branco fica sobre fundo branco.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .capa {
                background-image: url("../imagens/biblioteca.jpg");
                background-size: cover;
                background-position: center;
                color: #ffffff;
              }
            `),
            comment:
              'A imagem cobre o espaço sem repetir. O contraste continua dependendo das cores da foto em cada ponto, e não há cor de reserva.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .capa {
                background-color: #0f172a;
                background-image:
                  linear-gradient(rgb(15 23 42 / 70%), rgb(15 23 42 / 70%)),
                  url("../imagens/biblioteca.jpg");
                background-size: cover;
                background-position: center;
                color: #ffffff;
              }
            `),
            comment:
              'A camada escura garante o contraste em toda a foto, e a cor de fundo mantém o texto legível se a imagem falhar ou demorar.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma seção de destaque',
        steps: [
          'Crie uma `section` com um `h2` e um parágrafo e aplique uma foto de fundo com `cover` e `center`.',
          'Torne o texto branco e verifique o contraste em uma área clara da foto, com o DevTools.',
          'Acrescente a camada semitransparente e verifique de novo.',
          'Altere o nome do arquivo no `url()` para um inexistente e confirme que o texto continua legível com a cor de reserva.',
        ],
        expected:
          'Sem a camada, o contraste em áreas claras fica abaixo de 4,5:1, ou o DevTools não consegue calculá-lo sobre a imagem. Com a camada de 70%, o texto fica legível em toda a seção. Com o arquivo inexistente, a cor de fundo escura mantém o texto branco legível.',
        hint: 'Se a imagem não aparecer, confira o caminho a partir da pasta do arquivo CSS, e não do HTML. A aba Network mostra o endereço que o navegador tentou.',
      },
    ],
    mistakes: [
      {
        title: 'Caminho relativo ao HTML no `url()`',
        description:
          'No CSS externo, o caminho é relativo ao arquivo CSS. Uma imagem que aparece com o CSS interno pode sumir ao mover o CSS para `css/estilos.css`.',
      },
      {
        title: 'Texto sobre imagem sem camada de contraste',
        description:
          'O contraste varia ao longo da foto. Use uma camada de cor semitransparente ou uma área de cor sólida atrás do texto.',
      },
      {
        title: 'Imagem informativa como fundo',
        description:
          'Fundos não têm texto alternativo. Imagens que transmitem informação devem ser `img` com `alt`.',
      },
    ],
    reflection: [
      {
        question: 'Por que declarar uma `background-color` mesmo quando há imagem de fundo?',
        answer:
          'Porque a imagem pode demorar ou falhar. A cor de reserva mantém o contraste do texto nesse intervalo e funciona como fundo definitivo se a imagem não carregar.',
      },
      {
        question: 'Como decidir se uma imagem deve ser `img` ou `background-image`?',
        answer:
          'Perguntando se a imagem transmite informação. Se a página perderia conteúdo sem ela, é `img` com `alt`. Se é só ambientação visual, pode ser fundo.',
      },
    ],
    summary: [
      '`background-color` define a cor de fundo; o fundo não é herdado.',
      '`background-image` com `url()` usa caminhos relativos ao arquivo CSS.',
      '`background-size`, `background-position` e `background-repeat` controlam a imagem.',
      '`linear-gradient()` cria degradês e camadas de cor para garantir contraste sobre fotos.',
      'Imagens informativas são `img` com `alt`; fundos são decoração.',
    ],
    glossary: [
      { term: 'Imagem de fundo', definition: 'Imagem decorativa aplicada com `background-image`.' },
      {
        term: 'Degradê',
        definition: 'Transição gradual entre cores, criada com `linear-gradient()`.',
      },
      {
        term: '`cover`',
        definition: 'Valor de `background-size` que cobre todo o elemento, cortando o excesso.',
      },
      { term: 'Cor de reserva', definition: 'Cor de fundo exibida quando a imagem não carrega.' },
    ],
    nextStep:
      'Com cores, unidades, fontes e fundos, a aparência do conteúdo está definida. O módulo 4 trata do espaço que cada elemento ocupa: o box model, com conteúdo, padding, borda e margem.',
    selfCheck: [
      {
        question:
          'O CSS está em `css/estilos.css` e a imagem em `imagens/fundo.jpg`. Qual o `url()` correto?',
        answer: '`url("../imagens/fundo.jpg")`.',
      },
      {
        question: 'Qual valor de `background-size` mostra a imagem inteira, sem cortes?',
        answer: '`contain`.',
      },
      {
        question: 'Um degradê é declarado em qual propriedade?',
        answer: '`background-image` (ou no atalho `background`).',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Backgrounds and borders',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Backgrounds_and_borders`,
      },
      {
        title: 'linear-gradient()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/gradient/linear-gradient`,
      },
      {
        title: 'Backgrounds',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/backgrounds',
      },
    ],
  },
};
