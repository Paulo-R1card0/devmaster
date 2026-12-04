import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN, text } from './helpers';

// JavaScript Básico — Módulo 1: Introdução à programação

export const CONTENT: CourseLessonContent = {
  'o-que-e-programacao-e-o-que-sao-algoritmos': {
    introduction: [
      'Programar é escrever instruções para que um computador execute uma tarefa. O computador é extremamente rápido, mas não interpreta intenções: ele faz exatamente o que foi escrito, na ordem em que foi escrito. Por isso, antes de aprender a sintaxe de uma linguagem, é preciso aprender a **pensar em passos**.',
      'Nesta aula você vai entender o que é um algoritmo, como descrevê-lo de forma precisa e como as três estruturas básicas, sequência, decisão e repetição, aparecem em qualquer programa.',
    ],
    objectives: [
      'Explicar o que é um algoritmo e por que ele precisa ser preciso',
      'Decompor um problema em passos simples',
      'Reconhecer sequência, decisão e repetição em um algoritmo',
      'Relacionar um algoritmo escrito em português com um programa em JavaScript',
    ],
    body: [
      { type: 'heading', text: 'Algoritmos estão em toda parte' },
      {
        type: 'paragraph',
        text: 'Um **algoritmo** é uma sequência finita de passos bem definidos para resolver um problema. Uma receita de bolo é um algoritmo; as instruções para montar um móvel também. Em programação, o algoritmo é a solução; a linguagem (JavaScript, no nosso caso) é a forma de escrever essa solução para o computador.',
      },
      {
        type: 'paragraph',
        text: 'A diferença é que pessoas preenchem lacunas com bom senso, e computadores não. "Bata os ovos até ficar bom" funciona para uma pessoa. Para um computador, "bom" precisa virar algo verificável, como "por 3 minutos" ou "até dobrar de volume".',
      },
      { type: 'heading', text: 'Decompondo um problema' },
      {
        type: 'paragraph',
        text: 'Vamos escrever um algoritmo para calcular a média de um aluno com duas notas e informar se ele foi aprovado (média maior ou igual a 7):',
      },
      {
        type: 'code',
        sample: text(
          `
          1. Ler a primeira nota.
          2. Ler a segunda nota.
          3. Somar as duas notas.
          4. Dividir a soma por 2 e guardar como média.
          5. Se a média for maior ou igual a 7:
               mostrar "Aprovado".
             Senão:
               mostrar "Reprovado".
          `,
          'Algoritmo em português',
        ),
        explanation: [
          'Cada passo é pequeno e não deixa margem para interpretação.',
          'Os passos 3 e 4 dependem dos anteriores: a **ordem** importa.',
          'O passo 5 contém uma **decisão**: o caminho seguido depende de uma condição.',
        ],
      },
      { type: 'heading', text: 'As três estruturas básicas' },
      {
        type: 'list',
        items: [
          '**Sequência**: passos executados um após o outro, de cima para baixo.',
          '**Decisão** (condicional): escolher entre caminhos de acordo com uma condição. "Se estiver chovendo, leve o guarda-chuva."',
          '**Repetição** (laço): executar os mesmos passos várias vezes. "Para cada item da lista de compras, coloque-o no carrinho."',
        ],
      },
      {
        type: 'paragraph',
        text: 'Qualquer programa, de uma calculadora a uma rede social, é construído combinando essas três estruturas. Você vai estudar cada uma em detalhes nos próximos módulos.',
      },
      { type: 'heading', text: 'Do algoritmo ao código' },
      {
        type: 'paragraph',
        text: 'Veja o mesmo algoritmo escrito em JavaScript. Não se preocupe em entender cada símbolo agora: repare como cada linha corresponde a um passo em português.',
      },
      {
        type: 'code',
        sample: js(
          `
          const nota1 = 8;
          const nota2 = 6.5;

          const media = (nota1 + nota2) / 2;

          if (media >= 7) {
            console.log('Aprovado');
          } else {
            console.log('Reprovado');
          }
          `,
          'media.js',
        ),
        explanation: [
          '`const nota1 = 8;` guarda o valor 8 com o nome `nota1`. Por enquanto, as notas estão fixas no código; na aula 1.4 você vai pedi-las ao usuário.',
          'Os parênteses em `(nota1 + nota2) / 2` garantem que a soma aconteça antes da divisão, como na matemática.',
          '`if` e `else` representam o "se" e o "senão" do algoritmo.',
          '`console.log` mostra uma mensagem no console. Com as notas 8 e 6,5, a média é 7,25 e o resultado é "Aprovado".',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Quando um problema parecer difícil, escreva primeiro a solução em português, em passos numerados. Traduzir passos claros para código é muito mais fácil do que pensar na lógica e na sintaxe ao mesmo tempo.',
      },
      {
        type: 'example',
        title: 'Exercício de decomposição',
        text: 'Escreva, em português, um algoritmo para decidir o valor do frete de uma loja: compras a partir de R$ 200,00 têm frete grátis; abaixo disso, o frete custa R$ 15,00. Identifique quais passos são de sequência e qual é a decisão. Guarde a resposta: você vai transformá-la em código ao estudar condicionais.',
      },
    ],
    mistakes: [
      {
        title: 'Passos ambíguos',
        description:
          'Instruções como "calcule o desconto adequado" não podem ser executadas. Diga exatamente qual é a regra: "se o valor for maior que 100, o desconto é de 10%".',
      },
      {
        title: 'Ignorar a ordem',
        description:
          'Calcular a média antes de ler as notas não faz sentido. Em um programa, usar um valor antes de defini-lo gera erro ou resultado incorreto.',
      },
      {
        title: 'Começar pelo código',
        description:
          'Escrever código sem entender o problema leva a tentativas e erros intermináveis. Entender o problema e planejar os passos economiza tempo.',
      },
    ],
    summary: [
      'Um algoritmo é uma sequência finita de passos precisos para resolver um problema.',
      'O computador executa exatamente o que foi escrito, na ordem escrita.',
      'Sequência, decisão e repetição são as estruturas básicas de qualquer programa.',
      'Planejar o algoritmo em português antes de programar torna o código mais simples.',
    ],
    references: [
      {
        title: 'What is JavaScript?',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/JavaScript/First_steps/What_is_JavaScript`,
      },
      {
        title: 'Algorithm',
        source: 'MDN Web Docs (glossário, em inglês)',
        url: `${MDN}/Glossary/Algorithm`,
      },
    ],
  },

  'javascript-no-navegador-e-no-console': {
    introduction: [
      'JavaScript é a linguagem de programação dos navegadores. Todo navegador moderno traz um interpretador de JavaScript embutido, o que significa que você não precisa instalar nada para começar: basta abrir o **console** das ferramentas do desenvolvedor.',
      'Nesta aula você vai usar o console para executar seus primeiros comandos, entender o que são expressões e valores e ler as mensagens de erro, que serão suas companheiras durante todo o aprendizado.',
    ],
    objectives: [
      'Abrir o console do navegador e executar comandos',
      'Diferenciar o valor de uma expressão de uma mensagem exibida com `console.log`',
      'Fazer operações com números e textos',
      'Ler uma mensagem de erro e identificar sua causa',
    ],
    body: [
      { type: 'heading', text: 'Abrindo o console' },
      {
        type: 'paragraph',
        text: 'Pressione `F12` (ou `Ctrl + Shift + J` no Chrome e `Cmd + Option + J` no macOS) e escolha a aba **Console**. O sinal `>` indica onde digitar. Escreva um comando, pressione `Enter`, e o navegador executa e mostra o resultado logo abaixo.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Nunca cole no console códigos que pessoas desconhecidas pedirem para você executar. Golpes usam esse truque para roubar contas, porque o código roda com o seu acesso ao site aberto. O próprio navegador exibe um aviso sobre isso na primeira vez que você tenta colar algo.',
      },
      { type: 'heading', text: 'Expressões e valores' },
      {
        type: 'paragraph',
        text: 'Uma **expressão** é qualquer trecho que produz um valor. Digite as linhas abaixo, uma de cada vez:',
      },
      {
        type: 'code',
        sample: js(
          `
          2 + 3
          10 * 4 - 2
          'Dev' + 'Master'
          7 > 3
          `,
          'Console',
        ),
        explanation: [
          '`2 + 3` produz o número `5`.',
          '`10 * 4 - 2` produz `38`: multiplicação e divisão acontecem antes de soma e subtração.',
          'Com textos, o `+` **junta** (concatena): o resultado é `"DevMaster"`. Textos ficam entre aspas simples ou duplas.',
          '`7 > 3` produz `true` (verdadeiro). Comparações resultam em valores lógicos: `true` ou `false`.',
        ],
      },
      { type: 'heading', text: '`console.log`: exibindo mensagens' },
      {
        type: 'paragraph',
        text: 'No console, o resultado de cada expressão aparece automaticamente. Em um arquivo de código, não: para exibir algo, use `console.log`. Ele é a forma mais simples de observar o que o seu programa está fazendo.',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log('Olá, DevMaster!');
          console.log('Total:', 3 * 25);
          console.log('Aprovado?', 8 >= 7);
          `,
        ),
        explanation: [
          'Você pode passar vários valores separados por vírgula; eles aparecem lado a lado.',
          'Ao executar no console, aparece também a palavra `undefined` depois da mensagem. Ela é o valor **retornado** por `console.log`, que não devolve nada, e pode ser ignorada.',
        ],
      },
      { type: 'heading', text: 'Lendo mensagens de erro' },
      {
        type: 'paragraph',
        text: 'Errar faz parte da programação. O importante é ler a mensagem, que quase sempre diz **o que** aconteceu e **onde**. Experimente:',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log(nome);
          // Uncaught ReferenceError: nome is not defined

          console.log('Olá);
          // Uncaught SyntaxError: Invalid or unexpected token
          `,
        ),
        explanation: [
          '`ReferenceError`: o código usou um nome que não existe. Aqui, `nome` nunca foi criado.',
          '`SyntaxError`: o código foi escrito de forma que a linguagem não entende. Aqui, faltou fechar as aspas.',
          'Em arquivos, a mensagem também indica o nome do arquivo e a linha, como `script.js:4`. Clicar nesse link leva direto ao trecho com problema.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Mensagens de erro do navegador estão em inglês. Vale criar o hábito de copiar a primeira linha do erro e pesquisá-la: é provável que alguém já tenha passado pelo mesmo problema.',
      },
      {
        type: 'example',
        title: 'Calculadora no console',
        text: 'Use o console como calculadora para resolver: uma pessoa ganha R$ 3.200,00 por mês e gasta 30% com aluguel. Quanto sobra? Escreva a expressão e confira o resultado.',
        sample: js(`3200 - 3200 * 0.3`, 'Console'),
        explanation: [
          'O resultado é `2240`.',
          'Em JavaScript, a parte decimal é separada por **ponto**, e não por vírgula. `0,3` não representa três décimos.',
          'Separadores de milhar não são usados: `3200`, e não `3.200`, que o JavaScript entende como 3,2.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Usar vírgula como separador decimal',
        description:
          '`2,5 + 1` não dá `3,5`. Para o JavaScript, a vírgula separa duas expressões e só a última é devolvida: o resultado é `6` (de `5 + 1`). Use sempre ponto: `2.5 + 1`.',
      },
      {
        title: 'Esquecer as aspas em textos',
        description:
          'Sem aspas, `Olá` é interpretado como um nome de variável, causando `ReferenceError`. Textos sempre ficam entre aspas.',
      },
      {
        title: 'Somar textos que parecem números',
        description:
          '`"2" + "3"` resulta em `"23"`, porque são textos concatenados. Você vai aprender a converter textos em números na aula 1.4.',
      },
    ],
    summary: [
      'O console das ferramentas do desenvolvedor executa JavaScript na hora.',
      'Expressões produzem valores: números, textos (entre aspas) e valores lógicos (`true` ou `false`).',
      '`console.log` exibe valores e é a principal ferramenta para observar um programa.',
      'Mensagens de erro indicam o tipo do problema e a linha em que ele ocorreu.',
      'Números decimais usam ponto, e não vírgula.',
    ],
    references: [
      {
        title: 'A first splash into JavaScript',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/JavaScript/First_steps/A_first_splash`,
      },
      {
        title: 'console: log() static method',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/console/log_static`,
      },
      {
        title: 'Console overview',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/devtools/console',
      },
    ],
  },

  'conectando-javascript-a-uma-pagina-html': {
    introduction: [
      'O console é ótimo para experimentos, mas tudo o que você digita nele se perde ao fechar a aba. Programas de verdade ficam em arquivos, carregados pela página HTML. Assim, o código roda sempre que a página é aberta e pode interagir com os elementos dela.',
      'Nesta aula você vai conectar um arquivo JavaScript a uma página, entender por que a posição do `<script>` importa e fazer seu primeiro código alterar o conteúdo da página.',
    ],
    objectives: [
      'Carregar um arquivo JavaScript externo com `<script src>`',
      'Explicar o efeito da posição do script e do atributo `defer`',
      'Selecionar um elemento da página e alterar seu texto',
      'Diagnosticar um script que não foi carregado',
    ],
    body: [
      { type: 'heading', text: 'Script externo' },
      {
        type: 'code',
        sample: html(
          `
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <title>Meu primeiro script</title>
              <script src="js/app.js" defer></script>
            </head>
            <body>
              <h1 id="titulo">Carregando...</h1>
            </body>
          </html>
          `,
          'index.html',
        ),
      },
      {
        type: 'code',
        sample: js(
          `
          console.log('O script foi carregado!');

          const titulo = document.querySelector('#titulo');
          titulo.textContent = 'Olá! Este texto veio do JavaScript.';
          `,
          'js/app.js',
        ),
        explanation: [
          '`src` aponta para o arquivo, com o caminho relativo à página, como acontece com imagens e folhas de estilo.',
          '`document` representa a página inteira. `querySelector("#titulo")` encontra o elemento cujo `id` é "titulo", usando a mesma sintaxe de seletores do CSS.',
          '`textContent` troca o texto do elemento. Ao abrir a página, o título "Carregando..." é substituído imediatamente.',
          'O arquivo `.js` contém apenas JavaScript, sem a tag `<script>`.',
        ],
      },
      { type: 'heading', text: 'Por que a posição do script importa' },
      {
        type: 'paragraph',
        text: 'O navegador lê o HTML de cima para baixo. Ao encontrar um `<script>` comum, ele **para** de montar a página, baixa e executa o script, e só depois continua. Se o script estiver no `<head>` sem `defer`, ele executa antes de o `<body>` existir, e `querySelector` não encontra nada:',
      },
      {
        type: 'code',
        sample: html(
          `
          <head>
            <script src="js/app.js"></script> <!-- executa agora: o <h1> ainda não existe -->
          </head>
          <body>
            <h1 id="titulo">Carregando...</h1>
          </body>
          `,
        ),
        explanation: [
          'Nesse caso, `querySelector` devolve `null` e a linha seguinte gera o erro "Cannot set properties of null".',
        ],
      },
      {
        type: 'paragraph',
        text: 'Há duas soluções:',
      },
      {
        type: 'list',
        items: [
          '**`defer`** (recomendado): o script é baixado em paralelo enquanto a página é montada e só executa quando o HTML termina de ser lido. Scripts com `defer` executam na ordem em que aparecem.',
          '**Script no fim do `<body>`**: quando o navegador chega ao script, os elementos acima dele já existem. Funciona, mas o download só começa no fim da leitura.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Também existe o atributo `async`, que executa o script assim que ele termina de baixar, sem esperar o HTML nem respeitar a ordem. Ele é indicado para scripts independentes, como ferramentas de análise de acesso, e não para o código que manipula a página.',
      },
      { type: 'heading', text: 'Organização dos arquivos' },
      {
        type: 'code',
        sample: text(
          `
          meu-projeto/
          ├── index.html
          ├── css/
          │   └── estilos.css
          └── js/
              └── app.js
          `,
          'Estrutura de pastas',
        ),
      },
      {
        type: 'example',
        title: 'Saudação conforme o horário',
        text: 'Combine o que você aprendeu para exibir "Bom dia", "Boa tarde" ou "Boa noite" de acordo com a hora do computador do usuário.',
        sample: js(
          `
          const hora = new Date().getHours();
          const saudacao = document.querySelector('#saudacao');

          if (hora < 12) {
            saudacao.textContent = 'Bom dia!';
          } else if (hora < 18) {
            saudacao.textContent = 'Boa tarde!';
          } else {
            saudacao.textContent = 'Boa noite!';
          }
          `,
          'js/app.js',
        ),
        explanation: [
          '`new Date().getHours()` devolve a hora atual, de 0 a 23.',
          'A página precisa ter um elemento com `id="saudacao"` e o script deve ser carregado com `defer`.',
          '`else if` adiciona uma segunda condição. Você vai estudar condicionais no módulo 3.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Script carregado antes dos elementos',
        description:
          'O erro "Cannot set properties of null" quase sempre significa que o script executou antes de o elemento existir. Adicione `defer` ou mova o script para o fim do `<body>`.',
      },
      {
        title: 'Caminho do arquivo errado',
        description:
          'Se nada acontece e o console mostra "Failed to load resource" com status 404, o caminho em `src` não corresponde ao local do arquivo.',
      },
      {
        title: 'Código entre as tags de um script externo',
        description:
          'Quando o `<script>` tem `src`, qualquer código escrito entre as tags é ignorado. Use um elemento para o arquivo externo e outro, se necessário, para código interno.',
        sample: html(
          `<!-- O alert nunca executa -->\n<script src="js/app.js">\n  alert('Olá');\n</script>`,
        ),
      },
    ],
    summary: [
      'Scripts externos são carregados com `<script src="...">` e ficam em arquivos `.js`.',
      'Um script comum interrompe a leitura do HTML e executa imediatamente.',
      'Use `defer` para executar o script depois que a página estiver montada.',
      '`document.querySelector` encontra elementos; `textContent` altera o texto deles.',
    ],
    references: [
      {
        title: '<script>: The Script element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/script`,
      },
      {
        title: 'Document: querySelector() method',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/Document/querySelector`,
      },
      {
        title: 'Scripts: async, defer',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/script-async-defer',
      },
    ],
  },

  'entrada-e-saida-de-dados': {
    introduction: [
      'Quase todo programa segue o mesmo ciclo: **recebe dados** (entrada), **processa** e **apresenta um resultado** (saída). Uma calculadora recebe números e mostra o resultado; um formulário de cadastro recebe dados e mostra uma confirmação.',
      'Nesta aula você vai conhecer as formas de entrada e saída disponíveis no navegador, do simples `prompt` aos campos de formulário, e aprender a converter textos em números, um passo que costuma surpreender quem está começando.',
    ],
    objectives: [
      'Receber dados com `prompt` e com campos de formulário',
      'Exibir resultados com `console.log`, `alert` e na própria página',
      'Converter textos em números com `Number()`',
      'Identificar entradas inválidas com `Number.isNaN()`',
    ],
    body: [
      { type: 'heading', text: 'Entrada e saída rápidas' },
      {
        type: 'code',
        sample: js(
          `
          const nome = prompt('Qual é o seu nome?');
          alert('Bem-vindo, ' + nome + '!');
          console.log('Usuário informado:', nome);
          `,
        ),
        explanation: [
          '`prompt` abre uma caixa com um campo de texto e devolve o que foi digitado. Se a pessoa cancelar, o valor é `null`.',
          '`alert` mostra uma mensagem e bloqueia a página até a pessoa clicar em OK.',
          '`console.log` é a saída para quem programa; usuários normalmente não veem o console.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: '`prompt` e `alert` são úteis para os primeiros exercícios, mas não são usados em interfaces profissionais: interrompem a navegação, não podem ser estilizados e a aparência varia de navegador para navegador. Em projetos reais, entrada e saída acontecem pelos elementos da página.',
      },
      { type: 'heading', text: 'Tudo o que é digitado é texto' },
      {
        type: 'paragraph',
        text: 'Este é o ponto mais importante da aula: dados digitados pelo usuário chegam como **texto** (string), mesmo que pareçam números. Veja o que acontece ao somar:',
      },
      {
        type: 'code',
        sample: js(
          `
          const a = prompt('Primeiro número:'); // usuário digita 2
          const b = prompt('Segundo número:');  // usuário digita 3

          console.log(a + b); // "23"
          `,
        ),
        explanation: [
          'Como `a` e `b` são os textos "2" e "3", o `+` concatena em vez de somar.',
          'Você pode confirmar com `typeof a`, que devolve `"string"`.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          const a = Number(prompt('Primeiro número:'));
          const b = Number(prompt('Segundo número:'));

          console.log(a + b); // 5
          `,
        ),
        explanation: [
          '`Number()` converte o texto em número.',
          'Se o texto não representar um número válido, como "abc", o resultado é `NaN` ("Not a Number").',
          'Um texto vazio vira `0`, o que pode esconder uma entrada que não foi preenchida.',
        ],
      },
      { type: 'heading', text: 'Validando a entrada' },
      {
        type: 'code',
        sample: js(
          `
          const idade = Number(prompt('Qual é a sua idade?'));

          if (Number.isNaN(idade)) {
            alert('Digite apenas números.');
          } else {
            alert('Daqui a 10 anos você terá ' + (idade + 10) + ' anos.');
          }
          `,
        ),
        explanation: [
          '`Number.isNaN(valor)` devolve `true` quando a conversão falhou.',
          'Comparar com `idade === NaN` não funciona: `NaN` é o único valor do JavaScript que não é igual a si mesmo.',
          'Os parênteses em `(idade + 10)` fazem a soma acontecer antes da concatenação com o texto.',
        ],
      },
      { type: 'heading', text: 'Entrada e saída pela página' },
      {
        type: 'paragraph',
        text: 'A forma profissional usa um campo de formulário para a entrada e um elemento da página para a saída:',
      },
      {
        type: 'code',
        sample: html(
          `
          <label for="valor">Valor em reais</label>
          <input id="valor" type="number" min="0" step="0.01">
          <button id="calcular" type="button">Calcular 10% de gorjeta</button>
          <p id="resultado" role="status"></p>
          `,
          'index.html',
        ),
      },
      {
        type: 'code',
        sample: js(
          `
          const campo = document.querySelector('#valor');
          const botao = document.querySelector('#calcular');
          const resultado = document.querySelector('#resultado');

          botao.addEventListener('click', () => {
            const valor = Number(campo.value);
            const gorjeta = valor * 0.1;
            resultado.textContent = 'Gorjeta: R$ ' + gorjeta.toFixed(2);
          });
          `,
          'js/app.js',
        ),
        explanation: [
          '`campo.value` lê o que está no campo, também como texto, por isso a conversão com `Number()`.',
          '`addEventListener("click", ...)` executa o cálculo a cada clique no botão.',
          '`toFixed(2)` formata o número com duas casas decimais.',
          '`role="status"` faz leitores de tela anunciarem o resultado quando ele aparece.',
        ],
      },
      {
        type: 'example',
        title: 'Conversor de temperatura',
        text: 'Crie uma página com um campo para graus Celsius e um botão. Ao clicar, mostre a temperatura em Fahrenheit, usando a fórmula `F = C × 1,8 + 32`. Se o campo estiver vazio ou inválido, mostre uma mensagem pedindo um número.',
        sample: js(`const fahrenheit = celsius * 1.8 + 32;`),
        explanation: [
          'Lembre-se de converter `campo.value` com `Number()`.',
          'Para tratar o campo vazio, verifique `campo.value === ""` antes da conversão.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Somar valores sem converter',
        description:
          'Valores de `prompt` e de `input.value` são textos. Sem `Number()`, `"10" + "5"` resulta em `"105"`.',
      },
      {
        title: 'Comparar com `NaN` usando `===`',
        description: '`NaN === NaN` é `false`. Use sempre `Number.isNaN(valor)`.',
      },
      {
        title: 'Esquecer que o usuário pode cancelar',
        description:
          'Se a pessoa cancelar o `prompt`, o valor é `null`. Concatenar esse valor gera mensagens como "Bem-vindo, null!". Verifique a entrada antes de usá-la.',
      },
    ],
    summary: [
      'Programas recebem dados (entrada), processam e apresentam resultados (saída).',
      '`prompt` e `alert` servem para exercícios; interfaces reais usam campos e elementos da página.',
      'Tudo o que o usuário digita chega como texto: converta com `Number()`.',
      'Use `Number.isNaN()` para detectar conversões que falharam.',
    ],
    references: [
      {
        title: 'Number() constructor',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number/Number`,
      },
      {
        title: 'Number.isNaN()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number/isNaN`,
      },
      {
        title: 'Interaction: alert, prompt, confirm',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/alert-prompt-confirm',
      },
    ],
  },

  'comentarios-e-organizacao-do-codigo': {
    introduction: [
      'Código é lido muito mais vezes do que é escrito: por colegas de equipe, por quem vai manter o projeto e por você mesmo, semanas depois, quando já não lembra por que tomou cada decisão. Um código organizado é um código que pode ser entendido, corrigido e ampliado sem medo.',
      'Nesta aula você vai aprender a escrever comentários úteis, escolher bons nomes e organizar o código com formatação consistente, hábitos que diferenciam um iniciante de um profissional desde o primeiro dia.',
    ],
    objectives: [
      'Escrever comentários de linha e de bloco',
      'Diferenciar comentários úteis de comentários redundantes',
      'Escolher nomes descritivos para valores',
      'Organizar o código com indentação, espaçamento e agrupamento lógico',
    ],
    body: [
      { type: 'heading', text: 'Sintaxe dos comentários' },
      {
        type: 'code',
        sample: js(
          `
          // Comentário de linha: vai até o fim da linha

          /*
            Comentário de bloco:
            pode ocupar várias linhas.
          */

          const taxa = 0.05; // também pode ficar ao lado do código
          `,
        ),
        explanation: [
          'O JavaScript ignora completamente os comentários ao executar o código.',
          'No VS Code, `Ctrl + /` (`Cmd + /` no macOS) comenta ou descomenta as linhas selecionadas.',
        ],
      },
      { type: 'heading', text: 'Comente o porquê, não o quê' },
      {
        type: 'paragraph',
        text: 'Um bom código já mostra **o que** faz. O comentário deve explicar o que o código não consegue dizer sozinho: o **motivo** de uma decisão, uma regra de negócio, uma limitação conhecida.',
      },
      {
        type: 'code',
        sample: js(
          `
          // Ruim: repete o que o código já diz
          // multiplica o preço por 0.9
          const precoFinal = preco * 0.9;

          // Bom: explica a regra por trás do número
          // Alunos com matrícula ativa têm 10% de desconto (regra comercial de 2026).
          const precoComDesconto = preco * 0.9;
          `,
        ),
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Quando sentir necessidade de explicar **o que** um trecho faz, tente primeiro melhorar os nomes. Muitas vezes, um nome claro elimina a necessidade do comentário.',
      },
      { type: 'heading', text: 'Nomes que se explicam' },
      {
        type: 'code',
        sample: js(
          `
          // Difícil de entender
          const x = 1500;
          const y = x * 0.3;

          // Claro
          const salario = 1500;
          const gastoComAluguel = salario * 0.3;
          `,
        ),
        explanation: [
          'Use nomes que descrevam o conteúdo: `totalDeAlunos`, e não `t` ou `dados2`.',
          'Em JavaScript, a convenção é o **camelCase**: a primeira palavra em minúsculas e as seguintes com inicial maiúscula.',
          'Nomes não podem ter espaços nem começar com número. Evite acentos: são permitidos, mas dificultam a digitação e a busca.',
          'Valores lógicos ficam mais legíveis com prefixos como `esta`, `tem` ou `pode`: `estaAprovado`, `temDesconto`.',
        ],
      },
      { type: 'heading', text: 'Formatação e organização' },
      {
        type: 'list',
        items: [
          '**Indentação**: recue o conteúdo de cada bloco `{ }`. Use sempre a mesma quantidade (2 espaços é o padrão mais comum em JavaScript).',
          '**Uma instrução por linha**, terminada com ponto e vírgula.',
          '**Espaços** em volta de operadores: `total = preco * quantidade`, e não `total=preco*quantidade`.',
          '**Linhas em branco** para separar grupos de código relacionados, como parágrafos em um texto.',
          '**Ordem lógica**: primeiro os valores de configuração, depois a seleção de elementos, depois as funções e, por fim, os eventos.',
        ],
      },
      {
        type: 'example',
        title: 'Antes e depois da organização',
        text: 'Os dois trechos fazem exatamente a mesma coisa. Compare o esforço necessário para entender cada um.',
        sample: js(
          `
          // Antes
          const a=document.querySelector('#p');const b=document.querySelector('#q');
          document.querySelector('#c').addEventListener('click',()=>{b.textContent='R$ '+(Number(a.value)*1.1).toFixed(2)});

          // Depois
          // Taxa de serviço cobrada pelo restaurante.
          const TAXA_DE_SERVICO = 0.1;

          const campoPreco = document.querySelector('#preco');
          const resultado = document.querySelector('#resultado');
          const botaoCalcular = document.querySelector('#calcular');

          botaoCalcular.addEventListener('click', () => {
            const preco = Number(campoPreco.value);
            const total = preco * (1 + TAXA_DE_SERVICO);
            resultado.textContent = 'Total com serviço: R$ ' + total.toFixed(2);
          });
          `,
        ),
        explanation: [
          'O número `1.1` virou uma constante com nome, `TAXA_DE_SERVICO`. Valores fixos importantes costumam ser escritos em maiúsculas para se destacarem.',
          'Os elementos ganharam nomes que dizem o que são.',
          'O cálculo foi dividido em passos com nomes intermediários (`preco`, `total`), o que facilita encontrar erros.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Ferramentas como o Prettier formatam o código automaticamente ao salvar, garantindo um padrão único para toda a equipe. O DevMaster usa o Prettier. Vale instalá-lo como extensão no VS Code.',
      },
    ],
    mistakes: [
      {
        title: 'Comentários desatualizados',
        description:
          'Quando o código muda e o comentário não, ele passa a mentir, o que é pior do que não ter comentário. Ao alterar um trecho, revise os comentários ao redor.',
      },
      {
        title: 'Guardar código antigo comentado',
        description:
          'Blocos de código desativados com comentários poluem o arquivo e confundem quem lê. Para recuperar versões antigas, use controle de versão (Git), que você vai conhecer ao longo dos cursos.',
      },
      {
        title: 'Nomes genéricos ou abreviados',
        description:
          '`dados`, `valor`, `temp` e `aux` não dizem nada. Prefira nomes um pouco mais longos e claros a nomes curtos e misteriosos.',
      },
    ],
    summary: [
      '`//` comenta uma linha; `/* */` comenta um bloco.',
      'Bons comentários explicam o porquê; o código bem escrito mostra o quê.',
      'Nomes descritivos em camelCase tornam muitos comentários desnecessários.',
      'Indentação consistente, espaços e linhas em branco organizam o código como um texto.',
    ],
    references: [
      {
        title: 'Lexical grammar: comments',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Reference/Lexical_grammar`,
      },
      {
        title: 'Code quality: comments',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/comments',
      },
      {
        title: 'Prettier',
        source: 'prettier.io (em inglês)',
        url: 'https://prettier.io/',
      },
    ],
  },
};
