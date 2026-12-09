import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Avançado — Módulo 5: Compatibilidade, robustez e desempenho

export const MODULE_5: CourseLessonContent = {
  'supports-e-baseline-decidindo-o-que-usar-em-producao': {
    introduction: [
      'Ao longo do curso você usou recursos de idades muito diferentes: propriedades personalizadas, disponíveis há quase uma década, e `light-dark()`, que só se tornou amplamente disponível em novembro de 2026. Em um projeto real, a pergunta "posso usar isto?" aparece toda semana, e respostas como "funciona no meu navegador" ou "ainda é muito novo" não são critérios.',
      'Nesta aula você vai usar o **Baseline**, uma classificação mantida pela comunidade dos navegadores, para decidir quando adotar um recurso, e o `@supports` para escrever recuos que mantêm a página utilizável onde o recurso falta. É o aprimoramento progressivo do HTML Avançado (aula 5.3) aplicado ao CSS.',
    ],
    objectives: [
      'Interpretar o status Baseline de um recurso (recentemente ou amplamente disponível) e a data em que foi alcançado',
      'Decidir se um recurso pode ser adotado em um projeto a partir do Baseline e do público do projeto',
      'Aplicar `@supports` com propriedades, valores e seletores para escrever recuos',
      'Construir estilos em camadas de aprimoramento, em que a versão sem o recurso continua utilizável',
    ],
    priorKnowledge: [
      'Recursos modernos do módulo 4 (container queries, `:has()`, aninhamento).',
      '`light-dark()` e `@property` (aulas 1.4 e 1.1).',
      'Aprimoramento progressivo (HTML Avançado, aula 5.3, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'O que é o Baseline' },
      {
        type: 'paragraph',
        text: 'O Baseline indica se um recurso da plataforma web funciona em um conjunto de navegadores principais (as versões para computador e celular do Chrome, do Edge, do Firefox e do Safari). Segundo o web.dev, ele tem duas etapas:',
      },
      {
        type: 'list',
        items: [
          '**Recentemente disponível** (*Newly available*): o recurso funciona em todos os navegadores principais. A data em que isso aconteceu é registrada, e o recurso passa a fazer parte do "Baseline" daquele ano.',
          '**Amplamente disponível** (*Widely available*): passaram-se 30 meses desde a data anterior. O web.dev afirma que, nessa etapa, a maioria dos sites pode usar o recurso sem se preocupar com suporte.',
          'Recursos fora do Baseline (*Limited availability*) ainda faltam em pelo menos um navegador principal.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Os selos do Baseline aparecem nas páginas da MDN e são calculados a partir de dados públicos de compatibilidade. Como os status mudam com o tempo, toda afirmação de suporte deve ter uma data de consulta. Neste curso, os status foram consultados em 09/12/2026.',
      },
      {
        type: 'code',
        sample: css(
          `
          /* Status consultados em 09/12/2026 */
          /* Amplamente disponíveis: */
          /*   @layer (desde 09/2024), container queries (08/2025), */
          /*   :has() e aninhamento (06/2026), light-dark() (11/2026) */
          /* Recentemente disponíveis: */
          /*   @property (desde 07/2024), content-visibility (09/2025) */
          /* Fora do Baseline: */
          /*   widows e orphans, que ainda faltam em um navegador principal */
          `,
          'Exemplos de status de recursos usados neste curso',
        ),
        explanation: [
          'Um recurso amplamente disponível pode ser usado diretamente na maioria dos projetos.',
          'Um recurso recentemente disponível funciona nas versões atuais de todos os navegadores principais, mas pessoas com navegadores desatualizados podem não tê-lo: avalie o público e escreva um recuo.',
          'Um recurso fora do Baseline pode ser usado como aprimoramento, desde que a página funcione sem ele.',
        ],
      },
      { type: 'heading', text: 'Decidindo com o público em mente' },
      {
        type: 'list',
        items: [
          'Um sistema interno de uma empresa, com navegadores atualizados automaticamente, pode adotar recursos recentemente disponíveis com tranquilidade.',
          'Um serviço público, usado em computadores antigos de bibliotecas e em celulares sem atualizações, deve ser mais conservador, ou garantir recuos para tudo o que for recente.',
          'Dados de acesso do próprio site (quais navegadores e versões os visitantes usam) refinam a decisão.',
          'O custo da falha importa: um efeito decorativo ausente é aceitável; um formulário que não funciona, não.',
        ],
      },
      { type: 'heading', text: '`@supports`: testando antes de usar' },
      {
        type: 'code',
        sample: css(
          `
          /* Propriedade e valor */
          @supports (content-visibility: auto) {
            .secao { content-visibility: auto; contain-intrinsic-size: auto 600px; }
          }

          /* Seletor */
          @supports selector(:has(> img)) {
            .cartao:has(> img) { grid-template-rows: auto 1fr; }
          }

          /* Negação, combinação e função */
          @supports not (color: light-dark(white, black)) {
            :root[data-tema='escuro'] { --cor-fundo: #080d18; --cor-texto: #f8fafc; }
          }
          @supports (container-type: inline-size) and (width: 1cqi) {
            .titulo { font-size: clamp(1rem, 0.6rem + 3cqi, 1.75rem); }
          }
          `,
        ),
        explanation: [
          '`@supports (propriedade: valor)` aplica o bloco se o navegador entende aquela declaração. Teste o **valor** que você vai usar, e não só a propriedade: `display: grid` e `display: contents` são valores diferentes da mesma propriedade.',
          '`selector()` testa se o navegador entende um seletor.',
          '`not`, `and` e `or` combinam condições. O bloco com `not` é o recuo explícito para navegadores sem o recurso.',
          'O próprio `@supports` é amplamente disponível há muitos anos: o recuo funciona inclusive em navegadores antigos.',
        ],
      },
      { type: 'heading', text: 'Recuo implícito: a cascata como aliada' },
      {
        type: 'code',
        sample: css(
          `
          .titulo {
            font-size: 1.5rem;                              /* todos */
            font-size: clamp(1.25rem, 1rem + 2cqi, 2rem);   /* quem entende cqi */
          }

          .botao {
            background: #2563eb;
            background: light-dark(#2563eb, #60a5fa);
          }
          `,
        ),
        explanation: [
          'Um navegador que não entende um valor **descarta a declaração** e mantém a anterior. Declarar primeiro o valor simples e depois o moderno é o recuo mais curto possível.',
          'Isso só funciona para valores: um seletor desconhecido em uma lista comum descarta a regra inteira (aula 4.4), e uma regra `@` desconhecida é ignorada por completo.',
          'Cuidado com `var()`: uma declaração com variável é aceita na leitura e só falha no cálculo (aula 1.2). Nesse caso, a declaração anterior **não** é usada como recuo.',
        ],
      },
      {
        type: 'example',
        title: 'Detectando recursos no laboratório',
        text: 'Cole no laboratório (HTML). `CSS.supports()` é o equivalente do `@supports` no JavaScript.',
        sample: html(
          `
          <style>
            .aviso { padding: 8px; border: 2px solid #94a3b8; }
            @supports selector(:has(a)) {
              .aviso:has(a) { border-color: #2563eb; }
            }
          </style>
          <p class="aviso" id="aviso">Veja a <a href="#notas">nota da aula</a>.</p>

          <script>
            const testes = [
              ['container-type: inline-size', CSS.supports('container-type', 'inline-size')],
              ['color: light-dark(...)', CSS.supports('color', 'light-dark(white, black)')],
              ['content-visibility: auto', CSS.supports('content-visibility', 'auto')],
              ['selector(:has(a))', CSS.supports('selector(:has(a))')],
              ['propriedade inventada', CSS.supports('cor-magica', 'azul')],
            ];
            for (const [recurso, suportado] of testes) console.log(recurso + ':', suportado);
            console.log('borda do aviso:', getComputedStyle(document.getElementById('aviso')).borderTopColor);
          </script>
          `,
        ),
        explanation: [
          'No Chromium usado pelo laboratório, os quatro recursos reais aparecem como `true`, e a propriedade inventada como `false`.',
          'A borda fica azul (`rgb(37, 99, 235)`): o bloco `@supports selector(:has(a))` foi aplicado.',
          'O resultado depende do navegador de quem executa. O teste é feito em tempo de execução, e não por uma lista de navegadores.',
        ],
      },
      {
        type: 'comparison',
        title: 'Adotando container queries em um cartão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .cartao { display: none; }
            @container (min-width: 30rem) {
              .cartao { display: grid; grid-template-columns: 12rem 1fr; }
            }
          `,
            ),
            comment:
              'O cartão só aparece se o navegador entender container queries: onde o recurso falta, o conteúdo desaparece. O aprimoramento virou requisito.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .cartao { display: grid; }
            @media (min-width: 48rem) {
              .cartao { grid-template-columns: 12rem 1fr; }
            }
          `,
            ),
            comment:
              'Funciona em qualquer navegador, mas abre mão do recurso que resolve o problema dos cartões em espaços estreitos (aula 4.1), mesmo ele sendo amplamente disponível.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .cartao { display: grid; }  /* uma coluna: funciona em qualquer lugar */
            .cartao-envoltorio { container-type: inline-size; }
            @container (min-width: 30rem) {
              .cartao { grid-template-columns: 12rem 1fr; }
            }
          `,
            ),
            comment:
              'A versão base, com uma coluna, é utilizável em qualquer navegador; onde há suporte, o cartão se adapta ao contêiner. Como o recurso é amplamente disponível, o recuo raramente será visto, mas a página nunca depende dele.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Relatório de adoção de recursos',
        text: 'Use as páginas da MDN (o selo Baseline no topo de cada página) e registre a data da consulta.',
        steps: [
          'Escolha cinco recursos deste curso e registre, para cada um, o status Baseline e a data.',
          'Para um projeto público com visitantes de celulares antigos, decida quais podem ser usados diretamente e quais precisam de recuo.',
          'Escreva o recuo de um recurso recentemente disponível usando `@supports not`.',
          'Escreva o recuo de um valor novo usando a cascata (duas declarações) e explique por que isso não funcionaria com `var()`.',
        ],
        expected:
          'Uma tabela com recurso, status, data e decisão. Recursos amplamente disponíveis são usados diretamente; recursos recentemente disponíveis, como `@property` e `content-visibility`, recebem recuo ou ficam restritos a melhorias que não fazem falta. O recuo pela cascata depende de o navegador descartar o valor que não entende na leitura; com `var()`, a declaração é aceita e falha só no cálculo, sem voltar à anterior.',
        hint: 'O selo Baseline da MDN informa o status e, quando o recurso é Baseline, desde quando.',
      },
    ],
    mistakes: [
      {
        title: 'Decidir pelo próprio navegador',
        description:
          'O fato de funcionar no seu computador não diz nada sobre o público. Consulte o Baseline e os dados de acesso do projeto.',
      },
      {
        title: 'Afirmar suporte sem data',
        description:
          'O status muda com o tempo. Registre quando a consulta foi feita, como neste curso.',
      },
      {
        title: 'Testar a propriedade em vez do valor',
        description:
          '`@supports (display: grid)` não garante `display: grid-lanes` ou outro valor novo. Teste exatamente o que vai usar.',
      },
      {
        title: 'Recuo que esconde conteúdo',
        description:
          'A versão sem o recurso deve ser mais simples, nunca vazia. Comece pelo que funciona em qualquer lugar e acrescente.',
      },
    ],
    reflection: [
      {
        question: 'Por que o Baseline distingue "recentemente" de "amplamente" disponível?',
        answer:
          'Porque um recurso que acabou de chegar ao último navegador principal ainda não está nos aparelhos de quem não atualiza o navegador com frequência. Os 30 meses dão tempo para que as versões com o recurso se espalhem.',
      },
      {
        question: 'Quando o recuo pela cascata (duas declarações) não funciona?',
        answer:
          'Quando o navegador aceita a segunda declaração na leitura, como ocorre com valores que contêm `var()`, ou quando o recurso novo é um seletor ou uma regra `@`, e não um valor. Nesses casos, use `@supports`.',
      },
    ],
    summary: [
      'Baseline: "recentemente disponível" quando todos os navegadores principais suportam; "amplamente disponível" 30 meses depois.',
      'Decida considerando o status, a data da consulta, o público e o custo da falha.',
      '`@supports` testa propriedades com valores, seletores (`selector()`) e combinações com `not`, `and` e `or`.',
      'Declarar o valor simples antes do moderno cria um recuo pela cascata, exceto com `var()`.',
      'A versão sem o recurso deve continuar utilizável.',
    ],
    glossary: [
      {
        term: 'Baseline',
        definition:
          'Classificação que indica se um recurso funciona em todos os navegadores principais e desde quando.',
      },
      {
        term: 'Recuo (fallback)',
        definition: 'Estilo usado quando o navegador não suporta um recurso.',
      },
      {
        term: '`@supports`',
        definition:
          'Regra condicional que aplica estilos quando o navegador suporta uma declaração ou um seletor.',
      },
    ],
    nextStep:
      'A próxima aula trata de outro tipo de adaptação: quando a pessoa substitui as cores da página pelas do sistema, no modo de cores forçadas.',
    selfCheck: [
      {
        question:
          'Quanto tempo depois de "recentemente disponível" um recurso passa a "amplamente disponível"?',
        answer: '30 meses.',
      },
      {
        question: 'Como testar o suporte a um seletor com `@supports`?',
        answer: 'Com `@supports selector(...)`.',
      },
      {
        question: 'Qual é o equivalente de `@supports` no JavaScript?',
        answer: '`CSS.supports()`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Baseline',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/baseline',
      },
      {
        title: 'Baseline (compatibility)',
        source: 'MDN Web Docs, glossário (em inglês)',
        url: `${MDN}/Glossary/Baseline/Compatibility`,
      },
      {
        title: '@supports',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@supports`,
      },
    ],
  },

  'cores-forcadas-e-alto-contraste': {
    introduction: [
      'Algumas pessoas não usam as cores escolhidas pelo site. No Windows, o recurso de **temas de contraste** substitui todas as cores por uma paleta pequena, definida pela pessoa: por exemplo, texto amarelo sobre fundo preto. Pessoas com baixa visão, sensibilidade à luz ou dificuldades de leitura usam esse modo para conseguir ler. Os navegadores representam isso como **modo de cores forçadas**.',
      'Nesse modo, o navegador ignora boa parte das cores do autor, e componentes que dependiam de sombras, fundos ou cores para mostrar bordas, foco e estado podem ficar invisíveis. Nesta aula você vai prever o que muda no modo de cores forçadas, corrigir componentes com cores do sistema e diferenciar esse modo da preferência por mais contraste.',
    ],
    objectives: [
      'Prever quais estilos o navegador substitui ou remove no modo de cores forçadas',
      'Diagnosticar componentes que perdem bordas, foco ou estado nesse modo',
      'Aplicar `@media (forced-colors: active)` e cores do sistema para corrigir componentes, usando `forced-color-adjust` com moderação',
      'Diferenciar `forced-colors` de `prefers-contrast` e decidir como responder a cada uma',
    ],
    priorKnowledge: [
      'Temas com tokens e `color-scheme` (aula 1.4).',
      'Contraste e WCAG 1.4.3 e 1.4.11 (HTML Avançado, aula 1.1, recomendada).',
      'Estados a partir de atributos ARIA (aula 2.2).',
    ],
    body: [
      { type: 'heading', text: 'O que o navegador faz' },
      {
        type: 'paragraph',
        text: 'Segundo a especificação CSS Color Adjustment, no modo de cores forçadas o navegador substitui as cores do autor pelas da paleta do sistema em propriedades como `color`, `background-color`, `border-color` e `outline-color`. Além disso, `box-shadow` e `text-shadow` passam a valer `none`, e `background-image` também, a menos que contenha uma imagem por `url()`. Imagens e ícones em SVG embutido não são recoloridos da mesma forma.',
      },
      {
        type: 'code',
        sample: css(
          `
          .botao {
            color: #ffffff;
            background: #2563eb;
            border: 2px solid transparent;
            box-shadow: 0 0 0 3px #93c5fd;
          }
          `,
        ),
        explanation: [
          'Testado no Chromium com cores forçadas emuladas: o texto, o fundo e a borda receberam cores do sistema, e a sombra virou `none`.',
          'A borda **transparente** ficou visível, com a cor do texto do sistema. Esse é um truque útil: uma borda ou um contorno transparente não aparece normalmente, mas desenha o limite do componente no modo de cores forçadas.',
          'Se o limite do botão dependesse só da sombra ou de um fundo diferente do da página, ele desapareceria.',
        ],
      },
      { type: 'heading', text: 'Cores do sistema' },
      {
        type: 'code',
        sample: css(
          `
          @media (forced-colors: active) {
            .cartao { border: 1px solid CanvasText; }
            .aba[aria-selected='true'] { background: Highlight; color: HighlightText; }
            .botao:disabled { color: GrayText; border-color: GrayText; }
            .icone { fill: currentColor; }
          }
          `,
        ),
        explanation: [
          'Cores do sistema são palavras-chave que correspondem à paleta escolhida: `Canvas` (fundo) e `CanvasText` (texto), `LinkText`, `ButtonFace` e `ButtonText`, `Highlight` e `HighlightText` (seleção), `GrayText` (desativado), entre outras.',
          'Use-as para devolver o significado que se perdeu: a aba selecionada volta a se destacar com as cores de seleção da pessoa.',
          '`fill: currentColor` faz ícones SVG acompanharem a cor do texto, que é forçada.',
          'Segundo o Baseline, `forced-colors` e `forced-color-adjust` são amplamente disponíveis desde março de 2025 (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: '`forced-color-adjust: none` com cuidado' },
      {
        type: 'paragraph',
        text: '`forced-color-adjust: none` impede o navegador de forçar as cores daquele elemento. Ele existe para casos em que a cor **é** o conteúdo: amostras de cor em uma loja, uma paleta em um editor, um gráfico em que a legenda depende das cores. Usá-lo para "preservar o visual da marca" desfaz justamente a adaptação de que a pessoa precisa.',
      },
      { type: 'heading', text: '`prefers-contrast`' },
      {
        type: 'list',
        items: [
          '`prefers-contrast: more` indica que a pessoa pediu mais contraste ao sistema, mas o navegador **não** substituiu as cores: o autor decide como responder, por exemplo escurecendo textos secundários e engrossando bordas.',
          '`prefers-contrast: less` indica preferência por menos contraste.',
          'No modo de cores forçadas, `prefers-contrast` pode corresponder a `more` ou `less`, conforme a paleta, ou a `custom`. Teste `forced-colors` para o modo forçado e `prefers-contrast` para ajustes no seu próprio tema.',
          'Segundo o Baseline, `prefers-contrast` é amplamente disponível desde novembro de 2024 (consulta em 09/12/2026).',
        ],
      },
      {
        type: 'example',
        title: 'Cores do sistema no laboratório',
        text: 'Cole no laboratório (HTML). O script mostra a que cores as palavras-chave do sistema correspondem neste momento. Depois, ative a emulação de cores forçadas no DevTools (painel Rendering, "Emulate CSS media feature forced-colors") e execute de novo.',
        sample: html(
          `
          <style>
            .amostra { padding: 4px 8px; border: 2px solid transparent; }
            .canvas { background: Canvas; color: CanvasText; }
            .destaque { background: Highlight; color: HighlightText; }
            .desativado { color: GrayText; }
          </style>
          <p class="amostra canvas" id="canvas">Canvas e CanvasText</p>
          <p class="amostra destaque" id="destaque">Highlight e HighlightText</p>
          <p class="amostra desativado" id="desativado">GrayText</p>

          <script>
            console.log('cores forçadas ativas?', matchMedia('(forced-colors: active)').matches);
            console.log('mais contraste?', matchMedia('(prefers-contrast: more)').matches);
            for (const id of ['canvas', 'destaque', 'desativado']) {
              const estilo = getComputedStyle(document.getElementById(id));
              console.log(id + ':', estilo.color, 'sobre', estilo.backgroundColor, '| borda:', estilo.borderTopColor);
            }
          </script>
          `,
        ),
        explanation: [
          'Sem cores forçadas, as palavras-chave correspondem às cores padrão do navegador (por exemplo, fundo branco e texto preto), e a borda transparente aparece como `rgba(0, 0, 0, 0)`.',
          'O laboratório roda em um iframe dentro do DevMaster: a emulação ativada no DevTools vale também para ele. Com cores forçadas, a borda passa a ter a cor do texto, e as cores mudam para as da paleta emulada.',
          'O laboratório não consegue ativar o modo sozinho: é uma configuração do sistema ou do DevTools.',
        ],
      },
      {
        type: 'comparison',
        title: 'Indicador de foco de um botão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .botao:focus-visible {
              outline: none;
              box-shadow: 0 0 0 3px #93c5fd;
            }
          `,
            ),
            comment:
              'Em cores forçadas, `box-shadow` vira `none`, e o contorno foi removido: o foco fica invisível para quem mais precisa dele (critério 2.4.7).',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .botao:focus-visible { outline: none; box-shadow: 0 0 0 3px #93c5fd; }
            @media (forced-colors: active) {
              .botao:focus-visible { outline: 3px solid Highlight; }
            }
          `,
            ),
            comment:
              'Corrige o modo forçado com uma regra específica. Mas é uma segunda regra para manter, e é fácil esquecê-la no próximo componente.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .botao:focus-visible {
              outline: 3px solid transparent;
              outline-offset: 2px;
              box-shadow: 0 0 0 3px #93c5fd;
            }
          `,
            ),
            comment:
              'Fora do modo forçado, o contorno transparente não aparece e a sombra desenha o foco. No modo forçado, a sombra some, e o contorno ganha a cor do sistema. Uma única regra serve aos dois casos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Auditoria em cores forçadas',
        text: 'Faça no laboratório, com a emulação do DevTools.',
        sample: html(
          `
          <style>
            .abas { display: flex; gap: 4px; }
            .aba { border: 0; padding: 8px 12px; background: #e2e8f0; }
            .aba[aria-selected='true'] { background: #2563eb; color: white; }
            .cartao { padding: 16px; box-shadow: 0 2px 8px rgb(0 0 0 / 0.2); }
            .check { width: 20px; height: 20px; background: url("data:image/svg+xml,...") ; }
          </style>
          `,
        ),
        steps: [
          'Monte abas, um cartão e um botão com foco, e ative a emulação de cores forçadas.',
          'Registre o que desapareceu: limites, estado selecionado, foco.',
          'Corrija cada problema com bordas ou contornos transparentes, ou com uma regra `@media (forced-colors: active)` usando cores do sistema.',
          'Acrescente uma amostra de cor de produto e decida se ela deve usar `forced-color-adjust: none`.',
        ],
        expected:
          'Sem correções, o cartão perde o limite (a sombra some) e a aba selecionada fica igual às outras (o fundo azul é substituído). Correções: `border: 1px solid transparent` no cartão; `.aba[aria-selected="true"]` com `Highlight` e `HighlightText` no modo forçado, ou uma borda inferior que marque a aba; contorno transparente no foco. A amostra de cor é um caso legítimo de `forced-color-adjust: none`, porque a cor é a informação, e deve ter também o nome da cor em texto.',
        hint: 'Para cada elemento, pergunte: o que mostra o limite e o estado dele? Se for só cor de fundo ou sombra, ele vai sumir.',
      },
    ],
    mistakes: [
      {
        title: 'Desenhar limites e foco só com sombras',
        description:
          '`box-shadow` vira `none` em cores forçadas. Acrescente uma borda ou um contorno transparente.',
      },
      {
        title: 'Usar `forced-color-adjust: none` para manter a marca',
        description:
          'Isso desfaz a adaptação de que a pessoa precisa. Reserve-o para quando a cor é o próprio conteúdo.',
      },
      {
        title: 'Indicar estado só pela cor de fundo',
        description:
          'A aba selecionada, o item ativo ou o campo com erro precisam de outro sinal, como borda, ícone ou texto, que sobreviva à troca de cores.',
      },
    ],
    reflection: [
      {
        question: 'Por que uma borda transparente é útil se ela não aparece?',
        answer:
          'Porque ela não aparece apenas nas cores do autor. No modo de cores forçadas, o navegador substitui a cor da borda pela do sistema, e ela passa a desenhar o limite do componente, que antes dependia de fundo ou sombra.',
      },
      {
        question:
          'Qual é a diferença de responsabilidade entre `forced-colors` e `prefers-contrast: more`?',
        answer:
          'Com `forced-colors`, o navegador já trocou as cores, e o autor só garante que nada importante se perca. Com `prefers-contrast: more`, as cores continuam sendo do autor, que precisa responder ao pedido aumentando o contraste do próprio tema.',
      },
    ],
    summary: [
      'No modo de cores forçadas, as cores do autor são substituídas pela paleta do sistema, e sombras e gradientes viram `none`.',
      'Bordas e contornos transparentes tornam-se visíveis nesse modo, desenhando limites e foco.',
      'Cores do sistema (`Canvas`, `CanvasText`, `Highlight`...) devolvem significado a estados.',
      '`forced-color-adjust: none` é para quando a cor é o conteúdo.',
      '`prefers-contrast` pede ajustes ao tema do autor; `forced-colors` indica cores já substituídas.',
    ],
    glossary: [
      {
        term: 'Modo de cores forçadas',
        definition:
          'Modo em que o navegador substitui as cores da página por uma paleta escolhida pela pessoa.',
      },
      {
        term: 'Cor do sistema',
        definition:
          'Palavra-chave do CSS, como `CanvasText`, que corresponde a uma cor da paleta do sistema.',
      },
      {
        term: '`forced-color-adjust`',
        definition: 'Propriedade que permite ou impede a substituição de cores em um elemento.',
      },
    ],
    nextStep:
      'A próxima aula trata do desempenho do próprio CSS: como fazer páginas longas renderizarem mais rápido e o primeiro conteúdo aparecer antes.',
    selfCheck: [
      {
        question: 'O que acontece com `box-shadow` no modo de cores forçadas?',
        answer: 'Passa a valer `none`.',
      },
      {
        question: 'Que media feature detecta o modo de cores forçadas?',
        answer: '`forced-colors: active`.',
      },
      {
        question: 'Quando `forced-color-adjust: none` é adequado?',
        answer: 'Quando a cor é o próprio conteúdo, como uma amostra de cor.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'forced-colors',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/forced-colors`,
      },
      {
        title: 'CSS Color Adjustment Module Level 1',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/css-color-adjust-1/',
      },
      {
        title: '<system-color>',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/system-color`,
      },
      {
        title: 'prefers-contrast',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/prefers-contrast`,
      },
    ],
  },

  'desempenho-de-css-contain-content-visibility-e-css-critico': {
    introduction: [
      'O módulo 3 tratou do custo de animar. Mas o CSS também pesa antes de qualquer animação: folhas de estilo bloqueiam a primeira renderização da página, e páginas longas, com centenas de seções, gastam tempo calculando o layout de conteúdo que ninguém está vendo. No HTML Avançado (módulo 2) você mediu o carregamento com o Lighthouse; agora o foco é a parte do CSS nessas medidas.',
      'Nesta aula você vai avaliar três técnicas: `contain`, que isola o trabalho de um componente; `content-visibility`, que adia a renderização do que está fora da tela; e o CSS crítico, que antecipa a primeira exibição. Para cada uma, você vai medir o efeito antes de adotar.',
    ],
    objectives: [
      'Explicar por que folhas de estilo bloqueiam a renderização e o que o CSS crítico muda',
      'Aplicar `contain` e `content-visibility: auto` com `contain-intrinsic-size` em listas e páginas longas',
      'Avaliar os efeitos colaterais de cada técnica, como saltos de rolagem e cache perdido',
      'Analisar medições antes e depois de uma otimização para decidir se ela vale a pena',
    ],
    priorKnowledge: [
      'Etapas de renderização (aula 3.3).',
      'Organização e entrega de arquivos de estilo (aula 2.3).',
      'Medição com o Lighthouse e Web Vitals (HTML Avançado, aula 2.5, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'CSS bloqueia a renderização' },
      {
        type: 'paragraph',
        text: 'O navegador não exibe a página enquanto não tiver baixado e lido as folhas de estilo do `<head>`: mostrar o HTML sem estilo e depois "pular" para a versão estilizada seria pior. O web.dev chama esses arquivos de recursos que **bloqueiam a renderização**. Quanto maior o CSS e mais lenta a rede, mais tempo a tela fica em branco, o que afeta medidas como o First Contentful Paint e o LCP.',
      },
      { type: 'heading', text: 'CSS crítico' },
      {
        type: 'code',
        sample: html(
          `
          <head>
            <style>
              /* CSS crítico: só o necessário para o conteúdo visível sem rolar */
              :root { --cor-fundo: #fff; --cor-texto: #0f172a; }
              body { margin: 0; font-family: system-ui, sans-serif; }
              .cabecalho { ... } .destaque { ... }
            </style>
            <link rel="preload" href="/estilos/principal.css" as="style">
            <link rel="stylesheet" href="/estilos/principal.css" media="print" id="css-completo">
            <script src="/js/ativar-css.js" defer></script>
          </head>
          `,
        ),
        explanation: [
          'O **CSS crítico** é o mínimo necessário para o conteúdo visível sem rolar a página. Ele vai embutido no HTML e permite a primeira exibição sem esperar outro arquivo.',
          'O restante é carregado sem bloquear: com `media="print"`, a folha é baixada, mas não bloqueia a exibição na tela; um pequeno script troca `media` para `all` quando o arquivo chega.',
          'O web.dev mostra a mesma ideia com um atributo `onload` no `<link>`. Em páginas com uma CSP sem `unsafe-inline` (HTML Avançado, aula 5.1), atributos de evento são bloqueados, por isso o exemplo usa um script externo.',
          'O web.dev recomenda manter o conteúdo da primeira dobra abaixo de cerca de 14 KB comprimidos, o que cabe na primeira ida e volta da conexão, e lembra que o CSS embutido não fica em cache para as próximas páginas: use a técnica com moderação.',
        ],
      },
      { type: 'heading', text: '`contain`: isolando o trabalho' },
      {
        type: 'code',
        sample: css(
          `
          .widget-noticias {
            contain: content; /* layout + paint + style */
          }
          `,
        ),
        explanation: [
          '`contain: layout` garante que nada dentro do elemento afeta o layout do lado de fora: o navegador pode recalcular só aquela área quando algo muda dentro dela.',
          '`contain: paint` faz o conteúdo não ser pintado fora dos limites do elemento (como um `overflow: hidden`) e permite pular a pintura quando ele está fora da tela.',
          '`contain: size` faz o tamanho não depender do conteúdo, por isso exige um tamanho definido. `content` combina layout, pintura e estilo, sem `size`, e é o valor mais seguro.',
          'As container queries (aula 4.1) usam esse mesmo mecanismo: `container-type: inline-size` aplica contenção.',
        ],
      },
      { type: 'heading', text: '`content-visibility: auto`' },
      {
        type: 'code',
        sample: css(
          `
          .artigo__secao {
            content-visibility: auto;
            contain-intrinsic-size: auto 600px;
          }
          `,
        ),
        explanation: [
          'Com `auto`, o navegador aplica contenção e, enquanto o elemento não for relevante (longe da área visível), **pula** o layout e a pintura do seu conteúdo. A renderização acontece quando a pessoa se aproxima dele durante a rolagem.',
          'Segundo a MDN, diferente de `hidden`, o conteúdo pulado com `auto` continua disponível para a busca na página e a navegação por Tab, e pode ser focado e selecionado normalmente.',
          '`contain-intrinsic-size` reserva uma altura estimada para a seção ainda não renderizada. Sem ele, cada seção pulada teria altura zero, e a barra de rolagem saltaria à medida que as seções fossem renderizadas. Com `auto`, o navegador lembra a altura real depois da primeira renderização.',
          'Segundo o Baseline, `content-visibility` é recentemente disponível, desde setembro de 2025 (consulta em 09/12/2026). Como o navegador sem suporte simplesmente renderiza tudo, ele é um aprimoramento seguro.',
        ],
      },
      {
        type: 'example',
        title: 'Medindo `content-visibility` em uma página longa',
        text: 'Cole no laboratório (HTML). O script cria 1 500 seções em dois contêineres, um com `content-visibility: auto`, e mede o tempo até o layout estar pronto.',
        sample: html(
          `
          <style>
            .otimizado .secao { content-visibility: auto; contain-intrinsic-size: auto 120px; }
          </style>
          <div id="comum"></div>
          <div id="otimizado" class="otimizado"></div>

          <script>
            function montar(alvo) {
              const fragmento = document.createDocumentFragment();
              for (let i = 0; i < 1500; i++) {
                const secao = document.createElement('section');
                secao.className = 'secao';
                secao.innerHTML = '<h2>Seção ' + i + '</h2><p>' + 'Texto de exemplo com várias palavras. '.repeat(20) + '</p>';
                fragmento.append(secao);
              }
              const inicio = performance.now();
              alvo.append(fragmento);
              void alvo.offsetHeight; // força o layout para medir
              return Math.round(performance.now() - inicio);
            }

            console.log('com content-visibility: auto:', montar(document.getElementById('otimizado')), 'ms');
            console.log('sem content-visibility:', montar(document.getElementById('comum')), 'ms');
            const ultima = document.querySelector('#otimizado .secao:last-child');
            console.log('altura reservada para uma seção fora da tela:', ultima.offsetHeight, 'px');
          </script>
          `,
        ),
        explanation: [
          'Em testes no laboratório, a versão otimizada levou entre 5 e 15 ms, e a comum, entre 95 e 150 ms. Os números variam por máquina; a diferença de ordem de grandeza é o que importa.',
          'A última seção, fora da tela, ocupa `120 px`: a altura estimada de `contain-intrinsic-size`, que mantém a barra de rolagem estável.',
          'O ganho aparece porque a maior parte do conteúdo está fora da tela. Em uma página curta, quase tudo é relevante desde o início, e a técnica não muda nada.',
        ],
      },
      {
        type: 'comparison',
        title: 'Uma página de documentação com 200 seções',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .secao { content-visibility: hidden; }
            /* o script troca para visible quando a seção entra na tela */
          `,
            ),
            comment:
              'Com `hidden`, o conteúdo fica indisponível para a busca na página e para a navegação por teclado, como em `display: none`. Quem procura um termo com Ctrl+F não o encontra, e o script ainda precisa ser mantido.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .secao { content-visibility: auto; }
          `,
            ),
            comment:
              'O navegador pula a renderização do que está longe, e a busca e o Tab continuam funcionando. Mas, sem tamanho estimado, as seções puladas têm altura zero, e a barra de rolagem salta enquanto a pessoa rola.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .secao {
              content-visibility: auto;
              contain-intrinsic-size: auto 600px;
            }
          `,
            ),
            comment:
              'Mesmo ganho, com uma altura estimada próxima da real e lembrada depois da primeira renderização. Confirme o efeito no painel Performance antes e depois, e observe se a rolagem continua estável.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Otimização medida',
        text: 'Use o exemplo no laboratório para os passos 1 e 2 e um projeto seu, aberto diretamente no navegador, para os passos 3 e 4.',
        steps: [
          'Varie o número de seções (100, 500 e 1 500) e registre os tempos com e sem `content-visibility`.',
          'Retire `contain-intrinsic-size` e observe a altura das seções fora da tela.',
          'No seu projeto, identifique o CSS necessário para a primeira dobra e estime o tamanho dele.',
          'Rode o Lighthouse antes e depois de embutir o CSS crítico e compare o First Contentful Paint.',
        ],
        expected:
          'Com poucas seções, a diferença é pequena; ela cresce com o número de seções fora da tela. Sem `contain-intrinsic-size`, as seções fora da tela têm altura `0 px`. No projeto, a medição do Lighthouse mostra se o CSS crítico antecipou a primeira exibição; se não mudar, a técnica não compensa a perda de cache.',
        hint: 'Faça cada medição mais de uma vez: a primeira execução costuma ser mais lenta.',
      },
    ],
    mistakes: [
      {
        title: 'Otimizar sem medir',
        description:
          'Cada técnica tem custos. Sem medições antes e depois, não há como saber se o ganho existe naquela página.',
      },
      {
        title: '`content-visibility` sem tamanho estimado',
        description:
          'Seções puladas ficam com altura zero, e a rolagem salta. Use `contain-intrinsic-size: auto <altura>`.',
      },
      {
        title: 'Embutir todo o CSS no HTML',
        description: 'O CSS embutido não fica em cache e aumenta cada página. Embuta só o crítico.',
      },
      {
        title: '`contain: size` sem tamanho definido',
        description:
          'O elemento deixa de crescer com o conteúdo e pode ficar com altura zero. Prefira `contain: content`.',
      },
    ],
    reflection: [
      {
        question: 'Por que o navegador espera o CSS antes de exibir a página?',
        answer:
          'Para não mostrar o conteúdo sem estilo e depois redesenhá-lo, o que causaria um salto visual. O preço é que, enquanto o CSS não chega, a tela fica em branco, e por isso o tamanho e a forma de entrega do CSS afetam a primeira exibição.',
      },
      {
        question:
          'Por que `content-visibility: auto` é mais seguro do que esconder seções com JavaScript?',
        answer:
          'Porque o conteúdo continua no documento para a busca na página, a navegação por teclado e a seleção. Só o trabalho de layout e de pintura é adiado; esconder com `display: none` ou `hidden` remove o conteúdo dessas funções.',
      },
    ],
    summary: [
      'Folhas de estilo no `<head>` bloqueiam a renderização; o CSS crítico embutido antecipa a primeira exibição.',
      'Carregue o restante sem bloquear e lembre que o CSS embutido não fica em cache.',
      '`contain` isola o trabalho de layout e de pintura de um componente; `content` é o valor mais seguro.',
      '`content-visibility: auto` com `contain-intrinsic-size` adia a renderização do que está fora da tela, mantendo busca e teclado.',
      'Toda otimização deve ser medida antes e depois.',
    ],
    glossary: [
      {
        term: 'Recurso que bloqueia a renderização',
        definition: 'Arquivo que o navegador precisa processar antes de exibir a página.',
      },
      {
        term: 'CSS crítico',
        definition: 'Estilos mínimos para o conteúdo visível sem rolar, embutidos no HTML.',
      },
      {
        term: 'Contenção',
        definition:
          'Isolamento declarado com `contain`, que limita o alcance do trabalho de renderização.',
      },
      {
        term: '`contain-intrinsic-size`',
        definition: 'Tamanho estimado usado enquanto o conteúdo de um elemento não é renderizado.',
      },
    ],
    nextStep: 'A última aula do curso trata de um meio diferente da tela: estilos para impressão.',
    selfCheck: [
      {
        question:
          'Que propriedade reserva espaço para uma seção com `content-visibility: auto` ainda não renderizada?',
        answer: '`contain-intrinsic-size`.',
      },
      {
        question: 'O conteúdo com `content-visibility: auto` aparece na busca da página?',
        answer: 'Sim.',
      },
      {
        question: 'Qual é a principal desvantagem de embutir CSS no HTML?',
        answer: 'Ele não fica em cache para as próximas páginas.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'content-visibility',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/content-visibility`,
      },
      {
        title: 'contain',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/contain`,
      },
      {
        title: 'Extract critical CSS',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/extract-critical-css',
      },
      {
        title: 'Defer non-critical CSS',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/defer-non-critical-css',
      },
    ],
  },

  'estilos-para-impressao': {
    introduction: [
      'Muitas páginas ainda são impressas ou salvas em PDF: certificados, recibos, receitas, roteiros de estudo, documentação. Sem estilos próprios, a impressão traz o menu, os botões e o rodapé, corta tabelas no meio, gasta tinta com fundos escuros e transforma os links em palavras sublinhadas sem endereço, inúteis no papel.',
      'Nesta aula final você vai criar estilos de impressão com `@media print` e `@page`, controlar quebras de página e decidir o que muda entre a tela e o papel, integrando o que estudou no curso: camadas, tokens, cores forçadas e recuos para recursos fora do Baseline.',
    ],
    objectives: [
      'Criar estilos de impressão com `@media print`, escondendo a navegação e adaptando cores e tipografia',
      'Aplicar `@page` e as propriedades de quebra para controlar margens e cortes',
      'Avaliar o que muda entre a tela e o papel, como links, fundos e conteúdo interativo',
      'Construir uma folha de impressão organizada em camada e com recuos para recursos fora do Baseline',
    ],
    priorKnowledge: [
      'Camadas de cascata (aula 2.4) e design tokens (aula 1.3).',
      '`@supports` e Baseline (aula 5.1).',
      'Media queries (CSS Intermediário, aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'O que muda no papel' },
      {
        type: 'list',
        items: [
          '**Não há interação**: menus, botões, campos de busca e banners não servem para nada.',
          '**Links perdem o destino**: o texto "clique aqui" não leva a lugar algum. O endereço precisa aparecer.',
          '**Fundos e cores**: por padrão, os navegadores costumam não imprimir cores e imagens de fundo, para economizar tinta. Texto claro sobre fundo escuro pode virar texto claro sobre papel branco.',
          '**Páginas**: o conteúdo é dividido em folhas, com margens, e títulos ou tabelas podem ser cortados no lugar errado.',
        ],
      },
      { type: 'heading', text: 'Uma folha de impressão' },
      {
        type: 'code',
        sample: css(
          `
          @layer reset, base, componentes, utilitarios, impressao;

          @layer impressao {
            @media print {
              :root {
                --cor-fundo: #ffffff;
                --cor-texto: #000000;
                --cor-acao: #000000;
              }

              nav, .cabecalho__menu, .botao, .rodape, [data-somente-tela] {
                display: none;
              }

              body { font-size: 12pt; line-height: 1.4; }

              a[href^='http']::after {
                content: ' (' attr(href) ')';
                font-size: 0.9em;
                word-break: break-all;
              }
            }
          }
          `,
          'impressao.css',
        ),
        explanation: [
          'A camada `impressao`, por último, vence as demais sem `!important` (aula 2.4).',
          'Redefinir os **tokens** troca as cores de toda a página de uma vez: um tema de impressão, como o tema escuro da aula 1.4.',
          'Navegação, botões e elementos marcados como "somente tela" são escondidos.',
          '`pt` (pontos) é uma unidade adequada ao papel; na tela, continue usando `rem`.',
          '`attr(href)` em `content` imprime o endereço depois de cada link externo. O seletor `[href^="http"]` evita imprimir âncoras internas, como `#secao`.',
        ],
      },
      { type: 'heading', text: 'Páginas e quebras' },
      {
        type: 'code',
        sample: css(
          `
          @page {
            size: A4;
            margin: 2cm 1.5cm;
          }

          @media print {
            h2, h3 { break-after: avoid; }
            table, figure, .cartao { break-inside: avoid; }
            .capitulo { break-before: page; }

            p { orphans: 3; widows: 3; }
          }
          `,
        ),
        explanation: [
          '`@page` define o tamanho e as margens da folha. Segundo o Baseline, `@page` com `size` é recentemente disponível, desde dezembro de 2024 (consulta em 09/12/2026). Onde não há suporte, o navegador usa as configurações da caixa de impressão.',
          '`break-after: avoid` impede que um título fique sozinho no fim da página, separado do texto que ele introduz.',
          '`break-inside: avoid` mantém tabelas, figuras e cartões inteiros, quando cabem em uma página.',
          '`break-before: page` começa cada capítulo em uma nova folha. As propriedades `break-*` são amplamente disponíveis desde 2021.',
          '`orphans` e `widows` (o número mínimo de linhas de um parágrafo no fim e no início de uma página) **não** estão no Baseline: ainda faltam em um navegador principal. Usá-los como aprimoramento é seguro, porque a ausência só altera onde a página é cortada.',
        ],
      },
      { type: 'heading', text: 'Cores que precisam ser impressas' },
      {
        type: 'paragraph',
        text: 'Às vezes a cor é informação: o status de uma tarefa em um relatório, a legenda de um gráfico. `print-color-adjust: exact` pede ao navegador que imprima as cores e os fundos daquele elemento como estão. Ele é recentemente disponível segundo o Baseline (desde maio de 2025, consulta em 09/12/2026). Como em cores forçadas (aula 5.2), a cor não deve ser o único sinal: inclua o texto do status ou um padrão.',
      },
      {
        type: 'example',
        title: 'Prévia de impressão no laboratório',
        text: 'Cole no laboratório (HTML). Os estilos de impressão estão em um `<style media="print">`; o botão troca o `media` para `all` e mostra a versão impressa na própria tela.',
        sample: html(
          `
          <style>
            body { font-family: system-ui, sans-serif; }
            nav { background: #0f172a; color: white; padding: 8px; }
            .botao { padding: 8px 12px; }
          </style>
          <style id="impressao" media="print">
            nav, .botao, [data-somente-tela] { display: none; }
            body { font-size: 12pt; color: #000; }
            a[href^="http"]::after { content: " (" attr(href) ")"; }
            table { break-inside: avoid; }
          </style>

          <nav>Cursos | Laboratório | Perfil</nav>
          <h1>Roteiro de estudo</h1>
          <p>Leia a referência da <a href="https://developer.mozilla.org/">MDN</a> antes da aula.</p>
          <p data-somente-tela>Dica: use o botão abaixo para ver a versão impressa.</p>
          <button class="botao" type="button" id="previa" aria-pressed="false">Simular impressão</button>

          <script>
            const estilos = document.getElementById('impressao');
            const botao = document.getElementById('previa');
            const link = document.querySelector('a');
            const mostrar = (modo) => console.log(modo, '| menu:', getComputedStyle(document.querySelector('nav')).display, '| depois do link:', getComputedStyle(link, '::after').content);
            mostrar('tela');
            botao.addEventListener('click', () => {
              const simulando = estilos.media === 'print';
              estilos.media = simulando ? 'all' : 'print';
              botao.setAttribute('aria-pressed', String(simulando));
              mostrar(simulando ? 'simulando impressão' : 'tela');
            });
          </script>
          `,
        ),
        explanation: [
          'Na tela, o console mostra `menu: block | depois do link: none`.',
          'Ao clicar, o menu e a dica somem (`none`), e o link passa a mostrar o endereço: `" (https://developer.mozilla.org/)"`. O próprio botão também some, porque é `.botao`; recarregue o exemplo para voltar.',
          'A técnica de trocar `media` serve para pré-visualizar; para conferir quebras de página e margens, use a visualização de impressão do navegador ou, no DevTools, o painel Rendering com "Emulate CSS media type: print".',
        ],
      },
      {
        type: 'comparison',
        title: 'Imprimindo um certificado de conclusão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            /* nenhum estilo de impressão */
          `,
            ),
            comment:
              'O certificado sai com o menu, o botão "Baixar" e o rodapé; o fundo escuro do tema some e deixa texto claro no papel branco; a assinatura pode cair na segunda página.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            @media print {
              nav, .botao, .rodape { display: none !important; }
              body { background: white !important; color: black !important; }
            }
          `,
            ),
            comment:
              'Esconde a interface e corrige as cores, mas com `!important` espalhado (aula 2.1) e sem controlar o tamanho da folha nem a quebra.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            @layer impressao {
              @media print {
                :root { --cor-fundo: #fff; --cor-texto: #000; }
                nav, .botao, .rodape { display: none; }
                .certificado { break-inside: avoid; }
              }
            }
            @page { size: A4 landscape; margin: 1.5cm; }
          `,
            ),
            comment:
              'A camada vence sem `!important`, os tokens trocam as cores de uma vez, o certificado fica inteiro em uma folha e a orientação é definida onde há suporte. Navegadores sem `@page size` usam a escolha da caixa de impressão.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Integrador: versão impressa de uma aula',
        text: 'Use o laboratório para montar e pré-visualizar, e a visualização de impressão do seu navegador para conferir as páginas.',
        steps: [
          'Monte uma página de aula com menu, título, parágrafos, uma tabela, uma figura, links externos e um botão "Concluir aula".',
          'Crie a camada `impressao` com `@media print`: esconda a interface, redefina os tokens de cor, mostre os endereços dos links e evite quebras em tabelas e figuras.',
          'Acrescente `@page` com margens e um recuo: a página deve ficar correta mesmo onde `@page size` não for suportado.',
          'Ative a emulação de cores forçadas e a de impressão no DevTools, uma de cada vez, e confirme que nenhuma informação se perde em nenhuma das duas.',
        ],
        expected:
          'A versão impressa mostra só o conteúdo, com texto escuro sobre fundo branco, links seguidos dos endereços, títulos que não ficam sozinhos no fim da folha e tabela e figura inteiras. Sem suporte a `@page size`, as margens e o tamanho vêm da caixa de impressão, e o conteúdo continua legível. Em cores forçadas, limites e estados continuam visíveis graças às bordas transparentes e às cores do sistema.',
        hint: 'Comece pelo que deve sumir e pelo que deve mudar de cor; as quebras de página são o último ajuste.',
      },
    ],
    mistakes: [
      {
        title: 'Imprimir links sem endereço',
        description:
          'No papel, o texto do link não leva a lugar algum. Mostre o endereço com `attr(href)` em links externos.',
      },
      {
        title: 'Confiar em fundos para o contraste',
        description:
          'Os navegadores costumam não imprimir fundos. Defina cores de texto escuras na impressão, de preferência pelos tokens.',
      },
      {
        title: '`!important` em toda a folha de impressão',
        description: 'Uma camada própria, declarada por último, vence as demais sem `!important`.',
      },
      {
        title: 'Depender de `orphans` e `widows`',
        description:
          'Eles não estão no Baseline. Use-os como aprimoramento, sem que o resultado dependa deles.',
      },
    ],
    reflection: [
      {
        question: 'Por que redefinir os tokens é uma boa forma de criar o tema de impressão?',
        answer:
          'Porque os componentes já usam tokens semânticos. Trocar `--cor-fundo` e `--cor-texto` muda todas as cores de uma vez, sem regras de impressão para cada componente, exatamente como no tema escuro.',
      },
      {
        question: 'Que tipo de conteúdo deve sumir na impressão e que tipo deve ser transformado?',
        answer:
          'Somem os elementos que só fazem sentido com interação: menus, botões, campos e banners. São transformados os que perdem informação no papel: links ganham o endereço, cores que comunicam algo ganham texto e fundos escuros dão lugar a texto escuro sobre branco.',
      },
    ],
    summary: [
      '`@media print` esconde a interface, troca as cores (pelos tokens) e mostra os endereços dos links.',
      '`@page` define tamanho e margens; `break-before`, `break-after` e `break-inside` controlam as quebras.',
      '`orphans` e `widows` não estão no Baseline; `@page size` e `print-color-adjust` são recentes: use-os como aprimoramento.',
      'Uma camada de impressão por último vence sem `!important`.',
      'A prévia no DevTools ou na visualização de impressão confirma o resultado.',
    ],
    glossary: [
      {
        term: '`@media print`',
        definition: 'Media query que aplica estilos à impressão e à geração de PDF.',
      },
      {
        term: '`@page`',
        definition: 'Regra que define o tamanho e as margens das páginas impressas.',
      },
      {
        term: 'Órfãs e viúvas',
        definition:
          'Linhas isoladas de um parágrafo no fim (órfãs) ou no início (viúvas) de uma página.',
      },
      {
        term: '`print-color-adjust`',
        definition: 'Propriedade que pede ao navegador para imprimir cores e fundos como estão.',
      },
    ],
    nextStep:
      'Este é o fim do CSS Avançado. O projeto "Biblioteca de componentes" reúne o que você estudou: tokens e temas, BEM e camadas, animações acessíveis, container queries, recuos com `@supports`, cores forçadas e impressão.',
    selfCheck: [
      {
        question: 'Que seletor mostra o endereço só de links externos?',
        answer: '`a[href^="http"]::after` com `content: " (" attr(href) ")"`.',
      },
      {
        question: 'Que propriedade evita que uma tabela seja cortada entre páginas?',
        answer: '`break-inside: avoid`.',
      },
      {
        question: '`orphans` e `widows` estão no Baseline?',
        answer: 'Não (consulta em 09/12/2026).',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Printing',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Media_queries/Printing`,
      },
      {
        title: '@page',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@page`,
      },
      {
        title: 'break-inside',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/break-inside`,
      },
      {
        title: 'print-color-adjust',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/print-color-adjust`,
      },
    ],
  },
};
