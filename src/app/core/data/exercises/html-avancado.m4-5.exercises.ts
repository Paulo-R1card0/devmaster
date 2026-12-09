import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// HTML Avançado — exercícios novos dos módulos 4 e 5 (Etapa 11, SE3).

const course = 'html-avancado';

export const EXERCISES_M4_5: readonly Exercise[] = [
  // ---------------------------------------------------------------------------
  // Módulo 4: Web Components
  // ---------------------------------------------------------------------------
  {
    id: 'html-avancado-lista-com-template',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'o-elemento-template',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Uma lista gerada a partir de um template',
    description:
      'A lista de cursos vem de um array. Complete o código para criar cada item a partir do `<template id="modelo-curso">`, sem montar HTML em texto.',
    instructions: [
      'Para cada curso, faça uma cópia profunda do conteúdo do template.',
      'Preencha a cópia (e não o template) com o título e o número de aulas.',
      'Insira a cópia na lista `#lista`.',
    ],
    hints: [
      'O conteúdo de um `<template>` não está no documento: ele fica em um `DocumentFragment`, acessível por uma propriedade do elemento.',
      'A cópia precisa ser profunda: o método de clonagem recebe `true` para copiar também os descendentes.',
      'Busque os elementos dentro da cópia com o mesmo método usado no documento, e insira a cópia no fim da lista.',
    ],
    language: 'javascript',
    context: {
      html: c(`
        <h1>Cursos avançados</h1>
        <ul id="lista"></ul>

        <template id="modelo-curso">
          <li class="curso">
            <h2 class="curso-titulo"></h2>
            <p class="curso-aulas"></p>
          </li>
        </template>
      `),
    },
    template: c(`
      const cursos = [
        { titulo: "HTML Avançado", aulas: 24 },
        { titulo: "CSS Avançado", aulas: 24 },
        { titulo: "JavaScript Avançado", aulas: 23 },
      ];

      const modelo = document.querySelector("#modelo-curso");
      const lista = document.querySelector("#lista");

      for (const curso of cursos) {
        const copia = modelo.{{conteudo}}.{{clonar}}(true);
        copia.{{buscar}}(".curso-titulo").textContent = curso.titulo;
        copia.querySelector(".curso-aulas").textContent = curso.aulas + " aulas";
        lista.{{inserir}}(copia);
      }
    `),
    blanks: [
      { id: 'conteudo', label: 'Propriedade com o conteúdo do template', size: 8 },
      { id: 'clonar', label: 'Método que copia o fragmento', size: 10 },
      { id: 'buscar', label: 'Método que busca um elemento na cópia', size: 14 },
      { id: 'inserir', label: 'Método que insere a cópia na lista', size: 12 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'itens',
        kind: 'test',
        code: c(`
          const titulos = [...document.querySelectorAll('#lista li.curso .curso-titulo')].map((h) => h.textContent);
          equal(titulos, ['HTML Avançado', 'CSS Avançado', 'JavaScript Avançado'], 'Títulos na lista:');
          const aulas = [...document.querySelectorAll('#lista .curso-aulas')].map((p) => p.textContent);
          equal(aulas, ['24 aulas', '24 aulas', '23 aulas'], 'Aulas na lista:');
        `),
        description: 'A lista mostra os três cursos, com título e número de aulas',
        hint: 'Copie `modelo.content` com `cloneNode(true)`, preencha com `querySelector` e insira com `append` (ou `appendChild`).',
      },
      {
        id: 'template-intacto',
        kind: 'test',
        code: c(`
          const modelo = document.querySelector('#modelo-curso');
          equal(modelo.content.querySelector('.curso-titulo')?.textContent, '', 'Título dentro do template:');
          equal(modelo.content.querySelectorAll('li').length, 1, 'Itens dentro do template:');
        `),
        description: 'O template continua vazio, pronto para a próxima cópia',
        hint: 'Preencha a **cópia** devolvida por `cloneNode`, nunca o `modelo.content` diretamente.',
      },
    ],
    solution: {
      explanation: [
        '`template.content` é um `DocumentFragment` inerte: não aparece na página e não é encontrado pelo `querySelector` do documento.',
        '`cloneNode(true)` copia o fragmento inteiro. Preencher a cópia com `textContent` mantém os dados como texto, sem risco de virarem HTML.',
        'Ao inserir o fragmento com `append`, os filhos dele passam para a lista e o fragmento fica vazio; o template original não muda.',
      ],
      code: {
        javascript: c(`
          const cursos = [
            { titulo: "HTML Avançado", aulas: 24 },
            { titulo: "CSS Avançado", aulas: 24 },
            { titulo: "JavaScript Avançado", aulas: 23 },
          ];

          const modelo = document.querySelector("#modelo-curso");
          const lista = document.querySelector("#lista");

          for (const curso of cursos) {
            const copia = modelo.content.cloneNode(true);
            copia.querySelector(".curso-titulo").textContent = curso.titulo;
            copia.querySelector(".curso-aulas").textContent = curso.aulas + " aulas";
            lista.append(copia);
          }
        `),
      },
    },
  },
  {
    id: 'html-avancado-elemento-personalizado',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'custom-elements',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'dificil',
    title: 'Contador de caracteres como Custom Element',
    description:
      'Crie o elemento `<dm-contador-caracteres>`, que envolve um `<textarea>` e informa quantos caracteres ainda podem ser digitados, de acordo com o atributo `limite`.',
    instructions: [
      'Registre a classe com `customElements.define("dm-contador-caracteres", ...)`.',
      'Quando o elemento entra na página, ele aplica o limite ao `textarea` interno (`maxLength`) e acrescenta, uma única vez, um `<p class="restante" aria-live="polite">` com o texto "Caracteres restantes: N".',
      'O texto é atualizado a cada digitação (evento `input`).',
      'O atributo `limite` é observado: alterá-lo atualiza o `maxLength` e o texto. Sem um limite válido, use 100.',
      'O elemento deve funcionar também quando é criado por JavaScript (`document.createElement`), com o atributo definido antes de entrar na página.',
    ],
    hints: [
      'Leia atributos e filhos no `connectedCallback`, não no construtor: ao criar o elemento por JavaScript, o construtor roda antes de existir qualquer atributo ou filho.',
      'Declare `static observedAttributes = ["limite"]` e trate a mudança em `attributeChangedCallback`. Esse método também é chamado antes da conexão, então verifique se o `textarea` já foi encontrado.',
      'Antes de criar o parágrafo, verifique se ele já existe: o `connectedCallback` roda de novo se o elemento sair e voltar à página. Remova o ouvinte no `disconnectedCallback`.',
    ],
    starter: {
      html: c(`
        <dm-contador-caracteres limite="10">
          <label>Comentário <textarea></textarea></label>
        </dm-contador-caracteres>
      `),
      javascript: c(`
        class ContadorCaracteres extends HTMLElement {
          // Complete o ciclo de vida do elemento.
        }

        customElements.define("dm-contador-caracteres", ContadorCaracteres);
      `),
    },
    editable: ['html', 'javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'inicial',
        kind: 'test',
        code: c(`
          const el = document.querySelector('dm-contador-caracteres');
          const classe = customElements.get('dm-contador-caracteres');
          assert(classe && el instanceof classe, 'O elemento dm-contador-caracteres não foi registrado.');
          const aviso = el.querySelector('p.restante');
          assert(aviso, 'Não há <p class="restante"> dentro do elemento.');
          equal(aviso.getAttribute('aria-live'), 'polite', 'aria-live do aviso:');
          equal(aviso.textContent.trim(), 'Caracteres restantes: 10', 'Texto inicial:');
          equal(el.querySelector('textarea').maxLength, 10, 'maxLength do textarea:');
        `),
        description: 'Ao entrar na página, o elemento aplica o limite e mostra o aviso',
        hint: 'No `connectedCallback`, encontre o `textarea`, crie o parágrafo se ele não existir e atualize o texto.',
      },
      {
        id: 'digitacao',
        kind: 'test',
        code: c(`
          const el = document.querySelector('dm-contador-caracteres');
          const campo = el.querySelector('textarea');
          campo.value = 'abc';
          campo.dispatchEvent(new Event('input', { bubbles: true }));
          equal(el.querySelector('p.restante').textContent.trim(), 'Caracteres restantes: 7', 'Texto depois de digitar "abc":');
        `),
        description: 'O aviso acompanha a digitação',
        hint: 'Ouça o evento `input` do `textarea` e recalcule `limite - campo.value.length`.',
      },
      {
        id: 'atributo',
        kind: 'test',
        code: c(`
          const el = document.querySelector('dm-contador-caracteres');
          const campo = el.querySelector('textarea');
          campo.value = 'abc';
          campo.dispatchEvent(new Event('input', { bubbles: true }));
          el.setAttribute('limite', '5');
          equal(campo.maxLength, 5, 'maxLength depois de mudar o limite:');
          equal(el.querySelector('p.restante').textContent.trim(), 'Caracteres restantes: 2', 'Texto depois de mudar o limite:');
        `),
        description: 'Alterar o atributo limite atualiza o elemento',
        hint: '`static observedAttributes = ["limite"]` e, em `attributeChangedCallback`, chame a mesma função de atualização.',
      },
      {
        id: 'criado-por-js',
        kind: 'test',
        code: c(`
          const novo = document.createElement('dm-contador-caracteres');
          novo.setAttribute('limite', '3');
          novo.append(document.createElement('textarea'));
          document.body.append(novo);
          equal(novo.querySelector('p.restante')?.textContent.trim(), 'Caracteres restantes: 3', 'Texto do elemento criado por JavaScript:');
          novo.remove();
          document.body.append(novo);
          equal(novo.querySelectorAll('p.restante').length, 1, 'Parágrafos de aviso depois de reconectar:');
        `),
        description: 'Funciona quando criado por JavaScript e não duplica o aviso ao reconectar',
        hint: 'Nada de ler atributos ou filhos no construtor; no `connectedCallback`, crie o parágrafo só se `this.querySelector(".restante")` for nulo.',
      },
    ],
    solution: {
      explanation: [
        'O construtor de um Custom Element roda antes de o elemento ter atributos e filhos quando ele é criado por `document.createElement`. Por isso, a leitura acontece no `connectedCallback`.',
        '`attributeChangedCallback` é chamado para cada atributo observado, inclusive na atualização do elemento escrito no HTML, antes da conexão: a verificação do `campo` evita erro nesse momento.',
        '`aria-live="polite"` faz o leitor de tela anunciar a mudança sem interromper a pessoa. Em campos longos, considere anunciar só perto do limite, para não falar a cada tecla.',
      ],
      code: {
        html: c(`
          <dm-contador-caracteres limite="10">
            <label>Comentário <textarea></textarea></label>
          </dm-contador-caracteres>
        `),
        javascript: c(`
          class ContadorCaracteres extends HTMLElement {
            static observedAttributes = ["limite"];

            #campo = null;
            #aoDigitar = () => this.#atualizar();

            get limite() {
              const valor = Number.parseInt(this.getAttribute("limite") ?? "", 10);
              return Number.isInteger(valor) && valor > 0 ? valor : 100;
            }

            connectedCallback() {
              this.#campo = this.querySelector("textarea");
              if (!this.querySelector(".restante")) {
                const aviso = document.createElement("p");
                aviso.className = "restante";
                aviso.setAttribute("aria-live", "polite");
                this.append(aviso);
              }
              this.#campo?.addEventListener("input", this.#aoDigitar);
              this.#atualizar();
            }

            disconnectedCallback() {
              this.#campo?.removeEventListener("input", this.#aoDigitar);
            }

            attributeChangedCallback() {
              this.#atualizar();
            }

            #atualizar() {
              const aviso = this.querySelector(".restante");
              if (!this.#campo || !aviso) return;
              this.#campo.maxLength = this.limite;
              aviso.textContent = "Caracteres restantes: " + (this.limite - this.#campo.value.length);
            }
          }

          customElements.define("dm-contador-caracteres", ContadorCaracteres);
        `),
      },
    },
  },
  {
    id: 'html-avancado-o-que-o-shadow-isola',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'shadow-dom-e-encapsulamento',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O que atravessa a fronteira do Shadow DOM?',
    description:
      'O componente `<cartao-aviso>` tem uma shadow root aberta com um `<p>` interno estilizado por `border-color: var(--aviso-cor)`. A página define `body { font-family: Georgia }`, `p { color: red }` e `--aviso-cor: orange` no `:root`.',
    instructions: ['Indique se cada afirmação está correta.'],
    hints: [
      'A fronteira separa **seletores**: regras da página não encontram elementos da árvore interna.',
      'Herança não depende de seletores: um elemento interno herda do host, que está na página. Propriedades personalizadas também são herdadas.',
    ],
    statements: [
      {
        id: 'seletor',
        text: 'A regra `p { color: red }` da página não alcança o `<p>` interno do componente.',
        answer: true,
        justification:
          'Seletores da página não atravessam a shadow root. A cor do parágrafo interno só muda por herança (se o host tiver `color`) ou por regras dentro da shadow root.',
        hint: 'O seletor `p` da página procura parágrafos em qual árvore?',
      },
      {
        id: 'heranca',
        text: 'O `<p>` interno é exibido em Georgia, herdada do `body`.',
        answer: true,
        justification:
          '`font-family` é herdada: o host está no DOM da página e herda do `body`; o conteúdo interno herda do host.',
        hint: 'Herdar exige que um seletor alcance o elemento?',
      },
      {
        id: 'custom-property',
        text: 'A borda interna fica laranja, porque `--aviso-cor` definida no `:root` chega até a shadow root.',
        answer: true,
        justification:
          'Propriedades personalizadas são herdadas como qualquer propriedade herdada; por isso são o contrato mais usado para personalizar componentes.',
        hint: 'Propriedades personalizadas são herdadas?',
      },
      {
        id: 'busca',
        text: '`document.querySelectorAll("p")` inclui o parágrafo interno do componente.',
        answer: false,
        justification:
          'As buscas do documento não entram na shadow root. Com `mode: "open"`, o acesso é explícito: `elemento.shadowRoot.querySelector("p")`.',
        hint: 'A árvore interna aparece nas buscas do documento?',
      },
      {
        id: 'evento',
        text: 'Um clique no parágrafo interno chega a um ouvinte de `click` registrado no `document`, com `event.target` apontando para o `<cartao-aviso>`.',
        answer: true,
        justification:
          '`click` é um evento composto: atravessa a fronteira. Ao sair da shadow root, o alvo é redirecionado (retargeting) para o host.',
        hint: 'Eventos nativos de interação são compostos?',
      },
      {
        id: 'closed',
        text: 'Com `mode: "closed"`, os dados do componente ficam protegidos contra scripts da página.',
        answer: false,
        justification:
          '`closed` só deixa de expor `elemento.shadowRoot`. O código da página continua podendo alterar o elemento, substituir métodos e ler o que é mostrado na tela: não é uma barreira de segurança.',
        hint: 'O que o script da página ainda pode fazer com o elemento?',
      },
    ],
    solution: {
      explanation: [
        'O Shadow DOM isola seletores e estilos, mas deixa passar herança, propriedades personalizadas e eventos compostos.',
        'Esse comportamento é intencional: o componente herda a tipografia da página e expõe pontos de personalização (propriedades personalizadas e `::part`), sem que regras externas quebrem a sua estrutura interna.',
      ],
    },
  },
  {
    id: 'html-avancado-cartao-com-slots',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'composicao-com-slots',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'dificil',
    title: 'Do conteúdo copiado à composição com slots',
    description:
      'O componente `<dm-cartao>` copia o título e o conteúdo da página para dentro da shadow root com `innerHTML`. Isso duplica o conteúdo, perde ouvintes de eventos e abre espaço para HTML injetado. Modifique o componente para compor com slots.',
    instructions: [
      'A shadow root (aberta) deve ter um slot nomeado `titulo`, um slot padrão para o corpo e um slot nomeado `rodape` com o conteúdo padrão "Sem observações".',
      'O conteúdo do cartão continua no light DOM e é projetado pelos slots: não copie nada com `innerHTML`.',
      'Não altere o HTML da página.',
    ],
    hints: [
      'Um elemento do light DOM com `slot="titulo"` aparece no lugar de `<slot name="titulo">`; o que não tem `slot` vai para o `<slot>` sem nome.',
      'O texto dentro de um `<slot>` é o conteúdo padrão (fallback): aparece quando nada é atribuído a ele.',
      'Crie a estrutura uma vez, no construtor, a partir de um `<template>` ou de um texto fixo, sem incluir `this.innerHTML`.',
    ],
    starter: {
      html: c(`
        <dm-cartao id="com-rodape">
          <h3 slot="titulo">HTML Avançado</h3>
          <p>Acessibilidade, performance e Web Components.</p>
          <small slot="rodape">Atualizado nesta etapa</small>
        </dm-cartao>

        <dm-cartao id="sem-rodape">
          <h3 slot="titulo">CSS Avançado</h3>
          <p>Camadas, animações e consultas de contêiner.</p>
        </dm-cartao>
      `),
      javascript: c(`
        class Cartao extends HTMLElement {
          connectedCallback() {
            const titulo = this.querySelector('[slot="titulo"]')?.textContent ?? "";
            const raiz = this.shadowRoot ?? this.attachShadow({ mode: "open" });
            raiz.innerHTML =
              "<article><h3>" + titulo + "</h3><div class='corpo'>" + this.innerHTML + "</div></article>";
          }
        }

        customElements.define("dm-cartao", Cartao);
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'slots',
        kind: 'test',
        code: c(`
          const raiz = document.querySelector('#com-rodape').shadowRoot;
          assert(raiz, 'O cartão não tem uma shadow root aberta.');
          assert(raiz.querySelector('slot[name="titulo"]'), 'Falta <slot name="titulo">.');
          assert(raiz.querySelector('slot:not([name])'), 'Falta o slot padrão (<slot> sem nome).');
          assert(raiz.querySelector('slot[name="rodape"]'), 'Falta <slot name="rodape">.');
        `),
        description: 'A shadow root tem os slots titulo, padrão e rodape',
        hint: 'Estrutura sugerida: `<article><header><slot name="titulo"></slot></header><slot></slot><footer><slot name="rodape">Sem observações</slot></footer></article>`.',
      },
      {
        id: 'projecao',
        kind: 'test',
        code: c(`
          const cartao = document.querySelector('#com-rodape');
          const raiz = cartao.shadowRoot;
          const titulo = raiz.querySelector('slot[name="titulo"]').assignedElements();
          equal(titulo.map((e) => e.textContent), ['HTML Avançado'], 'Elementos no slot titulo:');
          const corpo = raiz.querySelector('slot:not([name])').assignedElements();
          equal(corpo.map((e) => e.tagName), ['P'], 'Elementos no slot padrão:');
          equal(raiz.querySelector('slot[name="rodape"]').assignedElements().length, 1, 'Elementos no slot rodape:');
          assert(!raiz.querySelector('h3, p, small'), 'A shadow root contém cópias do conteúdo: projete o light DOM com slots.');
        `),
        description: 'O conteúdo do light DOM é projetado, não copiado',
        hint: 'Remova o `innerHTML` que copia o conteúdo: os elementos da página aparecem nos slots sem sair do lugar.',
      },
      {
        id: 'padrao',
        kind: 'test',
        code: c(`
          const raiz = document.querySelector('#sem-rodape').shadowRoot;
          const rodape = raiz?.querySelector('slot[name="rodape"]');
          assert(rodape, 'O segundo cartão não tem <slot name="rodape">.');
          equal(rodape.assignedNodes().length, 0, 'Nós atribuídos ao rodapé do segundo cartão:');
          equal(rodape.textContent.trim(), 'Sem observações', 'Conteúdo padrão do rodapé:');
        `),
        description: 'Sem rodapé na página, o cartão mostra "Sem observações"',
        hint: 'Escreva o texto padrão dentro do próprio slot: `<slot name="rodape">Sem observações</slot>`.',
      },
      {
        id: 'sem-copia',
        kind: 'source',
        file: 'javascript',
        pattern: 'this\\.innerHTML',
        absent: true,
        description: 'O componente não lê o próprio innerHTML',
        hint: 'Com slots, o componente não precisa ler o conteúdo da página.',
      },
    ],
    solution: {
      explanation: [
        'Slots **projetam** o light DOM: os elementos continuam no documento (com seus ouvintes e estilos da página) e são exibidos no ponto indicado pela shadow root.',
        'O conteúdo padrão do slot dispensa código condicional para o caso "sem rodapé".',
        'Criar a estrutura no construtor, a partir de um template, é permitido e evita refazer a shadow root a cada reconexão.',
      ],
      code: {
        javascript: c(`
          const modelo = document.createElement("template");
          modelo.innerHTML =
            "<style>" +
            ":host { display: block; border: 1px solid #cbd5e1; border-radius: 8px; padding: 1rem; }" +
            "footer { color: #475569; font-size: 0.875rem; }" +
            "</style>" +
            "<article>" +
            "<header><slot name='titulo'>Sem título</slot></header>" +
            "<slot></slot>" +
            "<footer><slot name='rodape'>Sem observações</slot></footer>" +
            "</article>";

          class Cartao extends HTMLElement {
            constructor() {
              super();
              this.attachShadow({ mode: "open" }).append(modelo.content.cloneNode(true));
            }
          }

          customElements.define("dm-cartao", Cartao);
        `),
      },
    },
  },
  {
    id: 'html-avancado-decidir-web-component',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'quando-usar-web-components',
    type: 'multiple-choice',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Componente para três tecnologias',
    description:
      'Uma universidade tem um portal em Angular, páginas institucionais geradas no servidor em PHP e um blog em WordPress. Ela precisa de um aviso de prazo de matrícula com contagem regressiva, igual nos três sites. A mesma equipe quer aproveitar e transformar em componente o acordeão de perguntas frequentes, que hoje usa `<details>`.',
    instructions: ['Escolha o plano que usa Web Components onde eles trazem vantagem.'],
    hints: [
      'Web Components se destacam quando o mesmo componente precisa funcionar em várias tecnologias.',
      'Antes de criar um componente, pergunte se um elemento nativo já resolve; e o que a pessoa vê antes de o JavaScript carregar.',
    ],
    question: 'Qual plano você recomendaria?',
    options: [
      {
        id: 'a',
        text: 'Criar `<prazo-matricula>` aprimorando um texto que já está no HTML ("Inscrições até 10 de fevereiro"), usado nos três sites; manter o acordeão com `<details>`.',
        feedback:
          'Correto. Um Custom Element funciona em qualquer tecnologia, e o texto de base garante a informação antes do script. O acordeão já tem uma solução nativa acessível.',
      },
      {
        id: 'b',
        text: 'Criar a contagem como componente Angular e copiar o pacote compilado para as páginas PHP e para o WordPress; transformar o acordeão em Custom Element.',
        feedback:
          'Levar o Angular para páginas que não o usam acopla dois sites a uma biblioteca e ao ciclo de versões dela. E o acordeão perderia o comportamento nativo.',
      },
      {
        id: 'c',
        text: 'Criar dois Custom Elements que montam todo o conteúdo pelo JavaScript; no acordeão, usar `div` com `role="button"` e tratar o teclado.',
        feedback:
          'Sem HTML de base, nada aparece até o script carregar. E o acordeão reconstruiria à mão o que `<details>` já oferece.',
      },
      {
        id: 'd',
        text: 'Não criar componentes: reescrever a contagem separadamente em Angular, em PHP e em WordPress, e manter o acordeão com `<details>`.',
        feedback:
          'O acordeão está certo, mas três implementações da contagem triplicam testes e correções. Esse é justamente o caso em que um Web Component compensa.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'A escada de decisão começa pelo nativo: `<details>` (com `name`, para grupos exclusivos) resolve o acordeão.',
        'A contagem precisa de comportamento reutilizável em três tecnologias: é onde um Custom Element compensa, de preferência aprimorando um HTML que já informa o prazo.',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 5: Robustez, segurança e internacionalização
  // ---------------------------------------------------------------------------
  {
    id: 'html-avancado-diretivas-csp',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'politica-de-seguranca-de-conteudo-csp-e-integridade-de-recursos-sri',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'O que esta política bloqueia?',
    description:
      'A página abaixo é servida em `https://cursos.example` com a política de segurança de conteúdo do cabeçalho.',
    instructions: ['Leia a política e o HTML, e escolha o único recurso bloqueado.'],
    hints: [
      'Diretivas ausentes caem em `default-src`. Aqui, `connect-src` não aparece.',
      'Sem `unsafe-inline` em `script-src`, scripts embutidos e atributos de evento são bloqueados.',
    ],
    question: 'Qual item é bloqueado pela política?',
    code: {
      language: 'html',
      code: c(`
        <!-- Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.example;
             img-src 'self' data:; style-src 'self' -->
        <link rel="stylesheet" href="/css/site.css">
        <script src="https://cdn.example/grafico.js"></script>
        <img src="data:image/png;base64,iVBORw0KGgo..." alt="">
        <button type="button" onclick="salvar()">Salvar</button>
        <script src="/js/app.js"></script> <!-- faz fetch("/api/notas") -->
      `),
    },
    options: [
      {
        id: 'a',
        text: 'O script `https://cdn.example/grafico.js`.',
        feedback:
          'A origem `https://cdn.example` está listada em `script-src`: o script é permitido.',
      },
      {
        id: 'b',
        text: 'A imagem em `data:`.',
        feedback: '`img-src` inclui `data:`: a imagem é permitida.',
      },
      {
        id: 'c',
        text: 'O atributo `onclick` do botão.',
        feedback:
          'Correto. `script-src` não inclui `unsafe-inline`, então atributos de evento não executam. Registre o ouvinte com `addEventListener` em `/js/app.js`.',
      },
      {
        id: 'd',
        text: 'O `fetch("/api/notas")`.',
        feedback:
          "Sem `connect-src`, vale `default-src 'self'`, e `/api/notas` é da mesma origem: a requisição é permitida.",
      },
    ],
    correctOptionId: 'c',
    solution: {
      explanation: [
        'Cada tipo de recurso tem a sua diretiva; as ausentes usam `default-src`.',
        'O bloqueio de scripts embutidos e de atributos de evento é a principal proteção da CSP contra XSS. Mover o código para arquivos e usar `addEventListener` mantém a política estrita.',
      ],
    },
  },
  {
    id: 'html-avancado-idioma-e-direcao',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'internacionalizacao-idioma-direcao-e-conteudo-bidirecional',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Depoimentos em vários idiomas',
    description:
      'A seção de depoimentos mistura português, árabe e inglês. Leitores de tela pronunciam tudo com as regras do português, a citação em árabe aparece alinhada à esquerda e o nome em árabe embaralha a contagem de comentários.',
    instructions: [
      'Marque a citação com o idioma árabe (`ar`) e a direção da direita para a esquerda.',
      'Marque o termo "screen reader" como inglês.',
      'Isole o nome de cada pessoa na lista de comentários com `<bdi>`.',
      'O restante do artigo continua em português, da esquerda para a direita.',
    ],
    hints: [
      '`lang` diz ao leitor de tela e ao navegador qual idioma usar; `dir` define a direção do texto. São atributos diferentes.',
      'Aplique `lang` e `dir` no menor elemento que contém o trecho, e não no artigo todo.',
      'Nomes de pessoas podem vir em qualquer idioma. `<bdi>` isola a direção do nome do texto em volta, sem que você precise saber qual é.',
    ],
    starter: {
      html: c(`
        <article lang="pt-BR">
          <h2>Depoimentos da turma internacional</h2>
          <blockquote>
            <p>تعلمت كيفية بناء صفحات يمكن للجميع استخدامها.</p>
          </blockquote>
          <p>Layla usou o termo <span>screen reader</span> durante toda a apresentação.</p>
          <ul class="comentarios">
            <li>نور: 3 comentários</li>
            <li>Ana: 5 comentários</li>
          </ul>
        </article>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'citacao',
        kind: 'test',
        code: c(`
          const citacao = document.querySelector('article blockquote');
          assert(citacao, 'A citação (blockquote) sumiu.');
          equal(citacao.getAttribute('lang'), 'ar', 'lang da citação:');
          equal(citacao.getAttribute('dir'), 'rtl', 'dir da citação:');
          equal(getComputedStyle(citacao).direction, 'rtl', 'Direção calculada da citação:');
        `),
        description: 'A citação está marcada como árabe, da direita para a esquerda',
        hint: '`<blockquote lang="ar" dir="rtl">`.',
      },
      {
        id: 'termo',
        kind: 'test',
        code: c(`
          const termo = [...document.querySelectorAll('article [lang]')].find((el) => el.textContent.trim() === 'screen reader');
          assert(termo, 'O termo "screen reader" não está em um elemento com lang.');
          assert(/^en(-|$)/i.test(termo.getAttribute('lang')), 'O lang do termo deveria ser inglês (en).');
        `),
        description: 'O termo em inglês está marcado com lang="en"',
        hint: '`<span lang="en">screen reader</span>`.',
      },
      {
        id: 'nomes',
        kind: 'test',
        code: c(`
          const nomes = [...document.querySelectorAll('.comentarios li')].map((li) => li.querySelector('bdi')?.textContent.trim());
          equal(nomes, ['نور', 'Ana'], 'Nomes isolados com <bdi>:');
        `),
        description: 'Cada nome na lista está isolado com bdi',
        hint: '`<li><bdi>نور</bdi>: 3 comentários</li>`; faça o mesmo com "Ana".',
      },
      {
        id: 'artigo',
        kind: 'test',
        code: c(`
          const artigo = document.querySelector('article');
          equal(artigo.getAttribute('lang'), 'pt-BR', 'lang do artigo:');
          equal(getComputedStyle(artigo).direction, 'ltr', 'Direção do artigo:');
        `),
        description: 'O artigo continua em português, da esquerda para a direita',
        hint: 'Não coloque `dir="rtl"` no `<article>`: só a citação é em árabe.',
      },
    ],
    solution: {
      explanation: [
        '`lang` muda a pronúncia do leitor de tela, a hifenização e a escolha de fontes; `dir="rtl"` muda a direção e o alinhamento inicial do bloco.',
        'Sem `<bdi>`, o algoritmo bidirecional pode agrupar o nome árabe com a pontuação e o número vizinhos, e a ordem exibida deixa de ser a esperada. O `<bdi>` isola a direção do nome do texto em volta.',
      ],
      code: {
        html: c(`
          <article lang="pt-BR">
            <h2>Depoimentos da turma internacional</h2>
            <blockquote lang="ar" dir="rtl">
              <p>تعلمت كيفية بناء صفحات يمكن للجميع استخدامها.</p>
            </blockquote>
            <p>Layla usou o termo <span lang="en">screen reader</span> durante toda a apresentação.</p>
            <ul class="comentarios">
              <li><bdi>نور</bdi>: 3 comentários</li>
              <li><bdi>Ana</bdi>: 5 comentários</li>
            </ul>
          </article>
        `),
      },
    },
  },
  {
    id: 'html-avancado-funciona-sem-script',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'aprimoramento-progressivo-html-que-funciona-antes-do-javascript',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Uma busca que funciona antes do JavaScript',
    description:
      'A busca de cursos é um campo solto e um link `href="#"` com um ouvinte de clique. Quando o script falha ou ainda não carregou, nada acontece; e a tecla Enter no campo também não busca. Refaça a busca com aprimoramento progressivo.',
    instructions: [
      'Use um formulário de verdade: `<form action="/cursos" method="get" role="search">`, com um campo `type="search"` e `name="q"`, um `<label>` associado e um botão de envio.',
      'Sem JavaScript, o envio leva a `/cursos?q=...`, onde o servidor filtra os resultados.',
      'Com JavaScript, intercepte o evento `submit`, impeça o envio e filtre a lista na própria página, informando em `#resultado` quantos cursos foram encontrados.',
      'Não deixe nenhum link `href="#"`.',
    ],
    hints: [
      'O HTML de base precisa funcionar sozinho. Um formulário com `action` e `method="get"` já faz a busca, até sem script.',
      'O JavaScript aprimora: ouça `submit` no formulário (que cobre o clique no botão e o Enter no campo) e chame `evento.preventDefault()`.',
      'Reaproveite a função `filtrar` e leia o termo pelo nome do campo: `formulario.elements.q.value`.',
    ],
    starter: {
      html: c(`
        <div class="busca">
          <input id="termo" placeholder="Buscar curso">
          <a href="#" id="buscar">Buscar</a>
        </div>
        <p id="resultado" role="status"></p>
        <ul id="cursos">
          <li>HTML Avançado</li>
          <li>CSS Básico</li>
          <li>CSS Avançado</li>
          <li>JavaScript Básico</li>
        </ul>
      `),
      javascript: c(`
        function filtrar(termo) {
          const busca = termo.trim().toLowerCase();
          let encontrados = 0;
          for (const item of document.querySelectorAll("#cursos li")) {
            const combina = item.textContent.toLowerCase().includes(busca);
            item.hidden = !combina;
            if (combina) encontrados += 1;
          }
          document.querySelector("#resultado").textContent =
            encontrados + (encontrados === 1 ? " curso encontrado." : " cursos encontrados.");
        }

        document.querySelector("#buscar").addEventListener("click", (evento) => {
          evento.preventDefault();
          filtrar(document.querySelector("#termo").value);
        });
      `),
    },
    editable: ['html', 'javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'formulario',
        kind: 'test',
        code: c(`
          const form = document.querySelector('form[role="search"]');
          assert(form, 'Não há <form role="search">.');
          assert((form.getAttribute('action') ?? '').trim() !== '', 'O formulário precisa de action, para funcionar sem JavaScript.');
          equal(form.method, 'get', 'method do formulário:');
          const campo = form.querySelector('input[name="q"]');
          assert(campo, 'Falta o campo com name="q".');
          equal(campo.type, 'search', 'type do campo:');
          assert(campo.labels.length > 0, 'O campo não tem um <label> associado.');
          assert(form.querySelector('button:not([type]), button[type="submit"], input[type="submit"]'), 'Falta um botão de envio.');
        `),
        description: 'A busca é um formulário GET com campo rotulado e botão de envio',
        hint: '`<form action="/cursos" method="get" role="search"><label for="q">Buscar curso</label> <input type="search" id="q" name="q"> <button>Buscar</button></form>`.',
      },
      {
        id: 'sem-link-falso',
        kind: 'element',
        selector: 'a[href="#"]',
        min: 0,
        max: 0,
        description: 'Não há links href="#" fazendo papel de botão',
        hint: 'Remova o link: o botão do formulário faz o envio.',
      },
      {
        id: 'aprimorado',
        kind: 'test',
        code: c(`
          const form = document.querySelector('form[role="search"]');
          form.querySelector('input[name="q"]').value = 'css';
          form.requestSubmit();
          const visiveis = [...document.querySelectorAll('#cursos li')].filter((li) => !li.hidden).map((li) => li.textContent.trim());
          equal(visiveis, ['CSS Básico', 'CSS Avançado'], 'Cursos visíveis depois de buscar "css":');
          equal(document.querySelector('#resultado').textContent.trim(), '2 cursos encontrados.', 'Texto de #resultado:');
        `),
        description: 'Com JavaScript, o envio filtra a lista na página',
        hint: 'Ouça `submit` no formulário, chame `preventDefault()` e depois `filtrar(form.elements.q.value)`.',
      },
    ],
    solution: {
      explanation: [
        'O formulário GET é a base: funciona sem script, com Enter e com o botão, e gera uma URL que pode ser compartilhada e guardada no histórico.',
        'O evento `submit` cobre todas as formas de envio; o script só troca a navegação por uma filtragem local. Se ele falhar, a busca continua funcionando pelo servidor.',
        '`role="search"` cria um ponto de referência que leitores de tela listam junto com `main` e `nav`.',
      ],
      code: {
        html: c(`
          <form action="/cursos" method="get" role="search">
            <label for="q">Buscar curso</label>
            <input type="search" id="q" name="q">
            <button>Buscar</button>
          </form>
          <p id="resultado" role="status"></p>
          <ul id="cursos">
            <li>HTML Avançado</li>
            <li>CSS Básico</li>
            <li>CSS Avançado</li>
            <li>JavaScript Básico</li>
          </ul>
        `),
        javascript: c(`
          function filtrar(termo) {
            const busca = termo.trim().toLowerCase();
            let encontrados = 0;
            for (const item of document.querySelectorAll("#cursos li")) {
              const combina = item.textContent.toLowerCase().includes(busca);
              item.hidden = !combina;
              if (combina) encontrados += 1;
            }
            document.querySelector("#resultado").textContent =
              encontrados + (encontrados === 1 ? " curso encontrado." : " cursos encontrados.");
          }

          const formulario = document.querySelector('form[role="search"]');
          formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();
            filtrar(formulario.elements.q.value);
          });
        `),
      },
    },
  },
  {
    id: 'html-avancado-campo-personalizado',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'controles-de-formulario-personalizados-com-elementinternals',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: avaliação de 1 a 5 que participa do formulário',
    description:
      'Construa `<dm-avaliacao>`, um controle para dar nota de 1 a 5 a uma aula. Ele deve se comportar como um campo nativo: enviar o valor com o formulário, ser obrigatório quando tiver `required`, voltar ao estado inicial no reset, ter rótulo e funcionar pelo teclado.',
    instructions: [
      'Declare o elemento como associado a formulários (`static formAssociated = true`) e use `ElementInternals` (`attachInternals`).',
      'A propriedade `value` vai de 0 (sem nota) a 5. Com nota, o formulário envia o número com o `name` do elemento; sem nota, nada é enviado.',
      'Com `required` e sem nota, o campo é inválido (`valueMissing`), com a mensagem "Escolha uma nota de 1 a 5.".',
      'No reset do formulário, a nota volta a 0.',
      'Acessibilidade: `role="slider"`, `tabindex="0"`, `aria-valuemin="1"`, `aria-valuemax="5"` e `aria-valuenow` com a nota atual (ou `aria-valuetext="Sem nota"`). O `<label for="nota">` da página deve nomear o elemento.',
      'Teclado: setas para a direita e para cima somam 1, setas para a esquerda e para baixo subtraem 1 (entre 1 e 5); Home vai para 1 e End para 5.',
    ],
    hints: [
      'No construtor, guarde `this.#internals = this.attachInternals()`. Papel, `tabindex` e atributos ARIA são definidos no `connectedCallback`.',
      'Centralize tudo no setter de `value`: ele chama `setFormValue(valor > 0 ? String(valor) : null)`, `setValidity` e atualiza os atributos ARIA e as estrelas.',
      '`setValidity({ valueMissing: true }, "Escolha uma nota de 1 a 5.")` marca o erro; `setValidity({})` limpa. O reset chama `formResetCallback()`, onde basta fazer `this.value = 0`.',
    ],
    starter: {
      html: c(`
        <form id="avaliacao">
          <label for="nota">Nota para a aula</label>
          <dm-avaliacao id="nota" name="nota" required></dm-avaliacao>
          <button>Enviar</button>
          <button type="reset">Limpar</button>
        </form>
      `),
      javascript: c(`
        class Avaliacao extends HTMLElement {
          // Torne o elemento um campo de formulário completo.
        }

        customElements.define("dm-avaliacao", Avaliacao);
      `),
    },
    editable: ['html', 'javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'valor',
        kind: 'test',
        code: c(`
          const classe = customElements.get('dm-avaliacao');
          assert(classe?.formAssociated === true, 'A classe precisa de static formAssociated = true.');
          const form = document.querySelector('#avaliacao');
          const campo = document.querySelector('#nota');
          campo.value = 4;
          equal(new FormData(form).get('nota'), '4', 'Valor enviado com nota 4:');
          campo.value = 0;
          equal(new FormData(form).get('nota'), null, 'Valor enviado sem nota:');
          equal(document.querySelector('label[for="nota"]').control, campo, 'Elemento nomeado pelo label:');
        `),
        description: 'O valor participa do formulário e o label nomeia o elemento',
        hint: 'Com `formAssociated` e `attachInternals()`, use `internals.setFormValue(...)`. Um elemento associado a formulários também pode ser rotulado por `<label for>`.',
      },
      {
        id: 'validacao',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#avaliacao');
          const campo = document.querySelector('#nota');
          campo.value = 0;
          assert(!form.checkValidity(), 'Com required e sem nota, o formulário deveria ser inválido.');
          campo.value = 3;
          assert(form.checkValidity(), 'Com nota 3, o formulário deveria ser válido.');
        `),
        description: 'Com required, a falta de nota invalida o formulário',
        hint: 'No setter de `value`: `if (this.hasAttribute("required") && valor === 0) internals.setValidity({ valueMissing: true }, "Escolha uma nota de 1 a 5."); else internals.setValidity({});`.',
      },
      {
        id: 'reset',
        kind: 'test',
        code: c(`
          const form = document.querySelector('#avaliacao');
          const campo = document.querySelector('#nota');
          campo.value = 5;
          form.reset();
          equal(Number(campo.value), 0, 'Nota depois do reset:');
          equal(new FormData(form).get('nota'), null, 'Valor enviado depois do reset:');
        `),
        description: 'O reset do formulário limpa a nota',
        hint: 'Implemente `formResetCallback() { this.value = 0; }`.',
      },
      {
        id: 'teclado',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#nota');
          equal([campo.getAttribute('role'), campo.tabIndex, campo.getAttribute('aria-valuemin'), campo.getAttribute('aria-valuemax')], ['slider', 0, '1', '5'], 'role, tabIndex, aria-valuemin e aria-valuemax:');
          const tecla = (key) => campo.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
          campo.value = 2;
          tecla('ArrowRight');
          equal([Number(campo.value), campo.getAttribute('aria-valuenow')], [3, '3'], 'Depois de seta para a direita a partir de 2:');
          tecla('End');
          tecla('ArrowUp');
          equal(Number(campo.value), 5, 'Depois de End e seta para cima:');
          tecla('Home');
          tecla('ArrowLeft');
          equal(Number(campo.value), 1, 'Depois de Home e seta para a esquerda:');
          tecla('ArrowDown');
          equal(Number(campo.value), 1, 'Depois de seta para baixo a partir de 1:');
        `),
        description: 'O controle tem papel de slider e responde às setas, Home e End',
        hint: 'No `keydown`, calcule a nova nota por `event.key`, limite entre 1 e 5 com `Math.min`/`Math.max` e chame `event.preventDefault()` para a página não rolar.',
      },
    ],
    solution: {
      explanation: [
        '`formAssociated` e `ElementInternals` dão ao elemento o que um campo nativo tem: valor enviado, validação nativa (incluindo `checkValidity` e a mensagem do navegador), participação no reset e associação com `<label>`.',
        'O papel `slider`, com `aria-valuenow` e as teclas esperadas (setas, Home e End), segue o padrão descrito no ARIA Authoring Practices Guide.',
        'Concentrar a atualização no setter de `value` garante que formulário, validade, ARIA e aparência mudem juntos, seja por teclado, por código ou pelo reset.',
      ],
      code: {
        html: c(`
          <form id="avaliacao">
            <label for="nota">Nota para a aula</label>
            <dm-avaliacao id="nota" name="nota" required></dm-avaliacao>
            <button>Enviar</button>
            <button type="reset">Limpar</button>
          </form>
        `),
        javascript: c(`
          class Avaliacao extends HTMLElement {
            static formAssociated = true;

            #internals = this.attachInternals();
            #valor = 0;

            connectedCallback() {
              this.setAttribute("role", "slider");
              this.tabIndex = 0;
              this.setAttribute("aria-valuemin", "1");
              this.setAttribute("aria-valuemax", "5");
              this.addEventListener("keydown", this.#aoTeclar);
              this.value = this.#valor;
            }

            disconnectedCallback() {
              this.removeEventListener("keydown", this.#aoTeclar);
            }

            get value() {
              return this.#valor;
            }

            set value(novo) {
              const numero = Math.round(Number(novo));
              this.#valor = numero >= 1 && numero <= 5 ? numero : 0;
              this.#internals.setFormValue(this.#valor > 0 ? String(this.#valor) : null);
              if (this.hasAttribute("required") && this.#valor === 0) {
                this.#internals.setValidity({ valueMissing: true }, "Escolha uma nota de 1 a 5.");
              } else {
                this.#internals.setValidity({});
              }
              if (this.#valor > 0) {
                this.setAttribute("aria-valuenow", String(this.#valor));
                this.removeAttribute("aria-valuetext");
              } else {
                this.removeAttribute("aria-valuenow");
                this.setAttribute("aria-valuetext", "Sem nota");
              }
              this.textContent = "★".repeat(this.#valor) + "☆".repeat(5 - this.#valor);
            }

            formResetCallback() {
              this.value = 0;
            }

            #aoTeclar = (evento) => {
              const atual = this.#valor || 1;
              const passos = { ArrowRight: atual + 1, ArrowUp: atual + 1, ArrowLeft: atual - 1, ArrowDown: atual - 1, Home: 1, End: 5 };
              if (!(evento.key in passos)) return;
              evento.preventDefault();
              this.value = Math.min(5, Math.max(1, passos[evento.key]));
            };
          }

          customElements.define("dm-avaliacao", Avaliacao);
        `),
      },
    },
  },
];
