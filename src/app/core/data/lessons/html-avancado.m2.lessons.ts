import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Avançado — Módulo 2: Imagens responsivas e performance

const EL = `${MDN}/Web/HTML/Reference/Elements`;

export const MODULE_2: CourseLessonContent = {
  'srcset-e-sizes': {
    introduction: [
      'Uma fotografia de 2400 pixels de largura fica ótima em um monitor grande e é um desperdício em um celular que a exibe com 360 pixels. Com um único arquivo, ou o celular baixa megabytes a mais, ou a tela grande recebe uma imagem borrada. Em páginas com muitas imagens, essa escolha define boa parte do tempo de carregamento e do consumo de dados de quem acessa.',
      'No HTML Básico (aula 3.4) você usou `<img>` com `src` e `alt`, e no CSS Intermediário (aula 3.4) tornou as imagens flexíveis com `max-width: 100%`. Agora você vai oferecer **vários arquivos** da mesma imagem e deixar o navegador escolher o mais adequado, com `srcset` e `sizes`. A habilidade central é **prever** a escolha: saber qual arquivo será baixado em cada tela.',
    ],
    objectives: [
      'Explicar os descritores `x` e `w` do `srcset` e o papel do atributo `sizes`',
      'Prever qual arquivo o navegador escolhe a partir de `srcset`, `sizes`, largura da tela e densidade de pixels',
      'Escrever valores de `sizes` coerentes com o layout definido no CSS',
      'Avaliar quantos tamanhos de arquivo gerar para uma imagem, considerando o custo e o ganho de cada um',
    ],
    priorKnowledge: [
      'Imagens e texto alternativo (HTML Básico, aula 3.4).',
      'Media queries e imagens flexíveis (CSS Intermediário, aulas 3.2 e 3.4).',
      'Unidades relativas, em especial `vw` (CSS Básico, aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'Pixels CSS e pixels do dispositivo' },
      {
        type: 'paragraph',
        text: 'O CSS mede em **pixels CSS**, uma unidade de referência. Telas de alta densidade usam vários pixels físicos para cada pixel CSS: a propriedade `window.devicePixelRatio` informa essa razão (1 em monitores comuns, 2 ou 3 em muitos celulares). Uma imagem exibida com 300 pixels CSS em uma tela de densidade 2 precisa de um arquivo com 600 pixels de largura para ficar nítida.',
      },
      { type: 'heading', text: 'Descritor `x`: mesma largura, densidades diferentes' },
      {
        type: 'code',
        sample: html(`
          <img src="logo-200.png"
               srcset="logo-200.png 1x, logo-400.png 2x, logo-600.png 3x"
               width="200" height="60" alt="DevMaster">
        `),
        explanation: [
          'Para imagens de **largura fixa** no layout (logotipos, ícones, avatares), o descritor `x` basta: cada arquivo corresponde a uma densidade.',
          'O `src` continua obrigatório como recuo para navegadores que não entendem `srcset`.',
          '`width` e `height` informam as dimensões de exibição e a proporção; a aula 2.3 mostra por que eles evitam saltos no layout.',
        ],
      },
      { type: 'heading', text: 'Descritor `w` e o atributo `sizes`' },
      {
        type: 'code',
        sample: html(`
          <img src="praia-800.jpg"
               srcset="praia-400.jpg 400w,
                       praia-800.jpg 800w,
                       praia-1600.jpg 1600w"
               sizes="(min-width: 960px) 50vw, 100vw"
               width="1600" height="1067"
               alt="Faixa de areia vazia ao amanhecer, com o mar calmo">
        `),
        explanation: [
          'O descritor `w` informa a **largura real do arquivo**, em pixels. O navegador não precisa baixar o arquivo para saber o tamanho.',
          '`sizes` informa a **largura com que a imagem será exibida**, que o navegador ainda não conhece quando começa a baixar as imagens, porque o CSS pode não ter sido aplicado. É uma lista de condições de mídia com larguras; vale a primeira condição verdadeira, e o último valor, sem condição, é o padrão.',
          'Aqui: em telas de 960px ou mais, a imagem ocupa metade da largura da janela (`50vw`); abaixo disso, a largura toda.',
          'Sem `sizes`, o navegador supõe `100vw`, e as imagens que ocupam só uma coluna acabam baixadas grandes demais.',
        ],
      },
      { type: 'heading', text: 'Como a escolha é feita' },
      {
        type: 'list',
        ordered: true,
        items: [
          'O navegador avalia `sizes` e obtém a largura de exibição. Ex.: janela de 375px, sem a condição de 960px: `100vw` = 375px.',
          'Multiplica pela densidade: 375 × 2 = 750 pixels necessários.',
          'Divide a largura de cada arquivo pela largura de exibição para obter a densidade que cada um oferece: 400w → 1,07x; 800w → 2,13x; 1600w → 4,27x.',
          'Escolhe um candidato adequado à densidade da tela, normalmente o menor que a atinge: aqui, `praia-800.jpg`.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'A especificação do HTML deixa o último passo a critério do navegador: ele pode, por exemplo, reaproveitar um arquivo maior que já está no cache ou escolher um menor em conexões lentas. Por isso, `srcset` é uma lista de **opções**, e não uma ordem. Se você precisa garantir qual arquivo aparece em cada tela (por exemplo, um recorte diferente), use `<picture>`, tema da aula 2.2.',
      },
      {
        type: 'example',
        title: 'Observando a escolha no laboratório',
        text: 'Cole no laboratório (HTML). O script gera três arquivos de teste de 400, 800 e 1600 pixels, cada um com a largura escrita na imagem, e registra qual deles o navegador escolheu.',
        sample: html(`
          <img id="foto" alt="Imagem de teste com a largura do arquivo escrita nela" width="300" height="200">
          <script>
            function gerar(largura, cor) {
              const svg =
                '<svg xmlns="http://www.w3.org/2000/svg" width="' + largura + '" height="' + (largura * 2) / 3 + '">' +
                '<rect width="100%" height="100%" fill="' + cor + '"/>' +
                '<text x="5%" y="40%" font-size="' + largura / 6 + '" fill="white">' + largura + 'w</text></svg>';
              return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
            }

            const arquivos = { 400: gerar(400, 'teal'), 800: gerar(800, 'purple'), 1600: gerar(1600, 'crimson') };
            const foto = document.getElementById('foto');
            foto.sizes = '300px';
            foto.srcset = Object.entries(arquivos)
              .map(([largura, url]) => url + ' ' + largura + 'w')
              .join(', ');

            foto.addEventListener('load', () => {
              const escolhido = Object.keys(arquivos).find((largura) => arquivos[largura] === foto.currentSrc);
              console.log('densidade da tela: ' + devicePixelRatio + ' | arquivo escolhido: ' + escolhido + 'w');
            });
          </script>
        `),
        explanation: [
          'Com `sizes="300px"`, a escolha depende só da densidade. Em uma tela de densidade 1, 300 pixels bastam, e o navegador escolhe o arquivo de 400w; em densidade 2, são necessários 600, e ele escolhe o de 800w.',
          'Use o zoom do navegador (Ctrl e +) e execute de novo: o zoom altera `devicePixelRatio`, e a escolha pode mudar.',
          '`currentSrc` informa o arquivo efetivamente usado, o que `src` não faz.',
        ],
      },
      {
        type: 'comparison',
        title: 'Foto de destaque em uma grade de duas colunas',
        text: 'Em telas de 960px ou mais, cada cartão ocupa metade da largura; abaixo, a largura toda.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <img src="praia-1600.jpg" alt="Faixa de areia vazia ao amanhecer">
            `),
            comment:
              'Todo aparelho baixa o arquivo de 1600 pixels, inclusive o celular que o exibe com 375. Sem `width` e `height`, o layout ainda salta quando a imagem chega.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <img src="praia-800.jpg"
                   srcset="praia-400.jpg 400w, praia-800.jpg 800w, praia-1600.jpg 1600w"
                   width="1600" height="1067" alt="Faixa de areia vazia ao amanhecer">
            `),
            comment:
              'Há opções, mas sem `sizes` o navegador supõe `100vw`. No computador de 1440px, onde a imagem ocupa 720, ele escolhe o arquivo de 1600 por achar que a imagem ocupa a tela toda.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <img src="praia-800.jpg"
                   srcset="praia-400.jpg 400w, praia-800.jpg 800w, praia-1600.jpg 1600w"
                   sizes="(min-width: 960px) 50vw, 100vw"
                   width="1600" height="1067" alt="Faixa de areia vazia ao amanhecer">
            `),
            comment:
              '`sizes` reproduz o layout do CSS: no computador de 1440px (densidade 1), 720 pixels bastam, e o arquivo de 800 é escolhido; no celular de 375px com densidade 2, também o de 800. O arquivo de 1600 fica para telas grandes de alta densidade.',
          },
        ],
      },
      { type: 'heading', text: 'Quantos tamanhos gerar?' },
      {
        type: 'list',
        items: [
          'Cada arquivo a mais custa armazenamento, tempo de processamento e complexidade no código. Cada arquivo a menos faz alguns aparelhos baixarem mais do que precisam.',
          'Um ponto de partida comum é cobrir as larguras reais de exibição multiplicadas pelas densidades mais frequentes, com saltos de algumas centenas de pixels entre os arquivos.',
          'Em projetos com muitas imagens, os arquivos são gerados automaticamente: na etapa de build, por um serviço de imagens ou pela plataforma de hospedagem. O HTML só lista os arquivos que existem.',
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo e conferindo a escolha',
        text: 'Use o exemplo do laboratório e a tabela de cálculo da aula.',
        steps: [
          'Para `sizes="(min-width: 960px) 50vw, 100vw"` e os arquivos de 400w, 800w e 1600w, calcule à mão o arquivo esperado em: janela de 375px com densidade 2; janela de 1440px com densidade 1; janela de 1440px com densidade 2.',
          'No exemplo do laboratório, troque `foto.sizes = "300px"` pelo `sizes` acima e execute.',
          'Confira a densidade registrada no console e compare o arquivo escolhido com a sua previsão para a largura atual do painel de visualização.',
          'Explique por que a imagem de 1600w só é escolhida em telas grandes de alta densidade.',
        ],
        expected:
          'Celular de 375px com densidade 2: 750 pixels necessários, arquivo de 800w. Computador de 1440px com densidade 1: `50vw` = 720 pixels, arquivo de 800w. Computador de 1440px com densidade 2: 1440 pixels necessários, arquivo de 1600w. No laboratório, o painel é estreito (menos de 960px), então vale `100vw` com a largura do painel; o arquivo registrado deve ser o menor que cobre essa largura vezes a densidade.',
        hint: 'Largura de exibição (de `sizes`) × densidade = pixels necessários. O candidato escolhido é, em geral, o menor arquivo que atinge esse valor.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `w` sem `sizes`',
        description:
          'Sem `sizes`, vale `100vw`. Imagens em colunas, cartões ou barras laterais são baixadas muito maiores do que o necessário.',
      },
      {
        title: '`sizes` que não corresponde ao CSS',
        description:
          'Se o CSS muda de uma para três colunas e o `sizes` não acompanha, a escolha fica errada. Revise o `sizes` sempre que o layout mudar.',
      },
      {
        title: 'Descritor `w` com a largura errada',
        description:
          '`foto.jpg 800w` precisa ser um arquivo de 800 pixels de largura. Um valor incorreto engana o cálculo e produz imagens borradas ou pesadas.',
      },
      {
        title: 'Esperar que `srcset` force um arquivo',
        description:
          'O navegador pode escolher outro candidato (cache, economia de dados). Para trocar o recorte da imagem conforme a tela, use `<picture>`.',
      },
    ],
    reflection: [
      {
        question: 'Por que o navegador precisa de `sizes` se o CSS já define a largura da imagem?',
        answer:
          'Porque a escolha do arquivo acontece cedo, muitas vezes antes de o CSS ser baixado e aplicado. O `sizes` antecipa no HTML a largura que o layout vai produzir, permitindo que o download comece imediatamente com o arquivo certo.',
      },
      {
        question: 'Por que a especificação deixa a escolha final a critério do navegador?',
        answer:
          'Porque o navegador conhece condições que o autor não conhece: o cache, a velocidade da conexão, preferências de economia de dados. Tratando o `srcset` como opções equivalentes, ele pode tomar a melhor decisão para aquele usuário naquele momento.',
      },
    ],
    summary: [
      'Telas de alta densidade precisam de arquivos maiores para a mesma largura CSS.',
      'O descritor `x` serve a imagens de largura fixa; o `w`, a imagens de largura variável.',
      '`sizes` antecipa a largura de exibição; sem ele, vale `100vw`.',
      'A escolha é: largura de `sizes` × densidade, comparada às larguras dos arquivos.',
      '`srcset` oferece opções equivalentes; para recortes diferentes, use `<picture>`.',
    ],
    glossary: [
      {
        term: '`srcset`',
        definition:
          'Atributo que lista arquivos alternativos de uma imagem com descritores `x` ou `w`.',
      },
      {
        term: '`sizes`',
        definition:
          'Atributo que informa a largura de exibição da imagem em cada condição de mídia.',
      },
      {
        term: 'Densidade de pixels',
        definition: 'Razão entre pixels físicos e pixels CSS (`devicePixelRatio`).',
      },
      {
        term: '`currentSrc`',
        definition: 'Propriedade que informa o endereço do arquivo efetivamente escolhido.',
      },
    ],
    nextStep:
      'Com `srcset`, os arquivos são a mesma imagem em tamanhos diferentes. A próxima aula usa `<picture>` para trocar o recorte e o formato do arquivo conforme o contexto.',
    selfCheck: [
      {
        question: 'Qual o valor padrão de `sizes` quando o atributo é omitido?',
        answer: '`100vw`.',
      },
      {
        question:
          'Imagem exibida com 400 pixels CSS em tela de densidade 3: quantos pixels o arquivo precisa ter?',
        answer: '1200 pixels de largura.',
      },
      {
        question: 'O que significa `foto-800.jpg 800w`?',
        answer: 'Que o arquivo tem 800 pixels de largura.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using responsive images in HTML',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Guides/Responsive_images`,
      },
      {
        title: 'Responsive images',
        source: 'web.dev — Learn Responsive Design (em inglês)',
        url: 'https://web.dev/learn/design/responsive-images',
      },
      {
        title: 'HTML Living Standard — Images',
        source: 'WHATWG (em inglês)',
        url: 'https://html.spec.whatwg.org/multipage/images.html',
      },
    ],
  },

  'o-elemento-picture-e-formatos-modernos-de-imagem': {
    introduction: [
      'Na aula anterior, todos os arquivos do `srcset` eram a mesma imagem em tamanhos diferentes, e o navegador escolhia livremente. Há situações em que você precisa decidir: uma foto panorâmica que, no celular, deve virar um recorte vertical do rosto da pessoa; ou um arquivo em um formato moderno, menor, que nem todos os navegadores decodificam.',
      'O elemento `<picture>` resolve os dois casos: ele lista fontes alternativas com condições, e o navegador usa a **primeira** que atende. Nesta aula você vai aplicar `<picture>` para direção de arte e para formatos como AVIF e WebP, sempre com um `<img>` de recuo.',
    ],
    objectives: [
      'Escolher entre `<picture>`, `srcset` e um arquivo único conforme o problema (tamanho, recorte ou formato)',
      'Implementar direção de arte com `<source media>`',
      'Configurar fontes AVIF e WebP com `type` e um recuo em JPEG ou PNG',
      'Explicar por que `alt`, `width`, `height` e os atributos de carregamento ficam sempre no `<img>`',
    ],
    priorKnowledge: [
      '`srcset`, `sizes` e a escolha de arquivos (aula 2.1).',
      'Imagens e texto alternativo (HTML Básico, aula 3.4).',
    ],
    body: [
      { type: 'heading', text: 'Estrutura do `<picture>`' },
      {
        type: 'code',
        sample: html(`
          <picture>
            <source media="(max-width: 599px)" srcset="equipe-retrato.jpg">
            <source media="(min-width: 600px)" srcset="equipe-paisagem.jpg">
            <img src="equipe-paisagem.jpg" width="1200" height="600"
                 alt="Equipe de cinco pessoas reunida em volta de uma mesa">
          </picture>
        `),
        explanation: [
          'O navegador percorre os `<source>` em ordem e usa o **primeiro** cuja condição é verdadeira. Diferente do `srcset`, essa escolha é obrigatória.',
          'O `<img>` final é indispensável: é ele que aparece na página, recebe `alt`, `width`, `height`, `loading` e o CSS. Os `<source>` apenas trocam o arquivo que o `<img>` exibe.',
          'Se nenhum `<source>` atende, ou se o navegador não conhece `<picture>`, o `src` do `<img>` é usado.',
        ],
      },
      { type: 'heading', text: 'Direção de arte' },
      {
        type: 'paragraph',
        text: '**Direção de arte** é trocar o enquadramento conforme o espaço: no celular, um recorte mais fechado preserva o assunto principal, que ficaria minúsculo em uma panorâmica reduzida. Cada `<source>` pode ter o seu próprio `srcset` e `sizes`, combinando direção de arte com a escolha por densidade:',
      },
      {
        type: 'code',
        sample: html(`
          <picture>
            <source media="(max-width: 599px)"
                    srcset="equipe-retrato-400.jpg 400w, equipe-retrato-800.jpg 800w"
                    sizes="100vw">
            <img src="equipe-paisagem-1200.jpg"
                 srcset="equipe-paisagem-800.jpg 800w, equipe-paisagem-1600.jpg 1600w"
                 sizes="(min-width: 960px) 60vw, 100vw"
                 width="1600" height="800"
                 alt="Equipe de cinco pessoas reunida em volta de uma mesa">
          </picture>
        `),
        explanation: [
          'Abaixo de 600px, vale o recorte vertical, em dois tamanhos. A partir daí, vale a panorâmica do próprio `<img>`, em dois tamanhos.',
          'O `alt` é o mesmo para os dois recortes: ele descreve a informação, e não o enquadramento. Se o recorte mudar o sentido da imagem, ele é inadequado.',
          'Os recortes têm proporções diferentes. Atributos `width` e `height` no `<source>` (aceitos pela especificação) permitem informar a proporção de cada um e evitar saltos de layout.',
        ],
      },
      { type: 'heading', text: 'Formatos modernos com recuo' },
      {
        type: 'list',
        items: [
          '**JPEG**: fotografias, sem transparência. Suporte universal.',
          '**PNG**: imagens com transparência ou poucas cores, sem perdas. Suporte universal.',
          '**WebP**: com ou sem perdas, com transparência e animação; costuma gerar arquivos menores do que JPEG e PNG.',
          '**AVIF**: compressão mais eficiente, mais recente. O web.dev registra suporte no Chrome e no Opera desde 2020, no Firefox desde 2021 e no Safari desde 2022.',
          '**SVG**: vetorial, para ícones, logotipos e ilustrações; nítido em qualquer tamanho.',
        ],
      },
      {
        type: 'code',
        sample: html(`
          <picture>
            <source type="image/avif" srcset="grafico.avif">
            <source type="image/webp" srcset="grafico.webp">
            <img src="grafico.png" width="800" height="450"
                 alt="Vendas cresceram 40% entre janeiro e junho de 2026">
          </picture>
        `),
        explanation: [
          'O atributo `type` informa o formato. O navegador pula as fontes cujo formato não decodifica, **sem baixá-las**, e usa a primeira compatível.',
          'Ordene do mais eficiente ao mais compatível: AVIF, WebP e, no `<img>`, JPEG ou PNG.',
          'Mesmo com o suporte amplo a AVIF e WebP, o recuo protege navegadores antigos, leitores de feed e clientes de e-mail que reaproveitam o HTML.',
        ],
      },
      {
        type: 'example',
        title: 'A primeira fonte compatível vence',
        text: 'Cole no laboratório (HTML). O primeiro `<source>` declara um formato inexistente e é ignorado; o segundo usa uma condição de largura.',
        sample: html(`
          <picture id="quadro">
            <source type="image/x-formato-inexistente" id="fonte-a">
            <source media="(max-width: 2000px)" id="fonte-b">
            <img id="foto" width="240" height="120" alt="Imagem de teste">
          </picture>
          <script>
            function gerar(rotulo, cor) {
              const svg =
                '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120">' +
                '<rect width="100%" height="100%" fill="' + cor + '"/>' +
                '<text x="10" y="70" font-size="32" fill="white">' + rotulo + '</text></svg>';
              return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
            }
            const urls = { A: gerar('fonte A', 'crimson'), B: gerar('fonte B', 'teal'), img: gerar('img', 'gray') };
            document.getElementById('fonte-a').srcset = urls.A;
            document.getElementById('fonte-b').srcset = urls.B;
            const foto = document.getElementById('foto');
            foto.addEventListener('load', () => {
              const usada = Object.keys(urls).find((chave) => urls[chave] === foto.currentSrc);
              console.log('fonte usada:', usada);
            });
            foto.src = urls.img;
          </script>
        `),
        explanation: [
          'O console mostra `fonte usada: B`: a fonte A tem um `type` desconhecido, e a B tem uma condição verdadeira no painel do laboratório.',
          'Troque a condição da fonte B para `(max-width: 10px)` e execute de novo: nenhuma fonte atende, e o `<img>` usa o próprio `src`.',
          'O `alt` e o tamanho ficam sempre no `<img>`, qualquer que seja a fonte.',
        ],
      },
      {
        type: 'comparison',
        title: 'Banner que precisa de um recorte no celular',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="banner" style="background-image: url(promocao-desktop.jpg)"></div>
              <style>
                @media (max-width: 599px) {
                  .banner { background-image: url(promocao-celular.jpg); }
                }
              </style>
            `),
            comment:
              'A imagem traz informação ("50% de desconto"), mas um fundo CSS não tem texto alternativo: o conteúdo some para leitores de tela. E não há escolha de formato nem de densidade.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <img src="promocao-desktop.jpg"
                   srcset="promocao-celular.jpg 600w, promocao-desktop.jpg 1600w"
                   alt="50% de desconto em todos os cursos até domingo">
            `),
            comment:
              'Há texto alternativo, mas `srcset` trata os arquivos como equivalentes: um computador com a janela estreita, ou um celular de alta densidade, pode receber o recorte errado. Direção de arte não é garantida.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <picture>
                <source media="(max-width: 599px)" type="image/avif" srcset="promocao-celular.avif">
                <source media="(max-width: 599px)" srcset="promocao-celular.jpg">
                <source type="image/avif" srcset="promocao-desktop.avif">
                <img src="promocao-desktop.jpg" width="1600" height="500"
                     alt="50% de desconto em todos os cursos até domingo">
              </picture>
            `),
            comment:
              'O recorte é escolhido pela condição de mídia, e o formato pelo `type`, nessa ordem de prioridade. O `<img>` guarda o texto alternativo e as dimensões. Se o texto da promoção for longo, ele deve estar no HTML, e não só na imagem.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Cartão de produto com direção de arte e formatos',
        text: 'Faça no laboratório, partindo do exemplo "A primeira fonte compatível vence".',
        steps: [
          'Crie três fontes: uma com `media="(max-width: 400px)"` (recorte quadrado), uma com `type="image/webp"` e o `<img>` com o recuo.',
          'Gere as imagens de teste com a função `gerar`, usando rótulos diferentes para cada fonte.',
          'Registre no console qual fonte foi usada e explique a escolha pela ordem dos `<source>`.',
          'Inverta a ordem das duas primeiras fontes e explique por que o resultado pode mudar.',
        ],
        expected:
          'Com o painel do laboratório mais largo que 400px, a fonte de recorte não atende e a fonte `image/webp` é usada, porque o Chromium decodifica WebP. Com o painel estreito, vence o recorte quadrado. Ao inverter a ordem, a fonte WebP, que não tem condição de mídia, passa a vencer sempre: a ordem dos `<source>` define a prioridade.',
        hint: 'O navegador para na primeira fonte que atende a **todas** as suas condições (`media` e `type`); as seguintes nem são avaliadas.',
      },
    ],
    mistakes: [
      {
        title: 'Colocar `alt` no `<source>` ou no `<picture>`',
        description:
          'O texto alternativo, as dimensões e o `loading` pertencem ao `<img>`. Os `<source>` só fornecem arquivos.',
      },
      {
        title: 'Esquecer o `<img>` dentro do `<picture>`',
        description:
          'Sem ele, nada é exibido. O `<img>` é o elemento que aparece na página; o `<picture>` só oferece alternativas.',
      },
      {
        title: 'Ordem de fontes invertida',
        description:
          'Uma fonte sem condição antes das outras vence sempre. Ordene do mais específico ao mais geral, e do formato mais eficiente ao mais compatível.',
      },
      {
        title: 'Usar `<picture>` só para tamanhos',
        description:
          'Para a mesma imagem em tamanhos diferentes, `srcset` com `sizes` é mais simples e deixa o navegador otimizar. Reserve `<picture>` para recortes e formatos.',
      },
    ],
    reflection: [
      {
        question: 'Por que `<picture>` é obrigatório e `srcset` é uma sugestão?',
        answer:
          'Porque resolvem problemas diferentes. Em `srcset`, os arquivos são equivalentes, e o navegador pode escolher qualquer um. Em `<picture>`, as fontes podem ter conteúdos ou formatos diferentes; trocar um pelo outro mudaria o recorte ou mostraria um arquivo que não pode ser decodificado. Por isso a regra é rígida: a primeira que atende.',
      },
      {
        question:
          'Por que o recuo em JPEG ou PNG continua necessário mesmo com amplo suporte a AVIF e WebP?',
        answer:
          'Porque o HTML é consumido por mais do que navegadores atualizados: versões antigas, leitores de feed, clientes de e-mail, ferramentas de captura. O recuo custa apenas um arquivo a mais e garante que a imagem apareça em todos eles.',
      },
    ],
    summary: [
      '`<picture>` usa a primeira fonte cujas condições (`media` e `type`) são verdadeiras.',
      'Direção de arte troca o recorte com `media`; formatos modernos entram com `type`.',
      'O `<img>` final é obrigatório e concentra `alt`, dimensões e atributos de carregamento.',
      'Ordene as fontes do mais específico ao mais geral e do formato mais eficiente ao mais compatível.',
    ],
    glossary: [
      {
        term: '`<picture>`',
        definition: 'Elemento que agrupa fontes alternativas de uma imagem com condições de uso.',
      },
      {
        term: '`<source>`',
        definition: 'Fonte alternativa dentro de `<picture>`, com `srcset`, `media` e `type`.',
      },
      {
        term: 'Direção de arte',
        definition: 'Troca de recorte ou composição da imagem conforme o espaço disponível.',
      },
      {
        term: 'AVIF e WebP',
        definition: 'Formatos de imagem com compressão mais eficiente do que JPEG e PNG.',
      },
    ],
    nextStep:
      'Escolher o arquivo certo reduz o peso; escolher **quando** baixá-lo reduz o tempo da primeira tela. A próxima aula trata de `loading` e `decoding`.',
    selfCheck: [
      {
        question: 'Qual elemento de `<picture>` recebe o `alt`?',
        answer: 'O `<img>`.',
      },
      {
        question: 'O navegador baixa uma fonte com `type` que ele não suporta?',
        answer: 'Não; ela é ignorada sem ser baixada.',
      },
      {
        question: 'Quando usar `<picture>` em vez de `srcset`?',
        answer:
          'Para direção de arte (recortes diferentes) ou para oferecer formatos alternativos.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '<picture>: The Picture element',
        source: 'MDN Web Docs (em inglês)',
        url: `${EL}/picture`,
      },
      {
        title: '<source>: The Media or Image Source element',
        source: 'MDN Web Docs (em inglês)',
        url: `${EL}/source`,
      },
      {
        title: 'Image file type and format guide',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Media/Guides/Formats/Image_types`,
      },
      {
        title: 'AVIF',
        source: 'web.dev — Learn Images (em inglês)',
        url: 'https://web.dev/learn/images/avif',
      },
      {
        title: 'WebP',
        source: 'web.dev — Learn Images (em inglês)',
        url: 'https://web.dev/learn/images/webp',
      },
    ],
  },

  'carregamento-sob-demanda-com-loading-e-decoding': {
    introduction: [
      'Uma página de catálogo com sessenta fotos não precisa baixar as sessenta antes de mostrar a primeira tela. No HTML Intermediário (aula 3.4), você usou `loading="lazy"` em iframes de mapas e vídeos. O mesmo atributo vale para imagens, e o efeito é grande: menos dados, menos concorrência pela conexão e uma primeira tela mais rápida.',
      'Mas o carregamento adiado tem um custo quando aplicado à imagem errada: se a foto principal da página, aquela que define o **LCP** (*Largest Contentful Paint*), for adiada, a página parece mais lenta, e não mais rápida. Nesta aula você vai decidir quais imagens adiar, entender o que o navegador faz com `loading` e `decoding` e evitar saltos de layout com `width` e `height`.',
    ],
    objectives: [
      'Decidir quais imagens adiar com `loading="lazy"` sem atrasar a imagem principal (LCP)',
      'Explicar o efeito de `decoding` e o momento em que uma imagem adiada começa a ser baixada',
      'Aplicar `width` e `height` para reservar o espaço das imagens e evitar mudanças de layout (CLS)',
      'Diagnosticar, a partir do código, imagens adiadas indevidamente ou sem dimensões',
    ],
    priorKnowledge: [
      '`loading` em iframes (HTML Intermediário, aula 3.4).',
      '`srcset`, `sizes` e `<picture>` (aulas 2.1 e 2.2).',
    ],
    body: [
      { type: 'heading', text: '`loading="lazy"`' },
      {
        type: 'code',
        sample: html(`
          <!-- Primeira tela: carregamento normal (padrão) -->
          <img src="capa.jpg" width="1200" height="600" alt="Capa do curso de HTML Avançado">

          <!-- Abaixo da dobra: adiado -->
          <img src="depoimento-1.jpg" loading="lazy" width="400" height="400" alt="Ana Souza">
        `),
        explanation: [
          '`loading="lazy"` adia o download até a imagem se aproximar da área visível. O navegador começa antes de ela aparecer, a uma distância que ele mesmo define conforme a conexão, para que a imagem esteja pronta quando o usuário chegar.',
          '`loading="eager"` é o padrão: baixar assim que possível. Raramente é preciso escrevê-lo.',
          'Imagens adiadas fora da tela não disparam `load` até serem baixadas; scripts que esperam todas as imagens precisam considerar isso.',
        ],
      },
      { type: 'heading', text: 'O cuidado com a imagem principal' },
      {
        type: 'paragraph',
        text: 'O **LCP** mede quando o maior elemento visível da primeira tela, quase sempre uma imagem ou um bloco de texto, termina de ser exibido. O web.dev recomenda um LCP de até 2,5 segundos e é explícito: não adie imagens que provavelmente estarão na área visível no carregamento, em especial a imagem de LCP. Uma imagem adiada só começa a ser baixada depois que o navegador calcula o layout e descobre que ela está visível, o que atrasa justamente o que mais importa.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Cuidado com componentes reutilizáveis que aplicam `loading="lazy"` a toda imagem. O mesmo cartão aparece no topo de uma página e no fim de outra; o componente deve permitir que a página informe se a imagem está na primeira tela.',
      },
      { type: 'heading', text: 'Reservando o espaço: `width` e `height`' },
      {
        type: 'code',
        sample: html(`
          <img src="praia-800.jpg" width="1600" height="1067" alt="Faixa de areia vazia ao amanhecer">

          <style>
            img {
              max-width: 100%;
              height: auto;
            }
          </style>
        `),
        explanation: [
          'Os atributos informam a **proporção** da imagem antes de ela chegar. Os navegadores usam essa proporção para calcular `aspect-ratio` e reservar a altura certa, mesmo com `max-width: 100%` e `height: auto`.',
          'Sem eles, a imagem ocupa altura zero até ser baixada; quando chega, empurra o texto para baixo. Esse salto é medido pelo **CLS** (*Cumulative Layout Shift*), para o qual o web.dev recomenda um valor de até 0,1.',
          'Com imagens adiadas, as dimensões são ainda mais importantes: elas chegam enquanto o usuário rola e lê.',
        ],
      },
      { type: 'heading', text: '`decoding`' },
      {
        type: 'list',
        items: [
          'Depois de baixada, a imagem precisa ser **decodificada** (transformada em pixels). Em imagens grandes, isso leva tempo.',
          '`decoding="async"` sugere que a decodificação não bloqueie a exibição do restante do conteúdo; `sync`, que aconteça junto; `auto` (padrão) deixa a decisão ao navegador.',
          'É uma **dica**: o efeito varia entre navegadores e costuma ser pequeno. Não substitui arquivos de tamanho adequado.',
          'Em JavaScript, `await imagem.decode()` espera a decodificação antes de inserir a imagem, evitando que ela apareça "pela metade" em transições.',
        ],
      },
      {
        type: 'example',
        title: 'Observando o carregamento adiado',
        text: 'Cole no laboratório (HTML) e role o painel de visualização devagar até o fim. O console registra cada imagem no momento em que ela termina de carregar.',
        sample: html(`
          <p>Role para baixo.</p>
          <div id="galeria"></div>
          <script>
            function gerar(numero) {
              const svg =
                '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200">' +
                '<rect width="100%" height="100%" fill="hsl(' + numero * 40 + ' 60% 40%)"/>' +
                '<text x="20" y="110" font-size="40" fill="white">foto ' + numero + '</text></svg>';
              return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
            }

            const galeria = document.getElementById('galeria');
            for (let n = 1; n <= 8; n++) {
              const img = document.createElement('img');
              if (n > 1) img.loading = 'lazy';
              img.width = 300;
              img.height = 200;
              img.alt = 'Foto de teste ' + n;
              img.style.display = 'block';
              img.style.marginBottom = '400px';
              img.addEventListener('load', () => console.log('carregou a foto', n));
              img.src = gerar(n);
              galeria.append(img);
            }
          </script>
        `),
        explanation: [
          'Ao executar, o console mostra só as primeiras fotos; as outras aparecem à medida que você rola.',
          'A primeira foto não tem `loading="lazy"`: ela representa a imagem principal e é carregada imediatamente.',
          'Como as imagens têm `width` e `height`, o espaço de cada uma já está reservado antes do carregamento: a página não salta.',
        ],
      },
      {
        type: 'comparison',
        title: 'Página de produto com foto principal e galeria',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <img src="tenis-principal.jpg" loading="lazy" alt="Tênis de corrida azul, vista lateral">
              <img src="tenis-detalhe-1.jpg" alt="Solado com amortecimento">
              <img src="tenis-detalhe-2.jpg" alt="Cadarço e língua acolchoada">
            `),
            comment:
              'A lógica está invertida: a foto principal, provável elemento de LCP, foi adiada, e as fotos da galeria abaixo da dobra disputam a conexão. Sem dimensões, cada imagem que chega desloca o conteúdo.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <img src="tenis-principal.jpg" width="1200" height="900" alt="Tênis de corrida azul, vista lateral">
              <img src="tenis-detalhe-1.jpg" loading="lazy" width="600" height="600" alt="Solado com amortecimento">
              <img src="tenis-detalhe-2.jpg" loading="lazy" width="600" height="600" alt="Cadarço e língua acolchoada">
            `),
            comment:
              'A foto principal carrega imediatamente, a galeria é adiada e o espaço está reservado. Ainda assim, todos os aparelhos recebem o mesmo arquivo da foto principal.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <img src="tenis-principal-800.jpg"
                   srcset="tenis-principal-800.jpg 800w, tenis-principal-1600.jpg 1600w"
                   sizes="(min-width: 960px) 50vw, 100vw"
                   width="1600" height="1200" alt="Tênis de corrida azul, vista lateral">
              <img src="tenis-detalhe-1.jpg" loading="lazy" decoding="async"
                   width="600" height="600" alt="Solado com amortecimento">
              <img src="tenis-detalhe-2.jpg" loading="lazy" decoding="async"
                   width="600" height="600" alt="Cadarço e língua acolchoada">
            `),
            comment:
              'Cada imagem recebe o tratamento do seu papel: a principal, tamanho adequado e carregamento imediato (a próxima aula ainda pode aumentar a prioridade dela); a galeria, carregamento adiado e decodificação que não bloqueia. Todas reservam espaço.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Revisando as imagens de uma página',
        text: 'Use o exemplo do laboratório e o trecho a seguir.',
        sample: html(`
          <header><img src="logo.svg" alt="Loja Exemplo"></header>
          <main>
            <img src="banner.jpg" loading="lazy" alt="Liquidação de inverno">
            <h1>Liquidação de inverno</h1>
            <img src="produto-1.jpg" alt="Casaco de lã">
            <img src="produto-2.jpg" alt="Cachecol listrado">
            <!-- ... mais 30 produtos ... -->
          </main>
        `),
        steps: [
          'Indique qual imagem é a provável candidata a LCP e o que está errado com ela.',
          'Decida quais imagens devem receber `loading="lazy"`, considerando que só os dois primeiros produtos aparecem na primeira tela de um celular.',
          'Acrescente `width` e `height` em todas as imagens (invente dimensões plausíveis).',
          'No exemplo do laboratório, remova `width` e `height` e role: descreva o que muda.',
        ],
        expected:
          'O banner é o provável LCP e não deve ter `loading="lazy"`. O logotipo e os dois primeiros produtos ficam sem `lazy`; do terceiro produto em diante, `loading="lazy"`. Todas as imagens recebem `width` e `height`. Sem as dimensões, as imagens do laboratório ocupam altura zero até carregar, e o conteúdo salta ao rolar.',
        hint: 'Pergunte de cada imagem: ela está visível sem rolar, no celular e no computador? Se a resposta for "talvez", não adie.',
      },
    ],
    mistakes: [
      {
        title: 'Adiar a imagem de LCP',
        description:
          'É o erro mais comum com `loading="lazy"`: a imagem mais importante passa a esperar o layout para começar a ser baixada.',
      },
      {
        title: 'Imagens sem `width` e `height`',
        description:
          'O espaço não é reservado, e o conteúdo salta quando a imagem chega, prejudicando o CLS e a leitura.',
      },
      {
        title: 'Esperar o `load` de todas as imagens',
        description:
          'Imagens adiadas fora da tela não carregam até o usuário rolar. Um script que espera todas pode nunca terminar.',
      },
    ],
    reflection: [
      {
        question:
          'Por que adiar a imagem principal piora a experiência, se o objetivo de `lazy` é acelerar?',
        answer:
          'Porque `lazy` faz o navegador esperar até saber que a imagem está perto da área visível, o que só acontece depois do layout. Para imagens abaixo da dobra, isso libera a conexão para o que importa. Para a imagem principal, que está visível desde o início, é apenas um atraso.',
      },
      {
        question: 'Se o CSS já define `height: auto`, por que ainda escrever `height` no HTML?',
        answer:
          'Porque o atributo não define a altura final: ele informa a proporção da imagem. O navegador usa essa proporção, junto com a largura calculada pelo CSS, para reservar o espaço antes do download.',
      },
    ],
    summary: [
      '`loading="lazy"` adia imagens até que se aproximem da área visível.',
      'Nunca adie a imagem principal (LCP) nem outras imagens visíveis no carregamento.',
      '`width` e `height` informam a proporção e evitam mudanças de layout (CLS).',
      '`decoding="async"` é uma dica para não bloquear a exibição durante a decodificação.',
    ],
    glossary: [
      {
        term: 'LCP',
        definition:
          'Largest Contentful Paint: momento em que o maior elemento visível da primeira tela é exibido.',
      },
      {
        term: 'CLS',
        definition: 'Cumulative Layout Shift: medida dos deslocamentos inesperados do layout.',
      },
      {
        term: 'Carregamento adiado',
        definition:
          'Estratégia de baixar um recurso apenas quando ele está perto de ser necessário.',
      },
      {
        term: 'Decodificação',
        definition: 'Transformação do arquivo de imagem em pixels prontos para exibir.',
      },
    ],
    nextStep:
      'Adiar o que não é urgente é metade da estratégia. A próxima aula trata da outra metade: adiantar o que é urgente, com `preload` e `fetchpriority`.',
    selfCheck: [
      {
        question: 'Qual é o valor padrão do atributo `loading`?',
        answer: '`eager`.',
      },
      {
        question: 'Qual métrica é prejudicada por imagens sem dimensões?',
        answer: 'O CLS (mudança cumulativa de layout).',
      },
      {
        question: 'Qual o limite de LCP considerado bom pelo web.dev?',
        answer: 'Até 2,5 segundos.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '<img>: The Image Embed element',
        source: 'MDN Web Docs (em inglês)',
        url: `${EL}/img`,
      },
      {
        title: 'Browser-level image lazy loading for the web',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/browser-level-image-lazy-loading',
      },
      {
        title: 'Optimize Cumulative Layout Shift',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/optimize-cls',
      },
      {
        title: 'Largest Contentful Paint (LCP)',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/lcp',
      },
    ],
  },

  'preload-prefetch-e-prioridade-de-recursos': {
    introduction: [
      'O navegador descobre os recursos de uma página à medida que lê o HTML e o CSS. Alguns recursos críticos são descobertos tarde: a fonte citada dentro do CSS, a imagem de fundo do banner, o arquivo que um script vai buscar. Quando o navegador finalmente os encontra, a primeira tela já está esperando por eles.',
      'Nesta aula você vai dar **dicas de recursos** ao navegador: `preconnect` para adiantar conexões, `preload` para baixar cedo um recurso da página atual, `prefetch` para a próxima página e o atributo `fetchpriority` para ajustar prioridades. Cada dica tem custo; o objetivo é usar poucas, e justificar cada uma.',
    ],
    objectives: [
      'Diferenciar `preconnect`, `preload`, `prefetch` e `fetchpriority` pelo momento e pelo recurso que afetam',
      'Configurar o `preload` de fontes e imagens responsivas com `as`, `type`, `crossorigin`, `imagesrcset` e `imagesizes`',
      'Priorizar a imagem de LCP com `fetchpriority="high"` e rebaixar recursos secundários',
      'Justificar cada dica de recurso pelo ganho esperado e pelo custo que ela impõe',
    ],
    priorKnowledge: [
      '`loading`, LCP e CLS (aula 2.3).',
      'Carregamento de CSS e JavaScript com `defer` e `async` (HTML Intermediário, aula 5.3).',
      'O atributo `preload` de vídeo (HTML Intermediário, aula 3.1), que é outro recurso, com o mesmo nome.',
    ],
    body: [
      { type: 'heading', text: 'Como o navegador prioriza' },
      {
        type: 'paragraph',
        text: 'Ao receber o HTML, o navegador usa um analisador antecipado (*preload scanner*) que procura recursos (`<link>`, `<script>`, `<img>`) mesmo enquanto um script bloqueia a construção do DOM. Cada recurso recebe uma prioridade conforme o tipo: CSS no `<head>` é alta; imagens começam baixas e sobem quando aparecem na área visível; scripts `async` ficam em prioridades intermediárias. As dicas desta aula corrigem o que essas regras não conseguem adivinhar.',
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Não confunda: `<link rel="preload">` antecipa o download de um recurso da página. O **atributo** `preload` de `<video>` e `<audio>` (HTML Intermediário, aula 3.1) indica quanto da mídia baixar antes da reprodução. São recursos diferentes com o mesmo nome.',
      },
      { type: 'heading', text: '`preconnect`: adiantar a conexão' },
      {
        type: 'code',
        sample: html(`
          <link rel="preconnect" href="https://imagens.exemplo-cdn.com">
        `),
        explanation: [
          'Conectar-se a outro domínio exige resolver o nome (DNS), abrir a conexão e negociar a criptografia (TLS). `preconnect` faz isso antes de o primeiro recurso daquele domínio ser pedido.',
          'Use para um ou dois domínios de onde virão recursos **críticos** logo no início. Conexões abertas e não usadas consomem recursos e são descartadas.',
        ],
      },
      { type: 'heading', text: '`preload`: baixar cedo um recurso desta página' },
      {
        type: 'code',
        sample: html(`
          <!-- Fonte citada só dentro do CSS -->
          <link rel="preload" href="/fontes/inter-var.woff2" as="font" type="font/woff2" crossorigin>

          <!-- Imagem de fundo do banner, responsiva -->
          <link rel="preload" as="image"
                href="banner-800.jpg"
                imagesrcset="banner-800.jpg 800w, banner-1600.jpg 1600w"
                imagesizes="100vw">
        `),
        explanation: [
          '`as` é obrigatório: ele define a prioridade, os cabeçalhos da requisição e permite reaproveitar o download quando o recurso for pedido de verdade. Sem `as` correto, o arquivo pode ser baixado duas vezes.',
          'Fontes sempre são pedidas em modo CORS, mesmo no próprio domínio; por isso o `preload` de fontes precisa de `crossorigin`, ou o download antecipado não é aproveitado.',
          '`type` permite que o navegador ignore formatos que não suporta.',
          '`imagesrcset` e `imagesizes` repetem o `srcset` e o `sizes`, para que o `preload` escolha o mesmo arquivo que a imagem escolheria.',
          'O console do navegador avisa quando um recurso pré-carregado não é usado alguns segundos depois do carregamento: é sinal de `preload` desnecessário ou incorreto.',
        ],
      },
      { type: 'heading', text: '`fetchpriority`: ajustar a prioridade' },
      {
        type: 'code',
        sample: html(`
          <!-- Imagem de LCP: prioridade alta desde o início -->
          <img src="capa-800.jpg" srcset="capa-800.jpg 800w, capa-1600.jpg 1600w" sizes="100vw"
               width="1600" height="800" fetchpriority="high" alt="Estudante programando em um notebook">

          <!-- Carrossel: só o primeiro slide é visível -->
          <img src="slide-2.jpg" fetchpriority="low" width="1600" height="800" alt="...">

          <!-- Script secundário -->
          <script src="/analytics.js" async fetchpriority="low"></script>
        `),
        explanation: [
          '`fetchpriority` aceita `high`, `low` e `auto` e ajusta a prioridade **relativa** de um recurso que o navegador já descobriu. Não muda o momento da descoberta.',
          'O uso típico é `high` na imagem de LCP que está no HTML: ela deixa de começar com prioridade baixa e de esperar o layout para subir.',
          'Diferença para `preload`: `preload` serve para recursos que o navegador **descobriria tarde** (dentro do CSS ou de scripts); `fetchpriority` serve para recursos que ele descobre cedo, mas prioriza mal. Os dois podem ser combinados.',
          'A MDN classifica `fetchpriority` como "Baseline 2024, recém-disponível" (consulta em 09/12/2026). Navegadores que não o conhecem simplesmente ignoram o atributo.',
        ],
      },
      { type: 'heading', text: '`prefetch`: a próxima página' },
      {
        type: 'code',
        sample: html(`
          <!-- Na página do carrinho: a próxima etapa provável -->
          <link rel="prefetch" href="/checkout/entrega.css">
        `),
        explanation: [
          '`prefetch` baixa, com prioridade mínima e quando a conexão estiver ociosa, um recurso provavelmente necessário na **próxima navegação**.',
          'Use quando a probabilidade é alta (a próxima etapa de um fluxo). Em conexões limitadas, cada `prefetch` errado é consumo de dados do usuário.',
          'A MDN indica disponibilidade limitada para `rel="prefetch"` (consulta em 09/12/2026): nem todos os navegadores o implementam, o que é aceitável para uma dica opcional.',
        ],
      },
      {
        type: 'comparison',
        title: 'Acelerando a capa de uma página de curso',
        text: 'A capa é a imagem de LCP e está no HTML. A fonte principal é declarada no CSS.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <link rel="preload" href="capa-1600.jpg" as="image">
              <link rel="preload" href="slide-2.jpg" as="image">
              <link rel="preload" href="slide-3.jpg" as="image">
              <link rel="preload" href="/app.js" as="script">
              <link rel="preload" href="/fontes/inter-var.woff2" as="font">
              <link rel="prefetch" href="/sobre">
              <link rel="prefetch" href="/contato">
            `),
            comment:
              'Quando tudo é prioridade, nada é. Os slides disputam a conexão com a capa; o `preload` da capa ignora o `srcset` e baixa o arquivo grande em qualquer tela; a fonte sem `crossorigin` é baixada duas vezes; e os `prefetch` adivinham páginas pouco prováveis.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <link rel="preload" href="/fontes/inter-var.woff2" as="font" type="font/woff2" crossorigin>
              ...
              <img src="capa-800.jpg" srcset="capa-800.jpg 800w, capa-1600.jpg 1600w" sizes="100vw"
                   width="1600" height="800" alt="Estudante programando em um notebook">
            `),
            comment:
              'Só a fonte, descoberta tarde, recebe `preload`, configurado corretamente. A capa é descoberta cedo, mas começa com prioridade baixa como qualquer imagem.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <link rel="preload" href="/fontes/inter-var.woff2" as="font" type="font/woff2" crossorigin>
              ...
              <img src="capa-800.jpg" srcset="capa-800.jpg 800w, capa-1600.jpg 1600w" sizes="100vw"
                   width="1600" height="800" fetchpriority="high" alt="Estudante programando em um notebook">
              <img src="slide-2.jpg" fetchpriority="low" loading="lazy" width="1600" height="800" alt="...">
            `),
            comment:
              'Duas dicas, cada uma justificada: `preload` para o recurso descoberto tarde e `fetchpriority="high"` para o LCP descoberto cedo. Os slides invisíveis cedem a vez. A escolha do arquivo da capa continua a cargo do `srcset`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Auditando as dicas de uma página (ambiente local)',
        text: 'O laboratório não acessa a rede (uma das suas proteções), então esta prática é feita no navegador, com uma página real ou um projeto seu servido localmente.',
        steps: [
          'Abra o DevTools, aba **Network** (Rede). Clique com o botão direito no cabeçalho da tabela e ative a coluna **Priority**.',
          'Recarregue a página com o cache desativado e localize a imagem de LCP (o painel **Performance** a indica). Anote a prioridade inicial e o momento em que o download começa.',
          'Acrescente `fetchpriority="high"` à imagem de LCP e repita a medição.',
          'Procure no console avisos de recursos pré-carregados e não usados e explique a causa de cada um.',
        ],
        expected:
          'A coluna Priority mostra a imagem de LCP como "High" após a mudança; antes, em geral, ela começa como "Low" e sobe depois. O download da imagem passa a começar mais cedo na cascata. Avisos de "preloaded but not used" indicam `preload` sem `as` correto, sem `crossorigin` em fontes ou de recursos que a página não usa.',
        hint: 'Use a limitação de rede do DevTools ("Slow 4G") para que as diferenças fiquem visíveis.',
      },
    ],
    mistakes: [
      {
        title: '`preload` em excesso',
        description:
          'Cada `preload` compete com os outros recursos. Pré-carregar muitos itens atrasa justamente os críticos.',
      },
      {
        title: 'Fonte pré-carregada sem `crossorigin`',
        description:
          'A requisição antecipada não corresponde à requisição real da fonte, e o arquivo é baixado duas vezes.',
      },
      {
        title: '`preload` de imagem responsiva sem `imagesrcset`',
        description:
          'O `preload` baixa o `href` em qualquer tela, e a imagem pode depois escolher outro arquivo pelo `srcset`.',
      },
      {
        title: 'Usar `preload` para a próxima página',
        description:
          '`preload` é para a página atual e tem prioridade alta. Para a próxima navegação, use `prefetch`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que `fetchpriority="high"` costuma ser melhor do que `preload` para a imagem de LCP que já está no HTML?',
        answer:
          'Porque o navegador já descobre essa imagem cedo, pelo analisador antecipado; o problema é a prioridade inicial baixa. `fetchpriority` corrige exatamente isso sem duplicar a informação do `srcset` em um `<link>`, o que evita downloads divergentes.',
      },
      {
        question: 'Que custo uma dica de recurso desnecessária impõe ao usuário?',
        answer:
          'Ela consome conexão, memória e, em planos de dados limitados, dinheiro. Além disso, compete com os recursos críticos, podendo atrasar a primeira tela que deveria acelerar.',
      },
    ],
    summary: [
      '`preconnect` adianta a conexão com domínios de recursos críticos.',
      '`preload` baixa cedo recursos da página atual que seriam descobertos tarde; exige `as` correto.',
      '`fetchpriority` ajusta a prioridade de recursos descobertos cedo, como a imagem de LCP.',
      '`prefetch` baixa, com prioridade mínima, recursos prováveis da próxima navegação.',
      'Cada dica deve ser justificada; dicas em excesso pioram o carregamento.',
    ],
    glossary: [
      {
        term: 'Dica de recurso',
        definition: 'Instrução opcional que ajuda o navegador a priorizar ou antecipar downloads.',
      },
      {
        term: 'Analisador antecipado',
        definition:
          'Mecanismo que procura recursos no HTML antes de o DOM estar completo (*preload scanner*).',
      },
      {
        term: '`fetchpriority`',
        definition:
          'Atributo que indica a prioridade relativa (`high`, `low`, `auto`) de um recurso.',
      },
      {
        term: '`prefetch`',
        definition: 'Dica para baixar, quando ocioso, um recurso da provável próxima navegação.',
      },
    ],
    nextStep:
      'Toda otimização precisa de medição. A última aula do módulo usa o Lighthouse e as Core Web Vitals para medir o efeito das técnicas estudadas.',
    selfCheck: [
      {
        question: 'Qual atributo é obrigatório em `<link rel="preload">`?',
        answer: '`as`, que indica o tipo do recurso.',
      },
      {
        question: 'Qual dica serve para recursos da próxima página?',
        answer: '`prefetch`.',
      },
      {
        question: 'Que valor de `fetchpriority` usar na imagem de LCP?',
        answer: '`high`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'rel=preload',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Attributes/rel/preload`,
      },
      {
        title: 'HTML attribute: fetchpriority',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Attributes/fetchpriority`,
      },
      {
        title: 'Optimize resource loading with the Fetch Priority API',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/fetch-priority',
      },
      {
        title: 'Establish network connections early to improve perceived page speed',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/preconnect-and-dns-prefetch',
      },
      {
        title: 'rel=prefetch',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Attributes/rel/prefetch`,
      },
    ],
  },

  'medindo-a-performance-com-o-lighthouse': {
    introduction: [
      'Nas aulas anteriores, cada técnica veio acompanhada de uma promessa: menos bytes, primeira tela mais rápida, menos saltos de layout. Promessas não bastam em um projeto profissional. A equipe precisa saber se a mudança melhorou a experiência real, e quanto.',
      'Você já usou o Lighthouse para acessibilidade (HTML Básico, aula 5.5). Nesta aula você vai interpretar o relatório de **desempenho**: o que cada métrica mede, como a nota é calculada, por que um teste no seu computador não é o mesmo que a experiência dos usuários e como transformar as sugestões em uma lista priorizada de correções.',
    ],
    objectives: [
      'Explicar o que medem LCP, CLS e INP e os limites considerados bons para cada um',
      'Diferenciar dados de laboratório (Lighthouse) e dados de campo (usuários reais)',
      'Avaliar um relatório do Lighthouse e priorizar correções pelo impacto nas métricas',
      'Planejar uma medição de antes e depois que permita comparar resultados de forma confiável',
    ],
    priorKnowledge: [
      'Verificação de acessibilidade com o Lighthouse (HTML Básico, aula 5.5).',
      '`srcset`, `<picture>`, `loading` e dicas de recursos (aulas 2.1 a 2.4).',
      'Tarefas longas e o event loop (JavaScript Avançado, aula 3.4, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'As Core Web Vitals' },
      {
        type: 'list',
        items: [
          '**LCP** (*Largest Contentful Paint*): **carregamento**. Quando o maior elemento visível da primeira tela é exibido. Bom: até 2,5 segundos.',
          '**CLS** (*Cumulative Layout Shift*): **estabilidade visual**. Soma dos deslocamentos inesperados do layout. Bom: até 0,1.',
          '**INP** (*Interaction to Next Paint*): **responsividade**. Quanto tempo a página leva para mostrar uma resposta visual às interações do usuário, considerando a visita toda. Bom: até 200 milissegundos.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O web.dev recomenda avaliar cada métrica no **percentil 75** das visitas, separando celular e computador: a página é considerada boa quando pelo menos três em cada quatro visitas atingem o limite. Uma média esconderia justamente os usuários com aparelhos mais lentos.',
      },
      { type: 'heading', text: 'Laboratório e campo' },
      {
        type: 'list',
        items: [
          '**Dados de laboratório** (Lighthouse, painel Performance): uma visita simulada, em condições controladas (aparelho e rede emulados). São reproduzíveis e ótimos para diagnosticar e comparar versões, mas não representam a variedade dos usuários.',
          '**Dados de campo** (*Real User Monitoring*, ou o relatório CrUX do Chrome, usado pelo PageSpeed Insights): medições de visitas reais, com aparelhos, redes e comportamentos reais. São a verdade sobre a experiência, mas chegam com atraso e não explicam a causa.',
          'O INP depende de interações reais, e o Lighthouse, em um carregamento simples, não interage com a página. O web.dev aponta o **Total Blocking Time** (TBT) como uma métrica de laboratório razoável para estimar problemas de responsividade, sem substituir o INP.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Uma nota 100 no laboratório e um INP ruim no campo não são contraditórios: o teste simulou um aparelho e uma rede, sem interações, enquanto os usuários reais usam celulares mais lentos e clicam em tudo. Use o laboratório para encontrar causas e o campo para confirmar o efeito.',
      },
      { type: 'heading', text: 'Como a nota de desempenho é calculada' },
      {
        type: 'code',
        sample: text(
          `
          Métrica                     Peso
          Total Blocking Time (TBT)   30%
          Largest Contentful Paint    25%
          Cumulative Layout Shift     25%
          First Contentful Paint      10%
          Speed Index                 10%
          `,
          'Pesos do Lighthouse 10, segundo a documentação do Chrome (consulta em 09/12/2026)',
        ),
        explanation: [
          'Cada métrica medida é convertida em uma nota de 0 a 100 por uma curva baseada em dados reais da web, e a nota final é a média ponderada.',
          'Os pesos mudam entre versões do Lighthouse: ao comparar relatórios, confira a versão no rodapé.',
          'A nota resume; as **métricas** e os **diagnósticos** orientam as correções.',
        ],
      },
      { type: 'heading', text: 'Lendo o relatório' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Métricas**: os valores de cada uma, coloridos pelos limites. Comece pela pior em relação ao limite.',
          '**Diagnósticos e oportunidades**: sugestões ligadas às métricas, como (em tradução livre) "Imagens com tamanho adequado", "Imagem de LCP carregada de forma adiada" e "Elementos de imagem sem `width` e `height` explícitos". Os nomes e o agrupamento mudam entre versões do Lighthouse. Muitas apontam diretamente as técnicas deste módulo.',
          '**Aprovadas**: o que já está correto. Útil para confirmar que uma correção funcionou.',
          '**Ambiente**: aparelho emulado, rede simulada e versão. Dois relatórios só são comparáveis com o mesmo ambiente.',
        ],
      },
      {
        type: 'example',
        title: 'Do diagnóstico à correção',
        text: 'Um relatório de celular mostra LCP de 4,1 s (ruim), CLS de 0,24 (a melhorar, perto do limite de 0,25, acima do qual o web.dev o considera ruim) e TBT de 150 ms. Os diagnósticos citam (títulos em tradução livre): "Elemento de LCP carregado de forma adiada" (a capa tem `loading="lazy"`), "Imagens sem dimensões explícitas" (cinco imagens) e "Exibir imagens em formatos modernos" (economia estimada de 380 KB).',
        explanation: [
          'Prioridade 1: remover `lazy` da capa e acrescentar `fetchpriority="high"` (aulas 2.3 e 2.4). Ataca a pior métrica com uma mudança pequena.',
          'Prioridade 2: `width` e `height` nas cinco imagens (aula 2.3). Ataca o CLS, que está perto do limite considerado ruim.',
          'Prioridade 3: AVIF e WebP com `<picture>` (aula 2.2). Ganho real, mas exige gerar arquivos e muda o fluxo de publicação.',
          'O TBT de 150 ms já está em uma faixa razoável; não é a prioridade deste relatório.',
        ],
      },
      {
        type: 'comparison',
        title: 'Medindo o efeito de uma otimização',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(`
              Rodei o Lighthouse uma vez antes (nota 62) e uma vez depois (nota 71)
              na minha máquina, com várias abas abertas. Melhorou 9 pontos.
            `),
            comment:
              'Uma única execução varia de um teste para o outro, extensões e outras abas interferem e a nota esconde qual métrica mudou. A conclusão pode ser só ruído.',
          },
          {
            verdict: 'correta',
            sample: text(`
              Janela anônima, modo celular, 5 execuções antes e 5 depois.
              Mediana do LCP: 4,1 s -> 2,6 s. Mediana do CLS: 0,24 -> 0,02.
            `),
            comment:
              'Ambiente controlado, várias execuções, mediana e métricas em vez da nota. A comparação é confiável para o laboratório, mas não diz como ficaram os usuários reais.',
          },
          {
            verdict: 'melhor',
            sample: text(`
              Laboratório: 5 execuções, janela anônima, celular, Lighthouse 12.x.
                Mediana LCP 4,1 s -> 2,6 s | CLS 0,24 -> 0,02 | TBT 150 -> 140 ms
              Mudança publicada em 02/12. Campo (p75, celular), 28 dias depois:
                LCP 3,8 s -> 2,4 s | CLS 0,19 -> 0,03 | INP 180 -> 175 ms
              Próximo passo: formatos modernos (economia estimada de 380 KB).
            `),
            comment:
              'O laboratório explica a causa e o campo confirma o efeito nos usuários, no percentil 75. O registro anota a versão, a data e o próximo passo, e permite que outra pessoa repita a medição.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Relatório de desempenho antes e depois (ambiente local)',
        text: 'O Lighthouse roda no DevTools do navegador, fora do laboratório da plataforma. Use uma página sua ou um projeto anterior servido localmente.',
        steps: [
          'Abra a página em uma janela anônima, abra o DevTools, aba **Lighthouse**, selecione apenas **Performance** e o modo **Mobile**.',
          'Execute cinco vezes e anote a mediana de LCP, CLS e TBT e os três primeiros diagnósticos.',
          'Aplique uma correção deste módulo relacionada à pior métrica.',
          'Repita as cinco execuções e registre o antes e o depois no formato da versão "melhor" da comparação (sem a parte de campo, se a página não tiver usuários reais).',
        ],
        expected:
          'Um registro com o ambiente (modo, versão do Lighthouse), as medianas de antes e depois e a correção aplicada, ligada a um diagnóstico do relatório. A métrica atacada deve mudar de forma consistente entre as execuções; variações pequenas na nota, sem mudança nas métricas, são tratadas como ruído.',
        hint: 'Se os resultados variarem muito, feche outras abas e desative extensões. A janela anônima ajuda porque, em geral, as extensões ficam desligadas nela.',
      },
    ],
    mistakes: [
      {
        title: 'Otimizar a nota, e não a experiência',
        description:
          'A nota é um resumo do laboratório. Priorize as métricas ruins e confirme o efeito com dados de campo quando houver.',
      },
      {
        title: 'Comparar relatórios de ambientes diferentes',
        description:
          'Modo celular e computador, versões diferentes do Lighthouse e máquinas diferentes produzem números não comparáveis.',
      },
      {
        title: 'Uma única execução',
        description: 'Os resultados variam entre execuções. Use várias e compare a mediana.',
      },
      {
        title: 'Ignorar o INP por não aparecer no laboratório',
        description:
          'Responsividade depende de interações reais. Use o TBT como indício e acompanhe o INP no campo.',
      },
    ],
    reflection: [
      {
        question: 'Por que as métricas são avaliadas no percentil 75, e não na média?',
        answer:
          'Porque a média pode parecer boa mesmo com uma parte grande dos usuários tendo uma experiência ruim. O percentil 75 garante que pelo menos três em cada quatro visitas atinjam o limite, o que inclui muitos aparelhos e redes mais lentos.',
      },
      {
        question: 'Se o laboratório é reproduzível, por que não usar apenas ele?',
        answer:
          'Porque ele simula um único aparelho e uma única rede, sem interações reais. Os usuários têm aparelhos, conexões e comportamentos variados, e métricas como o INP dependem das interações. O laboratório diagnostica; o campo confirma.',
      },
    ],
    summary: [
      'LCP (até 2,5 s), CLS (até 0,1) e INP (até 200 ms) medem carregamento, estabilidade e responsividade.',
      'As métricas são avaliadas no percentil 75, separando celular e computador.',
      'O Lighthouse produz dados de laboratório; os dados de campo vêm de usuários reais.',
      'A nota é uma média ponderada; priorize pelas métricas e pelos diagnósticos.',
      'Compare antes e depois com várias execuções, no mesmo ambiente, usando a mediana.',
    ],
    glossary: [
      {
        term: 'Core Web Vitals',
        definition:
          'Conjunto de métricas (LCP, CLS e INP) que representam aspectos centrais da experiência.',
      },
      {
        term: 'INP',
        definition:
          'Interaction to Next Paint: tempo até a resposta visual às interações do usuário.',
      },
      {
        term: 'Dados de campo',
        definition: 'Medições coletadas de visitas reais de usuários.',
      },
      {
        term: 'TBT',
        definition:
          'Total Blocking Time: tempo em que a thread principal ficou bloqueada por tarefas longas durante o carregamento.',
      },
      {
        term: 'Percentil 75',
        definition: 'Valor abaixo do qual estão 75% das medições.',
      },
    ],
    nextStep:
      'O módulo 3 volta à interação: elementos nativos como `<details>`, `<dialog>` e `popover`, que resolvem componentes comuns com menos JavaScript, o que também ajuda o INP.',
    selfCheck: [
      {
        question: 'Qual o limite de INP considerado bom?',
        answer: 'Até 200 milissegundos.',
      },
      {
        question: 'O Lighthouse produz dados de laboratório ou de campo?',
        answer: 'De laboratório.',
      },
      {
        question:
          'Qual métrica de laboratório é usada como indício de problemas de responsividade?',
        answer: 'O Total Blocking Time (TBT).',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Introduction to Lighthouse',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/lighthouse/overview',
      },
      {
        title: 'Lighthouse performance scoring',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/lighthouse/performance/performance-scoring',
      },
      {
        title: 'Web Vitals',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/vitals',
      },
      {
        title: 'Interaction to Next Paint (INP)',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/inp',
      },
      {
        title: 'Chrome UX Report (CrUX)',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/crux',
      },
    ],
  },
};
