import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, js, MDN } from './helpers';

// CSS Avançado — Módulo 1: Variáveis CSS e temas

export const CONTENT: CourseLessonContent = {
  'propriedades-personalizadas-e-escopo': {
    introduction: [
      'Em projetos grandes, a mesma cor de marca, o mesmo raio de borda e os mesmos espaçamentos aparecem em dezenas de regras. Quando o design muda, alguém precisa encontrar e substituir cada ocorrência. As **propriedades personalizadas** (custom properties), conhecidas como variáveis CSS, resolvem isso: o valor é declarado uma vez e reutilizado em todo o projeto.',
      'Diferentemente das variáveis de pré-processadores como Sass, as propriedades personalizadas existem no navegador, participam da cascata e podem mudar em tempo de execução. Nesta aula você vai entender essa diferença e explorar o escopo, que é o que as torna tão poderosas.',
    ],
    objectives: [
      'Declarar propriedades personalizadas e lê-las com `var()`',
      'Explicar como herança e cascata definem o valor de uma variável',
      'Usar o escopo para criar variações de componentes',
      'Diferenciar propriedades personalizadas de variáveis de pré-processadores',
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
    ],
    references: [
      {
        title: 'Using CSS custom properties (variables)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Using_CSS_custom_properties`,
      },
      {
        title: 'Custom properties',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/css/custom-properties',
      },
    ],
  },

  'valores-de-reserva-e-calculos-com-calc': {
    introduction: [
      'Variáveis ficam ainda mais úteis quando combinadas com valores de reserva e com funções matemáticas. Com elas, um componente pode funcionar mesmo quando nenhuma variável foi definida, e medidas podem ser derivadas umas das outras em vez de calculadas à mão.',
      'Nesta aula você vai aprender a sintaxe de reserva do `var()`, o comportamento de valores inválidos, as regras do `calc()` e o uso de `min()`, `max()` e `clamp()` com variáveis.',
    ],
    objectives: [
      'Definir valores de reserva com o segundo argumento de `var()`',
      'Entender o que acontece quando uma variável tem um valor inválido',
      'Combinar variáveis e unidades com `calc()`',
      'Criar escalas e medidas fluidas com `calc()` e `clamp()`',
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
    references: [
      {
        title: 'var()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/var`,
      },
      {
        title: 'calc()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/calc`,
      },
      {
        title: 'clamp()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/clamp`,
      },
    ],
  },

  'design-tokens': {
    introduction: [
      'Design tokens são as menores decisões de um sistema visual, registradas com nomes: a cor primária, o tamanho de fonte de um título, o espaçamento entre seções, a duração de uma animação. Eles formam a ponte entre o design e o código: a mesma decisão, com o mesmo nome, no arquivo de design e na folha de estilos.',
      'Nesta aula você vai organizar tokens em camadas, escolher bons nomes e implementá-los com propriedades personalizadas, preparando o terreno para os temas da próxima aula.',
    ],
    objectives: [
      'Explicar o que são design tokens e o problema que resolvem',
      'Organizar tokens em camadas: primitivos, semânticos e de componente',
      'Nomear tokens pela função, e não pelo valor',
      'Implementar uma base de tokens com propriedades personalizadas',
    ],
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
        type: 'paragraph',
        text: 'O próprio DevMaster segue essa ideia: cores, espaçamentos, raios e breakpoints ficam centralizados em um arquivo de tokens (hoje com variáveis do Sass), e os componentes usam apenas esses nomes.',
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
    references: [
      {
        title: 'Design Tokens Community Group',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/community/design-tokens/',
      },
      {
        title: 'Using CSS custom properties (variables)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Using_CSS_custom_properties`,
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
      'Usar a propriedade `color-scheme` para ajustar elementos nativos',
      'Implementar a troca manual de tema com um atributo no `<html>`',
      'Projetar cores escuras com contraste adequado',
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
          'O bloco escuro aparece duas vezes; em projetos reais, pré-processadores ou ferramentas de build evitam essa repetição.',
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
      'Cada tema precisa ter contraste verificado de forma independente.',
    ],
    references: [
      {
        title: 'prefers-color-scheme',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/@media/prefers-color-scheme`,
      },
      {
        title: 'color-scheme',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/color-scheme`,
      },
      {
        title: 'prefers-color-scheme: Hello darkness, my old friend',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/prefers-color-scheme',
      },
    ],
  },
};
