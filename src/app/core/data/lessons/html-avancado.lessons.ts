import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, js, MDN, text } from './helpers';

// HTML Avançado — Módulo 1: Acessibilidade e ARIA

const WAI = 'https://www.w3.org/WAI';

export const CONTENT: CourseLessonContent = {
  'principios-da-wcag': {
    introduction: [
      'A WCAG (Web Content Accessibility Guidelines) é o padrão internacional que define o que torna um conteúdo web acessível. Ela é publicada pelo W3C, é a referência de leis de vários países e é usada no Brasil como base do modelo de acessibilidade do governo (eMAG) e da Lei Brasileira de Inclusão.',
      'Você já conhece HTML semântico. Nesta aula você vai aprender a organização da WCAG, ler um critério de sucesso e entender o que significam os níveis A, AA e AAA, para conseguir avaliar uma página com critérios objetivos em vez de impressões.',
    ],
    objectives: [
      'Explicar os quatro princípios da WCAG (POUR)',
      'Navegar pela estrutura de princípios, diretrizes e critérios de sucesso',
      'Diferenciar os níveis de conformidade A, AA e AAA',
      'Relacionar critérios da WCAG a decisões concretas de HTML e CSS',
    ],
    body: [
      { type: 'heading', text: 'Os quatro princípios: POUR' },
      {
        type: 'paragraph',
        text: 'Toda a WCAG se apoia em quatro princípios. Um conteúdo acessível precisa ser:',
      },
      {
        type: 'list',
        items: [
          '**Perceptível**: a informação deve chegar a pelo menos um sentido do usuário. Imagens precisam de texto alternativo, vídeos de legendas, e o texto precisa de contraste suficiente.',
          '**Operável**: todos os controles devem poder ser usados, inclusive só pelo teclado, sem tempo limite injusto e sem conteúdo que provoque convulsões.',
          '**Compreensível**: o texto deve ser legível, o comportamento previsível e os formulários devem ajudar a evitar e corrigir erros.',
          '**Robusto**: o código deve ser interpretado corretamente por diferentes navegadores e tecnologias assistivas, hoje e no futuro.',
        ],
      },
      { type: 'heading', text: 'Estrutura: diretrizes e critérios de sucesso' },
      {
        type: 'paragraph',
        text: 'Cada princípio se divide em **diretrizes** (objetivos gerais) e cada diretriz em **critérios de sucesso**, que são verificáveis: um critério é atendido ou não. Os critérios são numerados no formato princípio.diretriz.critério.',
      },
      {
        type: 'code',
        sample: text(
          `
          1 Perceptível
          └── 1.4 Distinguível
              ├── 1.4.3 Contraste (mínimo)          nível AA
              ├── 1.4.4 Redimensionar texto          nível AA
              └── 1.4.11 Contraste não textual       nível AA
          2 Operável
          └── 2.1 Acessível por teclado
              ├── 2.1.1 Teclado                      nível A
              └── 2.1.2 Sem armadilha de teclado     nível A
          `,
          'Trecho da estrutura da WCAG 2.2',
        ),
        explanation: [
          'O critério 1.4.3 exige contraste de pelo menos 4,5:1 entre texto normal e fundo, e 3:1 para texto grande.',
          'O critério 2.1.1 exige que toda funcionalidade esteja disponível pelo teclado.',
          'Cada critério tem uma página de entendimento ("Understanding") com objetivo, exemplos e técnicas.',
        ],
      },
      { type: 'heading', text: 'Níveis de conformidade' },
      {
        type: 'list',
        items: [
          '**A**: o mínimo. Sem esses critérios, alguns grupos simplesmente não conseguem usar o conteúdo (ex.: imagem sem texto alternativo, função que só funciona com mouse).',
          '**AA**: o nível exigido pela maioria das leis e contratos. Inclui contraste de cores, textos redimensionáveis e foco visível. É a meta prática de qualquer projeto profissional.',
          '**AAA**: o nível mais alto. Não é recomendado como exigência para sites inteiros, porque alguns critérios não se aplicam a todo tipo de conteúdo.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Os níveis são cumulativos: atender AA significa atender todos os critérios A e AA. E a conformidade vale para a página inteira; um único critério não atendido já impede declarar o nível.',
      },
      { type: 'heading', text: 'Da diretriz ao código' },
      {
        type: 'paragraph',
        text: 'A WCAG é neutra em tecnologia: ela diz **o que** alcançar, não **como**. O trabalho do desenvolvedor é traduzir os critérios em decisões. Alguns exemplos:',
      },
      {
        type: 'code',
        sample: html(
          `
          <!-- 1.1.1 Conteúdo não textual (A) -->
          <img src="grafico-vendas.png"
               alt="Vendas cresceram 40% entre janeiro e junho de 2026">

          <!-- 1.3.1 Informações e relações (A) -->
          <label for="email">E-mail</label>
          <input id="email" type="email" autocomplete="email">

          <!-- 3.1.1 Idioma da página (A) -->
          <html lang="pt-BR">
          `,
        ),
        explanation: [
          'O `alt` comunica a **informação** do gráfico, não a sua aparência ("gráfico de barras azuis").',
          'O `<label>` associado ao campo cria uma relação programática: o leitor de tela anuncia "E-mail, campo de edição".',
          'O atributo `lang` permite que a síntese de voz use a pronúncia correta.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          /* 1.4.3 Contraste (AA): #94a3b8 sobre #080d18 ≈ 7,7:1 */
          .texto-secundario {
            color: #94a3b8;
          }

          /* 2.4.7 Foco visível (AA) */
          a:focus-visible,
          button:focus-visible {
            outline: 2px solid #60a5fa;
            outline-offset: 2px;
          }
          `,
        ),
        explanation: [
          'O contraste é calculado a partir da luminância relativa das duas cores; ferramentas como o verificador da WebAIM fazem a conta.',
          '`:focus-visible` mostra o contorno quando o foco vem do teclado, sem incomodar quem usa o mouse.',
        ],
      },
      {
        type: 'example',
        title: 'Lendo um critério na referência rápida',
        text: 'Abra a "How to Meet WCAG (Quick Reference)" nas referências desta aula. Filtre pelo nível AA e procure o critério 1.4.10 Reflow. Leia a descrição, abra o link "Understanding" e anote o que ele exige: conteúdo utilizável em 320px de largura sem rolagem horizontal. Esse é o mesmo requisito que o DevMaster verifica nos testes de responsividade.',
      },
    ],
    mistakes: [
      {
        title: 'Tratar acessibilidade como etapa final',
        description:
          'Corrigir estrutura, contraste e navegação por teclado no fim do projeto custa muito mais do que considerar a WCAG desde o primeiro componente.',
      },
      {
        title: 'Confiar apenas em ferramentas automáticas',
        description:
          'Ferramentas automáticas detectam só uma parte dos problemas: elas verificam se um `alt` existe, mas não se ele descreve bem a imagem. A avaliação manual continua indispensável.',
      },
      {
        title: 'Achar que acessibilidade é só para pessoas cegas',
        description:
          'A WCAG atende pessoas com baixa visão, daltonismo, surdez, deficiências motoras e cognitivas, além de situações temporárias, como um braço imobilizado ou o sol forte na tela do celular.',
      },
    ],
    summary: [
      'A WCAG organiza a acessibilidade em quatro princípios: perceptível, operável, compreensível e robusto.',
      'Princípios se dividem em diretrizes e critérios de sucesso verificáveis, numerados como 1.4.3.',
      'O nível AA é a meta prática de projetos profissionais e inclui todos os critérios A.',
      'A WCAG define objetivos; o desenvolvedor os traduz em HTML semântico, CSS e comportamento.',
    ],
    references: [
      {
        title: 'WCAG 2 Overview',
        source: 'W3C Web Accessibility Initiative (em inglês)',
        url: `${WAI}/standards-guidelines/wcag/`,
      },
      {
        title: 'How to Meet WCAG (Quick Reference)',
        source: 'W3C Web Accessibility Initiative (em inglês)',
        url: `${WAI}/WCAG22/quickref/`,
      },
      {
        title: 'Contrast Checker',
        source: 'WebAIM (em inglês)',
        url: 'https://webaim.org/resources/contrastchecker/',
      },
    ],
  },

  'navegacao-por-teclado-e-ordem-de-foco': {
    introduction: [
      'Muitas pessoas não usam mouse: quem tem deficiência motora, quem usa leitor de tela e muitos usuários avançados que simplesmente preferem o teclado. Para elas, a página é percorrida elemento por elemento com a tecla `Tab`, e cada controle precisa ser alcançável, ativável e visivelmente destacado.',
      'Nesta aula você vai entender como o navegador decide a ordem de foco, usar `tabindex` corretamente, gerenciar o foco em componentes dinâmicos e evitar armadilhas de teclado.',
    ],
    objectives: [
      'Identificar quais elementos são focáveis por padrão',
      'Usar `tabindex="0"` e `tabindex="-1"` e evitar valores positivos',
      'Mover o foco programaticamente em componentes dinâmicos',
      'Garantir foco visível e ausência de armadilhas de teclado',
    ],
    body: [
      { type: 'heading', text: 'Teclas e elementos focáveis' },
      {
        type: 'list',
        items: [
          '`Tab` avança para o próximo elemento focável; `Shift + Tab` volta.',
          '`Enter` ativa links e botões; `Espaço` ativa botões e marca caixas de seleção.',
          'Setas navegam dentro de componentes compostos, como grupos de rádio e menus de seleção.',
          '`Esc` deve fechar diálogos, menus e painéis abertos.',
        ],
      },
      {
        type: 'paragraph',
        text: 'São focáveis por padrão: links com `href`, `<button>`, campos de formulário (`<input>`, `<select>`, `<textarea>`), `<summary>` e elementos com `contenteditable`. Note o detalhe: um `<a>` **sem** `href` não é focável.',
      },
      { type: 'heading', text: 'A ordem de foco segue o DOM' },
      {
        type: 'paragraph',
        text: 'O foco percorre os elementos na ordem em que aparecem no HTML, não na ordem visual. Se o CSS reposiciona elementos com `order`, `flex-direction: row-reverse` ou posicionamento absoluto, a sequência do teclado pode "pular" pela tela de forma confusa. O critério 2.4.3 (Ordem do foco) exige que essa sequência preserve o sentido.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Antes de usar CSS para trocar a ordem visual de elementos interativos, pergunte se a ordem do HTML não deveria mudar. A ordem lógica de leitura e de foco deve ser a mesma.',
      },
      { type: 'heading', text: 'O atributo `tabindex`' },
      {
        type: 'code',
        sample: html(
          `
          <!-- tabindex="0": entra na ordem natural do Tab -->
          <div class="card-rolavel" tabindex="0" role="region" aria-label="Tabela de preços">
            ...
          </div>

          <!-- tabindex="-1": focável por script, mas fora da sequência do Tab -->
          <h1 id="titulo-pagina" tabindex="-1">Resultados da busca</h1>

          <!-- tabindex positivo: evite -->
          <input tabindex="3">
          `,
        ),
        explanation: [
          '`tabindex="0"` torna focável um elemento que não seria, na posição em que está no DOM. Use em áreas com rolagem própria, por exemplo.',
          '`tabindex="-1"` permite chamar `elemento.focus()` sem incluir o elemento no ciclo do `Tab`. É o padrão para títulos e contêineres que recebem foco após uma ação.',
          'Valores positivos criam uma ordem paralela que passa na frente de todo o resto, quase sempre causando sequências confusas e difíceis de manter.',
        ],
      },
      { type: 'heading', text: 'Gerenciando o foco em interfaces dinâmicas' },
      {
        type: 'paragraph',
        text: 'Quando o conteúdo muda sem recarregar a página, o navegador não move o foco sozinho. Se o usuário abre um diálogo e o foco continua no botão por trás, ele não sabe que algo apareceu. As regras gerais:',
      },
      {
        type: 'list',
        items: [
          'Ao **abrir** um diálogo ou painel, mova o foco para dentro dele (o primeiro controle ou o título).',
          'Enquanto ele estiver aberto, o foco não deve escapar para o conteúdo por trás.',
          'Ao **fechar**, devolva o foco ao elemento que o abriu.',
          'Ao trocar de "página" em uma aplicação de página única, leve o foco ao novo título principal.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          const botao = document.querySelector('#abrir-filtros');
          const painel = document.querySelector('#painel-filtros');

          function abrir() {
            painel.hidden = false;
            painel.querySelector('h2').focus(); // título com tabindex="-1"
          }

          function fechar() {
            painel.hidden = true;
            botao.focus(); // devolve o foco a quem abriu
          }

          painel.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape') fechar();
          });
          `,
          'painel.js',
        ),
        explanation: [
          '`hidden` remove o painel da tela e da árvore de acessibilidade quando fechado.',
          'O foco vai para o título ao abrir e volta para o botão ao fechar, então o usuário nunca "se perde".',
          'O elemento `<dialog>` nativo, aberto com `showModal()`, já faz boa parte disso automaticamente: prende o foco e fecha com `Esc`.',
        ],
      },
      { type: 'heading', text: 'Foco visível' },
      {
        type: 'code',
        sample: css(
          `
          /* Nunca faça isso sem oferecer uma alternativa */
          :focus {
            outline: none;
          }

          /* Prefira um indicador claro e consistente */
          :focus-visible {
            outline: 3px solid #60a5fa;
            outline-offset: 2px;
          }
          `,
        ),
        explanation: [
          'Remover o `outline` deixa quem usa teclado sem saber onde está, violando o critério 2.4.7.',
          'O indicador precisa ter contraste suficiente com o fundo (critério 1.4.11).',
        ],
      },
      {
        type: 'example',
        title: 'Teste de teclado em cinco minutos',
        text: 'Escolha uma página e, sem tocar no mouse, percorra tudo com `Tab`. Anote: todos os controles foram alcançados? O foco sempre esteve visível? A ordem fez sentido? Menus e diálogos abriram, fecharam com `Esc` e devolveram o foco? Em algum momento o foco ficou preso? Esse roteiro simples encontra boa parte dos problemas operacionais de uma interface.',
      },
    ],
    mistakes: [
      {
        title: 'Elementos clicáveis que não recebem foco',
        description:
          'Uma `<div>` ou `<span>` com evento de clique é invisível para o teclado. Use `<button>` ou `<a href>`. Adicionar `tabindex="0"` sozinho não basta: seria preciso também tratar Enter e Espaço e informar o papel do elemento.',
      },
      {
        title: 'Armadilha de teclado',
        description:
          'Players de vídeo, mapas e editores incorporados às vezes capturam o `Tab` e não deixam o foco sair. O critério 2.1.2 exige que o usuário sempre consiga sair de um componente usando o teclado.',
      },
      {
        title: 'Foco escondido atrás de elementos fixos',
        description:
          'Cabeçalhos fixos podem cobrir o elemento focado ao rolar. Use `scroll-padding-top` no `html` com a altura do cabeçalho para manter o foco visível (critério 2.4.11, WCAG 2.2).',
        sample: css(`html {\n  scroll-padding-top: 72px;\n}`),
      },
    ],
    summary: [
      'Todo controle precisa ser alcançável e ativável pelo teclado, com foco sempre visível.',
      'A ordem de foco segue o DOM; mantenha-a coerente com a ordem visual.',
      'Use `tabindex="0"` para incluir e `tabindex="-1"` para focar por script; evite valores positivos.',
      'Em interfaces dinâmicas, mova o foco ao abrir conteúdo e devolva-o ao fechar.',
    ],
    references: [
      {
        title: 'Keyboard-navigable JavaScript widgets',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Accessibility/Keyboard-navigable_JavaScript_widgets`,
      },
      {
        title: 'tabindex',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Global_attributes/tabindex`,
      },
      {
        title: 'Developing a Keyboard Interface',
        source: 'W3C ARIA Authoring Practices Guide (em inglês)',
        url: 'https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/',
      },
    ],
  },

  'leitores-de-tela-e-a-arvore-de-acessibilidade': {
    introduction: [
      'Um leitor de tela não "lê a tela". Ele lê uma estrutura que o navegador constrói a partir do DOM: a **árvore de acessibilidade**. Cada elemento relevante vira um objeto com papel, nome, estado e valor, e é essa informação que a pessoa ouve ou sente em uma linha braille.',
      'Nesta aula você vai entender como essa árvore é montada, como o nome acessível é calculado e como inspecionar e testar o que as tecnologias assistivas realmente recebem.',
    ],
    objectives: [
      'Explicar como o navegador gera a árvore de acessibilidade a partir do DOM',
      'Identificar papel, nome, estado e valor de um elemento',
      'Prever o nome acessível de controles e imagens',
      'Inspecionar a árvore no DevTools e fazer testes básicos com um leitor de tela',
    ],
    body: [
      { type: 'heading', text: 'Do DOM à árvore de acessibilidade' },
      {
        type: 'paragraph',
        text: 'O navegador percorre o DOM e cria uma versão simplificada dele, mantendo apenas o que importa para tecnologias assistivas. `<div>` sem significado tende a desaparecer, elementos com `display: none` ou `hidden` são removidos, e controles ganham propriedades padronizadas. O sistema operacional expõe essa árvore por meio de APIs de acessibilidade, que leitores como NVDA, JAWS, VoiceOver e TalkBack consultam.',
      },
      {
        type: 'paragraph',
        text: 'Cada nó da árvore tem quatro informações principais:',
      },
      {
        type: 'list',
        items: [
          '**Papel (role)**: o que o elemento é. Ex.: `button`, `link`, `heading`, `checkbox`.',
          '**Nome (name)**: como ele é chamado. Ex.: "Salvar", "Página inicial".',
          '**Estado (state)**: condição atual. Ex.: marcado, expandido, desabilitado.',
          '**Valor (value)**: conteúdo de campos e controles de intervalo. Ex.: o texto digitado ou "50%".',
        ],
      },
      {
        type: 'code',
        sample: html(
          `
          <button aria-expanded="false">Filtros</button>
          <input type="checkbox" id="novidades" checked>
          <label for="novidades">Receber novidades</label>
          `,
        ),
        explanation: [
          'O botão vira: papel **button**, nome **"Filtros"**, estado **recolhido**. O leitor anuncia algo como "Filtros, botão, recolhido".',
          'A caixa vira: papel **checkbox**, nome **"Receber novidades"** (vindo do `<label>`), estado **marcado**.',
        ],
      },
      { type: 'heading', text: 'Como o nome acessível é calculado' },
      {
        type: 'paragraph',
        text: 'O nome é a informação mais importante de um controle, e o navegador o calcula seguindo uma ordem de prioridade. De forma simplificada:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '`aria-labelledby`: o texto do(s) elemento(s) referenciado(s).',
          '`aria-label`: o texto do atributo.',
          'O rótulo nativo: `<label>` de um campo, `alt` de uma imagem, `<caption>` de uma tabela.',
          'O conteúdo de texto do elemento, para papéis que aceitam isso (botões, links, títulos).',
          '`title`, como último recurso (e pouco confiável).',
        ],
      },
      {
        type: 'code',
        sample: html(
          `
          <!-- Nome vindo do conteúdo: "Excluir" -->
          <button>Excluir</button>

          <!-- Botão só com ícone: o nome vem de aria-label -->
          <button aria-label="Fechar menu">
            <svg aria-hidden="true" focusable="false">...</svg>
          </button>

          <!-- Imagem dentro de link: o alt vira o nome do link -->
          <a href="/"><img src="logo.svg" alt="DevMaster, página inicial"></a>

          <!-- Imagem decorativa: alt vazio, removida da árvore -->
          <img src="divisor.svg" alt="">
          `,
        ),
        explanation: [
          'O ícone SVG recebe `aria-hidden="true"` para não ser lido como conteúdo solto.',
          'Um link que contém apenas uma imagem sem `alt` não tem nome; o leitor pode anunciar o endereço do arquivo.',
          '`alt=""` (vazio) é diferente de omitir o `alt`: vazio indica imagem decorativa; ausente indica erro.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: '`aria-label` **substitui** o conteúdo de texto no cálculo do nome. Se um botão diz "Comprar" na tela e tem `aria-label="Adicionar ao carrinho"`, quem usa comando de voz e diz "clicar Comprar" pode não conseguir acioná-lo. Mantenha o nome acessível igual ou iniciado pelo texto visível (critério 2.5.3).',
      },
      { type: 'heading', text: 'Escondendo e mostrando para tecnologias assistivas' },
      {
        type: 'code',
        sample: css(
          `
          /* Visível só para leitores de tela */
          .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
          }
          `,
        ),
        explanation: [
          '`display: none` e o atributo `hidden` escondem de **todos**.',
          '`aria-hidden="true"` esconde **só** da árvore de acessibilidade; o elemento continua visível.',
          'A classe `.sr-only` esconde **só** visualmente; o texto continua na árvore. Útil para dar contexto extra, como "(abre em nova aba)".',
        ],
      },
      {
        type: 'example',
        title: 'Inspecionando e ouvindo a árvore',
        text: 'No Chrome, abra o DevTools, selecione um elemento e abra o painel **Accessibility**: você verá o papel, o nome calculado (e de onde ele veio) e os estados. Depois, teste com um leitor de tela real: o NVDA é gratuito no Windows, e o VoiceOver vem no macOS (`Cmd + F5`). Navegue pelos títulos (`H` no NVDA) e pelos controles (`Tab`) e compare o que você ouve com o que esperava.',
        explanation: [
          'Teste sempre com o leitor de tela e o navegador mais usados em conjunto, como NVDA com Firefox ou Chrome e VoiceOver com Safari.',
          'Leitores de tela têm modos diferentes de navegação, por isso o atalho `H` não digita a letra: ele salta para o próximo título.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Esconder conteúdo focável com `aria-hidden`',
        description:
          'Se um botão está dentro de um bloco com `aria-hidden="true"`, ele ainda recebe foco pelo `Tab`, mas o leitor de tela não anuncia nada. Esconda de todos com `hidden` ou torne o conteúdo inerte com o atributo `inert`.',
      },
      {
        title: 'Texto alternativo redundante',
        description:
          'Alternativas como "imagem de" ou "foto de" são desnecessárias, porque o leitor já anuncia o papel de imagem. Descreva a informação que a imagem transmite no contexto.',
      },
      {
        title: 'Confiar no atributo `title`',
        description:
          '`title` não é anunciado de forma consistente, não aparece em telas de toque e não recebe foco. Não o use como única fonte de nome ou instrução.',
      },
    ],
    summary: [
      'Tecnologias assistivas leem a árvore de acessibilidade, derivada do DOM.',
      'Cada nó expõe papel, nome, estado e valor.',
      'O nome acessível segue uma ordem: `aria-labelledby`, `aria-label`, rótulo nativo, conteúdo e `title`.',
      '`hidden` esconde de todos, `aria-hidden` esconde só da árvore e `.sr-only` esconde só visualmente.',
      'Inspecione no DevTools e confirme com um leitor de tela real.',
    ],
    references: [
      {
        title: 'Accessibility tree',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Glossary/Accessibility_tree`,
      },
      {
        title: 'Providing Accessible Names and Descriptions',
        source: 'W3C ARIA Authoring Practices Guide (em inglês)',
        url: `${WAI}/ARIA/apg/practices/names-and-descriptions/`,
      },
      {
        title: 'Using NVDA to Evaluate Web Accessibility',
        source: 'WebAIM (em inglês)',
        url: 'https://webaim.org/articles/nvda/',
      },
    ],
  },

  'roles-estados-e-propriedades-aria': {
    introduction: [
      'ARIA (Accessible Rich Internet Applications) é um conjunto de atributos que altera a árvore de acessibilidade. Ela permite descrever componentes que o HTML não oferece nativamente, como abas e caixas de combinação, e comunicar mudanças de estado em interfaces dinâmicas.',
      'ARIA é poderosa, mas também é uma das maiores fontes de problemas de acessibilidade: ela muda o que é anunciado, mas **não muda o comportamento**. Nesta aula você vai aprender as regras de uso, os três tipos de atributos e a implementar um componente com o padrão correto.',
    ],
    objectives: [
      'Aplicar as regras de uso de ARIA, priorizando HTML nativo',
      'Diferenciar roles, estados e propriedades',
      'Implementar um botão de expansão com `aria-expanded` e `aria-controls`',
      'Anunciar mudanças dinâmicas com regiões ao vivo',
    ],
    body: [
      { type: 'heading', text: 'A primeira regra de ARIA' },
      {
        type: 'paragraph',
        text: 'A especificação "Using ARIA" é direta: se um elemento HTML nativo tem a semântica e o comportamento de que você precisa, use-o em vez de redefinir um elemento genérico com ARIA. O exemplo clássico:',
      },
      {
        type: 'code',
        sample: html(
          `
          <!-- Com ARIA: só o papel muda. Foco, Enter e Espaço ainda faltam. -->
          <div role="button">Salvar</div>

          <!-- Nativo: papel, foco e teclado já incluídos -->
          <button type="button">Salvar</button>
          `,
        ),
        explanation: [
          '`role="button"` faz o leitor anunciar "botão", criando a expectativa de que Enter e Espaço funcionem.',
          'Para cumprir essa promessa com `<div>`, seria preciso adicionar `tabindex="0"` e tratar as teclas com JavaScript.',
          'Pesquisas de acessibilidade em larga escala, como o WebAIM Million, observam que páginas com ARIA tendem a ter **mais** erros, justamente pelo uso indevido.',
        ],
      },
      { type: 'heading', text: 'Roles, propriedades e estados' },
      {
        type: 'list',
        items: [
          '**Roles** definem o tipo de elemento: `role="tablist"`, `role="tab"`, `role="dialog"`, `role="alert"`. O papel não deve mudar durante a vida do elemento.',
          '**Propriedades** descrevem características relativamente estáveis: `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-controls`, `aria-required`.',
          '**Estados** mudam com a interação e precisam ser atualizados por script: `aria-expanded`, `aria-selected`, `aria-pressed`, `aria-checked`, `aria-current`.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Estados ARIA não se atualizam sozinhos. Se o painel abre e o atributo continua `aria-expanded="false"`, a interface passa a mentir para quem usa leitor de tela. Todo estado declarado precisa ser mantido em sincronia pelo JavaScript.',
      },
      { type: 'heading', text: 'Padrão de expansão (disclosure)' },
      {
        type: 'paragraph',
        text: 'Um botão que mostra e esconde conteúdo é um dos componentes mais comuns: menus mobile, perguntas frequentes, filtros. O padrão usa um `<button>` nativo e dois atributos ARIA:',
      },
      {
        type: 'code',
        sample: html(
          `
          <h3>
            <button type="button" aria-expanded="false" aria-controls="resposta-1">
              Os cursos são gratuitos?
            </button>
          </h3>
          <div id="resposta-1" hidden>
            <p>Sim. Todo o conteúdo do DevMaster é gratuito.</p>
          </div>
          `,
          'faq.html',
        ),
      },
      {
        type: 'code',
        sample: js(
          `
          document.querySelectorAll('[aria-controls]').forEach((botao) => {
            const painel = document.getElementById(botao.getAttribute('aria-controls'));

            botao.addEventListener('click', () => {
              const aberto = botao.getAttribute('aria-expanded') === 'true';
              botao.setAttribute('aria-expanded', String(!aberto));
              painel.hidden = aberto;
            });
          });
          `,
          'faq.js',
        ),
        explanation: [
          '`aria-expanded` informa se o conteúdo controlado está visível; o leitor anuncia "expandido" ou "recolhido".',
          '`aria-controls` aponta o `id` do painel controlado.',
          'O botão fica dentro de um título para que a pergunta continue aparecendo na lista de títulos da página.',
          'O atributo `hidden` remove o painel da tela e da árvore enquanto ele estiver fechado. O conteúdo programático das páginas de curso do DevMaster usa este mesmo padrão.',
        ],
      },
      { type: 'heading', text: 'Regiões ao vivo' },
      {
        type: 'paragraph',
        text: 'Quando algo muda na tela longe do foco, como uma mensagem de "Item adicionado ao carrinho", o leitor de tela não percebe. Regiões ao vivo resolvem isso: o conteúdo inserido nelas é anunciado automaticamente.',
      },
      {
        type: 'code',
        sample: html(
          `
          <!-- Anunciada quando o leitor terminar o que está falando -->
          <p id="status" role="status"></p>

          <!-- Anunciada imediatamente: use só para mensagens urgentes -->
          <p id="erro" role="alert"></p>
          `,
        ),
        explanation: [
          '`role="status"` equivale a `aria-live="polite"`: espera uma pausa para anunciar.',
          '`role="alert"` equivale a `aria-live="assertive"`: interrompe a leitura atual.',
          'A região deve existir na página **antes** de o texto ser inserido; criá-la já com o conteúdo pode fazer o anúncio falhar.',
        ],
      },
      {
        type: 'example',
        title: 'Botão de alternância',
        text: 'Um botão que liga e desliga uma opção, como "Modo de alto contraste", usa `aria-pressed`. Ao ser ativado, o script troca o valor entre `true` e `false`, e o leitor anuncia "Modo de alto contraste, botão de alternância, pressionado".',
        sample: html(`<button type="button" aria-pressed="false">Modo de alto contraste</button>`),
        explanation: [
          'Não mude o texto do botão para "Ativar"/"Desativar" e use `aria-pressed` ao mesmo tempo: o estado seria comunicado duas vezes, de forma contraditória.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Papéis que conflitam com o elemento nativo',
        description:
          'Atribuir `role="button"` a um `<a href>` ou `role="heading"` a um `<button>` apaga a semântica original. Escolha o elemento certo em vez de corrigir com ARIA.',
        sample: html(`<!-- Evite -->\n<a href="/cursos" role="button">Ver cursos</a>`),
      },
      {
        title: '`aria-label` em elementos sem papel interativo',
        description:
          'Em `<div>` e `<span>` genéricos, `aria-label` costuma ser ignorado pelos leitores de tela. Use texto visível ou um elemento com papel adequado.',
      },
      {
        title: 'Copiar padrões complexos sem o comportamento de teclado',
        description:
          'Abas, menus e caixas de combinação têm interações de teclado definidas no ARIA Authoring Practices Guide. Aplicar os roles sem implementar as setas, Home e End cria componentes que prometem e não cumprem.',
      },
    ],
    summary: [
      'Prefira sempre HTML nativo; ARIA muda o que é anunciado, não o comportamento.',
      'Roles definem o tipo, propriedades descrevem características e estados mudam com a interação.',
      'Estados como `aria-expanded` precisam ser atualizados pelo JavaScript.',
      '`role="status"` e `role="alert"` anunciam mudanças dinâmicas sem mover o foco.',
    ],
    references: [
      {
        title: 'ARIA',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Accessibility/ARIA`,
      },
      {
        title: 'Disclosure (Show/Hide) Pattern',
        source: 'W3C ARIA Authoring Practices Guide (em inglês)',
        url: `${WAI}/ARIA/apg/patterns/disclosure/`,
      },
      {
        title: 'Using ARIA',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/using-aria/',
      },
    ],
  },

  'auditoria-de-acessibilidade-na-pratica': {
    introduction: [
      'Auditar é avaliar uma página de forma sistemática e documentar o que precisa ser corrigido. Uma boa auditoria combina ferramentas automáticas, que encontram rapidamente problemas objetivos, com testes manuais, que avaliam o que exige julgamento humano.',
      'Nesta aula você vai seguir um roteiro de auditoria em camadas, registrar os problemas encontrados de forma útil para a equipe e priorizar as correções.',
    ],
    objectives: [
      'Executar uma verificação automática e interpretar seus resultados',
      'Conduzir testes manuais de teclado, zoom, contraste e leitor de tela',
      'Registrar problemas com critério WCAG, impacto e sugestão de correção',
      'Priorizar correções pelo impacto no usuário',
    ],
    body: [
      { type: 'heading', text: 'Camada 1: verificação automática' },
      {
        type: 'paragraph',
        text: 'Comece pelas ferramentas automáticas, porque são rápidas e eliminam os problemas mais óbvios. Opções gratuitas e confiáveis:',
      },
      {
        type: 'list',
        items: [
          '**Lighthouse**, embutido no Chrome DevTools, na aba de mesmo nome: gera uma pontuação e uma lista de falhas.',
          '**WAVE**, da WebAIM: mostra os problemas sobre a própria página, com ícones na posição de cada elemento.',
          '**axe DevTools**: extensão com regras bem documentadas e poucos falsos positivos.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Uma pontuação 100 no Lighthouse não significa que a página é acessível. Ferramentas automáticas cobrem só uma parte dos critérios da WCAG; o restante depende de avaliação manual.',
      },
      { type: 'heading', text: 'Camada 2: testes manuais' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Teclado**: percorra tudo com `Tab`, verifique foco visível, ordem lógica, ausência de armadilhas e fechamento com `Esc`.',
          '**Zoom e reflow**: aumente o zoom para 200% e depois reduza a janela para 320px de largura. Nenhum conteúdo pode sumir, sobrepor ou exigir rolagem horizontal.',
          '**Contraste**: confira textos sobre imagens, estados de hover e foco, placeholders e ícones.',
          '**Estrutura**: liste títulos e regiões; confira se o sumário faz sentido e se existe um `<h1>`.',
          '**Formulários**: todo campo tem rótulo visível? Os erros são explicados em texto e associados ao campo?',
          '**Leitor de tela**: percorra os fluxos principais (navegar, buscar, preencher um formulário) e confirme que tudo é anunciado com papel, nome e estado.',
          '**Movimento e mídia**: animações respeitam `prefers-reduced-motion`? Vídeos têm legendas?',
        ],
      },
      { type: 'heading', text: 'Camada 3: registro dos problemas' },
      {
        type: 'paragraph',
        text: 'Um problema bem registrado é um problema que alguém consegue corrigir. Cada item deve dizer onde está, o que acontece, qual critério viola, quem é afetado e como resolver:',
      },
      {
        type: 'code',
        sample: text(
          `
          ID: A11Y-07
          Página: /cursos (catálogo)
          Elemento: botões de filtro por tecnologia
          Problema: o filtro ativo é indicado apenas pela cor azul.
          Critério: 1.4.1 Uso de cor (A)
          Impacto: alto — pessoas com daltonismo e usuários de leitor
                   de tela não sabem qual filtro está aplicado.
          Correção: adicionar aria-pressed="true" no filtro ativo e um
                    indicador visual além da cor (ícone de check ou borda).
          `,
          'Modelo de registro',
        ),
      },
      { type: 'heading', text: 'Priorizando as correções' },
      {
        type: 'list',
        items: [
          '**Bloqueadores**: impedem completar uma tarefa (formulário que não envia pelo teclado, botão sem nome). Corrija primeiro.',
          '**Graves**: dificultam muito o uso (contraste insuficiente em textos principais, foco invisível).',
          '**Moderados**: causam confusão ou esforço extra (ordem de títulos irregular, links com texto "clique aqui").',
          '**Leves**: melhorias de experiência que não impedem o uso.',
        ],
      },
      {
        type: 'example',
        title: 'Corrigindo um problema encontrado',
        text: 'A auditoria encontrou um campo de busca sem rótulo, com apenas um placeholder. Veja o antes e o depois:',
        sample: html(
          `
          <!-- Antes: o placeholder some ao digitar e não é um rótulo confiável -->
          <input type="search" placeholder="Pesquisar cursos">

          <!-- Depois: rótulo associado, mesmo que visualmente oculto -->
          <label for="busca" class="sr-only">Pesquisar cursos</label>
          <input id="busca" type="search" placeholder="Ex.: Flexbox">
          `,
        ),
        explanation: [
          'Critério violado: 3.3.2 Rótulos ou instruções (A) e 4.1.2 Nome, função, valor (A).',
          'O `<label>` dá ao campo um nome acessível permanente; o placeholder passa a servir só como exemplo.',
          'Sempre que possível, prefira o rótulo visível: ele ajuda também quem tem dificuldades de memória ou atenção.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Inclua a verificação de acessibilidade no processo da equipe: testes automáticos rodando a cada alteração de código e um roteiro manual curto antes de cada publicação. Assim os problemas são evitados, e não apenas corrigidos.',
      },
    ],
    mistakes: [
      {
        title: 'Corrigir apenas o que a ferramenta apontou',
        description:
          'A ausência de erros automáticos não garante textos alternativos adequados, ordem de foco lógica ou mensagens de erro compreensíveis. O roteiro manual é parte obrigatória da auditoria.',
      },
      {
        title: 'Registros vagos',
        description:
          'Um item como "o site não é acessível" não pode ser corrigido. Indique página, elemento, critério e uma sugestão concreta.',
      },
      {
        title: 'Auditar só a página inicial',
        description:
          'Os problemas mais graves costumam estar nos fluxos: cadastro, busca, pagamento. Selecione uma amostra que inclua as páginas e tarefas mais importantes para os usuários.',
      },
    ],
    summary: [
      'Uma auditoria combina ferramentas automáticas e testes manuais.',
      'O roteiro manual cobre teclado, zoom, contraste, estrutura, formulários, leitor de tela e movimento.',
      'Cada problema deve ser registrado com local, critério WCAG, impacto e sugestão de correção.',
      'Corrija primeiro o que impede tarefas, depois o que as dificulta.',
    ],
    references: [
      {
        title: 'Easy Checks — A First Review of Web Accessibility',
        source: 'W3C Web Accessibility Initiative (em inglês)',
        url: `${WAI}/test-evaluate/preliminary/`,
      },
      {
        title: 'WAVE Web Accessibility Evaluation Tools',
        source: 'WebAIM (em inglês)',
        url: 'https://wave.webaim.org/',
      },
      {
        title: 'Lighthouse accessibility scoring',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/lighthouse/accessibility/scoring',
      },
    ],
  },
};
