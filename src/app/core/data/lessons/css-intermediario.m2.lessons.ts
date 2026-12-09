import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Intermediário — Módulo 2: CSS Grid

export const MODULE_2: CourseLessonContent = {
  'colunas-linhas-e-a-unidade-fr': {
    introduction: [
      'No CSS Básico (aula 5.2) você definiu grades com `grid-template-columns`, a unidade `fr` e `gap`. Isso resolve muitos layouts, mas deixa perguntas em aberto: o que acontece com os itens que não cabem nas linhas definidas? Por que uma coluna `1fr` às vezes fica maior que as outras? Como dar altura mínima às linhas sem cortar o conteúdo?',
      'Nesta aula você vai entender a diferença entre a grade explícita (a que você define) e a implícita (a que o navegador cria), e dimensionar trilhas com `fr`, `auto` e `minmax()`.',
    ],
    objectives: [
      'Diferenciar a grade explícita da grade implícita e controlar a implícita com `grid-auto-rows`',
      'Definir o tamanho das trilhas combinando valores fixos, `auto`, `fr` e `minmax()`',
      'Explicar por que `1fr` pode crescer além da fração esperada e corrigir com `minmax(0, 1fr)`',
      'Inspecionar a grade com a sobreposição de grade do DevTools',
    ],
    priorKnowledge: [
      '`display: grid`, `grid-template-columns`, `fr`, `repeat()` e `gap` (CSS Básico, aula 5.2).',
      'Box model e unidades (CSS Básico, módulos 3 e 4).',
    ],
    body: [
      { type: 'heading', text: 'Grade explícita e grade implícita' },
      {
        type: 'code',
        sample: css(`
          .galeria {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: 200px;  /* só a primeira linha é explícita */
            gap: 1rem;
          }
        `),
        explanation: [
          'A grade explícita tem 3 colunas e 1 linha de 200px. Se houver 7 itens, os 4 restantes vão para linhas **criadas automaticamente**, a grade implícita.',
          'As linhas implícitas têm altura `auto` por padrão: ficam do tamanho do conteúdo, e a galeria fica com linhas de alturas diferentes.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          .galeria {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            grid-auto-rows: minmax(180px, auto);
            gap: 1rem;
          }
        `),
        explanation: [
          '`grid-auto-rows` define o tamanho de **todas** as linhas implícitas. Com ele, não é preciso saber quantos itens a galeria terá.',
          '`minmax(180px, auto)`: no mínimo 180px, e cresce se o conteúdo precisar. Uma altura fixa (`180px`) cortaria ou faria transbordar textos maiores.',
          '`grid-auto-flow: column` faria o navegador criar colunas em vez de linhas; é raro, mas útil em listas horizontais.',
        ],
      },
      { type: 'heading', text: 'Tipos de tamanho de trilha' },
      {
        type: 'list',
        items: [
          'Fixo (`240px`, `15rem`): não muda com o espaço disponível.',
          '`auto`: do tamanho do conteúdo, e ocupa o espaço que sobrar se não houver `fr` na mesma direção.',
          '`fr`: uma fração do espaço **livre**, isto é, depois de descontar trilhas fixas, `auto` e `gap`.',
          '`minmax(mínimo, máximo)`: a trilha varia entre os dois limites.',
          '`min-content` e `max-content`: a menor e a maior largura que o conteúdo admite sem transbordar.',
        ],
      },
      { type: 'heading', text: 'Quando `1fr` não é uma fração igual' },
      {
        type: 'code',
        sample: css(`
          .colunas {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
          }
          /* uma das colunas contém https://um-endereco-muito-longo-sem-espacos.exemplo.com.br */

          .colunas-corrigidas {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        `),
        explanation: [
          '`1fr` equivale a `minmax(auto, 1fr)`: a coluna nunca fica menor que o seu conteúdo mínimo. Uma palavra longa ou uma imagem larga faz essa coluna crescer e espremer as outras.',
          '`minmax(0, 1fr)` permite que a coluna encolha abaixo do conteúdo, mantendo as frações iguais. O conteúdo longo precisa então de `overflow-wrap: anywhere` ou de `overflow` para não vazar.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Veja a grade',
        text: 'No painel Elementos do Chrome ou do Firefox, clique no selo `grid` ao lado do elemento. O navegador desenha as linhas, numera-as e mostra os tamanhos das trilhas. Linhas implícitas aparecem tracejadas.',
      },
      {
        type: 'comparison',
        title: 'Lista de cartões com quantidade variável',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .cartoes {
                display: grid;
                grid-template-columns: 33% 33% 33%;
                grid-template-rows: 220px 220px;
                gap: 1rem;
              }
            `),
            comment:
              'Porcentagens somadas ao `gap` passam de 100% e causam rolagem horizontal. Só duas linhas têm altura definida: a partir do sétimo cartão, as linhas ficam com alturas diferentes.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .cartoes {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                grid-auto-rows: 220px;
                gap: 1rem;
              }
            `),
            comment:
              '`fr` desconta o `gap`, e `grid-auto-rows` vale para qualquer quantidade. A altura fixa ainda corta cartões com textos longos, e uma URL comprida pode desigualar as colunas.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .cartoes {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                grid-auto-rows: minmax(220px, auto);
                gap: 1rem;
              }
              .cartoes > * {
                overflow-wrap: anywhere;
              }
            `),
            comment:
              'Colunas sempre iguais, linhas com altura mínima que crescem com o conteúdo, e textos longos quebram dentro do cartão.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma galeria que aceita qualquer quantidade',
        steps: [
          'Execute o exemplo e observe as linhas de alturas diferentes a partir da segunda.',
          'Acrescente `grid-auto-rows: minmax(120px, auto)` e observe a mudança.',
          'Acrescente um item com uma palavra muito longa e veja a coluna dele crescer.',
          'Corrija com `minmax(0, 1fr)` e `overflow-wrap: anywhere`.',
          'Abra o DevTools e ative a sobreposição da grade para identificar linhas explícitas e implícitas.',
        ],
        sample: html(`
          <ul class="galeria">
            <li>Praia</li><li>Serra</li><li>Cidade histórica com muitas igrejas e museus</li>
            <li>Cachoeira</li><li>Lago</li><li>Deserto</li><li>Floresta</li>
          </ul>
          <style>
            .galeria {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              grid-template-rows: 120px;
              gap: 0.75rem;
              list-style: none;
              padding: 0;
            }
            .galeria li { background: #e0e7ff; padding: 0.75rem; border-radius: 0.5rem; }
          </style>
        `),
        expected:
          'Todas as linhas passam a ter pelo menos 120px e crescem quando o texto precisa; a palavra longa quebra dentro do item e as três colunas continuam iguais.',
        hint: 'Para criar a palavra longa, use algo como `Pneumoultramicroscopicossilicovulcanoconiótico`.',
      },
    ],
    mistakes: [
      {
        title: 'Porcentagens com `gap`',
        description:
          '`33% 33% 33%` mais o espaçamento ultrapassa a largura do contêiner. Use `fr`, que é calculado depois do `gap`.',
      },
      {
        title: 'Definir só `grid-template-rows`',
        description:
          'As linhas além das definidas ficam com altura `auto`. Para quantidades variáveis, use `grid-auto-rows`.',
      },
      {
        title: 'Altura fixa em linhas com texto',
        description:
          'Textos maiores (ou a fonte ampliada pelo usuário) transbordam. Prefira `minmax(valor, auto)`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o navegador cria uma grade implícita em vez de simplesmente esconder os itens que sobram?',
        answer:
          'Porque o conteúdo não deve desaparecer por causa do layout. A grade implícita garante que todos os itens tenham lugar, e `grid-auto-rows` e `grid-auto-columns` permitem controlar como esse espaço extra é criado.',
      },
      {
        question: 'Em que situação `minmax(0, 1fr)` é preferível a `1fr`?',
        answer:
          'Quando as colunas precisam ser iguais mesmo que algum conteúdo tenha largura mínima grande, como URLs, tabelas ou trechos de código. Nesse caso, o conteúdo precisa de uma estratégia própria (quebra ou rolagem).',
      },
    ],
    summary: [
      'A grade explícita é a definida com `grid-template-*`; itens extras criam a grade implícita.',
      '`grid-auto-rows` controla o tamanho das linhas implícitas.',
      '`fr` divide o espaço livre, depois de trilhas fixas, `auto` e `gap`.',
      '`1fr` não encolhe abaixo do conteúdo mínimo; `minmax(0, 1fr)` encolhe.',
    ],
    glossary: [
      {
        term: 'Trilha (track)',
        definition: 'Uma coluna ou linha da grade.',
      },
      {
        term: 'Grade implícita',
        definition:
          'Linhas ou colunas criadas automaticamente para itens que não cabem na grade definida.',
      },
      {
        term: '`minmax()`',
        definition: 'Função que define o tamanho mínimo e o máximo de uma trilha.',
      },
    ],
    nextStep:
      'Até aqui os itens se distribuíram sozinhos, célula por célula. A próxima aula mostra como posicionar cada item em linhas específicas da grade.',
    selfCheck: [
      {
        question:
          'Uma grade tem `grid-template-rows: 100px` e 9 itens em 3 colunas. Qual a altura da segunda linha?',
        answer: '`auto`, do tamanho do conteúdo, porque ela pertence à grade implícita.',
      },
      {
        question: 'O que `fr` divide?',
        answer:
          'O espaço livre do contêiner, depois de descontar trilhas de tamanho fixo ou `auto` e os espaçamentos.',
      },
      {
        question: 'Por que uma coluna `1fr` pode ficar mais larga que as outras?',
        answer: 'Porque `1fr` não encolhe abaixo da largura mínima do conteúdo dela.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Basic concepts of grid layout',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Basic_concepts`,
      },
      {
        title: 'grid-auto-rows',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/grid-auto-rows`,
      },
      {
        title: 'minmax()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/minmax`,
      },
    ],
  },

  'posicionando-itens-nas-linhas-da-grade': {
    introduction: [
      'Uma grade de 3 colunas tem 4 linhas verticais: antes da primeira coluna, entre as colunas e depois da última. Essas linhas são numeradas, e é por elas que você posiciona um item: "comece na linha 1 e termine na linha 3" faz o item ocupar duas colunas. Com isso, um destaque ocupa a largura toda, uma foto ocupa duas linhas e um selo se sobrepõe a uma imagem, sem `position` nem margens negativas.',
    ],
    objectives: [
      'Posicionar itens com `grid-column` e `grid-row` usando números de linha e `span`',
      'Usar linhas negativas para alcançar o fim da grade sem saber quantas colunas ela tem',
      'Posicionar itens sobrepostos na mesma célula e controlar o empilhamento com `z-index`',
      'Prever onde o posicionamento automático coloca os itens restantes',
    ],
    priorKnowledge: [
      'Grade explícita e implícita (aula 2.1).',
      '`grid-column: span 2` (CSS Básico, aula 5.2).',
    ],
    body: [
      { type: 'heading', text: 'Números de linha' },
      {
        type: 'code',
        sample: css(`
          .grade {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            grid-auto-rows: minmax(120px, auto);
            gap: 1rem;
          }
          .destaque {
            grid-column: 1 / 3;  /* da linha 1 até a linha 3: duas colunas */
            grid-row: 1 / 3;     /* duas linhas */
          }
          .faixa {
            grid-column: 1 / -1; /* da primeira à última linha */
          }
        `),
        explanation: [
          '`grid-column: início / fim` é um atalho para `grid-column-start` e `grid-column-end`.',
          'As linhas também têm números negativos, contados a partir do fim: `-1` é a última linha da grade **explícita**. `1 / -1` ocupa toda a largura, qualquer que seja o número de colunas.',
          '`span 2` significa "ocupe duas trilhas a partir de onde o item cair". É útil quando a posição inicial não importa.',
        ],
      },
      { type: 'heading', text: 'O posicionamento automático' },
      {
        type: 'paragraph',
        text: 'Itens sem posição definida são colocados automaticamente na próxima célula livre, da esquerda para a direita e de cima para baixo. Um item grande pode deixar buracos: se não cabe no fim de uma linha, vai para a próxima, e o espaço fica vazio. `grid-auto-flow: dense` faz o navegador preencher esses buracos com itens que venham depois, mas isso muda a ordem visual em relação ao HTML; use só quando a ordem não importa, como em uma galeria de fotos.',
      },
      { type: 'heading', text: 'Sobreposição' },
      {
        type: 'code',
        sample: css(`
          .capa {
            display: grid;
          }
          .capa > * {
            grid-area: 1 / 1;  /* todos os filhos na mesma célula */
          }
          .capa__texto {
            align-self: end;
            z-index: 1;
            padding: 1rem;
            background: rgb(0 0 0 / 0.6);
            color: white;
          }
        `),
        explanation: [
          'Itens posicionados na mesma célula se sobrepõem. É uma alternativa a `position: absolute` que mantém os itens no fluxo: a altura da capa se ajusta ao maior deles.',
          'A ordem de pintura segue o HTML; `z-index` funciona em itens de grade sem precisar de `position`.',
          '`grid-area: 1 / 1` é o atalho para linha inicial e coluna inicial.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Posição visual não muda a ordem de leitura',
        text: 'Leitores de tela e a navegação por Tab seguem a ordem do HTML, não a da grade. Se o item que aparece primeiro na tela for o último no código, quem usa teclado vai pular pela página de forma confusa. Posicione para criar o layout, não para reordenar o conteúdo.',
      },
      {
        type: 'comparison',
        title: 'Selo "Novo" sobre a foto de um produto',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .produto img { display: block; }
              .selo {
                margin-top: -180px;
                margin-left: 10px;
              }
            `),
            comment:
              'A margem negativa depende da altura da foto. Com outra imagem ou outra largura, o selo fica fora do lugar.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .produto { position: relative; }
              .selo {
                position: absolute;
                top: 0.5rem;
                left: 0.5rem;
              }
            `),
            comment:
              'Funciona em qualquer tamanho de imagem. O selo sai do fluxo: se o texto dele crescer, ninguém reserva espaço para ele.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .produto__midia {
                display: grid;
              }
              .produto__midia > * {
                grid-area: 1 / 1;
              }
              .selo {
                align-self: start;
                justify-self: start;
                margin: 0.5rem;
              }
            `),
            comment:
              'Foto e selo ocupam a mesma célula, sem números mágicos; o alinhamento usa as propriedades da própria grade, e a área cresce se o selo crescer.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma página de revista',
        steps: [
          'Execute o exemplo: os itens caem um em cada célula.',
          'Faça a matéria principal ocupar 2 colunas e 2 linhas no canto superior esquerdo.',
          'Faça o rodapé ocupar a largura toda com linhas negativas.',
          'Mude a grade para 5 colunas e confirme que o rodapé continua ocupando a largura toda.',
          'Ative a sobreposição de grade no DevTools e confira os números das linhas.',
        ],
        sample: html(`
          <div class="revista">
            <article class="principal">Matéria principal</article>
            <article>Nota 1</article><article>Nota 2</article>
            <article>Nota 3</article><article>Nota 4</article>
            <footer class="rodape">Expediente</footer>
          </div>
          <style>
            .revista {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              grid-auto-rows: minmax(90px, auto);
              gap: 0.75rem;
            }
            .revista > * { background: #fef3c7; padding: 0.75rem; }
          </style>
        `),
        expected:
          'A matéria principal ocupa um bloco de 2 × 2, as notas preenchem o espaço restante e o rodapé ocupa a última linha inteira, com 4 ou 5 colunas.',
        hint: '`grid-column: 1 / 3; grid-row: 1 / 3;` para a principal e `grid-column: 1 / -1` para o rodapé.',
      },
    ],
    mistakes: [
      {
        title: 'Confundir linhas com trilhas',
        description:
          '`grid-column: 1 / 3` ocupa duas colunas, não três: os números são das linhas entre as colunas.',
      },
      {
        title: 'Esperar que `-1` alcance a grade implícita',
        description:
          'Linhas negativas contam a partir do fim da grade explícita. Em grades só com linhas implícitas, `grid-row: 1 / -1` não ocupa todas as linhas.',
      },
      {
        title: 'Reordenar o conteúdo pela grade',
        description:
          'A ordem visual diferente do HTML confunde a navegação por teclado e leitores de tela.',
      },
    ],
    reflection: [
      {
        question:
          'Por que sobrepor itens com Grid pode ser melhor do que com `position: absolute`?',
        answer:
          'Porque os itens continuam no fluxo: o contêiner reserva espaço para o maior deles, e o alinhamento usa propriedades da grade. Com `position: absolute`, o item sai do fluxo e pode ficar cortado ou sobrepor outros elementos quando o conteúdo cresce.',
      },
      {
        question: 'Quando `grid-auto-flow: dense` é aceitável?',
        answer:
          'Quando a ordem dos itens não tem significado, como em uma galeria de fotos, e todos são igualmente importantes. Em listas ordenadas, notícias por data ou formulários, ele confunde a leitura.',
      },
    ],
    summary: [
      'Itens são posicionados pelos números das linhas: `grid-column: 1 / 3` ocupa duas colunas.',
      'Linhas negativas contam do fim da grade explícita; `1 / -1` ocupa toda a largura.',
      'Itens na mesma célula se sobrepõem; `z-index` controla o empilhamento.',
      'A posição visual não altera a ordem de leitura e de foco.',
    ],
    glossary: [
      {
        term: 'Linha da grade',
        definition: 'Divisória numerada entre trilhas, usada para posicionar itens.',
      },
      {
        term: 'Célula',
        definition: 'Interseção de uma linha com uma coluna da grade.',
      },
      {
        term: 'Posicionamento automático',
        definition: 'Algoritmo que coloca os itens sem posição definida nas células livres.',
      },
    ],
    nextStep:
      'Números de linha são precisos, mas difíceis de ler em layouts de página inteira. A próxima aula mostra como nomear áreas e desenhar o layout com texto.',
    selfCheck: [
      {
        question: 'Quantas colunas ocupa `grid-column: 2 / 5`?',
        answer: 'Três (da linha 2 à linha 5).',
      },
      {
        question: 'Como fazer um item ocupar toda a largura de uma grade de colunas desconhecidas?',
        answer: 'Com `grid-column: 1 / -1`.',
      },
      {
        question: 'Que propriedade coloca dois itens na mesma célula de forma concisa?',
        answer: '`grid-area: 1 / 1` em ambos.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Grid layout using line-based placement',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Line-based_placement`,
      },
      {
        title: 'Auto-placement in grid layout',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Auto-placement`,
      },
      {
        title: 'Grid layout and accessibility',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Accessibility`,
      },
    ],
  },

  'areas-nomeadas-com-grid-template-areas': {
    introduction: [
      'Imagine descrever o layout de uma página para alguém pelo telefone: "o cabeçalho em cima, ocupando tudo; embaixo, o menu à esquerda e o conteúdo à direita; o rodapé no fim". `grid-template-areas` permite escrever exatamente isso no CSS, como um pequeno desenho de texto. E, para mudar o layout no celular, basta redesenhar.',
    ],
    objectives: [
      'Construir layouts de página com `grid-template-areas` e `grid-area`',
      'Adaptar o layout a diferentes larguras redefinindo apenas as áreas',
      'Identificar os erros que invalidam um desenho de áreas',
      'Combinar áreas nomeadas com tamanhos de trilha em `grid-template`',
    ],
    priorKnowledge: [
      'Posicionamento por linhas (aula 2.2).',
      'Media queries e mobile-first (CSS Básico, aula 5.4).',
    ],
    body: [
      { type: 'heading', text: 'Desenhando com texto' },
      {
        type: 'code',
        sample: css(`
          .pagina {
            display: grid;
            grid-template-columns: 220px 1fr;
            grid-template-rows: auto 1fr auto;
            grid-template-areas:
              "topo    topo"
              "menu    conteudo"
              "rodape  rodape";
            min-height: 100vh;
            gap: 1rem;
          }
          .pagina > header { grid-area: topo; }
          .pagina > nav    { grid-area: menu; }
          .pagina > main   { grid-area: conteudo; }
          .pagina > footer { grid-area: rodape; }
        `),
        explanation: [
          'Cada texto entre aspas é uma linha da grade; cada palavra, uma coluna. Repetir o nome faz a área ocupar várias células.',
          'Os nomes são livres (não precisam ser iguais aos elementos) e são atribuídos com `grid-area`.',
          'Um ponto (`.`) representa uma célula vazia.',
          'Alinhar as palavras com espaços não é obrigatório, mas deixa o desenho legível.',
        ],
      },
      { type: 'heading', text: 'Regras do desenho' },
      {
        type: 'list',
        items: [
          'Todas as linhas precisam ter o mesmo número de colunas.',
          'Cada área precisa formar um **retângulo**: formatos em L ou em T invalidam toda a declaração.',
          'Se a declaração for inválida, o navegador a ignora inteira, e os itens voltam ao posicionamento automático. O DevTools mostra a propriedade riscada.',
        ],
      },
      { type: 'heading', text: 'Redesenhando em outras larguras' },
      {
        type: 'code',
        sample: css(`
          /* celular: uma coluna */
          .pagina {
            display: grid;
            grid-template-areas:
              "topo"
              "conteudo"
              "menu"
              "rodape";
          }

          @media (min-width: 48em) {
            .pagina {
              grid-template-columns: 220px 1fr;
              grid-template-areas:
                "topo  topo"
                "menu  conteudo"
                "rodape rodape";
            }
          }
        `),
        explanation: [
          'A media query só muda o desenho; as regras `grid-area` dos itens continuam as mesmas.',
          'No celular, o menu foi para depois do conteúdo **visualmente**. Lembre-se: a ordem de foco continua a do HTML. Se o `nav` vem antes do `main` no código, quem usa teclado passa por ele primeiro, o que é coerente com a maioria dos sites.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Linhas nomeadas de graça',
        text: 'Cada área cria linhas com nomes: `conteudo-start` e `conteudo-end`. Um item pode usar `grid-column: conteudo-start / rodape-end` sem contar números.',
      },
      {
        type: 'comparison',
        title: 'Layout de um painel administrativo',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .painel {
                display: grid;
                grid-template-areas:
                  "lateral topo topo"
                  "lateral conteudo"
                  "rodape rodape rodape";
              }
            `),
            comment:
              'A segunda linha tem duas colunas e as outras, três: a declaração é inválida e o navegador a ignora por completo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .painel {
                display: grid;
                grid-template-columns: 240px 1fr;
                grid-template-rows: auto 1fr auto;
                grid-template-areas:
                  "lateral topo"
                  "lateral conteudo"
                  "lateral rodape";
              }
            `),
            comment:
              'Desenho válido e legível. No celular, uma barra lateral de 240px ainda ocupa boa parte da tela.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .painel {
                display: grid;
                grid-template:
                  "topo"     auto
                  "conteudo" 1fr
                  "lateral"  auto
                  "rodape"   auto / 1fr;
              }
              @media (min-width: 60em) {
                .painel {
                  grid-template:
                    "lateral topo"     auto
                    "lateral conteudo" 1fr
                    "lateral rodape"   auto / 240px 1fr;
                }
              }
            `),
            comment:
              'O atalho `grid-template` reúne áreas, alturas das linhas (à direita de cada linha) e larguras das colunas (depois da barra). Mobile-first: a lateral só vira coluna quando há espaço.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'O layout de um blog',
        steps: [
          'Atribua `grid-area` ao cabeçalho, ao artigo, à lateral e ao rodapé do exemplo.',
          'Escreva o desenho de uma coluna para telas estreitas.',
          'Com uma media query de `48em`, redesenhe com o artigo à esquerda (2/3) e a lateral à direita (1/3).',
          'Quebre o desenho de propósito (uma área em L) e veja no DevTools a propriedade riscada; depois, corrija.',
        ],
        sample: html(`
          <div class="blog">
            <header>Blog da Turma</header>
            <article>Artigo: como organizamos a feira de ciências</article>
            <aside>Posts populares</aside>
            <footer>Contato</footer>
          </div>
          <style>
            .blog { display: grid; gap: 0.75rem; }
            .blog > * { background: #dbeafe; padding: 1rem; }
          </style>
        `),
        expected:
          'Em telas estreitas, as quatro áreas ficam empilhadas; a partir de 48em, cabeçalho e rodapé ocupam a largura toda e artigo e lateral ficam lado a lado na proporção 2 para 1.',
        hint: 'Para a proporção 2 para 1: `grid-template-columns: 2fr 1fr` e o cabeçalho escrito duas vezes na primeira linha do desenho.',
      },
    ],
    mistakes: [
      {
        title: 'Linhas com quantidades diferentes de colunas',
        description: 'A declaração inteira é ignorada. Conte as palavras de cada linha.',
      },
      {
        title: 'Áreas que não são retangulares',
        description: 'Um formato em L invalida o desenho. Divida em duas áreas ou mude o layout.',
      },
      {
        title: 'Aspas faltando',
        description:
          'Cada linha precisa estar entre aspas próprias; uma única string vira uma única linha.',
      },
    ],
    reflection: [
      {
        question: 'Que vantagem as áreas nomeadas trazem para a manutenção do layout?',
        answer:
          'O desenho mostra o layout de relance, e mudar a disposição em outra largura é só redesenhar, sem alterar as regras de cada item. Quem lê o código entende a página sem fazer contas com números de linha.',
      },
      {
        question: 'Mudar a posição visual do menu no celular é sempre seguro?',
        answer:
          'Não. A ordem de foco e de leitura segue o HTML. A mudança é segura quando a ordem do código continua fazendo sentido para quem navega por teclado ou ouve a página.',
      },
    ],
    summary: [
      '`grid-template-areas` desenha o layout com texto; `grid-area` atribui cada item a uma área.',
      'As linhas precisam ter o mesmo número de colunas e as áreas precisam ser retangulares.',
      'Desenhos inválidos são ignorados por inteiro.',
      'Media queries redesenham o layout sem mudar as regras dos itens.',
    ],
    glossary: [
      {
        term: 'Área nomeada',
        definition:
          'Conjunto retangular de células com um nome, definido em `grid-template-areas`.',
      },
      {
        term: '`grid-template`',
        definition: 'Atalho que define áreas, linhas e colunas em uma declaração.',
      },
      {
        term: 'Linha nomeada',
        definition:
          'Linha da grade identificada por nome, criada automaticamente nas bordas das áreas.',
      },
    ],
    nextStep:
      'Áreas nomeadas resolvem layouts de página. Para listas de cartões em que a quantidade de colunas deve se ajustar sozinha à largura, a próxima aula apresenta `auto-fit`, `auto-fill` e `minmax()`.',
    selfCheck: [
      {
        question: 'O que representa um `.` em `grid-template-areas`?',
        answer: 'Uma célula vazia.',
      },
      {
        question: 'O que acontece se uma área tiver formato de L?',
        answer: 'A declaração é inválida e o navegador a ignora inteira.',
      },
      {
        question: 'Para mudar o layout no celular, o que precisa ser alterado?',
        answer:
          'Apenas o desenho de `grid-template-areas` (e as trilhas, se necessário) dentro da media query.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Grid template areas',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Grid_template_areas`,
      },
      {
        title: 'grid-template-areas',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/grid-template-areas`,
      },
    ],
  },

  'grades-automaticas-com-repeat-auto-fit-e-minmax': {
    introduction: [
      'No CSS Básico (aula 5.2) você viu que `repeat(auto-fit, minmax(200px, 1fr))` cria uma grade que muda o número de colunas sozinha. Essa linha é uma das mais copiadas da web, e também uma das que mais causam rolagem horizontal no celular. Nesta aula você vai entender cada parte dela, a diferença entre `auto-fit` e `auto-fill` e como torná-la segura em telas estreitas.',
    ],
    objectives: [
      'Explicar como `repeat()` com `auto-fit` ou `auto-fill` calcula o número de colunas',
      'Diferenciar `auto-fit` de `auto-fill` quando há poucos itens',
      'Corrigir o transbordamento em telas estreitas com `min()` dentro de `minmax()`',
      'Escolher o valor mínimo de coluna a partir do conteúdo dos cartões',
    ],
    priorKnowledge: [
      '`repeat()` e grades adaptáveis (CSS Básico, aula 5.2).',
      '`minmax()` e `fr` (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'Como o navegador conta as colunas' },
      {
        type: 'code',
        sample: css(`
          .cartoes {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1rem;
          }
        `),
        explanation: [
          'O navegador pergunta: "quantas colunas de **no mínimo** 200px cabem na largura, contando o `gap`?". Em 700px, cabem 3 (3 × 200 + 2 × 16 = 632).',
          'Depois, o `1fr` divide a sobra entre as colunas: cada uma fica com cerca de 222px.',
          'Ao estreitar a janela, quando 3 colunas deixam de caber, o número cai para 2. Nenhuma media query é necessária.',
        ],
      },
      {
        type: 'heading',
        text: '`auto-fill` e `auto-fit`: a diferença só aparece com poucos itens',
      },
      {
        type: 'paragraph',
        text: 'Com muitos itens, as duas palavras produzem o mesmo resultado. A diferença aparece quando há menos itens do que colunas cabem. `auto-fill` mantém as colunas vazias: dois cartões em uma tela que comporta cinco ficam com a largura de 1/5 cada, à esquerda. `auto-fit` recolhe as colunas vazias, e o `1fr` distribui o espaço entre os itens existentes: os dois cartões esticam até ocupar a largura toda.',
      },
      {
        type: 'list',
        items: [
          '`auto-fill`: os cartões mantêm um tamanho consistente, mesmo que sobre espaço. Bom para catálogos e galerias.',
          '`auto-fit`: os itens preenchem a linha. Bom quando poucos itens devem ocupar o espaço, como três destaques.',
        ],
      },
      { type: 'heading', text: 'O problema das telas estreitas' },
      {
        type: 'code',
        sample: css(`
          /* em uma tela de 280px com padding de 16px de cada lado, sobra 248px */
          .cartoes {
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          }

          /* solução: o mínimo nunca passa da largura disponível */
          .cartoes {
            grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
          }
        `),
        explanation: [
          'Se o mínimo (300px) é maior que o espaço disponível, a coluna transborda e a página ganha rolagem horizontal.',
          '`min(300px, 100%)` escolhe o menor dos dois: em telas largas, 300px; em telas estreitas, a largura inteira do contêiner.',
          'Celulares pequenos e telas ampliadas pelo usuário chegam facilmente a 320px ou menos de largura útil.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Escolha o mínimo pelo conteúdo',
        text: 'O valor mínimo é a menor largura em que o cartão ainda funciona: o título cabe sem quebrar palavra a palavra, o botão não se espreme. Teste o cartão sozinho, estreitando-o no DevTools, e use essa medida, de preferência em `rem`, para acompanhar o tamanho da fonte.',
      },
      {
        type: 'comparison',
        title: 'Catálogo de cursos',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .catalogo { display: grid; grid-template-columns: repeat(4, 1fr); }
              @media (max-width: 900px) { .catalogo { grid-template-columns: repeat(3, 1fr); } }
              @media (max-width: 700px) { .catalogo { grid-template-columns: repeat(2, 1fr); } }
              @media (max-width: 500px) { .catalogo { grid-template-columns: 1fr; } }
            `),
            comment:
              'Quatro regras para o que uma resolve, e os pontos de quebra dependem da largura da tela, não do espaço real do catálogo, que pode estar ao lado de uma barra lateral.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .catalogo {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
                gap: 1rem;
              }
            `),
            comment:
              'Uma regra, adaptada ao espaço do próprio catálogo. Em telas com menos de 18rem úteis, causa rolagem horizontal.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .catalogo {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(min(18rem, 100%), 1fr));
                gap: 1rem;
              }
            `),
            comment:
              'A mesma regra, segura em qualquer largura: o mínimo nunca ultrapassa o espaço disponível.',
          },
        ],
      },
      {
        type: 'practice',
        title: '`auto-fit`, `auto-fill` e telas estreitas',
        steps: [
          'Execute o exemplo com dois cartões e compare `auto-fill` e `auto-fit` em uma janela larga.',
          'Acrescente mais seis cartões e observe que a diferença desaparece.',
          'No modo de dispositivo do DevTools, escolha uma largura de 280px e veja a rolagem horizontal.',
          'Corrija com `min()` e confirme que a rolagem desaparece.',
        ],
        sample: html(`
          <div class="cartoes">
            <article>Curso de HTML</article>
            <article>Curso de CSS</article>
          </div>
          <style>
            body { padding: 1rem; }
            .cartoes {
              display: grid;
              grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
              gap: 1rem;
            }
            .cartoes > * { background: #ede9fe; padding: 1rem; border-radius: 0.5rem; }
          </style>
        `),
        expected:
          'Com dois cartões, `auto-fill` deixa espaço vazio à direita e `auto-fit` estica os dois. Com oito, o resultado é igual. Em 280px, o valor sem `min()` causa rolagem horizontal e o valor com `min()` não.',
        hint: 'O laboratório também mostra a rolagem: estreite o painel de visualização arrastando a divisória.',
      },
    ],
    mistakes: [
      {
        title: '`minmax(300px, 1fr)` sem `min()`',
        description:
          'Em telas estreitas, a coluna transborda. Use `minmax(min(300px, 100%), 1fr)`.',
      },
      {
        title: 'Esperar diferença entre `auto-fit` e `auto-fill` com muitos itens',
        description: 'Elas só se comportam de forma diferente quando sobram colunas vazias.',
      },
      {
        title: '`repeat(auto-fill, 1fr)`',
        description:
          'É inválido: com repetição automática, o tamanho precisa ter um limite definido. Use `minmax()` com um mínimo fixo.',
      },
    ],
    reflection: [
      {
        question: 'Por que uma grade automática pode ser melhor que várias media queries?',
        answer:
          'Porque ela reage ao espaço do próprio contêiner, não à largura da tela. O mesmo componente funciona no conteúdo principal e em uma barra lateral estreita, sem regras específicas para cada lugar.',
      },
      {
        question:
          'Como você decidiria entre `auto-fit` e `auto-fill` para uma lista de produtos que às vezes tem só um item?',
        answer:
          'Com `auto-fill`, o produto único mantém o tamanho de cartão, coerente com as outras páginas; com `auto-fit`, ele ocuparia a largura toda e pareceria um banner. Para catálogos, `auto-fill` costuma ser a escolha.',
      },
    ],
    summary: [
      '`repeat(auto-fill | auto-fit, minmax(mín, 1fr))` cria tantas colunas quantas couberem.',
      '`auto-fill` mantém colunas vazias; `auto-fit` as recolhe e estica os itens.',
      '`min(valor, 100%)` no mínimo evita rolagem horizontal em telas estreitas.',
      'Escolha o mínimo pela menor largura em que o conteúdo funciona.',
    ],
    glossary: [
      {
        term: 'Repetição automática',
        definition:
          'Uso de `auto-fill` ou `auto-fit` em `repeat()` para calcular o número de trilhas.',
      },
      {
        term: '`min()`',
        definition: 'Função que devolve o menor entre os valores informados.',
      },
      {
        term: 'Transbordamento (overflow)',
        definition: 'Conteúdo que ultrapassa os limites do seu contêiner.',
      },
    ],
    nextStep:
      'Você já conhece bem Flexbox e Grid. A última aula do módulo ajuda a decidir qual usar em cada parte de uma interface.',
    selfCheck: [
      {
        question:
          'Em uma tela larga com dois itens, qual das duas estica os itens: `auto-fill` ou `auto-fit`?',
        answer: '`auto-fit`.',
      },
      {
        question: 'Como evitar que `minmax(320px, 1fr)` cause rolagem em uma tela de 300px?',
        answer: 'Trocando o mínimo por `min(320px, 100%)`.',
      },
      {
        question: 'Por que `repeat(auto-fit, 1fr)` não funciona?',
        answer:
          'Porque a repetição automática exige um tamanho com limite definido para calcular quantas trilhas cabem.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'repeat()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/repeat`,
      },
      {
        title: 'min()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/min`,
      },
      {
        title: 'Common grid layouts',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Common_grid_layouts`,
      },
    ],
  },

  'flexbox-ou-grid-como-escolher': {
    introduction: [
      'Quase todo layout pode ser feito com Flexbox ou com Grid, e as discussões sobre "qual é melhor" costumam esquecer que eles foram feitos para problemas diferentes. A pergunta útil não é qual dos dois usar no projeto, mas qual usar **em cada parte** da interface. Uma página real usa os dois, um dentro do outro.',
      'Nesta aula você vai aplicar critérios objetivos para escolher, e analisar uma interface inteira decidindo o método de cada região.',
    ],
    objectives: [
      'Diferenciar layouts guiados pelo conteúdo (Flexbox) de layouts guiados pela estrutura (Grid)',
      'Justificar a escolha entre Flexbox e Grid para cada região de uma interface',
      'Combinar Grid e Flexbox aninhados no mesmo componente',
      'Alinhar conteúdos entre cartões vizinhos com `subgrid`',
    ],
    priorKnowledge: ['Módulo 1 (Flexbox) e aulas 2.1 a 2.4.'],
    body: [
      { type: 'heading', text: 'Uma dimensão ou duas?' },
      {
        type: 'list',
        items: [
          '**Flexbox** distribui itens em **uma direção** (linha ou coluna). O tamanho de cada item parte do conteúdo dele: o layout vai de dentro para fora. Quando quebra linha, cada linha é independente; os itens não se alinham em colunas.',
          '**Grid** define **linhas e colunas ao mesmo tempo**. O contêiner decide as trilhas e os itens se encaixam nelas: o layout vai de fora para dentro. Os itens ficam alinhados nas duas direções.',
        ],
      },
      { type: 'heading', text: 'Perguntas para decidir' },
      {
        type: 'list',
        items: [
          'Os itens precisam se alinhar em colunas **e** em linhas? → Grid.',
          'O tamanho de cada item deve vir do seu conteúdo (botões, etiquetas, links de menu)? → Flexbox.',
          'É uma fila de coisas, como uma barra de ferramentas ou um grupo de botões? → Flexbox.',
          'É uma estrutura definida, como o layout da página, um formulário com rótulos alinhados ou um painel? → Grid.',
          'Itens sobrepostos? → Grid (aula 2.2).',
        ],
      },
      { type: 'heading', text: 'Os dois no mesmo componente' },
      {
        type: 'code',
        sample: css(`
          /* estrutura da página: Grid */
          .pagina {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 18rem;
            gap: 2rem;
          }
          /* barra de etiquetas: Flexbox, cada etiqueta do tamanho do seu texto */
          .etiquetas {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
          }
          /* rodapé do cartão: Flexbox, preço à esquerda e botão à direita */
          .cartao__rodape {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
        `),
        explanation: [
          'O layout da página é estrutural: duas colunas com larguras decididas pelo contêiner.',
          'As etiquetas formam uma fila de itens de tamanhos diferentes que quebram linha; não precisam se alinhar em colunas.',
          'Um elemento pode ser item de grade e contêiner flexível ao mesmo tempo.',
        ],
      },
      { type: 'heading', text: 'Alinhando entre cartões com `subgrid`' },
      {
        type: 'code',
        sample: css(`
          .cartoes {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
            gap: 1rem;
          }
          .cartao {
            display: grid;
            grid-row: span 3;              /* imagem, texto e botão */
            grid-template-rows: subgrid;   /* usa as linhas da grade de fora */
          }
        `),
        explanation: [
          'Sem `subgrid`, cada cartão tem sua própria grade: se um título tem duas linhas, o botão desse cartão fica mais baixo que os dos vizinhos.',
          'Com `subgrid`, as linhas internas são as da grade externa: os títulos, os textos e os botões se alinham entre todos os cartões da mesma linha.',
          '`subgrid` é aceito por todos os navegadores atuais desde 2023.',
        ],
      },
      {
        type: 'comparison',
        title: 'Formulário com rótulos à esquerda',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .campo {
                display: flex;
                gap: 1rem;
              }
              /* cada rótulo tem a largura do seu texto */
            `),
            comment:
              'Cada linha é um contêiner flexível independente: rótulos de tamanhos diferentes deixam os campos desalinhados.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .campo { display: flex; gap: 1rem; }
              .campo label { flex: 0 0 10rem; }
            `),
            comment:
              'Uma largura fixa para os rótulos alinha os campos, mas um rótulo maior que 10rem quebra feio, e a largura não se ajusta ao maior rótulo.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .formulario {
                display: grid;
                grid-template-columns: max-content 1fr;
                gap: 0.75rem 1rem;
                align-items: center;
              }
            `),
            comment:
              'Um problema de duas dimensões resolvido com Grid: a coluna dos rótulos tem a largura do maior rótulo, e todos os campos começam na mesma posição.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Decidindo o método de cada região',
        steps: [
          'Abra a página de um site de notícias ou de uma loja e faça uma captura de tela.',
          'Marque na imagem cada região: layout geral, cabeçalho, menu, lista de cartões, cartão, rodapé do cartão, grupo de botões.',
          'Para cada região, escreva Grid ou Flexbox e a pergunta que levou à decisão.',
          'No DevTools, verifique nos selos `grid` e `flex` do painel Elementos o que o site realmente usa e compare.',
          'No laboratório, alinhe os botões dos cartões do exemplo com `subgrid`.',
        ],
        sample: html(`
          <div class="cartoes">
            <article class="cartao"><h3>HTML</h3><p>Estrutura de páginas.</p><a href="#">Ver curso</a></article>
            <article class="cartao"><h3>CSS Intermediário com Flexbox e Grid</h3><p>Layouts.</p><a href="#">Ver curso</a></article>
            <article class="cartao"><h3>JavaScript</h3><p>Interatividade em páginas com eventos e dados.</p><a href="#">Ver curso</a></article>
          </div>
          <style>
            .cartoes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
            .cartao { background: #f1f5f9; padding: 1rem; display: flex; flex-direction: column; }
            .cartao h3 { margin: 0; }
          </style>
        `),
        expected:
          'Uma lista de regiões com a decisão justificada e a comparação com o site real. No laboratório, títulos, textos e links ficam alinhados entre os três cartões.',
        hint: 'Troque o `display: flex` do cartão por `display: grid; grid-row: span 3; grid-template-rows: subgrid;` e remova o `gap` vertical que precisar.',
      },
    ],
    mistakes: [
      {
        title: 'Escolher um método para o projeto inteiro',
        description: 'Cada região tem um problema diferente. Use os dois, aninhados.',
      },
      {
        title: 'Simular colunas com Flexbox e larguras fixas',
        description: 'Se os itens precisam se alinhar nas duas direções, o problema é de Grid.',
      },
      {
        title: 'Usar Grid para filas de botões',
        description:
          'Botões e etiquetas com tamanho do próprio texto são o caso típico do Flexbox.',
      },
    ],
    reflection: [
      {
        question: 'O que significa dizer que o Flexbox trabalha "de dentro para fora"?',
        answer:
          'Que o tamanho dos itens parte do conteúdo de cada um, e o contêiner distribui o espaço que sobra. No Grid, o contêiner define as trilhas primeiro, e os itens se encaixam nelas.',
      },
      {
        question:
          'Em que situação `subgrid` resolve um problema que nem Flexbox nem Grid comum resolvem?',
        answer:
          'Quando partes internas de componentes vizinhos precisam se alinhar entre si, como títulos e botões de cartões em uma linha. Cada cartão sozinho não sabe a altura dos títulos dos outros; com `subgrid`, eles compartilham as mesmas linhas.',
      },
    ],
    summary: [
      'Flexbox: uma direção, tamanho a partir do conteúdo. Grid: duas direções, trilhas definidas pelo contêiner.',
      'Escolha por região: estrutura e alinhamento em duas direções pedem Grid; filas de itens pedem Flexbox.',
      'Os dois se combinam: um item de grade pode ser contêiner flexível.',
      '`subgrid` alinha partes internas de componentes vizinhos.',
    ],
    glossary: [
      {
        term: 'Layout unidimensional',
        definition: 'Disposição em uma só direção, linha ou coluna, como no Flexbox.',
      },
      {
        term: 'Layout bidimensional',
        definition: 'Disposição em linhas e colunas ao mesmo tempo, como no Grid.',
      },
      {
        term: '`subgrid`',
        definition: 'Valor que faz uma grade interna usar as trilhas da grade externa.',
      },
    ],
    nextStep:
      'Com o módulo concluído, construa o projeto guiado "Interface com Grid e Flexbox". Depois, o módulo 3 trata de design responsivo: viewport, media queries e medidas fluidas.',
    selfCheck: [
      {
        question: 'Uma barra de etiquetas de tamanhos variados que quebra linha: Flexbox ou Grid?',
        answer: 'Flexbox.',
      },
      {
        question: 'Um formulário com rótulos e campos alinhados em duas colunas: Flexbox ou Grid?',
        answer: 'Grid.',
      },
      {
        question: 'Como alinhar os botões de cartões com títulos de tamanhos diferentes?',
        answer:
          'Com `grid-template-rows: subgrid` nos cartões, que ocupam várias linhas da grade externa.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Relationship of grid layout to other layout methods',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Relationship_with_other_layout_methods`,
      },
      {
        title: 'Subgrid',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Grid_layout/Subgrid`,
      },
      {
        title: 'Learn CSS: Grid',
        source: 'web.dev',
        url: 'https://web.dev/learn/css/grid',
      },
    ],
  },
};
