import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Intermediário — Módulo 4: Transições e transformações

export const MODULE_4: CourseLessonContent = {
  'propriedades-de-transicao-e-funcoes-de-tempo': {
    introduction: [
      'Quando um botão muda de cor instantaneamente, a mudança pode passar despercebida; quando muda em 150 milissegundos, a pessoa percebe que algo respondeu ao gesto dela. Transições bem usadas orientam: mostram o que mudou, de onde algo veio, o que é clicável. Mal usadas, atrasam a interface e distraem.',
      'Nesta aula você vai configurar transições com a propriedade, a duração e a função de tempo adequadas, e entender quais propriedades podem ser animadas com fluidez.',
    ],
    objectives: [
      'Configurar transições com `transition-property`, `transition-duration`, `transition-timing-function` e `transition-delay`',
      'Escolher durações e funções de tempo conforme o tipo de mudança',
      'Diferenciar propriedades que animam com fluidez (`transform`, `opacity`) das que exigem recálculo de layout',
      'Identificar por que algumas propriedades, como `display` e `height: auto`, não fazem transição',
    ],
    priorKnowledge: ['Pseudo-classes de estado `:hover` e `:focus` (CSS Básico, aula 2.3).'],
    body: [
      { type: 'heading', text: 'Anatomia de uma transição' },
      {
        type: 'code',
        sample: css(`
          .botao {
            background: #1d4ed8;
            transition: background-color 150ms ease-out;
          }
          .botao:hover {
            background: #1e3a8a;
          }
        `),
        explanation: [
          'A transição é declarada no estado **base**, não no `:hover`. Assim ela vale para a ida e para a volta.',
          'O atalho reúne propriedade, duração, função de tempo e atraso: `transition: background-color 150ms ease-out 0s`.',
          'Várias propriedades são separadas por vírgula: `transition: background-color 150ms, transform 200ms`.',
        ],
      },
      { type: 'heading', text: 'Durações' },
      {
        type: 'list',
        items: [
          '100 a 200ms: respostas a interações pequenas, como cor e sombra de botões e links.',
          '200 a 300ms: elementos que aparecem ou se movem, como menus e avisos.',
          'Acima de 400ms: só para movimentos grandes; a interface começa a parecer lenta.',
          'Saídas podem ser mais rápidas que entradas: quem fecha algo já decidiu.',
        ],
      },
      { type: 'heading', text: 'Funções de tempo' },
      {
        type: 'list',
        items: [
          '`ease` (padrão): começa rápido e desacelera, de uso geral.',
          '`ease-out`: começa rápido e termina devagar. Boa para elementos que **entram** e para respostas a gestos.',
          '`ease-in`: começa devagar e termina rápido. Boa para elementos que **saem**.',
          '`linear`: velocidade constante. Parece mecânica em movimentos; serve para cores e indicadores de progresso.',
          '`cubic-bezier(...)`: curva personalizada, editável no DevTools clicando no ícone ao lado do valor.',
        ],
      },
      { type: 'heading', text: 'O que anima bem' },
      {
        type: 'paragraph',
        text: 'Para mostrar uma mudança, o navegador pode precisar recalcular o layout (posição e tamanho de tudo), repintar pixels ou apenas recompor camadas já pintadas. `transform` e `opacity` só exigem a recomposição, que costuma ser feita pela placa de vídeo: são as propriedades mais fluidas. Animar `width`, `height`, `top` ou `margin` obriga o navegador a recalcular o layout a cada quadro, o que pode travar em aparelhos simples.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'O que não faz transição',
        text: '`display` muda de uma vez: não existe valor intermediário entre `none` e `block`. `height: auto` também não anima, porque o navegador não interpola até um valor que não é numérico. Para aparecer e sumir com suavidade, combine `opacity` e `transform`, e use `visibility` para retirar o elemento da navegação ao final.',
      },
      {
        type: 'comparison',
        title: 'Transição de um botão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .botao:hover {
                background: #1e3a8a;
                transition: all 1s linear;
              }
            `),
            comment:
              'Declarada só no `:hover`, a volta é instantânea. `all` anima qualquer propriedade que mude, inclusive as que não deveriam, e 1 segundo linear deixa a resposta lenta e mecânica.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .botao {
                transition: background-color 150ms ease-out;
              }
              .botao:hover { background: #1e3a8a; }
            `),
            comment:
              'Na base, com propriedade específica e duração curta. Falta o mesmo retorno visual para quem usa teclado.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .botao {
                transition:
                  background-color 150ms ease-out,
                  transform 150ms ease-out;
              }
              .botao:hover,
              .botao:focus-visible { background: #1e3a8a; }
              .botao:active { transform: scale(0.97); }
            `),
            comment:
              'Propriedades listadas uma a uma, retorno no hover e no foco por teclado, e uma leve compressão ao clicar, animando `transform`, que é barato.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Ajustando a sensação de um menu',
        steps: [
          'Execute o exemplo e passe o mouse pelos links: a transição é lenta e só funciona na ida.',
          'Mova a transição para o estado base e troque `all` pelas propriedades que mudam.',
          'Experimente durações de 100, 200 e 600ms e escolha a que parece mais natural.',
          'No DevTools, clique no ícone da curva ao lado de `ease-out` e experimente outras curvas.',
          'No painel Animações do DevTools (menu de três pontos > Mais ferramentas), reduza a velocidade para 10% e observe.',
        ],
        sample: html(`
          <nav class="menu"><a href="#">Início</a><a href="#">Cursos</a><a href="#">Contato</a></nav>
          <style>
            .menu { display: flex; gap: 0.5rem; }
            .menu a { padding: 0.5rem 1rem; border-radius: 0.5rem; color: #1e293b; text-decoration: none; }
            .menu a:hover { background: #e2e8f0; color: #0f172a; transition: all 800ms linear; }
          </style>
        `),
        expected:
          'A transição funciona na ida e na volta, anima só `background-color` e `color`, e a duração escolhida fica entre 100 e 200ms.',
        hint: 'Inclua também `:focus-visible` no mesmo seletor do `:hover`.',
      },
    ],
    mistakes: [
      {
        title: 'Transição só no estado de destino',
        description: 'A volta acontece sem transição. Declare `transition` no estado base.',
      },
      {
        title: '`transition: all`',
        description:
          'Anima propriedades inesperadas, inclusive as de layout. Liste as propriedades.',
      },
      {
        title: 'Durações longas em interações frequentes',
        description: 'Respostas acima de 300ms em botões e links fazem a interface parecer lenta.',
      },
    ],
    reflection: [
      {
        question: 'Por que uma transição pode tornar uma interface mais compreensível?',
        answer:
          'Porque mostra a mudança acontecendo: o olho acompanha de onde algo veio e para onde foi. Uma troca instantânea pode passar despercebida ou parecer um salto sem relação com o gesto.',
      },
      {
        question: 'Por que `transform` e `opacity` são preferíveis para animar?',
        answer:
          'Porque não exigem que o navegador recalcule o layout nem repinte a página a cada quadro; ele só recompõe camadas, o que é rápido mesmo em aparelhos simples.',
      },
    ],
    summary: [
      'Declare `transition` no estado base, com propriedades específicas.',
      'Interações pequenas: 100 a 200ms; `ease-out` para entradas e respostas.',
      '`transform` e `opacity` animam com mais fluidez.',
      '`display` e `height: auto` não fazem transição.',
    ],
    glossary: [
      {
        term: 'Transição',
        definition: 'Mudança gradual de um valor de propriedade entre dois estados.',
      },
      {
        term: 'Função de tempo (easing)',
        definition: 'Curva que define a velocidade da transição ao longo da duração.',
      },
      {
        term: 'Composição',
        definition:
          'Etapa em que o navegador junta camadas já pintadas para formar a imagem final.',
      },
    ],
    nextStep:
      'Transições acontecem entre estados. A próxima aula trata de projetar os estados em si: hover, foco, ativo e desativado.',
    selfCheck: [
      {
        question: 'Onde declarar `transition` para que funcione na ida e na volta?',
        answer: 'No estado base do elemento.',
      },
      {
        question: 'Qual função de tempo é mais adequada para um elemento que entra na tela?',
        answer: '`ease-out`.',
      },
      {
        question: 'Por que `display: none` para `block` não tem transição?',
        answer: 'Porque não existem valores intermediários entre os dois.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'Using CSS transitions',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Transitions/Using`,
      },
      {
        title: '<easing-function>',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/easing-function`,
      },
      {
        title: 'Rendering performance',
        source: 'web.dev',
        url: 'https://web.dev/articles/rendering-performance',
      },
    ],
  },

  'estados-interativos-hover-focus-e-active': {
    introduction: [
      'Um botão tem mais de uma aparência: em repouso, com o mouse por cima, com o foco do teclado, pressionado, desativado. No CSS Básico (aula 2.3) você conheceu `:hover` e `:focus`. Nesta aula você vai projetar o conjunto completo de estados de um componente, com atenção especial ao foco, que é o que permite a quem usa teclado saber onde está.',
    ],
    objectives: [
      'Projetar o conjunto completo de estados de um componente interativo',
      'Diferenciar `:focus` de `:focus-visible` e escolher o adequado',
      'Usar `:focus-within` para destacar um grupo quando um de seus campos recebe foco',
      'Verificar se o indicador de foco atende ao contraste e à visibilidade exigidos',
    ],
    priorKnowledge: ['Pseudo-classes de estado (CSS Básico, aula 2.3).', 'Transições (aula 4.1).'],
    body: [
      { type: 'heading', text: 'Os estados de um componente' },
      {
        type: 'list',
        items: [
          '`:hover`: o ponteiro está sobre o elemento.',
          '`:focus`: o elemento tem o foco, por teclado, clique ou script.',
          '`:focus-visible`: o elemento tem o foco **e** o navegador considera que o indicador deve aparecer (em geral, quando o foco veio do teclado).',
          '`:active`: o elemento está sendo pressionado.',
          '`:disabled`: o controle está desativado (só para elementos de formulário e botões).',
          '`[aria-current="page"]`, `[aria-expanded="true"]`, `[aria-pressed="true"]`: estados definidos no HTML, que também devem ter aparência própria.',
        ],
      },
      { type: 'heading', text: '`:focus` ou `:focus-visible`?' },
      {
        type: 'code',
        sample: css(`
          /* indicador para quem navega por teclado */
          .botao:focus-visible {
            outline: 3px solid #1d4ed8;
            outline-offset: 2px;
          }
        `),
        explanation: [
          'Com `:focus`, o contorno aparece também ao clicar com o mouse, o que leva muitas equipes a removê-lo por completo, prejudicando quem usa teclado.',
          '`:focus-visible` resolve o conflito: o navegador mostra o indicador quando ele é útil. Em campos de texto, ele aparece mesmo com o clique, porque a pessoa vai digitar.',
          '`outline` não ocupa espaço nem desloca o layout, e `outline-offset` afasta o contorno da borda.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Nunca `outline: none` sem substituto',
        text: 'Remover o indicador de foco sem colocar outro deixa quem usa teclado sem saber onde está, o que fere o critério 2.4.7 das WCAG (foco visível). O critério 2.4.13 (nível AAA) recomenda um indicador de pelo menos 2px de espessura e contraste de 3:1 entre os estados com e sem foco.',
      },
      { type: 'heading', text: 'Foco em grupos com `:focus-within`' },
      {
        type: 'code',
        sample: css(`
          .busca {
            border: 2px solid #94a3b8;
            border-radius: 999px;
          }
          .busca:focus-within {
            border-color: #1d4ed8;
          }
          .busca input:focus-visible {
            outline: none; /* o contorno do grupo substitui o do campo */
          }
        `),
        explanation: [
          '`:focus-within` seleciona o elemento quando ele ou qualquer descendente tem o foco.',
          'Aqui, a borda do grupo inteiro vira o indicador. Remover o `outline` do campo só é aceitável porque há um substituto igualmente visível.',
        ],
      },
      {
        type: 'comparison',
        title: 'Estados de um link de menu',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              a { outline: none; }
              a:hover { color: #1d4ed8; }
            `),
            comment:
              'O foco foi removido sem substituto e só há retorno para o mouse: quem usa teclado não sabe onde está.',
          },
          {
            verdict: 'correta',
            sample: css(`
              a:hover,
              a:focus { color: #1d4ed8; text-decoration: underline; }
            `),
            comment:
              'O foco tem retorno visual e o contorno padrão foi mantido. A página atual não se diferencia das outras.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .menu a:hover { text-decoration: underline; }
              .menu a:focus-visible {
                outline: 3px solid #1d4ed8;
                outline-offset: 2px;
              }
              .menu a[aria-current="page"] {
                font-weight: 700;
                border-bottom: 3px solid currentColor;
              }
            `),
            comment:
              'Cada estado tem aparência distinta, o foco por teclado é bem visível e a página atual é indicada pelo mesmo atributo que o leitor de tela anuncia.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'A tabela de estados de um botão',
        steps: [
          'Execute o exemplo e navegue só com Tab: não dá para saber qual botão tem o foco.',
          'Projete os estados: repouso, hover, `focus-visible`, `active` e `disabled`.',
          'Garanta que o foco tenha um contorno de pelo menos 2px com bom contraste em relação ao fundo.',
          'Agrupe o campo e o botão da busca com `:focus-within`.',
          'Teste com o mouse e com o teclado.',
        ],
        sample: html(`
          <button class="botao">Salvar</button>
          <button class="botao" disabled>Enviar</button>
          <form class="busca"><input aria-label="Buscar" placeholder="Buscar"><button class="botao">Ir</button></form>
          <style>
            .botao { background: #0f766e; color: white; border: 0; padding: 0.5rem 1rem; border-radius: 0.375rem; outline: none; }
            .busca { margin-top: 1rem; display: flex; gap: 0.5rem; padding: 0.25rem; border: 2px solid #cbd5e1; border-radius: 0.5rem; }
            .busca input { border: 0; outline: none; }
          </style>
        `),
        expected:
          'Cada estado tem aparência própria, o botão desativado parece inativo (sem depender só da cor), o foco é visível por teclado e a borda da busca muda quando o campo ou o botão têm foco.',
        hint: 'Para o desativado, combine `opacity: 0.6` com `cursor: not-allowed`.',
      },
    ],
    mistakes: [
      {
        title: '`outline: none` sem substituto',
        description: 'Quem usa teclado perde a referência. Mantenha ou substitua o indicador.',
      },
      {
        title: 'Estados só para o mouse',
        description: 'Todo retorno de `:hover` relevante deve ter um equivalente para o foco.',
      },
      {
        title: 'Desativado indicado só pela cor',
        description:
          'Uma cor mais clara pode não ser percebida. Combine com outras pistas, como opacidade e cursor.',
      },
    ],
    reflection: [
      {
        question: 'Por que `:focus-visible` reduziu a remoção de indicadores de foco?',
        answer:
          'Porque a principal reclamação contra o contorno era vê-lo ao clicar com o mouse. Com `:focus-visible`, ele aparece quando é útil, e não há mais motivo estético para removê-lo.',
      },
      {
        question: 'Quem depende do indicador de foco?',
        answer:
          'Pessoas que navegam por teclado, por limitações motoras, por preferência ou por usarem tecnologias como acionadores; pessoas com baixa visão que usam ampliação; e qualquer um com o mouse quebrado.',
      },
    ],
    summary: [
      'Projete todos os estados: repouso, hover, foco, ativo, desativado e estados ARIA.',
      '`:focus-visible` mostra o indicador quando ele é útil, em geral com o teclado.',
      '`:focus-within` destaca um grupo quando algum descendente tem foco.',
      'Nunca remova o indicador de foco sem um substituto visível.',
    ],
    glossary: [
      {
        term: 'Indicador de foco',
        definition: 'Marca visual que mostra qual elemento receberá a interação do teclado.',
      },
      {
        term: '`:focus-visible`',
        definition: 'Pseudo-classe aplicada quando o foco deve ser indicado visualmente.',
      },
      {
        term: '`:focus-within`',
        definition: 'Pseudo-classe aplicada a um elemento quando ele ou um descendente tem foco.',
      },
    ],
    nextStep:
      'Uma forma comum de reforçar estados é mover ou escalar levemente o elemento. A próxima aula trata das transformações 2D.',
    selfCheck: [
      {
        question: 'Qual a diferença entre `:focus` e `:focus-visible`?',
        answer:
          '`:focus` vale sempre que o elemento tem foco; `:focus-visible`, só quando o navegador considera que o indicador deve aparecer, em geral com o teclado.',
      },
      {
        question: 'Que critério das WCAG exige foco visível?',
        answer: '2.4.7 (Focus Visible).',
      },
      {
        question: 'Como destacar um formulário de busca inteiro quando o campo recebe foco?',
        answer: 'Com `.busca:focus-within`.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: ':focus-visible',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Selectors/:focus-visible`,
      },
      {
        title: 'Understanding Success Criterion 2.4.7: Focus Visible',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html',
      },
      {
        title: ':focus-within',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Selectors/:focus-within`,
      },
    ],
  },

  'transformacoes-2d-translate-rotate-e-scale': {
    introduction: [
      'Transformações movem, giram e redimensionam um elemento **sem mexer no layout**: os vizinhos não percebem a mudança, porque o espaço original continua reservado. Isso as torna ideais para efeitos de interação (o cartão que sobe no hover, o ícone que gira ao abrir um menu) e as propriedades mais eficientes para animar.',
    ],
    objectives: [
      'Aplicar `translate`, `rotate` e `scale` para mover, girar e redimensionar elementos',
      'Prever o efeito da ordem das funções em `transform`',
      'Ajustar o ponto de origem com `transform-origin`',
      'Diferenciar a propriedade `transform` das propriedades individuais `translate`, `rotate` e `scale`',
    ],
    priorKnowledge: ['Transições (aula 4.1).', 'Posicionamento (CSS Básico, módulo 4).'],
    body: [
      { type: 'heading', text: 'As funções básicas' },
      {
        type: 'code',
        sample: css(`
          .mover   { transform: translate(20px, -10px); } /* direita e para cima */
          .centro  { transform: translate(-50%, -50%); }  /* % da própria caixa */
          .girar   { transform: rotate(45deg); }
          .ampliar { transform: scale(1.1); }             /* 110% */
          .espelho { transform: scaleX(-1); }
        `),
        explanation: [
          'Em `translate`, porcentagens são relativas ao tamanho do **próprio elemento**, não do pai.',
          'Ângulos usam `deg` (graus) ou `turn` (voltas): `rotate(0.25turn)` é 90 graus.',
          '`scale(1.1)` aumenta 10% e afeta também o texto e as bordas, que podem ficar levemente borrados.',
        ],
      },
      { type: 'heading', text: 'A ordem importa' },
      {
        type: 'code',
        sample: css(`
          .a { transform: translateX(100px) rotate(45deg); }
          .b { transform: rotate(45deg) translateX(100px); }
        `),
        explanation: [
          'As funções são aplicadas da direita para a esquerda sobre o sistema de coordenadas do elemento, ou, de forma equivalente, da esquerda para a direita movendo os próprios eixos.',
          'Em `.a`, o elemento anda 100px para a direita e gira no lugar.',
          'Em `.b`, os eixos giram primeiro: o "para a direita" passa a apontar na diagonal, e o elemento anda 100px na diagonal para baixo.',
        ],
      },
      { type: 'heading', text: 'Ponto de origem' },
      {
        type: 'code',
        sample: css(`
          .ponteiro {
            transform-origin: bottom center;
            transform: rotate(30deg);
          }
        `),
        explanation: [
          'Por padrão, rotações e escalas acontecem em torno do centro do elemento.',
          '`transform-origin` muda esse ponto: um ponteiro de relógio gira em torno da base; um menu que abre a partir do topo escala a partir de `top`.',
        ],
      },
      { type: 'heading', text: 'Propriedades individuais' },
      {
        type: 'code',
        sample: css(`
          .cartao {
            translate: 0 0;
            scale: 1;
            transition: translate 200ms ease-out, scale 200ms ease-out;
          }
          .cartao:hover { translate: 0 -4px; }
          .cartao:active { scale: 0.98; }
        `),
        explanation: [
          '`translate`, `rotate` e `scale` também existem como propriedades separadas, aceitas por todos os navegadores atuais desde 2022.',
          'Com `transform`, definir um novo valor substitui todas as funções: um `:active` com `transform: scale(0.98)` apagaria o `translate` do `:hover`. Com propriedades separadas, cada uma é independente.',
          'As propriedades individuais são aplicadas em ordem fixa: translate, depois rotate, depois scale.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Transformações não mudam o layout',
        text: 'Um elemento ampliado com `scale(1.5)` pode cobrir os vizinhos, porque o espaço reservado continua o original. Se o elemento precisa realmente ocupar mais espaço, mude `width` ou `padding`, sem transição.',
      },
      {
        type: 'comparison',
        title: 'Cartão que sobe no hover',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .cartao { position: relative; top: 0; transition: top 300ms; }
              .cartao:hover { top: -6px; margin-bottom: 6px; }
            `),
            comment:
              'Anima `top` e altera `margin`: o navegador recalcula o layout a cada quadro e os cartões vizinhos se mexem.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .cartao { transition: transform 200ms ease-out; }
              .cartao:hover { transform: translateY(-6px); }
            `),
            comment:
              'Anima `transform`, sem afetar os vizinhos. Se outro estado usar `transform`, um apaga o outro.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .cartao { transition: translate 200ms ease-out, box-shadow 200ms ease-out; }
              @media (hover: hover) {
                .cartao:hover { translate: 0 -6px; box-shadow: 0 8px 20px rgb(0 0 0 / 0.12); }
              }
              .cartao:focus-within { box-shadow: 0 0 0 3px #1d4ed8; }
            `),
            comment:
              'Propriedade individual independente de outros estados, efeito de elevação só onde há hover, e um indicador próprio quando o link do cartão recebe foco.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo transformações',
        steps: [
          'Antes de executar, desenhe no papel onde cada quadrado vai parar.',
          'Execute e compare com a sua previsão, principalmente nos quadrados B e C, que têm as mesmas funções em ordem diferente.',
          'Faça o ponteiro do relógio girar em torno da base com `transform-origin`.',
          'Transforme o ícone de seta para que ele gire 180 graus quando o botão tiver `aria-expanded="true"`.',
        ],
        sample: html(`
          <div class="palco">
            <div class="q a">A</div><div class="q b">B</div><div class="q c">C</div>
          </div>
          <div class="relogio"><div class="ponteiro"></div></div>
          <button aria-expanded="true">Mais opções <span class="seta">▼</span></button>
          <style>
            .palco { display: flex; gap: 3rem; padding: 3rem; }
            .q { width: 3rem; height: 3rem; background: #c7d2fe; display: grid; place-items: center; }
            .a { transform: rotate(45deg); }
            .b { transform: translateX(60px) rotate(45deg); }
            .c { transform: rotate(45deg) translateX(60px); }
            .relogio { width: 8rem; height: 8rem; border: 2px solid #334155; border-radius: 50%; position: relative; }
            .ponteiro { position: absolute; left: calc(50% - 2px); top: 1rem; width: 4px; height: 3rem; background: #334155; transform: rotate(90deg); }
            .seta { display: inline-block; transition: rotate 200ms ease-out; }
          </style>
        `),
        expected:
          'B anda 60px para a direita e gira no lugar; C anda 60px na diagonal. O ponteiro gira em torno do centro do relógio, e a seta aponta para cima com `aria-expanded="true"`.',
        hint: 'O ponteiro começa no topo do relógio, então a base dele fica no centro: `transform-origin: bottom center`.',
      },
    ],
    mistakes: [
      {
        title: 'Esperar que `transform` empurre os vizinhos',
        description:
          'O espaço original continua reservado. Transformações são visuais, não de layout.',
      },
      {
        title: 'Um estado apagando outro',
        description:
          'Um novo `transform` substitui o anterior por inteiro. Use as propriedades individuais ou repita todas as funções.',
      },
      {
        title: 'Transformar elementos `inline`',
        description:
          'Elementos `inline`, como `span`, não aceitam transformações. Use `display: inline-block`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que transformações são preferíveis a `top` e `margin` para efeitos de interação?',
        answer:
          'Porque não alteram o layout: os vizinhos não se mexem e o navegador não precisa recalcular posições a cada quadro, o que deixa o efeito fluido.',
      },
      {
        question: 'Em que situação a ordem das funções em `transform` muda o resultado?',
        answer:
          'Quando há rotação ou escala combinada com translação: girar antes de mover muda a direção do movimento, e escalar antes de mover muda a distância percorrida.',
      },
    ],
    summary: [
      '`translate`, `rotate` e `scale` movem, giram e redimensionam sem alterar o layout.',
      'A ordem das funções em `transform` muda o resultado.',
      '`transform-origin` define o ponto em torno do qual rotações e escalas acontecem.',
      'As propriedades individuais permitem combinar estados sem que um apague o outro.',
    ],
    glossary: [
      {
        term: 'Transformação',
        definition:
          'Alteração visual de posição, rotação, escala ou inclinação, sem efeito no layout.',
      },
      {
        term: '`transform-origin`',
        definition: 'Ponto de referência para rotações e escalas.',
      },
      {
        term: '`turn`',
        definition: 'Unidade de ângulo equivalente a uma volta completa (360 graus).',
      },
    ],
    nextStep:
      'Movimento orienta muitas pessoas, mas causa desconforto e até náusea em outras. A próxima aula mostra como respeitar a preferência por menos movimento.',
    selfCheck: [
      {
        question: 'Em `translate(-50%, -50%)`, 50% de quê?',
        answer: 'Do tamanho do próprio elemento.',
      },
      {
        question: '`rotate(45deg) translateX(100px)`: o elemento se move na horizontal?',
        answer: 'Não. Os eixos giram antes, e ele se move 100px na diagonal.',
      },
      {
        question: 'Por que um `span` não gira com `transform: rotate(90deg)`?',
        answer: 'Porque elementos `inline` não aceitam transformações; é preciso `inline-block`.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Using CSS transforms',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Transforms/Using`,
      },
      {
        title: 'transform-origin',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/transform-origin`,
      },
      {
        title: 'translate',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/translate`,
      },
    ],
  },

  'movimento-e-acessibilidade-com-prefers-reduced-motion': {
    introduction: [
      'Para algumas pessoas, movimento na tela não é enfeite: é gatilho de tontura, náusea e enxaqueca. Isso acontece, por exemplo, com pessoas que têm distúrbios vestibulares, que afetam o equilíbrio. Outras se distraem com qualquer coisa que se mexa, o que dificulta a leitura. Os sistemas operacionais oferecem uma configuração para reduzir movimento, e o CSS pode consultá-la.',
      'No CSS Básico (aula 5.4) você viu a consulta `prefers-reduced-motion`. Nesta aula, você vai decidir o que reduzir, o que substituir e o que manter, porque "reduzir" não é o mesmo que "remover tudo".',
    ],
    objectives: [
      'Aplicar `prefers-reduced-motion` para reduzir ou substituir movimentos',
      'Diferenciar movimentos que causam desconforto de mudanças que podem ser mantidas',
      'Aplicar a estratégia de acrescentar movimento apenas com `no-preference`',
      'Verificar a interface com a preferência emulada no DevTools',
    ],
    priorKnowledge: [
      'Transições e transformações (aulas 4.1 a 4.3).',
      'Preferências do sistema (CSS Básico, aula 5.4).',
    ],
    body: [
      { type: 'heading', text: 'O que causa desconforto' },
      {
        type: 'list',
        items: [
          'Movimentos grandes e de deslocamento: elementos que atravessam a tela, efeitos de paralaxe, zoom.',
          'Rolagem suave longa e rolagem que "puxa" a página sozinha.',
          'Animações que giram ou que se repetem sem parar.',
          'Movimento que a pessoa não iniciou, como carrosséis automáticos.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Mudanças de cor, de opacidade e pequenas respostas a um clique raramente causam problemas. Por isso, a preferência pede **menos** movimento, não ausência de qualquer mudança: um aviso pode continuar aparecendo com um esmaecimento, só não precisa deslizar de um canto da tela.',
      },
      { type: 'heading', text: 'Duas estratégias' },
      {
        type: 'code',
        sample: css(`
          /* 1. Acrescentar movimento só para quem não pediu redução */
          .aviso { opacity: 0; transition: opacity 200ms; }
          .aviso.visivel { opacity: 1; }

          @media (prefers-reduced-motion: no-preference) {
            .aviso { translate: 0 1rem; transition: opacity 200ms, translate 300ms ease-out; }
            .aviso.visivel { translate: 0 0; }
          }
        `),
        explanation: [
          'A base usa só opacidade. O deslizamento é um acréscimo, dentro de `no-preference`.',
          'Se o navegador não reconhecer a consulta, fica com a versão mais segura.',
          'Essa estratégia é a recomendada para movimentos novos, que você está escrevendo agora.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          /* 2. Reduzir movimentos que já existem */
          @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            .carrossel { animation: none; }
            .cartao:hover { translate: none; }
          }
        `),
        explanation: [
          'Útil para revisar um projeto existente: identifique cada movimento e decida, um por um, se ele é removido ou substituído.',
          'Alguns projetos usam uma regra geral que zera todas as durações (`*, *::before, *::after { transition-duration: 0.01ms !important; ... }`). Ela é uma rede de segurança, mas apaga também mudanças inofensivas e úteis; prefira decidir caso a caso.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'E as WCAG?',
        text: 'O critério 2.3.3 (nível AAA) pede que animações disparadas por interação possam ser desativadas. O critério 2.2.2 (nível A) exige que movimento automático que dura mais de 5 segundos possa ser pausado, parado ou escondido. Respeitar `prefers-reduced-motion` é o jeito mais simples de atender ao primeiro, e não substitui um botão de pausa no segundo.',
      },
      {
        type: 'comparison',
        title: 'Menu lateral que entra deslizando',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .menu-lateral { transform: translateX(-100%); transition: transform 600ms ease-in-out; }
              .menu-lateral.aberto { transform: none; }
            `),
            comment:
              'Um movimento grande, longo e sem alternativa: todo mundo vê o menu atravessar a tela.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .menu-lateral { transform: translateX(-100%); transition: transform 250ms ease-out; }
              .menu-lateral.aberto { transform: none; }
              @media (prefers-reduced-motion: reduce) {
                .menu-lateral { transition: none; }
              }
            `),
            comment:
              'Respeita a preferência removendo a transição. Mas o menu passa a aparecer de repente, sem nenhuma pista de onde veio.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .menu-lateral { opacity: 0; visibility: hidden; transition: opacity 150ms, visibility 150ms; }
              .menu-lateral.aberto { opacity: 1; visibility: visible; }
              @media (prefers-reduced-motion: no-preference) {
                .menu-lateral { translate: -100% 0; transition: opacity 150ms, visibility 150ms, translate 250ms ease-out; }
                .menu-lateral.aberto { translate: 0 0; }
              }
            `),
            comment:
              'A base esmaece, sem deslocamento; o deslizamento só é acrescentado para quem não pediu menos movimento. `visibility` tira o menu fechado da navegação por teclado.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Revisando os movimentos de uma página',
        steps: [
          'Execute o exemplo e liste cada movimento da página.',
          'No DevTools, abra o painel Rendering (menu de três pontos > Mais ferramentas) e emule `prefers-reduced-motion: reduce`.',
          'Reescreva o CSS com a estratégia de acréscimo: a base sem deslocamento e os movimentos dentro de `no-preference`.',
          'Mantenha um retorno visual não baseado em movimento para o hover dos cartões.',
          'Alterne a emulação e compare.',
        ],
        sample: html(`
          <a class="pular" href="#fim">Ir para o fim</a>
          <div class="cartoes"><a href="#">Notícias</a><a href="#">Eventos</a></div>
          <p class="aviso">Inscrições abertas!</p>
          <div style="height: 120vh"></div>
          <p id="fim">Fim da página.</p>
          <style>
            html { scroll-behavior: smooth; }
            .cartoes { display: flex; gap: 1rem; }
            .cartoes a { padding: 1rem; background: #e0f2fe; transition: transform 300ms; }
            .cartoes a:hover { transform: scale(1.15) rotate(-3deg); }
            .aviso { animation: pulsar 1s infinite alternate; }
            @keyframes pulsar { to { transform: scale(1.1); } }
          </style>
        `),
        expected:
          'Com a emulação ativa, a rolagem é instantânea, o aviso não pulsa e os cartões mudam só de cor no hover; sem a emulação, os movimentos voltam (de preferência mais discretos).',
        hint: '`@keyframes` cria animações que se repetem; você vai estudá-las no CSS Avançado. Aqui, basta mover a linha `animation` para dentro de `no-preference`.',
      },
    ],
    mistakes: [
      {
        title: 'Remover todas as mudanças visuais',
        description:
          'Menos movimento não é nenhum retorno. Substitua deslocamentos por mudanças de cor ou opacidade.',
      },
      {
        title: 'Confiar só na regra geral com `!important`',
        description: 'Ela zera também mudanças úteis e esconde decisões. Revise cada movimento.',
      },
      {
        title: 'Achar que a preferência substitui um botão de pausa',
        description:
          'Carrosséis e animações automáticas longas precisam de controle para todos (critério 2.2.2).',
      },
    ],
    reflection: [
      {
        question:
          'Por que a estratégia de acrescentar movimento com `no-preference` é mais segura?',
        answer:
          'Porque a versão sem movimento é a padrão: se o navegador não entender a consulta ou alguém esquecer de tratar um caso, o resultado é a versão confortável para todos.',
      },
      {
        question:
          'Como explicar a uma pessoa de design por que um efeito de paralaxe precisa de alternativa?',
        answer:
          'Mostrando que, para pessoas com distúrbios vestibulares, o movimento de fundo em velocidade diferente do conteúdo pode causar tontura e náusea, e que a alternativa mantém o visual para quem não pediu redução.',
      },
    ],
    summary: [
      '`prefers-reduced-motion` informa se a pessoa pediu menos movimento ao sistema.',
      'Reduza deslocamentos grandes, paralaxe, rolagem suave e animações em repetição.',
      'Substitua movimento por cor ou opacidade em vez de remover todo retorno.',
      'Para código novo, acrescente movimento dentro de `no-preference`.',
    ],
    glossary: [
      {
        term: 'Distúrbio vestibular',
        definition:
          'Condição que afeta o sistema de equilíbrio e pode tornar movimento na tela desconfortável.',
      },
      {
        term: 'Paralaxe',
        definition: 'Efeito em que camadas se movem em velocidades diferentes durante a rolagem.',
      },
      {
        term: '`prefers-reduced-motion`',
        definition: 'Característica de mídia que indica a preferência por menos movimento.',
      },
    ],
    nextStep:
      'Com o módulo concluído, finalize o projeto "Layout responsivo", incluindo estados interativos e movimento acessível. O módulo 5 trata de estilos reutilizáveis e manutenção.',
    selfCheck: [
      {
        question: 'Uma página tem rolagem suave. O que fazer com `prefers-reduced-motion: reduce`?',
        answer: 'Voltar para `scroll-behavior: auto`.',
      },
      {
        question: 'Mudanças de cor e opacidade precisam ser removidas?',
        answer:
          'Em geral, não; elas raramente causam desconforto e podem substituir os movimentos.',
      },
      {
        question: 'Como emular a preferência no Chrome?',
        answer:
          'No painel Rendering do DevTools, em "Emulate CSS media feature prefers-reduced-motion".',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'prefers-reduced-motion',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion`,
      },
      {
        title: 'Understanding Success Criterion 2.3.3: Animation from Interactions',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html',
      },
      {
        title: 'Understanding Success Criterion 2.2.2: Pause, Stop, Hide',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html',
      },
    ],
  },
};
