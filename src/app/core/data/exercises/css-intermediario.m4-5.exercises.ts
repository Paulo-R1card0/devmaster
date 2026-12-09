import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// CSS Intermediário: exercícios dos módulos 4 e 5 produzidos na Etapa 10.

const course = 'css-intermediario';

/** Regras de folhas de estilo, inclusive dentro de @media (usado nos testes). */
const RULES = c(`
  const regras = [];
  const percorrer = (lista, media) => {
    for (const r of lista) {
      if (r.media) percorrer(r.cssRules, r.conditionText || r.media.mediaText);
      else if (r.selectorText) regras.push({ seletor: r.selectorText, estilo: r.style, media });
    }
  };
  for (const folha of document.styleSheets) percorrer(folha.cssRules, null);
`);

export const EXERCISES_M4_M5: readonly Exercise[] = [
  {
    id: 'css-intermediario-transicao-do-botao',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'propriedades-de-transicao-e-funcoes-de-tempo',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'facil',
    title: 'Uma transição só no que muda',
    description:
      'Complete a transição para que só a cor de fundo do botão mude suavemente, de forma rápida e desacelerando no fim.',
    instructions: [
      'Anime apenas a cor de fundo (evite `all`).',
      'A duração fica entre 150ms e 300ms: interações rápidas não devem fazer o usuário esperar.',
      'Use a função de tempo que desacelera no fim do movimento.',
    ],
    hints: [
      'A propriedade alterada no `:hover` é `background-color`.',
      'Durações aceitam `ms` ou `s`: `200ms` é o mesmo que `0.2s`.',
      'A função que começa rápido e desacelera no fim é `ease-out`.',
    ],
    language: 'css',
    template: c(`
      .botao {
        background-color: #2563eb;
        color: #ffffff;
        border: 0;
        padding: 10px 18px;
        border-radius: 6px;
        transition: {{propriedade}} {{duracao}} {{funcao}};
      }
      .botao:hover {
        background-color: #1d4ed8;
      }
    `),
    blanks: [
      { id: 'propriedade', label: 'Propriedade animada', size: 16 },
      { id: 'duracao', label: 'Duração', size: 6 },
      { id: 'funcao', label: 'Função de tempo', size: 8 },
    ],
    context: { html: '<button class="botao" type="button">Salvar</button>' },
    environment: 'dom',
    checks: [
      {
        id: 'propriedade',
        kind: 'style',
        selector: '.botao',
        property: 'transition-property',
        equals: ['background-color', 'background'],
        description: 'Só a cor de fundo é animada',
        hint: 'Escreva `background-color` em vez de `all`.',
      },
      {
        id: 'duracao',
        kind: 'test',
        code: c(`
          const valor = getComputedStyle(document.querySelector('.botao')).transitionDuration;
          const segundos = parseFloat(valor);
          assert(segundos >= 0.15 && segundos <= 0.3, 'A duração deve ficar entre 150ms e 300ms (recebi ' + valor + ').');
        `),
        description: 'A duração fica entre 150ms e 300ms',
        hint: 'Experimente `200ms`.',
      },
      {
        id: 'funcao',
        kind: 'style',
        selector: '.botao',
        property: 'transition-timing-function',
        equals: ['ease-out'],
        description: 'A transição desacelera no fim (ease-out)',
        hint: '`ease-out` dá a sensação de resposta imediata.',
      },
    ],
    solution: {
      explanation: [
        'Animar só a propriedade que muda evita transições inesperadas quando outras propriedades mudam.',
        'Durações curtas com `ease-out` deixam a interface responsiva.',
      ],
    },
  },
  {
    id: 'css-intermediario-estados-do-link',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'estados-interativos-hover-focus-e-active',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'O menu que sumia para quem usa teclado',
    description:
      'Neste menu, o contorno de foco foi removido e o destaque só aparece com o mouse. Corrija os estados para que o teclado também funcione.',
    instructions: [
      'Remova a regra que apaga o contorno de foco (`outline: none`).',
      'Crie um estilo de `:focus-visible` com um `outline` visível.',
      'O destaque do `:hover` também deve valer para `:focus-visible`, na mesma regra.',
      'Acrescente um estilo de `:active`, para indicar o clique.',
    ],
    hints: [
      'Remover o `outline` sem colocar outra indicação deixa quem usa teclado sem saber onde está.',
      'Uma regra pode ter vários seletores: `.menu a:hover, .menu a:focus-visible { ... }`.',
      '`outline-offset` afasta o contorno do texto e melhora a leitura.',
    ],
    starter: {
      html: c(`
        <nav class="menu" aria-label="Principal">
          <a href="#">Início</a>
          <a href="#">Cursos</a>
          <a href="#">Contato</a>
        </nav>
      `),
      css: c(`
        .menu { display: flex; gap: 12px; }
        .menu a { color: #1d4ed8; padding: 6px 10px; border-radius: 4px; text-decoration: none; }
        .menu a:focus { outline: none; }
        .menu a:hover { background: #dbeafe; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'sem-outline-none',
        kind: 'source',
        file: 'css',
        pattern: 'outline\\s*:\\s*(none|0)\\b',
        absent: true,
        description: 'O contorno de foco não é removido',
        hint: 'Apague a regra `.menu a:focus { outline: none; }`.',
      },
      {
        id: 'focus-visible',
        kind: 'css-rule',
        selectorPattern: ':focus-visible',
        property: 'outline',
        description: 'Há um outline para :focus-visible',
        hint: 'Exemplo: `.menu a:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }`.',
      },
      {
        id: 'hover-e-foco',
        kind: 'css-rule',
        selectorPattern:
          ':hover[\\s\\S]*,[\\s\\S]*:focus-visible|:focus-visible[\\s\\S]*,[\\s\\S]*:hover',
        description: 'O destaque do hover também vale para o foco',
        hint: 'Junte os seletores: `.menu a:hover, .menu a:focus-visible { background: #dbeafe; }`.',
      },
      {
        id: 'active',
        kind: 'css-rule',
        selectorPattern: ':active',
        description: 'Há um estilo para :active',
        hint: 'Exemplo: `.menu a:active { background: #bfdbfe; }`.',
      },
    ],
    solution: {
      explanation: [
        '`:focus-visible` mostra o contorno quando o foco vem do teclado, sem exibi-lo em cliques de mouse.',
        'Todo efeito de `:hover` que transmite informação deve ter um equivalente de foco.',
      ],
      code: {
        css: c(`
          .menu { display: flex; gap: 12px; }
          .menu a { color: #1d4ed8; padding: 6px 10px; border-radius: 4px; text-decoration: none; }
          .menu a:hover,
          .menu a:focus-visible { background: #dbeafe; }
          .menu a:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }
          .menu a:active { background: #bfdbfe; }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-transformacoes',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'transformacoes-2d-translate-rotate-e-scale',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O cartão que cresce no hover',
    description:
      'Transformações mudam como o elemento é desenhado, não o espaço que ele ocupa no layout.',
    instructions: ['Leia o CSS e escolha o que acontece.'],
    question:
      'Três cartões estão lado a lado em uma grade. Ao passar o mouse sobre o do meio, o que acontece com os vizinhos?',
    code: {
      language: 'css',
      code: c(`
        .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .cartao { transition: transform 200ms ease-out; }
        .cartao:hover { transform: scale(1.1); }
      `),
    },
    options: [
      {
        id: 'a',
        text: 'Os vizinhos são empurrados para os lados para abrir espaço.',
        feedback:
          'Isso aconteceria se a largura mudasse. `transform` não altera o layout: o espaço reservado para o cartão continua o mesmo.',
      },
      {
        id: 'b',
        text: 'Os vizinhos não se movem; o cartão ampliado pode se sobrepor a eles.',
        feedback:
          'Correto. A transformação é aplicada depois do layout. Com `scale(1.1)` e 16px de espaço, o cartão pode cobrir parte dos vizinhos.',
      },
      {
        id: 'c',
        text: 'Os vizinhos encolhem para compensar.',
        feedback:
          'A grade não recalcula as colunas por causa de uma transformação: os vizinhos mantêm o tamanho.',
      },
      {
        id: 'd',
        text: 'Nada acontece, porque `scale` só funciona em imagens.',
        feedback:
          '`transform` funciona em qualquer elemento que gera uma caixa (exceto alguns inline).',
      },
    ],
    correctOptionId: 'b',
    hints: [
      'Pense no momento em que a transformação é aplicada: antes ou depois de o navegador calcular as posições?',
      'Compare com `width: 110%`: o que mudaria no layout nesse caso?',
    ],
    solution: {
      explanation: [
        '`transform` não move nem redimensiona o espaço no layout; por isso é barato de animar e não empurra os vizinhos.',
        'Para evitar sobreposições indesejadas, use escalas pequenas ou um espaço (`gap`) maior.',
      ],
    },
  },
  {
    id: 'css-intermediario-movimento-reduzido',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'movimento-e-acessibilidade-com-prefers-reduced-motion',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Movimento só para quem quer',
    description:
      'O aviso pulsa sem parar e os cartões sobem no hover. Modifique o CSS para respeitar quem pediu ao sistema para reduzir o movimento.',
    instructions: [
      'Crie uma media query `prefers-reduced-motion: reduce`.',
      'Dentro dela, desligue a animação do `.aviso` (`animation: none`).',
      'Também dentro dela, o `.cartao:hover` não deve se mover (`transform: none`), mas continua com a mudança de borda.',
      'Fora dela, mantenha o comportamento atual para quem não pediu redução.',
    ],
    hints: [
      'A sintaxe é `@media (prefers-reduced-motion: reduce) { ... }`.',
      'Dentro da media query, repita os seletores e anule só o movimento.',
      'Reduzir movimento não é tirar todo o retorno visual: a cor da borda continua indicando o hover.',
    ],
    starter: {
      html: c(`
        <p class="aviso">Inscrições encerram hoje!</p>
        <div class="cartao">Curso de HTML</div>
      `),
      css: c(`
        @keyframes pulsar {
          50% { transform: scale(1.05); }
        }
        .aviso { animation: pulsar 1s infinite; }
        .cartao {
          border: 2px solid #cbd5e1;
          padding: 16px;
          transition: transform 200ms ease-out, border-color 200ms ease-out;
        }
        .cartao:hover {
          transform: translateY(-4px);
          border-color: #2563eb;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'media',
        kind: 'test',
        code: c(`
          ${RULES}
          assert(regras.some((r) => r.media && /prefers-reduced-motion:\\s*reduce/.test(r.media)), 'Não encontrei regras dentro de @media (prefers-reduced-motion: reduce).');
        `),
        description: 'Há uma media query prefers-reduced-motion: reduce',
        hint: 'Escreva `@media (prefers-reduced-motion: reduce) { }` no fim do CSS.',
      },
      {
        id: 'aviso',
        kind: 'test',
        code: c(`
          ${RULES}
          const r = regras.find((r) => r.media && /reduce/.test(r.media) && /\\.aviso/.test(r.seletor));
          assert(r, 'Falta a regra .aviso dentro da media query.');
          const nome = r.estilo.getPropertyValue('animation-name') || r.estilo.getPropertyValue('animation');
          assert(/none/.test(nome), 'Dentro da media query, o .aviso deve ter animation: none.');
        `),
        description: 'A animação do aviso é desligada',
        hint: '`.aviso { animation: none; }` dentro da media query.',
      },
      {
        id: 'cartao',
        kind: 'test',
        code: c(`
          ${RULES}
          const r = regras.find((r) => r.media && /reduce/.test(r.media) && /\\.cartao:hover/.test(r.seletor));
          assert(r, 'Falta a regra .cartao:hover dentro da media query.');
          equal(r.estilo.getPropertyValue('transform'), 'none', 'transform do .cartao:hover com movimento reduzido:');
        `),
        description: 'O cartão não se move no hover',
        hint: '`.cartao:hover { transform: none; }` dentro da media query.',
      },
      {
        id: 'mantido',
        kind: 'test',
        code: c(`
          ${RULES}
          const fora = regras.filter((r) => !r.media);
          assert(fora.some((r) => /\\.aviso/.test(r.seletor) && /pulsar/.test(r.estilo.getPropertyValue('animation-name') || r.estilo.getPropertyValue('animation'))), 'Fora da media query, o aviso deve continuar com a animação.');
          assert(fora.some((r) => /\\.cartao:hover/.test(r.seletor) && r.estilo.getPropertyValue('border-color')), 'O hover deve continuar mudando a cor da borda.');
        `),
        description: 'Fora da media query, o comportamento continua o mesmo',
        hint: 'Não apague as regras originais: a media query só as ajusta.',
      },
    ],
    solution: {
      explanation: [
        '`prefers-reduced-motion` lê uma configuração do sistema usada por pessoas com tontura, enxaqueca ou distúrbios vestibulares.',
        'Reduzir o movimento mantém o retorno visual (cor, borda), mas tira deslocamentos e animações contínuas.',
      ],
      code: {
        css: c(`
          @keyframes pulsar {
            50% { transform: scale(1.05); }
          }
          .aviso { animation: pulsar 1s infinite; }
          .cartao {
            border: 2px solid #cbd5e1;
            padding: 16px;
            transition: transform 200ms ease-out, border-color 200ms ease-out;
          }
          .cartao:hover {
            transform: translateY(-4px);
            border-color: #2563eb;
          }

          @media (prefers-reduced-motion: reduce) {
            .aviso { animation: none; }
            .cartao:hover { transform: none; }
          }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-variacoes-do-botao',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'custom-properties-em-componentes-variacoes-e-estados',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Variações de botão com custom properties',
    description:
      'Construa um botão cujas variações apenas trocam custom properties, sem repetir as declarações de cor.',
    instructions: [
      'Em `.botao`, defina `--botao-fundo: #2563eb` e `--botao-texto: #ffffff`, e use-as em `background-color` e `color` com `var()`.',
      '`.botao--perigo` só redefine `--botao-fundo` para `#dc2626`.',
      '`.botao--secundario` só redefine `--botao-fundo: transparent` e `--botao-texto: #2563eb`.',
      'As regras das variações não declaram `background-color` nem `color` diretamente.',
    ],
    hints: [
      'O componente lê as variáveis; as variações apenas mudam os valores.',
      'Exemplo: `.botao { background-color: var(--botao-fundo); }` e `.botao--perigo { --botao-fundo: #dc2626; }`.',
      'Custom properties são herdadas e recalculadas para cada elemento: a mesma regra produz cores diferentes.',
    ],
    starter: {
      html: c(`
        <button class="botao" type="button">Salvar</button>
        <button class="botao botao--perigo" type="button">Excluir</button>
        <button class="botao botao--secundario" type="button">Cancelar</button>
      `),
      css: c(`
        .botao {
          border: 2px solid #2563eb;
          padding: 10px 18px;
          border-radius: 6px;
          font: inherit;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'cores',
        kind: 'test',
        code: c(`
          const cor = (sel, prop) => getComputedStyle(document.querySelector(sel))[prop];
          equal(cor('.botao:not([class*="--"])', 'backgroundColor'), 'rgb(37, 99, 235)', 'Fundo do botão padrão:');
          equal(cor('.botao--perigo', 'backgroundColor'), 'rgb(220, 38, 38)', 'Fundo do botão de perigo:');
          equal(cor('.botao--secundario', 'backgroundColor'), 'rgba(0, 0, 0, 0)', 'Fundo do botão secundário:');
          equal(cor('.botao--secundario', 'color'), 'rgb(37, 99, 235)', 'Texto do botão secundário:');
        `),
        description: 'Cada variação tem as cores pedidas',
        hint: 'Confira os valores: azul `#2563eb`, vermelho `#dc2626` e `transparent`.',
      },
      {
        id: 'usa-var',
        kind: 'source',
        file: 'css',
        pattern: 'background-color\\s*:\\s*var\\(\\s*--botao-fundo',
        description: 'O botão usa var(--botao-fundo) no fundo',
        hint: 'Em `.botao`: `background-color: var(--botao-fundo);`.',
      },
      {
        id: 'so-variaveis',
        kind: 'test',
        code: c(`
          ${RULES}
          const variacoes = regras.filter((r) => /--(perigo|secundario)/.test(r.seletor));
          assert(variacoes.length >= 2, 'Crie as regras .botao--perigo e .botao--secundario.');
          for (const r of variacoes) {
            assert(!r.estilo.getPropertyValue('background-color') && !r.estilo.getPropertyValue('background'), r.seletor + ' declara o fundo diretamente.');
            assert(!r.estilo.getPropertyValue('color'), r.seletor + ' declara a cor do texto diretamente.');
            assert(r.estilo.getPropertyValue('--botao-fundo'), r.seletor + ' deveria redefinir --botao-fundo.');
          }
        `),
        description: 'As variações só redefinem custom properties',
        hint: 'Nas variações, escreva apenas `--botao-fundo` e `--botao-texto`.',
      },
    ],
    solution: {
      explanation: [
        'O componente declara uma vez como usa as cores; cada variação só troca os valores.',
        'Para criar uma nova variação, basta uma regra com duas linhas.',
      ],
      code: {
        css: c(`
          .botao {
            --botao-fundo: #2563eb;
            --botao-texto: #ffffff;
            background-color: var(--botao-fundo);
            color: var(--botao-texto);
            border: 2px solid #2563eb;
            padding: 10px 18px;
            border-radius: 6px;
            font: inherit;
          }
          .botao--perigo { --botao-fundo: #dc2626; }
          .botao--secundario {
            --botao-fundo: transparent;
            --botao-texto: #2563eb;
          }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-estados-do-formulario',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'pseudo-classes-de-formulario-e-pseudo-elementos-na-pratica',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Estados do formulário só com CSS',
    description:
      'Use pseudo-classes e pseudo-elementos para indicar campos obrigatórios, erros e campos desativados, sem JavaScript e sem classes extras.',
    instructions: [
      'O rótulo de um campo obrigatório recebe um " *" depois do texto, com `::after`. Use `label:has(+ input:required)::after`.',
      'Campos inválidos ganham borda vermelha, mas só depois que o usuário interagir: use `:user-invalid`.',
      'Campos desativados têm `opacity: 0.6` e `cursor: not-allowed`.',
      'Não mude o HTML.',
    ],
    hints: [
      '`:invalid` marca o campo como erro antes mesmo de o usuário digitar; `:user-invalid` espera a interação.',
      'O conteúdo gerado por `::after` precisa da propriedade `content`.',
      '`:has(+ input:required)` seleciona o rótulo que vem imediatamente antes de um campo obrigatório.',
    ],
    starter: {
      html: c(`
        <form class="formulario">
          <label for="nome">Nome</label>
          <input id="nome" name="nome" required>

          <label for="apelido">Apelido</label>
          <input id="apelido" name="apelido">

          <label for="turma">Turma</label>
          <input id="turma" name="turma" value="3º A" disabled>
        </form>
      `),
      css: c(`
        .formulario { display: grid; gap: 6px; max-width: 320px; font-family: system-ui, sans-serif; }
        .formulario input { border: 2px solid #94a3b8; padding: 6px; border-radius: 4px; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'obrigatorio',
        kind: 'test',
        code: c(`
          const depois = (id) => getComputedStyle(document.querySelector('label[for=' + id + ']'), '::after').content;
          assert(/\\*/.test(depois('nome')), 'O rótulo do campo obrigatório não recebeu o asterisco.');
          assert(!/\\*/.test(depois('apelido')), 'O rótulo de um campo opcional recebeu o asterisco.');
        `),
        description: 'Só os rótulos de campos obrigatórios recebem o asterisco',
        hint: '`label:has(+ input:required)::after { content: " *"; }`.',
      },
      {
        id: 'user-invalid',
        kind: 'css-rule',
        selectorPattern: ':user-invalid',
        property: 'border-color',
        description: 'Campos inválidos ganham borda vermelha após a interação',
        hint: 'Exemplo: `.formulario input:user-invalid { border-color: #dc2626; }`.',
      },
      {
        id: 'sem-invalid-direto',
        kind: 'test',
        code: c(`
          ${RULES}
          assert(!regras.some((r) => /:invalid/.test(r.seletor.replace(/:user-invalid/g, ''))), 'Use :user-invalid em vez de :invalid, para não mostrar erro antes da interação.');
        `),
        description: 'O erro não aparece antes da interação',
        hint: 'Troque `:invalid` por `:user-invalid`.',
      },
      {
        id: 'desativado',
        kind: 'test',
        code: c(`
          const estilo = getComputedStyle(document.querySelector('#turma'));
          equal(estilo.opacity, '0.6', 'opacity do campo desativado:');
          equal(estilo.cursor, 'not-allowed', 'cursor do campo desativado:');
        `),
        description: 'Campos desativados ficam esmaecidos e com cursor not-allowed',
        hint: '`.formulario input:disabled { opacity: 0.6; cursor: not-allowed; }`.',
      },
    ],
    solution: {
      explanation: [
        'As pseudo-classes refletem o estado real do campo: o CSS acompanha o HTML sem classes extras nem JavaScript.',
        '`:user-invalid` evita mostrar erros antes de o usuário ter a chance de preencher o campo.',
      ],
      code: {
        css: c(`
          .formulario { display: grid; gap: 6px; max-width: 320px; font-family: system-ui, sans-serif; }
          .formulario input { border: 2px solid #94a3b8; padding: 6px; border-radius: 4px; }
          .formulario label:has(+ input:required)::after { content: " *"; color: #dc2626; }
          .formulario input:user-invalid { border-color: #dc2626; }
          .formulario input:disabled { opacity: 0.6; cursor: not-allowed; }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-componente-cartao',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'componentes-reutilizaveis-base-variacoes-e-composicao',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Um cartão que funciona em qualquer lugar',
    description:
      'A equipe vai usar o mesmo cartão na página inicial, na busca e no painel do aluno. Escreva o CSS do componente para que ele funcione em qualquer contexto.',
    instructions: [
      'Estilize o componente só com classes: `.cartao`, `.cartao__titulo`, `.cartao__texto` e a variação `.cartao--destaque`.',
      'O componente não define margem externa: o espaço entre os cartões é responsabilidade de quem os organiza (a `.lista`, com `gap`).',
      'A variação `.cartao--destaque` troca a cor da borda para `#f59e0b`.',
      'Não use seletores de `id` nem seletores que dependam de onde o cartão está (como `.lista .cartao`).',
    ],
    hints: [
      'Um componente reutilizável não sabe onde será colocado: nada de margens externas nem seletores de contexto.',
      'Dê a `.lista` um `display: grid` (ou `flex`) com `gap`.',
      'A variação é uma classe extra no mesmo elemento: `<article class="cartao cartao--destaque">`.',
    ],
    starter: {
      html: c(`
        <div class="lista">
          <article class="cartao">
            <h2 class="cartao__titulo">HTML Intermediário</h2>
            <p class="cartao__texto">Formulários, mídia e metadados.</p>
          </article>
          <article class="cartao cartao--destaque">
            <h2 class="cartao__titulo">CSS Intermediário</h2>
            <p class="cartao__texto">Grid, responsividade e componentes.</p>
          </article>
        </div>
      `),
      css: c(`
        #lista article { margin-bottom: 16px; border: 2px solid #cbd5e1; padding: 16px; }
        .lista .cartao h2 { margin: 0 0 8px; font-size: 1.2rem; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'classes',
        kind: 'test',
        code: c(`
          ${RULES}
          for (const r of regras) {
            assert(!/#/.test(r.seletor), 'O seletor ' + r.seletor + ' usa id.');
            assert(!/\\.lista\\s+\\.cartao/.test(r.seletor), 'O seletor ' + r.seletor + ' depende do contexto (.lista .cartao).');
          }
          assert(regras.some((r) => /^\\.cartao$/.test(r.seletor)), 'Crie a regra base .cartao.');
        `),
        description: 'O componente é estilizado só por classes, sem depender do contexto',
        hint: 'Troque `#lista article` e `.lista .cartao h2` por `.cartao` e `.cartao__titulo`.',
      },
      {
        id: 'sem-margem',
        kind: 'test',
        code: c(`
          for (const cartao of document.querySelectorAll('.cartao')) {
            const e = getComputedStyle(cartao);
            assert(e.marginTop === '0px' && e.marginBottom === '0px', 'O cartão tem margem externa.');
          }
          const gap = getComputedStyle(document.querySelector('.lista')).rowGap;
          assert(gap !== 'normal' && parseFloat(gap) > 0, 'A .lista deve separar os cartões com gap.');
        `),
        description: 'O espaçamento vem da lista (gap), não do cartão',
        hint: 'Retire a margem do cartão e use `.lista { display: grid; gap: 16px; }`.',
      },
      {
        id: 'variacao',
        kind: 'test',
        code: c(`
          const [comum, destaque] = document.querySelectorAll('.cartao');
          equal(getComputedStyle(destaque).borderTopColor, 'rgb(245, 158, 11)', 'Borda do cartão em destaque:');
          assert(getComputedStyle(comum).borderTopColor !== 'rgb(245, 158, 11)', 'O cartão comum também ficou com a borda de destaque.');
          assert(parseFloat(getComputedStyle(comum).borderTopWidth) > 0, 'O cartão comum perdeu a borda.');
        `),
        description: 'A variação de destaque troca a cor da borda',
        hint: '`.cartao--destaque { border-color: #f59e0b; }`.',
      },
      {
        id: 'elementos',
        kind: 'css-rule',
        selectorPattern: '^\\.cartao__titulo$',
        description: 'O título do cartão tem uma classe própria',
        hint: 'Use `.cartao__titulo` em vez de `.lista .cartao h2`.',
      },
    ],
    solution: {
      explanation: [
        'Com classes de especificidade baixa e sem margens externas, o cartão funciona em qualquer lista, grade ou coluna.',
        'O espaçamento entre componentes é decidido pelo contêiner, o que facilita reorganizar a página.',
      ],
      code: {
        css: c(`
          .lista { display: grid; gap: 16px; }

          .cartao { border: 2px solid #cbd5e1; border-radius: 8px; padding: 16px; }
          .cartao--destaque { border-color: #f59e0b; }
          .cartao__titulo { margin: 0 0 8px; font-size: 1.2rem; }
          .cartao__texto { margin: 0; }
        `),
      },
    },
  },
  {
    id: 'css-intermediario-catalogo-integrador',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'refatorando-uma-folha-de-estilos',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: refatorar o catálogo',
    description:
      'O CSS deste catálogo funciona, mas é difícil de manter: cores repetidas, `!important`, seletores de id e uma grade que transborda no celular. Refatore sem mudar a aparência na tela larga.',
    instructions: [
      'Crie em `:root` custom properties para as três cores repetidas e use-as com `var()`.',
      'Remova todos os `!important` e os seletores de `id`; o HTML já tem as classes necessárias.',
      'Troque as colunas fixas da `.catalogo` por uma grade automática com `repeat(auto-fit, minmax(220px, 1fr))`.',
      'Acrescente um estilo de `:focus-visible` aos links dos cartões.',
      'As cores finais devem continuar as mesmas.',
    ],
    hints: [
      'Comece listando as cores que se repetem: cada uma vira uma custom property.',
      'Sem `!important`, a regra mais específica ou a última vence: reorganize as regras em vez de forçar.',
      'Faça uma mudança de cada vez e confira a aparência no laboratório depois de cada uma.',
    ],
    starter: {
      html: c(`
        <main id="pagina" class="pagina">
          <h1 class="pagina__titulo">Catálogo de cursos</h1>
          <div id="catalogo" class="catalogo">
            <article class="curso"><h2 class="curso__titulo">HTML</h2><a class="curso__link" href="#">Ver curso</a></article>
            <article class="curso"><h2 class="curso__titulo">CSS</h2><a class="curso__link" href="#">Ver curso</a></article>
            <article class="curso"><h2 class="curso__titulo">JavaScript</h2><a class="curso__link" href="#">Ver curso</a></article>
          </div>
        </main>
      `),
      css: c(`
        #pagina { font-family: system-ui, sans-serif; color: #0f172a; }
        .pagina__titulo { color: #1d4ed8 !important; }
        #catalogo { display: grid; grid-template-columns: 300px 300px 300px; gap: 16px; }
        .curso { border: 2px solid #cbd5e1; padding: 16px; border-radius: 8px; }
        .curso__titulo { color: #0f172a; margin: 0 0 8px; }
        .curso__link { color: #1d4ed8 !important; font-weight: 600; }
        #catalogo .curso:hover { border-color: #1d4ed8; }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'variaveis',
        kind: 'test',
        code: c(`
          ${RULES}
          const root = regras.find((r) => r.seletor === ':root');
          assert(root, 'Crie a regra :root com as custom properties.');
          const nomes = Array.from(root.estilo).filter((p) => p.startsWith('--'));
          assert(nomes.length >= 3, 'Defina pelo menos três custom properties em :root.');
        `),
        description: 'As cores estão em custom properties no :root',
        hint: 'Exemplo: `:root { --cor-texto: #0f172a; --cor-destaque: #1d4ed8; --cor-borda: #cbd5e1; }`.',
      },
      {
        id: 'usa-var',
        kind: 'test',
        code: c(`
          ${RULES}
          const usos = regras.filter((r) => /var\\(--/.test(r.estilo.cssText)).length;
          assert(usos >= 3, 'As cores devem ser usadas com var() em pelo menos três regras.');
          const literais = regras.filter((r) => r.seletor !== ':root' && /#(0f172a|1d4ed8|cbd5e1)\\b/i.test(r.estilo.cssText));
          assert(!literais.length, 'Ainda há cores escritas diretamente em: ' + literais.map((r) => r.seletor).join(', '));
        `),
        description: 'As regras usam var() em vez de repetir as cores',
        hint: 'Troque cada `#1d4ed8` (e as outras cores) por `var(--...)`.',
      },
      {
        id: 'sem-important',
        kind: 'source',
        file: 'css',
        pattern: '!\\s*important',
        absent: true,
        description: 'Não há !important',
        hint: 'Retire os `!important`; sem os seletores de id, eles deixam de ser necessários.',
      },
      {
        id: 'sem-id',
        kind: 'test',
        code: c(`
          ${RULES}
          const comId = regras.filter((r) => /#/.test(r.seletor));
          assert(!comId.length, 'Seletores com id: ' + comId.map((r) => r.seletor).join(', '));
        `),
        description: 'Não há seletores de id',
        hint: 'Use as classes `.pagina` e `.catalogo`.',
      },
      {
        id: 'grade-automatica',
        kind: 'test',
        code: c(`
          const catalogo = document.querySelector('.catalogo');
          catalogo.style.width = '340px';
          const cursos = Array.from(catalogo.children).map((c) => c.getBoundingClientRect());
          const limite = catalogo.getBoundingClientRect().right;
          catalogo.style.width = '';
          for (const r of cursos) assert(r.right <= limite + 1, 'Com 340px, um cartão passa da borda do catálogo.');
          const larga = Array.from(catalogo.children).map((c) => Math.round(c.getBoundingClientRect().top));
          assert(new Set(larga).size === 1, 'Na tela larga, os três cursos devem continuar lado a lado.');
        `),
        description: 'A grade se adapta à largura sem transbordar',
        hint: '`.catalogo { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }`.',
      },
      {
        id: 'foco',
        kind: 'css-rule',
        selectorPattern: '\\.curso__link:focus-visible',
        property: 'outline',
        description: 'Os links têm um estilo de foco visível',
        hint: '`.curso__link:focus-visible { outline: 3px solid var(--cor-destaque); outline-offset: 2px; }`.',
      },
      {
        id: 'mesma-aparencia',
        kind: 'test',
        code: c(`
          const cor = (sel, prop) => getComputedStyle(document.querySelector(sel))[prop];
          equal(cor('.pagina__titulo', 'color'), 'rgb(29, 78, 216)', 'Cor do título:');
          equal(cor('.curso__link', 'color'), 'rgb(29, 78, 216)', 'Cor dos links:');
          equal(cor('.curso__titulo', 'color'), 'rgb(15, 23, 42)', 'Cor dos títulos dos cursos:');
          equal(cor('.curso', 'borderTopColor'), 'rgb(203, 213, 225)', 'Cor da borda dos cursos:');
        `),
        description: 'As cores finais continuam as mesmas',
        hint: 'Refatorar é mudar a organização, não o resultado. Confira os valores das custom properties.',
      },
    ],
    solution: {
      explanation: [
        'Custom properties tiram as cores repetidas; classes no lugar de ids reduzem a especificidade e tornam o `!important` desnecessário.',
        'A grade automática resolve o transbordamento sem media query, e o foco visível completa a acessibilidade.',
      ],
      code: {
        css: c(`
          :root {
            --cor-texto: #0f172a;
            --cor-destaque: #1d4ed8;
            --cor-borda: #cbd5e1;
          }

          .pagina { font-family: system-ui, sans-serif; color: var(--cor-texto); }
          .pagina__titulo { color: var(--cor-destaque); }

          .catalogo {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
          }

          .curso { border: 2px solid var(--cor-borda); padding: 16px; border-radius: 8px; }
          .curso:hover { border-color: var(--cor-destaque); }
          .curso__titulo { color: var(--cor-texto); margin: 0 0 8px; }
          .curso__link { color: var(--cor-destaque); font-weight: 600; }
          .curso__link:focus-visible { outline: 3px solid var(--cor-destaque); outline-offset: 2px; }
        `),
      },
    },
  },
];
