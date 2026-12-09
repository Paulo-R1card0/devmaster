import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN } from './helpers';

// JavaScript Intermediário — Módulo 2: Manipulação do DOM

export const MODULE_2: CourseLessonContent = {
  'o-que-e-o-dom': {
    introduction: [
      'No JavaScript Básico (aula 5.3) você selecionou elementos e alterou textos e classes. Para construir interfaces maiores, é preciso entender o que existe por trás dessas operações: o DOM não é o seu arquivo HTML, e sim uma estrutura viva que o navegador monta a partir dele, corrige, e que muda a cada operação do seu script.',
      'Nesta aula você vai diferenciar o código HTML do DOM, conhecer os tipos de nós e entender por que algumas listas de elementos se atualizam sozinhas e outras não.',
    ],
    objectives: [
      'Diferenciar o código HTML recebido do DOM montado e corrigido pelo navegador',
      'Identificar nós de elemento, de texto e de comentário e as propriedades que os percorrem',
      'Diferenciar coleções vivas (`HTMLCollection`) de estáticas (`NodeList` de `querySelectorAll`)',
      'Inspecionar o DOM no DevTools e relacioná-lo com o código-fonte',
    ],
    priorKnowledge: [
      '`querySelector`, `textContent` e `classList` (JavaScript Básico, aula 5.3).',
      'Arrays e objetos (módulo 1).',
    ],
    body: [
      { type: 'heading', text: 'O HTML é a receita; o DOM é o prato' },
      {
        type: 'paragraph',
        text: 'O navegador lê o HTML e monta uma árvore de objetos, o **Document Object Model**. Cada elemento, cada trecho de texto e cada comentário vira um objeto (um **nó**) com propriedades e métodos. O seu script trabalha com essa árvore, não com o arquivo. Por isso o Ctrl+U (código-fonte) e o painel Elementos do DevTools podem mostrar coisas diferentes: o primeiro mostra o arquivo; o segundo, o DOM atual.',
      },
      {
        type: 'code',
        sample: html(`
          <table>
            <tr><td>Maçã</td></tr>
          </table>
          <p>Primeiro<p>Segundo
        `),
        explanation: [
          'No DOM, a tabela ganha um `tbody` que não está no código: o navegador o insere automaticamente.',
          'Os parágrafos sem fechamento são fechados pelo navegador. O DOM tem dois `p` completos.',
          'Por isso `document.querySelector("table > tr")` não encontra nada: no DOM, o `tr` é filho do `tbody`.',
        ],
      },
      { type: 'heading', text: 'Tipos de nós' },
      {
        type: 'code',
        sample: js(`
          const lista = document.querySelector('ul');
          console.log(lista.childNodes.length); // inclui nós de texto (quebras de linha)
          console.log(lista.children.length);   // só elementos

          const primeiro = lista.firstElementChild;
          console.log(primeiro.nodeType);         // 1: elemento
          console.log(primeiro.firstChild.nodeType); // 3: texto
          console.log(primeiro.nextElementSibling);  // próximo item
          console.log(primeiro.parentElement === lista); // true
        `),
        explanation: [
          'As quebras de linha e os espaços entre as tags viram **nós de texto**. `childNodes` e `firstChild` os incluem; `children` e `firstElementChild` não.',
          'No dia a dia, prefira as propriedades com "Element" no nome: `children`, `firstElementChild`, `nextElementSibling`, `parentElement`.',
        ],
      },
      { type: 'heading', text: 'Coleções vivas e estáticas' },
      {
        type: 'code',
        sample: js(`
          const vivos = document.getElementsByClassName('item');   // HTMLCollection, viva
          const estaticos = document.querySelectorAll('.item');      // NodeList, estática

          document.querySelector('ul').append(Object.assign(document.createElement('li'), {
            className: 'item',
            textContent: 'Novo',
          }));

          console.log(vivos.length);     // já inclui o novo item
          console.log(estaticos.length); // continua com o valor antigo
        `),
        explanation: [
          'Uma coleção **viva** reflete o DOM a cada acesso. Percorrê-la enquanto se removem elementos pode pular itens.',
          'A `NodeList` de `querySelectorAll` é uma fotografia do momento da consulta. É a mais previsível e tem `forEach`.',
          'Para usar métodos de array (`map`, `filter`), converta: `Array.from(lista)` ou `[...lista]`.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'O DOM no console',
        text: 'No painel Elementos, selecione um elemento e digite `$0` no console: ele se refere ao elemento selecionado. `$0.children`, `$0.parentElement` e `$0.textContent` ajudam a explorar a árvore.',
      },
      {
        type: 'comparison',
        title: 'Removendo todos os itens marcados como concluídos',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const concluidos = document.getElementsByClassName('concluido');
              for (let i = 0; i < concluidos.length; i++) {
                concluidos[i].remove();
              }
            `),
            comment:
              'A coleção é viva: ao remover o item 0, o seguinte passa a ser o 0, e o laço pula para o 1. Metade dos itens fica na página.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const concluidos = document.getElementsByClassName('concluido');
              while (concluidos.length > 0) {
                concluidos[0].remove();
              }
            `),
            comment:
              'Funciona aproveitando a coleção viva, mas o comportamento depende de entender essa particularidade.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              for (const item of document.querySelectorAll('.concluido')) {
                item.remove();
              }
            `),
            comment: 'A coleção estática não muda durante o laço: o código faz o que parece fazer.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Explorando a árvore',
        steps: [
          'Execute o exemplo e compare `childNodes.length` com `children.length`. Explique a diferença.',
          'Abra o painel Elementos do DevTools do navegador (fora do laboratório, em uma página com tabela) e procure o `tbody` inserido automaticamente.',
          'Clique no botão "Concluir todos" e observe que alguns itens continuam sem a classe.',
          'Corrija o código trocando a coleção viva por `querySelectorAll`.',
        ],
        sample: html(`
          <ul id="tarefas">
            <li class="pendente">Ler capítulo 3</li>
            <li class="pendente">Fazer exercícios</li>
            <li class="pendente">Revisar anotações</li>
            <li class="pendente">Enviar resumo</li>
          </ul>
          <button type="button" id="concluir">Concluir todos</button>
          <script>
            const ul = document.querySelector('#tarefas');
            console.log('childNodes:', ul.childNodes.length, 'children:', ul.children.length);

            document.querySelector('#concluir').addEventListener('click', () => {
              const pendentes = document.getElementsByClassName('pendente');
              for (let i = 0; i < pendentes.length; i++) {
                pendentes[i].className = 'concluido';
              }
              console.log('Ainda pendentes:', document.querySelectorAll('.pendente').length);
            });
          </script>
          <style>.concluido { text-decoration: line-through; color: #64748b; }</style>
        `),
        expected:
          '`childNodes` conta 9 nós (4 elementos e 5 de texto) e `children` conta 4. Com a coleção viva, 2 itens continuam pendentes; com `querySelectorAll`, todos são concluídos.',
        hint: 'Trocar `className` tira o item da coleção `pendente` na hora, e os índices se deslocam.',
      },
    ],
    mistakes: [
      {
        title: 'Esperar que o DOM seja igual ao HTML',
        description:
          'O navegador insere e corrige elementos. Consulte o painel Elementos, não o código-fonte.',
      },
      {
        title: 'Usar `firstChild` esperando um elemento',
        description:
          'Ele devolve o primeiro nó, que costuma ser texto (uma quebra de linha). Use `firstElementChild`.',
      },
      {
        title: 'Alterar uma coleção viva enquanto a percorre',
        description: 'Itens são pulados. Use `querySelectorAll` ou converta para array antes.',
      },
    ],
    reflection: [
      {
        question: 'Por que entender o DOM ajuda a depurar erros de "elemento não encontrado"?',
        answer:
          'Porque o seletor é testado contra o DOM atual, que pode ter elementos inseridos, corrigidos ou ainda não criados. Conferir no painel Elementos mostra a estrutura real em que o seletor está sendo aplicado.',
      },
      {
        question: 'Quando uma coleção viva pode ser útil?',
        answer:
          'Quando você quer sempre o estado atual sem consultar de novo, como contar quantos itens existem depois de várias inserções. Na maioria das vezes, porém, a previsibilidade da coleção estática vale mais.',
      },
    ],
    summary: [
      'O DOM é a árvore de objetos montada pelo navegador a partir do HTML, que pode corrigir e inserir elementos.',
      'Há nós de elemento, de texto e de comentário; propriedades com "Element" ignoram texto.',
      '`getElementsBy...` devolve coleções vivas; `querySelectorAll`, estáticas.',
      'Converta coleções com `Array.from` para usar métodos de array.',
    ],
    glossary: [
      {
        term: 'DOM',
        definition: 'Representação da página como árvore de objetos manipulável por scripts.',
      },
      {
        term: 'Nó',
        definition: 'Cada objeto da árvore: elemento, texto, comentário ou o próprio documento.',
      },
      {
        term: 'Coleção viva',
        definition: 'Lista de nós que se atualiza automaticamente quando o DOM muda.',
      },
    ],
    nextStep:
      'Com a árvore em mente, a próxima aula aprofunda a seleção: buscar dentro de um elemento, subir até um ancestral e lidar com elementos que não existem.',
    selfCheck: [
      {
        question: 'Por que `table > tr` pode não encontrar nada?',
        answer: 'Porque o navegador insere um `tbody` entre a tabela e as linhas.',
      },
      {
        question: 'Qual a diferença entre `children` e `childNodes`?',
        answer: '`children` contém só elementos; `childNodes` inclui nós de texto e comentários.',
      },
      {
        question: 'A lista de `querySelectorAll` muda quando um elemento é removido?',
        answer: 'Não; ela é estática.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Document Object Model (DOM)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Document_Object_Model`,
      },
      {
        title: 'Node',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Node`,
      },
      {
        title: 'NodeList',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/NodeList`,
      },
    ],
  },

  'selecionando-elementos': {
    introduction: [
      'Em páginas pequenas, `document.querySelector` resolve tudo. Em interfaces com vários componentes iguais (dez cartões de produto, cada um com seu botão), a pergunta muda: não é "qual botão existe na página?", mas "qual é o preço **deste** cartão?". Nesta aula você vai selecionar com escopo, subir na árvore com `closest`, testar elementos com `matches` e tratar a ausência de um elemento sem quebrar o script.',
    ],
    objectives: [
      'Selecionar elementos dentro de um escopo chamando `querySelector` a partir de um elemento',
      'Usar `closest` para encontrar o ancestral de um componente a partir de um elemento interno',
      'Verificar se um elemento corresponde a um seletor com `matches`',
      'Tratar a ausência de elementos com verificações e o encadeamento opcional',
    ],
    priorKnowledge: ['O DOM e seus nós (aula 2.1).', 'Seletores CSS (CSS Básico, módulo 2).'],
    body: [
      { type: 'heading', text: 'Selecionando dentro de um elemento' },
      {
        type: 'code',
        sample: js(`
          const cartao = document.querySelector('[data-produto="42"]');
          const preco = cartao.querySelector('.preco');       // só dentro do cartão
          const botoes = cartao.querySelectorAll('button');
        `),
        explanation: [
          '`querySelector` e `querySelectorAll` existem em qualquer elemento, não só em `document`. A busca fica restrita aos descendentes.',
          'Isso evita pegar o `.preco` de outro cartão e deixa o código independente do resto da página.',
        ],
      },
      { type: 'heading', text: 'Subindo com `closest`' },
      {
        type: 'code',
        sample: js(`
          botao.addEventListener('click', () => {
            const cartao = botao.closest('.cartao');
            const nome = cartao.querySelector('.cartao__nome').textContent;
            console.log('Adicionar ao carrinho:', nome);
          });
        `),
        explanation: [
          '`closest(seletor)` sobe a partir do próprio elemento até encontrar um ancestral que corresponda, ou devolve `null`.',
          'O padrão "sobe até o componente, depois desce até a parte" funciona para qualquer número de cartões, sem `id`s.',
          '`parentElement.parentElement` faria o mesmo, mas quebraria assim que alguém acrescentasse um `div` na estrutura.',
        ],
      },
      { type: 'heading', text: 'Testando com `matches`' },
      {
        type: 'code',
        sample: js(`
          if (elemento.matches('button:not(:disabled)')) {
            // é um botão ativo
          }
        `),
        explanation: [
          '`matches` devolve `true` ou `false` conforme o elemento corresponda ao seletor. Aceita qualquer seletor CSS, inclusive pseudo-classes.',
          'É muito usado com delegação de eventos (aula 3.4).',
        ],
      },
      { type: 'heading', text: 'E se o elemento não existir?' },
      {
        type: 'code',
        sample: js(`
          const aviso = document.querySelector('.aviso');
          aviso.textContent = 'Salvo!'; // TypeError se .aviso não existir

          // 1. verificar
          if (aviso) aviso.textContent = 'Salvo!';

          // 2. encadeamento opcional: só lê
          const texto = document.querySelector('.aviso')?.textContent ?? '';
        `),
        explanation: [
          '`querySelector` devolve `null` quando não encontra nada, e acessar uma propriedade de `null` lança `TypeError: Cannot set properties of null`.',
          '`?.` interrompe a expressão e devolve `undefined` se o lado esquerdo for `null` ou `undefined`. `??` fornece um valor padrão.',
          'O encadeamento opcional não pode ficar do lado esquerdo de uma atribuição: `aviso?.textContent = ...` é erro de sintaxe.',
          'Se o elemento é obrigatório para o script funcionar, falhar cedo com uma mensagem clara é melhor que esconder o problema.',
        ],
      },
      {
        type: 'comparison',
        title: 'Botão "Remover" de cada item de uma lista',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              for (const botao of document.querySelectorAll('.remover')) {
                botao.addEventListener('click', () => {
                  botao.parentElement.parentElement.remove();
                });
              }
            `),
            comment:
              'Depende da profundidade exata do botão: ao envolvê-lo em um `div` de ações, o código passa a remover o elemento errado.',
          },
          {
            verdict: 'correta',
            sample: js(`
              for (const botao of document.querySelectorAll('.remover')) {
                botao.addEventListener('click', () => {
                  botao.closest('li').remove();
                });
              }
            `),
            comment:
              'Independe da profundidade. Se a lista mudar de `li` para `article`, o seletor precisa mudar.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const lista = document.querySelector('[data-lista="tarefas"]');
              for (const botao of lista.querySelectorAll('[data-acao="remover"]')) {
                botao.addEventListener('click', () => {
                  botao.closest('[data-item]')?.remove();
                });
              }
            `),
            comment:
              'A busca fica restrita à lista, os ganchos são atributos de dados (independentes de tags e classes) e o `?.` protege contra um item já removido.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Carrinho com vários produtos',
        steps: [
          'Complete o ouvinte para que cada botão mostre no console o nome e o preço do **seu** produto.',
          'Use `closest` para chegar ao cartão e `querySelector` a partir dele.',
          'Acrescente um quarto cartão sem preço e trate a ausência com `?.` e `??`, exibindo "Preço sob consulta".',
        ],
        sample: html(`
          <article class="produto" data-produto><h3 class="nome">Caderno</h3><p class="preco">R$ 18,00</p><button type="button">Adicionar</button></article>
          <article class="produto" data-produto><h3 class="nome">Caneta</h3><p class="preco">R$ 4,50</p><button type="button">Adicionar</button></article>
          <article class="produto" data-produto><h3 class="nome">Mochila</h3><p class="preco">R$ 159,90</p><div><button type="button">Adicionar</button></div></article>
          <script>
            for (const botao of document.querySelectorAll('[data-produto] button')) {
              botao.addEventListener('click', () => {
                // encontre o cartão deste botão e leia o nome e o preço
              });
            }
          </script>
        `),
        expected:
          'Cada clique mostra o nome e o preço do próprio produto, inclusive na mochila, cujo botão está dentro de um `div`; o produto sem preço mostra "Preço sob consulta".',
        hint: '`const cartao = botao.closest("[data-produto]");`',
      },
    ],
    mistakes: [
      {
        title: 'Buscar no documento inteiro',
        description:
          'Com vários componentes iguais, `document.querySelector` pega sempre o primeiro. Busque a partir do componente.',
      },
      {
        title: 'Cadeias de `parentElement`',
        description: 'Quebram quando a estrutura muda. Use `closest`.',
      },
      {
        title: '`?.` em atribuições',
        description:
          '`el?.textContent = "x"` é erro de sintaxe. Verifique com `if` antes de atribuir.',
      },
    ],
    reflection: [
      {
        question: 'Por que o padrão "subir com `closest`, descer com `querySelector`" escala bem?',
        answer:
          'Porque cada componente é tratado de forma isolada, sem `id`s únicos e sem depender da posição na página. Funciona igual com um ou cem componentes e resiste a mudanças de estrutura interna.',
      },
      {
        question: 'Quando é melhor deixar o script falhar do que usar `?.`?',
        answer:
          'Quando o elemento é essencial e sua ausência indica um erro de HTML ou de carregamento. Esconder a falha com `?.` faz a funcionalidade parar sem aviso; uma mensagem de erro clara aponta a causa.',
      },
    ],
    summary: [
      '`querySelector` em um elemento busca só entre seus descendentes.',
      '`closest` sobe até o ancestral mais próximo que corresponda ao seletor.',
      '`matches` testa se um elemento corresponde a um seletor.',
      '`querySelector` devolve `null`; trate a ausência com `if`, `?.` e `??`.',
    ],
    glossary: [
      {
        term: 'Escopo de busca',
        definition: 'Elemento a partir do qual uma seleção é feita.',
      },
      {
        term: 'Ancestral',
        definition: 'Elemento acima de outro na árvore: pai, avô e assim por diante.',
      },
      {
        term: 'Encadeamento opcional (`?.`)',
        definition:
          'Operador que interrompe o acesso a propriedades quando o valor é `null` ou `undefined`.',
      },
    ],
    nextStep:
      'Encontrado o elemento, a próxima aula trata de alterá-lo do jeito certo: propriedades e atributos, classes, `dataset` e `hidden`.',
    selfCheck: [
      {
        question: 'O que `botao.closest(".cartao")` devolve se nenhum ancestral tiver essa classe?',
        answer: '`null`.',
      },
      {
        question: 'Qual expressão lê o texto de `.aviso` ou devolve "" se ele não existir?',
        answer: '`document.querySelector(".aviso")?.textContent ?? ""`.',
      },
      {
        question: '`closest` considera o próprio elemento?',
        answer: 'Sim; se ele corresponder ao seletor, é devolvido.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: 'Element: closest() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Element/closest`,
      },
      {
        title: 'Element: querySelector() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Element/querySelector`,
      },
      {
        title: 'Optional chaining (?.)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Operators/Optional_chaining`,
      },
    ],
  },

  'alterando-textos-atributos-e-classes': {
    introduction: [
      'Alterar um elemento parece simples: `elemento.algo = valor`. Mas há dois mundos que se parecem: **atributos**, que estão no HTML, e **propriedades**, que estão no objeto do DOM. Na maioria das vezes eles andam juntos; em alguns casos importantes, como o valor de um campo, não. Nesta aula você vai entender essa diferença e escolher a forma certa de refletir estados na interface.',
    ],
    objectives: [
      'Diferenciar atributos HTML de propriedades do DOM, em especial em `value` e `checked`',
      'Escolher entre `textContent`, `innerText` e `innerHTML` para alterar texto',
      'Representar estados com `classList.toggle`, `dataset`, `hidden` e atributos ARIA',
      'Prever o resultado de `getAttribute` e da propriedade correspondente após uma interação',
    ],
    priorKnowledge: [
      'Seleção de elementos (aula 2.2).',
      'Atributos `data-*` e estados com atributos nativos (HTML Intermediário, aula 5.2).',
    ],
    body: [
      { type: 'heading', text: 'Atributos e propriedades' },
      {
        type: 'code',
        sample: js(`
          // HTML: <input id="nome" value="Ana">
          const campo = document.querySelector('#nome');
          // a pessoa apaga e digita "Bia"

          campo.value;                 // "Bia"  (propriedade: valor atual)
          campo.getAttribute('value'); // "Ana"  (atributo: valor inicial)
          campo.defaultValue;          // "Ana"
        `),
        explanation: [
          'O atributo `value` é o valor **inicial**. A propriedade `value` é o valor **atual**, que muda com a digitação.',
          'O mesmo vale para `checked`: o atributo diz se a caixa começa marcada; a propriedade diz se está marcada agora.',
          'Para ler e alterar o estado atual, use propriedades. `setAttribute` serve para atributos sem propriedade correspondente (como `aria-*`) e para definir o estado inicial.',
        ],
      },
      { type: 'heading', text: 'Alterando texto' },
      {
        type: 'list',
        items: [
          '`textContent`: lê e escreve **texto puro**. Qualquer `<` vira o caractere `<`, não uma tag. É a escolha padrão.',
          '`innerText`: como `textContent`, mas considera o CSS (ignora texto escondido) e é mais lento, porque calcula o layout.',
          '`innerHTML`: interpreta o texto como HTML. Nunca use com dados vindos de pessoas ou de APIs (aula 2.4).',
        ],
      },
      { type: 'heading', text: 'Refletindo estados' },
      {
        type: 'code',
        sample: js(`
          const botao = document.querySelector('[data-alterna="filtros"]');
          const painel = document.querySelector('#painel-filtros');

          botao.addEventListener('click', () => {
            const aberto = botao.getAttribute('aria-expanded') === 'true';
            botao.setAttribute('aria-expanded', String(!aberto));
            painel.hidden = aberto;
            botao.classList.toggle('botao--ativo', !aberto);
          });
        `),
        explanation: [
          '`aria-expanded` informa o estado ao leitor de tela; atributos ARIA são sempre texto, por isso `String(...)`.',
          '`hidden` é uma propriedade booleana que esconde o elemento para todos.',
          '`classList.toggle(classe, condição)` adiciona quando a condição é verdadeira e remove quando é falsa. Sem o segundo argumento, inverte a classe, o que pode deixar o estado dessincronizado.',
          'Uma única fonte (`aberto`) decide os três: a interface não fica em estados contraditórios.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Estilo inline só para valores calculados',
        text: '`elemento.style.width = "40%"` é útil para valores que vêm de dados, como a largura de uma barra de progresso. Para estados (ativo, aberto, com erro), troque classes ou atributos e deixe a aparência no CSS. Uma alternativa elegante é definir uma custom property: `barra.style.setProperty("--progresso", "40%")`.',
      },
      {
        type: 'comparison',
        title: 'Marcar uma tarefa como concluída',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              item.style.textDecoration = 'line-through';
              item.style.color = 'gray';
              item.innerHTML = item.innerHTML + ' ✔';
            `),
            comment:
              'A aparência fica no JavaScript, o estado não existe em lugar nenhum além do estilo, e `innerHTML` recria o conteúdo, apagando ouvintes de eventos dos filhos.',
          },
          {
            verdict: 'correta',
            sample: js(`
              item.classList.add('concluida');
            `),
            comment:
              'A aparência volta para o CSS. O estado, porém, só é visual: o leitor de tela não sabe que a tarefa foi concluída, e desmarcar exige outro código.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const caixa = item.querySelector('input[type="checkbox"]');
              caixa.checked = concluida;
              item.dataset.estado = concluida ? 'concluida' : 'pendente';
            `),
            comment:
              'O estado está em um controle nativo, anunciado e operável por teclado, e em um atributo de dados que o CSS usa (`[data-estado="concluida"]`). Marcar e desmarcar são o mesmo código.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Painel que abre e fecha',
        steps: [
          'Execute o exemplo: o botão abre o painel, mas o leitor de tela não sabe o estado e o texto do botão não muda.',
          'Reescreva o ouvinte com uma variável `aberto` que controla `aria-expanded`, `hidden` e o texto do botão.',
          'Digite no campo e compare, no console, `campo.value` com `campo.getAttribute("value")`.',
        ],
        sample: html(`
          <button type="button" id="alternar" aria-controls="painel">Mostrar filtros</button>
          <div id="painel" style="display:none">
            <label>Cidade <input id="cidade" value="Recife"></label>
          </div>
          <script>
            const botao = document.querySelector('#alternar');
            const painel = document.querySelector('#painel');
            botao.addEventListener('click', () => {
              painel.style.display = painel.style.display === 'none' ? 'block' : 'none';
            });
            document.querySelector('#cidade').addEventListener('change', (e) => {
              console.log('value:', e.target.value, '| atributo:', e.target.getAttribute('value'));
            });
          </script>
        `),
        expected:
          'O botão alterna `aria-expanded` entre "true" e "false", o painel usa `hidden` e o texto muda para "Esconder filtros". No console, `value` mostra o texto digitado e o atributo continua "Recife".',
        hint: 'Comece com `aria-expanded="false"` e `hidden` no HTML, em vez do `style`.',
      },
    ],
    mistakes: [
      {
        title: 'Ler `getAttribute("value")` para saber o que foi digitado',
        description: 'O atributo guarda o valor inicial. Use a propriedade `value`.',
      },
      {
        title: '`classList.toggle` sem condição',
        description:
          'Inverte a classe e pode dessincronizar do estado real. Passe a condição como segundo argumento.',
      },
      {
        title: 'Estados só no estilo inline',
        description:
          'A aparência se espalha pelo JavaScript e o estado não é anunciado. Use classes, atributos e ARIA.',
      },
    ],
    reflection: [
      {
        question: 'Por que é útil ter uma única variável decidindo vários atributos?',
        answer:
          'Porque garante que todos fiquem coerentes: o painel nunca está visível com `aria-expanded="false"`. Quando cada atributo é alternado separadamente, basta um erro para a interface dizer uma coisa e mostrar outra.',
      },
      {
        question: 'Em que situação `getAttribute("value")` é útil?',
        answer:
          'Para saber o valor original de um campo, por exemplo, para detectar se a pessoa alterou algo ou para restaurar o valor inicial.',
      },
    ],
    summary: [
      'Atributos guardam o estado inicial; propriedades, o estado atual (`value`, `checked`).',
      '`textContent` para texto; `innerHTML` nunca com dados externos.',
      'Reflita estados com `classList.toggle(classe, condição)`, `dataset`, `hidden` e ARIA.',
      'Uma única fonte de verdade decide todos os atributos de um estado.',
    ],
    glossary: [
      {
        term: 'Atributo',
        definition: 'Informação escrita na tag HTML, lida com `getAttribute`.',
      },
      {
        term: 'Propriedade (do DOM)',
        definition: 'Valor do objeto que representa o elemento, como `value` e `hidden`.',
      },
      {
        term: 'Fonte de verdade',
        definition:
          'O lugar único de onde um estado é lido para atualizar o restante da interface.',
      },
    ],
    nextStep:
      'Até aqui você alterou elementos existentes. A próxima aula trata de criar, inserir e remover elementos com segurança.',
    selfCheck: [
      {
        question:
          'Um campo começou com `value="10"` e a pessoa digitou 25. O que devolvem `campo.value` e `campo.getAttribute("value")`?',
        answer: '"25" e "10".',
      },
      {
        question: 'O que faz `classList.toggle("ativo", false)`?',
        answer: 'Remove a classe "ativo" (ou mantém ausente).',
      },
      {
        question: 'Por que usar `String(!aberto)` com `setAttribute("aria-expanded", ...)`?',
        answer: 'Porque atributos são texto, e o leitor de tela espera "true" ou "false".',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'HTML attribute reference: content versus IDL attributes',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Attributes`,
      },
      {
        title: 'Element: classList property',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Element/classList`,
      },
      {
        title: 'Node: textContent property',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Node/textContent`,
      },
    ],
  },

  'criando-e-removendo-elementos': {
    introduction: [
      'Interfaces mudam: um item entra na lista, uma mensagem aparece, um cartão é removido. Criar elementos com JavaScript é fácil; criar com **segurança** exige atenção. O atalho de montar HTML com textos e `innerHTML` abre a porta para um dos ataques mais comuns da web, a injeção de scripts (XSS).',
      'Nesta aula você vai criar, inserir, substituir e remover elementos, e entender por que dados nunca devem virar HTML.',
    ],
    objectives: [
      'Criar elementos com `createElement` e inserir com `append`, `prepend`, `before`, `after` e `replaceWith`',
      'Explicar como `innerHTML` com dados externos permite a injeção de scripts (XSS)',
      'Montar estruturas repetidas com o elemento `template` e `cloneNode`',
      'Usar `remove` e `replaceChildren` para remover elementos e limpar contêineres',
    ],
    priorKnowledge: [
      'Alteração de textos e atributos (aula 2.3).',
      'Criar elementos a partir de dados (JavaScript Básico, aula 5.3).',
    ],
    body: [
      { type: 'heading', text: 'Criando e inserindo' },
      {
        type: 'code',
        sample: js(`
          const item = document.createElement('li');
          item.textContent = 'Comprar pão';
          item.dataset.id = '7';

          const lista = document.querySelector('#compras');
          lista.append(item);              // último filho
          lista.prepend(item.cloneNode(true)); // primeiro filho (uma cópia)

          const aviso = document.createElement('p');
          aviso.textContent = 'Lista atualizada.';
          lista.after(aviso);              // depois da lista, como irmão
        `),
        explanation: [
          '`append` e `prepend` inserem dentro, no fim ou no início; `before` e `after` inserem como irmão.',
          'Todos aceitam vários argumentos e também textos: `lista.append(item1, item2, "texto")`.',
          'Um elemento só existe em um lugar: inserir um elemento que já está na página **move** o elemento. Para duplicar, use `cloneNode(true)` (com os descendentes).',
        ],
      },
      { type: 'heading', text: 'Por que não `innerHTML` com dados' },
      {
        type: 'code',
        sample: js(`
          const comentario = '<img src="x" onerror="alert(document.cookie)">';

          // PERIGOSO: o texto vira HTML, e o onerror executa
          lista.innerHTML += '<li>' + comentario + '</li>';

          // SEGURO: o texto continua texto
          const li = document.createElement('li');
          li.textContent = comentario;
          lista.append(li);
        `),
        explanation: [
          'Se um dado vindo de uma pessoa (comentário, nome, mensagem) ou de uma API for inserido com `innerHTML`, qualquer marcação nele é interpretada, inclusive atributos que executam código.',
          'Esse é o ataque de **cross-site scripting** (XSS): o script do atacante roda com as permissões da sua página e pode, por exemplo, ler dados da sessão.',
          '`textContent` trata tudo como texto: o `<img>` aparece literalmente na tela, inofensivo.',
          '`+=` em `innerHTML` também recria todos os filhos, perdendo ouvintes de eventos e o estado de campos.',
        ],
      },
      { type: 'heading', text: 'Estruturas maiores com `template`' },
      {
        type: 'code',
        sample: html(`
          <template id="modelo-cartao">
            <article class="cartao">
              <h3 class="cartao__titulo"></h3>
              <p class="cartao__descricao"></p>
              <button type="button" data-acao="remover">Remover</button>
            </article>
          </template>
          <script>
            const modelo = document.querySelector('#modelo-cartao');
            const cartao = modelo.content.firstElementChild.cloneNode(true);
            cartao.querySelector('.cartao__titulo').textContent = 'Oficina de fotografia';
            cartao.querySelector('.cartao__descricao').textContent = 'Sábado, 14h';
            document.querySelector('#cartoes').append(cartao);
          </script>
        `),
        explanation: [
          'O conteúdo de `template` não é exibido nem executado: é um molde.',
          'A estrutura fica no HTML, legível e editável; o JavaScript só clona e preenche com `textContent`.',
          'O HTML Avançado aprofunda templates e Web Components.',
        ],
      },
      { type: 'heading', text: 'Removendo e substituindo' },
      {
        type: 'list',
        items: [
          '`elemento.remove()`: tira o elemento da página.',
          '`contêiner.replaceChildren()`: remove todos os filhos. Com argumentos, substitui os filhos pelos novos: `lista.replaceChildren(...itens)`.',
          '`antigo.replaceWith(novo)`: troca um elemento por outro na mesma posição.',
        ],
      },
      {
        type: 'comparison',
        title: 'Exibindo o nome digitado em uma mensagem de boas-vindas',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              saudacao.innerHTML = '<strong>Olá, ' + campoNome.value + '!</strong>';
            `),
            comment:
              'Um nome como `<img src=x onerror=...>` executa código. Mesmo sem má intenção, um nome com `<` quebra a mensagem.',
          },
          {
            verdict: 'correta',
            sample: js(`
              saudacao.textContent = 'Olá, ' + campoNome.value + '!';
            `),
            comment: 'Seguro, mas o destaque em negrito se perdeu.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const forte = document.createElement('strong');
              forte.textContent = \`Olá, \${campoNome.value.trim()}!\`;
              saudacao.replaceChildren(forte);
            `),
            comment:
              'A estrutura é criada com elementos e o dado entra só como texto; `replaceChildren` limpa a mensagem anterior.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Mural de recados seguro',
        steps: [
          'Execute o exemplo e publique o recado `<img src=x onerror="console.log(\'executou\')">`. Observe o console.',
          'Reescreva a função `publicar` com `template`, `cloneNode` e `textContent`.',
          'Publique o mesmo recado e confirme que ele aparece como texto e nada é executado.',
          'Implemente o botão "Limpar mural" com `replaceChildren()`.',
        ],
        sample: html(`
          <form id="form"><label>Recado <input id="texto" required></label> <button>Publicar</button></form>
          <button type="button" id="limpar">Limpar mural</button>
          <ul id="mural"></ul>
          <template id="modelo"><li class="recado"><span class="recado__texto"></span></li></template>
          <script>
            const mural = document.querySelector('#mural');
            function publicar(texto) {
              mural.innerHTML += '<li class="recado">' + texto + '</li>';
            }
            document.querySelector('#form').addEventListener('submit', (e) => {
              e.preventDefault();
              publicar(document.querySelector('#texto').value);
            });
          </script>
        `),
        expected:
          'Na versão original, o console mostra "executou". Na versão corrigida, o recado aparece como texto literal, nada é executado, e "Limpar mural" esvazia a lista.',
        hint: '`const item = document.querySelector("#modelo").content.firstElementChild.cloneNode(true);`',
      },
    ],
    mistakes: [
      {
        title: '`innerHTML` com dados externos',
        description: 'Permite XSS. Crie elementos e insira dados com `textContent`.',
      },
      {
        title: 'Esperar que `append` copie',
        description: 'Um elemento existente é movido, não copiado. Use `cloneNode(true)`.',
      },
      {
        title: '`innerHTML +=` para acrescentar',
        description: 'Recria todos os filhos e apaga ouvintes e estados. Use `append`.',
      },
    ],
    reflection: [
      {
        question: 'Por que XSS é perigoso mesmo em um site sem login?',
        answer:
          'Porque o script injetado roda como se fosse da página: pode alterar o conteúdo, redirecionar visitantes para sites falsos, capturar o que é digitado em formulários e usar dados guardados no navegador.',
      },
      {
        question:
          'Que vantagem o `template` traz em relação a criar cada elemento com `createElement`?',
        answer:
          'A estrutura fica no HTML, onde é mais fácil de ler e alterar, e o JavaScript fica curto: clona e preenche. Mudar a marcação do cartão não exige mexer no script.',
      },
    ],
    summary: [
      '`createElement` cria; `append`, `prepend`, `before`, `after` e `replaceWith` inserem.',
      'Inserir um elemento existente o move; `cloneNode(true)` copia.',
      '`innerHTML` com dados externos permite XSS; use `textContent`.',
      '`template` guarda moldes; `remove` e `replaceChildren` removem.',
    ],
    glossary: [
      {
        term: 'XSS (cross-site scripting)',
        definition:
          'Ataque em que um script malicioso é injetado e executado no contexto de uma página.',
      },
      {
        term: '`template`',
        definition: 'Elemento cujo conteúdo serve de molde e não é exibido até ser clonado.',
      },
      {
        term: 'Clonagem profunda',
        definition: 'Cópia de um nó com todos os seus descendentes, feita com `cloneNode(true)`.',
      },
    ],
    nextStep:
      'Criar elementos um a um funciona para mudanças pontuais. A próxima aula mostra como gerar a interface inteira a partir de um array de dados.',
    selfCheck: [
      {
        question: 'Qual a diferença entre `lista.append(item)` e `lista.after(item)`?',
        answer:
          '`append` insere dentro da lista, como último filho; `after` insere depois dela, como irmão.',
      },
      {
        question: 'Por que `textContent` impede XSS?',
        answer: 'Porque o valor é tratado como texto puro; nenhuma marcação é interpretada.',
      },
      {
        question: 'Como esvaziar um contêiner?',
        answer: 'Com `contêiner.replaceChildren()`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Element: append() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Element/append`,
      },
      {
        title: 'Element: innerHTML property — Security considerations',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Element/innerHTML`,
      },
      {
        title: 'Cross-site scripting (XSS)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Security/Attacks/XSS`,
      },
    ],
  },

  'renderizando-listas-a-partir-de-dados': {
    introduction: [
      'Até agora, cada ação mexia diretamente na página: "adicione este `li`", "remova aquele cartão". Com muitas ações, a página e os dados se desencontram: o contador diz 5, a lista mostra 4. Uma forma mais organizada é guardar os dados em um array (o **estado**) e ter uma função que desenha a lista inteira a partir dele (a **renderização**). Cada ação altera o estado e chama a renderização.',
      'Esse padrão é a ideia central de frameworks como Angular, React e Vue. Aqui você vai aplicá-lo com JavaScript puro.',
    ],
    objectives: [
      'Construir uma função de renderização que desenha a interface a partir de um array',
      'Representar o estado vazio e contadores derivados do estado',
      'Identificar itens por `id` estável em `data-id`, e não pela posição',
      'Comparar a atualização direta do DOM com o ciclo "alterar estado, renderizar"',
    ],
    priorKnowledge: [
      'Criação de elementos com `template` (aula 2.4).',
      'Métodos `map`, `filter` e `find` (aula 1.3).',
    ],
    body: [
      { type: 'heading', text: 'Estado e renderização' },
      {
        type: 'code',
        sample: js(`
          const estado = {
            tarefas: [
              { id: 1, titulo: 'Ler capítulo 3', feita: false },
              { id: 2, titulo: 'Resolver exercícios', feita: true },
            ],
          };

          const lista = document.querySelector('#lista');
          const contador = document.querySelector('#contador');
          const vazio = document.querySelector('#vazio');

          function render() {
            const itens = estado.tarefas.map(criarItem);
            lista.replaceChildren(...itens);

            const pendentes = estado.tarefas.filter((t) => !t.feita).length;
            contador.textContent = \`\${pendentes} pendente(s)\`;
            vazio.hidden = estado.tarefas.length > 0;
          }

          function criarItem(tarefa) {
            const li = document.createElement('li');
            li.dataset.id = String(tarefa.id);
            li.textContent = tarefa.titulo;
            li.classList.toggle('feita', tarefa.feita);
            return li;
          }

          render();
        `),
        explanation: [
          'O estado é a única fonte de verdade. A lista, o contador e a mensagem de vazio são **derivados** dele.',
          '`render` não sabe o que mudou: desenha tudo de novo. Para listas de dezenas ou poucas centenas de itens, isso é rápido o suficiente.',
          '`criarItem` é uma função pura de dados para elemento: recebe uma tarefa e devolve um `li`.',
        ],
      },
      { type: 'heading', text: 'Alterar o estado, depois renderizar' },
      {
        type: 'code',
        sample: js(`
          function adicionar(titulo) {
            estado.tarefas.push({ id: Date.now(), titulo, feita: false });
            render();
          }

          function remover(id) {
            estado.tarefas = estado.tarefas.filter((t) => t.id !== id);
            render();
          }
        `),
        explanation: [
          'As funções de ação não tocam no DOM: só mudam o estado e chamam `render`.',
          'Cada item tem um `id` que não muda. Identificar pelo índice (`data-indice="2"`) quebra assim que um item anterior é removido.',
          '`Date.now()` serve como `id` simples em exemplos; `crypto.randomUUID()` gera identificadores únicos em navegadores atuais.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'O custo de redesenhar tudo',
        text: 'Ao recriar a lista, campos de texto dentro dos itens perdem o que foi digitado e o foco do teclado sai do botão clicado. Para listas simples, devolva o foco a um lugar previsível (o campo de nova tarefa, por exemplo). Bibliotecas de interface resolvem isso comparando o antes e o depois e alterando só o necessário.',
      },
      {
        type: 'comparison',
        title: 'Remover uma tarefa e atualizar o contador',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              botao.addEventListener('click', () => {
                botao.closest('li').remove();
                contador.textContent = Number(contador.textContent) - 1;
              });
            `),
            comment:
              'O contador é calculado a partir do texto da tela, não dos dados. Os dados (se existirem) continuam com a tarefa, e qualquer erro se acumula.',
          },
          {
            verdict: 'correta',
            sample: js(`
              botao.addEventListener('click', () => {
                const indice = Number(botao.closest('li').dataset.indice);
                estado.tarefas.splice(indice, 1);
                render();
              });
            `),
            comment:
              'O estado manda e a tela é derivada. Mas identificar pelo índice é frágil: com filtros ativos, o índice da tela não corresponde ao do array.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              botao.addEventListener('click', () => {
                const id = Number(botao.closest('[data-id]').dataset.id);
                estado.tarefas = estado.tarefas.filter((t) => t.id !== id);
                render();
              });
            `),
            comment:
              'O item é identificado por um `id` estável, o estado é a fonte de verdade e o contador é recalculado a partir dele.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Lista de leituras renderizada',
        steps: [
          'Complete `render` para desenhar os livros a partir de `estado.livros` usando o `template`.',
          'Mostre a mensagem de lista vazia quando não houver livros.',
          'Implemente `adicionar` e um botão "Remover" em cada item, identificado por `data-id`.',
          'Mostre o total de páginas, calculado com `reduce`.',
        ],
        sample: html(`
          <form id="form"><label>Livro <input id="titulo" required></label> <label>Páginas <input id="paginas" type="number" min="1" required></label> <button>Adicionar</button></form>
          <p id="vazio" hidden>Nenhum livro na lista.</p>
          <ul id="lista"></ul>
          <p id="total"></p>
          <template id="modelo"><li><span class="titulo"></span> <button type="button" data-acao="remover">Remover</button></li></template>
          <script>
            const estado = { livros: [{ id: 1, titulo: 'Dom Casmurro', paginas: 256 }] };
            function render() {
              // desenhe a lista, a mensagem de vazio e o total
            }
            render();
          </script>
        `),
        expected:
          'A lista mostra os livros do estado; ao adicionar ou remover, a lista, a mensagem de vazio e o total de páginas se atualizam juntos, sem nenhuma alteração direta no DOM fora de `render`.',
        hint: 'Registre o ouvinte de cada botão dentro da função que cria o item, usando o `id` do livro.',
      },
    ],
    mistakes: [
      {
        title: 'Ler dados da tela',
        description:
          'Calcular a partir de `textContent` desencontra dados e interface. Derive tudo do estado.',
      },
      {
        title: 'Identificar itens pela posição',
        description: 'Índices mudam com remoções e filtros. Use um `id` estável.',
      },
      {
        title: 'Esquecer o estado vazio',
        description:
          'Uma lista vazia sem mensagem parece um erro de carregamento. Mostre o que fazer a seguir.',
      },
    ],
    reflection: [
      {
        question: 'Que tipo de erro o padrão "estado e renderização" evita?',
        answer:
          'A dessincronização: contador que não bate com a lista, item removido da tela mas não dos dados, mensagem de vazio que não aparece. Como tudo é derivado do mesmo estado, todas as partes concordam.',
      },
      {
        question: 'Quando redesenhar tudo deixa de ser uma boa ideia?',
        answer:
          'Quando a lista é muito grande, ou quando os itens têm campos de texto e foco que se perdem ao recriar. Nesses casos, atualizações pontuais ou uma biblioteca que compara o antes e o depois são mais adequadas.',
      },
    ],
    summary: [
      'O estado é a fonte de verdade; a interface é derivada dele por uma função `render`.',
      'Ações alteram o estado e chamam `render`, sem tocar no DOM.',
      'Itens são identificados por `id` estável em `data-id`.',
      'Contadores e estado vazio são calculados a partir dos dados.',
    ],
    glossary: [
      {
        term: 'Estado',
        definition: 'Dados que descrevem a situação atual da aplicação.',
      },
      {
        term: 'Renderização',
        definition: 'Geração da interface a partir do estado.',
      },
      {
        term: 'Valor derivado',
        definition:
          'Informação calculada a partir do estado, como totais e contagens, em vez de guardada separadamente.',
      },
    ],
    nextStep:
      'Com a interface gerada a partir de dados, o módulo 3 trata de quem altera esses dados: as pessoas, por meio de eventos de mouse, teclado e formulários.',
    selfCheck: [
      {
        question: 'Na função `remover`, por que usar `filter` em vez de `splice` com índice?',
        answer: 'Porque `filter` identifica o item pelo `id`, independente da posição.',
      },
      {
        question: 'Onde o contador de pendentes deve ser calculado?',
        answer: 'Dentro de `render`, a partir do estado.',
      },
      {
        question: 'O que acontece com o foco quando a lista é redesenhada?',
        answer:
          'Os elementos são recriados e o foco se perde; é preciso devolvê-lo a um lugar previsível.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Element: replaceChildren() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Element/replaceChildren`,
      },
      {
        title: 'Array.prototype.map()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/map`,
      },
      {
        title: 'Crypto: randomUUID() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Crypto/randomUUID`,
      },
    ],
  },
};
