import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN, text } from './helpers';
import { MODULE_3A } from './javascript-basico.m3a.lessons';
import { MODULE_3B } from './javascript-basico.m3b.lessons';
import { MODULE_4A } from './javascript-basico.m4a.lessons';
import { MODULE_4B } from './javascript-basico.m4b.lessons';
import { MODULE_5A } from './javascript-basico.m5a.lessons';
import { MODULE_5B } from './javascript-basico.m5b.lessons';

// JavaScript Básico — Módulo 1: Introdução à programação

const MODULE_1: CourseLessonContent = {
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
    priorKnowledge: [
      'Nenhum conhecimento de programação. É útil ter concluído o HTML Básico, módulo 1, para os exemplos ligados a páginas.',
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
      {
        type: 'comparison',
        title: 'Um algoritmo para preparar café',
        text: 'Instruções escritas para alguém que nunca preparou café em uma cafeteira de filtro.',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(
              `
              1. Faça o café.
              2. Sirva.
              `,
              'Algoritmo',
            ),
            comment:
              'O passo 1 esconde todo o problema. Para quem não sabe fazer café, a instrução não diz nada; para um computador, um passo assim é impossível de executar.',
          },
          {
            verdict: 'correta',
            sample: text(
              `
              1. Coloque água na cafeteira.
              2. Coloque o filtro e o pó.
              3. Ligue a cafeteira.
              4. Espere um pouco e sirva.
              `,
              'Algoritmo',
            ),
            comment:
              'Agora o problema foi decomposto em passos na ordem certa. Mas "água", "pó" e "um pouco" são ambíguos: duas pessoas seguiriam essas instruções e chegariam a cafés diferentes.',
          },
          {
            verdict: 'melhor',
            sample: text(
              `
              1. Coloque 500 ml de água no reservatório.
              2. Encaixe o filtro de papel no porta-filtro.
              3. Coloque 4 colheres de sopa de pó no filtro.
              4. Ligue a cafeteira.
              5. Enquanto ainda houver água no reservatório, aguarde.
              6. Desligue a cafeteira e sirva.
              `,
              'Algoritmo',
            ),
            comment:
              'Cada passo é preciso e verificável, e o passo 5 usa uma repetição com condição de parada clara, uma das estruturas básicas de todo algoritmo. É esse nível de precisão que um programa exige.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Escrevendo um algoritmo preciso',
        text: 'Escreva, em português, um algoritmo para calcular o valor de uma conta de restaurante dividida entre amigos, com 10% de serviço.',
        steps: [
          'Liste as entradas necessárias (o que o programa precisa saber) e a saída esperada.',
          'Escreva os passos em ordem, um por linha, sem ambiguidade.',
          'Identifique no seu algoritmo um passo de decisão: o que fazer se o número de pessoas for zero?',
          'Execute o algoritmo "à mão" com uma conta de R$ 200,00 dividida por 4 pessoas.',
        ],
        expected:
          'Entradas: valor da conta e número de pessoas; saída: valor por pessoa. Passos: ler o valor; ler o número de pessoas; se o número for menor ou igual a zero, informar o erro e parar; calcular o total com serviço (valor × 1,10); dividir pelo número de pessoas; exibir o resultado. Com R$ 200,00 e 4 pessoas, cada um paga R$ 55,00.',
        hint: 'Um passo é preciso quando duas pessoas diferentes, seguindo-o, fariam exatamente a mesma coisa.',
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
    reflection: [
      {
        question:
          'Por que "adicione um pouco de sal" é uma instrução aceitável em uma receita, mas não em um algoritmo para computador?',
        answer:
          'Porque uma pessoa usa o bom senso para interpretar "um pouco", e o computador não tem bom senso: ele executa exatamente o que foi escrito. Instruções para computadores precisam ser precisas e não ambíguas, como "adicione 5 gramas de sal".',
      },
      {
        question:
          'Por que planejar o algoritmo em português antes de escrever o código simplifica o trabalho?',
        answer:
          'Porque separa dois problemas: descobrir **como** resolver a tarefa e descobrir **como escrever** a solução em JavaScript. Quando o raciocínio está claro, a tradução para código é direta; quando não está, o código vira tentativa e erro.',
      },
    ],
    glossary: [
      {
        term: 'Algoritmo',
        definition: 'Sequência finita de passos precisos para resolver um problema.',
      },
      {
        term: 'Programa',
        definition: 'Algoritmo escrito em uma linguagem que o computador consegue executar.',
      },
      {
        term: 'Decomposição',
        definition: 'Divisão de um problema em partes menores e mais simples.',
      },
      {
        term: 'Sequência, decisão e repetição',
        definition: 'As três estruturas básicas que organizam os passos de qualquer algoritmo.',
      },
    ],
    nextStep:
      'A próxima aula leva os algoritmos para o computador: você vai executar suas primeiras instruções JavaScript no console do navegador.',
    selfCheck: [
      {
        question:
          'No algoritmo "enquanto houver louça suja, lave um prato", qual estrutura aparece?',
        answer: 'Repetição.',
      },
      {
        question: 'O que acontece se dois passos de um algoritmo forem executados fora de ordem?',
        answer:
          'O resultado pode ficar errado, porque o computador segue exatamente a ordem escrita.',
      },
      {
        question: '"Se a nota for maior ou igual a 7, aprovar" é um exemplo de qual estrutura?',
        answer: 'Decisão.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'What is JavaScript?',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Scripting/What_is_JavaScript`,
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
    priorKnowledge: [
      'O que é um algoritmo e as estruturas de sequência, decisão e repetição (aula 1.1).',
      'Abrir as ferramentas do desenvolvedor com `F12` (HTML Básico, aula 1.3).',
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
      {
        type: 'comparison',
        title: 'Conferindo o resultado de um cálculo no console',
        text: 'Você quer verificar o valor guardado em `total` depois de um cálculo.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`console.log('total');`, 'Console'),
            comment:
              'As aspas transformam `total` em um texto: o console exibe a palavra "total", e não o valor calculado.',
          },
          {
            verdict: 'correta',
            sample: js(`console.log(total);`, 'Console'),
            comment:
              'Exibe o valor da variável. Com vários `console.log` no programa, porém, aparecem números soltos, e fica difícil saber qual linha corresponde a qual valor.',
          },
          {
            verdict: 'melhor',
            sample: js(`console.log('Total da compra:', total);`, 'Console'),
            comment:
              'Um rótulo seguido do valor, separados por vírgula: a saída se explica sozinha, e o valor continua sendo exibido com o seu tipo (números em azul, textos entre aspas, conforme o navegador).',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Investigando valores no console',
        text: 'Preveja o resultado de cada linha antes de pressionar Enter. Depois confira e explique cada diferença.',
        steps: [
          'Digite as expressões abaixo, uma por vez, no console.',
          'Anote o resultado previsto e o obtido.',
          'Para a última linha, leia a mensagem de erro e identifique o tipo do erro e a causa.',
        ],
        sample: js(
          `
        7 + 3
        "7" + 3
        7 * "3"
        0.1 + 0.2
        console.log("Total:", 10 + 5)
        mensagem
      `,
        ),
        expected:
          '`10`; `"73"` (com texto, `+` junta em vez de somar); `21` (o `*` converte o texto em número); `0.30000000000000004` (limitação da representação de decimais); `Total: 15` exibido pelo `console.log`; e `ReferenceError: mensagem is not defined`, porque o nome não foi declarado.',
        hint: 'Quando um dos lados do `+` é texto, o JavaScript junta os valores como texto.',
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
    reflection: [
      {
        question: 'Por que `"7" + 3` resulta em `"73"`, mas `"7" * 3` resulta em `21`?',
        answer:
          'Porque o operador `+` tem dois significados: soma de números e junção de textos. Quando um dos lados é texto, o JavaScript escolhe a junção. O `*` só tem sentido para números, então o texto é convertido. Essa diferença é uma fonte comum de erros com dados digitados pelo usuário.',
      },
      {
        question:
          'Qual a diferença entre o valor que o console mostra ao avaliar uma expressão e o que `console.log` exibe?',
        answer:
          'Ao digitar uma expressão, o console mostra o valor dela porque está em modo interativo. Dentro de um programa, expressões são calculadas silenciosamente; `console.log` é o que torna um valor visível durante a execução, por isso é a principal ferramenta de observação.',
      },
    ],
    glossary: [
      {
        term: 'Console',
        definition:
          'Painel das ferramentas do desenvolvedor que executa JavaScript e exibe mensagens.',
      },
      {
        term: 'Expressão',
        definition: 'Trecho de código que produz um valor, como `2 + 3`.',
      },
      {
        term: 'String',
        definition: 'Valor de texto, escrito entre aspas.',
      },
      {
        term: '`console.log`',
        definition: 'Função que exibe valores no console.',
      },
      {
        term: '`ReferenceError`',
        definition: 'Erro lançado quando o código usa um nome que não foi declarado.',
      },
    ],
    nextStep:
      'O console é ótimo para experimentar, mas o código precisa ficar salvo. A próxima aula liga um arquivo JavaScript a uma página HTML.',
    selfCheck: [
      {
        question: 'Qual é o resultado de `10 / 4`?',
        answer: '`2.5`.',
      },
      {
        question: 'Como escrever o número dois e meio em JavaScript?',
        answer: '`2.5`, com ponto.',
      },
      {
        question: '`console.log("a" + "b")` exibe o quê?',
        answer: '`ab`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'A first splash into JavaScript',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Scripting/A_first_splash`,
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
    priorKnowledge: [
      'Expressões, textos e `console.log` (aula 1.2).',
      'Estrutura de um documento HTML e caminhos relativos (HTML Básico, módulos 1 e 3).',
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
      {
        type: 'comparison',
        title: 'Onde e como carregar o script',
        text: 'O script abaixo muda o texto de um título. Veja três formas de carregá-lo.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(
              `
            <head>
              <script src="js/app.js"></script>
            </head>
            <body>
              <h1 id="titulo">Bem-vindo</h1>
            </body>
          `,
              'index.html',
            ),
            comment:
              'O script é executado assim que é encontrado, antes de o navegador ler o `<body>`. Quando ele procura o `#titulo`, o elemento ainda não existe: `querySelector` devolve `null` e a página exibe um erro no console.',
          },
          {
            verdict: 'correta',
            sample: html(
              `
            <body>
              <h1 id="titulo">Bem-vindo</h1>
              <script src="js/app.js"></script>
            </body>
          `,
              'index.html',
            ),
            comment:
              'No fim do `<body>`, o script encontra os elementos já criados. Funciona, mas o navegador só começa a baixar o arquivo depois de ler toda a página.',
          },
          {
            verdict: 'melhor',
            sample: html(
              `
            <head>
              <script src="js/app.js" defer></script>
            </head>
            <body>
              <h1 id="titulo">Bem-vindo</h1>
            </body>
          `,
              'index.html',
            ),
            comment:
              'Com `defer`, o download começa cedo, em paralelo com a leitura do HTML, e a execução espera a página estar montada. Os scripts com `defer` também são executados na ordem em que aparecem.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Diagnosticando um script que não roda',
        steps: [
          'Crie `index.html` e `js/app.js`. No script, escreva `document.querySelector("#saudacao").textContent = "Olá!";`.',
          'Carregue o script com o caminho errado `js/main.js` e observe a aba Console e a aba Network.',
          'Corrija o caminho, mas carregue o script no `<head>` sem `defer`. Observe o erro.',
          'Acrescente `defer` e confirme que o texto muda.',
        ],
        expected:
          'Com o caminho errado, a aba Network mostra `js/main.js` com status `404` e nada acontece. No `<head>` sem `defer`, o console mostra um `TypeError` ao tentar definir `textContent` de `null`. Com `defer`, o parágrafo passa a exibir "Olá!".',
        hint: 'Um erro do tipo "Cannot set properties of null" indica que o elemento não foi encontrado no momento em que o código rodou.',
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
    reflection: [
      {
        question: 'Por que um código colocado entre as tags de um `<script src="...">` é ignorado?',
        answer:
          'Porque, quando há o atributo `src`, o navegador executa o arquivo externo e desconsidera o conteúdo entre as tags. É preciso escolher: código no arquivo, referenciado por `src`, ou código diretamente no `<script>`, sem `src`.',
      },
      {
        question: 'Por que manter o JavaScript em arquivos `.js` separados, e não dentro do HTML?',
        answer:
          'Pelos mesmos motivos do CSS externo: separação de responsabilidades, reaproveitamento entre páginas e cache. Além disso, o editor oferece destaque e verificação melhores em arquivos próprios, e a política de segurança de muitos sites bloqueia scripts escritos dentro do HTML.',
      },
    ],
    glossary: [
      {
        term: 'Script externo',
        definition: 'Arquivo `.js` carregado pela página com `<script src="...">`.',
      },
      {
        term: '`defer`',
        definition:
          'Atributo que adia a execução do script até o HTML ser lido por completo, mantendo a ordem dos scripts.',
      },
      {
        term: '`document.querySelector`',
        definition:
          'Método que devolve o primeiro elemento que corresponde a um seletor CSS, ou `null`.',
      },
      {
        term: '`textContent`',
        definition: 'Propriedade que lê ou altera o texto de um elemento.',
      },
    ],
    nextStep:
      'Com o script ligado à página, a próxima aula trata da conversa com o usuário: como receber dados e mostrar resultados.',
    selfCheck: [
      {
        question: 'O que `querySelector` devolve quando não encontra o elemento?',
        answer: '`null`.',
      },
      {
        question:
          'Qual atributo permite carregar o script no `<head>` sem erro ao acessar elementos do `<body>`?',
        answer: '`defer`.',
      },
      {
        question: 'Como confirmar que o arquivo `.js` foi carregado?',
        answer:
          'Pela aba Network, verificando o status `200`, ou por um `console.log` no início do arquivo.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<script>: The Script element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/script`,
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
    priorKnowledge: [
      'Ligar um script à página e alterar o texto de um elemento (aula 1.3).',
      'Diferença entre números e textos no `+` (aula 1.2).',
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
      {
        type: 'comparison',
        title: 'Somando dois valores digitados',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const a = prompt('Primeiro valor:');
              const b = prompt('Segundo valor:');
              alert('Soma: ' + (a + b));
            `),
            comment:
              '`prompt` devolve texto: para 2 e 3, o resultado é "23", porque `+` junta textos.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const a = Number(prompt('Primeiro valor:'));
              const b = Number(prompt('Segundo valor:'));
              alert('Soma: ' + (a + b));
            `),
            comment:
              'A conversão com `Number()` faz a soma funcionar. Mas, se a pessoa digitar "dois", o programa exibe "Soma: NaN" sem explicar o que deu errado.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const a = Number(prompt('Primeiro valor:'));
              const b = Number(prompt('Segundo valor:'));

              if (Number.isNaN(a) || Number.isNaN(b)) {
                alert('Digite apenas números, como 12 ou 3.5.');
              } else {
                alert('Soma: ' + (a + b));
              }
            `),
            comment:
              'A entrada é convertida e validada antes do cálculo, e a mensagem de erro explica o que digitar. Ainda falta um caso: campo vazio e cancelamento viram 0 com `Number()`, e precisam ser verificados no texto original, antes da conversão.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Calculadora de média com validação',
        text: 'Crie uma página com dois campos numéricos, um botão e um parágrafo para o resultado.',
        steps: [
          'Ao clicar no botão, leia os dois valores dos campos com `.value`.',
          'Converta os valores com `Number()`.',
          'Se algum valor for inválido, mostre uma mensagem de erro no parágrafo e interrompa.',
          'Caso contrário, mostre a média com duas casas decimais.',
          'Teste com `8` e `7`, com um campo vazio e com a palavra `dez`.',
        ],
        expected:
          'Com 8 e 7, aparece 7.50. Com a palavra `dez`, `Number()` devolve `NaN`, detectado por `Number.isNaN`, e a mensagem de erro aparece. Com um campo vazio, `Number("")` devolve `0`, não `NaN`: a validação também precisa tratar o campo vazio, por exemplo verificando se o texto está em branco antes de converter.',
        hint: '`media.toFixed(2)` formata o número com duas casas decimais. Para o campo vazio, `campo.value.trim() === ""` identifica a ausência de valor.',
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
    reflection: [
      {
        question: 'Por que `NaN === NaN` resulta em `false`, e qual é a consequência prática?',
        answer:
          'Porque `NaN` representa "não é um número", e a especificação define que ele não é igual a nada, nem a si mesmo. Na prática, a comparação com `===` nunca detecta uma conversão que falhou; é preciso usar `Number.isNaN(valor)`.',
      },
      {
        question: '`prompt` e `alert` funcionam. Por que interfaces reais não os usam?',
        answer:
          'Porque bloqueiam a página até serem respondidos, não podem ser estilizados, não oferecem validação enquanto se digita e têm aparência diferente em cada navegador. Campos de formulário e mensagens na própria página oferecem controle, acessibilidade e uma experiência melhor.',
      },
    ],
    glossary: [
      {
        term: 'Entrada',
        definition: 'Dados que o programa recebe, como o que o usuário digita.',
      },
      {
        term: 'Saída',
        definition: 'Resultado que o programa apresenta, no console ou na página.',
      },
      {
        term: '`Number()`',
        definition: 'Função que converte um valor em número.',
      },
      {
        term: '`NaN`',
        definition:
          'Valor numérico especial que indica o resultado de uma conversão ou operação inválida.',
      },
      {
        term: 'Validação',
        definition: 'Verificação de que a entrada é adequada antes de processá-la.',
      },
    ],
    nextStep:
      'Os programas estão ficando maiores. A próxima aula trata de como mantê-los legíveis: comentários, nomes e organização.',
    selfCheck: [
      {
        question: 'Qual é o tipo do valor devolvido por `prompt`?',
        answer: 'Texto (string), ou `null` se o usuário cancelar.',
      },
      {
        question: 'Como detectar que `Number(texto)` falhou?',
        answer: 'Com `Number.isNaN(resultado)`.',
      },
      {
        question: 'Qual é o resultado de `"5" + 5`? E de `Number("5") + 5`?',
        answer: '`"55"` e `10`.',
      },
    ],
    estimatedMinutes: 55,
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
    priorKnowledge: ['Programas curtos com entrada, processamento e saída (aulas 1.2 a 1.4).'],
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
      {
        type: 'comparison',
        title: 'Explicando um cálculo de desconto',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const x = p * 0.9; // multiplica p por 0.9
            `),
            comment:
              'O comentário repete o que o código já diz e não explica o essencial: o que são `x` e `p`, e por que 0.9.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const precoComDesconto = preco * 0.9;
            `),
            comment:
              'Os nomes explicam o que é calculado, e o comentário inútil sumiu. Mas o 0.9 é um "número mágico": quem lê não sabe que ele representa 10% de desconto, nem de onde vem essa regra.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              // Pagamentos via Pix têm 10% de desconto (política comercial de 2026).
              const DESCONTO_PIX = 0.1;
              const precoComDesconto = preco * (1 - DESCONTO_PIX);
            `),
            comment:
              'O número ganhou um nome, e o comentário explica o **porquê** da regra, algo que o código sozinho não consegue dizer. Se o desconto mudar, há um único lugar a alterar.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reorganizando um programa difícil de ler',
        text: 'O código abaixo funciona, mas é difícil de entender. Reescreva-o sem mudar o comportamento.',
        steps: [
          'Troque os nomes genéricos por nomes descritivos em camelCase.',
          'Remova os comentários que apenas repetem o código e o código antigo comentado.',
          'Acrescente um comentário que explique **por que** o valor é multiplicado por 0.9.',
          'Organize o código em blocos (entrada, processamento, saída) separados por linhas em branco.',
        ],
        sample: js(
          `
        let x = Number(prompt("Valor?")); // pega o valor
        let y = x * 0.9; // multiplica por 0.9
        // let y = x * 0.8;
        alert(y); // mostra y
      `,
        ),
        expected:
          'Uma versão possível: `const precoOriginal = Number(prompt("Valor da compra?"));`, uma linha em branco, `// Pagamento à vista tem 10% de desconto.` seguido de `const precoComDesconto = precoOriginal * 0.9;`, uma linha em branco e `alert(precoComDesconto);`. O comportamento é o mesmo, mas a intenção está clara.',
        hint: 'Um bom nome torna o comentário "multiplica por 0.9" desnecessário; o comentário útil é a regra de negócio que justifica o número.',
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
    reflection: [
      {
        question:
          'Por que comentários desatualizados podem ser piores do que a ausência de comentários?',
        answer:
          'Porque quem lê tende a confiar no comentário. Se o código mudou e o comentário não, ele passa a induzir ao erro, levando a decisões baseadas em informações falsas. Comentar menos, mas explicando o porquê, reduz esse risco.',
      },
      {
        question: 'Por que não é necessário guardar código antigo em comentários?',
        answer:
          'Porque sistemas de controle de versão, como o Git, guardam todo o histórico do arquivo. Código comentado polui a leitura, fica desatualizado e cria dúvida sobre se ainda tem alguma importância.',
      },
    ],
    glossary: [
      {
        term: 'Comentário',
        definition: 'Trecho ignorado pelo JavaScript, escrito com `//` (linha) ou `/* */` (bloco).',
      },
      {
        term: 'camelCase',
        definition:
          'Convenção de nomes em que cada palavra, a partir da segunda, começa com maiúscula, como `precoFinal`.',
      },
      {
        term: 'Indentação',
        definition:
          'Recuo no início das linhas que mostra quais instruções pertencem a quais blocos.',
      },
      {
        term: 'Legibilidade',
        definition: 'Facilidade com que outra pessoa (ou você no futuro) entende o código.',
      },
    ],
    nextStep:
      'O módulo 2, **Variáveis e tipos de dados**, aprofunda os valores que você usou até aqui: como guardá-los em variáveis e quais tipos existem.',
    selfCheck: [
      {
        question: 'Qual sintaxe comenta várias linhas?',
        answer: '`/* ... */`.',
      },
      {
        question: '`calcularTotal` ou `calc_tot`: qual segue a convenção recomendada?',
        answer: '`calcularTotal`, em camelCase e sem abreviações.',
      },
      {
        question: 'O que um bom comentário deve explicar?',
        answer: 'O porquê de uma decisão, não o que o código já mostra.',
      },
    ],
    estimatedMinutes: 40,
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
  // ---------------------------------------------------------------
  // Módulo 2: Variáveis e tipos de dados (Etapa 8)
  // ---------------------------------------------------------------
  'variaveis-com-let-e-const': {
    introduction: [
      'Nas aulas anteriores, os valores apareciam soltos no código: `10 + 5`, `"Olá"`. Em programas reais, um mesmo valor é usado em vários lugares e muda ao longo da execução: a pontuação de um jogo, o total de um carrinho, o nome de quem está logado. Para isso existem as **variáveis**: nomes que guardam valores.',
      'Nesta aula você vai declarar variáveis com `let` e `const`, entender a diferença entre declarar, atribuir e reatribuir, e aprender a escolher entre as duas palavras-chave.',
    ],
    objectives: [
      'Declarar variáveis com `let` e constantes com `const`',
      'Diferenciar declaração, atribuição e reatribuição',
      'Escolher entre `let` e `const` conforme o valor seja ou não reatribuído',
      'Identificar os erros causados por reatribuir uma constante e por usar um nome não declarado',
    ],
    priorKnowledge: [
      'Executar expressões no console e exibir valores com `console.log` (aula 1.2).',
      'Ligar um arquivo JavaScript a uma página (aula 1.3).',
    ],
    body: [
      { type: 'heading', text: 'O que é uma variável' },
      {
        type: 'paragraph',
        text: 'Uma variável é um **nome associado a um valor** guardado na memória. Em vez de repetir o valor, o programa usa o nome. Quando o valor muda, todos os pontos que usam o nome passam a enxergar o valor novo.',
      },
      {
        type: 'code',
        sample: js(
          `
          let pontos = 10;
          console.log(pontos); // 10

          pontos = 15;
          console.log(pontos); // 15
          `,
        ),
        explanation: [
          '`let pontos = 10;` faz duas coisas: **declara** o nome `pontos` e **atribui** o valor inicial `10`.',
          '`pontos = 15;` é uma **reatribuição**: o nome já existe, e o `=` troca o valor guardado.',
          'O sinal `=` não significa "é igual a", como na matemática; significa "guarde o valor da direita no nome da esquerda".',
        ],
      },
      { type: 'heading', text: '`let` e `const`' },
      {
        type: 'paragraph',
        text: 'O JavaScript moderno tem duas formas principais de declarar: `let`, para nomes que serão **reatribuídos**, e `const`, para nomes que **nunca** serão reatribuídos depois da declaração.',
      },
      {
        type: 'code',
        sample: js(
          `
          const nome = 'Ana';
          let tentativas = 0;

          tentativas = tentativas + 1; // permitido
          nome = 'Bia';                // TypeError: Assignment to constant variable.
          `,
        ),
        explanation: [
          '`const` exige um valor já na declaração: `const nome;` sozinho é um erro de sintaxe.',
          'Reatribuir uma constante interrompe o programa com um `TypeError`.',
          '`tentativas = tentativas + 1` lê o valor atual, soma 1 e guarda o resultado no mesmo nome. A forma curta é `tentativas += 1`.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Regra prática',
        text: 'Comece sempre com `const`. Troque para `let` somente quando precisar reatribuir o valor. Assim, quem lê o código sabe de imediato quais nomes mudam e quais são fixos.',
      },
      {
        type: 'paragraph',
        text: 'Você ainda vai encontrar `var` em códigos antigos e em tutoriais. Ela também declara variáveis, mas tem regras de escopo diferentes, que causam erros difíceis de perceber; o tema é aprofundado no JavaScript Avançado. Em código novo, use `let` e `const`.',
      },
      { type: 'heading', text: 'Regras e convenções para nomes' },
      {
        type: 'list',
        items: [
          'Nomes podem ter letras, dígitos, `_` e `$`, mas **não podem começar com dígito**: `total2` é válido, `2total` não.',
          'O JavaScript diferencia maiúsculas de minúsculas: `nome` e `Nome` são variáveis diferentes.',
          'Palavras reservadas, como `let`, `const`, `if` e `function`, não podem ser usadas como nomes.',
          'Use **camelCase** e nomes que descrevam o conteúdo: `precoTotal`, e não `pt` ou `x`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Guardando os dados de um pedido',
        text: 'As três versões calculam o mesmo total. Compare como cada uma comunica o que muda e o que é fixo.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
              var a = 30;
              var b = 2;
              var c = a * b;
              c = c + 10;
              `,
            ),
            comment:
              'Funciona, mas usa `var`, nomes sem significado e não diferencia o que muda do que é fixo. Para entender, é preciso ler cada linha e adivinhar o que `a`, `b` e `c` representam.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
              let precoUnitario = 30;
              let quantidade = 2;
              let total = precoUnitario * quantidade;
              total = total + 10;
              `,
            ),
            comment:
              'Os nomes explicam o conteúdo e `let` substitui `var`. Porém, todos os nomes estão com `let`, embora apenas `total` seja reatribuído.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
              const precoUnitario = 30;
              const quantidade = 2;
              const frete = 10;
              const total = precoUnitario * quantidade + frete;
              `,
            ),
            comment:
              'Nenhum valor precisa ser reatribuído, então tudo é `const`. O número solto `10` ganhou um nome (`frete`), e o total é calculado de uma vez, sem estados intermediários.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Placar de um jogo',
        steps: [
          'Declare a constante `jogador` com o seu nome e a variável `pontos` com o valor `0`.',
          'Simule três jogadas, somando `10`, `25` e `5` a `pontos`, e exiba o valor depois de cada jogada.',
          'Tente reatribuir `jogador` e leia a mensagem de erro no console.',
          'Declare a constante `resumo` com o texto `"<nome> fez <pontos> pontos"`, montado a partir das variáveis com o operador `+`.',
        ],
        expected:
          'O console mostra `10`, `35` e `40`. A reatribuição de `jogador` gera `TypeError: Assignment to constant variable.` e interrompe o script: comente essa linha para continuar. Por fim, `resumo` vale, por exemplo, `"Ana fez 40 pontos"`.',
        hint: 'Para somar à própria variável, use `pontos += 10;`. Para montar o texto: `jogador + " fez " + pontos + " pontos"`.',
      },
    ],
    mistakes: [
      {
        title: 'Reatribuir uma constante',
        description:
          'Declarar com `const` um valor que depois precisa mudar gera `TypeError` na linha da reatribuição. Se o valor muda, a declaração deve ser com `let`.',
        sample: js(
          `
          const contador = 0;
          contador = contador + 1; // TypeError
          `,
        ),
      },
      {
        title: 'Declarar o mesmo nome duas vezes',
        description:
          'Com `let` e `const`, declarar de novo um nome que já existe no mesmo bloco é um erro de sintaxe. Para mudar o valor, reatribua sem a palavra-chave.',
        sample: js(
          `
          let total = 10;
          let total = 20; // SyntaxError: Identifier 'total' has already been declared
          total = 20;     // correto
          `,
        ),
      },
      {
        title: 'Usar a variável antes de declará-la',
        description:
          'Acessar uma variável declarada com `let` ou `const` antes da linha da declaração gera `ReferenceError`. Declare os valores antes de usá-los.',
        sample: js(
          `
          console.log(saldo); // ReferenceError
          let saldo = 100;
          `,
        ),
      },
    ],
    reflection: [
      {
        question:
          'Se `let` permite tudo o que `const` permite e ainda aceita reatribuição, por que não usar `let` sempre?',
        answer:
          'Porque `const` comunica uma garantia: aquele nome nunca vai apontar para outro valor. Quem lê o código não precisa procurar reatribuições, e um erro de reatribuição acidental é detectado na hora. Usar `let` só onde há mudança deixa visíveis os pontos do programa que variam.',
      },
      {
        question: 'Por que o erro de reatribuir uma constante é útil, e não apenas um incômodo?',
        answer:
          'Porque transforma um engano silencioso em um aviso imediato, com a linha exata. Sem o erro, o valor que deveria ser fixo mudaria sem ninguém perceber, e o problema só apareceria mais tarde, em outra parte do programa.',
      },
    ],
    summary: [
      'Variáveis são nomes que guardam valores; o `=` atribui o valor da direita ao nome da esquerda.',
      'Use `const` por padrão e `let` apenas para valores que serão reatribuídos.',
      'Reatribuir uma constante gera `TypeError`; usar um nome antes da declaração gera `ReferenceError`.',
      'Nomes não começam com dígito, diferenciam maiúsculas de minúsculas e devem descrever o conteúdo em camelCase.',
    ],
    glossary: [
      { term: 'Variável', definition: 'Nome associado a um valor guardado na memória.' },
      { term: 'Declaração', definition: 'Criação de um nome com `let` ou `const`.' },
      { term: 'Atribuição', definition: 'Uso do `=` para guardar um valor em um nome.' },
      {
        term: 'Reatribuição',
        definition:
          'Nova atribuição a um nome já declarado; permitida com `let`, proibida com `const`.',
      },
      {
        term: 'Palavra reservada',
        definition:
          'Palavra com significado especial na linguagem, que não pode ser usada como nome.',
      },
    ],
    nextStep:
      'As variáveis desta aula guardaram números e textos. A próxima aula estuda os números em detalhe: operadores aritméticos, precedência e os cuidados com decimais.',
    selfCheck: [
      {
        question:
          'Qual palavra-chave usar para o nome de um usuário que não muda durante o programa?',
        answer: '`const`.',
      },
      {
        question: '`let 1lugar = "Ana";` é válido?',
        answer: 'Não. Nomes não podem começar com dígito; use, por exemplo, `primeiroLugar`.',
      },
      {
        question: 'O que acontece ao executar `const x = 1; x = 2;`?',
        answer: 'Um `TypeError`, porque constantes não podem ser reatribuídas.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'let',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Statements/let`,
      },
      {
        title: 'const',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Statements/const`,
      },
      { title: 'Variables', source: 'javascript.info', url: 'https://javascript.info/variables' },
    ],
  },
  'numeros-e-operacoes-aritmeticas': {
    introduction: [
      'Calcular é uma das tarefas mais comuns de um programa: o total de uma compra, a média de notas, o tempo restante de um vídeo. Para isso, o JavaScript oferece um tipo **number** e um conjunto de operadores aritméticos.',
      'Nesta aula você vai usar os operadores, prever a ordem em que uma expressão é calculada e conhecer duas particularidades que surpreendem quem começa: o resto da divisão e a imprecisão de alguns números decimais.',
    ],
    objectives: [
      'Usar os operadores `+`, `-`, `*`, `/`, `%` e `**` em expressões',
      'Prever o resultado de expressões pela precedência dos operadores',
      'Aplicar o operador de resto para identificar números pares e múltiplos',
      'Explicar por que `0.1 + 0.2` não resulta exatamente em `0.3` e como apresentar valores monetários',
    ],
    priorKnowledge: [
      'Declaração de variáveis com `let` e `const` (aula 2.1).',
      'Execução de expressões no console (aula 1.2).',
    ],
    body: [
      { type: 'heading', text: 'Um único tipo para inteiros e decimais' },
      {
        type: 'paragraph',
        text: 'No JavaScript, `7`, `-3` e `2.5` são todos do tipo **number**: não há um tipo separado para inteiros. Decimais usam **ponto**, e não vírgula. O operador `typeof` mostra o tipo de um valor.',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log(typeof 42);   // "number"
          console.log(typeof 2.5);  // "number"
          console.log(1_000_000);   // 1000000 (o _ só facilita a leitura)
          `,
        ),
      },
      { type: 'heading', text: 'Operadores aritméticos' },
      {
        type: 'code',
        sample: js(
          `
          const a = 17;
          const b = 5;

          console.log(a + b);  // 22  soma
          console.log(a - b);  // 12  subtração
          console.log(a * b);  // 85  multiplicação
          console.log(a / b);  // 3.4 divisão
          console.log(a % b);  // 2   resto da divisão
          console.log(2 ** 3); // 8   potência
          `,
        ),
        explanation: [
          'A divisão com `/` sempre produz o resultado completo, com decimais; não existe "divisão inteira" automática.',
          '`%` devolve o **resto**: 17 dividido por 5 dá 3 e sobram 2.',
          '`**` eleva à potência: `2 ** 3` é 2 × 2 × 2.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O resto é mais útil do que parece. Um número é **par** quando o resto da divisão por 2 é zero, e é **múltiplo** de outro quando o resto da divisão por ele é zero. Também serve para "dar a volta", como em relógios: `(23 + 2) % 24` resulta em `1`.',
      },
      { type: 'heading', text: 'Precedência: a ordem dos cálculos' },
      {
        type: 'paragraph',
        text: 'Assim como na matemática, multiplicação, divisão e resto são calculados antes de soma e subtração, e a potência vem antes de todos. Operadores com a mesma precedência são calculados da esquerda para a direita. Parênteses mudam a ordem e também deixam a intenção clara.',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log(2 + 3 * 4);     // 14, e não 20
          console.log((2 + 3) * 4);   // 20
          console.log(20 / 2 * 5);    // 50: da esquerda para a direita
          console.log((8 + 6 + 10) / 3); // 8: média de três notas
          `,
        ),
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Média sem parênteses',
        text: '`8 + 6 + 10 / 3` resulta em `17.33...`, porque apenas o `10` é dividido. Sempre que uma soma precisar ser dividida, envolva-a em parênteses.',
      },
      { type: 'heading', text: 'Atualizando valores' },
      {
        type: 'code',
        sample: js(
          `
          let saldo = 100;
          saldo += 50; // saldo = saldo + 50 -> 150
          saldo -= 30; // 120
          saldo *= 2;  // 240

          let visitas = 0;
          visitas++;   // visitas = visitas + 1 -> 1
          `,
        ),
        explanation: [
          'Os operadores compostos (`+=`, `-=`, `*=`, `/=`) aplicam a operação e guardam o resultado na própria variável.',
          '`++` e `--` somam ou subtraem 1. Use-os em linhas próprias; dentro de outras expressões, eles dificultam a leitura.',
        ],
      },
      { type: 'heading', text: 'Decimais imprecisos e valores especiais' },
      {
        type: 'paragraph',
        text: 'Os computadores guardam números em binário, e alguns decimais, como `0.1`, não têm representação exata em binário, assim como 1/3 não tem representação exata em decimal. Por isso `0.1 + 0.2` resulta em `0.30000000000000004`. A diferença é minúscula, mas aparece ao exibir ou comparar valores.',
      },
      {
        type: 'code',
        sample: js(
          `
          const total = 0.1 + 0.2;
          console.log(total);            // 0.30000000000000004
          console.log(total.toFixed(2)); // "0.30" (texto com 2 casas)

          // Em valores monetários, uma estratégia comum é calcular em centavos:
          const precoEmCentavos = 1990 + 1050; // R$ 19,90 + R$ 10,50
          console.log(precoEmCentavos / 100);  // 30.4
          `,
        ),
        explanation: [
          '`toFixed(2)` arredonda para duas casas e devolve um **texto**, próprio para exibição.',
          'Inteiros são representados com exatidão; por isso somar centavos evita o problema.',
          'Divisões impossíveis não interrompem o programa: `10 / 0` resulta em `Infinity`, e `0 / 0` resulta em `NaN`.',
        ],
      },
      {
        type: 'example',
        title: 'Conversor de minutos',
        text: 'Um vídeo tem 137 minutos. O programa mostra a duração em horas e minutos usando divisão e resto.',
        sample: js(
          `
          const duracaoEmMinutos = 137;

          const horas = Math.floor(duracaoEmMinutos / 60); // 2
          const minutos = duracaoEmMinutos % 60;           // 17

          console.log(horas + 'h' + minutos + 'min');       // "2h17min"
          `,
        ),
        explanation: [
          '`137 / 60` é `2.28...`; `Math.floor` arredonda para baixo e fica com as horas completas.',
          '`137 % 60` é o que sobra depois de tirar as horas completas: os minutos.',
        ],
      },
      {
        type: 'comparison',
        title: 'Dividindo uma conta entre amigos',
        text: 'Uma conta de R$ 100 será dividida entre 3 pessoas, e o valor de cada uma deve aparecer na tela.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const porPessoa = 100 / 3;
              console.log('Cada um paga: ' + porPessoa);
              // Cada um paga: 33.333333333333336
            `),
            comment:
              'O cálculo está certo, mas o valor é exibido com todas as casas decimais, inclusive a imprecisão típica dos números decimais. Ninguém paga 33,333333333333336 reais.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const porPessoa = Math.floor(100 / 3);
              console.log('Cada um paga: ' + porPessoa); // 33
            `),
            comment:
              'O valor fica legível, mas `Math.floor` descarta os centavos: 3 × 33 = 99, e falta R$ 1 na conta.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const porPessoa = 100 / 3;
              console.log('Cada um paga: R$ ' + porPessoa.toFixed(2)); // 33.33
            `),
            comment:
              'O número continua completo para outros cálculos, e só a **exibição** é arredondada com `toFixed(2)`. (Sistemas financeiros reais costumam calcular em centavos inteiros para evitar a imprecisão dos decimais.)',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Calculadora de compra parcelada',
        text: 'Um produto custa R$ 1.299,90 e será pago em 12 parcelas, com 5% de acréscimo sobre o preço.',
        steps: [
          'Declare constantes para o preço, o número de parcelas e o percentual de acréscimo.',
          'Calcule o total com acréscimo e o valor de cada parcela, usando parênteses onde a ordem importar.',
          'Exiba o valor da parcela com duas casas decimais.',
          'Use `%` para verificar se o número de parcelas é par e exiba `true` ou `false`.',
        ],
        expected:
          'O total é `1299.9 * 1.05`, aproximadamente 1364.895, e a parcela é esse total dividido por 12, exibida como `113.74` com `toFixed(2)`. Como 12 % 2 é 0, a verificação de paridade exibe `true`.',
        hint: 'Um acréscimo de 5% equivale a multiplicar por `1 + 5 / 100`. Para a paridade: `parcelas % 2 === 0`.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer os parênteses',
        description:
          'A precedência faz a divisão acontecer antes da soma. Para dividir uma soma, coloque-a entre parênteses.',
        sample: js(
          `
          const media = nota1 + nota2 / 2;   // errado: só nota2 é dividida
          const media2 = (nota1 + nota2) / 2; // correto
          `,
        ),
      },
      {
        title: 'Usar vírgula como separador decimal',
        description:
          'Em JavaScript, a vírgula separa valores. `console.log(2,5)` exibe dois números, e `const x = 2,5;` é um erro de sintaxe. Use ponto: `2.5`.',
      },
      {
        title: 'Comparar decimais diretamente',
        description:
          'Por causa da imprecisão, `0.1 + 0.2 === 0.3` resulta em `false`. Para dinheiro, calcule em centavos; para exibir, arredonde com `toFixed`.',
        sample: js(
          `
          console.log(0.1 + 0.2 === 0.3); // false
          console.log(10 + 20 === 30);    // true (centavos)
          `,
        ),
      },
    ],
    reflection: [
      {
        question: 'Por que o resultado de `toFixed(2)` não deve ser usado em novos cálculos?',
        answer:
          'Porque `toFixed` devolve um texto. Usá-lo em uma soma com `+` faria uma concatenação, e não uma conta. Ele é próprio para a saída; os cálculos devem continuar com números, e o arredondamento para exibição acontece só no final.',
      },
      {
        question: 'Em que situações do dia a dia o operador de resto (`%`) resolve um problema?',
        answer:
          'Sempre que algo se repete em ciclos ou é dividido em grupos: saber se um número é par, alternar cores em linhas de uma tabela, converter minutos em horas e minutos, ou descobrir quantos itens sobram ao montar caixas de 6 unidades.',
      },
    ],
    summary: [
      'Inteiros e decimais são do tipo `number`; decimais usam ponto.',
      'Os operadores são `+`, `-`, `*`, `/`, `%` (resto) e `**` (potência).',
      'Potência vem antes de multiplicação, divisão e resto, que vêm antes de soma e subtração; use parênteses para deixar a ordem explícita.',
      'Alguns decimais são imprecisos em binário: arredonde para exibir e calcule valores monetários em centavos.',
      '`+=`, `-=`, `++` e semelhantes atualizam a própria variável.',
    ],
    glossary: [
      { term: 'number', definition: 'Tipo do JavaScript para números inteiros e decimais.' },
      {
        term: 'Operador',
        definition: 'Símbolo que realiza uma operação sobre valores, como `+` ou `%`.',
      },
      {
        term: 'Precedência',
        definition: 'Regra que define quais operações são calculadas primeiro em uma expressão.',
      },
      { term: 'Resto (`%`)', definition: 'Operador que devolve o que sobra de uma divisão.' },
      {
        term: 'Ponto flutuante',
        definition:
          'Forma de representar números decimais em binário, que torna alguns deles aproximados.',
      },
    ],
    nextStep:
      'Números são um dos tipos primitivos. A próxima aula trata de outro, presente em quase todo programa: os textos, e as template strings, que facilitam montá-los.',
    selfCheck: [
      {
        question: 'Qual é o resultado de `10 + 2 * 3`?',
        answer: '`16`, porque a multiplicação é feita antes da soma.',
      },
      {
        question: 'Como saber se `n` é ímpar?',
        answer: 'Verificando se `n % 2` é diferente de zero (`n % 2 !== 0`).',
      },
      {
        question: 'Qual é o tipo do valor devolvido por `(3.14159).toFixed(2)`?',
        answer: 'Texto (string): `"3.14"`.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Expressions and operators: arithmetic operators',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Guide/Expressions_and_operators`,
      },
      {
        title: 'Basic operators, maths',
        source: 'javascript.info',
        url: 'https://javascript.info/operators',
      },
      {
        title: 'Number.prototype.toFixed()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number/toFixed`,
      },
    ],
  },
  'textos-e-template-strings': {
    introduction: [
      'Mensagens, nomes, endereços, conteúdo de páginas: grande parte dos dados de um programa é **texto**. Em JavaScript, textos são do tipo **string** e podem ser combinados, medidos, transformados e pesquisados.',
      'Nesta aula você vai escrever strings com aspas e com crases, montar mensagens com **template strings** e usar as propriedades e métodos mais comuns para trabalhar com textos.',
    ],
    objectives: [
      'Escrever strings com aspas simples, aspas duplas e crases',
      'Montar textos com concatenação e com template strings',
      'Usar `length` e os métodos `toUpperCase`, `trim`, `includes` e `slice`',
      'Escolher entre concatenação e template strings conforme a legibilidade do código',
    ],
    priorKnowledge: [
      'Variáveis com `let` e `const` (aula 2.1).',
      'O comportamento do `+` com textos (aula 1.2).',
    ],
    body: [
      { type: 'heading', text: 'Três formas de escrever uma string' },
      {
        type: 'code',
        sample: js(
          `
          const simples = 'Olá';
          const duplas = "Olá";
          const crases = \`Olá\`;

          const frase = "Ele disse: 'bom dia'"; // aspas diferentes dentro
          const outra = 'D\\'Ávila';           // \\' escapa a aspa
          `,
        ),
        explanation: [
          'Aspas simples e duplas são equivalentes; escolha uma e mantenha o padrão no projeto.',
          'Para usar dentro do texto o mesmo tipo de aspa que o delimita, escape-a com uma barra invertida (`\\`).',
          'Crases criam **template strings**, que têm recursos extras vistos a seguir.',
        ],
      },
      { type: 'heading', text: 'Concatenação e template strings' },
      {
        type: 'paragraph',
        text: 'Juntar textos com `+` se chama **concatenação**. Funciona, mas, quando há muitas variáveis, é fácil esquecer espaços ou aspas. As **template strings** permitem escrever o texto inteiro e inserir valores com `${...}`.',
      },
      {
        type: 'code',
        sample: js(
          `
          const nome = 'Ana';
          const pontos = 15;

          const comMais = nome + ' tem ' + pontos + ' pontos';
          const comTemplate = \`\${nome} tem \${pontos} pontos\`;

          console.log(comMais === comTemplate); // true
          console.log(\`Em dobro: \${pontos * 2}\`); // "Em dobro: 30"
          `,
        ),
        explanation: [
          'Dentro de `${...}` pode ficar qualquer expressão: uma variável, uma conta, a chamada de um método.',
          'O valor é convertido para texto e inserido naquela posição.',
          'Template strings também aceitam quebras de linha diretamente, sem caracteres especiais.',
        ],
      },
      { type: 'heading', text: 'Medindo e transformando textos' },
      {
        type: 'code',
        sample: js(
          `
          const entrada = '  Maria Silva  ';

          console.log(entrada.length);          // 15 (conta os espaços)
          const nome = entrada.trim();          // "Maria Silva"
          console.log(nome.toUpperCase());      // "MARIA SILVA"
          console.log(nome.toLowerCase());      // "maria silva"
          console.log(nome.includes('Silva'));  // true
          console.log(nome.slice(0, 5));        // "Maria"
          console.log(nome[0]);                 // "M"
          `,
        ),
        explanation: [
          '`length` é uma propriedade (sem parênteses) com o número de caracteres.',
          '`trim()` remove os espaços do início e do fim, algo essencial em dados digitados por usuários.',
          '`slice(inicio, fim)` copia um trecho; o caractere na posição `fim` não é incluído. As posições começam em 0.',
          'Nenhum desses métodos altera a string original: strings são **imutáveis**, e os métodos devolvem uma nova string.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Como strings são imutáveis, `nome.toUpperCase();` sozinho não muda `nome`. Guarde o resultado: `const nomeEmMaiusculas = nome.toUpperCase();`.',
      },
      {
        type: 'comparison',
        title: 'Montando uma mensagem de confirmação',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
              const msg = 'Olá,' + nome + '! Seu pedido ' + numero + 'chega em' + dias + ' dias.';
              `,
            ),
            comment:
              'Faltam espaços em dois pontos ("Olá,Ana" e "123chega em3"). Com tantos `+` e aspas, o erro é difícil de enxergar.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
              const msg = 'Olá, ' + nome + '! Seu pedido ' + numero + ' chega em ' + dias + ' dias.';
              `,
            ),
            comment:
              'Os espaços estão corretos, mas a frase continua fragmentada e difícil de revisar.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
              const msg = \`Olá, \${nome}! Seu pedido \${numero} chega em \${dias} dias.\`;
              `,
            ),
            comment:
              'A frase é lida como será exibida, e cada valor aparece no ponto exato em que será inserido. Erros de espaço ficam evidentes.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Formatando um cadastro',
        text: 'Um formulário recebeu os dados abaixo, digitados de forma descuidada.',
        steps: [
          'Remova os espaços extras de `nomeDigitado` e de `emailDigitado`.',
          'Converta o e-mail para letras minúsculas.',
          'Verifique se o e-mail contém `@` e exiba o resultado.',
          'Monte, com uma template string, a mensagem `Cadastro de <nome> (<email>) recebido.`',
          'Exiba as três primeiras letras do nome com `slice`.',
        ],
        sample: js(
          `
          const nomeDigitado = '   Carlos Souza ';
          const emailDigitado = ' Carlos.Souza@Exemplo.com  ';
          `,
        ),
        expected:
          'Depois de `trim()` e `toLowerCase()`, o e-mail fica `carlos.souza@exemplo.com`, e `includes("@")` resulta em `true`. A mensagem é `Cadastro de Carlos Souza (carlos.souza@exemplo.com) recebido.`, e `slice(0, 3)` resulta em `"Car"`.',
        hint: 'Métodos podem ser encadeados: `emailDigitado.trim().toLowerCase()`.',
      },
    ],
    mistakes: [
      {
        title: 'Usar aspas em vez de crases na template string',
        description:
          'Com aspas simples ou duplas, `${...}` é tratado como texto comum e aparece literalmente na saída.',
        sample: js(
          `
          console.log('Olá, \${nome}'); // Olá, \${nome}
          console.log(\`Olá, \${nome}\`); // Olá, Ana
          `,
        ),
      },
      {
        title: 'Esperar que o método altere a string original',
        description:
          'Strings são imutáveis: `trim`, `toUpperCase` e `slice` devolvem uma nova string. Sem guardar o resultado, nada muda.',
      },
      {
        title: 'Chamar `length` como método',
        description:
          '`length` é uma propriedade. `nome.length()` gera `TypeError`, porque `length` é um número, e não uma função.',
      },
    ],
    reflection: [
      {
        question:
          'Por que é importante aplicar `trim()` aos dados digitados antes de compará-los ou salvá-los?',
        answer:
          'Porque espaços acidentais no início ou no fim fazem textos iguais parecerem diferentes: `"ana@site.com "` não é igual a `"ana@site.com"`. Sem a limpeza, buscas falham, cadastros se duplicam e validações rejeitam entradas corretas.',
      },
      {
        question: 'Se strings são imutáveis, como um programa consegue "editar" um texto?',
        answer:
          'Criando uma nova string a partir da antiga e guardando-a, na mesma variável (se declarada com `let`) ou em outra. Cada transformação produz um valor novo; a string original continua igual.',
      },
    ],
    summary: [
      'Strings podem ser escritas com aspas simples, aspas duplas ou crases.',
      'Template strings (com crases) inserem expressões com `${...}` e aceitam várias linhas.',
      '`length` informa o tamanho; `trim`, `toUpperCase`, `toLowerCase`, `includes` e `slice` transformam e consultam textos.',
      'Strings são imutáveis: os métodos devolvem uma nova string, que precisa ser guardada.',
    ],
    glossary: [
      { term: 'String', definition: 'Tipo do JavaScript para textos.' },
      { term: 'Concatenação', definition: 'Junção de textos com o operador `+`.' },
      {
        term: 'Template string',
        definition:
          'String escrita entre crases, que aceita expressões em `${...}` e várias linhas.',
      },
      {
        term: 'Imutável',
        definition: 'Que não pode ser alterado depois de criado; strings são imutáveis.',
      },
      {
        term: 'Caractere de escape',
        definition:
          "Barra invertida (`\\`) que muda o significado do caractere seguinte, como em `\\'`.",
      },
    ],
    nextStep:
      'Métodos como `includes` respondem com `true` ou `false`. A próxima aula estuda esses valores, os booleanos, e os operadores de comparação que os produzem.',
    selfCheck: [
      { question: 'Qual é o resultado de `"JavaScript".slice(0, 4)`?', answer: '`"Java"`.' },
      {
        question: 'Qual texto a template string `2 + 2 = ${2 + 2}` (escrita entre crases) produz?',
        answer: '`"2 + 2 = 4"`: a expressão dentro de `${...}` é calculada e inserida.',
      },
      {
        question: 'Após `const s = "oi"; s.toUpperCase();`, quanto vale `s`?',
        answer: '`"oi"`. O resultado não foi guardado, e strings são imutáveis.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Template literals',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Template_literals`,
      },
      {
        title: 'String',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/String`,
      },
      { title: 'Strings', source: 'javascript.info', url: 'https://javascript.info/string' },
    ],
  },
  'booleanos-e-operadores-de-comparacao': {
    introduction: [
      'Programas tomam decisões: liberar o acesso se a senha estiver correta, mostrar um aviso se o estoque acabou, aplicar desconto se a compra passar de um valor. Toda decisão começa com uma pergunta de resposta sim ou não, e em JavaScript essas respostas são os valores **booleanos** `true` e `false`.',
      'Nesta aula você vai produzir booleanos com operadores de comparação, entender por que se usa `===` em vez de `==` e prever os resultados que mais confundem quem está começando.',
    ],
    objectives: [
      'Identificar os valores booleanos e o tipo `boolean`',
      'Usar os operadores `===`, `!==`, `<`, `>`, `<=` e `>=` para produzir booleanos',
      'Explicar a diferença entre igualdade estrita (`===`) e igualdade com conversão (`==`)',
      'Prever o resultado de comparações entre textos e entre textos e números',
    ],
    priorKnowledge: [
      'Números e operadores aritméticos (aula 2.2).',
      'Strings e o método `includes` (aula 2.3).',
    ],
    body: [
      { type: 'heading', text: 'Verdadeiro ou falso' },
      {
        type: 'paragraph',
        text: 'O tipo **boolean** tem apenas dois valores: `true` (verdadeiro) e `false` (falso), escritos sem aspas. Eles podem ser guardados em variáveis, que costumam ter nomes em forma de pergunta ou estado, como `estaLogado` ou `temEstoque`.',
      },
      {
        type: 'code',
        sample: js(
          `
          const estaLogado = true;
          const temEstoque = false;

          console.log(typeof estaLogado); // "boolean"
          console.log(typeof 'true');     // "string": com aspas é texto
          `,
        ),
      },
      { type: 'heading', text: 'Operadores de comparação' },
      {
        type: 'code',
        sample: js(
          `
          const idade = 17;

          console.log(idade >= 18);  // false
          console.log(idade < 18);   // true
          console.log(idade === 17); // true  (igual)
          console.log(idade !== 17); // false (diferente)

          const podeVotar = idade >= 16;
          console.log(podeVotar);    // true
          `,
        ),
        explanation: [
          'Toda comparação é uma expressão que resulta em um booleano, que pode ser exibido ou guardado.',
          '`=` atribui; `===` compara. Confundir os dois é um dos erros mais comuns.',
          '`>=` e `<=` são escritos com o sinal de maior ou menor **antes** do igual.',
        ],
      },
      { type: 'heading', text: '`===` e `==`: comparar com ou sem conversão' },
      {
        type: 'paragraph',
        text: 'O JavaScript tem duas igualdades. A **estrita** (`===`) compara valor e tipo: um número e um texto nunca são estritamente iguais. A **ampla** (`==`) converte os tipos antes de comparar, seguindo regras pouco intuitivas.',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log(5 === '5'); // false: tipos diferentes
          console.log(5 == '5');  // true:  '5' é convertido em 5
          console.log(0 == '');   // true:  '' é convertido em 0
          console.log(0 == false); // true
          console.log(0 === false); // false
          `,
        ),
        explanation: [
          'As conversões do `==` fazem valores bem diferentes, como `0`, `""` e `false`, parecerem iguais.',
          'Com `===`, o resultado depende só do que está escrito, sem conversões escondidas.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Use sempre `===` e `!==`. Se precisar comparar um texto digitado com um número, converta o texto explicitamente com `Number()` antes; assim, a conversão fica visível no código. Conversões são o tema da próxima aula.',
      },
      { type: 'heading', text: 'Comparando textos' },
      {
        type: 'paragraph',
        text: 'Textos são comparados **caractere a caractere**, pela posição de cada caractere na tabela Unicode. Isso produz uma ordem parecida com a do dicionário para palavras simples, com exceções importantes: maiúsculas vêm antes das minúsculas, e números escritos como texto não são comparados pelo valor.',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log('abacate' < 'banana'); // true
          console.log('Zebra' < 'abelha');   // true: maiúsculas vêm antes
          console.log('10' > '9');           // false: compara '1' com '9'
          console.log(10 > 9);               // true
          console.log('Ana' === 'ana');      // false: maiúscula importa
          `,
        ),
        explanation: [
          'Em `"10" > "9"`, o primeiro caractere de cada lado decide: `"1"` vem antes de `"9"`, então o resultado é `false`.',
          'Para comparar quantidades que chegaram como texto, converta-as em números antes.',
          'Para comparar textos sem considerar maiúsculas, converta os dois lados com `toLowerCase()`.',
        ],
      },
      {
        type: 'example',
        title: 'Conferindo uma senha e um limite',
        text: 'Um formulário guarda o texto digitado e o valor da compra. O programa produz os booleanos que serão usados nas decisões das próximas aulas.',
        sample: js(
          `
          const senhaCorreta = 'aurora2026';
          const senhaDigitada = 'Aurora2026';
          const valorDaCompra = 250;
          const limite = 200;

          const senhaConfere = senhaDigitada === senhaCorreta;   // false
          const passouDoLimite = valorDaCompra > limite;          // true
          const emailDigitado = ' ANA@SITE.COM ';
          const emailConfere =
            emailDigitado.trim().toLowerCase() === 'ana@site.com'; // true

          console.log(senhaConfere, passouDoLimite, emailConfere);
          `,
        ),
        explanation: [
          'Senhas diferenciam maiúsculas de minúsculas, por isso a comparação é feita sem conversão.',
          'Já em e-mails, maiúsculas não importam, então os dois lados são normalizados antes de comparar.',
        ],
      },
      {
        type: 'comparison',
        title: 'Verificando se a pessoa é maior de idade',
        text: 'A idade foi lida de um campo de formulário, por isso está em `idade` como texto, por exemplo `"9"` ou `"25"`.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const maiorDeIdade = idade >= '18';
              // para "9": true
            `),
            comment:
              'Dois textos são comparados letra a letra, como em um dicionário: "9" vem depois de "1", então "9" >= "18" é verdadeiro. Uma criança de 9 anos passa na verificação.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const maiorDeIdade = idade >= 18;
            `),
            comment:
              'Comparando texto com número, o JavaScript converte o texto e o resultado fica certo. Mas a correção depende de uma conversão implícita, invisível para quem lê o código.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const idadeEmAnos = Number(idade);
              const maiorDeIdade = idadeEmAnos >= 18;
            `),
            comment:
              'A conversão é explícita e acontece uma única vez, e a comparação é entre números. O booleano tem um nome que descreve a pergunta, pronto para ser usado em uma decisão.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Prevendo comparações',
        text: 'Escreva no papel o resultado de cada expressão antes de executá-la no console. Depois, para cada erro de previsão, explique o motivo.',
        steps: [
          'Avalie `7 === 7.0`, `"7" === 7` e `"7" == 7`.',
          'Avalie `"casa" < "Casa"` e `"2" > "12"`.',
          'Avalie `Number("2") > Number("12")`.',
          'Crie a constante `maiorDeIdade` a partir de uma variável `idade` e exiba o tipo dela com `typeof`.',
        ],
        expected:
          '`true` (7 e 7.0 são o mesmo número), `false` e `true` (o `==` converte). `"casa" < "Casa"` é `false`, porque as maiúsculas vêm antes das minúsculas; `"2" > "12"` é `true`, porque compara `"2"` com `"1"`. Convertidos, `2 > 12` é `false`. `typeof maiorDeIdade` é `"boolean"`.',
        hint: 'Para textos, olhe só o primeiro caractere diferente entre os dois lados.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `=` para comparar',
        description:
          'Um único `=` atribui um valor em vez de compará-lo. Em comparações, use `===`.',
        sample: js(
          `
          let nota = 5;
          console.log(nota = 7);   // 7: atribuiu!
          console.log(nota === 7); // true: agora sim, comparou
          `,
        ),
      },
      {
        title: 'Escrever booleanos entre aspas',
        description:
          '`"false"` é um texto, não o valor `false`. Comparar `"true" === true` resulta em `false`.',
      },
      {
        title: 'Comparar números que chegaram como texto',
        description:
          'Valores de campos de formulário são textos, e a comparação de textos é caractere a caractere. Converta antes com `Number()`.',
        sample: js(
          `
          const digitado = '10';
          console.log(digitado > '9');         // false
          console.log(Number(digitado) > 9);   // true
          `,
        ),
      },
    ],
    reflection: [
      {
        question: 'Por que o uso de `===` torna um programa mais previsível do que o uso de `==`?',
        answer:
          'Porque `===` não faz conversões escondidas: dois valores só são iguais se forem do mesmo tipo e tiverem o mesmo valor. Com `==`, o resultado depende de regras de conversão que poucos memorizam, e valores como `0`, `""` e `false` passam a ser considerados iguais, abrindo espaço para erros difíceis de encontrar.',
      },
      {
        question:
          'Por que uma lista de nomes ordenada pela comparação de textos pode ficar "estranha" para um usuário brasileiro?',
        answer:
          'Porque a comparação usa a posição dos caracteres na tabela Unicode: maiúsculas vêm antes das minúsculas, e letras acentuadas ficam depois do "z". Por isso "Ágata" pode aparecer depois de "Zeca". Ordenar respeitando o idioma exige recursos específicos, como `localeCompare`, estudados mais adiante.',
      },
    ],
    summary: [
      'O tipo `boolean` tem dois valores, `true` e `false`, escritos sem aspas.',
      'Comparações (`===`, `!==`, `<`, `>`, `<=`, `>=`) produzem booleanos.',
      '`===` compara valor e tipo; `==` converte os tipos antes e deve ser evitado.',
      'Textos são comparados caractere a caractere: converta números em texto antes de comparar quantidades.',
    ],
    glossary: [
      { term: 'Booleano', definition: 'Valor lógico: `true` ou `false`.' },
      {
        term: 'Operador de comparação',
        definition: 'Operador que compara dois valores e produz um booleano.',
      },
      {
        term: 'Igualdade estrita (`===`)',
        definition: 'Comparação que exige mesmo tipo e mesmo valor, sem conversão.',
      },
      {
        term: 'Igualdade ampla (`==`)',
        definition: 'Comparação que converte os tipos antes de comparar.',
      },
      {
        term: 'Unicode',
        definition:
          'Padrão que atribui um número a cada caractere; a comparação de textos segue essa ordem.',
      },
    ],
    nextStep:
      'Várias comparações desta aula só funcionaram depois de converter textos em números. A próxima aula estuda as conversões de tipo: quando o JavaScript as faz sozinho e como fazê-las de forma explícita.',
    selfCheck: [
      {
        question: 'Qual é o resultado de `3 !== "3"`?',
        answer: '`true`, porque os tipos são diferentes.',
      },
      { question: 'Qual operador verifica "maior ou igual"?', answer: '`>=`.' },
      {
        question: 'Por que `"100" < "20"` resulta em `true`?',
        answer: 'Porque textos são comparados caractere a caractere, e `"1"` vem antes de `"2"`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Equality comparisons and sameness',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Guide/Equality_comparisons_and_sameness`,
      },
      {
        title: 'Strict equality (===)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Operators/Strict_equality`,
      },
      {
        title: 'Comparisons',
        source: 'javascript.info',
        url: 'https://javascript.info/comparison',
      },
    ],
  },
  'conversao-de-tipos': {
    introduction: [
      'Ao longo do módulo, um problema apareceu várias vezes: valores que parecem números, mas são textos. Isso acontece sempre que os dados vêm de fora do programa: campos de formulário, `prompt`, endereços, arquivos. Para trabalhar com eles, é preciso **converter** de um tipo para outro.',
      'Nesta aula você vai diferenciar conversões explícitas, feitas por você, de conversões implícitas, feitas automaticamente pelo JavaScript, e conhecer os valores considerados "falsos" quando convertidos em booleanos.',
    ],
    objectives: [
      'Converter valores com `Number()`, `String()` e `Boolean()`',
      'Prever o resultado de conversões implícitas com `+`, `-`, `*` e `/`',
      'Identificar os valores falsy da linguagem',
      'Escolher entre `Number()`, `parseInt()` e `parseFloat()` conforme o formato do texto recebido',
    ],
    priorKnowledge: [
      'Números, strings e booleanos (aulas 2.2 a 2.4).',
      'Detecção de conversões inválidas com `Number.isNaN()` (aula 1.4).',
    ],
    body: [
      { type: 'heading', text: 'Tipos primitivos do módulo' },
      {
        type: 'paragraph',
        text: 'Até aqui você trabalhou com `number`, `string` e `boolean`. Há também dois valores especiais que indicam ausência: `undefined`, o valor de uma variável declarada sem valor, e `null`, usado para indicar "sem valor" de forma intencional. O operador `typeof` informa o tipo de cada valor.',
      },
      {
        type: 'code',
        sample: js(
          `
          let semValor;
          console.log(typeof 42);        // "number"
          console.log(typeof 'texto');   // "string"
          console.log(typeof true);      // "boolean"
          console.log(typeof semValor);  // "undefined"
          console.log(typeof null);      // "object" (uma falha histórica da linguagem)
          `,
        ),
      },
      { type: 'heading', text: 'Conversão explícita' },
      {
        type: 'code',
        sample: js(
          `
          console.log(Number('42'));    // 42
          console.log(Number('4,5'));   // NaN: vírgula não é decimal
          console.log(Number(''));      // 0  (cuidado!)
          console.log(Number(true));    // 1

          console.log(String(42));      // "42"
          console.log((3.5).toString()); // "3.5"

          console.log(Boolean('texto')); // true
          console.log(Boolean(''));      // false
          `,
        ),
        explanation: [
          '`Number()` converte o texto inteiro; se qualquer parte não for numérica, o resultado é `NaN`.',
          'Texto vazio e texto só com espaços viram `0`, por isso campos vazios precisam ser verificados antes da conversão.',
          '`String()` e `toString()` produzem a representação em texto de um valor.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Quando o texto começa com um número seguido de outros caracteres, como `"16px"` ou `"3.5kg"`, `parseInt()` e `parseFloat()` leem o número inicial e ignoram o resto. São úteis para esses formatos, mas aceitam entradas que deveriam ser rejeitadas.',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log(parseInt('16px'));     // 16
          console.log(parseFloat('3.5kg'));  // 3.5
          console.log(parseInt('12abc'));    // 12  (Number('12abc') seria NaN)
          console.log(parseInt('3.9'));      // 3   (só a parte inteira)
          `,
        ),
      },
      { type: 'heading', text: 'Conversão implícita' },
      {
        type: 'paragraph',
        text: 'Quando um operador recebe tipos que não esperava, o JavaScript converte os valores sozinho. É a chamada **coerção**. A regra que mais aparece: com `+`, se um dos lados for texto, o outro vira texto e os dois são concatenados; os operadores `-`, `*` e `/` só existem para números, então convertem os textos em números.',
      },
      {
        type: 'code',
        sample: js(
          `
          console.log('5' + 3);   // "53"
          console.log('5' - 3);   // 2
          console.log('5' * '2'); // 10
          console.log('abc' - 1); // NaN
          console.log(1 + 2 + '3'); // "33": 1 + 2 primeiro, depois "3"
          `,
        ),
        explanation: [
          'A expressão é avaliada da esquerda para a direita: em `1 + 2 + "3"`, primeiro `1 + 2` é `3`, depois `3 + "3"` concatena.',
          'Depender da coerção torna o código difícil de entender; prefira converter explicitamente.',
        ],
      },
      { type: 'heading', text: 'Valores falsy e truthy' },
      {
        type: 'paragraph',
        text: 'Quando um valor é usado onde se espera um booleano, como nas condições que você estudará no próximo módulo, ele é convertido. Apenas alguns valores viram `false`; eles são chamados **falsy**. Todos os outros são **truthy**.',
      },
      {
        type: 'list',
        items: [
          'Valores falsy: `false`, `0`, `-0`, `""` (texto vazio), `null`, `undefined` e `NaN`.',
          'Qualquer outro valor é truthy, inclusive `"0"`, `"false"`, `" "` (texto com espaço), `[]` e `{}`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Somando dois valores digitados',
        text: 'Os dois campos de um formulário guardam os textos `"10"` e `"5"`.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(
              `
              const total = campoA.value + campoB.value; // "105"
              `,
            ),
            comment:
              'Os valores de campos são textos, então o `+` concatena e o resultado é `"105"`. O erro não gera mensagem: o programa simplesmente mostra um número errado.',
          },
          {
            verdict: 'correta',
            sample: js(
              `
              const total = Number(campoA.value) + Number(campoB.value); // 15
              `,
            ),
            comment:
              'A conversão explícita produz a soma correta. Porém, se um campo estiver vazio, `Number("")` vira `0` e o total parece válido; se tiver letras, o resultado é `NaN` sem aviso.',
          },
          {
            verdict: 'melhor',
            sample: js(
              `
              const textoA = campoA.value.trim();
              const textoB = campoB.value.trim();
              const a = Number(textoA);
              const b = Number(textoB);

              if (textoA === '' || textoB === '' || Number.isNaN(a) || Number.isNaN(b)) {
                resultado.textContent = 'Preencha os dois campos com números.';
              } else {
                resultado.textContent = \`Total: \${a + b}\`;
              }
              `,
            ),
            comment:
              'Converte explicitamente e trata os dois casos de entrada inválida antes de calcular. A estrutura `if...else`, que aparece aqui como prévia, é o tema do próximo módulo.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Investigando conversões',
        text: 'Para cada expressão, escreva o resultado e o tipo esperados. Depois confira no console com `console.log(valor, typeof valor)`.',
        steps: [
          'Avalie `"8" * 2`, `"8" + 2` e `8 + 2 + "8"`.',
          'Avalie `Number(" 42 ")`, `Number("42 anos")` e `parseInt("42 anos")`.',
          'Avalie `Boolean("0")`, `Boolean(0)` e `Boolean(" ")`.',
          'Escreva a expressão que converte o texto `"19.90"` em número e soma `10`.',
        ],
        expected:
          '`16` (number), `"82"` (string) e `"108"` (string). `Number(" 42 ")` é `42`, porque espaços nas pontas são ignorados; `Number("42 anos")` é `NaN`; `parseInt("42 anos")` é `42`. `Boolean("0")` é `true` (texto não vazio), `Boolean(0)` é `false` e `Boolean(" ")` é `true`. A soma é `Number("19.90") + 10`, que resulta em `29.9`.',
        hint: 'Para os booleanos, consulte a lista de valores falsy: se o valor não estiver nela, é truthy.',
      },
    ],
    mistakes: [
      {
        title: 'Confiar em `Number()` para campos vazios',
        description:
          '`Number("")` resulta em `0`, e não em `NaN`. Um campo não preenchido passa pela validação com `Number.isNaN` e é tratado como zero.',
        sample: js(
          `
          const quantidade = Number(''); // 0
          console.log(Number.isNaN(quantidade)); // false
          `,
        ),
      },
      {
        title: 'Usar `parseInt` para validar entradas',
        description:
          '`parseInt("12abc")` devolve `12` e esconde que a entrada era inválida. Para validar, use `Number()`, que rejeita o texto inteiro.',
      },
      {
        title: 'Achar que o texto `"0"` é falso',
        description:
          'Apenas o texto vazio é falsy. `"0"` e `"false"` são textos com conteúdo e, portanto, truthy.',
        sample: js(
          `
          console.log(Boolean('0'));     // true
          console.log(Boolean('false')); // true
          `,
        ),
      },
    ],
    reflection: [
      {
        question:
          'Por que conversões explícitas tornam o código mais fácil de manter do que conversões implícitas?',
        answer:
          'Porque deixam visível, no próprio código, a intenção de transformar um tipo em outro. Quem lê `Number(campo.value) + 10` sabe que há uma soma de números; quem lê `campo.value - 0 + 10` precisa conhecer as regras de coerção para entender. Além disso, a conversão explícita é o ponto natural para validar a entrada.',
      },
      {
        question:
          'Um programa trata quantidade zero como "não informada" usando a regra dos valores falsy. Qual é o risco?',
        answer:
          'Como `0` é falsy, uma quantidade zero legítima seria confundida com a ausência de valor. Quando zero é uma resposta válida, é preciso verificar a ausência de forma específica, por exemplo comparando o texto com `""` antes da conversão.',
      },
    ],
    summary: [
      '`Number()`, `String()` e `Boolean()` fazem conversões explícitas; `parseInt` e `parseFloat` leem o número inicial de um texto.',
      '`Number("")` resulta em `0`; verifique campos vazios antes de converter.',
      'Com `+`, um texto faz o outro lado virar texto; `-`, `*` e `/` convertem textos em números.',
      'Os valores falsy são `false`, `0`, `-0`, `""`, `null`, `undefined` e `NaN`; todos os outros são truthy.',
      'Prefira conversões explícitas, que deixam a intenção visível e permitem validar a entrada.',
    ],
    glossary: [
      {
        term: 'Conversão explícita',
        definition: 'Conversão escrita no código, como `Number(texto)`.',
      },
      { term: 'Coerção', definition: 'Conversão implícita feita automaticamente pelo JavaScript.' },
      { term: 'Falsy', definition: 'Valor que se torna `false` quando convertido em booleano.' },
      { term: 'Truthy', definition: 'Valor que se torna `true` quando convertido em booleano.' },
      {
        term: '`undefined` e `null`',
        definition:
          'Valores que indicam ausência: `undefined` por padrão, `null` de forma intencional.',
      },
    ],
    nextStep:
      'O módulo 3, **Condicionais e laços de repetição**, usa os booleanos e os valores truthy e falsy para tomar decisões com `if` e `else` e repetir instruções com laços.',
    selfCheck: [
      {
        question: 'Qual é o resultado de `"5" - 2`?',
        answer: '`3`. O `-` converte o texto em número.',
      },
      {
        question: 'Cite três valores falsy.',
        answer: 'Por exemplo, `0`, `""` e `null` (também `false`, `-0`, `undefined` e `NaN`).',
      },
      {
        question: 'Qual função usar para obter o número `16` de `"16px"`?',
        answer: '`parseInt("16px")` (ou `parseFloat`).',
      },
    ],
    estimatedMinutes: 60,
    references: [
      { title: 'Type coercion', source: 'MDN Web Docs', url: `${MDN}/Glossary/Type_coercion` },
      { title: 'Falsy', source: 'MDN Web Docs', url: `${MDN}/Glossary/Falsy` },
      {
        title: 'Type Conversions',
        source: 'javascript.info',
        url: 'https://javascript.info/type-conversions',
      },
    ],
  },
};

export const CONTENT: CourseLessonContent = {
  ...MODULE_1,
  ...MODULE_3A,
  ...MODULE_3B,
  ...MODULE_4A,
  ...MODULE_4B,
  ...MODULE_5A,
  ...MODULE_5B,
};
