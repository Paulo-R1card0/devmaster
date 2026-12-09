import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, js, MDN } from './helpers';
import { MODULE_2 } from './css-avancado.m2.lessons';
import { MODULE_3 } from './css-avancado.m3.lessons';
import { MODULE_4 } from './css-avancado.m4.lessons';
import { MODULE_5 } from './css-avancado.m5.lessons';

// CSS Avançado — Módulo 1: Variáveis CSS e temas

const MODULE_1: CourseLessonContent = {
  'propriedades-personalizadas-e-escopo': {
    introduction: [
      'Em projetos grandes, a mesma cor de marca, o mesmo raio de borda e os mesmos espaçamentos aparecem em dezenas de regras. Quando o design muda, alguém precisa encontrar e substituir cada ocorrência. As **propriedades personalizadas** (custom properties), conhecidas como variáveis CSS, resolvem isso: o valor é declarado uma vez e reutilizado em todo o projeto.',
      'Diferentemente das variáveis de pré-processadores como Sass, as propriedades personalizadas existem no navegador, participam da cascata e podem mudar em tempo de execução. Nesta aula você vai entender essa diferença, explorar o escopo, que é o que as torna tão poderosas, e registrar propriedades com `@property`, que lhes dá tipo, valor inicial e a capacidade de serem animadas.',
    ],
    objectives: [
      'Prever o valor que um elemento recebe de uma propriedade personalizada pela cascata, herança e escopo',
      'Aplicar o escopo para criar variações de componentes sem repetir declarações',
      'Registrar propriedades com `@property`, definindo sintaxe, herança e valor inicial',
      'Diferenciar propriedades personalizadas de variáveis de pré-processadores',
    ],
    priorKnowledge: [
      'Cascata, especificidade e herança (CSS Básico, módulo 2).',
      'Layouts com Flexbox e Grid (CSS Intermediário, módulos 1 e 2), usados nos exemplos de componentes.',
    ],
    body: [
      { type: 'heading', text: 'Declarando e usando' },
      {
        type: 'code',
        sample: css(
          `
          :root {
            --cor-primaria: #2563eb;
            --raio: 8px;
          }

          .botao {
            background: var(--cor-primaria);
            border-radius: var(--raio);
          }
          `,
        ),
        explanation: [
          'O nome começa obrigatoriamente com dois hífens e diferencia maiúsculas de minúsculas: `--Cor` e `--cor` são variáveis distintas.',
          '`:root` seleciona o elemento raiz (`<html>`), com especificidade de uma classe. Variáveis declaradas ali ficam disponíveis para toda a página por herança.',
          '`var(--nome)` lê o valor no momento em que a propriedade é calculada para cada elemento.',
        ],
      },
      { type: 'heading', text: 'Variáveis participam da cascata' },
      {
        type: 'paragraph',
        text: 'Uma propriedade personalizada é uma propriedade CSS como outra qualquer: ela é **herdada** pelos descendentes e pode ser **redefinida** em qualquer seletor. O valor que um elemento enxerga é o da declaração mais próxima na sua cadeia de ancestrais.',
      },
      {
        type: 'code',
        sample: css(
          `
          :root {
            --destaque: #2563eb;
          }

          .alerta {
            --destaque: #dc2626;
          }

          .titulo {
            color: var(--destaque);
          }
          `,
        ),
        explanation: [
          'Um `.titulo` em qualquer lugar da página fica azul.',
          'Um `.titulo` dentro de `.alerta` fica vermelho, porque a variável foi redefinida no ancestral mais próximo.',
          'A regra `.titulo` não muda: quem muda é o contexto. Esse é o ponto central do escopo.',
        ],
      },
      { type: 'heading', text: 'Escopo para variações de componentes' },
      {
        type: 'paragraph',
        text: 'Em vez de repetir propriedades em cada variação, o componente lê variáveis, e as variações apenas trocam os valores:',
      },
      {
        type: 'code',
        sample: css(
          `
          .botao {
            --botao-fundo: #2563eb;
            --botao-texto: #ffffff;

            padding: 12px 20px;
            border: 0;
            border-radius: 8px;
            background: var(--botao-fundo);
            color: var(--botao-texto);
          }

          .botao--perigo {
            --botao-fundo: #dc2626;
          }

          .botao--secundario {
            --botao-fundo: transparent;
            --botao-texto: #2563eb;
          }
          `,
        ),
        explanation: [
          'As regras de layout e espaçamento existem uma única vez, em `.botao`.',
          'Cada modificador redefine só o que muda.',
          'Também é possível ajustar um caso pontual no HTML: `<button class="botao" style="--botao-fundo: #16a34a">`, sem criar uma nova classe.',
        ],
      },
      { type: 'heading', text: 'Diferença para variáveis do Sass' },
      {
        type: 'list',
        items: [
          'Variáveis do Sass (`$cor`) são substituídas por valores fixos durante a compilação. No CSS final, elas não existem mais.',
          'Propriedades personalizadas continuam no CSS entregue ao navegador, respeitam a cascata e podem ser alteradas por media queries, por classes ou por JavaScript enquanto a página está aberta.',
          'As duas podem conviver: o Sass é útil para lógica de build (laços, mixins), e as propriedades personalizadas para valores que mudam com o contexto, como temas.',
        ],
      },
      { type: 'heading', text: 'Propriedades registradas com `@property`' },
      {
        type: 'paragraph',
        text: 'Para o navegador, uma propriedade personalizada comum é apenas um trecho de texto: ele não sabe se `--progresso: 40%` é uma porcentagem, e por isso não consegue fazer uma transição suave entre dois valores. A regra `@property` **registra** a propriedade com um tipo, e isso muda o seu comportamento.',
      },
      {
        type: 'code',
        sample: css(
          `
          @property --progresso {
            syntax: '<percentage>';
            inherits: false;
            initial-value: 0%;
          }

          .barra {
            background: linear-gradient(to right, #16a34a var(--progresso), #e2e8f0 0);
            transition: --progresso 600ms ease-out;
          }

          .barra[data-concluida] {
            --progresso: 100%;
          }
          `,
        ),
        explanation: [
          '`syntax` define o tipo aceito: `<percentage>`, `<length>`, `<color>`, `<number>`, `<angle>`, entre outros. `*` aceita qualquer valor, como uma propriedade não registrada.',
          '`inherits: false` faz a propriedade **não** ser herdada: cada elemento parte do `initial-value`, a menos que a declare. Propriedades não registradas são sempre herdadas.',
          '`initial-value` é o valor usado quando nada foi declarado. Um valor que não corresponde à sintaxe é descartado, e vale o `initial-value`, e não um texto inválido que quebraria a propriedade que o usa.',
          'Como o navegador sabe que é uma porcentagem, a transição de 0% a 100% é interpolada quadro a quadro. Sem o registro, a variável salta de um valor para o outro.',
          'Segundo o Baseline, `@property` está disponível nos principais navegadores desde julho de 2024 (status "recentemente disponível", consulta em 09/12/2026).',
        ],
      },
      {
        type: 'example',
        title: 'Lendo e alterando variáveis com JavaScript',
        text: 'Como as variáveis existem no navegador, o JavaScript consegue lê-las e alterá-las. Isso permite, por exemplo, que o usuário escolha a cor de destaque da interface:',
        sample: js(
          `
          const raiz = document.documentElement;

          // Ler o valor calculado
          const atual = getComputedStyle(raiz).getPropertyValue('--cor-primaria');

          // Alterar: todos os elementos que usam a variável são atualizados
          raiz.style.setProperty('--cor-primaria', '#7c3aed');
          `,
        ),
        explanation: [
          '`getPropertyValue` devolve o valor como texto, possivelmente com espaços no início; use `.trim()` antes de compará-lo.',
          'Uma única chamada a `setProperty` atualiza todos os componentes que dependem da variável.',
        ],
      },
      {
        type: 'example',
        title: 'Variável registrada x não registrada',
        text: 'Cole no laboratório (HTML). As duas barras recebem a mesma transição; só a primeira usa uma propriedade registrada.',
        sample: html(
          `
          <style>
            @property --registrada {
              syntax: '<percentage>';
              inherits: false;
              initial-value: 0%;
            }
            .barra { height: 12px; margin: 8px 0; transition: --registrada 1s linear, --livre 1s linear; }
            #a { background: linear-gradient(to right, #16a34a var(--registrada), #e2e8f0 0); }
            #b { --livre: 0%; background: linear-gradient(to right, #16a34a var(--livre), #e2e8f0 0); }
            #a.cheia { --registrada: 100%; }
            #b.cheia { --livre: 100%; }
            .pai { --registrada: 40%; }
          </style>
          <div class="barra" id="a"></div>
          <div class="barra" id="b"></div>
          <div class="pai"><span id="filho"></span></div>

          <script>
            const valor = (id, nome) => getComputedStyle(document.getElementById(id)).getPropertyValue(nome).trim();
            console.log('o filho de .pai herda --registrada?', valor('filho', '--registrada'));
            requestAnimationFrame(() => {
              document.getElementById('a').classList.add('cheia');
              document.getElementById('b').classList.add('cheia');
              setTimeout(() => {
                console.log('após 0,5 s: registrada =', valor('a', '--registrada'), '| não registrada =', valor('b', '--livre'));
              }, 500);
            });
          </script>
          `,
        ),
        explanation: [
          'O filho de `.pai` mostra `0%`: com `inherits: false`, ele não recebe os 40% do pai e fica com o valor inicial.',
          'Na metade da transição, a propriedade registrada está em torno de `50%`, enquanto a não registrada já está em `100%`: ela saltou direto para o valor final, e a segunda barra se preenche de uma vez.',
        ],
      },
      {
        type: 'comparison',
        title: 'Variações de um botão',
        text: 'Um botão tem uma versão principal e uma de perigo. Compare três formas de escrever as variações.',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .botao {
              background: #2563eb;
              border: 2px solid #2563eb;
              color: white;
            }

            .botao-perigo {
              background: #dc2626;
              border: 2px solid #dc2626;
              color: white;
            }
          `,
              'botao.css',
            ),
            comment:
              'Cada variação repete todas as declarações. Mudar a espessura da borda exige editar todas as variantes, e é fácil esquecer uma.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .botao {
              --cor: #2563eb;
              background: var(--cor);
              border: 2px solid var(--cor);
              color: white;
            }

            .botao-perigo {
              --cor: #dc2626;
            }
          `,
              'botao.css',
            ),
            comment:
              'A estrutura do botão fica em um único lugar, e a variação redefine apenas a variável. O valor do perigo, porém, continua sendo uma cor solta, sem ligação com o restante do sistema.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .botao {
              --botao-cor: var(--cor-acao);
              background: var(--botao-cor);
              border: 2px solid var(--botao-cor);
              color: var(--cor-sobre-acao);
            }

            .botao--perigo {
              --botao-cor: var(--cor-perigo);
            }
          `,
              'botao.css',
            ),
            comment:
              'A variável do componente tem um nome com prefixo, que evita colisões, e aponta para tokens semânticos do tema. Trocar o tema ou a cor de perigo do sistema atualiza o botão sem tocar neste arquivo.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Um cartão com variações por escopo',
        steps: [
          'Crie um componente `.cartao` que use `--cartao-fundo`, `--cartao-borda` e `--cartao-espaco` em suas declarações, com valores padrão definidos no próprio `.cartao`.',
          'Crie as variações `.cartao--destaque` e `.cartao--compacto` alterando somente as variáveis.',
          'Coloque um cartão dentro de uma seção com a classe `.escuro` que redefina `--cartao-fundo` e observe o efeito.',
          'No DevTools, selecione um cartão e localize de onde vem o valor de cada variável.',
        ],
        expected:
          'As variações têm apenas uma ou duas declarações de variáveis cada, sem repetir `background`, `border` ou `padding`. Para que a seção `.escuro` mude o fundo dos cartões, o `.cartao` não pode redefinir `--cartao-fundo` diretamente; ele pode usar uma reserva, como `background: var(--cartao-fundo, white)`, deixando que o valor herdado da seção prevaleça.',
        hint: 'Se o cartão define `--cartao-fundo` em si mesmo, esse valor vence o herdado da seção, porque a declaração no próprio elemento tem prioridade sobre a herança.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer os dois hífens',
        description:
          'Escrever `-cor-primaria` ou `cor-primaria` não cria uma variável; o navegador trata a declaração como uma propriedade desconhecida e a ignora.',
      },
      {
        title: 'Usar variáveis em seletores ou media queries',
        description:
          '`var()` só funciona em **valores** de propriedades. `@media (min-width: var(--tablet))` não funciona; nesse caso, use variáveis do pré-processador ou valores literais.',
      },
      {
        title: 'Esperar transição de uma variável não registrada',
        description:
          'Uma transição em `--progresso` só é suave se a propriedade for registrada com `@property` e um tipo animável. Sem o registro, o valor salta.',
      },
      {
        title: 'Declarar tudo no `:root` por padrão',
        description:
          'Variáveis que só fazem sentido para um componente devem ser declaradas nele. Isso deixa claro de onde vêm e evita que um ajuste local afete a página inteira.',
      },
    ],
    summary: [
      'Propriedades personalizadas começam com `--` e são lidas com `var()`.',
      'Elas são herdadas e podem ser redefinidas em qualquer seletor, como qualquer propriedade CSS.',
      'O escopo permite criar variações de componentes trocando apenas os valores das variáveis.',
      'Ao contrário das variáveis do Sass, elas existem no navegador e podem mudar em tempo de execução.',
      '`@property` registra uma propriedade com tipo, herança e valor inicial, o que permite animá-la.',
    ],
    reflection: [
      {
        question: 'Por que se diz que as propriedades personalizadas "participam da cascata"?',
        answer:
          'Porque são propriedades CSS como quaisquer outras: podem ser declaradas em vários seletores, a regra mais forte vence e, se o elemento não tiver um valor próprio, ele herda o do pai. É isso que permite redefinir uma variável em um escopo e afetar apenas aquela parte da página.',
      },
      {
        question:
          'Em que situação uma variável do Sass não resolve e uma propriedade personalizada resolve?',
        answer:
          'Quando o valor precisa mudar depois que o CSS chegou ao navegador: por exemplo, ao trocar o tema, ao responder a uma media query ou ao ser alterado por JavaScript. As variáveis do Sass são substituídas na compilação e deixam de existir; as propriedades personalizadas continuam vivas no navegador.',
      },
    ],
    glossary: [
      {
        term: 'Propriedade personalizada',
        definition:
          'Propriedade CSS criada pelo autor, com nome iniciado por `--`, também chamada de variável CSS.',
      },
      {
        term: '`var()`',
        definition:
          'Função que lê o valor de uma propriedade personalizada, com uma reserva opcional.',
      },
      {
        term: 'Escopo',
        definition: 'Parte da árvore de elementos em que uma variável tem determinado valor.',
      },
      {
        term: '`:root`',
        definition:
          'Pseudoclasse que representa o elemento raiz do documento, normalmente usada para variáveis globais.',
      },
    ],
    nextStep:
      'A próxima aula trata do que acontece quando uma variável não existe ou tem um valor inválido, e de como combinar variáveis em cálculos.',
    selfCheck: [
      {
        question: 'Como se lê a variável `--espaco`?',
        answer: 'Com `var(--espaco)`.',
      },
      {
        question: 'Uma variável declarada em `.cartao` está disponível nos filhos do cartão?',
        answer: 'Sim. Propriedades personalizadas são herdadas.',
      },
      {
        question: 'É possível usar `var()` dentro de uma condição de media query?',
        answer: 'Não. `var()` só funciona em valores de propriedades.',
      },
      {
        question: 'Uma propriedade registrada com `inherits: false` passa para os filhos?',
        answer: 'Não. Cada elemento usa o `initial-value`, a menos que declare outro valor.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using CSS custom properties (variables)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Cascading_variables/Using_custom_properties`,
      },
      {
        title: 'Custom properties',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/css/custom-properties',
      },
      {
        title: '@property',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@property`,
      },
      {
        title: 'CSS Properties and Values API Level 1',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/css-properties-values-api-1/',
      },
    ],
  },

  'valores-de-reserva-e-calculos-com-calc': {
    introduction: [
      'Variáveis ficam ainda mais úteis quando combinadas com valores de reserva e com funções matemáticas. Com elas, um componente pode funcionar mesmo quando nenhuma variável foi definida, e medidas podem ser derivadas umas das outras em vez de calculadas à mão.',
      'Nesta aula você vai aprender a sintaxe de reserva do `var()`, o comportamento de valores inválidos, as regras do `calc()` e o uso de `min()`, `max()` e `clamp()` com variáveis.',
    ],
    objectives: [
      'Prever o valor final de uma declaração quando a variável falta, tem valor inválido ou é registrada com `@property`',
      'Aplicar valores de reserva encadeados para criar componentes configuráveis',
      'Combinar variáveis e unidades com `calc()`',
      'Avaliar fórmulas de tipografia fluida com `clamp()` quanto à legibilidade e ao zoom',
    ],
    priorKnowledge: [
      'Declaração e escopo de propriedades personalizadas (aula 1.1).',
      'Unidades relativas e absolutas (CSS Básico, módulo 3).',
    ],
    body: [
      { type: 'heading', text: 'Valores de reserva' },
      {
        type: 'code',
        sample: css(
          `
          .cartao {
            padding: var(--cartao-espaco, 24px);
            border-radius: var(--cartao-raio, var(--raio, 8px));
          }
          `,
        ),
        explanation: [
          'Se `--cartao-espaco` não estiver definida, o padding será `24px`.',
          'Reservas podem ser encadeadas: primeiro tenta `--cartao-raio`, depois `--raio` e, por fim, `8px`.',
          'Esse padrão permite criar componentes com valores padrão razoáveis e, ao mesmo tempo, configuráveis de fora.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Reserva não é validação',
        text: 'O valor de reserva só é usado quando a variável **não está definida** (ou vale `initial`). Se ela estiver definida com um valor que não faz sentido para a propriedade, como `--cartao-espaco: azul`, a reserva é ignorada e a declaração se torna inválida no momento do cálculo.',
      },
      { type: 'heading', text: 'Inválido no momento do cálculo' },
      {
        type: 'paragraph',
        text: 'O navegador não consegue validar uma declaração com `var()` ao ler o CSS, porque o valor só é conhecido depois. Quando a substituição produz algo inválido, a propriedade não volta para a declaração anterior: ela assume o valor **herdado** (se a propriedade for herdável) ou o valor **inicial**.',
      },
      {
        type: 'code',
        sample: css(
          `
          :root {
            --tamanho: grande; /* inválido para font-size */
          }

          p {
            font-size: 20px;
            font-size: var(--tamanho);
          }
          `,
        ),
        explanation: [
          'Sem `var()`, uma segunda declaração inválida seria descartada e os `20px` valeriam.',
          'Com `var()`, a segunda declaração é aceita na leitura e falha só no cálculo. Como `font-size` é herdável, o parágrafo herda o tamanho do pai, e não fica com `20px`.',
          'Esse comportamento explica muitos estilos que "somem" sem erro aparente. O DevTools mostra o valor final na aba Computed.',
          'Com uma propriedade **registrada** (aula 1.1), o valor fora da sintaxe é descartado na própria variável, que fica com o `initial-value`. Quem usa a variável recebe um valor válido do tipo certo.',
        ],
      },
      { type: 'heading', text: 'Cálculos com `calc()`' },
      {
        type: 'paragraph',
        text: '`calc()` faz contas com valores CSS, inclusive misturando unidades diferentes, o que nenhum pré-processador consegue fazer, porque depende do tamanho real dos elementos no navegador.',
      },
      {
        type: 'code',
        sample: css(
          `
          :root {
            --espaco: 8px;
            --cabecalho: 64px;
          }

          .secao {
            padding: calc(var(--espaco) * 3);           /* 24px */
            min-height: calc(100vh - var(--cabecalho)); /* tela menos o cabeçalho */
          }

          .coluna {
            width: calc(100% / 3 - var(--espaco));
          }
          `,
        ),
        explanation: [
          'Multiplicar uma variável base cria uma escala consistente de espaçamentos.',
          '`100vh - 64px` mistura unidade relativa com pixels; o resultado é calculado para cada tela.',
          'Os operadores `+` e `-` exigem espaço dos dois lados: `calc(100% - 8px)`. Sem os espaços, a expressão é inválida.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          /* Variável sem unidade, convertida na hora do uso */
          .barra {
            --progresso: 0.6;
            width: calc(var(--progresso) * 100%);
          }
          `,
        ),
        explanation: [
          'Guardar números puros e multiplicá-los por uma unidade (`* 1px`, `* 1%`, `* 1deg`) dá flexibilidade: o mesmo número pode servir para larguras, rotações ou opacidade.',
          'O contrário não funciona: concatenar `var(--n)px` não gera `60px`; sempre use multiplicação.',
        ],
      },
      { type: 'heading', text: '`min()`, `max()` e `clamp()`' },
      {
        type: 'code',
        sample: css(
          `
          .conteudo {
            width: min(100% - 32px, 72rem);
            font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem);
          }
          `,
        ),
        explanation: [
          '`min()` escolhe o menor valor: o conteúdo ocupa a largura disponível menos 32px, mas nunca passa de `72rem`. Dentro de `min()`, `max()` e `clamp()` não é preciso escrever `calc()`.',
          '`clamp(mínimo, ideal, máximo)` cria um valor fluido que cresce com a tela, preso entre um piso e um teto. É a base da tipografia fluida.',
          'Use `rem` no mínimo e no máximo do tamanho da fonte, para que a escolha de tamanho do usuário no navegador continue sendo respeitada.',
        ],
      },
      {
        type: 'comparison',
        title: 'Título com tamanho fluido',
        text: 'O título deve crescer com a tela, mas continuar ampliável pelo zoom do navegador (critério 1.4.4 da WCAG, Redimensionar texto).',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            h1 {
              font-size: 5vw;
            }
          `,
            ),
            comment:
              'Fica minúsculo em celulares e enorme em monitores largos. Pior: a falha F94 da WCAG documenta que texto definido só em unidades de viewport não acompanha o zoom nem o tamanho de fonte escolhido pelo usuário.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            h1 {
              font-size: 1.5rem;
            }
            @media (min-width: 48rem) {
              h1 { font-size: 2.25rem; }
            }
          `,
            ),
            comment:
              'Usa `rem`, que respeita zoom e preferências, e ajusta o tamanho em telas maiores. Mas a mudança acontece em saltos, e cada novo tamanho exige outro ponto de quebra.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            h1 {
              font-size: clamp(1.5rem, 1.1rem + 1.5vw, 2.5rem);
            }
          `,
            ),
            comment:
              'Cresce de forma contínua entre um piso e um teto em `rem`. O termo do meio mistura `rem` com `vw`, então o zoom e o tamanho de fonte do usuário continuam influenciando o resultado. Confira com zoom de 200% que o texto realmente aumenta.',
          },
        ],
      },
      {
        type: 'example',
        title: 'Escala de espaçamento a partir de uma base',
        text: 'Em vez de inventar valores para cada margem, defina uma unidade base e derive os demais. Mudar a base ajusta todo o ritmo da interface.',
        sample: css(
          `
          :root {
            --base: 4px;
            --espaco-1: var(--base);              /* 4px  */
            --espaco-2: calc(var(--base) * 2);    /* 8px  */
            --espaco-4: calc(var(--base) * 4);    /* 16px */
            --espaco-6: calc(var(--base) * 6);    /* 24px */
          }
          `,
        ),
      },
      {
        type: 'practice',
        title: 'Uma escala de espaçamento a partir de uma base',
        steps: [
          'Declare `--base: 8` (um número sem unidade) no `:root`.',
          'Crie `--espaco-1`, `--espaco-2` e `--espaco-4` multiplicando a base por `1px` e pelo fator correspondente.',
          'Use a escala em `padding` e `gap` de um componente.',
          'Mude `--base` para `10` e observe todos os espaços se ajustarem.',
        ],
        expected:
          'As variáveis ficam como `--espaco-2: calc(var(--base) * 2 * 1px);`, resultando em 16px com base 8 e em 20px com base 10. Todos os espaçamentos mudam a partir de uma única alteração.',
        hint: 'Escrever `var(--base)px` não funciona: não é possível juntar número e unidade como texto. Multiplique por `1px`.',
      },
    ],
    mistakes: [
      {
        title: 'Operadores sem espaço',
        description: 'Em `calc()`, `+` e `-` precisam de espaços dos dois lados.',
        sample: css(
          `/* Inválido */\nwidth: calc(100%-20px);\n\n/* Válido */\nwidth: calc(100% - 20px);`,
        ),
      },
      {
        title: 'Tentar juntar número e unidade como texto',
        description:
          'Com `--tamanho: 16`, escrever `var(--tamanho)px` gera dois tokens separados, e não `16px`. Use `calc(var(--tamanho) * 1px)`.',
      },
      {
        title: 'Esperar que a reserva corrija um valor errado',
        description:
          'Se a variável existe com um valor inválido, a reserva não é usada. Confira o valor final na aba Computed do DevTools.',
      },
    ],
    summary: [
      '`var(--nome, reserva)` usa a reserva quando a variável não está definida.',
      'Valores inválidos após a substituição fazem a propriedade usar o valor herdado ou inicial.',
      '`calc()` mistura unidades e exige espaços em volta de `+` e `-`.',
      'Multiplique números puros por uma unidade para convertê-los; `clamp()` cria medidas fluidas.',
    ],
    reflection: [
      {
        question:
          'Por que o valor de reserva de `var()` não corrige uma variável que existe, mas tem um valor errado?',
        answer:
          'Porque a reserva só é usada quando a variável não está definida. Se ela existe com um valor que não faz sentido para a propriedade, como `--cor: 20px` em `color`, a substituição acontece e o resultado é "inválido no momento do cálculo": a propriedade passa a usar o valor herdado ou o inicial, ignorando a reserva.',
      },
      {
        question: 'Quando usar `clamp()` em vez de media queries para um tamanho de fonte?',
        answer:
          'Quando se quer uma variação contínua entre um mínimo e um máximo, acompanhando a largura da tela, sem saltos. `clamp(1.5rem, 1rem + 2vw, 3rem)` resolve em uma linha o que exigiria vários pontos de quebra, e os limites garantem legibilidade nos extremos.',
      },
    ],
    glossary: [
      {
        term: 'Valor de reserva',
        definition: 'Segundo argumento de `var()`, usado quando a variável não está definida.',
      },
      {
        term: 'Inválido no momento do cálculo',
        definition:
          'Situação em que o valor substituído não serve para a propriedade, que então usa o valor herdado ou inicial.',
      },
      {
        term: '`calc()`',
        definition: 'Função que faz cálculos com valores e unidades diferentes.',
      },
      {
        term: '`clamp()`',
        definition:
          'Função que limita um valor entre um mínimo e um máximo, com um valor preferido no meio.',
      },
    ],
    nextStep:
      'Com variáveis, reservas e cálculos, você tem as ferramentas técnicas. A próxima aula mostra como organizá-las em um sistema: os design tokens.',
    selfCheck: [
      {
        question: '`calc(100% -16px)` é válido?',
        answer: 'Não. Os operadores `+` e `-` exigem espaços dos dois lados: `calc(100% - 16px)`.',
      },
      {
        question: 'Como transformar o número de uma variável em pixels?',
        answer: 'Multiplicando por `1px`: `calc(var(--n) * 1px)`.',
      },
      {
        question: 'Em `clamp(16px, 4vw, 24px)`, qual é o valor máximo?',
        answer: '24px.',
      },
      {
        question: 'Por que `font-size: 5vw` é um problema de acessibilidade?',
        answer:
          'Porque texto definido só em unidades de viewport não acompanha o zoom do navegador (falha F94 da WCAG, critério 1.4.4).',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'var()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/var`,
      },
      {
        title: 'calc()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/calc`,
      },
      {
        title: 'clamp()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/clamp`,
      },
      {
        title:
          'F94: Failure of Success Criterion 1.4.4 due to incorrect use of viewport units to resize text',
        source: 'W3C WAI (em inglês)',
        url: 'https://www.w3.org/WAI/WCAG22/Techniques/failures/F94',
      },
    ],
  },

  'design-tokens': {
    introduction: [
      'Design tokens são as menores decisões de um sistema visual, registradas com nomes: a cor primária, o tamanho de fonte de um título, o espaçamento entre seções, a duração de uma animação. Eles formam a ponte entre o design e o código: a mesma decisão, com o mesmo nome, no arquivo de design e na folha de estilos.',
      'Nesta aula você vai organizar tokens em camadas, escolher bons nomes e implementá-los com propriedades personalizadas, preparando o terreno para os temas da próxima aula.',
    ],
    objectives: [
      'Analisar uma folha de estilos para encontrar valores repetidos e inconsistentes que deveriam ser tokens',
      'Projetar tokens em camadas: primitivos, semânticos e de componente',
      'Avaliar nomes de tokens, preferindo os que descrevem a função, e não o valor',
      'Implementar uma base de tokens com propriedades personalizadas',
    ],
    priorKnowledge: ['Propriedades personalizadas, escopo e cálculos (aulas 1.1 e 1.2).'],
    body: [
      { type: 'heading', text: 'Por que tokens' },
      {
        type: 'paragraph',
        text: 'Sem tokens, um projeto acumula valores soltos: `#2563eb` em um lugar, `#2564eb` em outro, `15px` aqui e `16px` ali. Cada valor parecido, mas diferente, é uma inconsistência visual e um ponto extra de manutenção. Tokens criam um vocabulário fechado: só os valores do sistema são usados, e cada um tem um nome que explica sua função.',
      },
      { type: 'heading', text: 'Três camadas' },
      {
        type: 'list',
        items: [
          '**Primitivos** (ou globais): a paleta disponível, sem significado de uso. Ex.: `--azul-600`, `--cinza-100`, `--espaco-4`.',
          '**Semânticos** (ou de alias): a **função** de cada valor na interface. Ex.: `--cor-fundo`, `--cor-texto`, `--cor-acao`. Eles apontam para primitivos.',
          '**De componente**: decisões específicas de um componente, que apontam para os semânticos. Ex.: `--botao-fundo`.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          :root {
            /* Primitivos */
            --azul-400: #60a5fa;
            --azul-600: #2563eb;
            --cinza-50: #f8fafc;
            --cinza-900: #0f172a;
            --espaco-2: 0.5rem;
            --espaco-4: 1rem;

            /* Semânticos */
            --cor-fundo: var(--cinza-50);
            --cor-texto: var(--cinza-900);
            --cor-acao: var(--azul-600);
            --espaco-componente: var(--espaco-4);
          }

          /* Componente */
          .botao {
            --botao-fundo: var(--cor-acao);
            padding: var(--espaco-2) var(--espaco-componente);
            background: var(--botao-fundo);
          }
          `,
          'tokens.css',
        ),
        explanation: [
          'Componentes usam apenas tokens semânticos ou de componente, nunca primitivos diretamente.',
          'Para mudar a cor de todas as ações, basta alterar `--cor-acao`. Para trocar o tema inteiro, basta redefinir a camada semântica, como você verá na próxima aula.',
        ],
      },
      { type: 'heading', text: 'Nomeando pela função' },
      {
        type: 'paragraph',
        text: 'O nome de um token semântico deve continuar verdadeiro mesmo que o valor mude. `--cor-azul` deixa de fazer sentido se a marca passar a ser verde; `--cor-acao` continua correto. Algumas convenções úteis:',
      },
      {
        type: 'list',
        items: [
          'Siga uma ordem fixa: categoria, propriedade, variante e estado. Ex.: `--cor-texto-secundario`, `--cor-acao-hover`.',
          'Use escalas numéricas para primitivos (`--azul-100` a `--azul-900`) e nomes descritivos para semânticos.',
          'Defina um número pequeno de opções. Uma escala de espaçamento com seis ou sete valores costuma bastar.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Tokens não precisam nascer no CSS. Equipes maiores costumam guardá-los em JSON e gerar automaticamente o CSS, o código de aplicativos móveis e as bibliotecas do software de design. O W3C mantém um grupo comunitário (Design Tokens Community Group) que trabalha em um formato padrão para esses arquivos.',
      },
      {
        type: 'example',
        title: 'Refatorando valores soltos para tokens',
        text: 'Partindo de um componente com valores fixos, substitua cada valor por um token semântico existente. Valores que não existem no sistema indicam uma decisão de design a ser discutida, e não um novo token automático.',
        sample: css(
          `
          /* Antes */
          .aviso {
            padding: 15px 18px;
            border-left: 4px solid #2563eb;
            color: #0f172a;
          }

          /* Depois */
          .aviso {
            padding: var(--espaco-4);
            border-left: 4px solid var(--cor-acao);
            color: var(--cor-texto);
          }
          `,
        ),
        explanation: [
          '`15px 18px` não existia na escala; a refatoração alinhou o componente ao `--espaco-4` do sistema.',
          'O componente agora acompanha automaticamente qualquer mudança de tema.',
        ],
      },
      {
        type: 'comparison',
        title: 'Cor do link e do botão de ação',
        text: 'A equipe decide que a cor de ação passará de azul para verde.',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .botao { background: #2563eb; }
            .link { color: #2564eb; }
          `,
            ),
            comment:
              'Valores soltos, e já divergentes (`#2563eb` e `#2564eb`). A mudança exige buscar cada ocorrência, e a busca por texto não encontra a cor quase igual.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            :root { --azul-600: #2563eb; }
            .botao { background: var(--azul-600); }
            .link { color: var(--azul-600); }
          `,
            ),
            comment:
              'Um único valor, com nome. Mas os componentes usam o primitivo: para passar a verde, ou `--azul-600` passa a guardar verde, e o nome mente, ou cada componente é editado.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            :root {
              --azul-600: #2563eb;
              --verde-700: #15803d;
              --cor-acao: var(--azul-600);
            }
            .botao { background: var(--cor-acao); }
            .link { color: var(--cor-acao); }
          `,
            ),
            comment:
              'Os componentes dependem da função (`--cor-acao`). A mudança é uma linha, `--cor-acao: var(--verde-700)`, e todos os nomes continuam verdadeiros. Confira o contraste da nova cor antes de trocar.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'O próprio DevMaster segue essa ideia e combina as duas tecnologias da aula 1.1. O arquivo `src/styles/_tokens.scss` define nomes do Sass, como `$color-surface`, usados pelos componentes; os de cor apontam para propriedades personalizadas (`var(--dm-surface-base)`), que o serviço de temas preenche no `<html>`. O Sass oferece nomes estáveis no código, e as variáveis CSS permitem trocar o tema sem recompilar.',
      },
      {
        type: 'practice',
        title: 'Refatorando valores soltos em tokens',
        text: 'Um arquivo de estilos usa as cores abaixo espalhadas em vários componentes.',
        steps: [
          'Liste as cores repetidas e defina tokens primitivos para elas, como `--azul-600`.',
          'Crie tokens semânticos que digam para que cada cor serve, como `--cor-acao` e `--cor-texto`.',
          'Substitua os valores soltos nos componentes pelos tokens semânticos.',
          'Teste a mudança da cor de ação do sistema alterando uma única linha.',
        ],
        sample: css(
          `
        .botao { background: #2563eb; color: #ffffff; }
        .link { color: #2563eb; }
        .titulo { color: #111827; }
        .texto { color: #111827; }
        .alerta { border-color: #dc2626; color: #dc2626; }
      `,
          'estilos.css',
        ),
        expected:
          'Os primitivos guardam os valores (`--azul-600: #2563eb`, `--cinza-900: #111827`, `--vermelho-600: #dc2626`); os semânticos apontam para eles (`--cor-acao: var(--azul-600)`, `--cor-texto: var(--cinza-900)`, `--cor-perigo: var(--vermelho-600)`). Os componentes usam apenas os semânticos, e mudar `--cor-acao` atualiza o botão e o link juntos.',
        hint: 'Pergunte "para que serve esta cor?" e não "que cor é esta?". O nome do token semântico vem da resposta à primeira pergunta.',
      },
    ],
    mistakes: [
      {
        title: 'Nomes presos ao valor',
        description:
          'Tokens como `--azul-escuro` usados para "cor do texto de link" quebram quando o tema muda: o nome passa a mentir. Nomeie tokens semânticos pela função.',
      },
      {
        title: 'Componentes usando primitivos',
        description:
          'Se um botão usa `--azul-600` diretamente, ele ignora a camada semântica e não acompanha mudanças de tema. Primitivos devem ser referenciados apenas pelos tokens semânticos.',
      },
      {
        title: 'Criar um token para cada valor encontrado',
        description:
          'Transformar todos os valores existentes em tokens apenas dá nome à inconsistência. O objetivo é reduzir as opções a um conjunto pequeno e intencional.',
      },
    ],
    summary: [
      'Design tokens são decisões visuais nomeadas, compartilhadas entre design e código.',
      'Organize em camadas: primitivos, semânticos e de componente.',
      'Nomeie tokens semânticos pela função para que continuem corretos quando os valores mudarem.',
      'Componentes devem usar tokens semânticos, o que torna possível trocar temas inteiros.',
    ],
    reflection: [
      {
        question:
          'Por que um token chamado `--azul` se torna um problema quando a identidade visual muda?',
        answer:
          'Porque o nome descreve o valor, e não a função. Se a cor de ação passar a ser verde, ou o token muda de valor e o nome passa a mentir, ou é preciso renomear em todo o código. Um nome como `--cor-acao` continua correto qualquer que seja a cor.',
      },
      {
        question: 'Criar um token para cada valor encontrado no código melhora o sistema?',
        answer:
          'Não. Tokens representam decisões de design reutilizáveis. Transformar cada valor isolado em token gera centenas de nomes sem critério, tão difíceis de manter quanto os valores soltos. Os valores excepcionais devem ser revistos e, quando possível, aproximados da escala existente.',
      },
    ],
    glossary: [
      {
        term: 'Design token',
        definition:
          'Decisão visual nomeada (cor, espaço, tipografia) compartilhada entre design e código.',
      },
      {
        term: 'Token primitivo',
        definition: 'Token que guarda um valor bruto da paleta ou da escala, como `--azul-600`.',
      },
      {
        term: 'Token semântico',
        definition: 'Token nomeado pela função, que aponta para um primitivo, como `--cor-acao`.',
      },
      {
        term: 'Token de componente',
        definition:
          'Token específico de um componente, derivado dos semânticos, como `--botao-cor`.',
      },
    ],
    nextStep:
      'Tokens semânticos tornam possível trocar o tema inteiro mudando apenas valores. A próxima aula aplica isso a um tema claro e escuro.',
    selfCheck: [
      {
        question:
          'Qual é mais adequado como token semântico: `--cinza-claro` ou `--cor-fundo-sutil`?',
        answer: '`--cor-fundo-sutil`, que descreve a função.',
      },
      {
        question: 'Componentes devem usar tokens primitivos diretamente?',
        answer: 'Não. Devem usar tokens semânticos (ou de componente).',
      },
      {
        question: 'Quais são as três camadas de tokens estudadas?',
        answer: 'Primitivos, semânticos e de componente.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Design Tokens Community Group',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/community/design-tokens/',
      },
      {
        title: 'Using CSS custom properties (variables)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Cascading_variables/Using_custom_properties`,
      },
    ],
  },

  'tema-claro-e-escuro-com-prefers-color-scheme': {
    introduction: [
      'Sistemas operacionais permitem escolher entre aparência clara e escura, e os usuários esperam que os sites respeitem essa escolha. Com tokens semânticos em propriedades personalizadas, implementar dois temas deixa de ser reescrever o CSS e passa a ser **redefinir algumas variáveis**.',
      'Nesta aula você vai detectar a preferência do sistema com `prefers-color-scheme`, informar o tema ao navegador com `color-scheme`, permitir que o usuário troque manualmente e evitar os problemas de contraste mais comuns no modo escuro.',
    ],
    objectives: [
      'Aplicar um tema escuro a partir da preferência do sistema',
      'Usar a propriedade `color-scheme` e a função `light-dark()` para ajustar elementos nativos e tokens',
      'Implementar a troca manual de tema com um atributo no `<html>`',
      'Avaliar o contraste de cada tema separadamente, projetando as cores do tema escuro',
    ],
    priorKnowledge: [
      'Design tokens semânticos (aula 1.3).',
      'Contraste de cores e critério 1.4.3 da WCAG (HTML Avançado, módulo 1, recomendado).',
      'Leitura e gravação no `localStorage` (JavaScript Intermediário, módulo 3), para a troca manual.',
    ],
    body: [
      { type: 'heading', text: 'Detectando a preferência do sistema' },
      {
        type: 'code',
        sample: css(
          `
          :root {
            --cor-fundo: #ffffff;
            --cor-superficie: #f1f5f9;
            --cor-texto: #0f172a;
            --cor-texto-secundario: #475569;
            --cor-acao: #2563eb;
          }

          @media (prefers-color-scheme: dark) {
            :root {
              --cor-fundo: #080d18;
              --cor-superficie: #101a2c;
              --cor-texto: #f8fafc;
              --cor-texto-secundario: #94a3b8;
              --cor-acao: #60a5fa;
            }
          }

          body {
            background: var(--cor-fundo);
            color: var(--cor-texto);
          }
          `,
          'temas.css',
        ),
        explanation: [
          'A media query `prefers-color-scheme: dark` é verdadeira quando o sistema está no modo escuro.',
          'Só a camada semântica muda; nenhum componente precisa ser reescrito.',
          'No escuro, a cor de ação ficou mais clara (`#60a5fa`): o azul usado no tema claro teria contraste baixo sobre o fundo escuro.',
        ],
      },
      { type: 'heading', text: 'A propriedade `color-scheme`' },
      {
        type: 'code',
        sample: css(
          `
          :root {
            color-scheme: light dark;
          }
          `,
        ),
        explanation: [
          'Informa ao navegador que a página suporta os dois esquemas.',
          'Com isso, barras de rolagem, campos de formulário, caixas de seleção e o fundo padrão acompanham o tema, evitando um `<select>` branco no meio de uma página escura.',
          'O mesmo efeito pode ser declarado no HTML, com `<meta name="color-scheme" content="light dark">`, o que ajuda o navegador a acertar o fundo antes mesmo de carregar o CSS.',
        ],
      },
      { type: 'heading', text: 'Troca manual de tema' },
      {
        type: 'paragraph',
        text: 'Respeitar o sistema é o padrão, mas muitas pessoas querem escolher. A estratégia mais comum usa um atributo no `<html>` com três estados: automático (sem atributo), claro e escuro.',
      },
      {
        type: 'code',
        sample: css(
          `
          /* Escuro pelo sistema, a menos que o usuário tenha escolhido claro */
          @media (prefers-color-scheme: dark) {
            :root:not([data-tema='claro']) {
              --cor-fundo: #080d18;
              --cor-texto: #f8fafc;
              color-scheme: dark;
            }
          }

          /* Escuro por escolha do usuário */
          :root[data-tema='escuro'] {
            --cor-fundo: #080d18;
            --cor-texto: #f8fafc;
            color-scheme: dark;
          }
          `,
          'temas.css',
        ),
        explanation: [
          'Sem `data-tema`, vale a preferência do sistema.',
          '`data-tema="claro"` bloqueia o tema escuro mesmo com o sistema no escuro.',
          '`data-tema="escuro"` força o escuro em qualquer sistema.',
          'O bloco escuro aparece duas vezes. A função `light-dark()`, a seguir, elimina essa repetição.',
        ],
      },
      { type: 'heading', text: 'Uma única declaração com `light-dark()`' },
      {
        type: 'code',
        sample: css(
          `
          :root {
            color-scheme: light dark;
            --cor-fundo: light-dark(#ffffff, #080d18);
            --cor-texto: light-dark(#0f172a, #f8fafc);
            --cor-acao: light-dark(#2563eb, #60a5fa);
          }

          :root[data-tema='claro'] { color-scheme: light; }
          :root[data-tema='escuro'] { color-scheme: dark; }
          `,
          'temas.css',
        ),
        explanation: [
          '`light-dark(claro, escuro)` escolhe a primeira cor quando o esquema usado pelo elemento é claro, e a segunda quando é escuro.',
          'O esquema vem de `color-scheme`: com `light dark`, segue o sistema; a escolha manual só precisa fixar `color-scheme: light` ou `dark`. Cada cor fica escrita uma única vez, lado a lado com a sua versão escura.',
          'A função só aceita cores. Tokens que não são cores (sombras, imagens) continuam precisando da media query.',
          'Segundo o Baseline, `light-dark()` é amplamente disponível desde novembro de 2026 (consulta em 09/12/2026). Para atender navegadores mais antigos, declare antes um valor simples: `color: #0f172a; color: light-dark(#0f172a, #f8fafc);`.',
        ],
      },
      {
        type: 'code',
        sample: html(
          `
          <button type="button" id="alternar-tema" aria-pressed="false">
            Tema escuro
          </button>
          `,
        ),
      },
      {
        type: 'code',
        sample: js(
          `
          const raiz = document.documentElement;
          const botao = document.querySelector('#alternar-tema');
          const escuroNoSistema = matchMedia('(prefers-color-scheme: dark)');

          function aplicar(tema) {
            raiz.dataset.tema = tema;
            botao.setAttribute('aria-pressed', String(tema === 'escuro'));
            localStorage.setItem('tema', tema);
          }

          const salvo = localStorage.getItem('tema');
          aplicar(salvo ?? (escuroNoSistema.matches ? 'escuro' : 'claro'));

          botao.addEventListener('click', () => {
            aplicar(raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro');
          });
          `,
          'tema.js',
        ),
        explanation: [
          '`matchMedia` lê a mesma condição da media query no JavaScript.',
          'A escolha fica salva em `localStorage` e é restaurada nas próximas visitas.',
          '`aria-pressed` comunica o estado do botão a leitores de tela.',
          'Para evitar que a página "pisque" no tema errado ao carregar, esse script deve rodar o mais cedo possível, no `<head>`.',
        ],
      },
      { type: 'heading', text: 'Cuidados com o tema escuro' },
      {
        type: 'list',
        items: [
          'Evite preto puro com branco puro: o contraste extremo cansa a leitura. Fundos azul-escuros e textos levemente acinzentados são mais confortáveis.',
          'Recalcule o contraste de **todas** as combinações: texto, bordas, ícones, estados de foco e de hover.',
          'Sombras quase não aparecem no escuro; diferencie superfícies com tons de fundo um pouco mais claros.',
          'Reduza a saturação de cores muito vivas, que "vibram" sobre fundos escuros.',
          'Verifique imagens e logotipos com fundo transparente, que podem desaparecer sobre o fundo escuro.',
        ],
      },
      {
        type: 'example',
        title: 'Testando sem trocar o tema do sistema',
        text: 'No Chrome DevTools, abra o menu de comandos (`Ctrl + Shift + P`), digite "Rendering" e abra o painel. Na opção **Emulate CSS media feature prefers-color-scheme**, alterne entre `light` e `dark` para ver a página reagir em tempo real, sem mudar as configurações do computador.',
      },
      {
        type: 'example',
        title: '`light-dark()` no laboratório',
        text: 'Cole no laboratório (HTML). O botão alterna `color-scheme` no `<html>`, e as cores mudam sem nenhuma regra duplicada.',
        sample: html(
          `
          <style>
            :root {
              color-scheme: light;
              --cor-fundo: light-dark(#ffffff, #080d18);
              --cor-texto: light-dark(#0f172a, #f8fafc);
            }
            :root[data-tema='escuro'] { color-scheme: dark; }
            body { background: var(--cor-fundo); color: var(--cor-texto); }
          </style>
          <button type="button" id="alternar" aria-pressed="false">Tema escuro</button>
          <p>Texto de exemplo. <label>Campo <input value="nativo"></label></p>

          <script>
            const raiz = document.documentElement;
            const botao = document.getElementById('alternar');
            const mostrar = () => console.log(raiz.dataset.tema ?? 'claro', '| texto:', getComputedStyle(document.body).color);
            mostrar();
            botao.addEventListener('click', () => {
              const escuro = raiz.dataset.tema !== 'escuro';
              if (escuro) raiz.dataset.tema = 'escuro'; else delete raiz.dataset.tema;
              botao.setAttribute('aria-pressed', String(escuro));
              mostrar();
            });
          </script>
          `,
        ),
        explanation: [
          'O console mostra `claro | texto: rgb(15, 23, 42)` e, após o clique, `escuro | texto: rgb(248, 250, 252)`.',
          'O campo de texto também muda de aparência, porque `color-scheme: dark` vale para os controles nativos.',
          'Para manter o foco em `light-dark()`, o exemplo não guarda a escolha. No projeto, combine-o com o script da seção anterior, que a salva no `localStorage`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Tema escuro de um cartão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .cartao { background: #ffffff; color: #0f172a; }
            .tema-escuro .cartao { background: #101a2c; color: #f8fafc; }
            .tema-escuro .botao { background: #60a5fa; }
            /* ... uma regra extra para cada componente */
          `,
            ),
            comment:
              'Cada componente ganha uma segunda regra para o escuro. Um componente novo esquecido fica claro no meio da página, e a preferência do sistema é ignorada.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            :root { --cor-superficie: #ffffff; --cor-texto: #0f172a; }
            @media (prefers-color-scheme: dark) {
              :root:not([data-tema='claro']) { --cor-superficie: #101a2c; --cor-texto: #f8fafc; }
            }
            :root[data-tema='escuro'] { --cor-superficie: #101a2c; --cor-texto: #f8fafc; }
            .cartao { background: var(--cor-superficie); color: var(--cor-texto); }
          `,
            ),
            comment:
              'Os componentes usam tokens e não sabem qual é o tema. Mas as cores escuras aparecem duas vezes, e as duas cópias precisam ser mantidas iguais.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            :root {
              color-scheme: light dark;
              --cor-superficie: light-dark(#ffffff, #101a2c);
              --cor-texto: light-dark(#0f172a, #f8fafc);
            }
            :root[data-tema='claro'] { color-scheme: light; }
            :root[data-tema='escuro'] { color-scheme: dark; }
            .cartao { background: var(--cor-superficie); color: var(--cor-texto); }
          `,
            ),
            comment:
              'Cada cor aparece uma vez, com as duas versões lado a lado; sistema, escolha manual e controles nativos dependem só de `color-scheme`. Para navegadores sem `light-dark()`, mantenha a versão "correta" como recuo.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Tema escuro com preferência do sistema e escolha manual',
        steps: [
          'Defina os tokens semânticos do tema claro no `:root` e redefina-os dentro de `@media (prefers-color-scheme: dark)`.',
          'Acrescente `color-scheme: light dark` ao `:root` e confira um campo de formulário e a barra de rolagem.',
          'Crie seletores `[data-tema="claro"]` e `[data-tema="escuro"]` no `<html>` que tenham prioridade sobre a preferência do sistema.',
          'Teste os dois temas no DevTools, em **Rendering > Emulate CSS media feature prefers-color-scheme**, e meça o contraste do texto principal em cada um.',
        ],
        expected:
          'Sem atributo no `<html>`, a página segue o sistema; com `data-tema`, segue a escolha manual. Os controles nativos acompanham o tema por causa do `color-scheme`. O texto principal tem contraste de pelo menos 4,5:1 nos dois temas, verificado separadamente.',
        hint: 'Para que a escolha manual vença a media query, a regra com `[data-tema]` precisa de especificidade igual ou maior e vir depois no arquivo, ou usar `:root[data-tema="escuro"]`.',
      },
    ],
    mistakes: [
      {
        title: 'Inverter cores automaticamente',
        description:
          'Filtros como `filter: invert(1)` invertem também fotos e cores da marca, com resultados ruins. Um bom tema escuro é desenhado, não invertido.',
      },
      {
        title: 'Esquecer o `color-scheme`',
        description:
          'Sem ele, campos de formulário e barras de rolagem continuam claros no tema escuro, criando "buracos" brancos na interface.',
      },
      {
        title: 'Testar o contraste só no tema claro',
        description:
          'Uma cor que passa no claro pode falhar no escuro. Cada tema precisa atender ao mínimo de 4,5:1 para texto normal de forma independente.',
      },
    ],
    summary: [
      '`@media (prefers-color-scheme: dark)` aplica o tema escuro conforme o sistema.',
      'Com tokens semânticos, trocar de tema é redefinir variáveis, sem reescrever componentes.',
      '`color-scheme: light dark` ajusta controles nativos e barras de rolagem.',
      'A troca manual usa um atributo no `<html>`, salvo em `localStorage`.',
      '`light-dark()` escreve as duas versões de cada cor em uma declaração, controlada por `color-scheme`.',
      'Cada tema precisa ter contraste verificado de forma independente.',
    ],
    reflection: [
      {
        question:
          'Por que inverter as cores automaticamente (por exemplo, com `filter: invert()`) não produz um bom tema escuro?',
        answer:
          'Porque inverte tudo, inclusive fotos e logotipos, e produz combinações de cor que não foram planejadas, muitas vezes com contraste inadequado ou cores saturadas demais em fundo escuro. Um tema escuro é um conjunto de decisões de design, expresso em tokens.',
      },
      {
        question: 'Por que o contraste precisa ser verificado em cada tema separadamente?',
        answer:
          'Porque cada tema é uma combinação diferente de texto e fundo. Uma cor de destaque com bom contraste sobre branco pode ficar ilegível sobre cinza-escuro. Atender ao critério em um tema não diz nada sobre o outro.',
      },
    ],
    glossary: [
      {
        term: '`prefers-color-scheme`',
        definition:
          'Media feature que informa se o usuário prefere tema claro ou escuro no sistema.',
      },
      {
        term: '`color-scheme`',
        definition:
          'Propriedade que informa ao navegador quais esquemas a página suporta, ajustando controles nativos.',
      },
      {
        term: 'Atributo de dados',
        definition:
          'Atributo `data-*` usado para guardar informações, como o tema escolhido, e para seleção no CSS.',
      },
      {
        term: 'Contraste',
        definition: 'Relação de luminância entre texto e fundo, medida como uma razão, como 4,5:1.',
      },
    ],
    nextStep:
      'O módulo 2, **Arquitetura e metodologias**, trata da organização do CSS em projetos maiores: convenções de nomes, camadas e formas de evitar conflitos.',
    selfCheck: [
      {
        question: 'Qual media feature detecta a preferência por tema escuro?',
        answer: '`prefers-color-scheme: dark`.',
      },
      {
        question: 'O que a propriedade `color-scheme` ajusta?',
        answer: 'Controles nativos, como campos de formulário, e barras de rolagem.',
      },
      {
        question: 'Onde a escolha manual de tema é guardada entre visitas?',
        answer: 'No `localStorage`, aplicada como atributo no `<html>`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'prefers-color-scheme',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/prefers-color-scheme`,
      },
      {
        title: 'color-scheme',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/color-scheme`,
      },
      {
        title: 'prefers-color-scheme: Hello darkness, my old friend',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/prefers-color-scheme',
      },
      {
        title: 'light-dark()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/color_value/light-dark`,
      },
    ],
  },
};

export const CONTENT: CourseLessonContent = {
  ...MODULE_1,
  ...MODULE_2,
  ...MODULE_3,
  ...MODULE_4,
  ...MODULE_5,
};
