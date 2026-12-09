import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN } from './helpers';

// JavaScript Intermediário — Módulo 3: Eventos e persistência local

export const MODULE_3: CourseLessonContent = {
  'addeventlistener-e-o-objeto-de-evento': {
    introduction: [
      'No JavaScript Básico (aula 5.4) você registrou ouvintes com `addEventListener` e usou `event.target` e `preventDefault`. Esta aula aprofunda o que acontece quando um evento é disparado: quem é o alvo, quem está ouvindo, como remover um ouvinte e quais opções mudam o comportamento do registro.',
    ],
    objectives: [
      'Diferenciar `event.target` de `event.currentTarget` e prever o valor de cada um',
      'Usar `removeEventListener` com referências nomeadas para remover ouvintes',
      'Configurar ouvintes com as opções `once`, `passive` e `signal`',
      'Explicar por que atributos como `onclick` no HTML são evitados',
    ],
    priorKnowledge: [
      '`addEventListener`, eventos comuns e `preventDefault` (JavaScript Básico, aula 5.4).',
      'Seleção com `closest` (aula 2.2).',
    ],
    body: [
      { type: 'heading', text: '`target` e `currentTarget`' },
      {
        type: 'code',
        sample: html(`
          <button type="button" id="curtir">
            <svg aria-hidden="true" width="16" height="16"><circle cx="8" cy="8" r="6"/></svg>
            <span>Curtir</span>
          </button>
          <script>
            document.querySelector('#curtir').addEventListener('click', (event) => {
              console.log('target:', event.target.tagName);
              console.log('currentTarget:', event.currentTarget.tagName);
            });
          </script>
        `),
        explanation: [
          '`target` é o elemento onde o evento **começou**: ao clicar no texto, é o `span`; no ícone, pode ser o `circle`.',
          '`currentTarget` é o elemento **cujo ouvinte está rodando**: sempre o `button`.',
          'Use `currentTarget` (ou a própria variável do elemento) quando quiser o elemento em que registrou o ouvinte. Use `target` quando quiser saber onde exatamente a pessoa clicou, como na delegação (aula 3.4).',
          'Em funções de seta, `this` não aponta para o elemento; prefira sempre `event.currentTarget`.',
        ],
      },
      { type: 'heading', text: 'Removendo ouvintes' },
      {
        type: 'code',
        sample: js(`
          function aoRolar() {
            console.log('rolou');
          }
          window.addEventListener('scroll', aoRolar);
          window.removeEventListener('scroll', aoRolar); // funciona: mesma função

          window.addEventListener('scroll', () => console.log('rolou'));
          window.removeEventListener('scroll', () => console.log('rolou')); // não remove nada
        `),
        explanation: [
          '`removeEventListener` precisa receber **a mesma função** (a mesma referência), não uma função igual. Duas funções de seta com o mesmo código são objetos diferentes.',
          'Por isso, ouvintes que precisam ser removidos devem ter nome ou estar guardados em uma variável.',
        ],
      },
      { type: 'heading', text: 'Opções do registro' },
      {
        type: 'code',
        sample: js(`
          botaoAceitar.addEventListener('click', aceitarTermos, { once: true });

          window.addEventListener('scroll', atualizarBarra, { passive: true });

          const controle = new AbortController();
          campo.addEventListener('input', validar, { signal: controle.signal });
          campo.addEventListener('blur', validar, { signal: controle.signal });
          // mais tarde, remove os dois de uma vez:
          controle.abort();
        `),
        explanation: [
          '`once: true`: o ouvinte é removido automaticamente depois da primeira execução.',
          '`passive: true`: promete que o ouvinte não vai chamar `preventDefault`, o que permite ao navegador rolar a página sem esperar o script. Útil em `scroll`, `touchmove` e `wheel`.',
          '`signal`: liga o ouvinte a um `AbortController`; `abort()` remove todos os ouvintes ligados a ele, sem precisar guardar cada função.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Por que não `onclick` no HTML',
        text: 'Atributos como `onclick="salvar()"` misturam comportamento e estrutura, exigem funções globais, só permitem um ouvinte por evento e são bloqueados por políticas de segurança de conteúdo (CSP) mais rígidas, comuns em sites profissionais. `addEventListener` não tem nenhum desses problemas.',
      },
      {
        type: 'comparison',
        title: 'Botão com ícone que mostra o produto escolhido',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              botao.addEventListener('click', (event) => {
                const id = event.target.dataset.produto;
                mostrar(id);
              });
            `),
            comment:
              'Ao clicar no ícone ou no texto do botão, `target` é o filho, que não tem `data-produto`: `id` fica `undefined` em parte dos cliques.',
          },
          {
            verdict: 'correta',
            sample: js(`
              botao.addEventListener('click', (event) => {
                mostrar(event.currentTarget.dataset.produto);
              });
            `),
            comment: 'Sempre lê o atributo do botão, onde quer que o clique tenha acontecido.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function aoEscolherProduto(event) {
                mostrar(event.currentTarget.dataset.produto);
              }
              for (const botao of document.querySelectorAll('[data-produto]')) {
                botao.addEventListener('click', aoEscolherProduto);
              }
            `),
            comment:
              'Uma única função nomeada, reaproveitada por todos os botões e removível com `removeEventListener` se necessário.',
          },
        ],
      },
      {
        type: 'practice',
        title: '`target`, `currentTarget` e remoção',
        steps: [
          'Execute o exemplo e clique em partes diferentes do cartão: no título, no texto e na borda. Anote `target` e `currentTarget` de cada clique.',
          'Faça o botão "Parar de registrar" remover o ouvinte do cartão.',
          'Reescreva o registro com `AbortController` e faça o botão chamar `abort()`.',
          'Registre um ouvinte com `once: true` no botão "Aceitar" e confirme que ele só responde uma vez.',
        ],
        sample: html(`
          <article id="cartao" style="padding:1rem;border:2px solid #94a3b8">
            <h3>Oficina de cerâmica</h3>
            <p>Sábado, 10h</p>
          </article>
          <button type="button" id="parar">Parar de registrar</button>
          <button type="button" id="aceitar">Aceitar</button>
          <script>
            const cartao = document.querySelector('#cartao');
            cartao.addEventListener('click', (event) => {
              console.log('target:', event.target.tagName, '| currentTarget:', event.currentTarget.tagName);
            });
          </script>
        `),
        expected:
          '`currentTarget` é sempre `ARTICLE`; `target` varia (`H3`, `P` ou `ARTICLE`). Depois de "Parar de registrar", os cliques no cartão deixam de aparecer; "Aceitar" mostra a mensagem só no primeiro clique.',
        hint: 'Para remover, a função precisa ter nome ou estar em uma variável.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `target` esperando o elemento do ouvinte',
        description:
          'Com filhos (ícones, `span`s), `target` pode ser um deles. Use `currentTarget`.',
      },
      {
        title: 'Remover com uma função nova',
        description:
          '`removeEventListener` precisa da mesma referência. Guarde a função ou use `signal`.',
      },
      {
        title: '`preventDefault` em ouvinte passivo',
        description:
          'É ignorado, com um aviso no console. Só use `passive` quando não for impedir o padrão.',
      },
    ],
    reflection: [
      {
        question: 'Por que a diferença entre `target` e `currentTarget` causa erros intermitentes?',
        answer:
          'Porque o valor de `target` depende do ponto exato do clique: funciona quando a pessoa clica na área vazia do botão e falha quando clica no ícone. Em testes rápidos, o erro pode nem aparecer.',
      },
      {
        question: 'Em que situação remover ouvintes é importante?',
        answer:
          'Quando partes da interface são criadas e destruídas, ou quando um ouvinte global (`scroll`, `resize`, `keydown` no `document`) só deve valer enquanto um componente existe. Sem remover, ouvintes se acumulam e continuam executando.',
      },
    ],
    summary: [
      '`target` é onde o evento começou; `currentTarget`, onde o ouvinte está registrado.',
      '`removeEventListener` exige a mesma referência de função.',
      '`once`, `passive` e `signal` configuram o ouvinte; `abort()` remove vários de uma vez.',
      'Evite atributos `on...` no HTML.',
    ],
    glossary: [
      {
        term: 'Ouvinte (listener)',
        definition: 'Função registrada para ser executada quando um evento acontece.',
      },
      {
        term: '`currentTarget`',
        definition: 'Elemento cujo ouvinte está sendo executado no momento.',
      },
      {
        term: '`AbortController`',
        definition:
          'Objeto que emite um sinal de cancelamento, usado para remover ouvintes e cancelar requisições.',
      },
    ],
    nextStep:
      'Com o objeto de evento dominado, a próxima aula trata dos eventos de teclado e de ponteiro, com atenção à acessibilidade.',
    selfCheck: [
      {
        question:
          'Ao clicar no `span` dentro de um botão com ouvinte, quais são `target` e `currentTarget`?',
        answer: '`target` é o `span`; `currentTarget` é o botão.',
      },
      {
        question: 'Como fazer um ouvinte executar só uma vez?',
        answer: 'Com a opção `{ once: true }`.',
      },
      {
        question: 'Por que `removeEventListener("click", () => {...})` não remove nada?',
        answer: 'Porque a função passada é um objeto novo, diferente do registrado.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'EventTarget: addEventListener() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/EventTarget/addEventListener`,
      },
      {
        title: 'Event: currentTarget property',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Event/currentTarget`,
      },
      {
        title: 'AbortController',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/AbortController`,
      },
    ],
  },

  'eventos-de-mouse-e-teclado': {
    introduction: [
      'Muita gente não usa mouse: usa teclado, tela de toque, acionadores, comandos de voz ou leitor de tela. Um elemento que só responde ao `mousedown` ou ao `mouseover` exclui essas pessoas. A boa notícia é que o navegador já resolve boa parte do problema se você usar os elementos certos e os eventos certos.',
      'Nesta aula você vai tratar eventos de ponteiro e de teclado, criar atalhos sem atrapalhar quem digita e entender por que `click` é mais inclusivo do que parece.',
    ],
    objectives: [
      'Explicar por que o evento `click` em um `button` atende mouse, toque e teclado',
      'Tratar teclas com `event.key` e modificadores (`ctrlKey`, `shiftKey`, `metaKey`)',
      'Criar atalhos de teclado que não interferem na digitação em campos',
      'Usar eventos de ponteiro (`pointerdown`, `pointermove`) para interações de arrastar',
    ],
    priorKnowledge: [
      'Objeto de evento (aula 3.1).',
      'Elementos interativos nativos (HTML Básico, aula 5.1).',
    ],
    body: [
      { type: 'heading', text: '`click` é mais do que um clique' },
      {
        type: 'paragraph',
        text: 'Em um `button`, o evento `click` dispara com o mouse, com um toque, com Enter ou espaço no teclado e com a ativação por leitores de tela. É por isso que botões de verdade são tão importantes: um `div` com ouvinte de `click` só responde ao mouse e ao toque, não recebe foco e não é anunciado. Para ações, use `button` e `click`; para teclas específicas, `keydown`.',
      },
      { type: 'heading', text: 'Teclado: `key` e modificadores' },
      {
        type: 'code',
        sample: js(`
          document.addEventListener('keydown', (event) => {
            console.log(event.key);   // "a", "A", "Enter", "Escape", "ArrowDown"...
            console.log(event.code);  // "KeyA", "Enter"... (posição física da tecla)

            if (event.key === 'Escape') fecharJanela();
            if ((event.ctrlKey || event.metaKey) && event.key === 's') {
              event.preventDefault();  // impede o "Salvar página" do navegador
              salvarRascunho();
            }
          });
        `),
        explanation: [
          '`key` é o caractere ou o nome da tecla, considerando o layout do teclado. É a escolha certa na maioria dos casos.',
          '`code` é a posição física: no teclado AZERTY francês, a tecla com "A" tem `code` "KeyQ". Use `code` só para jogos e controles por posição.',
          '`keyCode` e `which` são antigos e estão descontinuados.',
          'No macOS, atalhos usam Command (`metaKey`); no Windows e no Linux, Ctrl. Aceitar os dois atende todos.',
          '`keydown` é o evento adequado para atalhos; `keypress` está descontinuado.',
        ],
      },
      { type: 'heading', text: 'Atalhos que não atrapalham' },
      {
        type: 'code',
        sample: js(`
          document.addEventListener('keydown', (event) => {
            const digitando = event.target.closest('input, textarea, select, [contenteditable]');
            if (digitando || event.ctrlKey || event.metaKey || event.altKey) return;

            if (event.key === '/') {
              event.preventDefault();
              document.querySelector('#busca').focus();
            }
          });
        `),
        explanation: [
          'Um atalho de uma tecla só ("/" para buscar) não pode disparar enquanto a pessoa escreve em um campo.',
          'Atalhos de caractere único também atrapalham quem usa comandos de voz, que "digitam" palavras. O critério 2.1.4 das WCAG pede que eles possam ser desativados, remapeados ou só funcionem com o foco em um componente.',
          'Informe os atalhos na interface: atalhos invisíveis não existem para quem não os conhece.',
        ],
      },
      { type: 'heading', text: 'Eventos de ponteiro' },
      {
        type: 'code',
        sample: js(`
          alca.addEventListener('pointerdown', (event) => {
            alca.setPointerCapture(event.pointerId);
          });
          alca.addEventListener('pointermove', (event) => {
            if (!alca.hasPointerCapture(event.pointerId)) return;
            painel.style.width = \`\${event.clientX}px\`;
          });
        `),
        explanation: [
          'Eventos `pointer*` unificam mouse, toque e caneta: o mesmo código atende os três.',
          '`setPointerCapture` faz o elemento continuar recebendo os movimentos mesmo quando o ponteiro sai de cima dele durante o arrasto.',
          'Arrastar não é acessível por teclado. Toda interação de arrastar precisa de uma alternativa (critério 2.5.7 das WCAG 2.2), como botões ou um campo numérico.',
        ],
      },
      {
        type: 'comparison',
        title: 'Cartão de um curso que abre ao ser clicado',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="cartao" onmousedown="abrir(3)">Curso de JavaScript</div>
            `),
            comment:
              'Só funciona com o mouse; não recebe foco, não é anunciado como interativo e dispara ao pressionar, antes de a pessoa poder desistir arrastando o ponteiro para fora.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <div class="cartao" tabindex="0" role="button" data-curso="3">Curso de JavaScript</div>
              <script>
                cartao.addEventListener('click', abrir);
                cartao.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') abrir(e); });
              </script>
            `),
            comment:
              'Agora é focável, anunciado e operável por teclado, mas reproduzindo à mão o que um elemento nativo já faz (e é fácil esquecer um detalhe, como impedir a rolagem do espaço).',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <article class="cartao">
                <h3><a href="/cursos/javascript">Curso de JavaScript</a></h3>
              </article>
            `),
            comment:
              'Como a ação é navegar, um link resolve tudo: foco, Enter, anúncio, abrir em nova aba. Com CSS, toda a área do cartão pode ficar clicável.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Atalhos de uma lista de mensagens',
        steps: [
          'Execute o exemplo e observe no console o `key` e o `code` das teclas pressionadas.',
          'Implemente: "/" leva o foco ao campo de busca; Escape limpa a busca e devolve o foco ao início da lista.',
          'Garanta que "/" funcione normalmente quando o foco estiver dentro do campo (a pessoa pode querer digitar uma barra).',
          'Mostre na interface a lista de atalhos disponíveis.',
        ],
        sample: html(`
          <label>Buscar <input id="busca" type="search"></label>
          <ul id="mensagens" tabindex="-1">
            <li>Reunião às 14h</li><li>Entrega do relatório</li><li>Aniversário da Bia</li>
          </ul>
          <script>
            document.addEventListener('keydown', (event) => {
              console.log('key:', event.key, '| code:', event.code);
            });
          </script>
        `),
        expected:
          'A barra leva o foco à busca quando o foco está fora dela e é digitada normalmente dentro dela; Escape limpa o campo e move o foco para a lista; os atalhos aparecem escritos na página.',
        hint: 'Verifique `event.target.closest("input")` antes de tratar a barra.',
      },
    ],
    mistakes: [
      {
        title: '`div` clicável',
        description:
          'Não recebe foco nem responde ao teclado. Use `button` para ações e `a` para navegação.',
      },
      {
        title: '`keyCode` e `keypress`',
        description: 'São descontinuados. Use `keydown` e `event.key`.',
      },
      {
        title: 'Atalhos que disparam durante a digitação',
        description: 'Verifique se o foco está em um campo antes de tratar teclas de caractere.',
      },
    ],
    reflection: [
      {
        question:
          'Por que usar o elemento nativo é, quase sempre, melhor do que tratar o teclado à mão?',
        answer:
          'Porque o elemento nativo já tem foco, ativação por Enter e espaço, anúncio correto, comportamento em leitores de tela e em comandos de voz. Reproduzir tudo isso exige ARIA e vários ouvintes, e qualquer esquecimento exclui alguém.',
      },
      {
        question: 'Que pessoas podem ser prejudicadas por atalhos de uma tecla?',
        answer:
          'Quem usa comandos de voz (que digitam palavras e podem disparar atalhos sem querer) e quem tem tremores e pressiona teclas por acidente. Por isso é preciso poder desativá-los ou restringi-los ao foco em um componente.',
      },
    ],
    summary: [
      '`click` em `button` atende mouse, toque, teclado e tecnologias assistivas.',
      'Use `keydown` com `event.key`; aceite `ctrlKey` e `metaKey` em atalhos.',
      'Atalhos de uma tecla não devem disparar durante a digitação.',
      'Eventos `pointer*` unificam mouse, toque e caneta; arrastar precisa de alternativa.',
    ],
    glossary: [
      {
        term: '`event.key`',
        definition: 'Valor da tecla pressionada, considerando o layout do teclado.',
      },
      {
        term: 'Tecla modificadora',
        definition: 'Ctrl, Shift, Alt ou Command, combinadas com outras teclas em atalhos.',
      },
      {
        term: 'Evento de ponteiro',
        definition: 'Evento que representa mouse, toque ou caneta de forma unificada.',
      },
    ],
    nextStep:
      'Formulários concentram boa parte dos eventos de uma aplicação. A próxima aula trata de `submit`, `input` e da validação no momento certo.',
    selfCheck: [
      {
        question: 'Qual propriedade usar para detectar a tecla Escape?',
        answer: '`event.key === "Escape"`.',
      },
      {
        question: 'Um `button` com ouvinte de `click` responde à tecla Enter?',
        answer: 'Sim; Enter e espaço disparam `click` em botões.',
      },
      {
        question: 'Por que `setPointerCapture` é útil ao arrastar?',
        answer:
          'Porque o elemento continua recebendo os movimentos mesmo quando o ponteiro sai de cima dele.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'KeyboardEvent: key property',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/KeyboardEvent/key`,
      },
      {
        title: 'Pointer events',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Pointer_events`,
      },
      {
        title: 'Understanding Success Criterion 2.1.4: Character Key Shortcuts',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html',
      },
    ],
  },

  'formularios-submit-input-e-validacao': {
    introduction: [
      'No JavaScript Básico (aula 5.5) você validou formulários no `submit`, combinando a validação nativa com regras próprias. Em formulários maiores, surgem novas perguntas: como ler todos os campos de uma vez? Quando mostrar o erro: a cada tecla, ao sair do campo ou só no envio? Como dar uma mensagem própria e ainda aproveitar a validação do navegador?',
    ],
    objectives: [
      'Ler os dados de um formulário com `FormData` e `Object.fromEntries`',
      'Diferenciar os eventos `input`, `change`, `blur` e `submit` e escolher o momento de validar',
      'Aplicar mensagens próprias com `setCustomValidity` e `reportValidity`',
      'Associar mensagens de erro aos campos com `aria-describedby` e `aria-invalid`',
    ],
    priorKnowledge: [
      'Validação nativa (HTML Intermediário, aula 2.6).',
      'Validação com JavaScript no `submit` (JavaScript Básico, aula 5.5).',
    ],
    body: [
      { type: 'heading', text: 'Lendo todos os campos com `FormData`' },
      {
        type: 'code',
        sample: js(`
          form.addEventListener('submit', (event) => {
            event.preventDefault();
            const dados = new FormData(form);

            const nome = dados.get('nome');                 // um valor
            const interesses = dados.getAll('interesses');  // várias caixas marcadas
            const objeto = Object.fromEntries(dados);       // { nome: ..., email: ... }
            console.log(objeto, interesses);
          });
        `),
        explanation: [
          '`FormData` lê os campos pelo atributo `name`, como o navegador faria ao enviar. Campos sem `name` e desativados ficam de fora.',
          'Os valores são sempre texto (ou arquivos). Converta números com `Number()`.',
          '`Object.fromEntries` guarda só o último valor de nomes repetidos; para caixas de seleção com o mesmo `name`, use `getAll`.',
        ],
      },
      { type: 'heading', text: 'Quando validar' },
      {
        type: 'list',
        items: [
          '`input`: a cada alteração. Bom para contadores de caracteres e para **remover** um erro assim que ele é corrigido. Mostrar erros a cada tecla é ruim: o e-mail fica "inválido" enquanto a pessoa ainda está digitando.',
          '`change`: quando o valor é confirmado (ao sair do campo de texto, ao marcar uma opção).',
          '`blur`: quando o campo perde o foco. Um bom momento para mostrar o primeiro erro de um campo.',
          '`submit`: validação final de tudo. Mova o foco para o primeiro campo com erro.',
        ],
      },
      { type: 'heading', text: 'Mensagens próprias com a validação nativa' },
      {
        type: 'code',
        sample: js(`
          const senha = form.elements.senha;
          const confirmacao = form.elements.confirmacao;

          confirmacao.addEventListener('input', () => {
            const msg = confirmacao.value === senha.value ? '' : 'As senhas não são iguais.';
            confirmacao.setCustomValidity(msg);
          });

          form.addEventListener('submit', (event) => {
            if (!form.checkValidity()) {
              event.preventDefault();
              form.reportValidity(); // mostra a mensagem do primeiro campo inválido
            }
          });
        `),
        explanation: [
          '`setCustomValidity(texto)` marca o campo como inválido com aquela mensagem; com `""`, marca como válido. A regra própria passa a funcionar como as nativas, inclusive com `:user-invalid`.',
          '`checkValidity()` devolve `true` ou `false`; `reportValidity()` também exibe as mensagens.',
          '`form.elements.nome` acessa os campos pelo `name`.',
        ],
      },
      { type: 'heading', text: 'Mensagens na página' },
      {
        type: 'code',
        sample: js(`
          function mostrarErro(campo, mensagem) {
            const erro = document.getElementById(campo.getAttribute('aria-describedby'));
            erro.textContent = mensagem;
            campo.setAttribute('aria-invalid', mensagem ? 'true' : 'false');
          }
          campo.addEventListener('blur', () => mostrarErro(campo, campo.validationMessage));
          campo.addEventListener('input', () => {
            if (campo.validity.valid) mostrarErro(campo, '');
          });
        `),
        explanation: [
          'A mensagem fica em um elemento ligado ao campo por `aria-describedby`; o leitor de tela a anuncia ao focar o campo.',
          '`aria-invalid="true"` faz o leitor de tela anunciar o campo como inválido.',
          '`validationMessage` traz a mensagem do navegador (ou a definida com `setCustomValidity`), e `validity` diz qual regra falhou (`valueMissing`, `typeMismatch`, `tooShort`...).',
          'Para que o navegador não mostre os balões próprios, acrescente `novalidate` ao `form`: as regras continuam valendo para `checkValidity`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Validação de um campo de e-mail',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              email.addEventListener('input', () => {
                if (!email.value.includes('@')) alert('E-mail inválido!');
              });
            `),
            comment:
              'Um alerta a cada tecla, antes de a pessoa terminar de digitar, com uma regra mais fraca que a nativa do `type="email"`.',
          },
          {
            verdict: 'correta',
            sample: js(`
              form.addEventListener('submit', (event) => {
                if (!email.checkValidity()) {
                  event.preventDefault();
                  erroEmail.textContent = email.validationMessage;
                }
              });
            `),
            comment:
              'Aproveita a validação nativa e mostra a mensagem na página, mas só no envio, e a mensagem continua lá mesmo depois de corrigida.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              email.addEventListener('blur', () => mostrarErro(email, email.validationMessage));
              email.addEventListener('input', () => {
                if (email.validity.valid) mostrarErro(email, '');
              });
              form.addEventListener('submit', (event) => {
                if (!form.checkValidity()) {
                  event.preventDefault();
                  form.querySelector(':invalid')?.focus();
                }
              });
            `),
            comment:
              'O erro aparece ao sair do campo, desaparece assim que corrigido, e o envio leva o foco ao primeiro campo com problema. A mensagem é associada ao campo (`aria-describedby`).',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Cadastro com confirmação de senha',
        steps: [
          'Leia os dados no `submit` com `FormData` e mostre o objeto no console (sem a senha).',
          'Faça a confirmação de senha usar `setCustomValidity`.',
          'Mostre as mensagens de erro nos elementos `.erro`, ao sair de cada campo, e remova-as assim que o campo ficar válido.',
          'No envio inválido, mova o foco para o primeiro campo com erro.',
        ],
        sample: html(`
          <form id="cadastro" novalidate>
            <p><label for="nome">Nome</label> <input id="nome" name="nome" required aria-describedby="erro-nome"> <span class="erro" id="erro-nome"></span></p>
            <p><label for="senha">Senha</label> <input id="senha" name="senha" type="password" minlength="8" required aria-describedby="erro-senha"> <span class="erro" id="erro-senha"></span></p>
            <p><label for="confirmacao">Confirmar senha</label> <input id="confirmacao" name="confirmacao" type="password" required aria-describedby="erro-confirmacao"> <span class="erro" id="erro-confirmacao"></span></p>
            <fieldset><legend>Interesses</legend>
              <label><input type="checkbox" name="interesses" value="front"> Front-end</label>
              <label><input type="checkbox" name="interesses" value="back"> Back-end</label>
            </fieldset>
            <button>Cadastrar</button>
          </form>
          <style>.erro { color: #b91c1c; }</style>
          <script>
            const form = document.querySelector('#cadastro');
          </script>
        `),
        expected:
          'Ao enviar, aparece no console um objeto com nome e a lista de interesses; senhas diferentes impedem o envio com a mensagem "As senhas não são iguais."; os erros aparecem ao sair dos campos e somem ao corrigir.',
        hint: 'Use `dados.getAll("interesses")` para a lista e `delete objeto.senha` antes de exibir.',
      },
    ],
    mistakes: [
      {
        title: 'Mostrar erros a cada tecla',
        description:
          'O campo é marcado como errado antes de a pessoa terminar. Mostre no `blur` e remova no `input`.',
      },
      {
        title: 'Esquecer que `FormData` devolve texto',
        description: 'Some ou compare números só depois de convertê-los.',
      },
      {
        title: 'Esquecer de limpar `setCustomValidity`',
        description:
          'O campo continua inválido para sempre. Passe `""` quando a condição for atendida.',
      },
    ],
    reflection: [
      {
        question:
          'Por que mostrar o erro ao sair do campo e removê-lo ao digitar é um bom equilíbrio?',
        answer:
          'Porque a pessoa não é interrompida enquanto preenche, mas recebe o aviso assim que termina; e, ao corrigir, vê imediatamente que o problema foi resolvido, sem precisar sair do campo de novo.',
      },
      {
        question:
          'Que vantagem `setCustomValidity` traz em relação a uma variável `valido` própria?',
        answer:
          'A regra passa a fazer parte da validação nativa: `checkValidity`, `:user-invalid`, `validationMessage` e o bloqueio do envio funcionam juntos, sem uma segunda lógica paralela.',
      },
    ],
    summary: [
      '`FormData` lê os campos pelo `name`; `getAll` lê valores repetidos.',
      'Valide no `blur`, remova o erro no `input` e confira tudo no `submit`.',
      '`setCustomValidity` integra regras próprias à validação nativa.',
      'Mensagens ligadas por `aria-describedby` e `aria-invalid` são anunciadas.',
    ],
    glossary: [
      {
        term: '`FormData`',
        definition: 'Objeto que reúne os pares nome e valor dos campos de um formulário.',
      },
      {
        term: '`ValidityState`',
        definition: 'Objeto em `campo.validity` que indica quais regras de validação falharam.',
      },
      {
        term: '`novalidate`',
        definition:
          'Atributo que desativa os balões de validação do navegador no envio, mantendo as regras.',
      },
    ],
    nextStep:
      'Formulários com muitos campos e listas com muitos botões levam a muitos ouvintes. A próxima aula mostra como um único ouvinte pode cuidar de todos eles.',
    selfCheck: [
      {
        question: 'Como ler todas as caixas marcadas com `name="interesses"`?',
        answer: 'Com `new FormData(form).getAll("interesses")`.',
      },
      {
        question: 'Como marcar um campo como inválido com uma mensagem própria?',
        answer: 'Com `campo.setCustomValidity("mensagem")`.',
      },
      {
        question: 'Qual evento é adequado para remover o erro assim que o campo é corrigido?',
        answer: '`input`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'FormData',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/FormData`,
      },
      {
        title: 'Constraint validation',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Guides/Constraint_validation`,
      },
      {
        title: 'HTMLInputElement: setCustomValidity() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/HTMLInputElement/setCustomValidity`,
      },
    ],
  },

  'propagacao-e-delegacao-de-eventos': {
    introduction: [
      'Quando você clica em um botão dentro de um item de lista, dentro de uma seção, o clique não acontece só no botão. O evento percorre a árvore: desce do documento até o botão e depois sobe de volta, passando por todos os ancestrais. No JavaScript Básico (aula 5.4) você usou isso para a delegação. Nesta aula você vai entender as fases do percurso e organizar a delegação para listas com várias ações.',
    ],
    objectives: [
      'Explicar as fases de captura, alvo e borbulhamento de um evento',
      'Aplicar delegação com `closest` e atributos `data-action` para várias ações em uma lista',
      'Diferenciar `stopPropagation` de `preventDefault` e avaliar quando usar cada um',
      'Prever a ordem de execução de ouvintes em elementos aninhados',
    ],
    priorKnowledge: [
      'Delegação de eventos (JavaScript Básico, aula 5.4).',
      '`target` e `currentTarget` (aula 3.1).',
    ],
    body: [
      { type: 'heading', text: 'As três fases' },
      {
        type: 'code',
        sample: html(`
          <section id="secao"><ul id="lista"><li><button id="botao">Ok</button></li></ul></section>
          <script>
            for (const id of ['secao', 'lista', 'botao']) {
              const el = document.getElementById(id);
              el.addEventListener('click', () => console.log('borbulhando:', id));
              el.addEventListener('click', () => console.log('capturando:', id), { capture: true });
            }
          </script>
        `),
        explanation: [
          '**Captura**: o evento desce do `window` até o pai do alvo. Ouvintes com `capture: true` rodam nesta fase.',
          '**Alvo**: o evento chega ao elemento clicado.',
          '**Borbulhamento**: o evento sobe de volta até o `window`. É a fase padrão dos ouvintes.',
          'Ao clicar no botão, a ordem é: capturando seção, capturando lista, os ouvintes do botão, borbulhando lista, borbulhando seção.',
          'Quase todos os eventos borbulham. Exceções importantes: `focus` e `blur` (use `focusin` e `focusout`, que borbulham), `mouseenter` e `mouseleave`.',
        ],
      },
      { type: 'heading', text: 'Delegação com várias ações' },
      {
        type: 'code',
        sample: js(`
          const acoes = {
            concluir(id) { /* ... */ },
            editar(id) { /* ... */ },
            remover(id) { /* ... */ },
          };

          lista.addEventListener('click', (event) => {
            const botao = event.target.closest('[data-action]');
            if (!botao || !lista.contains(botao)) return;

            const id = Number(botao.closest('[data-id]').dataset.id);
            acoes[botao.dataset.action]?.(id);
          });
        `),
        explanation: [
          'Um único ouvinte na lista atende todos os botões, inclusive os criados depois (por `render`).',
          '`closest("[data-action]")` encontra o botão mesmo que o clique tenha sido no ícone dentro dele.',
          '`lista.contains(botao)` garante que o botão encontrado está dentro da lista, e não em um ancestral dela.',
          'O objeto `acoes` mapeia o nome da ação para a função, evitando uma sequência de `if`s.',
        ],
      },
      { type: 'heading', text: '`stopPropagation` e `preventDefault`' },
      {
        type: 'list',
        items: [
          '`preventDefault()`: impede o comportamento **padrão do navegador** (seguir o link, enviar o formulário). O evento continua se propagando.',
          '`stopPropagation()`: impede que o evento chegue aos **próximos elementos** do percurso. O comportamento padrão continua.',
          '`stopPropagation` costuma causar mais problemas do que resolve: ouvintes de delegação, de análise de uso ou de fechar menus ao clicar fora deixam de receber o evento. Prefira verificar `event.target` no ouvinte do ancestral.',
        ],
      },
      {
        type: 'comparison',
        title: 'Botões "Concluir" e "Remover" em uma lista que muda',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              for (const botao of document.querySelectorAll('.remover')) {
                botao.addEventListener('click', remover);
              }
              // itens criados depois não têm ouvinte
            `),
            comment:
              'Um ouvinte por botão, e os itens criados depois da execução ficam sem nenhum.',
          },
          {
            verdict: 'correta',
            sample: js(`
              lista.addEventListener('click', (event) => {
                if (event.target.classList.contains('remover')) remover(event);
                if (event.target.classList.contains('concluir')) concluir(event);
              });
            `),
            comment:
              'Delegação funcionando para itens novos, mas `target` falha se o botão tiver um ícone e o código depende de classes de estilo.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              lista.addEventListener('click', (event) => {
                const botao = event.target.closest('[data-action]');
                if (!botao) return;
                const id = Number(botao.closest('[data-id]').dataset.id);
                acoes[botao.dataset.action]?.(id);
              });
            `),
            comment:
              'Funciona com ícones dentro dos botões, independe de classes, identifica o item por `id` e acrescentar uma ação é só uma entrada no objeto `acoes`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Lista de tarefas com delegação',
        steps: [
          'Execute o exemplo e clique no botão "Ok" para ver a ordem das fases no console.',
          'Implemente um único ouvinte na lista de tarefas que trate as ações `concluir` e `remover`.',
          'Acrescente tarefas pelo formulário e confirme que os botões das novas tarefas funcionam sem novos ouvintes.',
          'Explique por que um ouvinte de `focus` na lista não detectaria o foco nos botões, e troque por `focusin` para destacar o item focado.',
        ],
        sample: html(`
          <form id="nova"><label>Tarefa <input name="titulo" required></label> <button>Adicionar</button></form>
          <ul id="tarefas">
            <li data-id="1">Estudar <button type="button" data-action="concluir">✔ <span>Concluir</span></button> <button type="button" data-action="remover">Remover</button></li>
          </ul>
          <script>
            let proximoId = 2;
            document.querySelector('#nova').addEventListener('submit', (e) => {
              e.preventDefault();
              const titulo = new FormData(e.currentTarget).get('titulo');
              const li = document.createElement('li');
              li.dataset.id = String(proximoId++);
              li.append(titulo, ' ');
              for (const [acao, rotulo] of [['concluir', 'Concluir'], ['remover', 'Remover']]) {
                const b = document.createElement('button');
                b.type = 'button'; b.dataset.action = acao; b.textContent = rotulo;
                li.append(b, ' ');
              }
              document.querySelector('#tarefas').append(li);
              e.currentTarget.reset();
            });
          </script>
          <style>.concluida { text-decoration: line-through; } .com-foco { background: #fef9c3; }</style>
        `),
        expected:
          'Um único ouvinte de `click` na lista conclui e remove qualquer tarefa, inclusive as novas, mesmo clicando no `span` dentro do botão; com `focusin` e `focusout`, o item que contém o botão focado fica destacado.',
        hint: '`event.target.closest("[data-action]")` e depois `botao.closest("[data-id]")`.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `event.target` direto na delegação',
        description: 'O alvo pode ser um filho do botão. Use `closest` com o seletor do botão.',
      },
      {
        title: '`stopPropagation` para "resolver" conflitos',
        description:
          'Interrompe outros ouvintes legítimos. Verifique o alvo no ouvinte que deve ignorar o evento.',
      },
      {
        title: 'Delegar `focus` e `blur`',
        description: 'Eles não borbulham. Use `focusin` e `focusout`.',
      },
    ],
    reflection: [
      {
        question: 'Por que a delegação combina bem com o padrão "estado e renderização"?',
        answer:
          'Porque `render` recria os itens a cada mudança, e ouvintes registrados em cada botão se perderiam. Com um ouvinte no contêiner, que não é recriado, os eventos de qualquer item, novo ou antigo, são tratados.',
      },
      {
        question: 'Em que situação a fase de captura é útil?',
        answer:
          'Quando um ancestral precisa agir antes dos descendentes, como registrar a interação para análise ou fechar um menu aberto antes que outro clique seja tratado. É um uso raro no dia a dia.',
      },
    ],
    summary: [
      'Eventos passam por captura, alvo e borbulhamento; ouvintes padrão rodam no borbulhamento.',
      'Delegação: um ouvinte no contêiner, `closest("[data-action]")` e um mapa de ações.',
      '`preventDefault` impede o padrão; `stopPropagation` impede a propagação e deve ser raro.',
      '`focus` e `blur` não borbulham; use `focusin` e `focusout`.',
    ],
    glossary: [
      {
        term: 'Propagação',
        definition: 'Percurso de um evento pela árvore do DOM.',
      },
      {
        term: 'Borbulhamento (bubbling)',
        definition: 'Fase em que o evento sobe do alvo até o documento.',
      },
      {
        term: 'Delegação de eventos',
        definition:
          'Técnica de tratar eventos de vários elementos com um ouvinte em um ancestral comum.',
      },
    ],
    nextStep:
      'A lista de tarefas funciona, mas tudo se perde ao recarregar a página. A próxima aula trata da persistência com `localStorage` e JSON.',
    selfCheck: [
      {
        question:
          'Em que ordem rodam ouvintes de borbulhamento em `section > ul > li > button` ao clicar no botão?',
        answer: 'Botão, `li`, `ul`, `section`.',
      },
      {
        question: 'Qual a diferença entre `preventDefault` e `stopPropagation`?',
        answer:
          'O primeiro impede o comportamento padrão; o segundo impede que o evento chegue aos próximos elementos do percurso.',
      },
      {
        question: 'Por que `focusin` em vez de `focus` na delegação?',
        answer: 'Porque `focus` não borbulha e `focusin` sim.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Event bubbling',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Event_bubbling`,
      },
      {
        title: 'Event: stopPropagation() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Event/stopPropagation`,
      },
      {
        title: 'Element: focusin event',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Element/focusin_event`,
      },
    ],
  },

  'persistencia-com-localstorage-e-json': {
    introduction: [
      'No JavaScript Básico (aula 5.6) você guardou dados com `localStorage` e `JSON.stringify`. Em uma aplicação de verdade, os dados salvos vivem mais que o código: a pessoa volta semanas depois, quando a aplicação já mudou o formato dos dados, ou quando algo corrompeu o que estava salvo. Ler `localStorage` com confiança cega é a causa de muitas telas em branco.',
      'Nesta aula você vai projetar a persistência: nomes de chaves, versão do formato, leitura segura e validação do que foi lido.',
    ],
    objectives: [
      'Projetar a persistência com chaves prefixadas e um número de versão no formato salvo',
      'Ler dados com tratamento de ausência, JSON inválido e formato inesperado',
      'Converter dados de uma versão antiga do formato para a atual',
      'Avaliar o que pode e o que não pode ser guardado no `localStorage`',
    ],
    priorKnowledge: [
      'JSON, `localStorage` e `try...catch` (JavaScript Básico, aula 5.6).',
      'Estado e renderização (aula 2.5).',
    ],
    body: [
      { type: 'heading', text: 'Revisão rápida' },
      {
        type: 'list',
        items: [
          '`localStorage.setItem(chave, texto)` guarda; `getItem(chave)` devolve o texto ou `null`; `removeItem(chave)` apaga.',
          'Só guarda texto: objetos passam por `JSON.stringify` na ida e `JSON.parse` na volta.',
          'Os dados ficam no navegador, por origem (protocolo, domínio e porta), sem prazo de validade, até alguém apagar.',
          'O limite costuma ser de alguns megabytes por origem; ao ultrapassar, `setItem` lança `QuotaExceededError`.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'No laboratório do DevMaster',
        text: 'O laboratório oferece um `localStorage` simulado: o que você salvar fica guardado para a próxima execução, e a barra abaixo da visualização mostra quantas chaves existem e permite apagá-las. Os dados ficam só no laboratório e não se misturam com os do DevMaster.',
      },
      { type: 'heading', text: 'Um módulo de persistência' },
      {
        type: 'code',
        sample: js(`
          const CHAVE = 'planejador:dados';
          const VERSAO = 2;

          function salvar(estado) {
            const pacote = { versao: VERSAO, tarefas: estado.tarefas };
            try {
              localStorage.setItem(CHAVE, JSON.stringify(pacote));
              return true;
            } catch (erro) {
              console.warn('Não foi possível salvar:', erro.name);
              return false;
            }
          }

          function carregar() {
            const texto = localStorage.getItem(CHAVE);
            if (texto === null) return { tarefas: [] };   // primeira visita

            let pacote;
            try {
              pacote = JSON.parse(texto);
            } catch {
              console.warn('Dados salvos corrompidos; começando do zero.');
              return { tarefas: [] };
            }
            return { tarefas: migrar(pacote) };
          }
        `),
        explanation: [
          'Um prefixo na chave (`planejador:`) evita conflitos com outras partes do site na mesma origem.',
          'O pacote guarda a **versão do formato**. Quando a estrutura mudar, o código sabe como interpretar dados antigos.',
          '`setItem` pode falhar (cota cheia, navegação privada em alguns navegadores); a aplicação continua funcionando, só avisa.',
          'Três situações na leitura: nada salvo, texto que não é JSON e JSON com formato inesperado (tratado em `migrar`).',
        ],
      },
      { type: 'heading', text: 'Migrando e validando' },
      {
        type: 'code',
        sample: js(`
          function migrar(pacote) {
            // versão 1: um array de textos, sem objeto envolvendo
            if (Array.isArray(pacote)) {
              return pacote.filter((t) => typeof t === 'string')
                .map((titulo, i) => ({ id: i + 1, titulo, feita: false }));
            }
            if (pacote?.versao === 2 && Array.isArray(pacote.tarefas)) {
              return pacote.tarefas.filter(
                (t) => typeof t?.id === 'number' && typeof t.titulo === 'string',
              );
            }
            console.warn('Formato desconhecido; começando do zero.');
            return [];
          }
        `),
        explanation: [
          'Dados da versão 1 são convertidos para o formato atual, em vez de descartados: a pessoa não perde o que tinha.',
          'Itens com formato errado são filtrados, e o restante é aproveitado.',
          'A aula 5.3 aprofunda a validação de dados externos.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'O que não guardar',
        text: 'Qualquer script da página consegue ler o `localStorage`, inclusive um script injetado por XSS (aula 2.4). Não guarde senhas, tokens de acesso nem dados pessoais sensíveis. Dados que precisam acompanhar a pessoa em outros dispositivos pertencem a um servidor.',
      },
      {
        type: 'comparison',
        title: 'Carregando as tarefas ao abrir a página',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const tarefas = JSON.parse(localStorage.getItem('tarefas'));
              tarefas.forEach(desenhar);
            `),
            comment:
              'Na primeira visita, `getItem` devolve `null` e `JSON.parse(null)` devolve `null`: `forEach` lança erro. Com dados corrompidos, `JSON.parse` lança erro. Nos dois casos, a página para.',
          },
          {
            verdict: 'correta',
            sample: js(`
              let tarefas = [];
              try {
                tarefas = JSON.parse(localStorage.getItem('tarefas')) ?? [];
              } catch {
                tarefas = [];
              }
            `),
            comment:
              'Trata a ausência e o JSON inválido. Mas aceita qualquer formato: um objeto salvo por engano quebra o restante do código.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const estado = carregar(); // ausência, JSON inválido, versões antigas e itens inválidos tratados
              render();
            `),
            comment:
              'A leitura fica em uma função que trata todos os casos, migra versões antigas e devolve sempre um estado válido.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Tarefas que sobrevivem ao recarregamento',
        steps: [
          'Execute o exemplo duas vezes: na segunda, as tarefas adicionadas continuam lá (o laboratório guarda o `localStorage` simulado).',
          'Simule dados corrompidos: acrescente `localStorage.setItem("tarefas:dados", "{quebrado");` na primeira linha do script, execute uma vez, apague a linha e execute de novo: a página quebra.',
          'Reescreva `carregar` para tratar ausência, JSON inválido e formato inesperado.',
          'Do mesmo jeito, simule dados da versão 1 com `localStorage.setItem("tarefas:dados", JSON.stringify(["Ler", "Correr"]));` e implemente a migração.',
          'Use "Apagar dados salvos", abaixo da visualização, para recomeçar.',
        ],
        sample: html(`
          <form id="nova"><label>Tarefa <input name="titulo" required></label> <button>Adicionar</button></form>
          <ul id="lista"></ul>
          <script>
            const CHAVE = 'tarefas:dados';
            function carregar() {
              return JSON.parse(localStorage.getItem(CHAVE)) || { versao: 2, tarefas: [] };
            }
            const estado = carregar();
            function salvar() {
              localStorage.setItem(CHAVE, JSON.stringify(estado));
            }
            function render() {
              document.querySelector('#lista').replaceChildren(
                ...estado.tarefas.map((t) => Object.assign(document.createElement('li'), { textContent: t.titulo })),
              );
            }
            document.querySelector('#nova').addEventListener('submit', (e) => {
              e.preventDefault();
              estado.tarefas.push({ id: Date.now(), titulo: new FormData(e.currentTarget).get('titulo') });
              salvar();
              render();
              e.currentTarget.reset();
            });
            render();
          </script>
        `),
        expected:
          'Com dados ausentes, corrompidos ou de formato desconhecido, a página abre com a lista vazia e um aviso no console; dados da versão 1 aparecem como tarefas; as tarefas novas continuam salvas entre execuções.',
        hint: 'Os dados salvos ficam guardados entre execuções; por isso a linha que simula o problema só precisa rodar uma vez. A barra "Apagar dados salvos" volta ao início.',
      },
    ],
    mistakes: [
      {
        title: '`JSON.parse` sem `try`',
        description:
          'Dados corrompidos derrubam a página inteira. Trate o erro e comece de um estado válido.',
      },
      {
        title: 'Confiar no formato dos dados salvos',
        description:
          'O código mudou desde que os dados foram salvos. Guarde uma versão e valide o que foi lido.',
      },
      {
        title: 'Guardar dados sensíveis',
        description:
          'Qualquer script da página lê o `localStorage`. Senhas e tokens não devem ficar nele.',
      },
    ],
    reflection: [
      {
        question: 'Por que guardar a versão do formato junto com os dados?',
        answer:
          'Porque os dados salvos sobrevivem às atualizações da aplicação. Sem a versão, o código novo não sabe se está lendo o formato antigo ou um formato corrompido; com ela, pode migrar com segurança.',
      },
      {
        question:
          'O que a pessoa perde se a aplicação descartar todos os dados ao encontrar um item inválido?',
        answer:
          'Tudo o que tinha salvo, por causa de um único problema. Filtrar os itens inválidos e manter os válidos preserva o máximo possível do trabalho dela.',
      },
    ],
    summary: [
      'Use chaves com prefixo e guarde a versão do formato junto com os dados.',
      'Na leitura, trate ausência, JSON inválido e formato inesperado; `setItem` também pode falhar.',
      'Migre dados antigos em vez de descartá-los.',
      'Não guarde senhas, tokens nem dados sensíveis.',
    ],
    glossary: [
      {
        term: 'Persistência',
        definition: 'Manutenção dos dados entre execuções ou visitas.',
      },
      {
        term: 'Migração de dados',
        definition: 'Conversão de dados salvos em um formato antigo para o formato atual.',
      },
      {
        term: 'Origem',
        definition:
          'Combinação de protocolo, domínio e porta, que separa os dados de cada site no navegador.',
      },
    ],
    nextStep:
      'Com eventos e persistência, sua aplicação funciona sozinha no navegador. O módulo 4 trata da comunicação com servidores: código assíncrono, promises e `fetch`. Antes, aplique o módulo no projeto guiado "Catálogo interativo com filtros".',
    selfCheck: [
      {
        question: 'O que `JSON.parse(localStorage.getItem("inexistente"))` devolve?',
        answer: '`null`, porque `getItem` devolve `null` e `JSON.parse(null)` também.',
      },
      {
        question: 'Que erro `setItem` lança quando a cota acaba?',
        answer: '`QuotaExceededError`.',
      },
      {
        question: 'Por que prefixar a chave?',
        answer: 'Para evitar conflito com outras partes do site que usem o mesmo `localStorage`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Using the Web Storage API',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Web_Storage_API/Using_the_Web_Storage_API`,
      },
      {
        title: 'JSON.parse()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/JSON/parse`,
      },
      {
        title: 'Storage quotas and eviction criteria',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Storage_API/Storage_quotas_and_eviction_criteria`,
      },
    ],
  },
};
