import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN } from './helpers';

// JavaScript Básico — Módulo 4: Funções (aulas 4.4 e 4.5)

export const MODULE_4B: CourseLessonContent = {
  'arrow-functions': {
    introduction: [
      'Em códigos JavaScript atuais, você encontrará com frequência funções escritas assim: `(x) => x * 2`. São as **arrow functions**, uma sintaxe mais curta, especialmente útil para funções pequenas passadas como argumento, como as que respondem a cliques ou transformam listas.',
      'Nesta aula você vai converter funções tradicionais em arrow functions, usar o retorno implícito, guardar funções em constantes e passá-las como argumento de outras funções.',
    ],
    objectives: [
      'Escrever arrow functions com um, vários ou nenhum parâmetro',
      'Usar o retorno implícito em arrow functions de uma expressão',
      'Converter uma função declarada com `function` em arrow function e vice-versa',
      'Usar funções como argumento de outras funções (callbacks)',
    ],
    priorKnowledge: [
      'Declarar funções com parâmetros e retorno (aula 4.2).',
      'Explicar o escopo de variáveis (aula 4.3).',
    ],
    body: [
      { type: 'heading', text: 'Da função tradicional à arrow function' },
      {
        type: 'code',
        sample: js(`
          // 1. Declaração tradicional
          function dobro(numero) {
            return numero * 2;
          }

          // 2. Arrow function com corpo em bloco
          const dobroA = (numero) => {
            return numero * 2;
          };

          // 3. Arrow function com retorno implícito
          const dobroB = (numero) => numero * 2;
        `),
        explanation: [
          'A arrow function é guardada em uma constante: o nome da constante é o nome pelo qual ela será chamada (`dobroB(4)`).',
          'A seta `=>` separa os parâmetros do corpo.',
          'Quando o corpo é **uma única expressão**, sem chaves, o resultado é retornado automaticamente: é o **retorno implícito**.',
          'Com chaves, o corpo é um bloco comum, e o `return` volta a ser obrigatório.',
        ],
      },
      { type: 'heading', text: 'Variações de parâmetros' },
      {
        type: 'code',
        sample: js(`
          const saudar = () => 'Olá!';              // sem parâmetros: () obrigatório
          const quadrado = x => x * x;              // um parâmetro: () opcional
          const somar = (a, b) => a + b;            // vários: () obrigatório
          const juros = (valor, taxa = 0.01) => valor * taxa; // com padrão
        `),
        explanation: [
          'Com um único parâmetro, os parênteses podem ser omitidos. Muitos projetos os mantêm sempre, por consistência, e o formatador Prettier faz isso por padrão.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Diferenças além da sintaxe',
        text: 'Arrow functions guardadas em `const` **não** podem ser chamadas antes da linha em que são criadas (não há hoisting como em `function`). Elas também tratam a palavra `this` de outra forma, assunto do JavaScript Intermediário. Para o que você faz neste curso, as duas formas são equivalentes.',
      },
      { type: 'heading', text: 'Funções como argumento' },
      {
        type: 'code',
        sample: js(`
          function repetir(vezes, acao) {
            for (let i = 1; i <= vezes; i++) {
              acao(i);
            }
          }

          repetir(3, (numero) => console.log(\`Volta \${numero}\`));
          // "Volta 1", "Volta 2", "Volta 3"
        `),
        explanation: [
          'Em JavaScript, funções são valores: podem ser guardadas em variáveis e passadas como argumento.',
          'Uma função passada para outra, para ser chamada depois, é uma **callback**.',
          'Esse padrão aparece no módulo 5: `addEventListener("click", () => {...})` passa uma arrow function para ser executada a cada clique.',
        ],
      },
      {
        type: 'comparison',
        title: 'Uma função que calcula o preço com imposto',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const comImposto = (preco) => { preco * 1.1 };
            `),
            comment:
              'As chaves transformam o corpo em um bloco, e não há `return`: a função devolve `undefined`. É o erro mais comum com arrow functions.',
          },
          {
            verdict: 'correta',
            sample: js(`
              const comImposto = (preco) => {
                const imposto = preco * 0.1;
                return preco + imposto;
              };
            `),
            comment:
              'Corpo em bloco com `return` explícito: correto, e adequado quando há várias instruções. Para um cálculo de uma linha, porém, é mais longo que o necessário.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const TAXA_IMPOSTO = 0.1;
              const comImposto = (preco) => preco * (1 + TAXA_IMPOSTO);
            `),
            comment:
              'Uma expressão com retorno implícito, e a taxa com nome em vez de um número solto no código. Se o cálculo crescer, volta-se ao corpo em bloco.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Convertendo funções',
        steps: [
          'Converta para arrow function com retorno implícito: `function triplo(n) { return n * 3; }`.',
          'Converta: `function ehPar(n) { return n % 2 === 0; }`.',
          'Converta `function boasVindas() { return "Bem-vindo!"; }`, que não tem parâmetros.',
          'Escreva uma função `aplicarDuasVezes(valor, funcao)` que retorna `funcao(funcao(valor))` e chame-a com `triplo` e com uma arrow function escrita na própria chamada.',
          'Coloque chaves em volta do corpo de `triplo`, sem `return`, e observe o resultado de `triplo(2)`.',
        ],
        expected:
          '`const triplo = (n) => n * 3;`, `const ehPar = (n) => n % 2 === 0;` e `const boasVindas = () => "Bem-vindo!";`. `aplicarDuasVezes(2, triplo)` retorna 18; com `(x) => x + 1`, retorna 4. Com chaves e sem `return`, `triplo(2)` vale `undefined`.',
        hint: 'Para chamar `aplicarDuasVezes` com uma função escrita na hora: `aplicarDuasVezes(2, (x) => x + 1)`.',
      },
    ],
    mistakes: [
      {
        title: 'Chaves sem `return`',
        description:
          '`(x) => { x * 2 }` retorna `undefined`. Remova as chaves ou acrescente `return`.',
      },
      {
        title: 'Chamar antes de criar',
        description:
          'Uma arrow function em `const` só existe a partir da sua linha. Declare-a antes de usá-la.',
      },
      {
        title: 'Passar o resultado em vez da função',
        description:
          '`repetir(3, mostrar())` executa `mostrar` imediatamente e passa o resultado. Para passar a função, escreva `repetir(3, mostrar)`.',
      },
    ],
    reflection: [
      {
        question: 'Quando o retorno implícito deixa de ser uma boa escolha?',
        answer:
          'Quando a função precisa de mais de uma instrução ou a expressão fica longa e difícil de ler. Nesses casos, um corpo em bloco com variáveis intermediárias e `return` explícito é mais claro.',
      },
      {
        question: 'Por que é útil que funções possam ser passadas como argumento?',
        answer:
          'Porque permite escrever funções genéricas, como "repetir uma ação" ou "executar algo quando houver um clique", em que a ação específica é decidida por quem chama.',
      },
    ],
    summary: [
      'Arrow functions: `(parâmetros) => corpo`, geralmente guardadas em `const`.',
      'Com uma expressão sem chaves, o retorno é implícito; com chaves, use `return`.',
      'Sem parâmetros, `()` é obrigatório; com um, os parênteses são opcionais.',
      'Funções são valores e podem ser passadas como argumento (callbacks).',
    ],
    glossary: [
      { term: 'Arrow function', definition: 'Função escrita com a sintaxe `=>`.' },
      {
        term: 'Retorno implícito',
        definition: 'Retorno automático da expressão de uma arrow function sem chaves.',
      },
      {
        term: 'Callback',
        definition: 'Função passada como argumento para ser chamada por outra função.',
      },
    ],
    nextStep:
      'Com funções, condicionais e laços, os programas ficam maiores, e os erros, mais difíceis de encontrar. A próxima aula mostra como investigar o comportamento do código com o console e as ferramentas de depuração do navegador.',
    selfCheck: [
      {
        question: 'O que `const f = (x) => { x + 1 };` retorna para `f(1)`?',
        answer: '`undefined`, porque há chaves e não há `return`.',
      },
      {
        question: 'Como escrever uma arrow function sem parâmetros que retorna 42?',
        answer: '`() => 42`.',
      },
      {
        question: 'Qual a diferença entre `executar(acao)` e `executar(acao())`?',
        answer: 'O primeiro passa a função; o segundo a executa e passa o resultado.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Arrow function expressions',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Functions/Arrow_functions`,
      },
      {
        title: 'Arrow functions, the basics',
        source: 'javascript.info',
        url: 'https://javascript.info/arrow-functions-basics',
      },
      {
        title: 'Callback function',
        source: 'MDN Web Docs',
        url: `${MDN}/Glossary/Callback_function`,
      },
    ],
  },

  'depuracao-com-console-e-devtools': {
    introduction: [
      'Todo programador escreve código com erros. A diferença entre quem resolve rápido e quem fica horas preso não está em errar menos, mas em **investigar com método**: ler a mensagem de erro, formular uma hipótese, observar o que o código realmente faz e comparar com o que se esperava.',
      'Nesta aula você vai interpretar mensagens de erro, usar o console de forma estratégica e pausar a execução com pontos de interrupção no DevTools, acompanhando as variáveis linha a linha.',
    ],
    objectives: [
      'Interpretar mensagens de erro comuns (`ReferenceError`, `TypeError`, `SyntaxError`) e localizar a linha indicada',
      'Usar `console.log`, `console.table` e `console.error` para inspecionar valores',
      'Depurar código com pontos de interrupção e execução passo a passo no DevTools',
      'Aplicar um processo de investigação: reproduzir, isolar, formular hipótese e testar',
    ],
    priorKnowledge: [
      'Usar o console do navegador (aula 1.2).',
      'Escrever funções, condicionais e laços (módulos 3 e 4).',
    ],
    body: [
      { type: 'heading', text: 'Lendo a mensagem de erro' },
      {
        type: 'paragraph',
        text: 'Quando o JavaScript encontra um erro, ele interrompe o script e mostra no console o **tipo**, uma **descrição** e o **arquivo e a linha**. Clicar no nome do arquivo abre o código exatamente no ponto do erro. Ler a mensagem com atenção resolve a maioria dos problemas antes de qualquer outra ferramenta.',
      },
      {
        type: 'list',
        items: [
          '`SyntaxError`: o código não pôde nem ser lido, por exemplo por um parêntese ou uma chave que falta. **Nada** do arquivo executa.',
          '`ReferenceError: x is not defined`: o nome `x` não existe naquele ponto: erro de digitação ou de escopo.',
          '`TypeError: Cannot read properties of null (reading "value")`: tentou-se usar algo de um valor `null` ou `undefined`, por exemplo, um elemento que `querySelector` não encontrou.',
          '`TypeError: x is not a function`: tentou-se chamar algo que não é uma função, muitas vezes por um nome errado.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Erros que não aparecem como erros',
        text: 'Os bugs mais difíceis não geram mensagem: o código executa, mas o resultado está errado (`NaN`, `undefined`, uma soma que vira concatenação). Nesses casos, a investigação é observar valores intermediários até encontrar o primeiro que difere do esperado.',
      },
      { type: 'heading', text: 'O console como ferramenta de investigação' },
      {
        type: 'code',
        sample: js(`
          function calcularMedia(notas1, notas2) {
            console.log('entradas:', notas1, typeof notas1, notas2, typeof notas2);
            const media = (notas1 + notas2) / 2;
            console.log('media:', media);
            return media;
          }

          calcularMedia('8', 6); // entradas: 8 string 6 number → media: 43
        `),
        explanation: [
          'Registrar o valor **e o tipo** revela o problema: `"8" + 6` concatena e resulta em `"86"`, e `"86" / 2` resulta em 43.',
          'Rotule cada `console.log` (`"media:"`), para saber de onde vem cada linha da saída.',
          '`console.table(lista)` exibe arrays e objetos em formato de tabela; `console.error(...)` destaca a mensagem em vermelho.',
          'Remova os `console.log` de investigação depois de resolver o problema.',
        ],
      },
      { type: 'heading', text: 'Pontos de interrupção' },
      {
        type: 'list',
        items: [
          'No DevTools, abra a aba **Sources** (no Firefox, **Depurador**) e localize o arquivo do script.',
          'Clique no número de uma linha para criar um **ponto de interrupção** (*breakpoint*).',
          'Execute a ação que roda o código. A execução **pausa** naquela linha, antes de executá-la.',
          'Com a execução pausada, o painel **Scope** mostra o valor de todas as variáveis; passar o mouse sobre uma variável também mostra seu valor.',
          'Use **Step over** (F10) para executar a linha atual e ir para a próxima, **Step into** (F11) para entrar em uma função chamada e **Resume** (F8) para continuar até o próximo ponto de interrupção.',
          'A instrução `debugger;` no código tem o mesmo efeito de um ponto de interrupção quando o DevTools está aberto.',
        ],
      },
      { type: 'heading', text: 'Um processo de investigação' },
      {
        type: 'list',
        items: [
          '**Reproduzir**: descubra os passos e os dados exatos que causam o problema.',
          '**Isolar**: encontre a menor parte do código em que o problema ainda ocorre.',
          '**Formular uma hipótese**: "acho que `total` é texto, e não número".',
          '**Testar a hipótese**: observe o valor com o console ou um ponto de interrupção.',
          '**Corrigir e confirmar**: aplique a correção e repita os passos de reprodução.',
        ],
      },
      {
        type: 'comparison',
        title: 'Investigando uma soma que resulta em "1050"',
        text: 'Uma página soma o valor de dois campos, 10 e 50, e exibe "1050".',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              // Tentativas aleatórias, sem observar nada:
              total = a + b + 0;
              total = (a + b);
              total = +a + +b; // "funcionou", mas por quê?
            `),
            comment:
              'Mudar o código ao acaso até o resultado parecer certo. A "correção" com `+a + +b` até funciona, mas foi encontrada por tentativa: a causa não foi entendida, e o código fica obscuro para quem lê.',
          },
          {
            verdict: 'correta',
            sample: js(`
              console.log(a, b, a + b);
              // "10" "50" "1050"
            `),
            comment:
              'Observar os valores mostra que a soma virou concatenação. Falta confirmar o tipo para entender a causa.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              console.log('a:', a, typeof a, '| b:', b, typeof b);
              // a: 10 string | b: 50 string
              // Hipótese confirmada: campo.value é sempre texto.
              const total = Number(a) + Number(b);
            `),
            comment:
              'A hipótese é testada com os tipos, a causa é identificada (valores de campos são texto) e a correção ataca a causa, com uma conversão explícita.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Depurando um programa com defeitos',
        steps: [
          'Copie o código: `function totalDoCarrinho(precos) { let total; for (let i = 0; i <= precos.length; i++) { total += precos[i]; } return total; }` e chame `console.log(totalDoCarrinho([10, 20, 30]))`.',
          'Observe o resultado (`NaN`). Escreva uma hipótese antes de mexer no código.',
          'Crie um ponto de interrupção dentro do laço (ou acrescente `debugger;`) e acompanhe `i`, `total` e `precos[i]` a cada volta.',
          'Identifique os dois defeitos e corrija-os.',
        ],
        expected:
          'O acompanhamento mostra que `total` começa como `undefined` (e `undefined + 10` é `NaN`) e que, na última volta, `i` vale 3 e `precos[3]` é `undefined`. As correções são `let total = 0;` e `i < precos.length`. O resultado passa a ser 60.',
        hint: 'Arrays começam na posição 0: uma lista de 3 itens tem as posições 0, 1 e 2. (Arrays são o tema do módulo 5; aqui basta observar os valores.)',
      },
    ],
    mistakes: [
      {
        title: 'Ignorar a mensagem de erro',
        description:
          'Tipo, descrição e linha geralmente apontam a causa. Leia antes de mudar o código.',
      },
      {
        title: 'Mudar várias coisas de uma vez',
        description:
          'Se o problema desaparecer, você não saberá qual mudança resolveu. Mude uma coisa por vez e teste.',
      },
      {
        title: 'Investigar só o primeiro erro e não recarregar',
        description:
          'Depois de corrigir, recarregue a página: um erro pode estar escondendo outro, porque o script para no primeiro.',
      },
    ],
    reflection: [
      {
        question:
          'Por que um `SyntaxError` impede a execução do arquivo inteiro, e um `TypeError` não?',
        answer:
          'Porque o `SyntaxError` ocorre antes da execução, quando o navegador tenta ler o código. O `TypeError` ocorre durante a execução, na linha problemática; as linhas anteriores já foram executadas.',
      },
      {
        question: 'Qual a vantagem de um ponto de interrupção sobre vários `console.log`?',
        answer:
          'O ponto de interrupção mostra todas as variáveis daquele momento, sem alterar o código, e permite avançar linha a linha, observando a mudança de cada valor.',
      },
    ],
    summary: [
      'Mensagens de erro informam o tipo, a descrição e a linha do problema.',
      '`console.log` com rótulos e `typeof` revela valores e tipos intermediários.',
      'Pontos de interrupção pausam a execução e mostram todas as variáveis.',
      'Investigue com método: reproduzir, isolar, formular e testar hipóteses.',
    ],
    glossary: [
      {
        term: 'Bug',
        definition: 'Defeito que faz o programa se comportar de forma diferente da esperada.',
      },
      { term: 'Depuração', definition: 'Processo de encontrar e corrigir bugs.' },
      { term: 'Ponto de interrupção', definition: 'Linha em que a execução pausa para inspeção.' },
      { term: 'Step over', definition: 'Comando que executa a linha atual e pausa na seguinte.' },
    ],
    nextStep:
      'Com funções e ferramentas de investigação, você está pronto para trabalhar com coleções de dados. O módulo 5 começa pelos arrays, as listas de valores, e chega à interação com a página.',
    selfCheck: [
      {
        question: 'O que indica `TypeError: Cannot read properties of null`?',
        answer: 'Que se tentou acessar algo de um valor `null`, como um elemento não encontrado.',
      },
      {
        question: 'Qual instrução pausa a execução quando o DevTools está aberto?',
        answer: '`debugger;`.',
      },
      {
        question: 'Por que registrar `typeof` ao investigar uma soma estranha?',
        answer:
          'Para verificar se os valores são números ou textos, já que texto + número concatena.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'What went wrong? Troubleshooting JavaScript',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/What_went_wrong`,
      },
      {
        title: 'Debug JavaScript',
        source: 'Chrome for Developers',
        url: 'https://developer.chrome.com/docs/devtools/javascript',
      },
      {
        title: 'Debugging in the browser',
        source: 'javascript.info',
        url: 'https://javascript.info/debugging-chrome',
      },
    ],
  },
};
