import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, js, MDN } from './helpers';

// CSS Avançado — Módulo 3: Animações e performance

const WCAG = 'https://www.w3.org/WAI/WCAG22/Understanding';

export const MODULE_3: CourseLessonContent = {
  'animacoes-com-keyframes': {
    introduction: [
      'No CSS Intermediário (módulo 4) você animou mudanças de estado com transições: o botão muda de cor no `:hover`, o menu desliza quando recebe uma classe. Uma transição sempre vai de um estado a outro e precisa de um gatilho. Indicadores de carregamento, avisos que chamam a atenção e entradas em sequência exigem mais: vários passos, repetição e início automático.',
      'Para isso existem as **animações com `@keyframes`**. Nesta aula você vai descrever animações em quadros-chave, decidir quando uma transição basta e quando uma animação é necessária, e construir um indicador de carregamento acessível, que comunica o estado também para quem não o vê.',
    ],
    objectives: [
      'Criar animações com `@keyframes`, usando vários pontos de parada e mais de uma propriedade',
      'Decidir entre transição e animação a partir do gatilho e do número de estados',
      'Prever o resultado de quadros-chave omitidos, que usam o valor atual do elemento',
      'Construir indicadores animados que também comunicam o estado a tecnologias assistivas',
    ],
    priorKnowledge: [
      'Transições e funções de tempo (CSS Intermediário, aula 4.1).',
      'Transformações 2D (CSS Intermediário, aula 4.3).',
      'Propriedades personalizadas registradas com `@property` (aula 1.1).',
    ],
    body: [
      { type: 'heading', text: 'Transição ou animação?' },
      {
        type: 'list',
        items: [
          '**Transição**: dois estados (antes e depois), disparada por uma mudança de estilo, como `:hover` ou uma classe. Ideal para respostas a interações.',
          '**Animação**: qualquer número de estados intermediários, pode começar sozinha, repetir e alternar a direção. Ideal para movimentos contínuos ou com várias etapas.',
          'Regra prática: se o efeito acontece "porque algo mudou" e vai de A para B, use transição. Se ele tem etapas próprias ou se repete, use `@keyframes`.',
        ],
      },
      { type: 'heading', text: 'Anatomia de uma animação' },
      {
        type: 'code',
        sample: css(
          `
          @keyframes pulsar {
            0%   { transform: scale(1);    opacity: 1; }
            50%  { transform: scale(1.15); opacity: 0.6; }
            100% { transform: scale(1);    opacity: 1; }
          }

          .notificacao__ponto {
            animation: pulsar 1.2s ease-in-out infinite;
          }
          `,
        ),
        explanation: [
          '`@keyframes nome` define a sequência; cada seletor de porcentagem é um **quadro-chave**, com as propriedades naquele ponto da linha do tempo.',
          '`from` e `to` são sinônimos de `0%` e `100%`. Quadros com os mesmos valores podem ser agrupados: `0%, 100% { ... }`.',
          'A regra `animation` liga o elemento à sequência e define como ela é tocada: nome, duração, função de tempo e repetição. A próxima aula detalha cada parte.',
          'O navegador interpola os valores entre os quadros. Propriedades que não podem ser interpoladas, como `display`, mudam de uma vez.',
        ],
      },
      { type: 'heading', text: 'Quadros omitidos e valores atuais' },
      {
        type: 'code',
        sample: css(
          `
          @keyframes entrar {
            from { opacity: 0; transform: translateY(8px); }
            /* sem "to": o fim é o estilo normal do elemento */
          }

          .cartao { animation: entrar 300ms ease-out; }
          .cartao--fixado { transform: rotate(-2deg); }
          `,
        ),
        explanation: [
          'Quando `0%` ou `100%` é omitido, o navegador usa o valor que a propriedade teria **sem a animação**. Aqui, cada cartão termina na própria posição.',
          'O mesmo `@keyframes` serve a cartões normais e ao `cartao--fixado`, que termina inclinado: a animação não precisa conhecer o estado final de cada variação.',
          'Esse padrão evita repetir o estilo final dentro do `@keyframes`, o que poderia divergir do componente com o tempo.',
        ],
      },
      { type: 'heading', text: 'Função de tempo por quadro' },
      {
        type: 'code',
        sample: css(
          `
          @keyframes quicar {
            0%   { transform: translateY(0);     animation-timing-function: ease-out; }
            50%  { transform: translateY(-20px); animation-timing-function: ease-in; }
            100% { transform: translateY(0); }
          }
          `,
        ),
        explanation: [
          '`animation-timing-function` dentro de um quadro vale para o trecho **até o próximo** quadro.',
          'Subida desacelerando (`ease-out`) e descida acelerando (`ease-in`) imitam a gravidade melhor do que uma única curva para tudo.',
        ],
      },
      { type: 'heading', text: 'Animações que comunicam' },
      {
        type: 'paragraph',
        text: 'Um indicador de carregamento animado comunica "aguarde" só para quem o vê. Quem usa leitor de tela precisa do mesmo aviso em texto, e quem prefere movimento reduzido precisa de um indicador que não dependa do movimento. A animação é um reforço visual de uma informação que já existe no HTML.',
      },
      {
        type: 'example',
        title: 'Indicador de carregamento acessível',
        text: 'Cole no laboratório (HTML). O script simula o fim do carregamento depois de 2 segundos.',
        sample: html(
          `
          <style>
            @keyframes girar { to { transform: rotate(1turn); } }
            .carregando { display: flex; align-items: center; gap: 8px; }
            .carregando__icone {
              width: 20px; height: 20px; border-radius: 50%;
              border: 3px solid #cbd5e1; border-top-color: #2563eb;
              animation: girar 0.8s linear infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .carregando__icone { animation-duration: 2.4s; }
            }
          </style>
          <div class="carregando" role="status">
            <span class="carregando__icone" aria-hidden="true"></span>
            <span class="carregando__texto">Carregando cursos…</span>
          </div>

          <script>
            const status = document.querySelector('.carregando');
            const [animacao] = document.querySelector('.carregando__icone').getAnimations();
            console.log('animação:', animacao.animationName, animacao.playState);
            setTimeout(() => {
              status.querySelector('.carregando__icone').remove();
              status.querySelector('.carregando__texto').textContent = '12 cursos carregados.';
              console.log('texto anunciado:', status.textContent.trim());
            }, 2000);
          </script>
          `,
        ),
        explanation: [
          'O ícone é decorativo (`aria-hidden="true"`); a informação está no texto, dentro de um elemento com `role="status"`, uma região viva que leitores de tela anunciam quando muda.',
          'O console mostra `girar running` e, depois de 2 segundos, `12 cursos carregados.`: o fim do carregamento também é anunciado.',
          'Com movimento reduzido, a rotação fica três vezes mais lenta em vez de desaparecer: o indicador continua mostrando que algo está acontecendo. A aula 3.5 discute essa escolha.',
        ],
      },
      {
        type: 'comparison',
        title: 'Indicador de "salvando"',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            let pontos = 0;
            setInterval(() => {
              pontos = (pontos + 1) % 4;
              indicador.style.width = 10 + pontos * 10 + 'px';
            }, 200);
          `,
            ),
            comment:
              'Anima pelo JavaScript, alterando `width` em intervalos fixos: o movimento é aos saltos, continua rodando mesmo quando nada está sendo salvo e não informa nada a quem usa leitor de tela.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            @keyframes girar { to { transform: rotate(1turn); } }
            .indicador { animation: girar 0.8s linear infinite; }
          `,
            ),
            comment:
              'Animação declarativa, com `transform`, que o navegador executa de forma suave. Mas o estado "salvando" existe só como movimento.',
          },
          {
            verdict: 'melhor',
            sample: html(
              `
            <p role="status">
              <span class="indicador" aria-hidden="true"></span>
              Salvando alterações…
            </p>
          `,
            ),
            comment:
              'A mesma animação, agora como reforço visual de um texto anunciado por uma região de status. O indicador é removido quando o salvamento termina, e o texto muda para "Alterações salvas".',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Aviso que chama a atenção',
        text: 'Faça no laboratório.',
        steps: [
          'Crie uma animação `balancar` que gire um ícone de sino para −15°, 15°, −10°, 10° e 0°, em quadros de 0% a 100%.',
          'Aplique a animação ao ícone apenas quando o aviso tiver a classe `aviso--novo`, com duração de 600 ms e sem repetição infinita.',
          'Crie uma animação de entrada `entrar` só com o quadro `from` e aplique-a ao aviso.',
          'Garanta que o conteúdo do aviso esteja em texto e explique por que o sino é `aria-hidden`.',
        ],
        expected:
          'O sino balança uma vez quando o aviso aparece e para na posição normal; o aviso entra deslizando e termina no seu estilo normal, sem que o estado final seja repetido no `@keyframes`. O texto do aviso transmite a informação; o sino só reforça visualmente e, por isso, fica oculto para leitores de tela.',
        hint: 'Para que a animação toque uma única vez, basta não declarar repetição: o padrão de `animation-iteration-count` é 1.',
      },
    ],
    mistakes: [
      {
        title: 'Usar animação onde uma transição basta',
        description:
          'Um `:hover` que vai de A para B não precisa de `@keyframes`. Transições são mais simples e respondem melhor quando o estado é desfeito no meio.',
      },
      {
        title: 'Informação só no movimento',
        description:
          'Carregamento, erro ou sucesso precisam estar em texto. A animação reforça, mas não substitui.',
      },
      {
        title: 'Repetir o estado final dentro do `@keyframes`',
        description:
          'Omitir `to` faz a animação terminar no estilo real do elemento, que pode variar por modificador.',
      },
    ],
    reflection: [
      {
        question: 'Por que um quadro-chave omitido torna a animação mais reutilizável?',
        answer:
          'Porque o navegador usa o valor que o elemento teria sem a animação. A mesma sequência serve a variações com estados finais diferentes, e mudar o estilo do componente não exige atualizar a animação.',
      },
      {
        question:
          'Que informação um indicador de carregamento precisa transmitir além do movimento?',
        answer:
          'Que algo está acontecendo e quando terminou, em texto. Uma região `role="status"` anuncia as duas mudanças para leitores de tela, e o texto visível ajuda também quem não percebe ou não vê o movimento.',
      },
    ],
    summary: [
      'Transições vão de A para B após uma mudança; animações têm quadros, podem começar sozinhas e se repetir.',
      '`@keyframes` define quadros com porcentagens; `from` e `to` equivalem a 0% e 100%.',
      'Quadros omitidos usam o valor que o elemento teria sem a animação.',
      '`animation-timing-function` dentro de um quadro vale até o próximo.',
      'Animações reforçam informações que também precisam existir em texto.',
    ],
    glossary: [
      {
        term: 'Quadro-chave',
        definition: 'Ponto da linha do tempo de uma animação com valores definidos.',
      },
      {
        term: 'Interpolação',
        definition: 'Cálculo dos valores intermediários entre dois quadros-chave.',
      },
      {
        term: '`role="status"`',
        definition:
          'Papel ARIA de uma região cujo conteúdo, quando muda, é anunciado sem interromper a pessoa.',
      },
    ],
    nextStep:
      'A próxima aula detalha como controlar uma animação: duração, atraso, repetição, direção, estado final e pausa, inclusive pelo JavaScript.',
    selfCheck: [
      {
        question: 'Qual é o equivalente de `from` em `@keyframes`?',
        answer: '`0%`.',
      },
      {
        question: 'Um efeito de `:hover` de A para B pede transição ou animação?',
        answer: 'Transição.',
      },
      {
        question: 'Se `100%` for omitido, onde a animação termina?',
        answer: 'No valor que o elemento teria sem a animação.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '@keyframes',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@keyframes`,
      },
      {
        title: 'Using CSS animations',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Animations/Using`,
      },
      {
        title: 'Animations',
        source: 'web.dev, Learn CSS (em inglês)',
        url: 'https://web.dev/learn/css/animations',
      },
    ],
  },

  'controle-de-animacoes-duracao-atraso-e-repeticao': {
    introduction: [
      'Uma animação não é só a sequência de quadros: é também **como** ela é tocada. Quanto tempo dura, quando começa, quantas vezes se repete, em que direção, que estilo fica antes e depois, e se pode ser pausada. Erros nessas escolhas produzem efeitos clássicos: o elemento que "pisca" antes de entrar, a animação que volta ao início ao terminar, o atalho que troca duração e atraso.',
      'Nesta aula você vai controlar cada uma dessas propriedades, prever o resultado do atalho `animation` e inspecionar e controlar animações pelo JavaScript com `getAnimations()`.',
    ],
    objectives: [
      'Controlar duração, atraso, repetição, direção e função de tempo de uma animação',
      'Prever o estilo do elemento antes, durante e depois da animação com `animation-fill-mode`',
      'Diagnosticar erros no atalho `animation`, como a troca entre duração e atraso',
      'Aplicar `getAnimations()` e eventos de animação para inspecionar e controlar animações no JavaScript',
    ],
    priorKnowledge: [
      'Animações com `@keyframes` (aula 3.1).',
      'Funções de tempo de transições (CSS Intermediário, aula 4.1).',
      'Manipulação do DOM e eventos (JavaScript Intermediário, módulos 2 e 3).',
    ],
    body: [
      { type: 'heading', text: 'As propriedades de controle' },
      {
        type: 'code',
        sample: css(
          `
          .elemento {
            animation-name: entrar;
            animation-duration: 400ms;
            animation-timing-function: ease-out;
            animation-delay: 200ms;
            animation-iteration-count: 1;        /* número ou infinite */
            animation-direction: normal;         /* reverse, alternate, alternate-reverse */
            animation-fill-mode: both;           /* none, forwards, backwards, both */
            animation-play-state: running;       /* ou paused */
          }
          `,
        ),
        explanation: [
          '`animation-delay` negativo começa a animação **já no meio**: com `-200ms`, ela inicia como se tivesse começado 200 ms antes. É útil para defasar vários elementos de um mesmo indicador.',
          '`alternate` inverte a direção a cada repetição (ida e volta), evitando o salto do fim para o começo em animações contínuas.',
          'Uma repetição pode ser fracionária: `1.5` toca uma vez e meia.',
        ],
      },
      { type: 'heading', text: 'Antes e depois: `animation-fill-mode`' },
      {
        type: 'list',
        items: [
          '`none` (padrão): a animação só afeta o elemento enquanto roda. Durante o atraso, o elemento aparece no estilo normal; ao terminar, volta a ele.',
          '`backwards`: durante o atraso, aplica o primeiro quadro. Evita que um elemento que vai "entrar" apareça visível e depois suma para começar a animação.',
          '`forwards`: ao terminar, mantém o último quadro.',
          '`both`: as duas coisas. É o valor mais comum para animações de entrada com atraso.',
        ],
      },
      { type: 'heading', text: 'O atalho `animation`' },
      {
        type: 'code',
        sample: css(
          `
          .a { animation: entrar 400ms ease-out 200ms both; }
          /* nome, duração, função de tempo, atraso, preenchimento */

          .b { animation: girar 2s 1s; }
          /* primeiro tempo = duração (2s); segundo = atraso (1s) */

          .c { animation: pulsar 1s infinite alternate, entrar 300ms both; }
          /* várias animações separadas por vírgula */
          `,
        ),
        explanation: [
          'No atalho, a ordem dos valores é livre, com uma exceção: o **primeiro** tempo é sempre a duração, e o **segundo**, o atraso. Trocar a ordem dos tempos troca o significado.',
          'Valores omitidos voltam ao padrão. Se outra regra definiu `animation-delay` antes, um atalho posterior sem atraso o redefine para `0s`.',
          'Várias animações no mesmo elemento ficam em uma lista; cada propriedade individual também aceita uma lista, na mesma ordem.',
        ],
      },
      { type: 'heading', text: 'Funções de tempo além das curvas' },
      {
        type: 'code',
        sample: css(
          `
          /* Avança em 8 saltos: útil para sprites e relógios */
          .ponteiro { animation: girar 8s steps(8) infinite; }

          /* Curva definida por pontos, com efeito de "mola" */
          .modal { animation: entrar 500ms linear(0, 1.1 60%, 0.97 80%, 1); }
          `,
        ),
        explanation: [
          '`steps(n)` divide a animação em `n` saltos, sem interpolação entre eles.',
          '`linear()` com vários pontos aproxima curvas complexas, como saltos e molas, que `cubic-bezier()` não representa. Segundo o Baseline, `linear()` é amplamente disponível desde junho de 2026 (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'Animações no JavaScript' },
      {
        type: 'code',
        sample: js(
          `
          const [animacao] = elemento.getAnimations();
          animacao.pause();
          animacao.currentTime = 150;      // em milissegundos
          animacao.play();

          elemento.addEventListener('animationend', (evento) => {
            console.log(evento.animationName, 'terminou');
          });
          `,
        ),
        explanation: [
          '`getAnimations()` devolve as animações e transições ativas do elemento como objetos da Web Animations API, com estado (`playState`), tempo atual e temporização (`effect.getTiming()`).',
          '`pause()`, `play()`, `reverse()` e `finish()` controlam a reprodução, sem trocar classes.',
          'Os eventos `animationstart`, `animationiteration` e `animationend` permitem reagir às etapas, por exemplo, removendo um elemento só depois que a animação de saída terminou.',
        ],
      },
      {
        type: 'example',
        title: 'Inspecionando animações',
        text: 'Cole no laboratório (HTML).',
        sample: html(
          `
          <style>
            @keyframes entrar { from { opacity: 0; transform: translateY(8px); } }
            @keyframes girar { to { transform: rotate(1turn); } }
            .a { animation: entrar 400ms ease-out 200ms both; }
            .b { display: inline-block; animation: girar 1s linear infinite; }
            .c { display: inline-block; animation: girar 2s 1s; }
          </style>
          <p class="a" id="a">Entrada com atraso</p>
          <span class="b" id="b">↻</span>
          <span class="c" id="c">↻</span>

          <script>
            const descrever = (id) => document.getElementById(id).getAnimations().map((x) => {
              const t = x.effect.getTiming();
              return x.animationName + ' ' + x.playState + ' duração=' + t.duration + ' atraso=' + t.delay + ' preenchimento=' + t.fill;
            }).join('; ');

            console.log('a:', descrever('a'), '| opacidade agora:', getComputedStyle(document.getElementById('a')).opacity);
            console.log('c:', descrever('c'));
            document.getElementById('b').getAnimations()[0].pause();
            console.log('b:', descrever('b'));
            document.getElementById('a').addEventListener('animationend', (e) => {
              console.log('animationend:', e.animationName, 'após', Math.round(e.elapsedTime * 1000), 'ms de animação');
            });
          </script>
          `,
        ),
        explanation: [
          '`a`: `duração=400 atraso=200 preenchimento=both`, e a opacidade é `0` durante o atraso, porque `both` aplica o primeiro quadro antes de começar.',
          '`c`: `duração=2000 atraso=1000`. Os tempos foram lidos na ordem do atalho.',
          '`b`: `paused`. A rotação infinita foi pausada pelo JavaScript.',
          'Depois de cerca de 600 ms, `animationend: entrar após 400 ms de animação`: `elapsedTime` não conta o atraso.',
        ],
      },
      {
        type: 'comparison',
        title: 'Entrada em sequência de três cartões',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .cartao { animation: 200ms entrar 400ms ease-out; }
            .cartao:nth-child(2) { animation-delay: 100ms; }
          `,
            ),
            comment:
              'O atalho tem 200 ms como duração e 400 ms como atraso, o contrário do pretendido. Sem `fill-mode`, os cartões aparecem, somem e entram, um "piscar" visível durante o atraso.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .cartao { animation: entrar 400ms ease-out both; }
            .cartao:nth-child(2) { animation-delay: 100ms; }
            .cartao:nth-child(3) { animation-delay: 200ms; }
          `,
            ),
            comment:
              'Ordem correta dos tempos e `both` evita o piscar. Mas cada novo cartão exige uma nova regra, e uma lista dinâmica com 20 itens não funciona.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .cartao {
              animation: entrar 400ms ease-out both;
              animation-delay: calc(var(--ordem, 0) * 80ms);
            }
            /* HTML: <li class="cartao" style="--ordem: 2"> */
          `,
            ),
            comment:
              'O atraso vem de uma propriedade personalizada (aula 1.2), definida no HTML ou pelo script que monta a lista. Funciona para qualquer quantidade, e o intervalo entre itens fica em um único lugar.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Controlando um indicador com três pontos',
        text: 'Faça no laboratório.',
        steps: [
          'Crie três pontos com a mesma animação `pulsar` de 900 ms, infinita e `alternate`.',
          'Defase os pontos com atrasos negativos (0, −300 ms e −600 ms) e explique por que negativos, e não positivos.',
          'Acrescente um botão "Pausar" que alterne `animation-play-state` de todos os pontos pelo JavaScript, usando `getAnimations()`.',
          'Registre no console o `playState` de cada animação depois de cada clique.',
        ],
        expected:
          'Os pontos pulsam defasados desde o primeiro quadro. Com atrasos positivos, os dois últimos ficariam parados no início, esperando a sua vez; com negativos, cada um começa já em uma fase diferente. O botão alterna entre `paused` e `running` em todos os pontos, por exemplo com `document.getAnimations().forEach((a) => (pausado ? a.play() : a.pause()))`.',
        hint: '`document.getAnimations()` devolve as animações de todos os elementos da página.',
      },
    ],
    mistakes: [
      {
        title: 'Trocar duração e atraso no atalho',
        description:
          'No atalho `animation`, o primeiro tempo é sempre a duração. Escreva os tempos sempre na mesma ordem, ou use as propriedades individuais.',
      },
      {
        title: 'Esquecer `animation-fill-mode` em entradas com atraso',
        description:
          'Sem `backwards` ou `both`, o elemento aparece no estado final durante o atraso e "pisca" quando a animação começa.',
      },
      {
        title: 'Atalho que apaga configurações',
        description:
          'Um `animation` declarado depois de `animation-delay` redefine o atraso para zero. Declare as propriedades individuais depois do atalho.',
      },
    ],
    reflection: [
      {
        question: 'Por que atrasos negativos são úteis para indicadores contínuos?',
        answer:
          'Porque fazem cada elemento começar já em uma fase diferente da animação. Com atrasos positivos, os elementos ficariam parados no início até chegar a sua vez, e o efeito só ficaria correto depois do primeiro ciclo.',
      },
      {
        question: 'Que vantagem `getAnimations()` oferece em relação a trocar classes para pausar?',
        answer:
          'Ele dá acesso direto às animações em execução, com estado e tempo atual. É possível pausar, retomar, inverter ou posicionar uma animação em um instante preciso sem duplicar regras de CSS para cada estado.',
      },
    ],
    summary: [
      'Duração, atraso, repetição, direção, preenchimento e estado controlam a reprodução.',
      '`animation-fill-mode: both` evita o "piscar" em entradas com atraso e mantém o estado final.',
      'No atalho, o primeiro tempo é a duração e o segundo, o atraso.',
      '`steps()` e `linear()` ampliam as funções de tempo.',
      '`getAnimations()` e os eventos de animação permitem inspecionar e controlar animações pelo JavaScript.',
    ],
    glossary: [
      {
        term: 'Preenchimento (fill mode)',
        definition: 'Estilo aplicado pela animação antes de começar e depois de terminar.',
      },
      {
        term: 'Atraso negativo',
        definition: 'Atraso que faz a animação começar como se já estivesse em andamento.',
      },
      {
        term: 'Web Animations API',
        definition:
          'Interface do JavaScript que representa animações e transições como objetos controláveis.',
      },
    ],
    nextStep:
      'Para decidir o que animar, é preciso entender o trabalho que o navegador faz a cada quadro. A próxima aula apresenta as etapas de renderização: estilo, layout, pintura e composição.',
    selfCheck: [
      {
        question: 'Em `animation: girar 3s 1s`, qual é o atraso?',
        answer: '1 segundo.',
      },
      {
        question: 'Qual valor de `animation-fill-mode` mantém o último quadro ao terminar?',
        answer: '`forwards` (ou `both`).',
      },
      {
        question: 'Que método devolve as animações ativas de um elemento?',
        answer: '`elemento.getAnimations()`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'animation',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/animation`,
      },
      {
        title: 'animation-fill-mode',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/animation-fill-mode`,
      },
      {
        title: 'Element: getAnimations() method',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/Element/getAnimations`,
      },
      {
        title: '<easing-function>',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/easing-function`,
      },
    ],
  },

  'como-o-navegador-renderiza-layout-pintura-e-composicao': {
    introduction: [
      'Duas animações podem parecer iguais e ter custos muito diferentes: uma desliza suavemente em um celular simples, a outra engasga em um computador potente. A diferença está no trabalho que o navegador precisa refazer a cada quadro. Para escolher o que animar, e para entender por que certos códigos travam a página, é preciso conhecer as etapas pelas quais o navegador transforma HTML e CSS em pixels.',
      'Nesta aula você vai analisar o custo de uma mudança de estilo pelas etapas de estilo, layout, pintura e composição, medir o efeito de leituras de layout no meio de alterações e usar o painel de desempenho do DevTools para ver essas etapas em uma página real.',
    ],
    objectives: [
      'Descrever as etapas de renderização: JavaScript, estilo, layout, pintura e composição',
      'Analisar quais etapas uma mudança de estilo dispara, conforme a propriedade alterada',
      'Diagnosticar o layout forçado (layout thrashing) causado por leituras de medidas entre alterações',
      'Avaliar uma animação no painel Performance do DevTools a partir das etapas registradas',
    ],
    priorKnowledge: [
      'Box model e posicionamento (CSS Básico, módulo 4).',
      'Controle de animações (aula 3.2).',
      'Event loop e tarefas longas (JavaScript Avançado, módulo 3, recomendado).',
    ],
    body: [
      { type: 'heading', text: 'O caminho até os pixels' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**JavaScript**: código que altera o DOM ou os estilos (classes, `style`, animações da Web Animations API).',
          '**Estilo**: o navegador descobre quais regras se aplicam a cada elemento e calcula os valores finais.',
          '**Layout**: calcula tamanho e posição de cada caixa. Como as caixas dependem umas das outras, mudar a largura de um elemento pode mover dezenas de outros.',
          '**Pintura**: preenche os pixels de cada parte: texto, cores, bordas, sombras, imagens. A página pode ser pintada em várias camadas.',
          '**Composição**: junta as camadas na ordem certa e as exibe na tela. Mover ou tornar transparente uma camada já pintada é barato.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O web.dev chama essa sequência de *pixel pipeline*. Nem toda mudança percorre todas as etapas: o objetivo é que cada quadro de uma animação refaça o mínimo possível. Em uma tela de 60 Hz, há cerca de 16,7 ms entre quadros (1000 ÷ 60), e esse tempo é dividido com todo o restante do trabalho da página.',
      },
      { type: 'heading', text: 'Três caminhos possíveis' },
      {
        type: 'code',
        sample: css(
          `
          /* 1. Layout → pintura → composição */
          .a:hover { width: 320px; }        /* também: height, margin, padding, top, font-size */

          /* 2. Pintura → composição (sem layout) */
          .b:hover { background: #1d4ed8; } /* também: color, box-shadow, border-color */

          /* 3. Só composição */
          .c:hover { transform: translateX(8px); opacity: 0.8; }
          `,
        ),
        explanation: [
          'Propriedades de **geometria** mudam o layout: o navegador recalcula posições, repinta o que mudou e recompõe.',
          'Propriedades de **aparência** não mudam o tamanho das caixas: o layout é poupado, mas a área precisa ser repintada.',
          '`transform` e `opacity` podem ser resolvidos só na composição, quando o elemento está em uma camada própria: o navegador move ou mistura pixels já pintados. O web.dev afirma que, hoje, essas são as duas propriedades que o compositor consegue tratar sozinho.',
          'O custo exato varia por navegador e situação; o DevTools mostra o que realmente aconteceu.',
        ],
      },
      { type: 'heading', text: 'Layout forçado' },
      {
        type: 'paragraph',
        text: 'Normalmente, o navegador acumula as mudanças e calcula o layout uma vez, antes do próximo quadro. Mas, se o JavaScript **lê** uma medida (`offsetHeight`, `getBoundingClientRect()`, `clientWidth`) depois de **alterar** algo que afeta o layout, o navegador precisa calcular o layout imediatamente para responder com o valor correto. Repetido em um laço, isso vira *layout thrashing*: dezenas de cálculos de layout em um único quadro.',
      },
      {
        type: 'example',
        title: 'Medindo o custo de alterar e ler',
        text: 'Cole no laboratório (HTML). O script altera uma caixa 300 vezes e lê a altura da lista depois de cada alteração: primeiro mudando `width`, depois `transform`.',
        sample: html(
          `
          <div id="lista"></div>

          <script>
            const lista = document.getElementById('lista');
            for (let i = 0; i < 400; i++) {
              const p = document.createElement('p');
              p.textContent = 'Item ' + i + ' com algum texto para quebrar a linha';
              lista.append(p);
            }
            const caixa = document.createElement('div');
            caixa.style.cssText = 'height: 20px; background: #2563eb';
            lista.prepend(caixa);

            function medir(nome, alterar) {
              const inicio = performance.now();
              for (let i = 0; i < 300; i++) {
                alterar(i);
                void lista.offsetHeight; // leitura que exige o layout atualizado
              }
              console.log(nome, Math.round(performance.now() - inicio), 'ms');
            }

            medir('width + leitura:', (i) => { caixa.style.width = 100 + (i % 50) + 'px'; });
            medir('transform + leitura:', (i) => { caixa.style.transform = 'translateX(' + (i % 50) + 'px)'; });
          </script>
          `,
        ),
        explanation: [
          'Em um teste no laboratório, a versão com `width` levou entre 34 e 43 ms, e a versão com `transform`, entre 4 e 5 ms. Os números variam de máquina para máquina; a proporção é o que importa.',
          'Com `width`, cada leitura obriga um novo layout da página, com 400 parágrafos. Com `transform`, o layout não muda, e a leitura devolve o valor já calculado.',
          'A correção para o layout forçado é separar as fases: faça todas as leituras primeiro e todas as alterações depois.',
        ],
      },
      { type: 'heading', text: 'Vendo as etapas no DevTools' },
      {
        type: 'list',
        items: [
          'No painel **Performance**, grave alguns segundos enquanto a animação roda. A linha do tempo mostra blocos de **Recalculate Style**, **Layout**, **Paint** e composição em cada quadro, com a duração de cada um.',
          'No painel **Rendering** (menu de comandos, "Rendering"), ative **Paint flashing**: as áreas repintadas piscam em verde. Uma animação de `transform` bem feita não deveria pintar a cada quadro.',
          'A opção **Layer borders** mostra as bordas das camadas de composição.',
          'Avisos de **Forced reflow** na gravação apontam o trecho do JavaScript que provocou layout forçado.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'O laboratório roda em um iframe isolado dentro da página do DevMaster. Para gravações no painel Performance, prefira um arquivo HTML aberto diretamente no navegador: a gravação fica mais limpa e mostra só a sua página.',
      },
      {
        type: 'comparison',
        title: 'Movendo um aviso para dentro da tela',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
            let x = -300;
            const id = setInterval(() => {
              x += 10;
              aviso.style.left = x + 'px';
              if (aviso.getBoundingClientRect().left >= 0) clearInterval(id);
            }, 16);
          `,
            ),
            comment:
              'O intervalo não acompanha os quadros da tela, `left` exige layout a cada passo, e a leitura com `getBoundingClientRect()` força o layout imediatamente.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
            let x = -300;
            function passo() {
              x += 10;
              aviso.style.left = x + 'px';
              if (x < 0) requestAnimationFrame(passo);
            }
            requestAnimationFrame(passo);
          `,
            ),
            comment:
              '`requestAnimationFrame` sincroniza com os quadros e a condição não lê medidas, então não há layout forçado. Mas `left` continua exigindo layout e pintura em cada quadro.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            @keyframes entrar { from { transform: translateX(-100%); } }
            .aviso { animation: entrar 300ms ease-out; }
          `,
            ),
            comment:
              'Animação declarativa de `transform`: o navegador pode executá-la na etapa de composição, sem layout nem pintura por quadro, e sem código para manter.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Analisando uma animação no painel Performance',
        text: 'Faça no seu computador, com um arquivo HTML aberto diretamente no navegador.',
        steps: [
          'Crie dois quadrados com a mesma animação infinita de deslocamento: um usando `left` e outro usando `transform: translateX()`.',
          'Grave 3 segundos no painel Performance de cada versão, separadamente.',
          'Compare, nas duas gravações, a presença de **Layout** e **Paint** nos quadros e anote o tempo total de cada etapa no resumo.',
          'Ative **Paint flashing** e descreva o que pisca em cada versão.',
        ],
        expected:
          'A versão com `left` mostra Layout e Paint em praticamente todos os quadros, e o quadrado pisca em verde continuamente. A versão com `transform` mostra pouca ou nenhuma pintura durante a animação, com trabalho concentrado na composição. Registre os números observados: eles servem de evidência para a aula 3.4.',
        hint: 'Para tornar a diferença visível em um computador rápido, use a opção de reduzir a velocidade da CPU (CPU throttling) no painel Performance.',
      },
    ],
    mistakes: [
      {
        title: 'Ler medidas logo depois de alterar estilos, em laço',
        description:
          'Cada leitura força um layout. Agrupe as leituras antes e as alterações depois.',
      },
      {
        title: 'Animar com `setInterval`',
        description:
          'O intervalo não acompanha os quadros da tela. Use animações de CSS ou `requestAnimationFrame`.',
      },
      {
        title: 'Supor o custo em vez de medir',
        description:
          'As regras gerais ajudam, mas o painel Performance mostra o que de fato acontece naquela página e naquele navegador.',
      },
    ],
    reflection: [
      {
        question: 'Por que mudar a largura de um elemento pode afetar elementos distantes?',
        answer:
          'Porque o layout é interdependente: a largura de uma caixa muda as quebras de linha do texto dentro dela e a sua altura, o que desloca os elementos seguintes e pode alterar o tamanho dos ancestrais. O navegador precisa recalcular toda a área afetada.',
      },
      {
        question:
          'Por que ler `offsetHeight` dentro de um laço de alterações deixa o código lento?',
        answer:
          'Porque o navegador precisa devolver o valor atualizado, então calcula o layout na hora, a cada volta do laço, em vez de uma única vez antes do próximo quadro.',
      },
    ],
    summary: [
      'Renderizar envolve JavaScript, estilo, layout, pintura e composição.',
      'Geometria dispara layout; aparência dispara pintura; `transform` e `opacity` podem ficar só na composição.',
      'Ler medidas depois de alterar estilos força o layout imediato; em laço, isso é layout thrashing.',
      'O painel Performance e o Paint flashing mostram as etapas reais de cada quadro.',
    ],
    glossary: [
      {
        term: 'Layout',
        definition: 'Etapa que calcula o tamanho e a posição de cada caixa.',
      },
      {
        term: 'Pintura',
        definition: 'Etapa que preenche os pixels de texto, cores, bordas, sombras e imagens.',
      },
      {
        term: 'Composição',
        definition: 'Etapa que junta as camadas já pintadas e as exibe na tela.',
      },
      {
        term: 'Layout forçado',
        definition:
          'Cálculo de layout imediato causado por uma leitura de medida após uma alteração.',
      },
    ],
    nextStep:
      'Com as etapas em mente, a próxima aula avalia quais propriedades animar e quando promover um elemento a uma camada própria com `will-change`.',
    selfCheck: [
      {
        question: 'Mudar `background-color` dispara layout?',
        answer: 'Não; dispara pintura e composição.',
      },
      {
        question: 'Quais propriedades podem ser animadas só na composição?',
        answer: '`transform` e `opacity`.',
      },
      {
        question: 'O que é layout thrashing?',
        answer:
          'Vários cálculos de layout forçados no mesmo quadro, por leituras de medidas intercaladas com alterações.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Rendering performance',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/rendering-performance',
      },
      {
        title: 'Avoid large, complex layouts and layout thrashing',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing',
      },
      {
        title: 'Analyze runtime performance',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/devtools/performance',
      },
      {
        title: 'How browsers work',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Performance/Guides/How_browsers_work`,
      },
    ],
  },

  'propriedades-seguras-para-animar-e-will-change': {
    introduction: [
      'A aula anterior mostrou que `transform` e `opacity` podem ser animadas apenas na etapa de composição. Na prática, isso levanta perguntas: como animar o tamanho de algo sem animar `width`? E a altura de um painel que abre? Quando vale promover um elemento a uma camada própria, e quando isso piora o desempenho?',
      'Nesta aula você vai reescrever animações comuns com propriedades de composição, animar a abertura de um painel de altura variável e avaliar o uso de `will-change`, uma propriedade que a própria MDN descreve como último recurso.',
    ],
    objectives: [
      'Reescrever animações de geometria com `transform` e `opacity`',
      'Avaliar quando usar `will-change`, considerando memória e número de camadas',
      'Aplicar a técnica de `grid-template-rows` para animar a abertura de conteúdo de altura variável',
      'Justificar a escolha da propriedade animada com medições do painel Performance',
    ],
    priorKnowledge: [
      'Etapas de renderização (aula 3.3).',
      'Transformações 2D (CSS Intermediário, aula 4.3).',
      'CSS Grid e a unidade `fr` (CSS Intermediário, aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'Equivalências com `transform` e `opacity`' },
      {
        type: 'list',
        items: [
          '**Mover**: `left`, `top` ou `margin` → `transform: translate()`.',
          '**Crescer ou encolher**: `width` e `height` → `transform: scale()`, quando distorcer o conteúdo durante o movimento é aceitável (ícones, fundos, barras).',
          '**Aparecer e sumir**: `visibility` ou `display` alternados → `opacity`, combinada com uma mudança de estado no fim.',
          '**Barra de progresso**: `width` → `transform: scaleX()` com `transform-origin: left`.',
          '**Sombra que cresce**: animar `box-shadow` exige pintura a cada quadro; uma alternativa é um pseudo-elemento com a sombra final, revelado com `opacity`.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          .progresso__barra {
            transform-origin: left;
            transform: scaleX(var(--progresso, 0));
            transition: transform 300ms ease-out;
          }

          .cartao { position: relative; }
          .cartao::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: inherit;
            box-shadow: 0 12px 24px rgb(0 0 0 / 0.2);
            opacity: 0;
            transition: opacity 200ms;
          }
          .cartao:hover::after { opacity: 1; }
          `,
        ),
        explanation: [
          'A barra recebe a fração de 0 a 1 (`--progresso: 0.6`) e é escalada horizontalmente a partir da esquerda: nenhuma caixa muda de tamanho para o layout.',
          'A sombra é pintada uma vez no pseudo-elemento; a animação só muda a opacidade.',
          '`scale()` distorce o conteúdo: textos escalados ficam esticados. Para componentes com texto, anime o fundo, um pseudo-elemento ou a opacidade, e não o próprio texto.',
        ],
      },
      { type: 'heading', text: 'Abrindo um painel de altura variável' },
      {
        type: 'paragraph',
        text: 'Não é possível fazer uma transição de `height: 0` para `height: auto`: `auto` não é um valor numérico que possa ser interpolado. Os contornos antigos (`max-height` com um valor grande) produzem tempos errados. Uma técnica atual anima as **trilhas do grid**: `grid-template-rows` vai de `0fr` a `1fr`, e o navegador calcula a altura real do conteúdo.',
      },
      {
        type: 'code',
        sample: css(
          `
          .sanfona__painel {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 250ms ease-out;
          }
          .sanfona__painel > div { overflow: hidden; }
          .sanfona__botao[aria-expanded='true'] + .sanfona__painel {
            grid-template-rows: 1fr;
          }
          `,
        ),
        explanation: [
          'A transição de `grid-template-rows` é interpolada pelo navegador; segundo o Baseline, a animação de propriedades de grid é amplamente disponível desde abril de 2025 (consulta em 09/12/2026).',
          'O filho direto precisa de `overflow: hidden` para que o conteúdo não apareça fora da trilha enquanto ela cresce.',
          'Essa técnica **anima layout**: a cada quadro, o conteúdo abaixo do painel se move. É aceitável em interações curtas, iniciadas pela pessoa, mas não para animações contínuas.',
          'O estado vem de `aria-expanded`, como na aula 2.2. O conteúdo fechado continua no DOM: use `inert` ou `hidden` ao fim da transição se ele tiver elementos focáveis.',
        ],
      },
      { type: 'heading', text: '`will-change`: último recurso' },
      {
        type: 'code',
        sample: css(
          `
          /* Promoção pontual, durante a interação */
          .gaveta--abrindo { will-change: transform; }

          /* NÃO faça isto */
          * { will-change: transform, opacity; }
          `,
        ),
        explanation: [
          '`will-change` avisa ao navegador que uma propriedade vai mudar, permitindo que ele prepare uma camada própria com antecedência e evite um atraso no início da animação.',
          'Cada camada ocupa memória (os pixels ficam guardados) e precisa ser gerenciada na composição. O web.dev alerta que criar camadas demais prejudica o desempenho.',
          'A MDN recomenda usar `will-change` como **último recurso**, para tratar problemas de desempenho que já existem, e não para antecipar problemas. Use-o pouco, de preferência adicionado pouco antes da animação e removido depois.',
          'Antes de acrescentar `will-change`, grave a animação no painel Performance: se não houver atraso no início nem pintura por quadro, ele não traz benefício.',
        ],
      },
      {
        type: 'example',
        title: 'Sanfona com altura automática',
        text: 'Cole no laboratório (HTML). O script mede a altura do painel durante a transição.',
        sample: html(
          `
          <style>
            .sanfona__painel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 1s linear; }
            .sanfona__painel > div { overflow: hidden; }
            .sanfona__botao[aria-expanded='true'] + .sanfona__painel { grid-template-rows: 1fr; }
          </style>
          <button class="sanfona__botao" type="button" aria-expanded="false" aria-controls="detalhes">Detalhes do curso</button>
          <div class="sanfona__painel" id="detalhes">
            <div>
              <p>24 aulas em 5 módulos.</p>
              <p>Projeto final com rubrica.</p>
              <p>Certificado de conclusão.</p>
            </div>
          </div>

          <script>
            const botao = document.querySelector('.sanfona__botao');
            const painel = document.getElementById('detalhes');
            botao.addEventListener('click', () => {
              const aberto = botao.getAttribute('aria-expanded') === 'true';
              botao.setAttribute('aria-expanded', String(!aberto));
              console.log('início:', painel.offsetHeight, 'px');
              setTimeout(() => console.log('metade:', painel.offsetHeight, 'px'), 500);
              setTimeout(() => console.log('fim:', painel.offsetHeight, 'px'), 1100);
            });
          </script>
          `,
        ),
        explanation: [
          'Ao clicar, o console mostra a altura crescendo de `0 px` até a altura real do conteúdo, passando por cerca da metade dela em 500 ms (a transição é linear de propósito, para facilitar a leitura).',
          'Nenhuma altura foi escrita no CSS: adicionar um quarto parágrafo não exige mudar nada.',
          'A duração de 1 s é só para observar; em uma interface, 200 a 300 ms bastam.',
        ],
      },
      {
        type: 'comparison',
        title: 'Barra de progresso do curso',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .progresso__barra { width: 0; transition: width 300ms; }
            /* o script altera style.width a cada atualização */
          `,
            ),
            comment:
              'Funciona, mas cada atualização percorre layout, pintura e composição. Em uma lista com dezenas de barras atualizadas juntas, o custo se soma.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .progresso__barra {
              transform-origin: left;
              transform: scaleX(var(--progresso, 0));
              transition: transform 300ms;
              will-change: transform;
            }
          `,
            ),
            comment:
              'A animação fica na composição. Mas `will-change` permanente em cada barra mantém uma camada para cada uma, mesmo paradas: dezenas de barras viram dezenas de camadas ocupando memória.',
          },
          {
            verdict: 'melhor',
            sample: html(
              `
            <div class="progresso" role="progressbar" aria-label="Progresso do curso"
                 aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
              <div class="progresso__barra" style="--progresso: 0.6"></div>
            </div>
          `,
            ),
            comment:
              'Mesma animação com `scaleX`, sem `will-change` permanente: ele só seria acrescentado, durante as atualizações, se o painel Performance mostrasse um problema. E o valor também existe para a acessibilidade, com o papel e os atributos de uma barra de progresso, ou com um `<progress>` estilizado (HTML Avançado, aula 3.4).',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reescrevendo animações caras',
        text: 'Faça no laboratório e confirme com o painel Performance no seu computador.',
        sample: css(
          `
          .menu { left: -280px; transition: left 300ms; }
          .menu--aberto { left: 0; }

          .botao:hover { box-shadow: 0 8px 16px rgb(0 0 0 / 0.25); transition: box-shadow 200ms; }

          .aviso { height: 0; overflow: hidden; transition: height 300ms; }
          .aviso--visivel { height: 120px; }
          `,
        ),
        steps: [
          'Reescreva o menu com `transform`.',
          'Reescreva a sombra do botão com um pseudo-elemento e `opacity`.',
          'Reescreva o aviso com a técnica de `grid-template-rows`, sem altura fixa.',
          'Decida se algum dos três precisa de `will-change` e justifique com o que você observar no painel Performance.',
        ],
        expected:
          'Menu: `transform: translateX(-100%)` fechado e `translateX(0)` aberto. Botão: `::after` com a sombra final e transição de `opacity`. Aviso: `grid-template-rows` de `0fr` a `1fr`, com o filho em `overflow: hidden`, funcionando para qualquer altura de texto. Em geral, nenhum precisa de `will-change`: se as gravações mostrarem as transições de `transform` e `opacity` sem pintura por quadro e sem atraso no início, não há problema a resolver. O aviso continua animando layout, o que é aceitável por ser curto e iniciado pela interação.',
        hint: 'Para esconder o menu sem saber a largura, use porcentagem em `translateX`: ela é relativa ao próprio elemento.',
      },
    ],
    mistakes: [
      {
        title: '`will-change` em muitos elementos',
        description:
          'Cada camada ocupa memória. Use apenas para problemas medidos, de preferência só durante a interação.',
      },
      {
        title: 'Escalar componentes com texto',
        description:
          '`scale()` estica o texto durante a animação. Anime o fundo, um pseudo-elemento ou a opacidade.',
      },
      {
        title: 'Transição com `max-height` enorme',
        description:
          'Com `max-height: 1000px` para um conteúdo de 100 px, a maior parte da duração passa "abrindo" um espaço vazio, e o tempo percebido fica errado. Use `grid-template-rows`.',
      },
    ],
    reflection: [
      {
        question: 'Por que mais camadas não significam, necessariamente, mais desempenho?',
        answer:
          'Porque cada camada guarda os seus pixels na memória e precisa ser gerenciada na composição. Em excesso, o custo de memória e de composição supera o ganho de não repintar, especialmente em dispositivos modestos.',
      },
      {
        question:
          'Animar `grid-template-rows` contradiz a regra de animar só `transform` e `opacity`?',
        answer:
          'É uma exceção consciente. A técnica anima layout, mas resolve um problema que `transform` não resolve: abrir espaço para conteúdo de altura variável, empurrando o que vem abaixo. É aceitável em interações curtas e pontuais, e não em animações contínuas.',
      },
    ],
    summary: [
      'Prefira `transform` e `opacity`: mover com `translate`, crescer com `scale`, aparecer com `opacity`.',
      'Sombras e efeitos caros podem ser pintados uma vez em pseudo-elementos e revelados com `opacity`.',
      '`grid-template-rows` de `0fr` a `1fr` anima a abertura de conteúdo de altura variável.',
      '`will-change` é último recurso, para problemas medidos, e não deve ser aplicado em massa.',
    ],
    glossary: [
      {
        term: 'Camada de composição',
        definition:
          'Parte da página pintada separadamente, que pode ser movida ou misturada sem repintura.',
      },
      {
        term: '`will-change`',
        definition: 'Propriedade que avisa ao navegador que uma propriedade vai mudar.',
      },
      {
        term: '`transform-origin`',
        definition: 'Ponto de referência a partir do qual uma transformação é aplicada.',
      },
    ],
    nextStep:
      'Animações rápidas também precisam ser confortáveis e seguras. A última aula do módulo trata de animações acessíveis: pausa, movimento reduzido e limites de piscadas.',
    selfCheck: [
      {
        question: 'Como mover um elemento sem disparar layout?',
        answer: 'Com `transform: translate()`.',
      },
      {
        question: 'Por que `height: auto` não pode ser animado diretamente?',
        answer: 'Porque `auto` não é um valor numérico que possa ser interpolado.',
      },
      {
        question: 'Segundo a MDN, quando usar `will-change`?',
        answer: 'Como último recurso, para problemas de desempenho que já existem.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Stick to compositor-only properties and manage layer count',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count',
      },
      {
        title: 'will-change',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/will-change`,
      },
      {
        title: 'How to create high-performance CSS animations',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/animations-guide',
      },
    ],
  },

  'animacoes-acessiveis': {
    introduction: [
      'No CSS Intermediário (aula 4.4) você reduziu o movimento de transições com a media feature `prefers-reduced-motion`. Esta aula vai além. Animações contínuas, carrosséis automáticos, fundos animados e efeitos de paralaxe podem impedir a leitura, distrair pessoas com déficit de atenção e provocar tontura, náusea e enxaqueca em pessoas com distúrbios vestibulares. Piscadas rápidas podem provocar crises em pessoas com epilepsia fotossensível.',
      'Você vai aplicar os critérios da WCAG sobre movimento, projetar controles de pausa para animações longas e decidir o que fazer com cada animação quando a pessoa prefere menos movimento: remover, reduzir ou substituir.',
    ],
    objectives: [
      'Avaliar animações segundo os critérios 2.2.2, 2.3.1 e 2.3.3 da WCAG',
      'Projetar um controle de pausa para animações automáticas que duram mais de cinco segundos',
      'Decidir, para cada animação, entre remover, reduzir ou substituir o movimento com `prefers-reduced-motion`',
      'Construir uma estratégia de movimento reduzido sem perder informações transmitidas pela animação',
    ],
    priorKnowledge: [
      '`prefers-reduced-motion` em transições (CSS Intermediário, aula 4.4).',
      'Controle de animações e `getAnimations()` (aula 3.2).',
      'Princípios da WCAG (HTML Avançado, aula 1.1, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'O que a WCAG exige' },
      {
        type: 'list',
        items: [
          '**2.2.2 Pausar, parar, ocultar (nível A)**: conteúdo em movimento, que pisca ou rola, que começa automaticamente, dura mais de cinco segundos e é apresentado junto com outro conteúdo precisa de um mecanismo para pausar, parar ou ocultar. Exemplos: carrosséis automáticos, letreiros, fundos animados.',
          '**2.3.1 Três flashes ou abaixo do limite (nível A)**: nada pode piscar mais de três vezes em qualquer período de um segundo, salvo se os flashes ficarem abaixo dos limites definidos.',
          '**2.3.3 Animação a partir de interações (nível AAA)**: animações de movimento disparadas por interação podem ser desativadas, exceto quando essenciais. O documento de entendimento do critério cita o paralaxe como exemplo frequente de animação não essencial.',
          'O 2.3.3 é de nível AAA, mas atendê-lo é simples com `prefers-reduced-motion`, e a pessoa afetada não sabe em que nível o site está.',
        ],
      },
      { type: 'heading', text: 'Remover, reduzir ou substituir' },
      {
        type: 'paragraph',
        text: '`prefers-reduced-motion: reduce` não significa "sem animação nenhuma". Significa evitar **movimento** que possa causar desconforto. Para cada animação, pergunte o que ela comunica e escolha uma estratégia:',
      },
      {
        type: 'code',
        sample: css(
          `
          @media (prefers-reduced-motion: reduce) {
            /* Remover: decoração sem informação */
            .fundo-animado { animation: none; }

            /* Substituir: entrada com deslocamento vira só esmaecimento */
            .cartao { animation-name: esmaecer; }

            /* Reduzir: indicador de carregamento mais lento */
            .carregando__icone { animation-duration: 2.4s; }

            /* Paralaxe e rolagem suave: desativar */
            html { scroll-behavior: auto; }
          }

          @keyframes esmaecer { from { opacity: 0; } }
          `,
        ),
        explanation: [
          '**Remover**: animações puramente decorativas não fazem falta.',
          '**Substituir**: mudanças de opacidade, sem deslocamento, preservam a indicação de que algo mudou sem movimento pela tela.',
          '**Reduzir**: um indicador de carregamento precisa continuar indicando atividade; mais lento e menor, ele continua útil.',
          'Regras gerais como `* { animation: none !important; }` resolvem rápido, mas apagam também indicadores que comunicam estado e podem deixar elementos presos no primeiro quadro.',
        ],
      },
      { type: 'heading', text: 'Começando sem movimento' },
      {
        type: 'code',
        sample: css(
          `
          .destaque { opacity: 1; }

          @media (prefers-reduced-motion: no-preference) {
            .destaque { animation: flutuar 6s ease-in-out infinite alternate; }
          }
          `,
        ),
        explanation: [
          'A animação só é aplicada quando a pessoa **não** indicou preferência por menos movimento. Navegadores que não reconhecem a media feature ficam sem a animação, o lado seguro.',
          'Essa inversão torna impossível esquecer de desativar uma animação nova: ela precisa ser incluída no bloco para existir.',
        ],
      },
      { type: 'heading', text: 'Um controle de pausa' },
      {
        type: 'paragraph',
        text: 'A preferência do sistema não substitui o critério 2.2.2. Muitas pessoas não sabem que essa configuração existe, e a necessidade pode ser momentânea: ler um texto ao lado de um destaque animado. Animações automáticas longas precisam de um botão visível de pausa.',
      },
      {
        type: 'example',
        title: 'Faixa animada com botão de pausa',
        text: 'Cole no laboratório (HTML). O botão pausa todas as animações da faixa, e a escolha também respeita a preferência do sistema.',
        sample: html(
          `
          <style>
            @keyframes deslizar { to { transform: translateX(-50%); } }
            .faixa { overflow: hidden; border: 1px solid #94a3b8; }
            .faixa__trilho { display: flex; gap: 32px; width: max-content; animation: deslizar 20s linear infinite; }
            .faixa[data-pausada] .faixa__trilho { animation-play-state: paused; }
            @media (prefers-reduced-motion: reduce) {
              .faixa__trilho { animation: none; flex-wrap: wrap; width: auto; }
            }
          </style>
          <section class="faixa" aria-label="Novidades">
            <button type="button" class="faixa__pausa" aria-pressed="false">Pausar animação</button>
            <div class="faixa__trilho">
              <p>Novo curso de CSS Avançado</p>
              <p>Projeto de biblioteca de componentes</p>
              <p>Laboratório com testes automáticos</p>
            </div>
          </section>

          <script>
            const faixa = document.querySelector('.faixa');
            const botao = document.querySelector('.faixa__pausa');
            const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
            console.log('movimento reduzido no sistema?', reduzir.matches);
            botao.addEventListener('click', () => {
              const pausar = botao.getAttribute('aria-pressed') !== 'true';
              faixa.toggleAttribute('data-pausada', pausar);
              botao.setAttribute('aria-pressed', String(pausar));
              const [animacao] = faixa.querySelector('.faixa__trilho').getAnimations();
              console.log('estado da animação:', animacao ? animacao.playState : 'sem animação');
            });
          </script>
          `,
        ),
        explanation: [
          'O console mostra a preferência do sistema e, a cada clique, `paused` ou `running`.',
          'O botão vem antes do conteúdo animado, é um `<button>` acessível por teclado e usa `aria-pressed` para comunicar o estado (o mesmo padrão do botão de tema da aula 1.4).',
          'Com movimento reduzido, a faixa deixa de deslizar e mostra todos os itens: nenhuma informação fica escondida fora da área visível.',
        ],
      },
      {
        type: 'comparison',
        title: 'Carrossel de depoimentos',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .depoimentos__trilho { animation: passar 12s linear infinite; }
          `,
            ),
            comment:
              'Começa sozinho, dura indefinidamente e não pode ser pausado: viola o critério 2.2.2 (nível A). Quem lê devagar perde o texto no meio, e o movimento contínuo atrapalha a leitura do resto da página.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .depoimentos__trilho { animation: passar 12s linear infinite; }
            @media (prefers-reduced-motion: reduce) {
              .depoimentos__trilho { animation: none; }
            }
          `,
            ),
            comment:
              'Respeita a preferência do sistema. Mas quem não configurou a preferência continua sem forma de pausar, o que ainda não atende ao 2.2.2.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            @media (prefers-reduced-motion: no-preference) {
              .depoimentos__trilho { animation: passar 12s linear infinite; }
            }
            .depoimentos[data-pausado] .depoimentos__trilho,
            .depoimentos:hover .depoimentos__trilho,
            .depoimentos:focus-within .depoimentos__trilho {
              animation-play-state: paused;
            }
            /* + botão "Pausar" visível antes do carrossel */
          `,
            ),
            comment:
              'Sem movimento por padrão para quem prefere menos movimento, botão de pausa para todos e pausa automática enquanto a pessoa aponta ou navega por teclado dentro do carrossel. Melhor ainda: perguntar se o carrossel automático é necessário, ou se uma lista estática atende.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Auditoria de movimento',
        text: 'Escolha uma página com animações (sua ou de um site público) e, para os passos 3 e 4, use o laboratório.',
        steps: [
          'Liste cada animação da página, indicando se começa sozinha, quanto dura e se é disparada por interação.',
          'Para cada uma, indique o critério da WCAG relacionado e se ele é atendido.',
          'Escolha, para cada animação, remover, reduzir ou substituir com movimento reduzido, e justifique.',
          'Implemente a estratégia e o controle de pausa para a animação automática mais longa e teste com a emulação de `prefers-reduced-motion` do DevTools (painel Rendering).',
        ],
        expected:
          'Uma tabela com animação, comportamento, critério e decisão. Animações automáticas com mais de 5 segundos ganham controle de pausa (2.2.2); decorações são removidas com movimento reduzido; indicadores de estado são reduzidos ou substituídos por mudanças de opacidade. Com a emulação ativada, nada se desloca pela tela, e nenhuma informação desaparece.',
        hint: 'O painel Rendering do DevTools tem a opção "Emulate CSS media feature prefers-reduced-motion".',
      },
    ],
    mistakes: [
      {
        title: 'Achar que `prefers-reduced-motion` atende ao 2.2.2',
        description:
          'A preferência ajuda quem a configurou. O critério exige um mecanismo de pausa disponível para todos.',
      },
      {
        title: 'Desativar tudo com uma regra global',
        description:
          '`animation: none !important` em todos os elementos também remove indicadores de estado e pode deixar elementos no primeiro quadro, invisíveis. Decida animação por animação.',
      },
      {
        title: 'Esconder conteúdo atrás do movimento',
        description:
          'Carrosséis e letreiros que só mostram um item por vez escondem informação quando param. A versão parada deve mostrar todo o conteúdo ou oferecer navegação.',
      },
    ],
    reflection: [
      {
        question:
          'Por que substituir um deslocamento por esmaecimento é melhor do que remover a animação?',
        answer:
          'Porque a animação muitas vezes comunica algo: que um item novo entrou, que um painel abriu. A mudança de opacidade preserva essa informação sem movimento pela tela, que é o que causa desconforto a pessoas com distúrbios vestibulares.',
      },
      {
        question:
          'Por que aplicar animações dentro de `prefers-reduced-motion: no-preference` é mais seguro?',
        answer:
          'Porque o estado padrão passa a ser sem movimento. Uma animação nova só existe se for colocada no bloco, então não há como esquecer de desativá-la, e navegadores sem suporte à media feature ficam sem a animação.',
      },
    ],
    summary: [
      'WCAG 2.2.2 (A): animações automáticas com mais de 5 s precisam de pausa; 2.3.1 (A): no máximo três flashes por segundo; 2.3.3 (AAA): movimento por interação pode ser desativado.',
      'Com movimento reduzido, remova decorações, reduza indicadores e substitua deslocamentos por opacidade.',
      'Aplicar animações dentro de `prefers-reduced-motion: no-preference` torna o padrão seguro.',
      'Um botão de pausa visível atende quem não configurou a preferência.',
    ],
    glossary: [
      {
        term: 'Distúrbio vestibular',
        definition:
          'Condição do ouvido interno que afeta o equilíbrio e pode ser agravada por movimento na tela.',
      },
      {
        term: 'Paralaxe',
        definition:
          'Efeito em que camadas da página se movem em velocidades diferentes durante a rolagem.',
      },
      {
        term: 'Flash',
        definition:
          'Par de mudanças opostas de luminância, que pode provocar crises em pessoas com epilepsia fotossensível.',
      },
    ],
    nextStep:
      'O módulo 4 traz os recursos modernos da linguagem: container queries, unidades de contêiner, `:has()`, `:is()`, `:where()` e o aninhamento nativo.',
    selfCheck: [
      {
        question: 'Quando o critério 2.2.2 exige um mecanismo de pausa?',
        answer:
          'Para conteúdo em movimento que começa automaticamente, dura mais de cinco segundos e é apresentado junto com outro conteúdo.',
      },
      {
        question: 'Qual é o nível do critério 2.3.3?',
        answer: 'AAA.',
      },
      {
        question:
          'Que estratégia é adequada para um indicador de carregamento com movimento reduzido?',
        answer: 'Reduzir ou substituir o movimento, sem removê-lo, porque ele comunica um estado.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Understanding Success Criterion 2.2.2: Pause, Stop, Hide',
        source: 'W3C WAI (em inglês)',
        url: `${WCAG}/pause-stop-hide.html`,
      },
      {
        title: 'Understanding Success Criterion 2.3.3: Animation from Interactions',
        source: 'W3C WAI (em inglês)',
        url: `${WCAG}/animation-from-interactions.html`,
      },
      {
        title: 'Understanding Success Criterion 2.3.1: Three Flashes or Below Threshold',
        source: 'W3C WAI (em inglês)',
        url: `${WCAG}/three-flashes-or-below-threshold.html`,
      },
      {
        title: 'prefers-reduced-motion',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion`,
      },
    ],
  },
};
