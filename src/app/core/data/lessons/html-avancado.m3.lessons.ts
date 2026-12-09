import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN } from './helpers';

// HTML Avançado — Módulo 3: Elementos interativos nativos

const EL = `${MDN}/Web/HTML/Reference/Elements`;
const WHATWG = 'https://html.spec.whatwg.org/multipage';

export const MODULE_3: CourseLessonContent = {
  'conteudo-expansivel-com-details-e-summary': {
    introduction: [
      'Perguntas frequentes, filtros avançados, detalhes técnicos de um produto: conteúdo que fica recolhido até alguém pedir. Na aula 1.4 você construiu esse comportamento com um `<button>`, `aria-expanded`, `hidden` e algumas linhas de JavaScript. Funciona, mas cada linha é código para manter, e o estado pode sair de sincronia.',
      'O HTML tem um elemento para isso, disponível nos principais navegadores há anos: `<details>` com `<summary>`. Ele já é focável, responde a Enter e Espaço, informa ao leitor de tela se está aberto e funciona sem JavaScript. Nesta aula você vai usá-lo, inclusive em grupos exclusivos (acordeões em que só um item fica aberto), e reconhecer os casos em que ele não é o padrão certo.',
    ],
    objectives: [
      'Implementar conteúdo expansível com `<details>` e `<summary>`, sem JavaScript',
      'Configurar grupos exclusivos com o atributo `name` e reagir ao evento `toggle`',
      'Comparar `<details>` com o padrão de expansão feito com ARIA quanto a código, acessibilidade e manutenção',
      'Avaliar quando `<details>` não é adequado, como em menus de navegação e abas',
    ],
    priorKnowledge: [
      'Padrão de expansão com `aria-expanded` (aula 1.4).',
      'Eventos e manipulação do DOM (JavaScript Intermediário, aulas 2.1 e 3.1).',
    ],
    body: [
      { type: 'heading', text: 'Estrutura e comportamento' },
      {
        type: 'code',
        sample: html(`
          <details>
            <summary>Posso trocar o produto?</summary>
            <p>Sim, em até 30 dias após a compra, com a nota fiscal.</p>
          </details>
        `),
        explanation: [
          'O `<summary>` é o controle: focável, ativado com clique, Enter ou Espaço. O restante do conteúdo aparece e some.',
          'O navegador expõe o estado expandido ou recolhido às tecnologias assistivas, sem nenhum atributo ARIA.',
          'O atributo booleano `open` indica que o conteúdo está visível. Você pode escrevê-lo no HTML para começar aberto, ou ler e alterar `elemento.open` em JavaScript.',
          'O `<summary>` deve ser o primeiro filho. Seu conteúdo pode ser texto ou um título (`<h3>`), mas não outros controles interativos, como links ou botões.',
        ],
      },
      { type: 'heading', text: 'Grupos exclusivos com `name`' },
      {
        type: 'code',
        sample: html(`
          <details name="faq">
            <summary>Os cursos são gratuitos?</summary>
            <p>Sim.</p>
          </details>
          <details name="faq">
            <summary>Preciso de cadastro?</summary>
            <p>Não; o progresso fica salvo no seu navegador.</p>
          </details>
        `),
        explanation: [
          'Elementos `<details>` com o mesmo `name` formam um grupo exclusivo: abrir um fecha o outro, como em um acordeão clássico.',
          'Segundo o Baseline, `name` em `<details>` está disponível nos principais navegadores desde setembro de 2024 (consulta em 09/12/2026). Em um navegador sem suporte, os itens simplesmente abrem de forma independente: a página continua funcional.',
          'Grupos exclusivos têm um custo: quem quer comparar duas respostas não consegue deixá-las abertas ao mesmo tempo. Use-os quando a interface realmente pede um item por vez.',
        ],
      },
      { type: 'heading', text: 'O evento `toggle` e o estilo' },
      {
        type: 'example',
        title: 'Acordeão com registro de abertura',
        text: 'Cole no laboratório (HTML). Abra os itens com o mouse e com o teclado (`Tab` e Enter) e acompanhe o console.',
        sample: html(`
          <details name="entrega">
            <summary>Prazo de entrega</summary>
            <p>De 3 a 7 dias úteis para capitais.</p>
          </details>
          <details name="entrega">
            <summary>Frete grátis</summary>
            <p>Em compras acima de R$ 200.</p>
          </details>

          <style>
            details { border: 1px solid #94a3b8; border-radius: 6px; padding: 0.5rem 1rem; margin-block: 0.5rem; }
            summary { cursor: pointer; font-weight: 600; }
            details[open] summary { color: #1d4ed8; }
          </style>

          <script>
            document.querySelectorAll('details').forEach((item) => {
              item.addEventListener('toggle', (evento) => {
                console.log(item.querySelector('summary').textContent + ': ' + evento.newState);
              });
            });
          </script>
        `),
        explanation: [
          '`toggle` dispara depois de cada abertura ou fechamento; `evento.newState` vale `"open"` ou `"closed"`. Ao abrir o segundo item, o console registra também o fechamento do primeiro.',
          'O seletor `details[open]` estiliza o estado aberto; o marcador do `<summary>` pode ser estilizado com `summary::marker` ou removido com `list-style: none`.',
          'O evento serve para medir uso, carregar conteúdo sob demanda ou salvar o estado, mas a abertura em si não precisa de script.',
        ],
      },
      { type: 'heading', text: 'Quando `<details>` não é o padrão certo' },
      {
        type: 'list',
        items: [
          '**Menu de navegação**: o botão de menu de um cabeçalho costuma ficar fora do fluxo, sobre o conteúdo, e deve fechar ao escolher um link ou pressionar `Esc`. Um popover (aula 3.3) ou o padrão de expansão da aula 1.4 representam melhor esse comportamento.',
          '**Abas**: abas têm uma relação entre uma lista de controles e painéis, com navegação por setas. Simulá-las com `<details>` anuncia "expandido/recolhido", e não "aba selecionada".',
          '**Conteúdo essencial**: se quase todo mundo precisa ler, não esconda. Esconder exige uma ação a mais.',
        ],
      },
      {
        type: 'comparison',
        title: 'Perguntas frequentes de uma loja',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="pergunta" onclick="this.nextElementSibling.classList.toggle('aberta')">
                Posso trocar o produto?
              </div>
              <div class="resposta">Sim, em até 30 dias.</div>
            `),
            comment:
              'Uma `<div>` com clique não recebe foco nem responde ao teclado, e o estado aberto não é comunicado. Sem JavaScript, a resposta nunca aparece.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <h3>
                <button type="button" aria-expanded="false" aria-controls="r1">Posso trocar o produto?</button>
              </h3>
              <div id="r1" hidden>Sim, em até 30 dias.</div>
              <!-- + script que alterna aria-expanded e hidden -->
            `),
            comment:
              'O padrão de expansão da aula 1.4: acessível e semântico, inclusive na lista de títulos. Mas depende de script para funcionar e para manter `aria-expanded` sincronizado.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <details name="faq">
                <summary><h3>Posso trocar o produto?</h3></summary>
                <p>Sim, em até 30 dias.</p>
              </details>
            `),
            comment:
              'Foco, teclado, estado e comportamento exclusivo vêm do navegador, sem script. O título dentro do `<summary>` mantém a pergunta na navegação por títulos. A versão com ARIA continua útil quando o botão e o painel ficam distantes no DOM.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Convertendo um FAQ para `<details>`',
        text: 'Faça no laboratório, partindo do exemplo do acordeão.',
        steps: [
          'Crie um FAQ com quatro perguntas em `<details>`, com títulos `<h3>` dentro dos `<summary>`.',
          'Coloque as três primeiras em um grupo exclusivo e deixe a última independente.',
          'Faça a primeira começar aberta.',
          'Registre no console cada abertura e fechamento e confira, com o teclado, que abrir uma pergunta do grupo fecha a anterior.',
        ],
        expected:
          'A primeira pergunta aparece aberta ao carregar. Abrir a segunda gera dois registros (`closed` da primeira e `open` da segunda). A quarta abre e fecha sem afetar as outras. Tudo funciona com `Tab`, Enter e Espaço.',
        hint: 'O atributo `open` no HTML define o estado inicial; o grupo exclusivo depende de `name` com o mesmo valor.',
      },
    ],
    mistakes: [
      {
        title: 'Colocar links ou botões dentro do `<summary>`',
        description:
          'O `<summary>` já é o controle. Elementos interativos dentro dele criam controles aninhados, que o teclado e os leitores de tela tratam de forma inconsistente.',
      },
      {
        title: 'Remover o marcador sem outro indicador',
        description:
          'Sem o triângulo e sem outra pista visual, quem enxerga não sabe que o texto abre conteúdo. Substitua por um ícone, não apenas remova.',
      },
      {
        title: 'Usar grupos exclusivos por padrão',
        description:
          'Fechar automaticamente o item anterior impede comparar respostas. Use `name` apenas quando um item por vez for parte da experiência.',
      },
    ],
    reflection: [
      {
        question:
          'Que vantagem `<details>` tem sobre a versão com ARIA quando o JavaScript falha ao carregar?',
        answer:
          'O conteúdo continua acessível: o navegador abre e fecha o `<details>` sozinho. Na versão com ARIA, o painel começa com `hidden` e só o script o revela; se o script não carregar, a resposta fica inacessível.',
      },
      {
        question: 'Por que um menu de navegação não deve ser feito com `<details>`?',
        answer:
          'Porque menus têm um comportamento diferente: ficam sobre o conteúdo e devem fechar ao escolher um item, ao pressionar `Esc` ou ao clicar fora. `<details>` empurra o conteúdo e só fecha pelo próprio `<summary>`, e o anúncio "expandido" não comunica que se trata de navegação.',
      },
    ],
    summary: [
      '`<details>` e `<summary>` criam conteúdo expansível acessível, sem JavaScript.',
      'O atributo `open` reflete o estado; o evento `toggle` informa cada mudança.',
      '`name` cria grupos exclusivos, com recuo seguro em navegadores sem suporte.',
      'Para menus, abas e conteúdo essencial, outros padrões são mais adequados.',
    ],
    glossary: [
      {
        term: '`<details>`',
        definition: 'Elemento de conteúdo expansível, aberto ou fechado pelo usuário.',
      },
      {
        term: '`<summary>`',
        definition: 'Primeiro filho de `<details>`, que funciona como o controle de abertura.',
      },
      {
        term: 'Grupo exclusivo',
        definition: 'Conjunto de `<details>` com o mesmo `name`, em que só um fica aberto.',
      },
      {
        term: 'Evento `toggle`',
        definition: 'Evento disparado quando o `<details>` abre ou fecha.',
      },
    ],
    nextStep:
      'Conteúdo expansível fica no fluxo da página. A próxima aula trata do caso oposto: uma janela que interrompe a página até receber uma resposta, com `<dialog>`.',
    selfCheck: [
      {
        question: 'Qual atributo indica que um `<details>` está aberto?',
        answer: '`open`.',
      },
      {
        question: 'Como fazer com que só um item de um grupo fique aberto?',
        answer: 'Dando o mesmo valor de `name` aos `<details>` do grupo.',
      },
      {
        question: 'Qual propriedade do evento `toggle` informa o novo estado?',
        answer: '`newState` (`"open"` ou `"closed"`).',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '<details>: The Details disclosure element',
        source: 'MDN Web Docs (em inglês)',
        url: `${EL}/details`,
      },
      {
        title: 'HTML Living Standard — The details element',
        source: 'WHATWG (em inglês)',
        url: `${WHATWG}/interactive-elements.html#the-details-element`,
      },
      {
        title: 'Baseline',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/baseline',
      },
    ],
  },

  'janelas-modais-com-dialog': {
    introduction: [
      'Confirmar uma exclusão, preencher um formulário curto, ler um aviso que exige resposta: janelas modais interrompem a página até que a pessoa decida. Feitas com `<div>`, elas exigem dezenas de linhas de código para mover o foco, prendê-lo dentro da janela, fechar com `Esc`, devolver o foco e esconder o resto da página dos leitores de tela. É um dos componentes com mais falhas de acessibilidade na web.',
      'O elemento `<dialog>` com o método `showModal()` entrega esse comportamento pronto. Nesta aula você vai implementar modais com `<dialog>`, receber a resposta do usuário por um formulário, controlar o foco inicial e confirmar que o foco retorna a quem abriu a janela.',
    ],
    objectives: [
      'Implementar janelas modais com `<dialog>` e `showModal()`, com foco inicial, fechamento com `Esc` e retorno do foco',
      'Usar formulários com `method="dialog"` e `returnValue` para receber a resposta do usuário',
      'Diferenciar `show()` e `showModal()` quanto à camada superior, ao fundo inerte e ao teclado',
      'Avaliar quando uma janela modal é justificada e quando ela interrompe sem necessidade',
    ],
    priorKnowledge: [
      'Gerenciamento de foco em interfaces dinâmicas (aula 1.2).',
      'Formulários e envio (HTML Intermediário, módulo 2).',
      'Conteúdo expansível com `<details>` (aula 3.1).',
    ],
    body: [
      { type: 'heading', text: '`showModal()`: o que o navegador faz' },
      {
        type: 'code',
        sample: html(`
          <button type="button" id="excluir">Excluir conta</button>

          <dialog id="confirmacao" aria-labelledby="titulo-confirmacao">
            <h2 id="titulo-confirmacao">Excluir a conta?</h2>
            <p>Esta ação não pode ser desfeita.</p>
            <form method="dialog">
              <button value="cancelar" autofocus>Cancelar</button>
              <button value="excluir">Excluir</button>
            </form>
          </dialog>
        `),
        explanation: [
          'Com `showModal()`, o diálogo vai para a **camada superior** (*top layer*): fica acima de tudo, sem `z-index`, e ganha um fundo estilizável com `::backdrop`.',
          'O restante da página fica **inerte**: não recebe cliques, foco nem é percorrido pelo leitor de tela.',
          'O foco vai para o primeiro elemento focável do diálogo ou para o que tem `autofocus`. Em ações destrutivas, foque a opção segura ("Cancelar").',
          '`Esc` fecha o diálogo, disparando o evento `cancel` e depois `close`.',
          '`aria-labelledby` dá ao diálogo o nome do seu título, anunciado ao abrir.',
        ],
      },
      { type: 'heading', text: 'Recebendo a resposta' },
      {
        type: 'code',
        sample: js(`
          const dialogo = document.getElementById('confirmacao');
          document.getElementById('excluir').addEventListener('click', () => dialogo.showModal());

          dialogo.addEventListener('close', () => {
            if (dialogo.returnValue === 'excluir') excluirConta();
          });
        `),
        explanation: [
          'Um `<form method="dialog">` dentro do diálogo não envia nada ao servidor: ele fecha o diálogo e grava o `value` do botão usado em `dialogo.returnValue`.',
          'Ao fechar com `Esc`, nenhum botão foi usado. Por isso a lógica testa o valor que confirma a ação, e não o que cancela.',
          'Também é possível fechar por script com `dialogo.close("valor")`.',
        ],
      },
      {
        type: 'example',
        title: 'Modal de confirmação no laboratório',
        text: 'Cole no laboratório (HTML). Abra o diálogo com o teclado, tente usar `Tab` para sair dele, feche com `Esc` e depois com os botões, observando o console.',
        sample: html(`
          <button type="button" id="abrir">Excluir arquivo</button>
          <p><a href="#">Link da página</a></p>

          <dialog id="dialogo" aria-labelledby="titulo">
            <h2 id="titulo">Excluir "relatorio.pdf"?</h2>
            <form method="dialog">
              <button value="cancelar" autofocus>Cancelar</button>
              <button value="excluir">Excluir</button>
            </form>
          </dialog>

          <style>
            dialog { border: none; border-radius: 8px; padding: 1.5rem; }
            dialog::backdrop { background: rgb(0 0 0 / 0.5); }
          </style>

          <script>
            const abrir = document.getElementById('abrir');
            const dialogo = document.getElementById('dialogo');

            abrir.addEventListener('click', () => {
              dialogo.returnValue = '';
              dialogo.showModal();
              console.log('aberto; foco em:', document.activeElement.textContent);
            });

            dialogo.addEventListener('close', () => {
              console.log('resposta:', dialogo.returnValue || '(fechado sem escolha)');
              console.log('foco voltou para:', document.activeElement.textContent);
            });
          </script>
        `),
        explanation: [
          'Ao abrir, o foco vai para "Cancelar" (`autofocus`); o `Tab` circula entre os botões e os controles do navegador, sem alcançar o link da página.',
          'Ao fechar, o console mostra a resposta e que o foco voltou ao botão "Excluir arquivo". A especificação do HTML define esse retorno do foco ao elemento que estava focado antes da abertura.',
          '`returnValue` é limpo antes de cada abertura, para que um `Esc` não reaproveite a resposta anterior.',
        ],
      },
      { type: 'heading', text: '`show()` e diálogos não modais' },
      {
        type: 'list',
        items: [
          '`dialogo.show()` abre o diálogo **sem** torná-lo modal: a página continua interativa, não há camada superior nem `::backdrop`, e `Esc` não o fecha.',
          'Serve para painéis que convivem com a página, como um painel de busca ou de ajuda. Para mensagens leves que somem ao clicar fora, a aula 3.3 apresenta o popover.',
          'O atributo `open` escrito no HTML equivale a `show()`: não o use para modais, porque o fundo não fica inerte.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Modais interrompem. Antes de criar um, pergunte se a ação pode ser desfeita (então um aviso com "Desfazer" é melhor do que pedir confirmação) ou se o conteúdo cabe na própria página. Modais em excesso, como banners de cadastro ao abrir a página, prejudicam todos os usuários, e mais ainda quem usa ampliação de tela.',
      },
      {
        type: 'comparison',
        title: 'Confirmação antes de excluir',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="sobreposicao" style="display: block">
                <div class="janela">
                  <p>Excluir a conta?</p>
                  <span class="botao" onclick="fechar()">Cancelar</span>
                  <span class="botao" onclick="excluir()">Excluir</span>
                </div>
              </div>
            `),
            comment:
              'Visualmente parece um modal, mas o foco continua atrás da sobreposição, o `Tab` percorre a página escondida, os "botões" não recebem foco e o leitor de tela não sabe que uma janela abriu.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <div role="dialog" aria-modal="true" aria-labelledby="t" class="janela">
                <h2 id="t">Excluir a conta?</h2>
                <button type="button" id="cancelar">Cancelar</button>
                <button type="button" id="confirmar">Excluir</button>
              </div>
              <!-- + script: mover o foco, prender o Tab, tratar Esc,
                     esconder o fundo e devolver o foco ao fechar -->
            `),
            comment:
              'O padrão do ARIA Authoring Practices Guide é acessível quando todo o comportamento é implementado à mão. São muitos detalhes, e cada um pode falhar: um elemento focável esquecido, um `Esc` que não devolve o foco.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <dialog id="confirmacao" aria-labelledby="t">
                <h2 id="t">Excluir a conta?</h2>
                <form method="dialog">
                  <button value="cancelar" autofocus>Cancelar</button>
                  <button value="excluir">Excluir</button>
                </form>
              </dialog>
              <script>
                botaoExcluir.addEventListener('click', () => confirmacao.showModal());
              </script>
            `),
            comment:
              'Camada superior, fundo inerte, foco inicial, `Esc` e retorno do foco vêm do navegador. O código restante é só a regra de negócio, e o foco inicial na opção segura evita exclusões acidentais.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Formulário em diálogo modal',
        text: 'Faça no laboratório, partindo do exemplo.',
        steps: [
          'Crie um botão "Novo contato" que abre um diálogo modal com os campos Nome e E-mail e os botões "Salvar" e "Cancelar".',
          'Use `<form method="dialog">`. No evento `close`, se o valor for `salvar`, exiba no console os dados preenchidos.',
          'Faça o campo Nome receber o foco ao abrir.',
          'Teste: `Esc` fecha sem salvar; "Salvar" com o campo de e-mail inválido mostra a validação nativa e não fecha.',
        ],
        expected:
          'Ao abrir, o foco está no campo Nome. "Salvar" com dados válidos fecha o diálogo e o console mostra nome e e-mail; com e-mail inválido, a validação nativa impede o fechamento. `Esc` e "Cancelar" fecham sem registrar dados. Em todos os casos, o foco volta para "Novo contato".',
        hint: 'O botão "Cancelar" deve ter `formnovalidate`, para fechar mesmo com campos inválidos. Leia os campos com `new FormData(formulario)` dentro do evento `close`.',
      },
    ],
    mistakes: [
      {
        title: 'Abrir modais com `open` ou `show()`',
        description:
          'Sem `showModal()`, o fundo não fica inerte e o `Esc` não fecha: a janela parece modal, mas não é.',
      },
      {
        title: 'Diálogo sem nome acessível',
        description:
          'Sem `aria-labelledby` (ou `aria-label`), o leitor anuncia apenas "diálogo". Associe o título.',
      },
      {
        title: 'Foco inicial na ação destrutiva',
        description:
          'Um Enter apressado confirma a exclusão. Coloque `autofocus` na opção segura ou no primeiro campo.',
      },
      {
        title: '`tabindex` no próprio `<dialog>`',
        description:
          'A MDN orienta não adicionar `tabindex` ao `<dialog>`: o elemento não é interativo, e o foco deve ir para o seu conteúdo.',
      },
    ],
    reflection: [
      {
        question:
          'Por que tornar o fundo inerte é tão importante quanto mostrar a janela por cima?',
        answer:
          'Porque quem não vê a tela orienta-se pelo foco e pela árvore de acessibilidade. Se o fundo continuar acessível, o leitor de tela e o `Tab` saem da janela para conteúdos que visualmente estão escondidos, e a pessoa perde a decisão que precisava tomar.',
      },
      {
        question: 'Quando um aviso com "Desfazer" é melhor do que um modal de confirmação?',
        answer:
          'Quando a ação é reversível. O aviso não interrompe o fluxo de quem fez a ação de propósito e ainda protege quem errou. O modal é justificado para ações irreversíveis ou caras, como excluir uma conta.',
      },
    ],
    summary: [
      '`showModal()` coloca o diálogo na camada superior, torna o fundo inerte e trata `Esc`.',
      'O foco vai para o primeiro elemento focável ou para o `autofocus` e volta a quem abriu.',
      '`<form method="dialog">` fecha o diálogo e grava a resposta em `returnValue`.',
      '`show()` e o atributo `open` criam diálogos não modais.',
      'Modais devem ser raros e justificados.',
    ],
    glossary: [
      {
        term: 'Modal',
        definition: 'Janela que bloqueia a interação com o resto da página até ser fechada.',
      },
      {
        term: 'Camada superior',
        definition:
          'Camada acima de todo o conteúdo, usada por diálogos modais e popovers (*top layer*).',
      },
      {
        term: '`::backdrop`',
        definition:
          'Pseudoelemento que representa o fundo atrás de um elemento na camada superior.',
      },
      {
        term: '`returnValue`',
        definition: 'Propriedade do `<dialog>` com o valor da resposta ao fechar.',
      },
    ],
    nextStep:
      'Nem toda sobreposição deve bloquear a página. A próxima aula apresenta a API popover, para menus, dicas e painéis leves que fecham ao clicar fora.',
    selfCheck: [
      {
        question: 'Qual método abre um `<dialog>` como modal?',
        answer: '`showModal()`.',
      },
      {
        question: 'Onde fica a resposta de um `<form method="dialog">`?',
        answer: 'Em `dialogo.returnValue`, com o `value` do botão usado.',
      },
      {
        question: 'Qual pseudoelemento estiliza o fundo de um modal?',
        answer: '`::backdrop`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '<dialog>: The Dialog element',
        source: 'MDN Web Docs (em inglês)',
        url: `${EL}/dialog`,
      },
      {
        title: 'Dialog (Modal) Pattern',
        source: 'W3C ARIA Authoring Practices Guide (em inglês)',
        url: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
      },
      {
        title: 'HTML Living Standard — The dialog element',
        source: 'WHATWG (em inglês)',
        url: `${WHATWG}/interactive-elements.html#the-dialog-element`,
      },
    ],
  },

  'a-api-popover': {
    introduction: [
      'Menus de ações, seletores de cor, dicas, notificações: elementos que aparecem sobre a página, mas não exigem uma decisão. Eles devem fechar quando a pessoa clica fora ou pressiona `Esc`, e não podem ficar escondidos atrás de outro elemento por causa de um `z-index` ou de um `overflow: hidden`.',
      'O atributo global `popover` resolve esse caso com HTML: o elemento vai para a camada superior, abre e fecha por um botão sem script e fecha sozinho quando outro popover abre. Nesta aula você vai usar `popover`, distinguir seus modos e escolher entre popover e `<dialog>` pelo comportamento esperado.',
    ],
    objectives: [
      'Implementar popovers com os atributos `popover` e `popovertarget`, sem JavaScript',
      'Diferenciar os modos `auto` e `manual` e o fechamento leve (*light dismiss*)',
      'Escolher entre popover e `<dialog>` conforme o comportamento esperado: modal, leve ou dica',
      'Explicar as relações de acessibilidade que o navegador cria entre o botão e o popover, e o que ainda cabe ao autor',
    ],
    priorKnowledge: [
      'Diálogos modais e camada superior (aula 3.2).',
      'Ordem de foco (aula 1.2) e nome acessível (aula 1.3).',
    ],
    body: [
      { type: 'heading', text: 'Popover sem JavaScript' },
      {
        type: 'code',
        sample: html(`
          <button type="button" popovertarget="acoes">Mais ações</button>

          <div id="acoes" popover>
            <ul>
              <li><button type="button">Duplicar</button></li>
              <li><button type="button">Mover para…</button></li>
              <li><button type="button">Arquivar</button></li>
            </ul>
          </div>
        `),
        explanation: [
          'O atributo `popover` esconde o elemento até ele ser aberto. `popovertarget` liga o botão ao popover pelo `id`; o botão alterna entre abrir e fechar.',
          'Aberto, o popover fica na **camada superior**, acima de tudo, sem `z-index` e sem ser cortado por `overflow` de ancestrais.',
          'Segundo a MDN, o navegador cria uma relação implícita de `aria-expanded` e `aria-details` entre o botão e o popover, e ajusta a ordem de foco: o próximo `Tab` depois do botão entra no popover. Ao fechar com `Esc`, o foco volta ao botão.',
          '`popovertargetaction` aceita `show`, `hide` ou `toggle` (padrão).',
        ],
      },
      { type: 'heading', text: 'Modos `auto` e `manual`' },
      {
        type: 'list',
        items: [
          '`popover` ou `popover="auto"`: **fechamento leve**. Fecha ao clicar fora, ao pressionar `Esc` e quando outro popover `auto` não relacionado abre. Só um fica aberto por vez (popovers aninhados formam uma hierarquia). É o modo de menus e seletores.',
          '`popover="manual"`: fecha só por comando (botão ou script). Vários podem ficar abertos. É o modo de notificações empilhadas.',
          'Popovers **não são modais**: a página continua interativa, nada fica inerte e o foco não é preso. Se a pessoa precisa responder antes de continuar, use `<dialog>` com `showModal()`.',
        ],
      },
      {
        type: 'example',
        title: 'Menu de ações e aviso manual',
        text: 'Cole no laboratório (HTML). Abra o menu, clique fora, abra de novo e pressione `Esc`. Depois mostre o aviso e clique fora: ele não fecha.',
        sample: html(`
          <button type="button" popovertarget="menu">Mais ações</button>
          <button type="button" popovertarget="aviso" popovertargetaction="show">Mostrar aviso</button>

          <div id="menu" popover>
            <button type="button">Duplicar</button>
            <button type="button">Arquivar</button>
          </div>

          <div id="aviso" popover="manual" role="status">
            Arquivo salvo.
            <button type="button" popovertarget="aviso" popovertargetaction="hide">Fechar</button>
          </div>

          <style>
            [popover] { border: 1px solid #94a3b8; border-radius: 6px; padding: 0.75rem; }
            #aviso { inset: auto 1rem 1rem auto; margin: 0; }
            :popover-open { box-shadow: 0 8px 24px rgb(0 0 0 / 0.2); }
          </style>

          <script>
            document.querySelectorAll('[popover]').forEach((elemento) => {
              elemento.addEventListener('toggle', (evento) => {
                console.log(elemento.id + ': ' + evento.newState);
              });
            });
          </script>
        `),
        explanation: [
          'O menu fecha com clique fora e `Esc` (modo `auto`); o aviso permanece até o botão "Fechar" (modo `manual`).',
          'A pseudoclasse `:popover-open` estiliza o estado aberto; o evento `toggle` informa cada mudança, como no `<details>`.',
          'Por padrão, o popover aparece centralizado na janela. Posicioná-lo junto ao botão exige CSS (`inset`, `margin`) ou o posicionamento por âncora, recurso de CSS ainda sem disponibilidade ampla no Baseline (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'Popover ou dialog?' },
      {
        type: 'list',
        items: [
          '**Precisa de uma decisão antes de continuar** (confirmar, preencher): `<dialog>` com `showModal()`.',
          '**Painel ao lado da página, que convive com ela** (busca, ajuda): `<dialog>` com `show()`, ou `popover="manual"`.',
          '**Leve, fecha ao clicar fora** (menu de ações, seletor, cartão de prévia): `popover` (`auto`).',
          '**Notificações que se acumulam**: `popover="manual"`, com `role="status"` para que sejam anunciadas.',
          'Os dois podem ser combinados: `<dialog popover>` é um diálogo não modal com fechamento leve.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'O atributo `popover` cuida do comportamento, não do papel. Um menu de ações feito de botões dentro de um popover é anunciado como uma lista de botões, o que é adequado. Não acrescente `role="menu"` sem implementar a navegação por setas que esse papel promete (aula 1.4).',
      },
      {
        type: 'comparison',
        title: 'Menu de "mais ações" em uma lista de arquivos',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <button type="button" onclick="menu.style.display = 'block'">⋯</button>
              <div id="menu" style="display: none; position: absolute; z-index: 999">
                ...
              </div>
              <script>
                document.addEventListener('click', fecharSeForFora);
              </script>
            `),
            comment:
              'O botão não tem nome ("⋯" é lido como reticências), o estado não é comunicado, o menu pode ficar cortado por `overflow` ou atrás de outro `z-index`, e `Esc` e a ordem de foco dependem de código que costuma faltar.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <button type="button" aria-expanded="false" aria-controls="menu">Mais ações</button>
              <dialog id="menu">...</dialog>
              <!-- script: show() e close(), aria-expanded, Esc e clique fora -->
            `),
            comment:
              'Nome e estado corretos, e `show()` não prende o foco. Mas fechar ao clicar fora e com `Esc` e manter `aria-expanded` sincronizado continuam sendo código manual.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <button type="button" popovertarget="menu-relatorio">
                Mais ações <span class="sr-only">para relatorio.pdf</span>
              </button>
              <div id="menu-relatorio" popover>
                <button type="button">Duplicar</button>
                <button type="button">Arquivar</button>
              </div>
            `),
            comment:
              'Sem script: camada superior, fechamento leve, `Esc`, ordem de foco e relação com o botão vêm do navegador. O nome do botão inclui o arquivo, para diferenciar os menus de cada linha.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Seletor de visualização com popover',
        text: 'Faça no laboratório.',
        steps: [
          'Crie um botão "Visualização" que abre um popover com três botões: Lista, Grade e Tabela.',
          'Ao escolher uma opção, atualize o texto do botão ("Visualização: Grade"), registre a escolha no console e feche o popover com `hidePopover()`.',
          'Crie um aviso `popover="manual"` com `role="status"` que mostra "Visualização alterada" por 3 segundos.',
          'Teste com o teclado: `Tab` do botão para dentro do popover, `Esc` para fechar e confirme para onde vai o foco.',
        ],
        expected:
          'O popover abre pelo botão sem script. Escolher uma opção atualiza o texto do botão, registra a escolha e fecha o popover. O aviso aparece e some sozinho após 3 segundos, sem fechar com clique fora. Com o teclado, o `Tab` após o botão entra no popover, e `Esc` fecha e devolve o foco ao botão.',
        hint: 'Os métodos `showPopover()`, `hidePopover()` e `togglePopover()` controlam o popover por script. Para o aviso, use `setTimeout` com `hidePopover()`.',
      },
    ],
    mistakes: [
      {
        title: 'Usar popover para decisões obrigatórias',
        description:
          'Popovers não tornam o fundo inerte nem prendem o foco. Confirmações e formulários que bloqueiam o fluxo pedem `<dialog>` com `showModal()`.',
      },
      {
        title: 'Acrescentar `role="menu"` sem setas',
        description:
          'O papel promete navegação por setas e `Home`/`End`. Sem esse comportamento, o anúncio engana o usuário.',
      },
      {
        title: 'Botão sem nome acessível',
        description:
          'Ícones como "⋯" precisam de nome. Use texto visível ou `.sr-only`, e diferencie os botões repetidos.',
      },
    ],
    reflection: [
      {
        question: 'Por que a camada superior resolve problemas que `z-index` não resolve?',
        answer:
          'Porque `z-index` só compara elementos dentro do mesmo contexto de empilhamento, e ancestrais com `overflow: hidden` cortam o conteúdo. A camada superior fica fora da árvore de empilhamento da página: o popover aparece acima de tudo, qualquer que seja o seu lugar no DOM.',
      },
      {
        question: 'O que o fechamento leve facilita e o que ele pode atrapalhar?',
        answer:
          'Facilita sair de menus e seletores sem procurar um botão de fechar. Pode atrapalhar conteúdo que a pessoa precisa consultar enquanto interage com outra parte da página, como instruções; nesses casos, `popover="manual"` é mais adequado.',
      },
    ],
    summary: [
      '`popover` e `popovertarget` criam sobreposições na camada superior sem JavaScript.',
      'O modo `auto` fecha ao clicar fora, com `Esc` e ao abrir outro; o `manual`, só por comando.',
      'O navegador relaciona botão e popover para as tecnologias assistivas e ajusta a ordem de foco.',
      'Popovers não são modais: para decisões obrigatórias, use `<dialog>` com `showModal()`.',
    ],
    glossary: [
      {
        term: '`popover`',
        definition:
          'Atributo global que transforma um elemento em uma sobreposição na camada superior.',
      },
      {
        term: 'Fechamento leve',
        definition: 'Fechamento automático ao clicar fora ou pressionar `Esc` (*light dismiss*).',
      },
      {
        term: '`popovertarget`',
        definition: 'Atributo de botão que indica o `id` do popover controlado.',
      },
      {
        term: '`:popover-open`',
        definition: 'Pseudoclasse que seleciona popovers abertos.',
      },
    ],
    nextStep:
      'A próxima aula trata de elementos que comunicam valores, e não ações: `<progress>` e `<meter>`.',
    selfCheck: [
      {
        question: 'Qual atributo liga um botão a um popover?',
        answer: '`popovertarget`, com o `id` do popover.',
      },
      {
        question: 'Um popover `auto` fecha ao clicar fora?',
        answer: 'Sim; esse é o fechamento leve.',
      },
      {
        question: 'Um popover torna o resto da página inerte?',
        answer: 'Não; para isso, use `<dialog>` com `showModal()`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Popover API',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/Popover_API`,
      },
      {
        title: 'Using the Popover API',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/Popover_API/Using`,
      },
      {
        title: 'HTML Living Standard — The popover attribute',
        source: 'WHATWG (em inglês)',
        url: `${WHATWG}/popover.html`,
      },
    ],
  },

  'indicadores-com-progress-e-meter': {
    introduction: [
      'Uma barra que avança durante o envio de um arquivo e uma barra que mostra quanto do armazenamento está ocupado parecem iguais. Mas comunicam coisas diferentes: a primeira mede o **andamento** de uma tarefa; a segunda, uma **medida** dentro de uma faixa. O HTML tem um elemento para cada caso: `<progress>` e `<meter>`.',
      'Nesta aula você vai escolher entre os dois pelo significado do valor, configurá-los com rótulos acessíveis, usar o estado indeterminado e as faixas de `<meter>`, e entender por que barras feitas de `<div>` exigem tanto trabalho para comunicar o mesmo.',
    ],
    objectives: [
      'Diferenciar `<progress>` e `<meter>` pelo significado do valor',
      'Configurar `<progress>` determinado e indeterminado e atualizá-lo por script',
      'Aplicar `min`, `max`, `low`, `high` e `optimum` para que o `<meter>` comunique faixas boas e ruins',
      'Avaliar a acessibilidade de indicadores, incluindo rótulo, texto equivalente e anúncios de conclusão',
    ],
    priorKnowledge: [
      'Rótulos de formulário (HTML Intermediário, aula 2.2).',
      'Nome acessível e regiões ao vivo (aulas 1.3 e 1.4).',
      'Promises e tarefas assíncronas (JavaScript Intermediário, módulo 4).',
    ],
    body: [
      { type: 'heading', text: '`<progress>`: andamento de uma tarefa' },
      {
        type: 'code',
        sample: html(`
          <label for="envio">Enviando relatorio.pdf</label>
          <progress id="envio" max="100" value="35">35%</progress>

          <label for="processando">Processando o vídeo</label>
          <progress id="processando">Aguarde…</progress>
        `),
        explanation: [
          'Com `value` e `max`, o progresso é **determinado**: 35 de 100. O papel na árvore de acessibilidade é `progressbar`, com o valor exposto.',
          'Sem `value`, é **indeterminado**: a tarefa está em andamento, mas não se sabe quanto falta. Os navegadores mostram uma animação.',
          'O texto dentro do elemento é o conteúdo de recuo; o nome acessível vem do `<label>` associado.',
          'Para voltar ao estado indeterminado por script, remova o atributo: `barra.removeAttribute("value")`.',
        ],
      },
      { type: 'heading', text: '`<meter>`: uma medida dentro de uma faixa' },
      {
        type: 'code',
        sample: html(`
          <label for="armazenamento">Armazenamento usado</label>
          <meter id="armazenamento" min="0" max="15" low="10" high="13.5" optimum="0" value="14.2">
            14,2 de 15 GB
          </meter>

          <label for="forca">Força da senha</label>
          <meter id="forca" min="0" max="4" low="2" high="3" optimum="4" value="1"></meter>
        `),
        explanation: [
          '`low` e `high` dividem a faixa em três regiões; `optimum` indica qual região é a boa.',
          'No armazenamento, o ideal é perto de zero (`optimum="0"`): acima de `high` (13,5 GB) o valor é considerado ruim, e os navegadores costumam mudar a cor da barra.',
          'Na força da senha, o ideal é o máximo (`optimum="4"`): o valor 1 está abaixo de `low`, longe do ideal.',
          '`<meter>` **não** serve para progresso de tarefas, nem para valores sem limites conhecidos (como uma temperatura sem máximo).',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'A cor da barra não pode ser a única informação (critério 1.4.1). Mostre o valor em texto ("14,2 de 15 GB") junto do indicador, e não apenas dentro dele, onde só aparece se o elemento não for suportado.',
      },
      {
        type: 'example',
        title: 'Envio simulado com conclusão anunciada',
        text: 'Cole no laboratório (HTML). O script simula um envio em etapas e anuncia o fim em uma região ao vivo.',
        sample: html(`
          <label for="envio">Enviando relatorio.pdf</label>
          <progress id="envio" max="100"></progress>
          <span id="percentual" aria-hidden="true">aguardando…</span>
          <p role="status" id="status"></p>

          <script>
            const barra = document.getElementById('envio');
            const percentual = document.getElementById('percentual');
            const status = document.getElementById('status');

            let enviado = 0;
            setTimeout(() => {
              const intervalo = setInterval(() => {
                enviado = Math.min(enviado + 20, 100);
                barra.value = enviado;
                percentual.textContent = enviado + '%';
                console.log('progresso:', barra.value, '| posição:', barra.position);
                if (enviado === 100) {
                  clearInterval(intervalo);
                  status.textContent = 'Envio de relatorio.pdf concluído.';
                }
              }, 300);
            }, 600);
          </script>
        `),
        explanation: [
          'A barra começa indeterminada (sem `value`) enquanto a conexão é preparada; o primeiro valor a torna determinada.',
          '`barra.position` vale `-1` enquanto indeterminada e `value / max` depois; o console mostra de 0,2 a 1.',
          'O texto do percentual é visual (`aria-hidden`), porque o valor já é exposto pela própria barra. O fim é anunciado por `role="status"`: leitores de tela não anunciam cada mudança da barra, e a conclusão é a informação mais importante.',
        ],
      },
      {
        type: 'comparison',
        title: 'Barra de envio de arquivo',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="trilha"><div class="preenchimento" style="width: 35%"></div></div>
            `),
            comment:
              'Só existe visualmente: para leitores de tela, não há papel, nome nem valor. A informação de que algo está acontecendo se perde.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <div role="progressbar" aria-label="Enviando relatorio.pdf"
                   aria-valuemin="0" aria-valuemax="100" aria-valuenow="35" class="trilha">
                <div class="preenchimento" style="width: 35%"></div>
              </div>
            `),
            comment:
              'Acessível, desde que o script atualize `aria-valuenow` e a largura juntos a cada passo. São dois estados para sincronizar, e o estado indeterminado exige remover atributos manualmente.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <label for="envio">Enviando relatorio.pdf</label>
              <progress id="envio" max="100" value="35"></progress>
              <span aria-hidden="true">35%</span>
              <p role="status"><!-- "Envio concluído." ao terminar --></p>
            `),
            comment:
              'Papel, valor e estado indeterminado vêm do elemento; o script só altera `value`. O texto visível ajuda quem enxerga, e a região ao vivo anuncia o fim. O visual pode ser personalizado com CSS (`appearance: none` e pseudoelementos de cada navegador).',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Painel de cota de armazenamento',
        text: 'Faça no laboratório.',
        steps: [
          'Crie um `<meter>` de armazenamento com 15 GB, `low` em 10, `high` em 13,5 e `optimum` em 0, e um texto visível com o valor.',
          'Crie botões "+1 GB" e "−1 GB" que alteram o valor e o texto.',
          'Crie um `<progress>` "Liberando espaço" que começa indeterminado e passa a determinado quando o botão "Limpar lixeira" é usado.',
          'Registre no console o valor do `<meter>` e diga, para 9, 12 e 14 GB, em qual região ele está.',
        ],
        expected:
          'Com 9 GB, o valor está abaixo de `low`, na região ótima (perto de `optimum="0"`). Com 12 GB, está entre `low` e `high`, região intermediária. Com 14 GB, está acima de `high`, região ruim, e a barra muda de cor no Chromium. O texto visível acompanha o valor. O `<progress>` sai do estado indeterminado ao receber o primeiro `value`.',
        hint: 'A região que contém `optimum` é a boa; a adjacente é a intermediária, e a oposta é a ruim.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `<meter>` para progresso',
        description:
          'Andamento de tarefas é `<progress>`. `<meter>` é para medidas em uma faixa conhecida, como uso de disco ou nota.',
      },
      {
        title: 'Indicador sem rótulo',
        description:
          'Sem `<label>` ou `aria-labelledby`, o leitor anuncia só "barra de progresso, 35%", sem dizer do quê.',
      },
      {
        title: 'Informação só pela cor',
        description: 'A mudança de cor do `<meter>` precisa de um equivalente em texto.',
      },
    ],
    reflection: [
      {
        question: 'Por que é importante diferenciar andamento (`<progress>`) e medida (`<meter>`)?',
        answer:
          'Porque comunicam coisas diferentes para quem usa tecnologias assistivas: `progressbar` indica que algo está acontecendo e vai terminar; `meter` indica um estado. A semântica correta orienta a expectativa: esperar a conclusão ou agir sobre o valor.',
      },
      {
        question:
          'Por que anunciar a conclusão em uma região ao vivo, em vez de cada passo da barra?',
        answer:
          'Porque anunciar cada passo seria cansativo e interromperia a leitura de outras informações. A conclusão é o que a pessoa precisa saber para seguir; os passos intermediários podem ser consultados quando ela quiser, pelo valor da barra.',
      },
    ],
    summary: [
      '`<progress>` mede o andamento de uma tarefa; sem `value`, é indeterminado.',
      '`<meter>` mede um valor em uma faixa, com regiões definidas por `low`, `high` e `optimum`.',
      'Ambos precisam de rótulo e de texto visível equivalente à cor.',
      'Anuncie a conclusão de tarefas longas com uma região ao vivo.',
    ],
    glossary: [
      {
        term: '`<progress>`',
        definition: 'Elemento que indica o andamento de uma tarefa.',
      },
      {
        term: '`<meter>`',
        definition: 'Elemento que representa uma medida escalar dentro de uma faixa conhecida.',
      },
      {
        term: 'Progresso indeterminado',
        definition: 'Estado de uma tarefa em andamento cuja duração é desconhecida.',
      },
      {
        term: '`optimum`',
        definition: 'Atributo de `<meter>` que indica qual parte da faixa é desejável.',
      },
    ],
    nextStep:
      'A última aula do módulo trata do foco em regiões que não devem ser usadas no momento, com o atributo `inert`.',
    selfCheck: [
      {
        question: 'Qual elemento usar para o uso de disco: `<progress>` ou `<meter>`?',
        answer: '`<meter>`.',
      },
      {
        question: 'Como deixar um `<progress>` indeterminado?',
        answer: 'Omitindo ou removendo o atributo `value`.',
      },
      {
        question: 'Qual atributo de `<meter>` indica a região desejável?',
        answer: '`optimum`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '<progress>: The Progress Indicator element',
        source: 'MDN Web Docs (em inglês)',
        url: `${EL}/progress`,
      },
      {
        title: '<meter>: The HTML Meter element',
        source: 'MDN Web Docs (em inglês)',
        url: `${EL}/meter`,
      },
      {
        title: 'HTML Living Standard — The meter element',
        source: 'WHATWG (em inglês)',
        url: `${WHATWG}/form-elements.html#the-meter-element`,
      },
    ],
  },

  'inert-e-o-controle-do-foco': {
    introduction: [
      'Um painel lateral aberto sobre a página, um formulário em várias etapas com as etapas futuras visíveis mas indisponíveis, um carrossel com slides fora da tela: em todos esses casos, parte da interface está à vista, mas não deve ser usada agora. Se ela continuar focável, o `Tab` leva a pessoa a controles escondidos ou sem efeito.',
      'Ao longo do curso você viu três ferramentas parciais: `tabindex="-1"` (aula 1.2), `aria-hidden` (aula 1.3) e o fundo inerte do `<dialog>` modal (aula 3.2). Nesta aula você vai usar o atributo `inert`, que faz de uma vez o que as outras fazem só em parte, e decidir qual ferramenta cada situação pede.',
    ],
    objectives: [
      'Explicar o que o atributo `inert` desativa: foco, clique, busca na página e árvore de acessibilidade',
      'Comparar `inert`, `aria-hidden`, `tabindex="-1"`, `disabled` e `hidden` pelo efeito de cada um',
      'Controlar regiões inativas com `inert` em painéis, etapas de formulário e conteúdo fora da tela',
      'Diagnosticar falhas de foco causadas por conteúdo escondido apenas visualmente',
    ],
    priorKnowledge: [
      'Ordem de foco e `tabindex` (aula 1.2).',
      '`aria-hidden` e a árvore de acessibilidade (aula 1.3).',
      'Diálogos modais e fundo inerte (aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'O que `inert` faz' },
      {
        type: 'code',
        sample: html(`
          <main id="conteudo" inert>
            <!-- Nada aqui recebe foco, clique ou é lido pelo leitor de tela -->
          </main>
        `),
        explanation: [
          'Um elemento com `inert` e **todos os seus descendentes** deixam de receber foco (pelo `Tab` e por `focus()`) e eventos de clique.',
          'O conteúdo é removido da árvore de acessibilidade e ignorado pela busca na página (Ctrl + F).',
          'O conteúdo continua **visível**. Por isso, indique visualmente que a região está indisponível (por exemplo, com opacidade reduzida), ou a pessoa tentará clicar sem resposta.',
          'Segundo o Baseline, `inert` está amplamente disponível nos principais navegadores (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'Cinco ferramentas, cinco efeitos' },
      {
        type: 'code',
        sample: html(`
          <!--                 visível  foco  clique  árvore de acess.  envio do form -->
          <!-- hidden          não      não   não     não               (o campo vai)  -->
          <!-- inert           sim      não   não     não               (o campo vai)  -->
          <!-- aria-hidden     sim      SIM   sim     não                              -->
          <!-- tabindex="-1"   sim      só script; clique sim; árvore sim               -->
          <!-- disabled        sim      não   não     sim, como indisponível; não é enviado -->
        `),
        explanation: [
          '`hidden` esconde de todos; `inert` mantém visível e desativa a interação; `aria-hidden` esconde só das tecnologias assistivas, deixando o foco possível, o que gera a falha estudada na aula 1.3.',
          '`tabindex="-1"` tira um único elemento da sequência do `Tab`, sem afetar os descendentes nem o clique.',
          '`disabled` vale para controles de formulário: o controle aparece como indisponível, é anunciado assim e não é enviado. É a escolha quando a pessoa precisa **saber** que a opção existe, mas não está disponível.',
        ],
      },
      {
        type: 'example',
        title: 'Painel lateral com o conteúdo principal inerte',
        text: 'Cole no laboratório (HTML). Clique em "Filtros", tente usar `Tab` e clicar nos botões da página; feche com o botão do painel ou com `Esc`. No laboratório, o foco por script só funciona depois de uma interação sua com a visualização, uma proteção do navegador para conteúdo de outra origem.',
        sample: html(`
          <button type="button" id="abrir">Filtros</button>
          <main id="principal">
            <button type="button" onclick="console.log('clicou na página')">Botão da página</button>
            <a href="#">Link da página</a>
          </main>

          <aside id="painel" hidden aria-labelledby="titulo-painel">
            <h2 id="titulo-painel" tabindex="-1">Filtros de busca</h2>
            <label><input type="checkbox"> Só gratuitos</label>
            <button type="button" id="fechar">Fechar filtros</button>
          </aside>

          <style>
            [inert] { opacity: 0.5; }
          </style>

          <script>
            const abrir = document.getElementById('abrir');
            const painel = document.getElementById('painel');
            const principal = document.getElementById('principal');

            function abrirPainel() {
              painel.hidden = false;
              principal.inert = true;
              abrir.inert = true;
              painel.querySelector('h2').focus();
            }

            function fecharPainel() {
              painel.hidden = true;
              principal.inert = false;
              abrir.inert = false;
              abrir.focus();
            }

            abrir.addEventListener('click', () => {
              abrirPainel();
              principal.querySelector('button').focus(); // tentativa de focar o conteúdo inerte
              console.log('após focus() no conteúdo inerte, o foco está em:', document.activeElement.textContent);
            });
            document.getElementById('fechar').addEventListener('click', fecharPainel);
            painel.addEventListener('keydown', (e) => e.key === 'Escape' && fecharPainel());
          </script>
        `),
        explanation: [
          'Ao clicar em "Filtros", o script abre o painel e, de propósito, tenta focar o botão da página: o console mostra que o foco continua no título "Filtros de busca", porque `focus()` não tem efeito em conteúdo inerte.',
          'Enquanto o painel está aberto, o `Tab` percorre só o painel (e os controles do navegador), e cliques na página não chegam aos botões.',
          'Ao fechar, `inert` é removido e o foco volta ao botão "Filtros", como nos padrões das aulas 1.2 e 3.2. Para um painel que **bloqueia** a página, um `<dialog>` modal faria tudo isso sozinho; `inert` é útil quando a estrutura não é um diálogo, ou quando só uma parte da página deve ficar inativa.',
        ],
      },
      { type: 'heading', text: 'Outros usos' },
      {
        type: 'list',
        items: [
          '**Formulário em etapas**: as etapas seguintes ficam visíveis (para a pessoa saber o que vem), mas com `inert` até a atual ser concluída.',
          '**Carrossel**: slides fora da área visível recebem `inert`, para que o `Tab` não leve a links invisíveis.',
          '**Animação de saída**: durante a animação de fechamento de um painel, ele recebe `inert`, para que não seja usado enquanto desaparece.',
        ],
      },
      {
        type: 'comparison',
        title: 'Desativando a página enquanto um painel está aberto',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              principal.setAttribute('aria-hidden', 'true');
            `),
            comment:
              'O leitor de tela deixa de ver a página, mas o `Tab` continua chegando aos links e botões dela: o foco vai para elementos que não são anunciados, a falha da aula 1.3.',
          },
          {
            verdict: 'correta',
            sample: js(`
              principal.setAttribute('aria-hidden', 'true');
              principal.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach((el) => {
                el.dataset.tabindexAnterior = el.getAttribute('tabindex') ?? '';
                el.setAttribute('tabindex', '-1');
              });
              // ... e o inverso ao fechar, restaurando cada tabindex
            `),
            comment:
              'Funciona para o `Tab` e para o leitor de tela, mas o seletor pode esquecer elementos focáveis (`summary`, `[contenteditable]`, `iframe`), o clique continua ativo e restaurar os valores anteriores é frágil.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              principal.inert = true;   // ao abrir
              principal.inert = false;  // ao fechar
            `),
            comment:
              'Um atributo desativa foco, clique, busca e árvore de acessibilidade de toda a região, para qualquer elemento, presente ou futuro. Combinado com um estilo `[inert]`, o estado também fica claro visualmente.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Formulário em três etapas',
        text: 'Faça no laboratório.',
        steps: [
          'Crie três `<fieldset>` (Dados pessoais, Endereço, Pagamento), todos visíveis, cada um com um campo e um botão "Continuar".',
          'Deixe a segunda e a terceira etapas com `inert` e estilize `[inert]` com opacidade reduzida.',
          'Ao clicar em "Continuar" de uma etapa com o campo preenchido, remova `inert` da próxima, aplique-o à atual e mova o foco para a legenda da próxima etapa.',
          'Teste com o `Tab` e registre no console, a cada etapa, quantos elementos inertes existem (`document.querySelectorAll("[inert]").length`).',
        ],
        expected:
          'Ao carregar, o `Tab` percorre só a primeira etapa, e o console registra 2 elementos inertes. Após cada "Continuar", a etapa seguinte fica ativa, a anterior fica inerte e o foco vai para a nova legenda. As etapas inertes continuam visíveis, com opacidade reduzida.',
        hint: 'Para focar a legenda, dê a ela `tabindex="-1"`. Decida se a pessoa deve poder voltar às etapas anteriores: nesse caso, mantenha-as ativas e deixe inertes apenas as futuras.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `aria-hidden` para desativar regiões interativas',
        description: 'O foco continua chegando aos controles escondidos. Use `inert` ou `hidden`.',
      },
      {
        title: 'Conteúdo inerte sem indicação visual',
        description:
          '`inert` não muda a aparência. Sem um estilo, a pessoa clica e nada acontece, sem saber por quê.',
      },
      {
        title: 'Esquecer de remover o `inert`',
        description:
          'Se o painel fecha por um caminho que não remove o atributo (por exemplo, navegação), a página fica inutilizável. Centralize a abertura e o fechamento em funções únicas.',
      },
      {
        title: 'Usar `inert` onde cabe `disabled`',
        description:
          'Uma opção indisponível que a pessoa precisa conhecer deve continuar anunciada. `disabled` informa "indisponível"; `inert` a remove da árvore.',
      },
    ],
    reflection: [
      {
        question:
          'Por que `inert` remove o conteúdo da árvore de acessibilidade, além de impedir o foco?',
        answer:
          'Porque um conteúdo que não pode ser usado, mas continua sendo lido, confunde: o leitor anunciaria botões e links que não respondem. Remover da árvore mantém coerentes o que é anunciado e o que pode ser feito.',
      },
      {
        question: 'Quando usar `<dialog>` modal em vez de aplicar `inert` à página manualmente?',
        answer:
          'Quando a sobreposição bloqueia a página e exige uma resposta. O `<dialog>` com `showModal()` torna o resto inerte, trata o `Esc` e devolve o foco automaticamente. `inert` manual faz sentido quando a estrutura não é um diálogo ou quando só uma parte da página deve ficar inativa.',
      },
    ],
    summary: [
      '`inert` desativa foco, clique, busca e árvore de acessibilidade de um elemento e de seus descendentes.',
      'O conteúdo inerte continua visível e precisa de uma indicação visual.',
      '`aria-hidden` sozinho não impede o foco; `tabindex="-1"` afeta só um elemento.',
      '`disabled` é para controles indisponíveis que devem continuar anunciados.',
      'Diálogos modais aplicam o efeito de `inert` ao fundo automaticamente.',
    ],
    glossary: [
      {
        term: '`inert`',
        definition:
          'Atributo que torna um elemento e seus descendentes não interativos e ausentes da árvore de acessibilidade.',
      },
      {
        term: 'Região inativa',
        definition: 'Parte visível da interface que não deve ser usada no momento.',
      },
      {
        term: '`disabled`',
        definition:
          'Atributo de controles de formulário que os torna indisponíveis, sem removê-los da árvore.',
      },
    ],
    nextStep:
      'O módulo 4 passa dos elementos nativos à criação dos seus próprios elementos, com `<template>`, Custom Elements e Shadow DOM.',
    selfCheck: [
      {
        question: 'Um elemento com `inert` continua visível?',
        answer: 'Sim; ele só deixa de ser interativo e de ser lido.',
      },
      {
        question: 'Por que `aria-hidden` não basta para desativar uma região com botões?',
        answer: 'Porque os botões continuam recebendo foco pelo teclado.',
      },
      {
        question: '`focus()` funciona em um elemento dentro de uma região inerte?',
        answer: 'Não; o foco não muda.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'HTML inert global attribute',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Global_attributes/inert`,
      },
      {
        title: 'HTML Living Standard — The inert attribute',
        source: 'WHATWG (em inglês)',
        url: `${WHATWG}/interaction.html#the-inert-attribute`,
      },
      {
        title: 'aria-hidden',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden`,
      },
    ],
  },
};
