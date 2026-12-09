import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN } from './helpers';

// HTML Avançado — Módulo 4: Templates e Web Components

const WC = `${MDN}/Web/API/Web_components`;
const SEL = `${MDN}/Web/CSS/Reference/Selectors`;

export const MODULE_4: CourseLessonContent = {
  'o-elemento-template': {
    introduction: [
      'No JavaScript Intermediário (aulas 2.4 e 2.5), você criou listas a partir de dados com `createElement` e viu `<template>` citado como alternativa. Para estruturas pequenas, criar elemento por elemento funciona; para um cartão com imagem, título, preço, etiquetas e botões, o código fica longo, e a marcação some no meio do JavaScript. A tentação é montar tudo com `innerHTML` e concatenação, o que reabre a porta para o XSS.',
      'O elemento `<template>` guarda um trecho de HTML que **não é exibido nem executado** até ser clonado. A marcação fica no HTML, legível e validável; o JavaScript só copia e preenche. Nesta aula você vai usar `<template>` para gerar estruturas repetidas com dados externos de forma segura, e entender por que o conteúdo do template é inerte.',
    ],
    objectives: [
      'Usar `<template>` para gerar estruturas repetidas sem `innerHTML` com dados externos',
      'Explicar por que o conteúdo do template é inerte (`DocumentFragment`, scripts e imagens não carregados)',
      'Aplicar `cloneNode(true)` e o preenchimento por `textContent` e atributos a cada cópia',
      'Avaliar `<template>`, `createElement` e `innerHTML` quanto a segurança, legibilidade e desempenho',
    ],
    priorKnowledge: [
      'Criação e inserção de elementos (JavaScript Intermediário, aulas 2.4 e 2.5).',
      'O risco do `innerHTML` com dados externos (JavaScript Intermediário, aula 2.3).',
      'Atributos `data-*` (HTML Intermediário, aula 5.2).',
    ],
    body: [
      { type: 'heading', text: 'Conteúdo guardado, não exibido' },
      {
        type: 'code',
        sample: html(`
          <template id="modelo-curso">
            <article class="curso">
              <img alt="" width="320" height="180">
              <h3 class="curso-titulo"></h3>
              <p class="curso-nivel"></p>
              <a class="curso-link">Ver curso</a>
            </article>
          </template>
        `),
        explanation: [
          'O conteúdo de um `<template>` é analisado pelo navegador, mas fica em um `DocumentFragment` separado, acessível por `template.content`. Ele não aparece na página, não é percorrido por `querySelector` do documento e não entra na árvore de acessibilidade.',
          'O conteúdo é **inerte**: imagens não são baixadas, scripts não são executados e estilos não são aplicados enquanto ele estiver no template.',
          '`<template>` pode ficar em qualquer lugar do documento, inclusive dentro de `<table>` ou `<ul>`, onde uma `<div>` escondida não seria permitida.',
        ],
      },
      { type: 'heading', text: 'Clonar e preencher' },
      {
        type: 'example',
        title: 'Lista de cursos a partir de dados',
        text: 'Cole no laboratório (HTML). Os dados simulam uma resposta de API, incluindo um título com marcação maliciosa.',
        sample: html(`
          <template id="modelo-curso">
            <li class="curso">
              <h3 class="curso-titulo"></h3>
              <p class="curso-nivel"></p>
              <a class="curso-link">Ver curso</a>
            </li>
          </template>
          <ul id="lista"></ul>

          <script>
            const cursos = [
              { slug: 'html-avancado', titulo: 'HTML Avançado', nivel: 'avançado' },
              { slug: 'css-basico', titulo: 'CSS <img src=x onerror="console.log(\\'XSS\\')">', nivel: 'básico' },
            ];

            const modelo = document.getElementById('modelo-curso');
            const lista = document.getElementById('lista');
            const fragmento = document.createDocumentFragment();

            for (const curso of cursos) {
              const copia = modelo.content.cloneNode(true);
              copia.querySelector('.curso-titulo').textContent = curso.titulo;
              copia.querySelector('.curso-nivel').textContent = 'Nível: ' + curso.nivel;
              copia.querySelector('.curso-link').href = '/cursos/' + encodeURIComponent(curso.slug);
              fragmento.append(copia);
            }
            lista.append(fragmento);

            console.log('itens criados:', lista.children.length);
            console.log('o template continua com', modelo.content.children.length, 'filho');
          </script>
        `),
        explanation: [
          '`cloneNode(true)` copia o fragmento com todos os descendentes; o template original continua intacto para as próximas cópias.',
          'Os dados entram por `textContent` e pela propriedade `href`: o título com `<img onerror>` aparece como texto, e o console não mostra "XSS".',
          'As cópias são reunidas em um `DocumentFragment` e inseridas de uma vez, o que evita recalcular o layout a cada item.',
          '`encodeURIComponent` impede que um `slug` com `/`, `?` ou `#` altere a estrutura do endereço.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Depois de clonar, o conteúdo **deixa de ser inerte**: se o template tiver um `<img src>`, a imagem é baixada na hora da cópia; se tiver um `<script>`, ele é executado ao ser inserido no documento. Mantenha o template livre de scripts e preencha os endereços de imagem só com dados validados.',
      },
      { type: 'heading', text: 'Atualizando uma lista existente' },
      {
        type: 'code',
        sample: js(`
          function criarItem(curso) {
            const item = modelo.content.firstElementChild.cloneNode(true);
            item.dataset.slug = curso.slug;
            item.querySelector('.curso-titulo').textContent = curso.titulo;
            return item;
          }

          function renderizar(cursos) {
            lista.replaceChildren(...cursos.map(criarItem));
          }
        `),
        explanation: [
          'Clonar `content.firstElementChild` devolve o próprio `<li>`, e não um fragmento: assim a função pode guardar e devolver a referência ao item.',
          '`replaceChildren` substitui todo o conteúdo de uma vez, sem `innerHTML = ""`.',
          'O `data-slug` permite encontrar o item depois (para atualizar ou remover) sem depender da posição na lista.',
        ],
      },
      {
        type: 'comparison',
        title: 'Gerando os cartões de uma busca',
        text: 'Os dados vêm de uma API e podem conter qualquer texto.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              lista.innerHTML = cursos
                .map((c) => '<li><h3>' + c.titulo + '</h3><a href="/cursos/' + c.slug + '">Ver curso</a></li>')
                .join('');
            `),
            comment:
              'Curto, mas qualquer texto vindo da API é interpretado como HTML: um título com `<img onerror>` executa código (XSS). Aspas no `slug` quebram o atributo, e a marcação fica escondida em textos.',
          },
          {
            verdict: 'correta',
            sample: js(`
              for (const c of cursos) {
                const li = document.createElement('li');
                const h3 = document.createElement('h3');
                h3.textContent = c.titulo;
                const link = document.createElement('a');
                link.href = '/cursos/' + encodeURIComponent(c.slug);
                link.textContent = 'Ver curso';
                li.append(h3, link);
                lista.append(li);
              }
            `),
            comment:
              'Seguro: os dados entram como texto. Mas a estrutura do cartão só existe espalhada no JavaScript, e cada elemento novo do layout exige mais linhas de código.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <template id="modelo-curso">
                <li><h3 class="titulo"></h3><a class="link">Ver curso</a></li>
              </template>
              <script>
                lista.replaceChildren(...cursos.map((c) => {
                  const item = modelo.content.firstElementChild.cloneNode(true);
                  item.querySelector('.titulo').textContent = c.titulo;
                  item.querySelector('.link').href = '/cursos/' + encodeURIComponent(c.slug);
                  return item;
                }));
              </script>
            `),
            comment:
              'A marcação fica no HTML, onde designers e o validador a veem; o JavaScript só preenche, sempre por `textContent` e propriedades. Seguro como a segunda versão e legível como a primeira.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Tabela de notas com template',
        text: 'Faça no laboratório.',
        steps: [
          'Crie uma `<table>` com cabeçalho (Aluno, Nota, Situação) e um `<tbody>` vazio. Dentro do `<tbody>`, coloque um `<template>` com uma `<tr>` de três células.',
          'A partir de um array com quatro alunos (um deles com o nome `"<b>Ana</b>"`), gere as linhas clonando o template.',
          'Na terceira célula, escreva "Aprovado" para nota maior ou igual a 7 e "Recuperação" para as demais, e acrescente a classe `recuperacao` à linha nesse caso.',
          'Crie um botão "Só aprovados" que renderiza novamente a tabela com `replaceChildren`, mantendo o template no lugar.',
        ],
        expected:
          'A tabela mostra quatro linhas; o nome `<b>Ana</b>` aparece literalmente, sem negrito. Alunos com nota abaixo de 7 aparecem como "Recuperação" e com a classe aplicada. O botão "Só aprovados" exibe apenas os aprovados, e o template continua disponível para novas renderizações.',
        hint: 'Se o `<template>` estiver dentro do `<tbody>`, `replaceChildren` o apagaria junto com as linhas: guarde a referência a ele antes, ou mova-o para fora da tabela (template é aceito em qualquer lugar).',
      },
    ],
    mistakes: [
      {
        title: 'Preencher a cópia com `innerHTML`',
        description:
          'Usar template e depois inserir dados com `innerHTML` reabre o XSS. Use `textContent`, propriedades e `setAttribute`.',
      },
      {
        title: 'Alterar `template.content` em vez da cópia',
        description:
          'Preencher o próprio template faz todas as cópias seguintes herdarem os dados da primeira. Clone antes de preencher.',
      },
      {
        title: 'Esperar que o template apareça na busca do documento',
        description:
          '`document.querySelector(".curso-titulo")` não encontra nada dentro do template. Busque em `template.content` ou na cópia.',
      },
    ],
    reflection: [
      {
        question: 'Por que o conteúdo do template é inerte, e por que isso é útil?',
        answer:
          'Porque ele é um modelo, e não conteúdo: carregar imagens ou executar scripts de um modelo desperdiçaria recursos e causaria efeitos indesejados a cada página carregada. A inércia permite deixar quantos modelos forem necessários no HTML sem custo até serem usados.',
      },
      {
        question: 'Por que inserir as cópias em um fragmento antes de colocá-las na página?',
        answer:
          'Porque cada inserção direta no documento pode provocar recálculo de estilo e de layout. Com um fragmento, a página recebe todos os itens em uma única operação.',
      },
    ],
    summary: [
      '`<template>` guarda HTML inerte em `template.content`, um `DocumentFragment`.',
      'Clone com `cloneNode(true)` e preencha a cópia com `textContent` e propriedades.',
      'A marcação fica no HTML, legível e validável; o JavaScript só preenche.',
      'Depois de clonado e inserido, o conteúdo deixa de ser inerte.',
    ],
    glossary: [
      {
        term: '`<template>`',
        definition: 'Elemento que guarda um trecho de HTML inerte para ser clonado.',
      },
      {
        term: '`DocumentFragment`',
        definition:
          'Contêiner leve de nós, fora do documento, usado para montar conteúdo antes de inseri-lo.',
      },
      {
        term: 'Conteúdo inerte',
        definition:
          'HTML analisado, mas sem efeitos: não é exibido, não carrega recursos e não executa scripts.',
      },
    ],
    nextStep:
      'Templates reaproveitam estrutura. A próxima aula reaproveita estrutura e comportamento juntos, criando os seus próprios elementos HTML com Custom Elements.',
    selfCheck: [
      {
        question: 'Como acessar o conteúdo de um template?',
        answer: 'Por `template.content`, um `DocumentFragment`.',
      },
      {
        question: 'Uma imagem dentro de um template é baixada ao carregar a página?',
        answer: 'Não; só depois que o conteúdo é clonado.',
      },
      {
        question: 'Por que clonar o template antes de preenchê-lo?',
        answer: 'Para manter o modelo original vazio e reutilizável.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '<template>: The Content Template element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/template`,
      },
      {
        title: 'Using templates and slots',
        source: 'MDN Web Docs (em inglês)',
        url: `${WC}/Using_templates_and_slots`,
      },
      {
        title: 'HTML Living Standard — The template element',
        source: 'WHATWG (em inglês)',
        url: 'https://html.spec.whatwg.org/multipage/scripting.html#the-template-element',
      },
    ],
  },

  'custom-elements': {
    introduction: [
      'O HTML oferece cerca de cem elementos, mas cada produto tem os seus componentes: um seletor de quantidade, uma avaliação em estrelas, um cartão de curso. Custom Elements permitem registrar **novos elementos HTML**, com nome, atributos e comportamento próprios, que o navegador cria e gerencia como qualquer outro.',
      'Nesta aula você vai definir Custom Elements com classes (JavaScript Avançado, aula 2.2), reagir ao ciclo de vida (inserção, remoção e mudança de atributos) e manter atributos e propriedades em sincronia, seguindo as boas práticas que tornam um componente previsível para quem o usa.',
    ],
    objectives: [
      'Criar Custom Elements com `customElements.define`, ciclo de vida e atributos observados',
      'Explicar a ordem do ciclo de vida: construtor, `connectedCallback`, `attributeChangedCallback` e `disconnectedCallback`',
      'Implementar a sincronia entre atributos e propriedades, incluindo propriedades definidas antes da atualização do elemento',
      'Avaliar um Custom Element segundo boas práticas: limpeza de recursos, eventos e respeito ao autor da página',
    ],
    priorKnowledge: [
      'Classes, herança e campos privados (JavaScript Avançado, aulas 2.2 a 2.4).',
      'O elemento `<template>` (aula 4.1).',
      'Eventos personalizados e `AbortController` (JavaScript Avançado, aulas 1.5 e 4.2).',
    ],
    body: [
      { type: 'heading', text: 'Definindo um elemento' },
      {
        type: 'code',
        sample: js(`
          class ContadorCliques extends HTMLElement {
            #total = 0;

            connectedCallback() {
              this.textContent = 'Cliques: 0';
              this.addEventListener('click', this.#contar);
            }

            disconnectedCallback() {
              this.removeEventListener('click', this.#contar);
            }

            #contar = () => {
              this.#total++;
              this.textContent = 'Cliques: ' + this.#total;
            };
          }

          customElements.define('contador-cliques', ContadorCliques);
        `),
        explanation: [
          'A classe estende `HTMLElement` e é registrada com um nome. O nome **precisa conter um hífen** (`contador-cliques`), o que garante que nunca colida com um elemento futuro do HTML.',
          'A partir do registro, `<contador-cliques>` no HTML, `document.createElement("contador-cliques")` e `new ContadorCliques()` criam instâncias dessa classe.',
          'Um elemento que aparece no HTML antes do registro é criado como elemento desconhecido e **atualizado** (*upgrade*) quando a definição chega. A pseudoclasse `:defined` permite esconder ou estilizar elementos ainda não definidos.',
          'Este exemplo é didático: um elemento clicável precisa de papel e teclado, que a aula 4.5 discute. Na prática, um `<button>` dentro do componente resolveria.',
        ],
      },
      { type: 'heading', text: 'O ciclo de vida' },
      {
        type: 'list',
        items: [
          '**`constructor()`**: a instância é criada. Chame `super()` primeiro. Não leia atributos nem filhos aqui: no momento da criação por `createElement`, eles ainda não existem. É o lugar de inicializar estado e criar a shadow root (aula 4.3).',
          '**`connectedCallback()`**: o elemento foi inserido no documento. Renderize, adicione ouvintes, inicie temporizadores. Pode ser chamado mais de uma vez, se o elemento for movido.',
          '**`disconnectedCallback()`**: o elemento foi removido. Remova ouvintes globais, pare temporizadores e cancele requisições. Esquecer essa limpeza causa vazamentos de memória.',
          '**`attributeChangedCallback(nome, antigo, novo)`**: um atributo listado em `static observedAttributes` mudou. Também é chamado para os atributos presentes no HTML quando o elemento é criado.',
          '**`adoptedCallback()`**: o elemento foi movido para outro documento, como um iframe. Raramente necessário.',
        ],
      },
      { type: 'heading', text: 'Atributos e propriedades' },
      {
        type: 'example',
        title: 'Avaliação em estrelas com atributo observado',
        text: 'Cole no laboratório (HTML). O console registra a ordem das chamadas do ciclo de vida.',
        sample: html(`
          <nota-estrelas valor="3" id="nota"></nota-estrelas>

          <script>
            class NotaEstrelas extends HTMLElement {
              static observedAttributes = ['valor'];

              constructor() {
                super();
                console.log('constructor');
              }

              get valor() {
                return Number(this.getAttribute('valor') ?? 0);
              }
              set valor(numero) {
                this.setAttribute('valor', String(Math.max(0, Math.min(5, numero))));
              }

              connectedCallback() {
                console.log('connectedCallback');
                this.setAttribute('role', 'img');
                this.#renderizar();
              }

              attributeChangedCallback(nome, antigo, novo) {
                console.log('attributeChangedCallback', nome, antigo, '->', novo);
                this.#renderizar();
              }

              #renderizar() {
                this.textContent = '★'.repeat(this.valor) + '☆'.repeat(5 - this.valor);
                this.setAttribute('aria-label', this.valor + ' de 5 estrelas');
              }
            }

            customElements.define('nota-estrelas', NotaEstrelas);

            const nota = document.getElementById('nota');
            nota.valor = 9;
            console.log('atributo após nota.valor = 9:', nota.getAttribute('valor'));
          </script>
        `),
        explanation: [
          'Como o elemento já estava no HTML, o registro o atualiza: o console mostra `constructor`, `attributeChangedCallback valor null -> 3` e `connectedCallback`, nessa ordem.',
          'A propriedade `valor` **reflete** o atributo: ler a propriedade lê o atributo, e escrever grava o atributo, o que dispara `attributeChangedCallback`. `nota.valor = 9` é limitado a 5.',
          'Atributos são sempre texto e servem para dados simples e configuração no HTML. Dados ricos (objetos, arrays) devem ser só propriedades: refleti-los em atributos exige serializar e custa desempenho.',
          '`role="img"` com `aria-label` faz o leitor anunciar "3 de 5 estrelas, imagem" em vez de ler cada símbolo.',
        ],
      },
      { type: 'heading', text: 'Boas práticas' },
      {
        type: 'list',
        items: [
          '**Propriedades definidas antes do registro**: se o código da página fizer `elemento.valor = 4` antes de `customElements.define`, o valor fica gravado na instância e esconde o `setter` da classe. O web.dev recomenda verificar isso no `connectedCallback` e reaplicar o valor (o padrão costuma ser chamado de "propriedades preguiçosas").',
          '**Não sobrescreva o autor da página**: atributos como `role` e `tabindex` só devem ser definidos pelo componente se a página não os tiver definido (`if (!this.hasAttribute("role"))`).',
          '**Não aplique classes a si mesmo**: a página pode usar classes no elemento; para expor estados, use atributos ou, em componentes com Shadow DOM, estados personalizados.',
          '**Dispare eventos para mudanças internas** (por exemplo, o usuário clicou em uma estrela), e não quando a própria página alterou uma propriedade, o que poderia criar laços infinitos.',
          '**Limpe tudo no `disconnectedCallback`**, ou use um `AbortController` cujo sinal é passado a todos os ouvintes.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          class PainelResponsivo extends HTMLElement {
            #controle;

            connectedCallback() {
              this.#controle = new AbortController();
              const { signal } = this.#controle;
              window.addEventListener('resize', () => this.#ajustar(), { signal });
              this.addEventListener('keydown', (e) => this.#teclado(e), { signal });
            }

            disconnectedCallback() {
              this.#controle.abort(); // remove todos os ouvintes de uma vez
            }

            #ajustar() {}
            #teclado(evento) {}
          }
        `),
        explanation: [
          'Ouvintes em `window` ou `document` sobrevivem à remoção do elemento e o mantêm na memória, se não forem removidos.',
          'O sinal do `AbortController` (JavaScript Avançado, aula 1.5) remove todos de uma vez, e um novo controlador é criado a cada inserção.',
        ],
      },
      {
        type: 'comparison',
        title: 'Componente de relógio que atualiza a cada segundo',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              class RelogioAtual extends HTMLElement {
                constructor() {
                  super();
                  this.innerHTML = '<time></time>';
                  setInterval(() => {
                    this.querySelector('time').textContent = new Date().toLocaleTimeString('pt-BR');
                  }, 1000);
                }
              }
              customElements.define('relogio-atual', RelogioAtual);
            `),
            comment:
              'O construtor cria filhos, o que a especificação não permite: com `document.createElement("relogio-atual")`, o Chromium registra um erro e devolve um `HTMLUnknownElement` vazio no lugar do relógio. E o temporizador nunca para: cada relógio removido continua rodando e preso na memória.',
          },
          {
            verdict: 'correta',
            sample: js(`
              class RelogioAtual extends HTMLElement {
                #intervalo;
                connectedCallback() {
                  this.innerHTML = '<time></time>';
                  this.#intervalo = setInterval(() => this.#atualizar(), 1000);
                  this.#atualizar();
                }
                disconnectedCallback() {
                  clearInterval(this.#intervalo);
                }
                #atualizar() {
                  this.querySelector('time').textContent = new Date().toLocaleTimeString('pt-BR');
                }
              }
            `),
            comment:
              'O ciclo de vida está correto: renderiza ao entrar e limpa ao sair. Mas o formato é fixo, não há atributo para configurá-lo, e `innerHTML` apaga qualquer conteúdo que a página tenha colocado dentro do elemento.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              class RelogioAtual extends HTMLElement {
                static observedAttributes = ['segundos'];
                #intervalo;
                #tempo = document.createElement('time');

                connectedCallback() {
                  if (!this.contains(this.#tempo)) this.append(this.#tempo);
                  this.#intervalo = setInterval(() => this.#atualizar(), 1000);
                  this.#atualizar();
                }
                disconnectedCallback() {
                  clearInterval(this.#intervalo);
                }
                attributeChangedCallback() {
                  this.#atualizar();
                }
                #atualizar() {
                  const agora = new Date();
                  const opcoes = { hour: '2-digit', minute: '2-digit' };
                  if (this.hasAttribute('segundos')) opcoes.second = '2-digit';
                  this.#tempo.dateTime = agora.toISOString();
                  this.#tempo.textContent = agora.toLocaleTimeString('pt-BR', opcoes);
                }
              }
            `),
            comment:
              'Configurável pelo atributo `segundos`, que atualiza na hora, sem apagar o conteúdo da página; o `<time>` recebe `dateTime` legível por máquina. O temporizador existe só enquanto o elemento está no documento.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Seletor de quantidade',
        text: 'Faça no laboratório.',
        steps: [
          'Crie `<seletor-quantidade min="1" max="10" valor="1">`, com dois botões ("−" e "+", com nomes acessíveis "Diminuir" e "Aumentar") e um `<output>` com o valor, criados no `connectedCallback`.',
          'Observe os atributos `valor`, `min` e `max`, e crie a propriedade `valor` refletida no atributo, limitada pela faixa.',
          'Ao mudar o valor pelos botões, dispare um `CustomEvent("mudanca", { detail: { valor }, bubbles: true })`.',
          'Remova o elemento do documento com `elemento.remove()` e confirme, com um `console.log` no `disconnectedCallback`, que a limpeza acontece.',
        ],
        expected:
          'O componente mostra os botões e o valor inicial. "+" e "−" alteram o valor dentro da faixa e disparam `mudanca`; alterar o atributo `valor` pelo console também atualiza a tela, sem disparar o evento. Ao remover o elemento, o console registra a limpeza.',
        hint: 'Dispare o evento só nos ouvintes dos botões (mudança causada pelo usuário), e não no `attributeChangedCallback`, que também roda quando a página altera o atributo.',
      },
    ],
    mistakes: [
      {
        title: 'Ler atributos ou criar filhos no construtor',
        description:
          'No construtor, o elemento ainda pode não ter atributos nem estar no documento. Renderize no `connectedCallback`.',
      },
      {
        title: 'Não limpar no `disconnectedCallback`',
        description:
          'Temporizadores e ouvintes globais mantêm o elemento na memória depois de removido.',
      },
      {
        title: 'Nome sem hífen ou registrado duas vezes',
        description:
          '`customElements.define` lança erro para nomes sem hífen e para nomes já definidos. Verifique com `customElements.get(nome)` em código que pode ser carregado mais de uma vez.',
      },
      {
        title: 'Refletir objetos em atributos',
        description:
          'Serializar arrays e objetos em atributos é lento e frágil. Dados ricos devem ser propriedades.',
      },
    ],
    reflection: [
      {
        question: 'Por que o nome de um Custom Element precisa ter hífen?',
        answer:
          'Porque os elementos nativos do HTML nunca terão hífen no nome. A regra garante que um componente criado hoje não entre em conflito com um elemento que o HTML venha a definir no futuro.',
      },
      {
        question: 'Por que não disparar o evento de mudança no `attributeChangedCallback`?',
        answer:
          'Porque esse método também é chamado quando a própria página altera o atributo. Se a página reage ao evento alterando o atributo, cria-se um laço. Eventos devem anunciar mudanças que o componente causou, normalmente por ação do usuário.',
      },
    ],
    summary: [
      'Custom Elements estendem `HTMLElement` e são registrados com `customElements.define` e um nome com hífen.',
      'O ciclo de vida inclui construtor, `connectedCallback`, `disconnectedCallback` e `attributeChangedCallback`.',
      'Atributos observados são listados em `observedAttributes`; propriedades simples podem refleti-los.',
      'Boas práticas: limpar recursos, não sobrescrever o autor da página e disparar eventos só para mudanças internas.',
    ],
    glossary: [
      {
        term: 'Custom Element',
        definition: 'Elemento HTML definido pelo autor com uma classe registrada no navegador.',
      },
      {
        term: 'Ciclo de vida',
        definition:
          'Métodos chamados pelo navegador quando o elemento é criado, inserido, removido ou alterado.',
      },
      {
        term: 'Atualização (*upgrade*)',
        definition:
          'Conversão de um elemento já existente em instância da classe quando ela é registrada.',
      },
      {
        term: 'Reflexão',
        definition: 'Sincronia entre uma propriedade JavaScript e um atributo HTML.',
      },
    ],
    nextStep:
      'Os elementos desta aula usam o DOM comum: o CSS da página os alcança, e eles podem ser alterados de fora. A próxima aula encapsula a estrutura interna com Shadow DOM.',
    selfCheck: [
      {
        question: 'Em que método renderizar o conteúdo de um Custom Element?',
        answer: 'No `connectedCallback`.',
      },
      {
        question: 'Como informar quais atributos devem ser observados?',
        answer: 'Com `static observedAttributes = [...]`.',
      },
      {
        question: 'Que pseudoclasse seleciona elementos personalizados já definidos?',
        answer: '`:defined`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using custom elements',
        source: 'MDN Web Docs (em inglês)',
        url: `${WC}/Using_custom_elements`,
      },
      {
        title: 'HTML Living Standard — Custom elements',
        source: 'WHATWG (em inglês)',
        url: 'https://html.spec.whatwg.org/multipage/custom-elements.html',
      },
      {
        title: 'Custom element best practices',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/custom-elements-best-practices',
      },
    ],
  },

  'shadow-dom-e-encapsulamento': {
    introduction: [
      'Um componente usado em várias páginas encontra folhas de estilo diferentes em cada uma. Um seletor como `.titulo` na página pode alterar o título interno do componente; um `h3 { color: red }` do componente pode vazar para a página. Em equipes grandes, esses conflitos são uma fonte constante de defeitos.',
      'O **Shadow DOM** cria uma árvore de DOM separada, anexada a um elemento, com fronteira própria para seletores e estilos. Nesta aula você vai anexar shadow roots, estilizar com `:host` e `::part`, e, principalmente, analisar **o que a fronteira isola e o que não isola**: herança de CSS, propriedades personalizadas, eventos e acessibilidade.',
    ],
    objectives: [
      'Analisar o que o Shadow DOM isola (seletores e estilos) e o que não isola (herança, propriedades personalizadas, eventos compostos)',
      'Implementar um componente com `attachShadow`, `:host` e estilos encapsulados',
      'Explicar o redirecionamento de eventos (*retargeting*) e a opção `composed`',
      'Avaliar limitações de acessibilidade da fronteira, como referências por `id` entre árvores',
    ],
    priorKnowledge: [
      'Custom Elements e ciclo de vida (aula 4.2).',
      'Herança e cascata (CSS Básico, aulas 2.4 e 2.5).',
      'Propriedades personalizadas (CSS Avançado, aula 1.1, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'Anexando uma shadow root' },
      {
        type: 'code',
        sample: js(`
          class CartaoAviso extends HTMLElement {
            constructor() {
              super();
              const raiz = this.attachShadow({ mode: 'open' });
              raiz.innerHTML = \`
                <style>
                  :host { display: block; border-left: 4px solid var(--aviso-cor, #d97706); padding: 0.75rem 1rem; }
                  p { margin: 0; font-weight: 600; }
                </style>
                <p>Atenção</p>
              \`;
            }
          }
          customElements.define('cartao-aviso', CartaoAviso);
        `),
        explanation: [
          '`attachShadow` cria a **shadow root**, uma árvore separada que o navegador renderiza no lugar dos filhos comuns do elemento (o *light DOM*). Criar a shadow root no construtor é a recomendação do web.dev.',
          'O `<style>` interno vale só dentro da shadow root: o `p` estilizado é o do componente, e nenhum `p` da página é afetado. Seletores da página, como `p` ou `.titulo`, não alcançam o interior.',
          '`:host` seleciona o próprio elemento hospedeiro. Custom Elements são `inline` por padrão; definir `display` no `:host` é uma das boas práticas.',
          'O conteúdo da shadow root é escrito pelo próprio componente, e não por dados externos, por isso o `innerHTML` aqui é aceitável.',
          '`mode: "open"` expõe a raiz em `elemento.shadowRoot`; `"closed"` a esconde, mas não é uma barreira de segurança: o código da página continua podendo alterar o elemento.',
        ],
      },
      { type: 'heading', text: 'O que atravessa a fronteira' },
      {
        type: 'list',
        items: [
          '**Propriedades herdadas** atravessam: `color`, `font-family`, `font-size`, `line-height`. O componente herda a tipografia da página, o que costuma ser desejável.',
          '**Propriedades personalizadas** atravessam: `--aviso-cor` definida na página chega ao `var(--aviso-cor)` interno. É a forma recomendada de expor pontos de tema.',
          '**Seletores não atravessam**: nem os da página para dentro, nem os do componente para fora.',
          '**Estilos do `:host` podem ser sobrescritos pela página**: uma regra da página para `cartao-aviso` vence a regra `:host` do componente, o que permite ajustes de layout pelo autor.',
          '**`::part`** expõe elementos internos escolhidos: `<p part="titulo">` pode ser estilizado de fora com `cartao-aviso::part(titulo)`.',
        ],
      },
      {
        type: 'example',
        title: 'Testando a fronteira no laboratório',
        text: 'Cole no laboratório (HTML). O componente tem um `<p>` interno; a página tem uma regra agressiva para `p` e define cor, fonte e uma propriedade personalizada.',
        sample: html(`
          <style>
            body { color: #1e3a8a; font-family: Georgia, serif; --aviso-cor: #dc2626; }
            p { text-transform: uppercase; background: yellow; }
            cartao-aviso::part(titulo) { text-decoration: underline; }
          </style>

          <p>Parágrafo da página</p>
          <cartao-aviso id="cartao"></cartao-aviso>

          <script>
            customElements.define('cartao-aviso', class extends HTMLElement {
              constructor() {
                super();
                this.attachShadow({ mode: 'open' }).innerHTML =
                  '<style>:host { display: block; border-left: 4px solid var(--aviso-cor, #d97706); padding: 0.5rem; }</style>' +
                  '<p part="titulo">Parágrafo do componente</p>';
              }
            });

            const interno = document.getElementById('cartao').shadowRoot.querySelector('p');
            const estilo = getComputedStyle(interno);
            console.log('text-transform (seletor p da página):', estilo.textTransform);
            console.log('fonte herdada:', estilo.fontFamily);
            console.log('cor da borda (propriedade personalizada):', getComputedStyle(document.getElementById('cartao')).borderLeftColor);
            console.log('sublinhado (::part):', estilo.textDecorationLine);
            console.log('querySelectorAll("p") no documento:', document.querySelectorAll('p').length);
          </script>
        `),
        explanation: [
          '`text-transform: none`: a regra `p` da página não alcança o parágrafo interno.',
          'A fonte `Georgia` é herdada, e a borda usa o vermelho de `--aviso-cor`: herança e propriedades personalizadas atravessam a fronteira.',
          '`underline`: `::part(titulo)` é o canal explícito para estilizar o interior.',
          '`document.querySelectorAll("p")` encontra só 1 parágrafo: a árvore interna não aparece nas buscas do documento.',
        ],
      },
      { type: 'heading', text: 'Eventos e a fronteira' },
      {
        type: 'code',
        sample: js(`
          // Dentro do componente: um botão na shadow root
          botaoInterno.addEventListener('click', () => {
            this.dispatchEvent(new CustomEvent('confirmar', { bubbles: true, composed: true }));
          });

          // Na página
          document.addEventListener('click', (evento) => {
            console.log(evento.target);            // o elemento <cartao-aviso>, e não o botão interno
            console.log(evento.composedPath()[0]); // o botão interno (se a raiz for open)
          });
        `),
        explanation: [
          'Eventos nativos de interface, como `click`, atravessam a fronteira, mas são **redirecionados** (*retargeted*): para quem escuta fora, o `target` passa a ser o elemento hospedeiro. A estrutura interna continua privada.',
          'Eventos criados pelo componente só atravessam a fronteira com `composed: true`; sem isso, param na shadow root.',
          '`composedPath()` devolve o caminho completo do evento, incluindo nós internos de raízes abertas.',
        ],
      },
      { type: 'heading', text: 'Acessibilidade e a fronteira' },
      {
        type: 'list',
        items: [
          'A árvore de acessibilidade é construída a partir da árvore **renderizada**, que combina light DOM e shadow DOM: o leitor de tela lê o conteúdo interno normalmente.',
          'Referências por `id` (`aria-labelledby`, `aria-describedby`, `<label for>`) **não atravessam** a fronteira: um `<label for="email">` na página não encontra um `<input id="email">` dentro de uma shadow root. O exemplo da prática confirma isso no Chromium.',
          'Por isso, componentes com campos internos precisam de outra estratégia: o rótulo dentro do próprio componente, um atributo que o componente repassa como `aria-label` ao campo interno, ou a associação com formulários da aula 5.4.',
          '`attachShadow({ mode: "open", delegatesFocus: true })` faz o foco no hospedeiro ser repassado ao primeiro elemento focável interno, útil para componentes que envolvem um campo.',
        ],
      },
      {
        type: 'comparison',
        title: 'Componente de etiqueta reutilizado em várias páginas',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <span class="etiqueta">Novo</span>
              <style>
                .etiqueta { background: #16a34a; color: white; padding: 2px 8px; }
              </style>
            `),
            comment:
              'Uma página que já tem a classe `.etiqueta` com outro significado quebra o componente, e vice-versa. O estilo depende de cada página não colidir com o nome.',
          },
          {
            verdict: 'correta',
            sample: js(`
              customElements.define('etiqueta-status', class extends HTMLElement {
                constructor() {
                  super();
                  this.attachShadow({ mode: 'open' }).innerHTML =
                    '<style>span { background: #16a34a; color: white; padding: 2px 8px; }</style><span><slot></slot></span>';
                }
              });
            `),
            comment:
              'O estilo está isolado: nenhuma regra da página altera o `span` interno. Mas a cor é fixa; uma página com tema escuro, ou que precisa de uma etiqueta de alerta, não tem como ajustá-la sem copiar o componente.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              customElements.define('etiqueta-status', class extends HTMLElement {
                constructor() {
                  super();
                  this.attachShadow({ mode: 'open' }).innerHTML = \`
                    <style>
                      :host { display: inline-block; }
                      span {
                        background: var(--etiqueta-fundo, #16a34a);
                        color: var(--etiqueta-texto, white);
                        padding: 2px 8px;
                        border-radius: 999px;
                      }
                    </style>
                    <span part="corpo"><slot></slot></span>\`;
                }
              });
            `),
            comment:
              'Isolado por padrão e personalizável por contrato: propriedades personalizadas para cores e `::part(corpo)` para ajustes maiores. O texto vem da página por um slot (aula 4.4), e a tipografia é herdada.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'O que o Shadow DOM isola?',
        text: 'Faça no laboratório, partindo do exemplo "Testando a fronteira".',
        steps: [
          'Antes de executar cada passo, escreva a sua previsão.',
          'Acrescente na página `* { letter-spacing: 3px; }` e verifique se o parágrafo interno é afetado.',
          'Coloque dentro da shadow root um `<input id="interno">` e, na página, um `<label for="interno">Nome</label>`. Clique no rótulo e verifique se o campo recebe foco.',
          'Crie dentro do componente um botão que dispara `new CustomEvent("aviso", { bubbles: true })` e escute o evento em `document`. Repita com `composed: true`.',
        ],
        expected:
          '`letter-spacing` é uma propriedade herdada: o seletor `*` da página não alcança o parágrafo interno, mas alcança o próprio `<cartao-aviso>`, que está no DOM da página, e o parágrafo herda o valor dele; o espaçamento aparece mesmo assim, por herança. Clicar no rótulo não foca o campo interno: a referência por `id` não atravessa a fronteira. O evento sem `composed` não chega ao `document`; com `composed: true`, chega, com `target` igual ao elemento hospedeiro.',
        hint: 'Para separar "o seletor alcançou" de "o valor foi herdado", troque `*` por `p` e compare: `p` não alcança o interior, e o espaçamento desaparece.',
      },
    ],
    mistakes: [
      {
        title: 'Achar que `mode: "closed"` protege dados',
        description:
          'Raízes fechadas só dificultam o acesso casual. O código da página roda no mesmo contexto e pode interceptar o componente. Não guarde segredos no front-end.',
      },
      {
        title: 'Esperar que `<label for>` alcance campos internos',
        description:
          'Referências por `id` não atravessam a fronteira. Rotule o campo dentro do componente ou use associação com formulários.',
      },
      {
        title: 'Eventos personalizados sem `composed`',
        description:
          'Sem `composed: true`, o evento disparado de dentro da shadow root não chega aos ouvintes da página.',
      },
      {
        title: 'Esquecer o `display` do `:host`',
        description:
          'Custom Elements são `inline` por padrão; largura, altura e margens verticais não se comportam como o esperado.',
      },
    ],
    reflection: [
      {
        question:
          'Por que propriedades herdadas e personalizadas atravessam a fronteira, se o objetivo é isolar?',
        answer:
          'Porque o isolamento é de seletores, e não de contexto. Herdar a tipografia faz o componente combinar com a página sem configuração; propriedades personalizadas criam um contrato explícito de tema. O que fica protegido é a estrutura interna, que a página não pode selecionar por acidente.',
      },
      {
        question: 'Por que o redirecionamento de eventos é útil para quem usa o componente?',
        answer:
          'Porque a página trata o componente como um elemento só, como trata um `<input>` nativo, sem depender da estrutura interna. O componente pode mudar a implementação sem quebrar os ouvintes da página.',
      },
    ],
    summary: [
      'Shadow DOM cria uma árvore separada com fronteira para seletores e estilos.',
      'Propriedades herdadas e personalizadas atravessam a fronteira; seletores não.',
      '`:host` estiliza o hospedeiro; `::part` expõe partes escolhidas.',
      'Eventos são redirecionados ao hospedeiro; eventos personalizados precisam de `composed: true`.',
      'Referências por `id` não atravessam a fronteira, o que afeta rótulos e ARIA.',
    ],
    glossary: [
      {
        term: 'Shadow root',
        definition: 'Raiz de uma árvore de DOM encapsulada, anexada a um elemento.',
      },
      {
        term: 'Light DOM',
        definition: 'Os filhos comuns de um elemento, escritos pela página.',
      },
      {
        term: '`:host`',
        definition: 'Seletor que, dentro da shadow root, representa o elemento hospedeiro.',
      },
      {
        term: '`::part`',
        definition: 'Pseudoelemento que permite estilizar, de fora, partes marcadas com `part`.',
      },
      {
        term: 'Redirecionamento de eventos',
        definition:
          'Ajuste do `target` de um evento para o hospedeiro quando ele sai da shadow root.',
      },
    ],
    nextStep:
      'O componente de etiqueta usou `<slot>` para exibir o texto da página. A próxima aula aprofunda a composição com slots nomeados e conteúdo padrão.',
    selfCheck: [
      {
        question: 'Um seletor `p` da página alcança um `<p>` dentro da shadow root?',
        answer: 'Não.',
      },
      {
        question: 'Uma propriedade personalizada definida na página chega ao interior?',
        answer: 'Sim; propriedades personalizadas são herdadas através da fronteira.',
      },
      {
        question: 'Que opção faz um `CustomEvent` sair da shadow root?',
        answer: '`composed: true` (com `bubbles: true` para borbulhar).',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using shadow DOM',
        source: 'MDN Web Docs (em inglês)',
        url: `${WC}/Using_shadow_DOM`,
      },
      {
        title: 'DOM Living Standard — Shadow trees',
        source: 'WHATWG (em inglês)',
        url: 'https://dom.spec.whatwg.org/#shadow-trees',
      },
      {
        title: '::part()',
        source: 'MDN Web Docs (em inglês)',
        url: `${SEL}/::part`,
      },
      {
        title: 'Event: composed property',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/Event/composed`,
      },
    ],
  },

  'composicao-com-slots': {
    introduction: [
      'Um componente de cartão que só aceita um título em atributo (`<cartao-curso titulo="...">`) é rígido: e se o título precisar de um link, o conteúdo tiver uma lista ou o rodapé precisar de dois botões? Atributos carregam texto; composição precisa de **marcação**.',
      'Slots permitem que a página coloque o seu próprio HTML em pontos definidos do componente. Nesta aula você vai compor componentes com slots nomeados e conteúdo padrão, estilizar o conteúdo distribuído com `::slotted` e reagir a mudanças com `slotchange`, entendendo onde o conteúdo realmente vive.',
    ],
    objectives: [
      'Compor componentes com slots nomeados, slot padrão e conteúdo de reserva',
      'Explicar a distribuição: o conteúdo continua no light DOM e é apenas exibido no slot',
      'Estilizar conteúdo distribuído com `::slotted` e partes internas com `::part`, conhecendo os limites de cada um',
      'Desenvolver um componente que reage a `slotchange` para adaptar a própria estrutura',
    ],
    priorKnowledge: [
      'Shadow DOM, `:host` e `::part` (aula 4.3).',
      'O elemento `<template>` (aula 4.1).',
    ],
    body: [
      { type: 'heading', text: 'Slots nomeados e slot padrão' },
      {
        type: 'code',
        sample: html(`
          <!-- Estrutura interna do componente (shadow root) -->
          <article>
            <header><slot name="titulo">Sem título</slot></header>
            <div class="corpo"><slot></slot></div>
            <footer><slot name="acoes"></slot></footer>
          </article>

          <!-- Uso na página -->
          <cartao-curso>
            <h3 slot="titulo"><a href="/cursos/html-avancado">HTML Avançado</a></h3>
            <p>Acessibilidade, performance e Web Components.</p>
            <ul><li>24 aulas</li><li>2 projetos</li></ul>
            <button slot="acoes" type="button">Começar</button>
          </cartao-curso>
        `),
        explanation: [
          'Filhos com `slot="titulo"` vão para `<slot name="titulo">`; os filhos sem atributo `slot` vão para o slot sem nome (o **slot padrão**).',
          'O conteúdo dentro do `<slot>` ("Sem título") é o **conteúdo de reserva**, exibido quando a página não fornece nada para aquele slot.',
          'Só os **filhos diretos** do hospedeiro podem ser atribuídos a slots; um elemento mais profundo vai junto com o seu ancestral.',
        ],
      },
      { type: 'heading', text: 'Onde o conteúdo vive' },
      {
        type: 'list',
        items: [
          'O conteúdo distribuído **continua no light DOM**: ele é exibido na posição do slot, mas pertence à página. `document.querySelector("h3")` o encontra, e o CSS da página o estiliza normalmente.',
          'A árvore de acessibilidade segue a ordem renderizada: o leitor de tela lê o título, o corpo e as ações na ordem dos slots dentro do componente, e não na ordem em que a página escreveu os filhos.',
          'A mesma diferença vale para o foco: a ordem do `Tab` segue a árvore renderizada. Reordenar slots altera a ordem de leitura e de foco, com os cuidados da aula 1.2.',
          'Como o conteúdo pertence à página, referências por `id` entre o conteúdo distribuído e o resto da página funcionam normalmente.',
        ],
      },
      { type: 'heading', text: 'Estilizando com `::slotted` e `::part`' },
      {
        type: 'code',
        sample: html(`
          <style>
            /* dentro da shadow root */
            ::slotted([slot='titulo']) { margin: 0; font-size: 1.25rem; }
            ::slotted(p) { color: #475569; }
            ::slotted(p a) { /* não funciona: ::slotted aceita só um seletor composto */ }
          </style>
        `),
        explanation: [
          '`::slotted(seletor)` estiliza, de dentro do componente, os elementos distribuídos que correspondem ao seletor. Só alcança os elementos de **nível superior** atribuídos ao slot, e não os descendentes deles.',
          'Os estilos da página têm prioridade sobre `::slotted`: o componente oferece um padrão, e a página decide o resto.',
          'Para a estrutura interna (o `<article>`, o `<footer>`), use `part` e `::part`, como na aula 4.3.',
        ],
      },
      {
        type: 'example',
        title: 'Cartão que esconde o rodapé vazio',
        text: 'Cole no laboratório (HTML). O segundo cartão não tem ações; o componente percebe e esconde o rodapé.',
        sample: html(`
          <template id="modelo-cartao">
            <style>
              :host { display: block; border: 1px solid #cbd5e1; border-radius: 8px; padding: 1rem; margin-block: 0.75rem; }
              footer { border-top: 1px solid #e2e8f0; margin-top: 0.75rem; padding-top: 0.75rem; }
              footer[hidden] { display: none; }
              ::slotted([slot='titulo']) { margin: 0 0 0.5rem; }
            </style>
            <article part="cartao">
              <slot name="titulo"><strong>Sem título</strong></slot>
              <slot></slot>
              <footer part="rodape"><slot name="acoes"></slot></footer>
            </article>
          </template>

          <cartao-curso>
            <h3 slot="titulo">HTML Avançado</h3>
            <p>Acessibilidade, performance e Web Components.</p>
            <button slot="acoes" type="button">Começar</button>
          </cartao-curso>

          <cartao-curso>
            <p>Um cartão sem título nem ações.</p>
          </cartao-curso>

          <script>
            customElements.define('cartao-curso', class extends HTMLElement {
              constructor() {
                super();
                const raiz = this.attachShadow({ mode: 'open' });
                raiz.append(document.getElementById('modelo-cartao').content.cloneNode(true));
                const slotAcoes = raiz.querySelector('slot[name="acoes"]');
                const rodape = raiz.querySelector('footer');
                const atualizar = () => {
                  const atribuidos = slotAcoes.assignedElements();
                  rodape.hidden = atribuidos.length === 0;
                  console.log('cartão com', atribuidos.length, 'ação(ões); rodapé escondido:', rodape.hidden);
                };
                slotAcoes.addEventListener('slotchange', atualizar);
                atualizar();
              }
            });

            setTimeout(() => {
              const botao = document.createElement('button');
              botao.slot = 'acoes';
              botao.textContent = 'Ver detalhes';
              document.querySelectorAll('cartao-curso')[1].append(botao);
            }, 500);
          </script>
        `),
        explanation: [
          'O template da aula 4.1 vira o conteúdo da shadow root: a marcação do componente fica no HTML.',
          '`assignedElements()` lista os elementos distribuídos em um slot; `slotchange` dispara quando essa lista muda.',
          'Ao carregar, o segundo cartão mostra "Sem título" (reserva) e esconde o rodapé. Meio segundo depois, a página acrescenta um botão: `slotchange` dispara e o rodapé aparece.',
        ],
      },
      {
        type: 'comparison',
        title: 'Componente de cartão de curso',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <cartao-curso titulo="HTML Avançado" descricao="Acessibilidade, performance..."
                            botao="Começar" link="/cursos/html-avancado"></cartao-curso>
            `),
            comment:
              'Tudo por atributo: só texto simples. Um título com link, uma lista no corpo ou duas ações exigem novos atributos e novas versões do componente, e a semântica (qual título, qual nível) fica decidida dentro dele.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <cartao-curso>
                <h3>HTML Avançado</h3>
                <p>Acessibilidade, performance e Web Components.</p>
                <a href="/cursos/html-avancado">Começar</a>
              </cartao-curso>
              <!-- componente com um único <slot></slot> -->
            `),
            comment:
              'A página fornece a marcação e escolhe o nível do título. Mas, com um único slot, o componente não pode posicionar as partes: o rodapé de ações e a separação visual dependem da ordem em que a página escreveu.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <cartao-curso>
                <h3 slot="titulo"><a href="/cursos/html-avancado">HTML Avançado</a></h3>
                <p>Acessibilidade, performance e Web Components.</p>
                <button slot="acoes" type="button">Salvar para depois</button>
              </cartao-curso>
              <!-- componente com slots "titulo", padrão e "acoes",
                   reserva para o título e rodapé escondido sem ações -->
            `),
            comment:
              'A página controla o conteúdo e a semântica; o componente controla o layout e as regras (rodapé só com ações, reserva para o título). Cada um decide o que lhe cabe.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Componente de aviso com ícone e ações',
        text: 'Faça no laboratório, partindo do exemplo do cartão.',
        steps: [
          'Crie `<aviso-pagina>` com os slots `icone` (reserva: "ℹ️"), o slot padrão para a mensagem e `acoes`.',
          'Exponha a borda com `part="caixa"` e estilize-a de fora com `aviso-pagina::part(caixa)`.',
          'Use `::slotted(a)` para dar peso 600 aos links distribuídos na mensagem e verifique se um link dentro de um `<p>` distribuído é afetado.',
          'Registre no console, com `slotchange`, quantos elementos estão no slot de ações a cada mudança.',
        ],
        expected:
          'Sem ícone fornecido, aparece a reserva "ℹ️". A borda pode ser estilizada pela página com `::part(caixa)`. `::slotted(a)` afeta um link distribuído diretamente, mas não um link dentro de um `<p>` distribuído (que não é de nível superior). O console registra a quantidade de ações a cada mudança do slot.',
        hint: 'Para estilizar o link dentro do parágrafo, a regra precisa estar na folha de estilo da página: o conteúdo distribuído pertence ao light DOM.',
      },
    ],
    mistakes: [
      {
        title: 'Esperar que `::slotted` alcance descendentes',
        description:
          '`::slotted(p a)` não funciona: apenas os elementos de nível superior distribuídos podem ser selecionados.',
      },
      {
        title: 'Atributo `slot` em um elemento que não é filho direto',
        description:
          'Só filhos diretos do hospedeiro são atribuídos a slots; o atributo em um neto é ignorado.',
      },
      {
        title: 'Reordenar visualmente sem pensar na leitura',
        description:
          'A ordem dos slots dentro do componente define a ordem de leitura e de foco. Mantenha-a coerente com a ordem visual.',
      },
    ],
    reflection: [
      {
        question: 'Por que o conteúdo distribuído continua pertencendo ao light DOM?',
        answer:
          'Porque ele é da página: ela o escreveu, o estiliza e o acessa. O slot só define onde ele aparece. Isso preserva a semântica, as referências por `id` e o controle do autor sobre o próprio conteúdo.',
      },
      {
        question: 'Quando um atributo é melhor do que um slot?',
        answer:
          'Para configurações simples, que não são conteúdo, como um número, um estado ou uma variante (`variante="alerta"`). Quando o valor é conteúdo que pode precisar de marcação (títulos, links, listas), um slot é mais flexível.',
      },
    ],
    summary: [
      'Slots exibem o conteúdo da página em pontos definidos do componente.',
      'Slots nomeados recebem filhos com `slot="nome"`; o slot padrão recebe os demais.',
      'O conteúdo de reserva aparece quando nenhum conteúdo é fornecido.',
      'O conteúdo distribuído continua no light DOM; `::slotted` alcança só o nível superior.',
      '`slotchange` e `assignedElements()` permitem adaptar o componente ao conteúdo recebido.',
    ],
    glossary: [
      {
        term: '`<slot>`',
        definition:
          'Ponto de inserção, dentro da shadow root, para o conteúdo fornecido pela página.',
      },
      {
        term: 'Conteúdo de reserva',
        definition: 'Conteúdo do próprio `<slot>`, exibido quando nada é distribuído a ele.',
      },
      {
        term: '`::slotted`',
        definition: 'Pseudoelemento que estiliza, de dentro, os elementos distribuídos em um slot.',
      },
      {
        term: '`slotchange`',
        definition: 'Evento disparado quando os elementos atribuídos a um slot mudam.',
      },
    ],
    nextStep:
      'Com templates, Custom Elements, Shadow DOM e slots, você tem as peças. A última aula do módulo discute quando vale a pena usá-las.',
    selfCheck: [
      {
        question: 'Para qual slot vão os filhos sem atributo `slot`?',
        answer: 'Para o slot padrão (sem `name`).',
      },
      {
        question: '`document.querySelector` encontra um elemento distribuído em um slot?',
        answer: 'Sim; ele continua no light DOM.',
      },
      {
        question: 'Que método lista os elementos atribuídos a um slot?',
        answer: '`slot.assignedElements()`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '<slot>: The Web Component Slot element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/slot`,
      },
      {
        title: 'Using templates and slots',
        source: 'MDN Web Docs (em inglês)',
        url: `${WC}/Using_templates_and_slots`,
      },
      {
        title: '::slotted()',
        source: 'MDN Web Docs (em inglês)',
        url: `${SEL}/::slotted`,
      },
    ],
  },

  'quando-usar-web-components': {
    introduction: [
      'Depois de quatro aulas construindo componentes, é natural querer transformar tudo em Custom Element. Mas cada componente tem custos: JavaScript que precisa carregar antes de o elemento funcionar, acessibilidade que o HTML nativo daria de graça e precisa ser reconstruída, testes, documentação e manutenção.',
      'Nesta aula você vai avaliar quando Web Components são a escolha certa em comparação com elementos nativos, HTML com CSS e bibliotecas de componentes, usando critérios explícitos. É a decisão que fecha o módulo e orienta o projeto "Biblioteca de componentes nativos".',
    ],
    objectives: [
      'Avaliar quando Web Components são adequados em comparação com elementos nativos, HTML com CSS e bibliotecas',
      'Aplicar critérios explícitos de decisão: reutilização entre tecnologias, encapsulamento, dependência de JavaScript e acessibilidade',
      'Analisar os custos de um Custom Element interativo: papel, teclado, foco e comportamento sem script',
      'Planejar a migração de um componente existente para a solução mais simples que atende aos requisitos',
    ],
    priorKnowledge: [
      'Templates, Custom Elements, Shadow DOM e slots (aulas 4.1 a 4.4).',
      'Elementos interativos nativos (módulo 3).',
      'Composição ou herança (JavaScript Avançado, aula 2.5).',
    ],
    body: [
      { type: 'heading', text: 'A escada de soluções' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Um elemento nativo resolve?** `<details>`, `<dialog>`, `popover`, `<input type="date">`, `<progress>`. Se sim, use-o: acessibilidade, teclado e comportamento sem script vêm prontos.',
          '**HTML e CSS com uma convenção de classes resolvem?** Um cartão sem comportamento, uma etiqueta, um layout. Componentes visuais estáticos raramente precisam de JavaScript.',
          '**É preciso comportamento reutilizável?** Então um Custom Element faz sentido, de preferência **aprimorando** HTML que já funciona (aula 5.3).',
          '**É preciso isolar estilos?** Acrescente Shadow DOM, sabendo das consequências para rótulos, ARIA e formulários (aulas 4.3 e 5.4).',
          '**A aplicação inteira é construída com uma biblioteca** (Angular, React, Vue)? Os componentes da própria biblioteca integram melhor com o seu estado e as suas ferramentas; Web Components brilham quando o mesmo componente precisa funcionar em **várias** tecnologias.',
        ],
      },
      { type: 'heading', text: 'Onde Web Components se destacam' },
      {
        type: 'list',
        items: [
          '**Sistemas de design compartilhados** entre equipes que usam bibliotecas diferentes: o mesmo `<botao-marca>` funciona em todas, porque é um elemento HTML.',
          '**Widgets incorporados em páginas de terceiros**: um mapa, um player, um formulário de pagamento que precisa funcionar em qualquer site, sem conflitos de CSS.',
          '**Aprimorar HTML de servidor** com comportamento pontual, como formatar datas relativas (`<data-relativa>`) ou copiar texto, sem adotar uma biblioteca inteira.',
          '**Longevidade**: componentes baseados em padrões do navegador não dependem do ciclo de versões de uma biblioteca.',
        ],
      },
      { type: 'heading', text: 'O custo escondido: acessibilidade interativa' },
      {
        type: 'code',
        sample: js(`
          // Um "botão" personalizado precisa recriar o que <button> já tem:
          class BotaoMarca extends HTMLElement {
            connectedCallback() {
              if (!this.hasAttribute('role')) this.setAttribute('role', 'button');
              if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
              this.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') this.click();
                if (e.key === ' ') e.preventDefault();
              });
              this.addEventListener('keyup', (e) => {
                if (e.key === ' ') this.click();
              });
            }
            // ... e ainda: estado desativado, envio de formulário, foco visível,
            //     ativação por comando de voz, modo de cores forçadas...
          }
        `),
        explanation: [
          'Cada linha reimplementa algo que o `<button>` nativo já faz, e a lista nunca fica completa: um `<button>` envia formulários, respeita `disabled`, participa de `popovertarget` e `commandfor`.',
          'A alternativa mais robusta é **envolver** o nativo: `<botao-marca>` contendo um `<button>` (no light DOM, por slot, ou na shadow root com `delegatesFocus`).',
          'Customized built-ins (`<button is="botao-marca">`) estenderiam o próprio `<button>`, mas não estão no Baseline: a MDN registra que o Safari não pretende implementá-los.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Um Custom Element só funciona depois que o seu JavaScript carrega. Antes disso, ele é um elemento desconhecido, sem estilo nem comportamento. Componentes essenciais (navegação, formulários, conteúdo principal) devem ter um HTML de base útil, e o JavaScript deve aprimorá-lo, e não substituí-lo (aula 5.3).',
      },
      { type: 'heading', text: 'Um roteiro de decisão' },
      {
        type: 'code',
        sample: html(`
          <!--
          Componente: ____________________
          1. Existe elemento nativo com essa semântica e comportamento?        sim → use o nativo
          2. Tem comportamento (JS) ou é só visual?                           só visual → HTML + CSS
          3. Vai ser usado em mais de uma tecnologia ou fora do seu controle? sim → forte candidato
          4. Precisa de isolamento de estilos?                                sim → Shadow DOM
          5. Funciona (ou degrada bem) antes de o JS carregar?                não → reveja o desenho
          6. Quem mantém, testa e documenta?                                  ninguém → não crie
          -->
        `),
        explanation: [
          'O roteiro torna a decisão explícita e revisável: a equipe discute respostas, e não gostos.',
          'A pergunta 5 evita o erro mais comum: componentes que deixam a página vazia quando o script falha ou demora.',
          'A pergunta 6 lembra que um componente compartilhado é um produto, com versões, documentação e usuários internos.',
        ],
      },
      {
        type: 'comparison',
        title: 'Uma equipe precisa de "abas" para a página de detalhes do curso',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <abas-curso>
                <div class="aba" onclick="mostrar(1)">Conteúdo</div>
                <div class="aba" onclick="mostrar(2)">Projetos</div>
              </abas-curso>
              <!-- Custom Element que só existe após o JS, sem papéis, setas ou foco -->
            `),
            comment:
              'Um Custom Element que recria abas sem o padrão de teclado e sem papéis, e que deixa o conteúdo inacessível até o script carregar. Tem todos os custos de um componente e nenhum dos benefícios do nativo.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <abas-curso>
                <div role="tablist" aria-label="Seções do curso">
                  <button role="tab" aria-selected="true" aria-controls="p1" id="t1">Conteúdo</button>
                  <button role="tab" aria-selected="false" aria-controls="p2" id="t2" tabindex="-1">Projetos</button>
                </div>
                <div role="tabpanel" id="p1" aria-labelledby="t1">...</div>
                <div role="tabpanel" id="p2" aria-labelledby="t2" hidden>...</div>
              </abas-curso>
            `),
            comment:
              'O padrão de abas do ARIA Authoring Practices Guide, com tabindex itinerante (aula 1.2), dentro de um Custom Element que implementa o teclado. Acessível, mas sem JavaScript o segundo painel fica escondido para sempre.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <abas-curso>
                <section id="conteudo"><h2>Conteúdo</h2>...</section>
                <section id="projetos"><h2>Projetos</h2>...</section>
              </abas-curso>
              <!-- Sem JS: duas seções com títulos, legíveis e navegáveis.
                   Com JS: o componente gera a tablist a partir dos <h2>,
                   aplica os papéis e o teclado e esconde os painéis inativos. -->
            `),
            comment:
              'O HTML de base é conteúdo completo e semântico; o componente aprimora. Se o script falhar, nada se perde. E, antes de tudo, a equipe deveria perguntar se as duas seções não ficariam melhores visíveis, sem abas.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Decidindo a solução para cinco componentes',
        text: 'Aplique o roteiro de decisão da aula. Não é preciso escrever código.',
        steps: [
          'Analise: (a) um acordeão de perguntas frequentes; (b) uma etiqueta colorida "Novo"; (c) um seletor de datas com feriados destacados, usado por três aplicações em tecnologias diferentes; (d) uma janela de confirmação; (e) um botão "Copiar código" em blocos de código de um blog estático.',
          'Para cada um, responda às seis perguntas do roteiro.',
          'Indique a solução (nativo, HTML + CSS, Custom Element com ou sem Shadow DOM, componente da biblioteca) e justifique em uma frase.',
          'Para os que virarem Custom Element, descreva o HTML de base que funciona antes do JavaScript.',
        ],
        expected:
          '(a) `<details>` com `name`: nativo. (b) HTML + CSS: sem comportamento. (c) Custom Element com Shadow DOM: usado em várias tecnologias e precisa de isolamento; o HTML de base é um `<input type="date">` que o componente aprimora. (d) `<dialog>` com `showModal()`: nativo. (e) Custom Element leve, sem Shadow DOM, que acrescenta um `<button>` a cada bloco `<pre>`; sem JS, o código continua legível e selecionável.',
        hint: 'Comece sempre pela pergunta 1. Muitas vezes a resposta para no primeiro degrau.',
      },
    ],
    mistakes: [
      {
        title: 'Recriar elementos nativos',
        description:
          'Botões, links e campos personalizados que não estendem nem envolvem o nativo perdem teclado, formulários e acessibilidade.',
      },
      {
        title: 'Componentes essenciais que dependem do JavaScript',
        description:
          'Sem script, ou enquanto ele carrega, o elemento personalizado não faz nada. Ofereça um HTML de base útil.',
      },
      {
        title: 'Shadow DOM por padrão',
        description:
          'O isolamento tem custos (rótulos, ARIA, formulários, estilização). Use quando houver risco real de conflito de estilos.',
      },
    ],
    reflection: [
      {
        question:
          'Por que Web Components são especialmente úteis em sistemas de design usados por várias equipes?',
        answer:
          'Porque um Custom Element é um elemento HTML: funciona em qualquer biblioteca ou sem nenhuma. A equipe do sistema de design mantém uma única implementação, em vez de uma versão para cada tecnologia.',
      },
      {
        question:
          'O que se perde ao trocar um `<button>` nativo por um Custom Element que imita um botão?',
        answer:
          'Tudo o que o navegador implementa e evolui: foco, teclado, envio de formulários, `disabled`, integração com `popovertarget` e `commandfor`, modos de alto contraste e o suporte de tecnologias assistivas. Cada item precisa ser reimplementado e mantido.',
      },
    ],
    summary: [
      'Siga a escada: nativo, HTML e CSS, Custom Element, Shadow DOM, componente de biblioteca.',
      'Web Components se destacam em sistemas de design compartilhados, widgets incorporados e aprimoramento de HTML.',
      'Componentes interativos personalizados precisam recriar papel, teclado e foco; envolver o nativo é mais robusto.',
      'Componentes essenciais devem funcionar, ou degradar bem, antes de o JavaScript carregar.',
    ],
    glossary: [
      {
        term: 'Web Components',
        definition:
          'Conjunto de padrões (Custom Elements, Shadow DOM, templates e slots) para criar componentes reutilizáveis.',
      },
      {
        term: 'Sistema de design',
        definition:
          'Conjunto de componentes, padrões e diretrizes compartilhados por produtos de uma organização.',
      },
      {
        term: 'Customized built-in',
        definition:
          'Custom Element que estende um elemento nativo com `is`; não está disponível em todos os navegadores.',
      },
    ],
    nextStep:
      'O módulo 5 trata de robustez: segurança de conteúdo (CSP e SRI), internacionalização, aprimoramento progressivo e controles de formulário personalizados com ElementInternals.',
    selfCheck: [
      {
        question: 'Qual é o primeiro degrau da escada de soluções?',
        answer: 'Verificar se um elemento nativo resolve o problema.',
      },
      {
        question: 'Por que customized built-ins não são uma solução geral?',
        answer:
          'Porque não estão disponíveis em todos os navegadores; o Safari não pretende implementá-los.',
      },
      {
        question: 'O que acontece com um Custom Element antes de o JavaScript carregar?',
        answer: 'Ele é um elemento desconhecido, sem comportamento.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Web Components',
        source: 'MDN Web Docs (em inglês)',
        url: WC,
      },
      {
        title: 'Custom element best practices',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/custom-elements-best-practices',
      },
      {
        title: 'Tabs Pattern',
        source: 'W3C ARIA Authoring Practices Guide (em inglês)',
        url: 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/',
      },
    ],
  },
};
