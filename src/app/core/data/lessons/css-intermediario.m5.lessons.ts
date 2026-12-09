import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Intermediário — Módulo 5: Estilos reutilizáveis e manutenção

export const MODULE_5: CourseLessonContent = {
  'custom-properties-em-componentes-variacoes-e-estados': {
    introduction: [
      'No CSS Básico (aula 5.5) você usou custom properties no `:root` para guardar as cores do site. Elas têm um poder que vai além de "variáveis globais": seguem a cascata e a herança, então podem ser redefinidas dentro de um componente, de uma variação ou de um estado. Um botão pode ler `--botao-fundo`, e cada variação apenas troca esse valor.',
      'Nesta aula você vai construir um componente cujas variações e estados mudam só custom properties, sem repetir declarações.',
    ],
    objectives: [
      'Criar variações de componentes redefinindo custom properties locais',
      'Usar valores de reserva em `var()` para propriedades opcionais',
      'Explicar como custom properties seguem a cascata e a herança',
      'Diagnosticar no DevTools o valor efetivo de uma custom property',
    ],
    priorKnowledge: [
      'Custom properties no `:root` (CSS Básico, aula 5.5).',
      'Cascata, especificidade e herança (CSS Básico, módulo 2).',
    ],
    body: [
      { type: 'heading', text: 'Propriedades do componente' },
      {
        type: 'code',
        sample: css(`
          .botao {
            --botao-fundo: #1d4ed8;
            --botao-texto: #ffffff;
            --botao-borda: transparent;

            background: var(--botao-fundo);
            color: var(--botao-texto);
            border: 2px solid var(--botao-borda);
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
          }
          .botao--secundario {
            --botao-fundo: transparent;
            --botao-texto: #1d4ed8;
            --botao-borda: currentColor;
          }
          .botao--perigo {
            --botao-fundo: #b91c1c;
          }
          .botao:hover {
            --botao-fundo: #1e3a8a;
          }
        `),
        explanation: [
          'As regras do botão são escritas uma vez e leem as propriedades. As variações e os estados só mudam valores.',
          'O prefixo `--botao-` deixa claro a quem pertence cada propriedade e evita conflitos com outras.',
          'Repare no problema do `:hover`: ele troca o fundo de **todas** as variações para azul escuro, inclusive o botão de perigo. A seguir, a solução.',
        ],
      },
      { type: 'heading', text: 'Estados que respeitam a variação' },
      {
        type: 'code',
        sample: css(`
          .botao {
            --botao-fundo: #1d4ed8;
            --botao-fundo-hover: #1e3a8a;
            background: var(--botao-fundo);
          }
          .botao--perigo {
            --botao-fundo: #b91c1c;
            --botao-fundo-hover: #7f1d1d;
          }
          .botao:hover {
            background: var(--botao-fundo-hover);
          }
        `),
        explanation: [
          'Cada variação informa também a cor de hover. O estado lê a propriedade, sem saber qual variação está ativa.',
          'Variações e estados ficam independentes: acrescentar uma variação nova não exige mexer nos estados.',
        ],
      },
      { type: 'heading', text: 'Valores de reserva' },
      {
        type: 'code',
        sample: css(`
          .cartao {
            padding: var(--cartao-espaco, 1rem);
            border-radius: var(--cartao-raio, var(--raio-padrao, 0.5rem));
          }
        `),
        explanation: [
          'O segundo argumento de `var()` é usado quando a propriedade não está definida.',
          'Reservas podem ser encadeadas: primeiro a propriedade do componente, depois a do site, depois um valor fixo.',
          'Isso permite que o componente funcione sozinho e, ao mesmo tempo, seja configurado de fora: `<div class="cartao" style="--cartao-espaco: 2rem">`.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Valores inválidos não geram erro',
        text: 'Se `--botao-fundo` receber `12px`, o navegador só descobre que o valor é inválido para `background` na hora de usar. A declaração não é descartada: a propriedade volta ao valor herdado ou inicial (aqui, fundo transparente). No DevTools, passe o mouse sobre `var(--botao-fundo)` para ver o valor efetivo.',
      },
      {
        type: 'comparison',
        title: 'Três variações de etiqueta',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .etiqueta-sucesso { background: #dcfce7; color: #166534; padding: 0.125rem 0.5rem; border-radius: 999px; font-size: 0.875rem; }
              .etiqueta-alerta { background: #fef9c3; color: #854d0e; padding: 0.125rem 0.5rem; border-radius: 999px; font-size: 0.875rem; }
              .etiqueta-erro { background: #fee2e2; color: #991b1b; padding: 0.125rem 0.5rem; border-radius: 999px; font-size: 0.875rem; }
            `),
            comment:
              'Tudo repetido três vezes: mudar o arredondamento exige editar três regras, e uma variação nova copia tudo de novo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .etiqueta { padding: 0.125rem 0.5rem; border-radius: 999px; font-size: 0.875rem; }
              .etiqueta--sucesso { background: #dcfce7; color: #166534; }
              .etiqueta--alerta { background: #fef9c3; color: #854d0e; }
              .etiqueta--erro { background: #fee2e2; color: #991b1b; }
            `),
            comment:
              'A base foi separada das variações, sem repetição. Cada variação ainda precisa saber quais propriedades a base usa.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .etiqueta {
                --etiqueta-fundo: #e2e8f0;
                --etiqueta-texto: #334155;
                background: var(--etiqueta-fundo);
                color: var(--etiqueta-texto);
                padding: 0.125rem 0.5rem;
                border-radius: 999px;
                font-size: 0.875rem;
              }
              .etiqueta--sucesso { --etiqueta-fundo: #dcfce7; --etiqueta-texto: #166534; }
              .etiqueta--alerta  { --etiqueta-fundo: #fef9c3; --etiqueta-texto: #854d0e; }
              .etiqueta--erro    { --etiqueta-fundo: #fee2e2; --etiqueta-texto: #991b1b; }
            `),
            comment:
              'A base define o contrato (as propriedades que podem mudar) e tem um padrão neutro; as variações só trocam valores, e o componente pode ser configurado até por um atributo `style`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Variações de botão com custom properties',
        steps: [
          'Reescreva o botão do exemplo para ler `--botao-fundo`, `--botao-texto` e `--botao-fundo-hover`.',
          'Crie as variações `--secundario` (fundo transparente e borda) e `--perigo`.',
          'Faça o hover funcionar corretamente em todas as variações.',
          'No DevTools, selecione um botão de perigo e confira o valor efetivo de cada propriedade.',
          'Atribua `--botao-fundo: 12px` em um botão e observe o resultado.',
        ],
        sample: html(`
          <button class="botao">Salvar</button>
          <button class="botao botao--secundario">Cancelar</button>
          <button class="botao botao--perigo">Excluir</button>
          <style>
            .botao { background: #1d4ed8; color: white; border: 2px solid transparent; padding: 0.5rem 1rem; border-radius: 0.375rem; }
            .botao:hover { background: #1e3a8a; }
          </style>
        `),
        expected:
          'Os três botões usam as mesmas regras de base; cada variação define só custom properties, e o hover de cada uma escurece a própria cor. Com `12px`, o fundo fica transparente.',
        hint: 'A variação secundária pode definir `--botao-fundo-hover` como um azul bem claro.',
      },
    ],
    mistakes: [
      {
        title: 'Estado que sobrescreve a variação',
        description:
          'Um `:hover` que define uma cor fixa vale para todas as variações. Leia uma propriedade definida pela variação.',
      },
      {
        title: 'Nomes genéricos',
        description: '`--cor` e `--fundo` colidem entre componentes. Use um prefixo do componente.',
      },
      {
        title: 'Esperar erro com valor inválido',
        description:
          'O navegador não avisa; a propriedade volta ao valor herdado ou inicial. Confira o valor efetivo no DevTools.',
      },
    ],
    reflection: [
      {
        question:
          'Por que custom properties tornam variações mais fáceis de manter do que classes que repetem declarações?',
        answer:
          'Porque as regras de aparência ficam em um só lugar e as variações só trocam valores. Uma mudança na base (o arredondamento, por exemplo) vale para todas, e uma variação nova é só um bloco pequeno de propriedades.',
      },
      {
        question: 'Que vantagem tem um componente com valores de reserva em `var()`?',
        answer:
          'Ele funciona sem configuração, com valores sensatos, e aceita personalização de fora (do tema do site ou de um uso específico) sem precisar de classes novas.',
      },
    ],
    summary: [
      'Custom properties seguem a cascata e podem ser redefinidas em componentes, variações e estados.',
      'A base lê propriedades; variações e estados só trocam valores.',
      '`var(--nome, reserva)` torna propriedades opcionais.',
      'Valores inválidos não geram erro; o DevTools mostra o valor efetivo.',
    ],
    glossary: [
      {
        term: 'Custom property',
        definition:
          'Propriedade definida pelo autor, com nome iniciado por `--`, lida com `var()`.',
      },
      {
        term: 'Valor de reserva (fallback)',
        definition: 'Valor usado por `var()` quando a propriedade não está definida.',
      },
      {
        term: 'Variação (modificador)',
        definition: 'Versão de um componente que altera parte da aparência da base.',
      },
    ],
    nextStep:
      'Formulários têm estados próprios: marcado, inválido, desativado, obrigatório. A próxima aula mostra como estilizá-los com pseudo-classes e como criar detalhes decorativos com pseudo-elementos.',
    selfCheck: [
      {
        question: 'O que `var(--espaco, 1rem)` usa quando `--espaco` não está definida?',
        answer: '`1rem`.',
      },
      {
        question: 'Como fazer o hover escurecer a cor própria de cada variação?',
        answer:
          'Definindo uma propriedade como `--botao-fundo-hover` em cada variação e lendo-a no `:hover`.',
      },
      {
        question: 'Uma custom property com valor inválido gera erro no console?',
        answer: 'Não; a propriedade que a usa volta ao valor herdado ou inicial.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Using CSS custom properties (variables)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Cascading_variables/Using_custom_properties`,
      },
      {
        title: 'var()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Values/var`,
      },
    ],
  },

  'pseudo-classes-de-formulario-e-pseudo-elementos-na-pratica': {
    introduction: [
      'Um formulário bem estilizado comunica estados: este campo é obrigatório, este está com erro, esta opção está marcada, este botão ainda não pode ser usado. O CSS tem pseudo-classes que leem esses estados direto do HTML, sem JavaScript. E pseudo-elementos permitem acrescentar detalhes decorativos, como um asterisco ou um ícone, sem mudar o HTML.',
      'Nesta aula você vai estilizar os estados de um formulário e criar uma caixa de seleção personalizada que continua acessível.',
    ],
    objectives: [
      'Estilizar estados de formulário com `:checked`, `:disabled`, `:required`, `:user-invalid` e `:placeholder-shown`',
      'Criar detalhes decorativos com `::before` e `::after`',
      'Construir controles personalizados mantendo o elemento nativo acessível',
      'Avaliar quando um pseudo-elemento é inadequado por conter informação',
    ],
    priorKnowledge: [
      'Pseudo-classes e pseudo-elementos (CSS Básico, aula 2.3).',
      'Validação nativa (HTML Intermediário, aula 2.6).',
    ],
    body: [
      { type: 'heading', text: 'Pseudo-classes de formulário' },
      {
        type: 'list',
        items: [
          '`:checked`: caixa de seleção, botão de opção ou `option` marcados.',
          '`:disabled` e `:enabled`: controles desativados ou ativos.',
          '`:required` e `:optional`: campos com ou sem `required`.',
          '`:user-invalid` e `:user-valid`: inválidos ou válidos **depois que a pessoa interagiu** com o campo. Diferente de `:invalid`, que vale desde o carregamento e faria um formulário vazio aparecer cheio de erros.',
          '`:placeholder-shown`: o campo está vazio e mostrando o texto de exemplo.',
          '`:has()`: o elemento contém algo que corresponde ao seletor. `.campo:has(:user-invalid)` estiliza o grupo inteiro quando o campo é inválido. Você vai aprofundar `:has()` no CSS Avançado.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          input:user-invalid {
            border-color: #b91c1c;
            background: #fef2f2;
          }
          .campo:has(input:user-invalid) .campo__erro {
            display: block;
          }
          label:has(+ input:required)::after {
            content: " (obrigatório)";
            font-size: 0.875em;
            color: #475569;
          }
        `),
        explanation: [
          'A borda de erro só aparece depois da interação, sem assustar quem acabou de abrir a página.',
          'A mensagem de erro, escondida por padrão, aparece quando o grupo contém um campo inválido.',
          'O rótulo de campos obrigatórios ganha um texto ao final. Ver a seguir quando isso é ou não adequado.',
        ],
      },
      { type: 'heading', text: 'Pseudo-elementos: decoração, não informação' },
      {
        type: 'paragraph',
        text: '`::before` e `::after` criam conteúdo gerado pelo CSS. Leitores de tela costumam anunciar esse conteúdo, mas não de forma consistente, e ele não pode ser selecionado nem copiado. Por isso, a regra é: pseudo-elementos para decoração (ícones, setas, fios, aspas); informação no HTML. No exemplo acima, "(obrigatório)" é informação: o melhor é escrever no próprio `label` ou usar o `required`, que já é anunciado. Um asterisco decorativo, explicado em um texto visível no início do formulário, é aceitável.',
      },
      { type: 'heading', text: 'Controle personalizado, elemento nativo' },
      {
        type: 'code',
        sample: css(`
          .opcao input[type="checkbox"] {
            appearance: none;
            width: 1.25rem;
            height: 1.25rem;
            border: 2px solid #475569;
            border-radius: 0.25rem;
            display: inline-grid;
            place-content: center;
          }
          .opcao input[type="checkbox"]::before {
            content: "";
            width: 0.65rem;
            height: 0.65rem;
            background: currentColor;
            clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%);
            scale: 0;
          }
          .opcao input[type="checkbox"]:checked::before {
            scale: 1;
          }
          .opcao input[type="checkbox"]:focus-visible {
            outline: 3px solid #1d4ed8;
            outline-offset: 2px;
          }
        `),
        explanation: [
          '`appearance: none` remove o desenho padrão, mas mantém o elemento: ele continua focável, marcável com a barra de espaço, associado ao `label` e anunciado como caixa de seleção.',
          'O sinal de marcado é um pseudo-elemento recortado com `clip-path`, que aparece com `:checked`.',
          'Esconder o `input` e desenhar um `span` no lugar é o caminho que mais gera problemas de acessibilidade: o controle real fica invisível e o falso não é interativo.',
          'Para caixas de seleção, `accent-color: #1d4ed8` muda só a cor do controle nativo e costuma bastar.',
        ],
      },
      {
        type: 'comparison',
        title: 'Mensagem de erro de um campo de e-mail',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              input:invalid { border: 2px solid red; }
              input:invalid::after { content: "E-mail inválido"; }
            `),
            comment:
              '`:invalid` marca o campo vazio desde o carregamento, a mensagem depende só do vermelho e `::after` não funciona em `input`, que não tem conteúdo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              input:user-invalid { border: 2px solid #b91c1c; }
            `),
            comment:
              'O erro só aparece depois da interação. Ainda é indicado apenas pela cor, e não há mensagem explicando o problema.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .campo__erro { display: none; color: #b91c1c; }
              .campo:has(input:user-invalid) input {
                border: 2px solid #b91c1c;
                background-image: url("alerta.svg");
                background-repeat: no-repeat;
                background-position: right 0.5rem center;
              }
              .campo:has(input:user-invalid) .campo__erro { display: block; }
            `),
            comment:
              'A mensagem está no HTML (ligada ao campo com `aria-describedby`) e aparece só depois da interação; o erro é indicado por cor, ícone e texto.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Estados de um formulário de inscrição',
        steps: [
          'Estilize campos inválidos com `:user-invalid` e mostre a mensagem do grupo com `:has()`.',
          'Personalize as caixas de seleção com `appearance: none`, um pseudo-elemento para o sinal de marcado e um indicador de foco.',
          'Estilize o botão desativado.',
          'Teste só com o teclado: Tab até as caixas, barra de espaço para marcar.',
        ],
        sample: html(`
          <form>
            <div class="campo">
              <label for="email">E-mail</label>
              <input id="email" type="email" required aria-describedby="erro-email">
              <p class="campo__erro" id="erro-email">Digite um e-mail no formato nome@exemplo.com.</p>
            </div>
            <fieldset>
              <legend>Interesses</legend>
              <label class="opcao"><input type="checkbox" name="i" value="html"> HTML</label>
              <label class="opcao"><input type="checkbox" name="i" value="css"> CSS</label>
            </fieldset>
            <button disabled>Enviar</button>
          </form>
          <style>
            .campo { display: grid; gap: 0.25rem; margin-bottom: 1rem; }
            .opcao { display: flex; align-items: center; gap: 0.5rem; }
          </style>
        `),
        expected:
          'O campo fica vermelho com a mensagem visível só depois de digitar um e-mail inválido e sair dele; as caixas de seleção personalizadas funcionam com mouse e teclado e mostram o foco.',
        hint: 'A mensagem de erro deve começar com `display: none`.',
      },
    ],
    mistakes: [
      {
        title: '`:invalid` em vez de `:user-invalid`',
        description: 'O formulário aparece cheio de erros antes de qualquer interação.',
      },
      {
        title: 'Informação em pseudo-elementos',
        description:
          'Conteúdo gerado não é anunciado de forma consistente nem pode ser copiado. Coloque informação no HTML.',
      },
      {
        title: 'Esconder o controle nativo',
        description:
          'Um `input` com `display: none` sai da navegação por teclado. Use `appearance: none` no próprio elemento.',
      },
    ],
    reflection: [
      {
        question:
          'Por que personalizar o próprio `input` com `appearance: none` é mais seguro do que esconder o `input` e desenhar outro elemento?',
        answer:
          'Porque o comportamento nativo continua: foco, teclado, associação com o `label`, anúncio do estado e envio no formulário. O elemento desenhado no lugar precisaria reproduzir tudo isso com JavaScript e ARIA.',
      },
      {
        question: 'Como decidir se um conteúdo pode ficar em `::before`?',
        answer:
          'Perguntando se alguém perderia informação sem ele. Se perderia, ele pertence ao HTML; se é só decoração, pode ser gerado pelo CSS.',
      },
    ],
    summary: [
      '`:checked`, `:disabled`, `:required` e `:user-invalid` leem estados do HTML.',
      '`:user-invalid` só vale depois da interação; `:has()` estiliza o grupo a partir do campo.',
      'Pseudo-elementos são para decoração; informação fica no HTML.',
      'Personalize controles com `appearance: none` no próprio elemento nativo.',
    ],
    glossary: [
      {
        term: 'Pseudo-classe',
        definition: 'Seletor que corresponde a um estado do elemento, como `:checked`.',
      },
      {
        term: 'Pseudo-elemento',
        definition: 'Parte de um elemento ou conteúdo gerado, como `::before` e `::after`.',
      },
      {
        term: '`appearance`',
        definition:
          'Propriedade que controla se o navegador desenha o controle com a aparência nativa.',
      },
    ],
    nextStep:
      'Você já cria variações e estados. A próxima aula organiza tudo isso em componentes reutilizáveis, com base, variações e composição.',
    selfCheck: [
      {
        question: 'Qual a diferença entre `:invalid` e `:user-invalid`?',
        answer: '`:user-invalid` só vale depois que a pessoa interagiu com o campo.',
      },
      {
        question: 'Por que `input::after` não funciona?',
        answer:
          'Porque `input` é um elemento sem conteúdo, e `::before` e `::after` são inseridos no conteúdo do elemento.',
      },
      {
        question: 'Que propriedade muda só a cor de destaque das caixas de seleção nativas?',
        answer: '`accent-color`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'UI pseudo-classes',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Extensions/Forms/UI_pseudo-classes`,
      },
      {
        title: ':user-invalid',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Selectors/:user-invalid`,
      },
      {
        title: 'appearance',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/appearance`,
      },
    ],
  },

  'componentes-reutilizaveis-base-variacoes-e-composicao': {
    introduction: [
      'Um site cresce, e com ele o número de cartões, botões e avisos. Se cada um for estilizado no lugar em que aparece (`.home .destaques .card h3`), cada página vira um caso especial, e mudar o padrão do cartão exige caçar regras espalhadas. A alternativa é pensar em **componentes**: blocos com estilo próprio, que funcionam em qualquer lugar da página e se combinam entre si.',
      'Nesta aula você vai organizar componentes em base, partes, variações e estados, com uma convenção de nomes simples, e compô-los sem que um dependa do outro.',
    ],
    objectives: [
      'Organizar um componente em base, partes, variações e estados com nomes consistentes',
      'Escrever seletores de baixa especificidade que não dependem do local da página',
      'Compor componentes sem acoplar o estilo de um ao outro',
      'Decidir quando um padrão repetido merece virar componente',
    ],
    priorKnowledge: [
      'Custom properties em componentes (aula 5.1).',
      'Nomes de classe e especificidade (CSS Básico, aula 5.5).',
    ],
    body: [
      { type: 'heading', text: 'Base, partes, variações e estados' },
      {
        type: 'code',
        sample: css(`
          /* base */
          .cartao {
            --cartao-destaque: #e2e8f0;
            display: grid;
            gap: 0.5rem;
            padding: 1rem;
            border: 1px solid var(--cartao-destaque);
            border-radius: 0.5rem;
          }
          /* partes: só existem dentro do cartão */
          .cartao__titulo { font-size: 1.125rem; margin: 0; }
          .cartao__meta { color: #475569; font-size: 0.875rem; }

          /* variações */
          .cartao--destaque { --cartao-destaque: #1d4ed8; border-width: 2px; }
          .cartao--compacto { padding: 0.5rem; gap: 0.25rem; }

          /* estados */
          .cartao:has(a:focus-visible) { outline: 3px solid #1d4ed8; }
          .cartao[aria-current="true"] { background: #eff6ff; }
        `),
        explanation: [
          'A convenção usada é inspirada no BEM: `bloco__parte` e `bloco--variacao`. O que importa é a consistência: quem lê sabe o que cada classe é.',
          'Todos os seletores têm uma classe (especificidade baixa e igual), então a ordem no arquivo decide os conflitos, e qualquer variação pode ser sobrescrita com facilidade.',
          'Estados usam pseudo-classes e atributos do HTML, não classes inventadas.',
          'A metodologia BEM completa, com suas regras e alternativas, é tema do CSS Avançado.',
        ],
      },
      { type: 'heading', text: 'Sem depender do lugar' },
      {
        type: 'code',
        sample: css(`
          /* frágil: só funciona na página inicial, dentro da seção de destaques */
          .home .destaques .card h3 { font-size: 1.125rem; }

          /* reutilizável: funciona em qualquer lugar */
          .cartao__titulo { font-size: 1.125rem; }
        `),
        explanation: [
          'O seletor frágil tem especificidade alta (três classes e um tipo) e quebra se o cartão for usado em outra página ou se o `h3` virar `h2`.',
          'O seletor reutilizável não depende do contexto nem do elemento usado no título.',
        ],
      },
      { type: 'heading', text: 'Composição' },
      {
        type: 'code',
        sample: html(`
          <article class="cartao cartao--destaque">
            <h3 class="cartao__titulo">Oficina de fotografia</h3>
            <p class="cartao__meta">Sábado, 14h</p>
            <span class="etiqueta etiqueta--sucesso">Vagas abertas</span>
            <a class="botao" href="/oficinas/fotografia">Inscrever-se</a>
          </article>
        `),
        explanation: [
          'O cartão contém uma etiqueta e um botão, mas não estiliza nenhum dos dois: cada componente cuida de si.',
          'Se o cartão precisa de espaço entre os filhos, usa `gap` no próprio contêiner, em vez de dar margem ao botão. Assim o botão continua igual em qualquer lugar.',
          'O layout em volta (a grade de cartões) também é responsabilidade de outro bloco, não do cartão.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Quando criar um componente',
        text: 'Um padrão que aparece três vezes com o mesmo propósito merece virar componente. Antes disso, um componente pode ser abstração prematura: você ainda não sabe quais variações serão necessárias.',
      },
      {
        type: 'comparison',
        title: 'Botão dentro de um cartão e dentro de um formulário',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .cartao button { background: #1d4ed8; color: white; margin-top: 1rem; }
              form button { background: #1d4ed8; color: white; float: right; }
            `),
            comment:
              'O mesmo botão é estilizado duas vezes, cada uma dependente do lugar e com posicionamento embutido. Um terceiro lugar exigirá uma terceira regra.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .botao { background: #1d4ed8; color: white; }
              .cartao .botao { margin-top: 1rem; }
            `),
            comment:
              'O botão virou componente, mas o cartão ainda mexe nele por um seletor descendente.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .botao { background: #1d4ed8; color: white; padding: 0.5rem 1rem; }
              .cartao { display: grid; gap: 1rem; }
              .formulario__acoes { display: flex; justify-content: flex-end; }
            `),
            comment:
              'Cada componente cuida só de si: o botão da aparência; o cartão e as ações do formulário, do espaço e da posição dos filhos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Extraindo componentes de uma página',
        steps: [
          'O CSS do exemplo estiliza os elementos pelo lugar em que aparecem. Identifique os padrões repetidos.',
          'Crie os componentes `cartao` (com partes e uma variação `--destaque`) e `etiqueta` (com duas variações).',
          'Troque as classes no HTML e reescreva o CSS sem seletores descendentes de contexto.',
          'Mova um dos cartões para fora da seção e confirme que ele continua igual.',
        ],
        sample: html(`
          <section class="destaques">
            <div><h3>Curso de HTML</h3><small>Iniciante</small><span class="verde">Aberto</span></div>
            <div class="principal"><h3>Curso de CSS</h3><small>Intermediário</small><span class="amarelo">Últimas vagas</span></div>
          </section>
          <style>
            .destaques { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
            .destaques div { border: 1px solid #cbd5e1; padding: 1rem; border-radius: 0.5rem; }
            .destaques div h3 { margin: 0 0 0.25rem; }
            .destaques .principal { border: 2px solid #1d4ed8; }
            .destaques div .verde { background: #dcfce7; padding: 0 0.5rem; border-radius: 999px; }
            .destaques div .amarelo { background: #fef9c3; padding: 0 0.5rem; border-radius: 999px; }
          </style>
        `),
        expected:
          'Classes como `cartao`, `cartao__titulo`, `cartao--destaque`, `etiqueta` e `etiqueta--sucesso`; todos os seletores com uma só classe; o cartão fora da seção tem a mesma aparência.',
        hint: 'A seção `destaques` mantém só o layout (`display: grid`); a aparência sai dela.',
      },
    ],
    mistakes: [
      {
        title: 'Seletores de contexto',
        description:
          '`.home .card h3` só funciona naquele lugar. Dê classes às partes do componente.',
      },
      {
        title: 'Componente que posiciona o outro',
        description:
          'Margens e posições do botão definidas pelo cartão quebram o botão em outros lugares. O contêiner controla o espaço com `gap`.',
      },
      {
        title: 'Estados como classes inventadas',
        description:
          'Prefira pseudo-classes e atributos (`:disabled`, `[aria-current]`), que também têm significado para tecnologias assistivas.',
      },
    ],
    reflection: [
      {
        question: 'Por que especificidade baixa e uniforme facilita a manutenção?',
        answer:
          'Porque os conflitos passam a ser resolvidos pela ordem no arquivo, e qualquer regra pode ser sobrescrita por outra de uma classe, sem escalar para seletores mais longos ou `!important`.',
      },
      {
        question: 'Que sinal indica que um componente está acoplado ao outro?',
        answer:
          'Quando a aparência de um muda conforme o lugar onde está, por causa de regras escritas no outro. Mover o componente para outra página deveria mantê-lo igual.',
      },
    ],
    summary: [
      'Um componente tem base, partes (`bloco__parte`), variações (`bloco--variacao`) e estados.',
      'Seletores de uma classe mantêm a especificidade baixa e independem do lugar.',
      'Cada componente cuida de si; o contêiner controla espaço e posição dos filhos.',
      'Um padrão repetido com o mesmo propósito merece virar componente.',
    ],
    glossary: [
      {
        term: 'Componente',
        definition:
          'Bloco de interface com estrutura e estilo próprios, reutilizável em vários lugares.',
      },
      {
        term: 'BEM',
        definition:
          'Convenção de nomes de classe com bloco, elemento (parte) e modificador (variação).',
      },
      {
        term: 'Acoplamento',
        definition: 'Dependência entre partes do código, que faz uma mudança afetar a outra.',
      },
    ],
    nextStep:
      'A última aula do módulo aplica tudo isso a uma folha de estilos existente: refatorar sem mudar o resultado.',
    selfCheck: [
      {
        question: 'Em `cartao__titulo`, o que indica o `__`?',
        answer: 'Que `titulo` é uma parte do bloco `cartao`.',
      },
      {
        question: 'Por que `.destaques .cartao h3` é um seletor frágil?',
        answer: 'Porque depende do lugar e do elemento usado, e tem especificidade mais alta.',
      },
      {
        question: 'Quem deve definir o espaço entre o botão e o texto dentro de um cartão?',
        answer: 'O cartão, com `gap` no próprio contêiner.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Organizing your CSS',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Organizing`,
      },
      {
        title: 'Learn CSS: Specificity',
        source: 'web.dev',
        url: 'https://web.dev/learn/css/specificity',
      },
    ],
  },

  'refatorando-uma-folha-de-estilos': {
    introduction: [
      'Refatorar é melhorar a organização do código **sem mudar o resultado**. Em CSS, isso significa uma página que continua idêntica, com uma folha de estilos menor, sem repetições, com especificidade baixa e fácil de mudar. É o trabalho mais comum em projetos reais: muito mais gente mantém CSS do que escreve do zero.',
      'Nesta aula você vai seguir um roteiro de refatoração seguro, com verificação a cada passo.',
    ],
    objectives: [
      'Reescrever CSS removendo duplicação e especificidade alta sem mudar o resultado visual',
      'Diagnosticar regras não usadas com a ferramenta de cobertura do DevTools',
      'Planejar a refatoração em passos pequenos, verificáveis e reversíveis',
      'Avaliar uma folha de estilos com uma lista de critérios de qualidade',
    ],
    priorKnowledge: ['Aulas 5.1 a 5.3.', 'Cascata e especificidade (CSS Básico, aula 2.4).'],
    body: [
      { type: 'heading', text: 'Antes de começar' },
      {
        type: 'list',
        items: [
          '**Registre o estado atual.** Tire capturas de tela das páginas em duas ou três larguras, incluindo estados (hover, foco, erro). São a referência para conferir que nada mudou.',
          '**Use controle de versão.** Faça um commit antes e outros a cada passo. Se algo quebrar, é fácil voltar.',
          '**Um tipo de mudança por vez.** Não misture refatoração com mudanças de design: se o resultado mudar, você precisa saber por quê.',
        ],
      },
      { type: 'heading', text: 'Roteiro' },
      {
        type: 'list',
        items: [
          '**1. Remova o que não é usado.** No DevTools do Chrome, o painel Cobertura (Coverage) mostra quais regras não foram aplicadas na página atual. Confira em todas as páginas e estados antes de apagar.',
          '**2. Extraia valores repetidos para custom properties.** Cores, espaçamentos e raios repetidos viram `--cor-primaria`, `--espaco-2`.',
          '**3. Separe base e variações.** Regras quase iguais viram uma base com variações (aula 5.1).',
          '**4. Reduza a especificidade.** Troque seletores de contexto e `id`s por classes de componente; elimine `!important` resolvendo a causa.',
          '**5. Reorganize o arquivo.** Uma ordem previsível: custom properties, estilos de base dos elementos, layout, componentes, utilitários.',
          'Depois de cada passo, compare com as capturas.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          /* antes */
          #menu ul li a { color: #1d4ed8 !important; padding: 8px 12px; }
          .rodape a { color: #1d4ed8; padding: 8px 12px; }

          /* depois */
          :root { --cor-link: #1d4ed8; }
          .link-navegacao { color: var(--cor-link); padding: 0.5rem 0.75rem; }
        `),
        explanation: [
          'A regra do `id` tinha especificidade tão alta que alguém precisou de `!important` em outro lugar para vencê-la. Com classes, o problema desaparece.',
          'Os dois blocos faziam a mesma coisa: viraram um componente usado nos dois lugares.',
          '`8px 12px` virou `0.5rem 0.75rem`, o mesmo valor com a fonte padrão, e que acompanha a configuração de quem lê.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Cuidado com o "não usado"',
        text: 'A ferramenta de cobertura analisa só a página e os estados que você abriu. Regras de mensagens de erro, de páginas internas ou adicionadas por JavaScript aparecem como não usadas. Procure a classe no projeto inteiro (Ctrl+Shift+F no VS Code) antes de apagar.',
      },
      { type: 'heading', text: 'Lista de critérios' },
      {
        type: 'list',
        items: [
          'Nenhum valor de cor ou espaçamento repetido mais de duas vezes sem custom property.',
          'Nenhum `id` em seletor de estilo e nenhum `!important` sem justificativa escrita.',
          'Seletores com no máximo duas classes, sem depender do lugar da página.',
          'Medidas de fonte e espaçamento em `rem` ou `em`.',
          'Estados de foco presentes em tudo o que é interativo.',
          'Arquivo em ordem previsível, com comentários separando as seções.',
        ],
      },
      {
        type: 'comparison',
        title: 'Avisos de sucesso e erro',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              div#aviso-ok { background: #dcfce7; color: #166534; padding: 12px; border-radius: 6px; border-left: 4px solid #166534; }
              .pagina-cadastro div.aviso-erro { background: #fee2e2 !important; color: #991b1b; padding: 12px; border-radius: 6px; border-left: 4px solid #991b1b; }
            `),
            comment:
              'Duplicação total, `id` e `!important`, e o aviso de erro só funciona na página de cadastro.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .aviso { padding: 0.75rem; border-radius: 0.375rem; border-left: 4px solid; }
              .aviso-ok { background: #dcfce7; color: #166534; }
              .aviso-erro { background: #fee2e2; color: #991b1b; }
            `),
            comment:
              'Base e variações separadas, sem `id` nem `!important`. As variações ainda repetem quais propriedades mudam.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .aviso {
                --aviso-fundo: #e2e8f0;
                --aviso-cor: #334155;
                background: var(--aviso-fundo);
                color: var(--aviso-cor);
                border-left: 4px solid currentColor;
                padding: 0.75rem;
                border-radius: 0.375rem;
              }
              .aviso--sucesso { --aviso-fundo: #dcfce7; --aviso-cor: #166534; }
              .aviso--erro    { --aviso-fundo: #fee2e2; --aviso-cor: #991b1b; }
            `),
            comment:
              'Componente com contrato claro, borda que acompanha a cor do texto por `currentColor`, nomes consistentes e um padrão neutro para avisos informativos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Refatorando sem mudar a página',
        steps: [
          'Execute o exemplo e tire uma captura de tela do resultado (inclusive com o mouse sobre um botão).',
          'Aplique o roteiro: extraia as cores repetidas, crie base e variações, elimine o `id` e o `!important`.',
          'Compare o resultado com a captura a cada passo.',
          'Conte as declarações antes e depois.',
          'Avalie a versão final com a lista de critérios.',
        ],
        sample: html(`
          <div id="topo"><a class="btn-azul" href="#">Entrar</a> <a class="btn-vermelho" href="#">Sair</a></div>
          <p class="aviso-info">Manutenção programada no domingo.</p>
          <style>
            #topo a { padding: 8px 16px; border-radius: 6px; text-decoration: none; color: white; }
            .btn-azul { background: #1d4ed8 !important; padding: 8px 16px; border-radius: 6px; color: white; }
            .btn-azul:hover { background: #1e3a8a !important; }
            .btn-vermelho { background: #b91c1c; padding: 8px 16px; border-radius: 6px; color: white; }
            .btn-vermelho:hover { background: #7f1d1d; }
            .aviso-info { background: #dbeafe; color: #1e3a8a; padding: 12px; border-radius: 6px; }
          </style>
        `),
        expected:
          'A página fica visualmente idêntica, inclusive no hover; o CSS final não tem `id`, nem `!important`, nem valores repetidos, e usa um componente de botão com duas variações.',
        hint: 'Comece criando `.botao` com as declarações comuns e só depois crie `--primario` e `--perigo` com custom properties.',
      },
    ],
    mistakes: [
      {
        title: 'Refatorar e redesenhar ao mesmo tempo',
        description:
          'Se o resultado muda, não dá para saber se foi erro ou intenção. Faça uma coisa por vez.',
      },
      {
        title: 'Apagar regras só pela cobertura',
        description:
          'A cobertura vê apenas a página e os estados abertos. Procure a classe no projeto todo.',
      },
      {
        title: 'Passos grandes sem verificação',
        description:
          'Quando algo quebra, fica difícil achar a causa. Compare com as capturas após cada passo e faça commits frequentes.',
      },
    ],
    reflection: [
      {
        question: 'Por que é importante que a refatoração não mude o resultado visual?',
        answer:
          'Porque é isso que permite verificar que ela está correta: qualquer diferença é um erro. Se mudanças de design entrarem junto, perde-se a referência para conferir.',
      },
      {
        question: 'Como a especificidade alta leva ao uso de `!important`?',
        answer:
          'Quando uma regra com `id` ou seletor longo precisa ser sobrescrita, outra regra precisa de especificidade ainda maior; em algum momento alguém usa `!important`, e a próxima mudança exige outro `!important`. Reduzir a especificidade quebra o ciclo.',
      },
    ],
    summary: [
      'Refatorar é melhorar a organização sem mudar o resultado.',
      'Registre o estado atual, use controle de versão e faça um tipo de mudança por vez.',
      'Roteiro: remover o que não é usado, extrair custom properties, separar base e variações, reduzir especificidade, reorganizar.',
      'Confira o resultado a cada passo.',
    ],
    glossary: [
      {
        term: 'Refatoração',
        definition: 'Mudança na estrutura do código que preserva o comportamento e o resultado.',
      },
      {
        term: 'Cobertura (coverage)',
        definition: 'Medida de quais partes do código foram usadas em uma execução.',
      },
      {
        term: 'Regressão visual',
        definition: 'Mudança visual indesejada causada por uma alteração no código.',
      },
    ],
    nextStep:
      'Com o CSS Intermediário concluído, aplique tudo no projeto independente "Catálogo de produtos com componentes reutilizáveis". Depois, siga para o JavaScript Intermediário ou para o CSS Avançado.',
    selfCheck: [
      {
        question: 'O que caracteriza uma refatoração bem-sucedida em CSS?',
        answer:
          'O resultado visual idêntico, com uma folha de estilos mais organizada e fácil de mudar.',
      },
      {
        question: 'Por que conferir regras "não usadas" antes de apagá-las?',
        answer:
          'Porque a cobertura só analisa a página e os estados abertos; a regra pode ser usada em outro lugar.',
      },
      {
        question: 'Qual o primeiro passo antes de refatorar?',
        answer: 'Registrar o estado atual com capturas de tela e fazer um commit.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Coverage: Find unused JavaScript and CSS',
        source: 'Chrome for Developers',
        url: 'https://developer.chrome.com/docs/devtools/coverage',
      },
      {
        title: 'Organizing your CSS',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Organizing`,
      },
      {
        title: 'Debugging CSS',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Debugging_CSS`,
      },
    ],
  },
};
