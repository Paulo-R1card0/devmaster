import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// CSS Avançado — exercícios novos dos módulos 1 a 3 (Etapa 11, SE3).

const course = 'css-avancado';

export const EXERCISES_M1_3: readonly Exercise[] = [
  // ---------------------------------------------------------------------------
  // Módulo 1: Propriedades personalizadas e design tokens
  // ---------------------------------------------------------------------------
  {
    id: 'css-avancado-reserva-e-calc',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'valores-de-reserva-e-calculos-com-calc',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'Quando o valor de reserva não é usado',
    description:
      'Uma propriedade personalizada recebeu, por engano, um valor que não é uma cor. Preveja os valores calculados do cartão.',
    instructions: ['Analise o CSS e escolha o padding e a cor calculados para `.cartao`.'],
    hints: [
      'O valor de reserva de `var(--x, reserva)` só é usado quando `--x` não está definida (ou é o valor inicial).',
      'Se `--cor` está definida, mas o valor não serve para `color`, a declaração fica inválida no momento do cálculo e a propriedade se comporta como `unset`.',
      '`color` é herdada: `unset`, nesse caso, significa herdar do pai.',
    ],
    question: 'Quais são o `padding` e a `color` calculados de `.cartao`?',
    code: {
      language: 'css',
      code: c(`
        :root {
          --espaco: 8px;
          --cor: 20px; /* engano: deveria ser uma cor */
        }
        body {
          color: green;
        }
        .cartao {
          padding: calc(var(--espaco) * 2);
          color: var(--cor, blue);
        }
      `),
    },
    options: [
      {
        id: 'a',
        text: '`padding: 16px` e cor verde (herdada do `body`)',
        feedback:
          'Correto. `--cor` existe, então a reserva `blue` é ignorada. `20px` não é uma cor válida: a declaração vira `unset`, e `color` herda o verde do `body`.',
      },
      {
        id: 'b',
        text: '`padding: 16px` e cor azul (o valor de reserva)',
        feedback:
          'A reserva só entra quando a propriedade personalizada não está definida. Aqui ela está, com um valor inadequado.',
      },
      {
        id: 'c',
        text: '`padding: 16px` e cor preta (o valor inicial de `color`)',
        feedback:
          'Quase: a declaração vira `unset`, e não `initial`. Como `color` é herdada, `unset` herda o valor do pai.',
      },
      {
        id: 'd',
        text: 'O `padding` fica inválido, porque `calc()` não aceita `var()`',
        feedback:
          '`calc()` aceita `var()` normalmente: `8px * 2` dá `16px`. Multiplicações precisam de um dos lados sem unidade, o que é o caso.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'O navegador não valida o conteúdo de uma propriedade personalizada quando ela é declarada: só quando ela é usada. Por isso o erro aparece como "inválido no momento do cálculo" e a regra anterior não é usada como recuo.',
        'Para que o navegador valide o tipo, registre a propriedade com `@property` e `syntax: "<color>"`: um valor inválido passa a ser descartado na declaração, e o valor inicial registrado é usado.',
      ],
    },
  },
  {
    id: 'css-avancado-tokens-semanticos',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'design-tokens',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Dos primitivos aos tokens semânticos',
    description:
      'Os componentes usam diretamente as cores da paleta (`--azul-600`, `--cinza-900`). Para trocar a cor de ação, seria preciso editar cada componente. Introduza a camada semântica.',
    instructions: [
      'Mantenha os primitivos em `:root` e acrescente os tokens semânticos `--cor-acao` (azul 600), `--cor-texto` (cinza 900) e `--cor-superficie` (cinza 50), definidos a partir dos primitivos.',
      'No botão, crie o token de componente `--botao-fundo`, que vale `var(--cor-acao)`, e use-o no fundo.',
      'Nenhuma regra de componente (`.botao`, `.link`, `.cartao`) deve usar um primitivo diretamente.',
      'O visual não muda.',
    ],
    hints: [
      'Primitivos dizem **o que** é a cor (`--azul-600`); semânticos dizem **para que** ela serve (`--cor-acao`).',
      'Os semânticos referenciam os primitivos: `--cor-acao: var(--azul-600);`.',
      'O token de componente fica no próprio componente: `.botao { --botao-fundo: var(--cor-acao); background: var(--botao-fundo); }`.',
    ],
    starter: {
      html: c(`
        <article class="cartao">
          <p>Continue de onde parou no curso de CSS Avançado.</p>
          <a class="link" href="/cursos/css-avancado">Ver currículo</a>
          <button class="botao" type="button">Continuar</button>
        </article>
      `),
      css: c(`
        :root {
          --azul-600: #2563eb;
          --cinza-50: #f8fafc;
          --cinza-900: #0f172a;
        }

        .cartao {
          background: var(--cinza-50);
          color: var(--cinza-900);
          padding: 1rem;
        }
        .link {
          color: var(--azul-600);
        }
        .botao {
          background: var(--azul-600);
          color: white;
          border: 0;
          padding: 0.5rem 1rem;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'semanticos',
        kind: 'test',
        code: c(`
          const raiz = getComputedStyle(document.documentElement);
          for (const nome of ['--cor-acao', '--cor-texto', '--cor-superficie']) {
            assert(raiz.getPropertyValue(nome).trim() !== '', 'O token ' + nome + ' não está definido em :root.');
          }
          equal(getComputedStyle(document.querySelector('.botao')).backgroundColor, 'rgb(37, 99, 235)', 'Fundo do botão:');
          equal(getComputedStyle(document.querySelector('.cartao')).backgroundColor, 'rgb(248, 250, 252)', 'Fundo do cartão:');
        `),
        description: 'Os tokens semânticos existem e o visual continua igual',
        hint: '`:root { --cor-acao: var(--azul-600); --cor-texto: var(--cinza-900); --cor-superficie: var(--cinza-50); }`.',
      },
      {
        id: 'via-semantico',
        kind: 'test',
        code: c(`
          const raiz = document.documentElement;
          raiz.style.setProperty('--cor-acao', 'rgb(220, 38, 38)');
          const fundo = getComputedStyle(document.querySelector('.botao')).backgroundColor;
          const link = getComputedStyle(document.querySelector('.link')).color;
          raiz.style.removeProperty('--cor-acao');
          equal([fundo, link], ['rgb(220, 38, 38)', 'rgb(220, 38, 38)'], 'Botão e link depois de trocar só --cor-acao:');
        `),
        description: 'Trocar --cor-acao muda o botão e o link',
        hint: 'Botão e link devem chegar à cor pela camada semântica, e não pelo primitivo.',
      },
      {
        id: 'token-componente',
        kind: 'css-rule',
        selectorPattern: '^\\.botao$',
        property: '--botao-fundo',
        description: 'O botão tem o token de componente --botao-fundo',
        hint: 'Declare `--botao-fundo: var(--cor-acao);` dentro de `.botao` e use-o no fundo.',
      },
      {
        id: 'sem-primitivos',
        kind: 'test',
        code: c(`
          const usos = [];
          for (const folha of document.styleSheets) {
            for (const regra of folha.cssRules) {
              if (regra.selectorText && /\\.(botao|link|cartao)/.test(regra.selectorText) && /var\\(\\s*--(azul|cinza)-/.test(regra.style.cssText)) {
                usos.push(regra.selectorText);
              }
            }
          }
          equal(usos, [], 'Regras de componente que usam primitivos:');
        `),
        description: 'Os componentes não usam primitivos diretamente',
        hint: 'Troque `var(--azul-600)` por `var(--cor-acao)` (ou pelo token do componente), e assim por diante.',
      },
    ],
    solution: {
      explanation: [
        'Com três camadas, cada mudança tem um lugar: uma nova paleta muda os primitivos; uma nova decisão de uso ("ação agora é verde") muda um semântico; um ajuste de um só componente muda o token dele.',
        'A verificação troca só `--cor-acao` e confirma que botão e link acompanham: é a prova de que os componentes dependem do significado, e não da cor.',
      ],
      code: {
        css: c(`
          :root {
            --azul-600: #2563eb;
            --cinza-50: #f8fafc;
            --cinza-900: #0f172a;

            --cor-acao: var(--azul-600);
            --cor-texto: var(--cinza-900);
            --cor-superficie: var(--cinza-50);
          }

          .cartao {
            background: var(--cor-superficie);
            color: var(--cor-texto);
            padding: 1rem;
          }
          .link {
            color: var(--cor-acao);
          }
          .botao {
            --botao-fundo: var(--cor-acao);
            background: var(--botao-fundo);
            color: white;
            border: 0;
            padding: 0.5rem 1rem;
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-tema-escuro',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'tema-claro-e-escuro-com-prefers-color-scheme',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'dificil',
    title: 'Tema automático com escolha manual',
    description:
      'Construa o tema da página: por padrão, ele segue a preferência do sistema; um seletor permite fixar o claro ou o escuro. Os valores de cada cor devem aparecer uma única vez.',
    instructions: [
      'Em `:root`, declare `color-scheme: light dark` e os tokens `--cor-fundo` (claro `#ffffff`, escuro `#0f172a`) e `--cor-texto` (claro `#0f172a`, escuro `#f8fafc`) com `light-dark()`.',
      '`:root[data-tema="claro"]` fixa `color-scheme: light`; `:root[data-tema="escuro"]` fixa `color-scheme: dark`.',
      'O `body` usa os tokens no fundo e no texto.',
      'No JavaScript, o `<select id="tema">` define `data-tema` no `<html>` com "claro" ou "escuro", e remove o atributo na opção "auto".',
    ],
    hints: [
      '`light-dark(valor-claro, valor-escuro)` escolhe pelo `color-scheme` do elemento. Mudar só o `color-scheme` troca todas as cores de uma vez.',
      'Sem `data-tema`, vale `color-scheme: light dark`, e o navegador usa a preferência do sistema.',
      'No evento `change`: `if (valor === "auto") html.removeAttribute("data-tema"); else html.dataset.tema = valor;`.',
    ],
    starter: {
      html: c(`
        <label for="tema">Tema</label>
        <select id="tema">
          <option value="auto">Automático (sistema)</option>
          <option value="claro">Claro</option>
          <option value="escuro">Escuro</option>
        </select>
        <h1>Painel do estudante</h1>
        <p>Seu progresso em CSS Avançado: 40%.</p>
      `),
      css: '/* Tokens e temas */\n',
      javascript: '// Aplique a escolha do seletor\n',
    },
    editable: ['css', 'javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'escuro',
        kind: 'test',
        code: c(`
          const seletor = document.querySelector('#tema');
          seletor.value = 'escuro';
          seletor.dispatchEvent(new Event('change', { bubbles: true }));
          equal(document.documentElement.dataset.tema, 'escuro', 'data-tema depois de escolher "escuro":');
          const corpo = getComputedStyle(document.body);
          equal([corpo.backgroundColor, corpo.color], ['rgb(15, 23, 42)', 'rgb(248, 250, 252)'], 'Fundo e texto no tema escuro:');
        `),
        description: 'A escolha "escuro" aplica o tema escuro',
        hint: 'Com `data-tema="escuro"`, `:root[data-tema="escuro"] { color-scheme: dark; }` faz o `light-dark()` escolher o segundo valor.',
      },
      {
        id: 'claro',
        kind: 'test',
        code: c(`
          const seletor = document.querySelector('#tema');
          seletor.value = 'claro';
          seletor.dispatchEvent(new Event('change', { bubbles: true }));
          equal(document.documentElement.dataset.tema, 'claro', 'data-tema depois de escolher "claro":');
          const corpo = getComputedStyle(document.body);
          equal([corpo.backgroundColor, corpo.color], ['rgb(255, 255, 255)', 'rgb(15, 23, 42)'], 'Fundo e texto no tema claro:');
        `),
        description: 'A escolha "claro" aplica o tema claro',
        hint: '`:root[data-tema="claro"] { color-scheme: light; }`.',
      },
      {
        id: 'auto',
        kind: 'test',
        code: c(`
          const seletor = document.querySelector('#tema');
          seletor.value = 'escuro';
          seletor.dispatchEvent(new Event('change', { bubbles: true }));
          seletor.value = 'auto';
          seletor.dispatchEvent(new Event('change', { bubbles: true }));
          assert(!document.documentElement.hasAttribute('data-tema'), 'Na opção "auto", o atributo data-tema deveria ser removido.');
          equal(getComputedStyle(document.documentElement).colorScheme, 'light dark', 'color-scheme da raiz no modo automático:');
        `),
        description: 'A opção "auto" volta a seguir o sistema',
        hint: 'Remova o atributo com `removeAttribute("data-tema")` e declare `color-scheme: light dark` em `:root`.',
      },
      {
        id: 'sem-repeticao',
        kind: 'source',
        file: 'css',
        pattern: 'light-dark\\(',
        description: 'As cores são declaradas uma vez, com light-dark()',
        hint: 'Exemplo: `--cor-fundo: light-dark(#ffffff, #0f172a);`.',
      },
    ],
    solution: {
      explanation: [
        '`light-dark()` reúne os dois valores em uma declaração: o tema muda trocando só o `color-scheme`, sem repetir blocos de cores.',
        '`color-scheme` também ajusta controles nativos, como o próprio `<select>` e as barras de rolagem.',
        'Para lembrar a escolha entre visitas, salve o valor em `localStorage` e aplique-o no `<head>`, antes da primeira pintura, para evitar o "piscar" do tema errado.',
      ],
      code: {
        css: c(`
          :root {
            color-scheme: light dark;
            --cor-fundo: light-dark(#ffffff, #0f172a);
            --cor-texto: light-dark(#0f172a, #f8fafc);
          }
          :root[data-tema="claro"] {
            color-scheme: light;
          }
          :root[data-tema="escuro"] {
            color-scheme: dark;
          }

          body {
            background: var(--cor-fundo);
            color: var(--cor-texto);
          }
        `),
        javascript: c(`
          const html = document.documentElement;

          document.querySelector("#tema").addEventListener("change", (evento) => {
            const valor = evento.target.value;
            if (valor === "auto") {
              html.removeAttribute("data-tema");
            } else {
              html.dataset.tema = valor;
            }
          });
        `),
      },
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 2: Arquitetura de CSS
  // ---------------------------------------------------------------------------
  {
    id: 'css-avancado-diagnostico-de-folha',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'problemas-comuns-de-css-em-projetos-grandes',
    type: 'multiple-choice',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Diagnóstico de uma folha que cresceu demais',
    description:
      'A folha de estilos de um portal tem 4 mil linhas. Para mudar a cor de um título, a equipe precisou escrever o seletor abaixo, e a mudança quebrou o mesmo título na página de busca.',
    instructions: ['Escolha o plano de correção que ataca as causas, e não só o sintoma.'],
    hints: [
      'Observe o seletor: ele depende de onde o título está (identificador, página, profundidade) e usa `!important` para vencer.',
      'Regras "riscadas" no DevTools perderam a disputa **naquele elemento**; podem estar valendo em outros.',
    ],
    question: 'Qual plano você seguiria?',
    code: {
      language: 'css',
      code: c(`
        #conteudo .pagina-curso .lateral div > ul li h3.titulo {
          color: #0f172a !important;
        }
      `),
    },
    options: [
      {
        id: 'a',
        text: 'Dar ao título uma classe própria de componente (por exemplo, `.cartao__titulo`), com especificidade baixa e estável; ordenar a cascata por camadas para dispensar `!important`; e encontrar código morto com a cobertura do DevTools, confirmando em todas as páginas antes de apagar.',
        feedback:
          'Correto. O problema é o acoplamento ao contexto e a escalada de especificidade. Classes de componente e camadas resolvem a causa; a remoção de código morto precisa de evidência.',
      },
      {
        id: 'b',
        text: 'Criar um seletor ainda mais específico para a página de busca, com outro `#id`, e documentar os dois casos.',
        feedback:
          'Isso alimenta a escalada: o próximo ajuste vai precisar de um seletor mais forte ainda.',
      },
      {
        id: 'c',
        text: 'Apagar as regras que o DevTools mostra riscadas no título, porque elas não têm efeito.',
        feedback:
          'Uma regra riscada perdeu a disputa neste elemento, mas pode ser a que vale em outro. Apagar sem verificar o uso causa regressões.',
      },
      {
        id: 'd',
        text: 'Mover as cores para atributos `style` no HTML, que vencem qualquer seletor.',
        feedback:
          'Estilos em linha vencem a cascata, mas espalham o CSS pelo HTML, impedem reutilização e temas, e só perdem para `!important`.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'Os sintomas típicos de uma folha que não escala são especificidade crescente, regras acopladas ao contexto, `!important` usado para vencer disputas e código morto que ninguém ousa apagar.',
        'As aulas seguintes atacam cada causa: nomes de componente (BEM), organização em arquivos e camadas de cascata.',
      ],
    },
  },
  {
    id: 'css-avancado-nomes-bem',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'metodologia-bem',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Nomes BEM que não seguem o BEM',
    description:
      'O cartão foi escrito "quase" em BEM. Por causa disso, o título ganhou a borda do cartão, e o modificador de tamanho ficou preso ao cartão. Corrija os nomes no HTML e no CSS.',
    instructions: [
      'Bloco `cartao`, com o modificador `cartao--destaque`.',
      'Elementos: `cartao__imagem`, `cartao__titulo` e `cartao__texto` (BEM não tem "netos": nada de `cartao__corpo__texto`).',
      'O link é o bloco `botao`, com o modificador `botao--grande`. No cartão, ele também recebe a classe `cartao__acao`, que cuida só da margem (mistura de blocos).',
      'No CSS, use apenas seletores de uma classe, sem encadear classes nem depender do contexto.',
    ],
    hints: [
      'Um modificador é uma classe extra no mesmo elemento: `class="cartao cartao--destaque"`.',
      'A classe `cartao` no título faz dele outro cartão. O elemento é `cartao__titulo`, sozinho.',
      'O modificador `--grande` pertence ao bloco `botao`, e não ao cartão: `botao botao--grande cartao__acao`.',
    ],
    starter: {
      html: c(`
        <article class="cartao destaque">
          <img class="cartao-imagem" src="https://picsum.photos/seed/css/320/120" alt="" width="320" height="120">
          <h3 class="cartao titulo">CSS Avançado</h3>
          <p class="cartao__corpo__texto">Camadas, animações e consultas de contêiner.</p>
          <a class="botao cartao__botao--grande" href="/cursos/css-avancado">Ver curso</a>
        </article>
      `),
      css: c(`
        .cartao { border: 1px solid #cbd5e1; border-radius: 8px; padding: 1rem; }
        .cartao.destaque { border-color: #2563eb; }
        .cartao-imagem { display: block; width: 100%; height: auto; border-radius: 4px; }
        .cartao.titulo { font-size: 1.25rem; margin: 0.5rem 0; }
        .cartao__corpo__texto { color: #475569; }
        .botao { display: inline-block; padding: 0.5rem 1rem; background: #2563eb; color: #ffffff; }
        .cartao__botao--grande { padding: 0.75rem 1.5rem; font-size: 1.125rem; }
        .cartao .botao { margin-top: 1rem; }
      `),
    },
    editable: ['html', 'css'],
    environment: 'dom',
    checks: [
      {
        id: 'classes',
        kind: 'test',
        code: c(`
          const classes = (seletor) => [...(document.querySelector(seletor)?.classList ?? [])].sort().join(' ');
          equal(classes('article'), 'cartao cartao--destaque', 'Classes do article:');
          equal(classes('article img'), 'cartao__imagem', 'Classes da imagem:');
          equal(classes('article h3'), 'cartao__titulo', 'Classes do título:');
          equal(classes('article p'), 'cartao__texto', 'Classes do texto:');
          equal(classes('article a'), 'botao botao--grande cartao__acao', 'Classes do link:');
        `),
        description: 'Bloco, elementos e modificadores seguem o BEM',
        hint: 'Compare cada classe com as instruções: bloco, `bloco__elemento` e `bloco--modificador`.',
      },
      {
        id: 'visual',
        kind: 'test',
        code: c(`
          const estilo = (seletor) => getComputedStyle(document.querySelector(seletor));
          equal(estilo('article').borderTopColor, 'rgb(37, 99, 235)', 'Borda do cartão em destaque:');
          equal(estilo('article h3').borderTopWidth, '0px', 'Borda do título (ele não é um cartão):');
          equal(estilo('article h3').fontSize, '20px', 'Tamanho do título:');
          equal(estilo('article p').color, 'rgb(71, 85, 105)', 'Cor do texto:');
          equal([estilo('article a').paddingTop, estilo('article a').marginTop], ['12px', '16px'], 'Padding e margem do link:');
        `),
        description: 'O cartão fica com a aparência planejada',
        hint: 'Renomeie os seletores do CSS junto com as classes do HTML.',
      },
      {
        id: 'seletores-planos',
        kind: 'test',
        code: c(`
          const fora = [];
          for (const folha of document.styleSheets) {
            for (const regra of folha.cssRules) {
              if (!regra.selectorText || !/cartao|botao/.test(regra.selectorText)) continue;
              for (const parte of regra.selectorText.split(',')) {
                if (!/^\\.[a-z0-9-]+(__[a-z0-9-]+)?(--[a-z0-9-]+)?$/.test(parte.trim())) fora.push(parte.trim());
              }
            }
          }
          equal(fora, [], 'Seletores com mais de uma classe ou dependentes do contexto:');
        `),
        description: 'O CSS usa apenas seletores de uma classe',
        hint: 'Troque `.cartao.destaque` por `.cartao--destaque` e `.cartao .botao` por `.cartao__acao`.',
      },
    ],
    solution: {
      explanation: [
        'Com BEM, cada classe diz a que bloco pertence e qual o seu papel. A especificidade fica sempre igual (uma classe), e a ordem das regras decide os empates.',
        'Elementos são planos: `cartao__texto` continua sendo do cartão, esteja onde estiver dentro dele. A estrutura interna pode mudar sem renomear classes.',
        'A mistura `botao cartao__acao` separa responsabilidades: o bloco `botao` cuida da aparência, e o cartão posiciona o botão.',
      ],
      code: {
        html: c(`
          <article class="cartao cartao--destaque">
            <img class="cartao__imagem" src="https://picsum.photos/seed/css/320/120" alt="" width="320" height="120">
            <h3 class="cartao__titulo">CSS Avançado</h3>
            <p class="cartao__texto">Camadas, animações e consultas de contêiner.</p>
            <a class="botao botao--grande cartao__acao" href="/cursos/css-avancado">Ver curso</a>
          </article>
        `),
        css: c(`
          .cartao { border: 1px solid #cbd5e1; border-radius: 8px; padding: 1rem; }
          .cartao--destaque { border-color: #2563eb; }
          .cartao__imagem { display: block; width: 100%; height: auto; border-radius: 4px; }
          .cartao__titulo { font-size: 1.25rem; margin: 0.5rem 0; }
          .cartao__texto { color: #475569; }
          .cartao__acao { margin-top: 1rem; }
          .botao { display: inline-block; padding: 0.5rem 1rem; background: #2563eb; color: #ffffff; }
          .botao--grande { padding: 0.75rem 1.5rem; font-size: 1.125rem; }
        `),
      },
    },
  },
  {
    id: 'css-avancado-ordem-dos-arquivos',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'organizacao-de-arquivos-de-estilo',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O ponto de entrada dos estilos',
    description:
      'O projeto separa os estilos em tokens, reset, base, layout, componentes e utilitários. Um build junta os arquivos a partir de `principal.css`.',
    instructions: ['Escolha o `principal.css` que mantém a ordem correta e funciona.'],
    hints: [
      'A ordem vai do mais genérico (afeta tudo, muda pouco) ao mais específico (afeta pouco e precisa vencer empates).',
      '`@import` só vale no início da folha. Depois de qualquer regra comum, ele é ignorado.',
    ],
    question: 'Qual ponto de entrada você usaria?',
    options: [
      {
        id: 'a',
        text: '`@import` de tokens, reset, base, layout, componentes e utilitários, nessa ordem, no início do arquivo.',
        feedback:
          'Correto. Os tokens não geram estilos; reset e base têm especificidade baixa; os utilitários vêm por último porque existem para ajustar casos pontuais.',
      },
      {
        id: 'b',
        text: '`@import` de tokens, reset, base, layout, utilitários e componentes, para que os componentes tenham a palavra final.',
        feedback:
          'Com os utilitários antes, uma classe como `.texto-centro` perde para a regra do componente com a mesma especificidade. É a receita para começar a usar `!important`.',
      },
      {
        id: 'c',
        text: 'Uma regra `body { margin: 0; }` no topo e, depois, os `@import` de tokens a utilitários, na ordem certa.',
        feedback:
          'Depois de uma regra comum, os `@import` são ignorados: nenhum dos arquivos seria carregado.',
      },
      {
        id: 'd',
        text: '`@import` de base, reset, tokens, layout, componentes e utilitários.',
        feedback:
          'O reset depois da base desfaz os estilos de elementos que a base acabou de definir. E os tokens costumam vir primeiro, como referência para o resto.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'A lista de imports documenta a ordem da cascata em um único lugar.',
        '`@import` precisa vir antes de qualquer outra regra (só `@charset` e declarações de `@layer` podem vir antes). Sem um build que junte os arquivos, prefira vários `<link>` no HTML, descobertos em paralelo.',
      ],
    },
  },
  {
    id: 'css-avancado-conflito-de-camadas',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'camadas-de-cascata-com-layer',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'Quem vence entre as camadas?',
    description:
      'O título abaixo é afetado por regras em três camadas e por uma regra fora de camadas.',
    instructions: ['Preveja a cor final do título.'],
    hints: [
      'Entre declarações normais, a ordem das camadas decide antes da especificidade; e estilos fora de camadas vencem todas as camadas.',
      'Com `!important`, a ordem das camadas se inverte: a primeira camada declarada passa a vencer.',
    ],
    question: 'Qual é a cor de `<h2 class="titulo texto-vermelho">`, dentro de `.cartao`?',
    code: {
      language: 'css',
      code: c(`
        @layer reset, componentes, utilitarios;

        @layer utilitarios {
          .texto-vermelho { color: red; }
        }
        @layer componentes {
          .cartao .titulo { color: blue; }
        }
        @layer reset {
          h2 { color: gray !important; }
        }

        h2 { color: black; }
      `),
    },
    options: [
      {
        id: 'a',
        text: 'Vermelho: `utilitarios` é a última camada declarada.',
        feedback:
          'Seria a resposta entre as camadas, se não houvesse estilos fora de camadas nem `!important`.',
      },
      {
        id: 'b',
        text: 'Azul: `.cartao .titulo` tem a maior especificidade.',
        feedback:
          'A especificidade só desempata dentro da mesma camada. Entre camadas, a ordem decide primeiro.',
      },
      {
        id: 'c',
        text: 'Preto: estilos fora de camadas vencem todas as camadas.',
        feedback:
          'Vale para declarações normais. Mas há um `!important` em jogo, e declarações importantes vencem as normais.',
      },
      {
        id: 'd',
        text: 'Cinza: entre declarações importantes, a primeira camada vence, e importantes vencem normais.',
        feedback:
          'Correto. O `!important` em `reset` vence tudo: importantes ficam acima das normais e, entre eles, a ordem das camadas é invertida.',
      },
    ],
    correctOptionId: 'd',
    solution: {
      explanation: [
        'Ordem de decisão: importância, depois camada, depois especificidade e, por fim, ordem no código.',
        'A inversão das camadas com `!important` é proposital: um reset pode marcar algo como importante (por exemplo, o atributo `hidden`) e ter a garantia de que nenhuma camada posterior o desfaça.',
      ],
    },
  },
  {
    id: 'css-avancado-organizar-em-camadas',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'camadas-de-cascata-com-layer',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'dificil',
    title: 'Trocar !important por camadas',
    description:
      'A folha usa um `#id` para estilizar os títulos dos cartões e, para que os utilitários vençam, `!important`. Reorganize-a com camadas.',
    instructions: [
      'Declare a ordem `@layer base, componentes, utilitarios;` no início.',
      'Coloque a regra de `h2` em `base`, a do título do cartão em `componentes` (com `.cartao h2`, sem o `#pagina`) e os utilitários em `utilitarios`.',
      'Remova todos os `!important` e o seletor de identificador.',
      'O resultado visual não muda.',
    ],
    hints: [
      'Camadas declaradas depois vencem as anteriores, seja qual for a especificidade.',
      'Com `utilitarios` como última camada, `.texto-centro` vence `.cartao h2` sem `!important`.',
      'A estrutura fica: `@layer base { h2 {...} } @layer componentes { .cartao h2 {...} } @layer utilitarios { .texto-centro {...} .destaque {...} }`.',
    ],
    starter: {
      html: c(`
        <main id="pagina">
          <h2>Cursos em destaque</h2>
          <article class="cartao">
            <h2>CSS Avançado</h2>
          </article>
          <article class="cartao">
            <h2 class="texto-centro destaque">Novo: HTML Avançado</h2>
          </article>
        </main>
      `),
      css: c(`
        h2 {
          color: #334155;
          text-align: left;
        }
        #pagina .cartao h2 {
          color: #0f172a;
          font-size: 1.25rem;
        }
        .texto-centro {
          text-align: center !important;
        }
        .destaque {
          color: #b91c1c !important;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'visual',
        kind: 'test',
        code: c(`
          const [secao, comum, especial] = [...document.querySelectorAll('h2')].map((h) => getComputedStyle(h));
          equal(secao.color, 'rgb(51, 65, 85)', 'Cor do título da seção:');
          equal([comum.color, comum.fontSize, comum.textAlign], ['rgb(15, 23, 42)', '20px', 'left'], 'Título de cartão comum:');
          equal([especial.color, especial.textAlign], ['rgb(185, 28, 28)', 'center'], 'Título com utilitários:');
        `),
        description: 'O resultado visual é o mesmo',
        hint: 'Confira se cada regra foi para a camada certa e se a declaração de ordem vem primeiro.',
      },
      {
        id: 'ordem',
        kind: 'test',
        code: c(`
          const folhas = [...document.styleSheets];
          const declaracao = folhas.flatMap((f) => [...f.cssRules]).find((r) => r instanceof CSSLayerStatementRule);
          assert(declaracao, 'Falta a declaração de ordem @layer base, componentes, utilitarios;');
          equal([...declaracao.nameList], ['base', 'componentes', 'utilitarios'], 'Ordem das camadas:');
          const blocos = folhas.flatMap((f) => [...f.cssRules]).filter((r) => r instanceof CSSLayerBlockRule);
          const camadaDe = (texto) => blocos.find((b) => [...b.cssRules].some((r) => r.selectorText?.includes(texto)))?.name;
          equal([camadaDe('texto-centro'), camadaDe('destaque'), camadaDe('cartao')], ['utilitarios', 'utilitarios', 'componentes'], 'Camada de cada regra:');
        `),
        description: 'As regras estão nas camadas planejadas',
        hint: 'Escreva `@layer base, componentes, utilitarios;` na primeira linha e envolva as regras com `@layer nome { ... }`.',
      },
      {
        id: 'sem-important',
        kind: 'source',
        file: 'css',
        pattern: '!\\s*important|#pagina',
        absent: true,
        description: 'Não há !important nem o seletor #pagina',
        hint: 'Com a ordem das camadas resolvida, nenhuma regra precisa de `!important` ou de um identificador para vencer.',
      },
    ],
    solution: {
      explanation: [
        'As camadas tornam explícita a intenção: utilitários vencem componentes, que vencem a base, independentemente dos seletores usados.',
        'Sem `!important` e sem `#id`, novas regras de componente podem ser escritas com uma classe só, e os utilitários continuam vencendo.',
      ],
      code: {
        css: c(`
          @layer base, componentes, utilitarios;

          @layer base {
            h2 {
              color: #334155;
              text-align: left;
            }
          }

          @layer componentes {
            .cartao h2 {
              color: #0f172a;
              font-size: 1.25rem;
            }
          }

          @layer utilitarios {
            .texto-centro {
              text-align: center;
            }
            .destaque {
              color: #b91c1c;
            }
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-reset-em-camada',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'reset-e-normalizacao-de-estilos',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Um reset que não briga com os componentes',
    description:
      'Escreva um reset moderno na camada `reset`, com especificidade zero, que não atrapalhe os estilos dos componentes. Cada regra deve ter um comentário com o motivo.',
    instructions: [
      'Todas as regras ficam dentro de `@layer reset` (a ordem `@layer reset, componentes;` já está declarada).',
      'Use `:where()` em todos os seletores, para especificidade mínima. Pseudoelementos não são aceitos dentro de `:where()`: escreva-os depois dele, como em `:where(*)::before`.',
      'Regras: `box-sizing: border-box` em todos os elementos e pseudoelementos; `margin: 0` no `body`; imagens com `display: block` e `max-width: 100%`; botões e campos com `font: inherit`.',
      'Comente cada regra com o motivo (pelo menos quatro comentários).',
    ],
    hints: [
      'Especificidade zero significa que qualquer regra de componente vence o reset, mesmo uma regra de elemento.',
      'Pseudoelementos não podem ficar dentro de `:where()`: escreva `:where(*), :where(*)::before, :where(*)::after { box-sizing: border-box; }`.',
      'Botões e campos não herdam a fonte da página por padrão; `font: inherit` resolve.',
    ],
    starter: {
      html: c(`
        <h1 class="titulo">Galeria do curso</h1>
        <div class="caixa">Largura com padding e borda</div>
        <img src="https://picsum.photos/seed/reset/1600/400" alt="Mesa de trabalho com um notebook" width="1600" height="400">
        <button class="botao" type="button">Ver mais</button>
      `),
      css: c(`
        @layer reset, componentes;

        @layer reset {
          /* Escreva o reset aqui */
        }

        @layer componentes {
          body { font-family: Georgia, serif; }
          .titulo { margin-bottom: 1rem; }
          .caixa { width: 200px; padding: 20px; border: 5px solid #2563eb; }
          .botao { padding: 0.5rem 1rem; }
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'box-sizing',
        kind: 'test',
        code: c(`
          equal(document.querySelector('.caixa').getBoundingClientRect().width, 200, 'Largura total da caixa (com padding e borda):');
          const regras = [...document.styleSheets].flatMap((f) => [...f.cssRules]).flatMap((r) => (r instanceof CSSLayerBlockRule ? [...r.cssRules] : []));
          assert(regras.some((r) => /::before/.test(r.selectorText ?? '') && /::after/.test(r.selectorText ?? '') && r.style.boxSizing === 'border-box'), 'A regra de box-sizing também deveria cobrir *::before e *::after.');
        `),
        description: 'box-sizing: border-box em elementos e pseudoelementos',
        hint: '`:where(*), :where(*)::before, :where(*)::after { box-sizing: border-box; }`. Dentro de `:where()`, `*::before` seria descartado.',
      },
      {
        id: 'elementos',
        kind: 'test',
        code: c(`
          equal(getComputedStyle(document.body).marginTop, '0px', 'Margem do body:');
          const img = getComputedStyle(document.querySelector('img'));
          equal([img.display, img.maxWidth], ['block', '100%'], 'display e max-width da imagem:');
          equal(getComputedStyle(document.querySelector('button')).fontFamily, getComputedStyle(document.body).fontFamily, 'Fonte do botão:');
        `),
        description: 'body sem margem, imagens fluidas e botões com a fonte da página',
        hint: '`:where(body) { margin: 0; }`, `:where(img) { display: block; max-width: 100%; }` e `:where(button, input, select, textarea) { font: inherit; }`.',
      },
      {
        id: 'especificidade-zero',
        kind: 'test',
        code: c(`
          const camada = [...document.styleSheets].flatMap((f) => [...f.cssRules]).find((r) => r instanceof CSSLayerBlockRule && r.name === 'reset');
          assert(camada && camada.cssRules.length >= 4, 'A camada reset deveria ter pelo menos quatro regras.');
          const fora = [...camada.cssRules].filter((r) => r.selectorText && r.selectorText.replace(/\\([^()]*\\)/g, '()').split(',').some((parte) => !/^:where\\(/.test(parte.trim()))).map((r) => r.selectorText);
          equal(fora, [], 'Seletores do reset fora de :where():');
          equal(getComputedStyle(document.querySelector('.titulo')).marginBottom, '16px', 'Margem inferior do título (componente):');
        `),
        description: 'O reset está na camada reset, com seletores em :where()',
        hint: 'Envolva cada seletor do reset em `:where(...)`. O componente `.titulo` continua definindo a própria margem.',
      },
      {
        id: 'comentarios',
        kind: 'source',
        file: 'css',
        pattern: '@layer\\s+reset\\s*\\{(?:[\\s\\S]*?\\/\\*[\\s\\S]*?\\*\\/){4}',
        description: 'Cada regra do reset está justificada em um comentário',
        hint: 'Exemplo: `/* Largura inclui padding e borda: facilita o cálculo de layouts */`.',
      },
    ],
    solution: {
      explanation: [
        '`:where()` zera a especificidade (só os pseudoelementos, escritos fora dele, somam (0,0,1)), e a camada `reset` fica antes de `componentes`: o reset nunca vence uma regra de componente.',
        'Cada regra resolve um incômodo concreto (cálculo de larguras, margem padrão, imagens que estouram o contêiner, botões com outra fonte). Um reset sem justificativa tende a crescer e a apagar estilos úteis do navegador.',
      ],
      code: {
        css: c(`
          @layer reset, componentes;

          @layer reset {
            /* Largura e altura incluem padding e borda: layouts mais previsíveis */
            :where(*), :where(*)::before, :where(*)::after {
              box-sizing: border-box;
            }
            /* Remove a margem padrão de 8px do body */
            :where(body) {
              margin: 0;
            }
            /* Imagens não estouram o contêiner e não deixam espaço de linha abaixo */
            :where(img, picture, video) {
              display: block;
              max-width: 100%;
            }
            /* Controles de formulário não herdam a fonte por padrão */
            :where(button, input, select, textarea) {
              font: inherit;
            }
          }

          @layer componentes {
            body { font-family: Georgia, serif; }
            .titulo { margin-bottom: 1rem; }
            .caixa { width: 200px; padding: 20px; border: 5px solid #2563eb; }
            .botao { padding: 0.5rem 1rem; }
          }
        `),
      },
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 3: Animações e desempenho de renderização
  // ---------------------------------------------------------------------------
  {
    id: 'css-avancado-carregador-animado',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'animacoes-com-keyframes',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Indicador de carregamento com três pontos',
    description:
      'Crie a animação do indicador de carregamento: três pontos que crescem e somem em sequência.',
    instructions: [
      'Crie `@keyframes pulsar` com pelo menos três pontos de parada (por exemplo, 0%, 40% e 100%), animando `transform` e `opacity`.',
      'Aplique em `.carregador span`: duração de 1.2s, repetição infinita e `ease-in-out`.',
      'Defasagem: o segundo ponto começa 0.2s depois do primeiro, e o terceiro, 0.4s depois.',
      'O texto "Carregando cursos" já está no HTML, para leitores de tela.',
    ],
    hints: [
      'Pontos de parada intermediários permitem formas como "cresce até 40% e volta": `0%, 80%, 100% { ... } 40% { ... }`.',
      '`animation: pulsar 1.2s ease-in-out infinite;` aplica a animação; `animation-delay` cria a defasagem.',
      'Use `:nth-child(2)` e `:nth-child(3)` para atrasar o segundo e o terceiro ponto.',
    ],
    starter: {
      html: c(`
        <div class="carregador" role="status">
          <span></span><span></span><span></span>
          <p class="visualmente-oculto">Carregando cursos</p>
        </div>
      `),
      css: c(`
        .carregador { display: flex; gap: 8px; }
        .carregador span { width: 12px; height: 12px; border-radius: 50%; background: #2563eb; }
        .visualmente-oculto {
          position: absolute; width: 1px; height: 1px; overflow: hidden;
          clip-path: inset(50%); white-space: nowrap;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'keyframes',
        kind: 'test',
        code: c(`
          const regra = [...document.styleSheets].flatMap((f) => [...f.cssRules]).find((r) => r instanceof CSSKeyframesRule && r.name === 'pulsar');
          assert(regra, 'Não há @keyframes pulsar.');
          const paradas = [...regra.cssRules].flatMap((k) => k.keyText.split(',')).map((t) => t.trim());
          assert(new Set(paradas).size >= 3, 'O @keyframes pulsar tem menos de três pontos de parada: ' + paradas.join(', '));
          const propriedades = [...regra.cssRules].flatMap((k) => [...k.style]);
          assert(propriedades.includes('opacity') && (propriedades.includes('transform') || propriedades.includes('scale')), 'Anime transform (ou scale) e opacity.');
        `),
        description: '@keyframes pulsar tem três ou mais pontos de parada',
        hint: 'Exemplo: `@keyframes pulsar { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1); opacity: 1; } }`.',
      },
      {
        id: 'aplicada',
        kind: 'test',
        code: c(`
          const estilo = getComputedStyle(document.querySelector('.carregador span'));
          equal([estilo.animationName, estilo.animationDuration, estilo.animationIterationCount, estilo.animationTimingFunction], ['pulsar', '1.2s', 'infinite', 'ease-in-out'], 'Nome, duração, repetição e ritmo:');
        `),
        description: 'Os pontos usam a animação com 1.2s, infinita e ease-in-out',
        hint: '`.carregador span { animation: pulsar 1.2s ease-in-out infinite; }`.',
      },
      {
        id: 'defasagem',
        kind: 'test',
        code: c(`
          const atrasos = [...document.querySelectorAll('.carregador span')].map((s) => parseFloat(getComputedStyle(s).animationDelay));
          const base = atrasos[0];
          equal(atrasos.map((a) => Math.round((a - base) * 10) / 10), [0, 0.2, 0.4], 'Atraso de cada ponto em relação ao primeiro (s):');
        `),
        description: 'Os pontos começam em sequência, com 0.2s de diferença',
        hint: '`.carregador span:nth-child(2) { animation-delay: 0.2s; } .carregador span:nth-child(3) { animation-delay: 0.4s; }`.',
      },
    ],
    solution: {
      explanation: [
        'Agrupar pontos de parada (`0%, 80%, 100%`) cria uma pausa no fim de cada ciclo; a defasagem faz a onda passar pelos três pontos.',
        '`transform` e `opacity` são animados na composição, sem recalcular layout (aula 3.4).',
        'Uma animação infinita como esta precisa de alternativa para quem prefere menos movimento (aula 3.5).',
      ],
      code: {
        css: c(`
          .carregador { display: flex; gap: 8px; }
          .carregador span {
            width: 12px; height: 12px; border-radius: 50%; background: #2563eb;
            animation: pulsar 1.2s ease-in-out infinite;
          }
          .carregador span:nth-child(2) { animation-delay: 0.2s; }
          .carregador span:nth-child(3) { animation-delay: 0.4s; }

          @keyframes pulsar {
            0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
            40% { transform: scale(1); opacity: 1; }
          }

          .visualmente-oculto {
            position: absolute; width: 1px; height: 1px; overflow: hidden;
            clip-path: inset(50%); white-space: nowrap;
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-controle-da-animacao',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'controle-de-animacoes-duracao-atraso-e-repeticao',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Duração, atraso, preenchimento e repetição',
    description: 'Complete as propriedades para que as duas animações se comportem como descrito.',
    instructions: [
      'O aviso entra em 300 ms, depois de 1 s de atraso. Durante o atraso, ele já fica no estado do primeiro quadro (invisível) e, no fim, permanece no último.',
      'O sino balança exatamente 3 vezes, indo e voltando (sem pular de volta para a posição inicial).',
    ],
    hints: [
      '`animation-fill-mode` decide o que vale antes (`backwards`) e depois (`forwards`) da animação. Para os dois casos, há um terceiro valor.',
      'Para alternar o sentido a cada repetição, use o valor de `animation-direction` que faz isso.',
    ],
    language: 'css',
    context: {
      html: c(`
        <p class="aviso">Novo módulo disponível!</p>
        <span class="sino" aria-hidden="true">🔔</span>
      `),
    },
    template: c(`
      @keyframes entrar {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes balancar {
        from { transform: rotate(-15deg); }
        to { transform: rotate(15deg); }
      }

      .aviso {
        animation-name: entrar;
        animation-duration: {{duracao}};
        animation-delay: {{atraso}};
        animation-fill-mode: {{preenchimento}};
      }

      .sino {
        display: inline-block;
        animation: balancar 0.6s ease-in-out {{repeticao}} {{direcao}};
      }
    `),
    blanks: [
      { id: 'duracao', label: 'Duração da entrada do aviso', size: 6 },
      { id: 'atraso', label: 'Atraso do aviso', size: 4 },
      { id: 'preenchimento', label: 'Preenchimento do aviso', size: 10 },
      { id: 'repeticao', label: 'Número de repetições do sino', size: 3 },
      { id: 'direcao', label: 'Direção da animação do sino', size: 10 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'aviso',
        kind: 'test',
        code: c(`
          const estilo = getComputedStyle(document.querySelector('.aviso'));
          equal([estilo.animationDuration, estilo.animationDelay], ['0.3s', '1s'], 'Duração e atraso do aviso:');
          equal(estilo.animationFillMode, 'both', 'Preenchimento do aviso:');
        `),
        description: 'O aviso entra em 300 ms, após 1 s, preenchendo antes e depois',
        hint: 'Duração `300ms`, atraso `1s` e `animation-fill-mode: both`.',
      },
      {
        id: 'sino',
        kind: 'test',
        code: c(`
          const estilo = getComputedStyle(document.querySelector('.sino'));
          equal([estilo.animationIterationCount, estilo.animationDirection], ['3', 'alternate'], 'Repetições e direção do sino:');
        `),
        description: 'O sino balança 3 vezes, alternando o sentido',
        hint: 'Repetição `3` e direção `alternate`.',
      },
    ],
    solution: {
      explanation: [
        '`backwards` aplica o primeiro quadro durante o atraso (o aviso não aparece antes da hora); `forwards` mantém o último quadro no fim. `both` faz as duas coisas.',
        'Com `alternate`, as repetições pares tocam ao contrário: o sino vai de -15° a 15° e volta, sem saltos. Com 3 repetições, ele termina em 15°.',
      ],
    },
  },
  {
    id: 'css-avancado-etapa-de-renderizacao',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'como-o-navegador-renderiza-layout-pintura-e-composicao',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O custo de cada mudança de estilo',
    description:
      'Depois de recalcular os estilos, o navegador pode precisar refazer o layout (geometria), a pintura (pixels) e a composição (montagem das camadas).',
    instructions: ['Indique se cada afirmação está correta.'],
    hints: [
      'Pergunte o que a mudança afeta: o tamanho ou a posição (layout), só a aparência (pintura), ou só a montagem de uma camada já pintada (composição).',
      'Etapas posteriores sempre acompanham as anteriores: quem refaz o layout também precisa pintar e compor.',
    ],
    statements: [
      {
        id: 'width',
        text: 'Mudar a `width` de um elemento pode exigir layout, pintura e composição.',
        answer: true,
        justification:
          'A largura altera a geometria do elemento e, muitas vezes, a dos vizinhos: o layout é refeito, e as etapas seguintes também.',
        hint: 'A largura muda a geometria?',
      },
      {
        id: 'cor',
        text: 'Mudar o `background-color` exige refazer o layout da página.',
        answer: false,
        justification: 'A cor não muda tamanho nem posição: basta pintar de novo e compor.',
        hint: 'A cor de fundo altera alguma medida?',
      },
      {
        id: 'transform',
        text: 'Animar `transform` em um elemento com camada própria pode ser feito só na etapa de composição.',
        answer: true,
        justification:
          'A camada já pintada é apenas movida, girada ou escalada na composição, sem layout nem nova pintura.',
        hint: 'O que precisa ser recalculado para mover uma imagem já pronta?',
      },
      {
        id: 'top',
        text: 'Animar `top` em um elemento com `position: relative` é tão barato quanto animar `transform: translateY()`.',
        answer: false,
        justification:
          '`top` é uma propriedade de layout: cada quadro passa por layout e pintura. `translateY` produz o mesmo deslocamento visual só na composição.',
        hint: '`top` é uma propriedade de geometria ou de composição?',
      },
      {
        id: 'leitura',
        text: 'Ler `offsetHeight` logo depois de mudar uma largura pelo JavaScript força o navegador a calcular o layout naquele momento.',
        answer: true,
        justification:
          'Para responder com o valor correto, o navegador precisa aplicar o layout pendente imediatamente (layout síncrono forçado). Alternar leituras e escritas em um laço causa "layout thrashing".',
        hint: 'O valor lido depende da mudança que acabou de ser feita?',
      },
    ],
    solution: {
      explanation: [
        'Propriedades de geometria (`width`, `top`, `margin`) acionam layout; de aparência (`color`, `background`, `box-shadow`), pintura; `transform` e `opacity` podem ficar só na composição.',
        'O painel Performance do DevTools mostra as etapas de cada quadro: é a forma de confirmar a previsão.',
      ],
    },
  },
  {
    id: 'css-avancado-animar-com-transform',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'propriedades-seguras-para-animar-e-will-change',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Um painel que desliza sem travar',
    description:
      'O painel lateral entra animando `left` e `width`, e alguém colocou `will-change` em todos os elementos "para acelerar". Em celulares, a animação engasga e a memória sobe. Corrija.',
    instructions: [
      'Reescreva `@keyframes deslizar` usando apenas `transform` e `opacity` (o painel entra da esquerda e aparece).',
      'O painel mantém a largura fixa de 300px, sem animá-la.',
      'Remova o `will-change` do seletor universal.',
    ],
    hints: [
      '`left` e `width` são propriedades de layout: cada quadro recalcula a geometria. `transform` e `opacity` podem ser feitas na composição.',
      'Para entrar da esquerda: `from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; }`.',
      '`will-change` cria camadas, e cada camada consome memória. Em todos os elementos, ele piora o desempenho; use-o só em casos medidos.',
    ],
    starter: {
      html: c(`
        <aside class="painel">
          <h2>Filtros</h2>
          <p>Escolha o nível e o tema dos cursos.</p>
        </aside>
      `),
      css: c(`
        * {
          will-change: transform, opacity, left, width;
        }
        .painel {
          position: relative;
          left: 0;
          width: 300px;
          padding: 1rem;
          background: #f1f5f9;
          animation: deslizar 400ms ease-out both;
        }
        @keyframes deslizar {
          from { left: -300px; width: 0; opacity: 0; }
          to { left: 0; width: 300px; opacity: 1; }
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'keyframes',
        kind: 'test',
        code: c(`
          const regra = [...document.styleSheets].flatMap((f) => [...f.cssRules]).find((r) => r instanceof CSSKeyframesRule && r.name === 'deslizar');
          assert(regra, 'Não há @keyframes deslizar.');
          const propriedades = [...new Set([...regra.cssRules].flatMap((k) => [...k.style]))];
          const proibidas = propriedades.filter((p) => !['transform', 'translate', 'opacity'].includes(p));
          equal(proibidas, [], 'Propriedades de layout no @keyframes deslizar:');
          assert(propriedades.some((p) => p === 'transform' || p === 'translate'), 'O painel deveria se deslocar com transform (ou translate).');
        `),
        description: 'A animação usa só transform e opacity',
        hint: 'Troque `left` por `transform: translateX(...)` e remova `width` dos quadros.',
      },
      {
        id: 'painel',
        kind: 'test',
        code: c(`
          const estilo = getComputedStyle(document.querySelector('.painel'));
          equal([estilo.animationName, estilo.width], ['deslizar', '300px'], 'Animação e largura do painel:');
        `),
        description: 'O painel usa a animação e mantém 300px de largura',
        hint: 'Mantenha `width: 300px` e `animation: deslizar 400ms ease-out both;` em `.painel`.',
      },
      {
        id: 'sem-will-change-global',
        kind: 'test',
        code: c(`
          const globais = [...document.styleSheets].flatMap((f) => [...f.cssRules]).filter((r) => r.selectorText?.trim() === '*' && r.style.willChange);
          equal(globais.length, 0, 'Regras com will-change no seletor universal:');
          equal(getComputedStyle(document.querySelector('h2')).willChange, 'auto', 'will-change do título:');
        `),
        description: 'Não há will-change em todos os elementos',
        hint: 'Apague a regra `* { will-change: ... }`.',
      },
    ],
    solution: {
      explanation: [
        '`translateX(-100%)` desloca o painel pela própria largura, com o mesmo efeito visual de animar `left`, mas sem recalcular o layout a cada quadro.',
        'O navegador já promove elementos com animações de `transform` e `opacity` durante a animação. `will-change` só se justifica para preparar uma animação que começa com interação, e deve ser medido no painel Performance.',
      ],
      code: {
        css: c(`
          .painel {
            width: 300px;
            padding: 1rem;
            background: #f1f5f9;
            animation: deslizar 400ms ease-out both;
          }
          @keyframes deslizar {
            from { transform: translateX(-100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `),
      },
    },
  },
  {
    id: 'css-avancado-pausar-animacao',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'animacoes-acessiveis',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'A faixa de parceiros que não para',
    description:
      'A faixa com os logotipos dos parceiros rola sem parar. Uma pessoa com déficit de atenção relatou que não consegue ler o texto ao lado, e outra, com distúrbio vestibular, sente tontura. Resolva os dois problemas.',
    instructions: [
      'Acrescente um botão "Pausar animação" (`type="button"`, `aria-pressed`) logo antes da faixa. Ao ser pressionado, ele pausa a rolagem; pressionado de novo, retoma.',
      'Use a classe `pausada` em `.faixa` e `animation-play-state` no CSS.',
      'Para quem pede menos movimento no sistema, a faixa não se move (`prefers-reduced-motion: reduce`).',
    ],
    hints: [
      'O critério 2.2.2 da WCAG pede um mecanismo de pausa para movimento que começa sozinho e dura mais de 5 segundos. O 2.3.3 trata de animações disparadas por interação; respeitar `prefers-reduced-motion` atende quem pede menos movimento.',
      '`.faixa.pausada { animation-play-state: paused; }`. No JavaScript, alterne a classe com `classList.toggle` e atualize `aria-pressed`.',
      '`@media (prefers-reduced-motion: reduce) { .faixa { animation: none; } }`.',
    ],
    starter: {
      html: c(`
        <section aria-labelledby="titulo-parceiros">
          <h2 id="titulo-parceiros">Parceiros</h2>
          <p>Empresas que contratam pessoas formadas no DevMaster.</p>
          <div class="janela">
            <ul class="faixa">
              <li>Aurora Tech</li><li>Banco Lume</li><li>Casa Digital</li><li>Delta Labs</li>
            </ul>
          </div>
        </section>
      `),
      css: c(`
        .janela { overflow: hidden; }
        .faixa {
          display: flex; gap: 3rem; margin: 0; padding: 0; list-style: none;
          animation: rolar 12s linear infinite;
        }
        @keyframes rolar {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `),
      javascript: '// Controle de pausa\n',
    },
    editable: ['html', 'css', 'javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'botao',
        kind: 'test',
        code: c(`
          const botao = document.querySelector('button[aria-pressed]');
          assert(botao, 'Não há um botão com aria-pressed.');
          equal(botao.type, 'button', 'type do botão:');
          assert(/pausar/i.test(botao.textContent), 'O texto do botão deveria dizer "Pausar animação".');
          equal(botao.getAttribute('aria-pressed'), 'false', 'aria-pressed inicial:');
        `),
        description: 'Há um botão de alternância para pausar a animação',
        hint: '`<button type="button" aria-pressed="false" class="pausar">Pausar animação</button>` antes da faixa.',
      },
      {
        id: 'pausa',
        kind: 'test',
        code: c(`
          const botao = document.querySelector('button[aria-pressed]');
          const faixa = document.querySelector('.faixa');
          botao.click();
          equal([getComputedStyle(faixa).animationPlayState, botao.getAttribute('aria-pressed')], ['paused', 'true'], 'Depois de pressionar:');
          botao.click();
          equal([getComputedStyle(faixa).animationPlayState, botao.getAttribute('aria-pressed')], ['running', 'false'], 'Depois de pressionar de novo:');
        `),
        description: 'O botão pausa e retoma a rolagem',
        hint: '`const pausada = faixa.classList.toggle("pausada"); botao.setAttribute("aria-pressed", String(pausada));`.',
      },
      {
        id: 'menos-movimento',
        kind: 'test',
        code: c(`
          const medias = [...document.styleSheets].flatMap((f) => [...f.cssRules]).filter((r) => r instanceof CSSMediaRule && /prefers-reduced-motion:\\s*reduce/.test(r.conditionText));
          assert(medias.length > 0, 'Falta @media (prefers-reduced-motion: reduce).');
          const faixa = document.querySelector('.faixa');
          const desliga = medias.some((m) => [...m.cssRules].some((r) => r.selectorText && faixa.matches(r.selectorText) && (/^none\\b/.test(r.style.animation) || r.style.animationName === 'none' || r.style.animationPlayState === 'paused')));
          assert(desliga, 'Dentro da media query, a faixa deveria ficar sem animação (animation: none).');
        `),
        description: 'Com prefers-reduced-motion, a faixa não se move',
        hint: '`@media (prefers-reduced-motion: reduce) { .faixa { animation: none; } }`.',
      },
    ],
    solution: {
      explanation: [
        'O botão de pausa atende ao critério 2.2.2 (Pausar, parar, ocultar) para qualquer pessoa, inclusive quem não configurou o sistema. `aria-pressed` informa o estado ao leitor de tela.',
        '`prefers-reduced-motion` remove o movimento para quem já pediu isso no sistema. Em vez de esconder a faixa, mantenha os logotipos visíveis e estáticos.',
      ],
      code: {
        html: c(`
          <section aria-labelledby="titulo-parceiros">
            <h2 id="titulo-parceiros">Parceiros</h2>
            <p>Empresas que contratam pessoas formadas no DevMaster.</p>
            <button type="button" class="pausar" aria-pressed="false">Pausar animação</button>
            <div class="janela">
              <ul class="faixa">
                <li>Aurora Tech</li><li>Banco Lume</li><li>Casa Digital</li><li>Delta Labs</li>
              </ul>
            </div>
          </section>
        `),
        css: c(`
          .janela { overflow: hidden; }
          .faixa {
            display: flex; gap: 3rem; margin: 0; padding: 0; list-style: none;
            animation: rolar 12s linear infinite;
          }
          .faixa.pausada {
            animation-play-state: paused;
          }
          @keyframes rolar {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .faixa { animation: none; }
          }
        `),
        javascript: c(`
          const botao = document.querySelector(".pausar");
          const faixa = document.querySelector(".faixa");

          botao.addEventListener("click", () => {
            const pausada = faixa.classList.toggle("pausada");
            botao.setAttribute("aria-pressed", String(pausada));
          });
        `),
      },
    },
  },
];
