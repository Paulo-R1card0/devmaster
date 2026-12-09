import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, js, MDN } from './helpers';

// HTML Intermediário — Módulo 5: Documentos extensos e integração com CSS e JavaScript

export const MODULE_5: CourseLessonContent = {
  'documentos-extensos-sumario-ancoras-e-links-de-pular': {
    introduction: [
      'Regulamentos, tutoriais, relatórios e páginas de perguntas frequentes têm muitas seções. Quem chega a uma página dessas quer ir direto ao trecho que interessa, e quem usa teclado ou leitor de tela não quer atravessar o menu inteiro a cada página. O HTML resolve as duas coisas com o mesmo recurso: links para fragmentos, apontados para elementos com `id`.',
      'Nesta aula você vai construir um sumário, links de retorno e um link de pular conteúdo, e entender como o navegador posiciona a página e o foco quando um fragmento é acessado.',
    ],
    objectives: [
      'Construir um sumário com links para fragmentos apontados para `id`s de seções',
      'Criar um link de pular conteúdo visível ao receber foco',
      'Escolher `id`s estáveis e legíveis para endereços compartilháveis',
      'Verificar com o teclado o comportamento do foco após seguir um link interno',
    ],
    priorKnowledge: [
      'Hierarquia de títulos e `section` (aulas 1.2 e 1.3).',
      'Links e o atributo `href` (HTML Básico, aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'Fragmentos: o endereço de um trecho da página' },
      {
        type: 'code',
        sample: html(`
          <nav aria-labelledby="titulo-sumario">
            <h2 id="titulo-sumario">Neste regulamento</h2>
            <ol>
              <li><a href="#inscricoes">Inscrições</a></li>
              <li><a href="#avaliacao">Avaliação</a></li>
              <li><a href="#premiacao">Premiação</a></li>
            </ol>
          </nav>

          <section id="inscricoes" aria-labelledby="h-inscricoes">
            <h2 id="h-inscricoes">Inscrições</h2>
            <p>...</p>
          </section>
        `),
        explanation: [
          '`href="#inscricoes"` leva ao elemento com `id="inscricoes"`. O fragmento também funciona a partir de outra página: `regulamento.html#inscricoes`.',
          'O endereço com fragmento pode ser compartilhado: quem abrir o link chega direto à seção.',
          'O sumário é um grupo importante de links, por isso fica em um `nav` com nome próprio. A lista ordenada reflete a ordem das seções.',
        ],
      },
      { type: 'heading', text: 'Escolhendo `id`s' },
      {
        type: 'list',
        items: [
          'Únicos na página: dois elementos com o mesmo `id` tornam o destino imprevisível e quebram rótulos e scripts.',
          'Legíveis e estáveis: `#inscricoes` diz o que é; `#secao3` muda de sentido quando uma seção é inserida antes.',
          'Sem espaços e, de preferência, só com letras minúsculas sem acento, números e hífens, porque vão aparecer em endereços.',
        ],
      },
      { type: 'heading', text: 'O link de pular conteúdo' },
      {
        type: 'code',
        sample: html(`
          <body>
            <a class="pular" href="#conteudo">Pular para o conteúdo</a>
            <header>... logotipo e menu com 12 links ...</header>
            <main id="conteudo" tabindex="-1">
              <h1>Regulamento do concurso</h1>
            </main>
          </body>
        `),
        explanation: [
          'É o primeiro elemento focável da página: ao apertar Tab, ele aparece, e Enter leva o foco direto ao `main`.',
          'Isso atende ao critério 2.4.1 das WCAG (contornar blocos repetidos).',
          '`tabindex="-1"` no destino deixa o `main` focável por script e por link, sem incluí-lo na sequência do Tab. Navegadores atuais já movem o ponto de partida da navegação para o destino, mas o atributo garante o mesmo comportamento em leitores de tela mais antigos.',
        ],
      },
      {
        type: 'code',
        sample: css(`
          .pular {
            position: absolute;
            left: 1rem;
            top: -100px;
          }
          .pular:focus {
            top: 1rem;
          }
          /* a página rola suavemente só para quem não pediu menos movimento */
          @media (prefers-reduced-motion: no-preference) {
            html { scroll-behavior: smooth; }
          }
          /* deixa espaço para um cabeçalho fixo de 4rem */
          :target { scroll-margin-top: 4rem; }
        `),
        explanation: [
          'O link fica fora da tela até receber foco. Escondê-lo com `display: none` o tiraria também da navegação por teclado.',
          '`scroll-margin-top` evita que o título da seção fique escondido atrás de um cabeçalho fixo.',
          '`:target` seleciona o elemento indicado pelo fragmento atual. Você vai aprofundar esses estilos no CSS Intermediário.',
        ],
      },
      {
        type: 'comparison',
        title: 'Navegação interna de uma página de perguntas frequentes',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p><a onclick="window.scrollTo(0, 1840)">Ver pagamento</a></p>
              <div class="pergunta">Como pago?</div>
            `),
            comment:
              'A rolagem depende de uma posição fixa em pixels, que muda com a largura da tela. O "link" não tem `href`: não recebe foco, não pode ser compartilhado nem aberto em outra aba.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <p><a href="#pagamento">Ver pagamento</a></p>
              <h2 id="pagamento">Como pago?</h2>
            `),
            comment:
              'Um fragmento de verdade, que funciona em qualquer largura e pode ser compartilhado.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <a class="pular" href="#conteudo">Pular para o conteúdo</a>
              <main id="conteudo" tabindex="-1">
                <nav aria-labelledby="t-sumario">
                  <h2 id="t-sumario">Perguntas</h2>
                  <ul>
                    <li><a href="#pagamento">Formas de pagamento</a></li>
                    <li><a href="#entrega">Prazos de entrega</a></li>
                  </ul>
                </nav>
                <section id="pagamento" aria-labelledby="h-pagamento">
                  <h2 id="h-pagamento">Formas de pagamento</h2>
                  <p>...</p>
                  <p><a href="#t-sumario">Voltar às perguntas</a></p>
                </section>
              </main>
            `),
            comment:
              'Link de pular conteúdo, sumário completo com nome, seções identificadas e links de retorno: a página funciona bem com mouse, teclado e leitor de tela.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Sumário de um regulamento',
        steps: [
          'No laboratório, complete a página com três seções (Inscrições, Avaliação e Premiação), cada uma com `id` e título.',
          'Crie o sumário em um `nav` com nome e links para as seções.',
          'Acrescente o link de pular conteúdo e os estilos para mostrá-lo no foco.',
          'Teste apenas com o teclado: Tab até o link de pular, Enter, e depois Tab de novo para ver de onde a navegação continua.',
        ],
        sample: html(`
          <a class="pular" href="#conteudo">Pular para o conteúdo</a>
          <header>
            <p>Concurso de Redação 2027</p>
            <nav aria-label="Principal">
              <a href="#">Início</a> <a href="#">Edições anteriores</a> <a href="#">Contato</a>
            </nav>
          </header>
          <main id="conteudo" tabindex="-1">
            <h1>Regulamento</h1>
            <!-- sumário e seções aqui -->
          </main>
          <style>
            section { min-height: 80vh; }
          </style>
        `),
        expected:
          'Cada link do sumário leva à seção correspondente, o link de pular aparece com o primeiro Tab e, depois de usá-lo, o Tab seguinte vai para o primeiro link do sumário, não para o menu.',
        hint: 'A altura mínima das seções existe só para criar rolagem e permitir ver o salto.',
      },
    ],
    mistakes: [
      {
        title: '`id` repetido',
        description:
          'O link leva ao primeiro elemento encontrado, e rótulos e scripts ligados ao `id` passam a falhar. Cada `id` deve ser único.',
      },
      {
        title: 'Esconder o link de pular com `display: none`',
        description:
          'Ele deixa de receber foco e perde a função. Posicione-o fora da tela e mostre-o com `:focus`.',
      },
      {
        title: 'Rolagem por script em vez de fragmento',
        description:
          'Posições em pixels quebram em outras larguras, e o endereço não pode ser compartilhado.',
      },
    ],
    reflection: [
      {
        question:
          'Quem se beneficia do link de pular conteúdo, se ele fica invisível para a maioria?',
        answer:
          'Quem navega por teclado, com acionadores ou com leitor de tela, e precisaria atravessar todo o cabeçalho e o menu em cada página. Para essas pessoas, é a diferença entre um Tab e dezenas.',
      },
      {
        question: 'Por que `id`s descritivos são melhores que `secao1`, `secao2`?',
        answer:
          'Porque aparecem em endereços compartilhados e precisam continuar válidos. Um `id` descritivo continua apontando para o mesmo conteúdo quando seções são inseridas ou reordenadas.',
      },
    ],
    summary: [
      '`href="#id"` leva a um trecho da página; o endereço com fragmento pode ser compartilhado.',
      'Um sumário é um `nav` com nome e uma lista de links para as seções.',
      'O link de pular conteúdo é o primeiro elemento focável e aparece no foco.',
      '`id`s devem ser únicos, legíveis e estáveis.',
    ],
    glossary: [
      {
        term: 'Fragmento',
        definition: 'Parte do endereço depois de `#`, que identifica um trecho da página.',
      },
      {
        term: 'Âncora',
        definition: 'Link para um trecho do documento; o termo também é usado para o elemento `a`.',
      },
      {
        term: 'Link de pular conteúdo',
        definition: 'Link no início da página que leva direto ao conteúdo principal.',
      },
    ],
    nextStep:
      'Os `id`s são um dos ganchos que o HTML oferece para CSS e JavaScript. A próxima aula trata de como escolher entre `id`, classes e atributos `data-*`.',
    selfCheck: [
      {
        question: 'Como fazer um link que abre outra página já na seção "Contato"?',
        answer:
          'Com o fragmento no endereço: `href="sobre.html#contato"`, onde a seção tem `id="contato"`.',
      },
      {
        question: 'Por que o link de pular conteúdo não pode usar `display: none`?',
        answer: 'Porque elementos com `display: none` não recebem foco.',
      },
      {
        question: 'Que critério das WCAG o link de pular conteúdo atende?',
        answer: '2.4.1, contornar blocos repetidos.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Creating links: linking to a fragment',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Creating_links`,
      },
      {
        title: 'Understanding Success Criterion 2.4.1: Bypass Blocks',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html',
      },
      {
        title: 'scroll-margin-top',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Properties/scroll-margin-top`,
      },
    ],
  },

  'classes-ids-e-atributos-data-o-html-como-base-para-css-e-javascript': {
    introduction: [
      'Quando o mesmo HTML é estilizado com CSS e controlado por JavaScript, ele vira um contrato: o CSS espera certas classes, o script procura certos elementos. Se alguém muda uma classe para trocar a cor de um botão e o filtro da página para de funcionar, é sinal de que o contrato estava mal definido.',
      'Nesta aula você vai escolher o gancho adequado para cada finalidade (classe, `id`, atributo `data-*` ou o próprio elemento e seus atributos) e escrever HTML que pode ser restilizado sem quebrar scripts.',
    ],
    objectives: [
      'Diferenciar a função de classes, `id`s e atributos `data-*`',
      'Usar atributos `data-*` para guardar dados e configurar comportamentos lidos com `dataset`',
      'Representar estados com atributos nativos (`disabled`, `hidden`, `aria-expanded`) em vez de classes',
      'Avaliar um trecho de HTML quanto ao acoplamento entre estilo e comportamento',
    ],
    priorKnowledge: [
      'Seletores de classe e de `id` (CSS Básico, aula 2.1).',
      '`querySelector` e eventos (JavaScript Básico, aulas 5.3 e 5.4).',
    ],
    body: [
      { type: 'heading', text: 'Cada gancho tem uma função' },
      {
        type: 'list',
        items: [
          '**Classe**: aparência. Pode se repetir, e um elemento pode ter várias. É o gancho principal do CSS.',
          '**Identificador** (`id`): identidade única. Serve para fragmentos, para ligar `label`, `aria-labelledby` e `aria-describedby`, e para o script encontrar um elemento que só existe uma vez.',
          '**Atributos de dados** (`data-*`): dados e configuração para scripts. Qualquer nome iniciado por `data-` é válido e não tem efeito visual.',
          '**Atributos nativos**: estado com significado (`disabled`, `hidden`, `checked`, `aria-expanded`, `aria-current`). O navegador e as tecnologias assistivas os entendem; uma classe `.ativo` ninguém entende além do seu CSS.',
        ],
      },
      { type: 'heading', text: 'Atributos `data-*` e `dataset`' },
      {
        type: 'code',
        sample: html(`
          <ul class="lista-produtos">
            <li class="cartao" data-categoria="mochilas" data-preco="189.90">Mochila urbana</li>
            <li class="cartao" data-categoria="garrafas" data-preco="59.00">Garrafa térmica</li>
          </ul>
          <button type="button" data-filtro="mochilas">Só mochilas</button>
        `),
        explanation: [
          'O script lê os dados com `elemento.dataset`: `data-categoria` vira `dataset.categoria`; `data-preco-original` vira `dataset.precoOriginal`.',
          'Os valores são sempre texto. `dataset.preco` é `"189.90"`, e precisa de `Number()` para virar número.',
          'Os dados ficam no HTML, à vista de qualquer pessoa: não guarde informações sensíveis neles.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          const botao = document.querySelector('[data-filtro]');
          botao.addEventListener('click', () => {
            const categoria = botao.dataset.filtro;
            for (const cartao of document.querySelectorAll('.lista-produtos [data-categoria]')) {
              cartao.hidden = cartao.dataset.categoria !== categoria;
            }
          });
        `),
        explanation: [
          'O script seleciona por atributo de dados, e não pela classe `.cartao`: o CSS pode renomear a classe sem quebrar o filtro.',
          'O estado "escondido" usa o atributo nativo `hidden`, que também esconde o item para leitores de tela.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Estilizando pelo estado',
        text: 'O CSS também pode usar atributos como seletores: `[aria-expanded="true"]`, `[aria-current="page"]`, `button:disabled`. Assim, o estado que o leitor de tela anuncia e o que a pessoa vê vêm da mesma fonte e não se desencontram.',
      },
      {
        type: 'comparison',
        title: 'Botão que abre um painel de filtros',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div id="btn" class="azul grande js-abrir" onclick="abrir()">Filtros</div>
              <div class="painel escondido">...</div>
            `),
            comment:
              'Um `div` no lugar de botão, classes de aparência ("azul", "grande") misturadas com a do script, e o estado aberto ou fechado só existe como classe: o leitor de tela não sabe se o painel está aberto.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <button type="button" class="botao" id="abrir-filtros">Filtros</button>
              <div class="painel" id="painel-filtros" hidden>...</div>
            `),
            comment:
              'Botão nativo, classes que descrevem o componente e `hidden` para o estado. O leitor de tela ainda não sabe que o botão controla o painel.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <button type="button" class="botao" aria-expanded="false" aria-controls="painel-filtros"
                      data-alterna="painel-filtros">Filtros</button>
              <div class="painel" id="painel-filtros" hidden>...</div>
            `),
            comment:
              '`aria-expanded` informa o estado, `data-alterna` liga o comportamento ao painel sem depender das classes, e o CSS pode estilizar `[aria-expanded="true"]`. Estilo, comportamento e semântica ficam separados.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Filtro por categoria com `data-*`',
        steps: [
          'No laboratório, observe que o script atual seleciona os cartões pela classe `.verde`, usada também na aparência.',
          'Troque a seleção do script para atributos `data-categoria` e `data-filtro`.',
          'Mude a classe `.verde` para `.cartao` no HTML e no CSS e confirme que o filtro continua funcionando.',
          'Use `hidden` para esconder os cartões e acrescente `aria-pressed` aos botões de filtro.',
        ],
        sample: html(`
          <button type="button" data-filtro="livros">Livros</button>
          <button type="button" data-filtro="cursos">Cursos</button>
          <ul>
            <li class="verde" data-categoria="livros">Lógica de programação</li>
            <li class="verde" data-categoria="cursos">HTML do zero</li>
            <li class="verde" data-categoria="livros">Design de interfaces</li>
          </ul>
          <style>
            .verde { background: #dcfce7; padding: 0.5rem; margin: 0.25rem 0; list-style: none; }
          </style>
          <script>
            for (const botao of document.querySelectorAll('button')) {
              botao.addEventListener('click', () => {
                for (const item of document.querySelectorAll('.verde')) {
                  item.style.display = item.dataset.categoria === botao.dataset.filtro ? '' : 'none';
                }
              });
            }
          </script>
        `),
        expected:
          'O filtro continua funcionando depois da troca da classe, os cartões são escondidos com `hidden` e o botão ativo tem `aria-pressed="true"`.',
        hint: 'Selecione os botões com `[data-filtro]` e os cartões com `[data-categoria]`.',
      },
    ],
    mistakes: [
      {
        title: 'Script dependente de classes de aparência',
        description:
          'Renomear ou remover a classe no CSS quebra o comportamento. Use atributos `data-*` ou `id`s para o script.',
      },
      {
        title: 'Estado só em classe',
        description:
          'Uma classe `.aberto` não é anunciada. Use atributos nativos e ARIA (`hidden`, `aria-expanded`, `aria-pressed`) e estilize por eles.',
      },
      {
        title: 'Esquecer que `dataset` devolve texto',
        description:
          'Comparações e somas com `dataset.preco` dão resultados inesperados sem `Number()`.',
      },
    ],
    reflection: [
      {
        question: 'Por que separar os ganchos de estilo e de comportamento ajuda em equipe?',
        answer:
          'Porque quem cuida da aparência pode mudar classes sem medo de quebrar scripts, e quem cuida do comportamento sabe exatamente de quais atributos depende. Cada mudança afeta só o que pretende afetar.',
      },
      {
        question: 'Quando um `id` é a escolha certa para o script?',
        answer:
          'Quando o elemento é único na página por natureza, como o formulário principal ou um painel específico, e o `id` também é usado por `aria-controls`, `label` ou fragmentos.',
      },
    ],
    summary: [
      'Classes para aparência, `id`s para identidade única, `data-*` para dados e comportamento.',
      '`dataset` lê os atributos `data-*` como texto, com nomes em camelCase.',
      'Represente estados com atributos nativos e ARIA, e estilize por eles.',
      'Scripts que não dependem de classes de aparência resistem a mudanças de estilo.',
    ],
    glossary: [
      {
        term: 'Atributo `data-*`',
        definition:
          'Atributo personalizado iniciado por `data-`, usado para guardar dados para scripts.',
      },
      {
        term: '`dataset`',
        definition: 'Propriedade dos elementos que dá acesso aos atributos `data-*`.',
      },
      {
        term: 'Acoplamento',
        definition:
          'Grau de dependência entre partes do código; alto acoplamento faz uma mudança quebrar outra parte.',
      },
    ],
    nextStep:
      'Com o HTML preparado, falta decidir como e quando o CSS e o JavaScript são carregados. A próxima aula trata de `link`, `script`, `defer` e `async`.',
    selfCheck: [
      {
        question: 'Como o script lê `data-preco-original="99"`?',
        answer: 'Com `elemento.dataset.precoOriginal`, que devolve o texto `"99"`.',
      },
      {
        question: 'Qual a melhor forma de esconder um item filtrado?',
        answer: 'Com o atributo `hidden` (ou a propriedade `elemento.hidden = true`).',
      },
      {
        question: 'Por que não guardar um token de acesso em `data-*`?',
        answer:
          'Porque os atributos ficam no HTML, visíveis para qualquer pessoa que abra o código.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Use data attributes',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/How_to/Use_data_attributes`,
      },
      {
        title: 'HTMLElement: dataset property',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/HTMLElement/dataset`,
      },
      {
        title: 'aria-expanded',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded`,
      },
    ],
  },

  'carregando-css-e-javascript-link-script-defer-e-async': {
    introduction: [
      'O navegador lê o HTML de cima para baixo e vai montando a página. Quando encontra uma folha de estilos ou um script, precisa decidir: espera o arquivo chegar ou continua lendo? A resposta padrão para scripts é esperar, e isso explica páginas que ficam em branco por segundos e scripts que não encontram os elementos que deveriam manipular.',
      'Nesta aula você vai prever a ordem em que CSS e scripts são carregados e executados, e escolher entre `defer`, `async` e `type="module"` para cada situação.',
    ],
    objectives: [
      'Prever quando um script é executado com base em sua posição e nos atributos `defer` e `async`',
      'Escolher entre `defer`, `async` e `type="module"` conforme a dependência do script em relação à página e a outros scripts',
      'Explicar por que folhas de estilo ficam no `head`',
      'Diagnosticar erros de script executado antes de os elementos existirem',
    ],
    priorKnowledge: [
      'Conectar um script à página (JavaScript Básico, aula 1.3).',
      'Ordem dos elementos no `head` (aula 4.1).',
    ],
    body: [
      { type: 'heading', text: 'O script comum bloqueia a leitura' },
      {
        type: 'code',
        sample: html(`
          <head>
            <script src="menu.js"></script>
          </head>
          <body>
            <nav id="menu">...</nav>
          </body>
        `),
        explanation: [
          'Ao encontrar o `script`, o navegador para de ler o HTML, baixa `menu.js`, executa e só então continua.',
          'Enquanto isso, nada abaixo aparece. E, quando o script roda, o `nav` ainda não existe: `document.querySelector("#menu")` devolve `null`.',
          'A solução antiga era colocar os scripts no fim do `body`. Ela funciona, mas o download só começa quando a leitura chega lá.',
        ],
      },
      { type: 'heading', text: '`defer` e `async`' },
      {
        type: 'list',
        items: [
          '`defer`: baixa em paralelo, sem bloquear a leitura, e executa **depois** que todo o HTML foi lido, **na ordem** em que os scripts aparecem. É a escolha padrão para scripts da página.',
          '`async`: baixa em paralelo e executa **assim que chegar**, interrompendo a leitura por um instante, **em qualquer ordem**. Serve para scripts independentes, que não mexem na página nem dependem de outros, como contadores de acesso.',
          '`type="module"`: scripts de módulo já se comportam como `defer`. Você vai usar módulos no JavaScript Avançado.',
          'Os atributos só valem para scripts externos (com `src`). Um `script` com código direto no HTML sempre executa na hora.',
        ],
      },
      {
        type: 'code',
        sample: html(`
          <head>
            <link rel="stylesheet" href="site.css">
            <script src="biblioteca-de-graficos.js" defer></script>
            <script src="graficos-da-pagina.js" defer></script>
            <script src="contador-de-visitas.js" async></script>
          </head>
        `),
        explanation: [
          'Os dois scripts com `defer` executam nessa ordem, depois da leitura do HTML: o segundo pode usar a biblioteca.',
          'O contador com `async` pode executar antes, entre ou depois deles; como não depende de nada, tanto faz.',
          'Se `graficos-da-pagina.js` estivesse com `async`, poderia executar antes da biblioteca e falhar de vez em quando, o tipo de erro mais difícil de reproduzir.',
        ],
      },
      { type: 'heading', text: 'E o CSS?' },
      {
        type: 'paragraph',
        text: 'Folhas de estilo não bloqueiam a leitura do HTML, mas bloqueiam a **exibição**: o navegador espera o CSS do `head` antes de desenhar a página, para não mostrar conteúdo sem estilo e logo depois reorganizá-lo. Por isso o `link rel="stylesheet"` fica no `head`. Uma folha carregada no fim do `body` produz um "piscar" de conteúdo sem estilo.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'No laboratório do DevMaster',
        text: 'No laboratório, os scripts ficam no próprio documento, não em arquivos separados, e por isso `defer` e `async` não se aplicam. Para observar a diferença, use o painel Rede do DevTools em um projeto com arquivos `.js`, ou teste a ordem com scripts escritos no fim e no início do documento.',
      },
      {
        type: 'comparison',
        title: 'Carregando os scripts de uma página de produtos',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <head>
                <script src="carrinho.js"></script>
                <script src="utilidades.js" async></script>
              </head>
            `),
            comment:
              '`carrinho.js` bloqueia a exibição e roda antes de os elementos existirem. `utilidades.js`, do qual o carrinho depende, pode chegar depois.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <body>
                ...
                <script src="utilidades.js"></script>
                <script src="carrinho.js"></script>
              </body>
            `),
            comment:
              'No fim do `body`, os elementos já existem e a ordem é respeitada, mas o download só começa quando a leitura chega ao fim.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <head>
                <link rel="stylesheet" href="loja.css">
                <script src="utilidades.js" defer></script>
                <script src="carrinho.js" defer></script>
                <script src="estatisticas.js" async></script>
              </head>
            `),
            comment:
              'Downloads começam cedo, os scripts da página respeitam a ordem e só executam com o HTML completo, e o script independente não atrapalha os demais.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo a ordem de execução',
        steps: [
          'Execute o exemplo no laboratório e observe o console: o primeiro script não encontra o parágrafo.',
          'Explique por que o segundo script encontra o elemento.',
          'Em uma pasta no seu computador, separe os scripts em arquivos `a.js` e `b.js`, coloque os dois no `head` com `defer` e confirme que ambos encontram o parágrafo.',
          'Troque um deles para `async` e recarregue várias vezes com o painel Rede limitado ("Slow 4G") para observar a ordem variar.',
        ],
        sample: html(`
          <script>
            console.log('Script 1:', document.querySelector('#aviso'));
          </script>
          <p id="aviso">Inscrições abertas!</p>
          <script>
            console.log('Script 2:', document.querySelector('#aviso'));
          </script>
        `),
        expected:
          'O script 1 registra `null` e o script 2 registra o parágrafo. Com `defer`, os dois encontram o elemento; com `async`, a ordem de execução pode mudar entre recarregamentos.',
        hint: 'A limitação de rede fica no menu "Sem limitação" (No throttling) do painel Rede.',
      },
    ],
    mistakes: [
      {
        title: '`async` em scripts que dependem de outros',
        description:
          'A ordem de execução não é garantida, e o erro aparece só às vezes. Use `defer` para scripts que dependem uns dos outros.',
      },
      {
        title: '`defer` em script interno',
        description: 'Sem `src`, o atributo é ignorado e o código executa na hora.',
      },
      {
        title: 'CSS no fim da página',
        description:
          'A página aparece sem estilo e depois se reorganiza. Mantenha as folhas no `head`.',
      },
    ],
    reflection: [
      {
        question: 'Por que um erro causado por `async` é difícil de reproduzir?',
        answer:
          'Porque a ordem depende de qual arquivo chega primeiro, o que varia com a rede, o cache e o servidor. No computador de quem desenvolve tudo pode funcionar, e falhar só para algumas pessoas.',
      },
      {
        question: 'Se `defer` resolve os problemas, por que existe `async`?',
        answer:
          'Para scripts independentes que podem rodar o quanto antes sem esperar a leitura do HTML terminar, e cuja ordem não importa, como medições de acesso.',
      },
    ],
    summary: [
      'Scripts comuns bloqueiam a leitura do HTML e podem rodar antes de os elementos existirem.',
      '`defer` executa depois do HTML, na ordem; `async` executa quando chega, em qualquer ordem.',
      'Scripts de módulo se comportam como `defer`; os atributos só valem para scripts externos.',
      'Folhas de estilo ficam no `head` para evitar conteúdo sem estilo.',
    ],
    glossary: [
      {
        term: 'Bloqueio de renderização',
        definition: 'Situação em que o navegador espera um recurso antes de mostrar a página.',
      },
      {
        term: '`defer`',
        definition:
          'Atributo que adia a execução do script até a leitura do HTML terminar, mantendo a ordem.',
      },
      {
        term: '`async`',
        definition: 'Atributo que executa o script assim que ele é baixado, sem ordem garantida.',
      },
    ],
    nextStep:
      'A última aula do módulo reúne tudo em uma rotina de manutenção: padrões repetidos, validação e revisão de documentos extensos.',
    selfCheck: [
      {
        question: 'Dois scripts com `defer`: em que ordem executam?',
        answer: 'Na ordem em que aparecem no HTML, depois da leitura completa do documento.',
      },
      {
        question: 'Quando `async` é adequado?',
        answer:
          'Para scripts independentes, que não dependem de outros nem da página estar completa.',
      },
      {
        question:
          'Um script no `head`, sem atributos, usa `querySelector` e recebe `null`. Por quê?',
        answer: 'Porque executou antes de o navegador ler os elementos do `body`.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: '<script>: The Script element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/script`,
      },
      {
        title: 'Populating the page: how browsers work',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Performance/Guides/How_browsers_work`,
      },
      {
        title: 'Scripting: script element',
        source: 'WHATWG HTML Living Standard',
        url: 'https://html.spec.whatwg.org/multipage/scripting.html#the-script-element',
      },
    ],
  },

  'manutencao-de-html-padroes-repetidos-validacao-e-revisao': {
    introduction: [
      'Um site com vinte páginas tem vinte cabeçalhos, vinte rodapés e dezenas de cartões que deveriam ser iguais. Com o tempo, cada um ganha uma pequena diferença: um `alt` esquecido aqui, um título pulado ali, uma classe com outro nome. Manter HTML é, em grande parte, manter a consistência desses padrões e encontrar os erros antes das pessoas.',
      'Nesta aula você vai montar uma rotina de revisão com o validador do W3C, uma lista de verificação e padrões de marcação documentados, e aplicá-la a uma página com problemas.',
    ],
    objectives: [
      'Revisar um documento extenso com o validador do W3C e interpretar suas mensagens',
      'Aplicar uma lista de verificação de estrutura, acessibilidade e metadados',
      'Criar padrões de marcação para componentes repetidos',
      'Priorizar correções pelo impacto para quem usa a página',
    ],
    priorKnowledge: ['Os módulos 1 a 4 do HTML Intermediário e as aulas anteriores deste módulo.'],
    body: [
      { type: 'heading', text: 'O validador: erros que o navegador esconde' },
      {
        type: 'paragraph',
        text: 'O navegador corrige HTML inválido em silêncio: fecha elementos esquecidos, move elementos para onde acha que deveriam estar. A página parece certa, mas a estrutura que ele montou pode ser diferente da que você escreveu, e leitores de tela, buscadores e scripts recebem essa estrutura. O validador do W3C (validator.w3.org/nu) aponta esses problemas.',
      },
      {
        type: 'list',
        items: [
          '**Erros** (Error): violações da especificação, como `id` duplicado, elemento em lugar não permitido, atributo obrigatório ausente. Corrija todos.',
          '**Avisos** (Warning): possíveis problemas, como uma seção sem título. Avalie cada um.',
          'Comece pelo primeiro erro: um elemento mal fechado no início costuma gerar vários erros em cascata, que somem juntos.',
          'O validador não avalia a qualidade: um `alt` sem sentido ou um título vago passam sem erro. Por isso ele é uma etapa, não a revisão inteira.',
        ],
      },
      { type: 'heading', text: 'Lista de verificação' },
      {
        type: 'list',
        items: [
          '**Documento**: `lang`, `charset`, `viewport`, `title` específico, `description`, `canonical`.',
          '**Estrutura**: um `h1`, títulos sem pular níveis, um `main`, `nav`s com nome quando houver mais de um.',
          '**Navegação**: link de pular conteúdo, links com texto descritivo, `href` em todo link.',
          '**Imagens e mídia**: `alt` adequado, `width` e `height`, legendas e transcrições.',
          '**Formulários**: `label` em todos os campos, grupos com `fieldset`, `autocomplete`, mensagens de erro associadas.',
          '**Ganchos**: `id`s únicos, scripts ligados a `data-*`, estados com atributos nativos.',
          '**Teste manual**: navegar só com o teclado e ampliar o texto para 200%.',
        ],
      },
      { type: 'heading', text: 'Padrões para componentes repetidos' },
      {
        type: 'code',
        sample: html(`
          <!--
            Padrão: cartão de curso
            - article com aria-labelledby apontando para o título
            - título h3 dentro das listagens (h2 é o título da seção)
            - imagem decorativa: alt=""
            - link no título, com texto igual ao nome do curso
          -->
          <article class="cartao-curso" aria-labelledby="curso-fotografia">
            <img src="fotografia.jpg" alt="" width="320" height="180">
            <h3 id="curso-fotografia"><a href="/cursos/fotografia">Fotografia para iniciantes</a></h3>
            <p>6 encontros · Sábados · Presencial</p>
          </article>
        `),
        explanation: [
          'Documentar o padrão uma vez evita que cada cartão seja decidido de novo, com resultados diferentes.',
          'O comentário registra as decisões que não estão no código: por que a imagem é decorativa, por que o título é `h3`.',
          'Em projetos maiores, esses padrões viram componentes (templates, frameworks). O princípio é o mesmo: uma marcação correta, repetida.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Priorize pelo impacto',
        text: 'Nem todos os problemas pesam igual. Um campo sem rótulo impede alguém de se inscrever; um aviso sobre um atributo obsoleto não impede ninguém. Corrija primeiro o que bloqueia tarefas, depois o que dificulta, e por último o que é só inconsistência.',
      },
      {
        type: 'comparison',
        title: 'Rodapé repetido em várias páginas',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="rodape">
                <b>Contato</b><br>
                <a href="contato.html">clique aqui</a><br>
                <a>Instagram</a>
              </div>
            `),
            comment:
              'Sem `footer`, um link sem `href` e outro com texto vago. Copiado em vinte páginas, o problema se repete vinte vezes.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <footer>
                <h2>Contato</h2>
                <a href="contato.html">Fale com a secretaria</a>
                <a href="https://instagram.com/escolafoco">Instagram</a>
              </footer>
            `),
            comment:
              'Semântica e links corretos. Ainda não há um padrão documentado, e cada página pode acabar com uma variação.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <!-- Padrão: rodapé do site (igual em todas as páginas; alterar aqui e replicar) -->
              <footer class="rodape">
                <h2 class="rodape__titulo">Contato</h2>
                <ul class="rodape__links">
                  <li><a href="/contato">Fale com a secretaria</a></li>
                  <li><a href="https://instagram.com/escolafoco">Escola Foco no Instagram</a></li>
                </ul>
                <p><small>© 2027 Escola Foco</small></p>
              </footer>
            `),
            comment:
              'Marcação correta, links agrupados em lista, nomes de classe consistentes e o padrão documentado para ser replicado sem variações.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Revisando uma página com problemas',
        steps: [
          'Copie o código do laboratório e cole na aba "Validate by Direct Input" do validador do W3C.',
          'Liste os erros e explique, em uma frase cada, o que o navegador faria com eles.',
          'Aplique a lista de verificação e anote os problemas que o validador não apontou.',
          'Corrija tudo no laboratório, em ordem de impacto, e valide de novo até não restarem erros.',
        ],
        sample: html(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Página</title>
          </head>
          <body>
            <div class="topo"><a href="/">Início</a> <a href="/cursos">Cursos</a></div>
            <h1>Cursos livres</h1>
            <h3>Fotografia</h3>
            <img src="foto.jpg">
            <p>Inscreva-se <a>aqui</a>.
            <h3 id="curso">Cerâmica</h3>
            <p id="curso">Turmas às terças.</p>
            <label>E-mail</label> <input type="email">
          </body>
          </html>
        `),
        expected:
          'O validador aponta, entre outros, o `id` duplicado, a imagem sem `alt` e o `label` sem campo associado; a lista de verificação encontra o título genérico, a falta de `lang`, `charset` e `main`, o salto de `h1` para `h3` e o link sem `href`. Depois das correções, nenhum erro resta.',
        hint: 'Comece pelo `head`: `lang`, `charset` e um título específico corrigem três problemas de uma vez.',
      },
    ],
    mistakes: [
      {
        title: 'Considerar o validador suficiente',
        description:
          'HTML válido pode ser inacessível. O validador confere a sintaxe; a lista de verificação e o teste com teclado conferem o uso.',
      },
      {
        title: 'Corrigir erros fora de ordem',
        description:
          'Erros em cascata somem quando a causa é corrigida. Comece pelo primeiro e valide de novo.',
      },
      {
        title: 'Copiar e colar sem padrão',
        description:
          'Cada cópia acumula pequenas diferenças. Documente o padrão e replique a partir dele.',
      },
    ],
    reflection: [
      {
        question: 'Por que o navegador "esconder" erros de HTML pode ser um problema?',
        answer:
          'Porque a página parece correta para quem a escreveu, mas a estrutura montada pode ser diferente da pretendida, e leitores de tela, buscadores e scripts trabalham com essa estrutura. O erro existe, só não é visível.',
      },
      {
        question: 'Como você decidiria o que corrigir primeiro em uma página com trinta problemas?',
        answer:
          'Pelo impacto nas pessoas: primeiro o que impede tarefas (campos sem rótulo, links inacessíveis por teclado), depois o que dificulta a compreensão (títulos, `alt`), e por fim inconsistências sem efeito para quem usa.',
      },
    ],
    summary: [
      'O validador do W3C revela erros que o navegador corrige em silêncio; comece pelo primeiro.',
      'Uma lista de verificação cobre o que o validador não avalia: qualidade, acessibilidade e metadados.',
      'Padrões documentados mantêm componentes repetidos consistentes.',
      'Priorize as correções pelo impacto para quem usa a página.',
    ],
    glossary: [
      {
        term: 'Validador',
        definition: 'Ferramenta que verifica se o código segue as regras da especificação.',
      },
      {
        term: 'Erro em cascata',
        definition: 'Erro que provoca outros mais adiante e desaparece com eles quando corrigido.',
      },
      {
        term: 'Padrão de marcação',
        definition: 'Estrutura de HTML definida e documentada para um componente que se repete.',
      },
    ],
    nextStep:
      'Com o HTML Intermediário concluído, aplique tudo no projeto independente "Portal informativo acessível". Depois, siga para o CSS Intermediário ou para o HTML Avançado, que aprofunda acessibilidade, ARIA e componentes nativos.',
    selfCheck: [
      {
        question: 'O validador não aponta erros. A página está acessível?',
        answer:
          'Não necessariamente: ele não avalia a qualidade de `alt`, títulos ou textos de link, nem testa o teclado.',
      },
      {
        question: 'Por que corrigir primeiro o primeiro erro do validador?',
        answer: 'Porque ele pode causar vários erros em cascata, que somem juntos.',
      },
      {
        question: 'Que vantagem tem documentar o padrão de um cartão em comentário?',
        answer:
          'As decisões ficam registradas, e as próximas cópias seguem a mesma marcação sem variações.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Nu Html Checker',
        source: 'W3C',
        url: 'https://validator.w3.org/nu/',
      },
      {
        title: 'Debugging HTML',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Debugging_HTML`,
      },
      {
        title: 'Easy Checks – A First Review of Web Accessibility',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/test-evaluate/easy-checks/',
      },
    ],
  },
};
