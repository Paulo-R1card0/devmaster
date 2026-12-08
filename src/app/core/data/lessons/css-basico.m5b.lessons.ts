import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, MDN, text } from './helpers';

// CSS Básico — Módulo 5: Layout e responsividade essenciais (aulas 5.4 e 5.5)

export const MODULE_5B: CourseLessonContent = {
  'media-queries-e-abordagem-mobile-first': {
    introduction: [
      'Medidas fluidas fazem os elementos encolherem e crescerem, mas não mudam a **forma** do layout. Em um celular, um menu horizontal com seis links não cabe; uma página com barra lateral fica com duas colunas estreitas demais. Nesses pontos, o layout precisa mudar, e as **media queries** permitem aplicar regras apenas a partir de certa largura.',
      'Nesta aula você vai escrever media queries por largura, organizar o CSS com a abordagem **mobile-first** e escolher pontos de quebra a partir do conteúdo, e não de aparelhos específicos.',
    ],
    objectives: [
      'Escrever media queries com `min-width` e `max-width`',
      'Aplicar a abordagem mobile-first, partindo do layout de uma coluna',
      'Escolher pontos de quebra a partir do momento em que o conteúdo deixa de caber',
      'Usar `prefers-color-scheme` e `prefers-reduced-motion` para respeitar preferências do sistema',
    ],
    priorKnowledge: [
      'Aplicar a meta tag viewport e medidas fluidas (aula 5.3).',
      'Usar Flexbox e Grid (aulas 5.1 e 5.2).',
      'Explicar a cascata (aula 2.4).',
    ],
    body: [
      { type: 'heading', text: 'Sintaxe' },
      {
        type: 'code',
        sample: css(`
          .pagina {
            display: grid;
            gap: 2rem;
          }

          @media (min-width: 48rem) {
            .pagina {
              grid-template-columns: 15rem 1fr;
            }
          }
        `),
        explanation: [
          'As regras dentro de `@media (min-width: 48rem)` só valem quando a área visível tem **pelo menos** 48rem (768px com a fonte padrão).',
          'Fora da media query, a página tem uma coluna; a partir de 48rem, ganha a barra lateral.',
          'Media queries não aumentam a especificidade: a regra de dentro vence por vir **depois** no arquivo. Por isso elas ficam abaixo das regras-base.',
          'Usar `em` ou `rem` nos pontos de quebra faz o layout também reagir ao tamanho de fonte escolhido pela pessoa.',
        ],
      },
      { type: 'heading', text: 'Mobile-first' },
      {
        type: 'paragraph',
        text: 'Na abordagem **mobile-first**, as regras-base descrevem o layout mais simples, o da tela estreita, geralmente uma coluna, e as media queries com `min-width` **acrescentam** complexidade conforme há mais espaço. O contrário, desktop-first com `max-width`, obriga a desfazer colunas e posicionamentos nas telas menores.',
      },
      {
        type: 'list',
        items: [
          'O CSS-base é mais curto e funciona mesmo em navegadores e telas inesperados.',
          'Cada media query só acrescenta regras, sem precisar desfazer outras.',
          'Pensar primeiro no espaço menor obriga a priorizar o conteúdo.',
        ],
      },
      { type: 'heading', text: 'Escolhendo pontos de quebra' },
      {
        type: 'paragraph',
        text: 'Não escolha larguras de aparelhos ("iPhone", "iPad"): eles mudam todo ano. Comece com a tela estreita, aumente a janela devagar e crie um ponto de quebra **onde o layout começa a ficar ruim**: linhas longas demais, espaço vazio, um menu que já caberia em uma linha. Poucos pontos bem escolhidos são melhores que muitos.',
      },
      { type: 'heading', text: 'Preferências do sistema' },
      {
        type: 'code',
        sample: css(`
          @media (prefers-color-scheme: dark) {
            body {
              background-color: #0f172a;
              color: #e2e8f0;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            * {
              animation: none;
              transition: none;
            }
          }
        `),
        explanation: [
          '`prefers-color-scheme: dark` detecta o tema escuro do sistema.',
          '`prefers-reduced-motion: reduce` indica que a pessoa pediu menos movimento, por exemplo por sentir tontura com animações. O CSS Intermediário aprofunda esse tema.',
        ],
      },
      {
        type: 'comparison',
        title: 'Barra lateral que desce no celular',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              .pagina { display: grid; grid-template-columns: 15rem 1fr; }

              @media (max-width: 414px) {
                .pagina { grid-template-columns: 1fr; }
              }
            `),
            comment:
              'Desktop-first com um ponto de quebra copiado da largura de um aparelho. Entre 415px e 700px, as duas colunas ficam espremidas, porque o ponto não veio do conteúdo.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .pagina { display: grid; grid-template-columns: 15rem 1fr; }

              @media (max-width: 48rem) {
                .pagina { grid-template-columns: 1fr; }
              }
            `),
            comment:
              'O ponto de quebra agora corresponde ao conteúdo, mas o CSS parte do layout complexo e precisa desfazê-lo nas telas menores.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              .pagina { display: grid; gap: 2rem; }

              @media (min-width: 48rem) {
                .pagina { grid-template-columns: 15rem 1fr; }
              }
            `),
            comment:
              'Mobile-first: a base é uma coluna, que funciona em qualquer tela, e a media query só acrescenta a barra lateral quando há espaço.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Um layout mobile-first',
        steps: [
          'Crie uma página com `header` (logo e menu), `main` com três `article` e um `aside`.',
          'Escreva as regras-base para telas estreitas: tudo em uma coluna, menu com `flex-wrap`.',
          'No DevTools, aumente a largura aos poucos e anote onde o layout começa a desperdiçar espaço.',
          'Nesse ponto, crie uma media query `min-width` que coloque o `aside` ao lado do `main`.',
          'Se necessário, crie um segundo ponto de quebra para os artigos em duas ou três colunas.',
        ],
        expected:
          'Em telas estreitas, todos os blocos aparecem empilhados e legíveis, sem rolagem horizontal. A partir do ponto de quebra escolhido, o `aside` aparece ao lado do conteúdo. Os pontos de quebra estão em `rem` e foram definidos a partir do conteúdo.',
        hint: 'A barra de medidas no topo do modo de dispositivo do DevTools mostra a largura atual da área visível.',
      },
    ],
    mistakes: [
      {
        title: 'Media query antes das regras-base',
        description:
          'Com a mesma especificidade, a regra que vem depois vence. Coloque as media queries depois das regras que elas modificam.',
      },
      {
        title: 'Pontos de quebra por aparelho',
        description: 'Larguras de aparelhos mudam. Escolha pontos de quebra onde o conteúdo pede.',
      },
      {
        title: 'Esquecer a meta tag viewport',
        description:
          'Sem ela, o celular informa cerca de 980px de largura, e as media queries para telas estreitas nunca são aplicadas.',
      },
    ],
    reflection: [
      {
        question: 'Por que o CSS mobile-first costuma ser mais curto que o desktop-first?',
        answer:
          'Porque o layout de uma coluna é quase o fluxo normal e precisa de poucas regras. As media queries só acrescentam colunas; não é preciso desfazer layouts complexos.',
      },
      {
        question: 'Por que definir pontos de quebra em `rem` em vez de `px`?',
        answer:
          'Porque, se a pessoa aumentar o tamanho da fonte, o layout muda de forma quando o texto deixa de caber, e não apenas quando a janela muda de largura.',
      },
    ],
    summary: [
      '`@media (min-width: ...)` aplica regras a partir de uma largura.',
      'Mobile-first: a base é o layout simples e as media queries acrescentam complexidade.',
      'Pontos de quebra vêm do conteúdo, não de aparelhos.',
      'Media queries ficam depois das regras-base, pois não aumentam a especificidade.',
      '`prefers-color-scheme` e `prefers-reduced-motion` respeitam preferências do sistema.',
    ],
    glossary: [
      {
        term: 'Media query',
        definition: 'Regra condicional que aplica CSS conforme características do dispositivo.',
      },
      { term: 'Ponto de quebra', definition: 'Largura em que o layout muda de forma.' },
      { term: 'Mobile-first', definition: 'Abordagem que parte do layout para telas estreitas.' },
    ],
    nextStep:
      'Com seletores, cascata, box model, layout e responsividade, o arquivo CSS cresce rapidamente. A última aula do curso mostra como organizá-lo para que continue fácil de ler e de manter.',
    selfCheck: [
      {
        question: 'Em `@media (min-width: 40rem)`, as regras valem em telas de 30rem?',
        answer: 'Não, apenas a partir de 40rem.',
      },
      {
        question:
          'No mobile-first, qual tipo de condição é mais usado: `min-width` ou `max-width`?',
        answer: '`min-width`.',
      },
      {
        question: 'Uma media query aumenta a especificidade de uma regra?',
        answer: 'Não; a ordem no arquivo decide entre regras de mesma especificidade.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Using media queries',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/CSS_media_queries/Using_media_queries`,
      },
      {
        title: 'Media queries',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/design/media-queries',
      },
      {
        title: 'Media Queries Level 4',
        source: 'W3C',
        url: 'https://www.w3.org/TR/mediaqueries-4/',
      },
    ],
  },

  'organizacao-e-boas-praticas-de-css': {
    introduction: [
      'Um arquivo CSS de 50 linhas é fácil de entender. Com 800 linhas, regras repetidas, seletores com IDs e `!important` espalhados, cada mudança vira uma investigação. CSS mal organizado não quebra de uma vez: ele fica cada vez mais difícil de mudar.',
      'Nesta aula você vai organizar um arquivo em seções, nomear classes pelo papel dos elementos, reutilizar valores com custom properties e revisar um CSS em busca de problemas comuns. É o fechamento do CSS Básico e a base para o projeto final do curso.',
    ],
    objectives: [
      'Organizar um arquivo CSS em seções, do geral para o específico',
      'Nomear classes pelo papel do componente, e não pela aparência',
      'Declarar custom properties para cores e espaçamentos reutilizados',
      'Escolher seletores de especificidade baixa, evitando IDs e `!important` nos estilos',
      'Revisar um arquivo CSS e corrigir repetições e conflitos',
    ],
    priorKnowledge: [
      'Calcular especificidade e explicar a cascata (aulas 2.4 e 2.5).',
      'Usar seletores de classe e combinadores (aulas 2.1 e 2.2).',
      'Escrever media queries (aula 5.4).',
    ],
    body: [
      { type: 'heading', text: 'Uma ordem para o arquivo' },
      {
        type: 'code',
        sample: text(
          `
          /* 1. Variáveis (custom properties) */
          /* 2. Base: box-sizing, body, elementos HTML (h1, a, img) */
          /* 3. Layout: contêiner, cabeçalho, grade principal, rodapé */
          /* 4. Componentes: .cartao, .botao, .menu */
          /* 5. Utilitários: poucas classes de ajuste, como .texto-centro */
          `,
          'Estrutura de um arquivo CSS',
        ),
        explanation: [
          'A ordem vai do mais geral (afeta tudo) ao mais específico, que é também a ordem em que a cascata favorece as regras posteriores.',
          'As media queries de um componente podem ficar logo abaixo das regras desse componente, para que tudo sobre ele esteja em um só lugar.',
          'Comentários de seção facilitam encontrar regras; comentários que repetem o que o código diz, não.',
        ],
      },
      { type: 'heading', text: 'Custom properties' },
      {
        type: 'code',
        sample: css(`
          :root {
            --cor-primaria: #1d4ed8;
            --cor-texto: #1e293b;
            --espaco: 1rem;
            --raio: 0.5rem;
          }

          .botao {
            background-color: var(--cor-primaria);
            padding: calc(var(--espaco) * 0.75) var(--espaco);
            border-radius: var(--raio);
          }
        `),
        explanation: [
          'Custom properties (variáveis CSS) começam com `--` e são lidas com `var()`.',
          'Declaradas em `:root`, valem para a página inteira. Mudar a cor da marca passa a exigir uma alteração, e não dezenas.',
          'Elas também são herdadas e podem ser redefinidas em um trecho da página ou em uma media query, como fazem os temas do próprio DevMaster.',
        ],
      },
      { type: 'heading', text: 'Nomes e especificidade' },
      {
        type: 'list',
        items: [
          '**Nomeie pelo papel**: `.alerta-erro`, `.cartao-produto`, e não `.texto-vermelho` ou `.caixa-azul`. Se o vermelho virar laranja, o nome não mente.',
          '**Prefira classes** a IDs e a seletores longos: `.menu-link` em vez de `#topo nav ul li a`. Especificidade baixa e uniforme torna a cascata previsível.',
          '**Evite `!important`**: ele vence qualquer regra e só pode ser vencido por outro `!important`, gerando uma escalada.',
          '**Não repita**: se três regras têm as mesmas declarações, provavelmente há um componente ou uma variável faltando.',
          '**Seja consistente**: indentação, uma declaração por linha e nomes em um mesmo padrão (minúsculas com hífen).',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Metodologias de nomes',
        text: 'Projetos maiores adotam convenções como BEM (`.cartao__titulo--destaque`). Elas aparecem no CSS Avançado; por enquanto, o essencial é que cada classe descreva um papel e seja usada de forma consistente.',
      },
      {
        type: 'comparison',
        title: 'Estilos de um botão',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(`
              #formulario div button.azul {
                background: #1d4ed8 !important;
                padding: 12px 16px;
              }
              .rodape button.azul {
                background: #1d4ed8 !important;
                padding: 12px 16px;
              }
            `),
            comment:
              'Seletores longos com ID, nome pela aparência, `!important` e declarações repetidas: mudar o botão exige encontrar todas as cópias e vencer o `!important`.',
          },
          {
            verdict: 'correta',
            sample: css(`
              .botao-azul {
                background-color: #1d4ed8;
                padding: 12px 16px;
              }
            `),
            comment:
              'Uma única classe com especificidade baixa resolve a repetição, mas o nome descreve a cor, e o valor da cor está escrito diretamente, sem reaproveitamento.',
          },
          {
            verdict: 'melhor',
            sample: css(`
              :root {
                --cor-primaria: #1d4ed8;
              }

              .botao {
                background-color: var(--cor-primaria);
                padding: 0.75rem 1rem;
              }
            `),
            comment:
              'O nome descreve o papel, a cor vem de uma variável compartilhada pela página e as medidas em `rem` acompanham o tamanho da fonte.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Revisando um arquivo CSS',
        steps: [
          'Reúna o CSS que você escreveu nas aulas deste curso (ou de um dos projetos) em um único arquivo.',
          'Divida o arquivo nas cinco seções, com um comentário em cada uma.',
          'Crie custom properties para as cores e o espaçamento que se repetem e substitua os valores.',
          'Procure seletores com ID, seletores com mais de três partes e `!important`. Reescreva-os com classes.',
          'Renomeie classes que descrevem a aparência. Confira no navegador que nada mudou visualmente.',
        ],
        expected:
          'O arquivo fica dividido em seções, as cores aparecem uma única vez (em `:root`), não há IDs nem `!important` nos seletores de estilo e as classes descrevem papéis. A página continua com a mesma aparência.',
        hint: 'A busca do editor (Ctrl+F) com o texto `#` ou `!important` ajuda a encontrar o que revisar.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `!important` para "ganhar" da cascata',
        description:
          'Investigue a especificidade e a ordem no DevTools; quase sempre a solução é uma classe ou uma regra em outra posição.',
      },
      {
        title: 'Classes com nomes de aparência',
        description: '`.vermelho` deixa de fazer sentido quando o design muda. Nomeie pelo papel.',
      },
      {
        title: 'Copiar e colar blocos de declarações',
        description: 'Repetição indica um componente ou uma variável a criar.',
      },
    ],
    reflection: [
      {
        question: 'Por que especificidade baixa e uniforme deixa o CSS mais fácil de manter?',
        answer:
          'Porque, quando as regras têm especificidade semelhante, a ordem no arquivo decide o conflito, e ela é fácil de ler. Com IDs e `!important`, é preciso calcular e escalar a especificidade a cada mudança.',
      },
      {
        question: 'Qual é a vantagem de nomear uma classe pelo papel e não pela aparência?',
        answer:
          'O HTML não precisa mudar quando o visual muda: a classe `.alerta-erro` continua correta mesmo que a cor do alerta seja alterada.',
      },
    ],
    summary: [
      'Organize o CSS do geral para o específico: variáveis, base, layout, componentes, utilitários.',
      'Custom properties centralizam cores e medidas reutilizadas.',
      'Nomeie classes pelo papel; prefira classes a IDs; evite `!important`.',
      'Repetição é sinal de um componente ou variável faltando.',
    ],
    glossary: [
      {
        term: 'Custom property',
        definition: 'Variável CSS declarada com `--nome` e lida com `var()`.',
      },
      { term: '`:root`', definition: 'Pseudo-classe que seleciona o elemento raiz, o `html`.' },
      {
        term: 'Componente',
        definition: 'Conjunto reutilizável de HTML e CSS com um papel definido, como um cartão.',
      },
      { term: '`!important`', definition: 'Marcação que dá prioridade máxima a uma declaração.' },
    ],
    nextStep:
      'Este é o fim do conteúdo do CSS Básico. O próximo passo é o projeto independente do curso, a página responsiva de apresentação, que integra tudo o que você estudou. Depois dele, o CSS Intermediário aprofunda transições, Flexbox, Grid e componentes.',
    selfCheck: [
      {
        question: 'Como ler o valor de `--cor-primaria` em uma declaração?',
        answer: '`var(--cor-primaria)`.',
      },
      {
        question: 'Qual nome é mais adequado: `.caixa-cinza` ou `.aviso`?',
        answer: '`.aviso`, que descreve o papel.',
      },
      {
        question: 'Por que evitar `#menu a` para estilizar os links do menu?',
        answer:
          'Porque o ID eleva a especificidade e dificulta sobrescrever a regra depois; uma classe resolve.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Organizing your CSS',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Organizing`,
      },
      {
        title: 'Using CSS custom properties (variables)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties`,
      },
      {
        title: 'Custom properties',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/css/custom-properties',
      },
    ],
  },
};
