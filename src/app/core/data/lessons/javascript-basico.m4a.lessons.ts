import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN } from './helpers';

// JavaScript Básico — Módulo 4: Funções (aulas 4.1 a 4.3)

export const MODULE_4A: CourseLessonContent = {
  'declarando-e-chamando-funcoes': {
    introduction: [
      'Imagine uma página que exibe uma mensagem formatada em cinco lugares diferentes. Se o formato mudar, você precisa encontrar e alterar as cinco cópias, e é fácil esquecer uma. **Funções** resolvem isso: você escreve o trecho uma vez, dá um nome a ele e o executa sempre que precisar.',
      'Nesta aula você vai declarar funções, chamá-las, distinguir a declaração da chamada e decompor um problema em funções pequenas, cada uma com uma tarefa.',
    ],
    objectives: [
      'Declarar funções com a palavra-chave `function`',
      'Chamar uma função e diferenciar a declaração da chamada',
      'Explicar como funções evitam repetição de código',
      'Decompor uma tarefa em funções pequenas com nomes descritivos',
    ],
    priorKnowledge: [
      'Escrever condicionais e laços (módulo 3).',
      'Usar `console.log` e template strings (aulas 1.4 e 2.3).',
    ],
    body: [
      { type: 'heading', text: 'Declarando uma função' },
      {
        type: 'code',
        sample: js(`
          function exibirSeparador() {
            console.log('------------------------------');
          }
        `),
        explanation: [
          '`function` inicia a declaração; `exibirSeparador` é o **nome**; os parênteses receberão parâmetros (próxima aula); o bloco entre chaves é o **corpo**.',
          'Declarar **não executa** o código. A declaração apenas cria a função e guarda o corpo para uso posterior.',
          'Nomes de funções costumam começar com um verbo que descreve a ação: `exibir`, `calcular`, `validar`.',
        ],
      },
      { type: 'heading', text: 'Chamando uma função' },
      {
        type: 'code',
        sample: js(`
          console.log('Relatório de vendas');
          exibirSeparador();
          console.log('Total: R$ 1.250,00');
          exibirSeparador();
        `),
        explanation: [
          'A **chamada** é o nome seguido de parênteses: `exibirSeparador()`. A cada chamada, o corpo é executado e, ao terminar, o programa continua da linha seguinte.',
          'Sem os parênteses, `exibirSeparador` apenas se refere à função, sem executá-la.',
          'Funções declaradas com `function` podem ser chamadas antes da declaração no arquivo (*hoisting*), mas declarar antes de usar deixa o código mais fácil de ler.',
        ],
      },
      { type: 'heading', text: 'Decompondo um problema' },
      {
        type: 'paragraph',
        text: 'Funções também servem para **organizar**. Um programa dividido em funções pequenas, cada uma com uma tarefa e um nome claro, pode ser lido como uma lista de passos, sem que seja preciso entender cada detalhe de uma vez.',
      },
      {
        type: 'example',
        title: 'Rotina de um jogo em passos',
        text: 'O corpo principal do programa fica curto e descreve o que acontece; os detalhes ficam dentro de cada função.',
        sample: js(`
          function exibirBoasVindas() {
            console.log('Bem-vindo ao jogo!');
          }

          function exibirRegras() {
            console.log('Adivinhe o número entre 1 e 100.');
            console.log('Você tem 7 tentativas.');
          }

          function iniciarJogo() {
            exibirBoasVindas();
            exibirRegras();
          }

          iniciarJogo();
        `),
        explanation: [
          'Uma função pode chamar outras. `iniciarJogo` organiza a sequência; cada etapa tem sua função.',
          'Para mudar as regras, você sabe exatamente onde procurar.',
        ],
      },
      {
        type: 'comparison',
        title: 'Exibindo um cabeçalho de seção',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              console.log('==========');
              console.log('PRODUTOS');
              console.log('==========');
              // ... dezenas de linhas depois
              console.log('==========');
              console.log('CLIENTES');
              console.log('=========');
            `),
            comment:
              'Código copiado e colado: uma das cópias já tem um sinal de igual a menos, e mudar o formato exige encontrar todas as repetições.',
          },
          {
            verdict: 'correta',
            sample: js(`
              function cabecalho() {
                console.log('==========');
              }

              cabecalho();
              console.log('PRODUTOS');
              cabecalho();
            `),
            comment:
              'A linha repetida virou função, mas o título continua fora dela: cada seção ainda repete a sequência de três chamadas.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function exibirCabecalho(titulo) {
                console.log('==========');
                console.log(titulo.toUpperCase());
                console.log('==========');
              }

              exibirCabecalho('Produtos');
              exibirCabecalho('Clientes');
            `),
            comment:
              'A função contém toda a tarefa e recebe o que muda, o título, como **parâmetro**. Cada seção é uma linha, e o formato está definido em um único lugar. Parâmetros são o tema da próxima aula.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Organizando um programa em funções',
        steps: [
          'Escreva uma função `exibirMenu` que mostre no console três opções numeradas.',
          'Escreva uma função `exibirRodape` que mostre uma linha e a frase "Obrigado por usar o sistema".',
          'Escreva `executarSistema`, que chama as duas anteriores, nessa ordem.',
          'Chame `executarSistema` duas vezes e observe a saída.',
          'Escreva `exibirMenu` sem parênteses em um `console.log` e observe o que aparece.',
        ],
        expected:
          'Cada chamada de `executarSistema` exibe o menu e o rodapé. `console.log(exibirMenu)` mostra a própria função (sua definição), sem executá-la.',
        hint: 'Se nada aparecer no console, confira se você chamou a função, com parênteses, depois de declará-la.',
      },
    ],
    mistakes: [
      {
        title: 'Declarar e não chamar',
        description:
          'A declaração só cria a função. Sem uma chamada, o código do corpo nunca executa.',
      },
      {
        title: 'Esquecer os parênteses na chamada',
        description: '`iniciarJogo;` não executa nada. A chamada é `iniciarJogo();`.',
      },
      {
        title: 'Funções que fazem tudo',
        description:
          'Uma função com dezenas de linhas e várias tarefas é difícil de entender e reutilizar. Divida-a em funções menores.',
      },
    ],
    reflection: [
      {
        question: 'Por que eliminar código repetido reduz erros?',
        answer:
          'Porque a lógica fica em um único lugar: uma correção ou mudança vale para todos os usos, e não há cópias esquecidas com versões diferentes.',
      },
      {
        question: 'Como nomes de funções bem escolhidos funcionam como documentação?',
        answer:
          'Ao ler `exibirBoasVindas(); exibirRegras();`, entende-se o que o programa faz sem ler os corpos das funções. O nome descreve a intenção.',
      },
    ],
    summary: [
      'Uma função é um bloco de código com nome, executado quando é chamado.',
      'Declarar cria a função; chamar, com parênteses, a executa.',
      'Funções evitam repetição e organizam o programa em passos.',
      'Nomes de funções começam com um verbo que descreve a ação.',
    ],
    glossary: [
      { term: 'Função', definition: 'Bloco de código nomeado e reutilizável.' },
      { term: 'Declaração', definition: 'Trecho que cria a função, com nome e corpo.' },
      {
        term: 'Chamada',
        definition: 'Execução da função, escrita com o nome seguido de parênteses.',
      },
      {
        term: 'Hoisting',
        definition:
          'Comportamento que permite chamar funções declaradas antes da declaração no arquivo.',
      },
    ],
    nextStep:
      'As funções desta aula fazem sempre a mesma coisa. A próxima aula mostra como passar dados para uma função, por meio de parâmetros, e como obter um resultado de volta com `return`.',
    selfCheck: [
      {
        question: 'O que acontece ao executar um arquivo que só declara uma função?',
        answer: 'Nada visível: a função é criada, mas não é executada.',
      },
      {
        question: 'Qual a diferença entre `saudar` e `saudar()`?',
        answer: 'O primeiro é uma referência à função; o segundo a executa.',
      },
      {
        question: 'Uma função pode chamar outra função?',
        answer: 'Sim.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Functions — reusable blocks of code',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Functions`,
      },
      {
        title: 'Functions',
        source: 'javascript.info',
        url: 'https://javascript.info/function-basics',
      },
      {
        title: 'Functions (Guia de JavaScript)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Guide/Functions`,
      },
    ],
  },

  'parametros-argumentos-e-retorno': {
    introduction: [
      'Uma função que calcula o preço com desconto só é útil se puder receber **qualquer** preço e **qualquer** desconto, e se devolver o resultado para que ele seja usado depois: somado ao frete, exibido na página, comparado com outro valor. Parâmetros levam dados para dentro da função; `return` traz o resultado para fora.',
      'Nesta aula você vai declarar parâmetros, passar argumentos, usar valores padrão e devolver resultados com `return`, diferenciando uma função que **retorna** de uma que apenas **exibe**.',
    ],
    objectives: [
      'Declarar parâmetros e passar argumentos na chamada',
      'Diferenciar parâmetro de argumento',
      'Usar `return` para devolver um valor e encerrar a função',
      'Definir parâmetros com valor padrão',
      'Diferenciar uma função que retorna um valor de uma que apenas o exibe',
    ],
    priorKnowledge: ['Declarar e chamar funções (aula 4.1).'],
    body: [
      { type: 'heading', text: 'Parâmetros e argumentos' },
      {
        type: 'code',
        sample: js(`
          function saudar(nome, periodo) {
            console.log(\`\${periodo}, \${nome}!\`);
          }

          saudar('Ana', 'Bom dia');   // "Bom dia, Ana!"
          saudar('Caio', 'Boa noite'); // "Boa noite, Caio!"
        `),
        explanation: [
          '**Parâmetros** são as variáveis declaradas entre os parênteses da função: `nome` e `periodo`.',
          '**Argumentos** são os valores passados na chamada: `"Ana"` e `"Bom dia"`.',
          'Os argumentos são associados aos parâmetros **pela posição**: o primeiro argumento vai para o primeiro parâmetro.',
          'Um parâmetro sem argumento correspondente fica com o valor `undefined`.',
        ],
      },
      { type: 'heading', text: 'Devolvendo um resultado' },
      {
        type: 'code',
        sample: js(`
          function calcularArea(largura, altura) {
            return largura * altura;
          }

          const sala = calcularArea(4, 5);
          const quarto = calcularArea(3, 3);
          console.log(\`Área total: \${sala + quarto} m²\`); // 29 m²
        `),
        explanation: [
          '`return` devolve um valor para o ponto onde a função foi chamada: a chamada `calcularArea(4, 5)` **vale** 20.',
          'O valor retornado pode ser guardado, somado, comparado ou passado para outra função.',
          '`return` também **encerra** a função: as linhas depois dele não são executadas.',
          'Uma função sem `return` devolve `undefined`.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Retornar não é exibir',
        text: 'Uma função que faz `console.log(resultado)` mostra o valor, mas a chamada vale `undefined`: o resultado não pode ser reutilizado. Prefira funções que **calculam e retornam**, e deixe a exibição para quem chama. Assim, a mesma função serve para o console, para a página ou para outro cálculo.',
      },
      { type: 'heading', text: 'Parâmetros com valor padrão' },
      {
        type: 'code',
        sample: js(`
          function calcularPrecoFinal(preco, desconto = 0) {
            return preco - preco * desconto / 100;
          }

          calcularPrecoFinal(200, 10); // 180
          calcularPrecoFinal(80);      // 80 (desconto = 0)
        `),
        explanation: [
          '`desconto = 0` define o valor usado quando o argumento não é informado (ou é `undefined`).',
          'Sem o padrão, `desconto` seria `undefined`, e a conta resultaria em `NaN`.',
          'Parâmetros com padrão costumam ficar no fim da lista.',
        ],
      },
      { type: 'heading', text: 'Retorno antecipado' },
      {
        type: 'code',
        sample: js(`
          function calcularMedia(soma, quantidade) {
            if (quantidade === 0) {
              return 0;
            }
            return soma / quantidade;
          }
        `),
        explanation: [
          'O caso especial é tratado logo no início, com um `return` que encerra a função. O restante do código pode assumir que a quantidade é válida.',
        ],
      },
      {
        type: 'comparison',
        title: 'Calculando um total com frete',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              let resultado;

              function calcularTotal() {
                resultado = precoProduto + frete;
              }

              calcularTotal();
              console.log(resultado);
            `),
            comment:
              'A função lê e altera variáveis de fora, sem parâmetros nem retorno. Ela só funciona se `precoProduto` e `frete` existirem com esses nomes, e o resultado aparece "por mágica" em outra variável.',
          },
          {
            verdict: 'correta',
            sample: js(`
              function calcularTotal(preco, frete) {
                console.log(preco + frete);
              }

              calcularTotal(120, 15);
            `),
            comment:
              'Recebe os dados por parâmetros, mas exibe em vez de retornar: não é possível, por exemplo, aplicar um desconto ao total ou mostrá-lo na página.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function calcularTotal(preco, frete = 0) {
                return preco + frete;
              }

              const total = calcularTotal(120, 15);
              console.log(\`Total: R$ \${total.toFixed(2)}\`);
            `),
            comment:
              'Entradas por parâmetros, saída por `return`, frete opcional com padrão. A função não depende de nada externo e o resultado pode ser usado de qualquer forma.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Funções de cálculo',
        steps: [
          'Escreva `calcularPrecoFinal(preco, desconto = 0)`, que retorna o preço com desconto percentual.',
          'Escreva `calcularParcela(total, parcelas = 1)`, que retorna o valor de cada parcela.',
          'Use as duas juntas: aplique 10% de desconto a R$ 600 e divida em 4 parcelas. Exiba o resultado com duas casas decimais.',
          'Chame `calcularParcela` sem o segundo argumento e explique o resultado.',
          'Troque o `return` de uma das funções por `console.log` e observe o que acontece ao usar o resultado em outra conta.',
        ],
        expected:
          'O preço final é 540, e a parcela, 135,00. Sem o segundo argumento, a parcela é o próprio total (1 parcela). Com `console.log` no lugar de `return`, a chamada vale `undefined`, e a conta seguinte resulta em `NaN`.',
        hint: 'Para usar as duas funções juntas, passe o resultado de uma como argumento da outra: `calcularParcela(calcularPrecoFinal(600, 10), 4)`.',
      },
    ],
    mistakes: [
      {
        title: 'Exibir em vez de retornar',
        description:
          'Com `console.log`, a chamada vale `undefined`. Use `return` para devolver o resultado.',
      },
      {
        title: 'Código depois do `return`',
        description:
          'As linhas depois de `return` nunca executam. Coloque o `return` no fim, ou use-o de propósito para encerrar cedo.',
      },
      {
        title: 'Argumentos fora de ordem',
        description:
          '`calcularPrecoFinal(10, 200)` calcula 200% de desconto sobre 10. A associação é pela posição.',
      },
    ],
    reflection: [
      {
        question: 'Por que uma função que retorna é mais reutilizável que uma que exibe?',
        answer:
          'Porque o valor retornado pode ser exibido no console, na página, guardado ou usado em outro cálculo. A decisão sobre o que fazer com ele fica com quem chama a função.',
      },
      {
        question: 'Por que uma função que só usa seus parâmetros é mais fácil de testar?',
        answer:
          'Porque o resultado depende apenas dos argumentos: os mesmos argumentos produzem sempre o mesmo resultado, e é possível conferir cada caso sem preparar variáveis externas.',
      },
    ],
    summary: [
      'Parâmetros são as variáveis da declaração; argumentos são os valores da chamada.',
      'Argumentos são associados aos parâmetros pela posição.',
      '`return` devolve um valor e encerra a função; sem ele, a função devolve `undefined`.',
      'Parâmetros podem ter valor padrão: `desconto = 0`.',
      'Prefira funções que calculam e retornam a funções que exibem.',
    ],
    glossary: [
      { term: 'Parâmetro', definition: 'Variável declarada na função para receber um valor.' },
      { term: 'Argumento', definition: 'Valor passado para a função na chamada.' },
      { term: 'Valor de retorno', definition: 'Valor devolvido pela função com `return`.' },
      { term: 'Parâmetro padrão', definition: 'Valor usado quando o argumento não é informado.' },
    ],
    nextStep:
      'Parâmetros e variáveis declarados dentro de uma função não existem fora dela. A próxima aula explica onde cada variável pode ser usada: o escopo.',
    selfCheck: [
      {
        question: 'Qual o valor de `const x = f();` se `f` não tem `return`?',
        answer: '`undefined`.',
      },
      {
        question: 'Em `function f(a, b = 2) { return a * b; }`, quanto vale `f(5)`?',
        answer: '10.',
      },
      {
        question: 'Em `saudar("Ana")`, `"Ana"` é parâmetro ou argumento?',
        answer: 'Argumento.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Function return values',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Return_values`,
      },
      {
        title: 'Default parameters',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Functions/Default_parameters`,
      },
      {
        title: 'Functions — Parameters and Returning a value',
        source: 'javascript.info',
        url: 'https://javascript.info/function-basics',
      },
    ],
  },

  'escopo-de-variaveis': {
    introduction: [
      'Você declara `let total` dentro de uma função e tenta usá-lo fora: `ReferenceError: total is not defined`. Ou o contrário: duas funções alteram a mesma variável global, e uma estraga o resultado da outra. Os dois problemas têm a mesma origem: o **escopo**, a região do código em que uma variável existe.',
      'Nesta aula você vai prever onde cada variável pode ser usada, diferenciar escopo global, de função e de bloco e reduzir o uso de variáveis globais.',
    ],
    objectives: [
      'Diferenciar escopo global, de função e de bloco',
      'Prever se uma variável é acessível em determinado ponto do código',
      'Explicar o sombreamento de variáveis com o mesmo nome',
      'Justificar o uso de variáveis locais em vez de globais',
    ],
    priorKnowledge: [
      'Declarar variáveis com `let` e `const` (aula 2.1).',
      'Declarar funções com parâmetros e retorno (aula 4.2).',
    ],
    body: [
      { type: 'heading', text: 'Três níveis de escopo' },
      {
        type: 'code',
        sample: js(`
          const taxa = 0.1; // escopo global

          function calcularGorjeta(valor) {
            const gorjeta = valor * taxa; // escopo da função
            if (gorjeta > 50) {
              const aviso = 'Gorjeta alta'; // escopo do bloco
              console.log(aviso);
            }
            // console.log(aviso); // ReferenceError: só existe no bloco do if
            return gorjeta;
          }

          // console.log(gorjeta); // ReferenceError: só existe na função
        `),
        explanation: [
          '**Global**: declarada fora de funções e blocos; acessível em todo o arquivo.',
          '**De função**: declarada dentro de uma função (inclusive os parâmetros); existe só durante a execução dela.',
          '**De bloco**: `let` e `const` declarados dentro de chaves (`if`, `for`, `while`) existem só dentro delas.',
          'A regra é: o código **de dentro** enxerga as variáveis **de fora**, mas o de fora não enxerga as de dentro.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'E o `var`?',
        text: 'Em códigos antigos, você encontrará `var`. Ele ignora o escopo de bloco (só respeita funções), o que causa erros difíceis de encontrar, como uma variável de laço que "vaza" para fora do `for`. Em código novo, use `let` e `const`.',
      },
      { type: 'heading', text: 'Sombreamento' },
      {
        type: 'code',
        sample: js(`
          const mensagem = 'global';

          function exibir() {
            const mensagem = 'local';
            console.log(mensagem); // "local"
          }

          exibir();
          console.log(mensagem); // "global"
        `),
        explanation: [
          'Uma variável interna com o mesmo nome de uma externa a **sombreia**: dentro da função, o nome se refere à variável local.',
          'As duas são variáveis diferentes. Alterar uma não altera a outra.',
          'O sombreamento é permitido, mas pode confundir. Prefira nomes distintos quando as variáveis representam coisas diferentes.',
        ],
      },
      { type: 'heading', text: 'Por que evitar variáveis globais' },
      {
        type: 'list',
        items: [
          'Qualquer parte do código pode alterá-las, e é difícil descobrir qual parte mudou o valor.',
          'Funções que dependem de globais só funcionam no contexto em que foram escritas.',
          'Scripts diferentes na mesma página compartilham o escopo global e podem usar o mesmo nome.',
          'Constantes globais de configuração (`const TAXA_SERVICO = 0.1`) são aceitáveis: não mudam e têm um papel claro.',
        ],
      },
      {
        type: 'comparison',
        title: 'Contando cliques em dois botões',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              let i = 0;

              function contarCurtidas() {
                i = i + 1;
                return i;
              }

              function contarCompartilhamentos() {
                i = i + 1;
                return i;
              }
            `),
            comment:
              'As duas funções alteram a mesma variável global de nome genérico. Cada curtida aumenta a contagem de compartilhamentos e vice-versa.',
          },
          {
            verdict: 'correta',
            sample: js(`
              let curtidas = 0;
              let compartilhamentos = 0;

              function contarCurtidas() {
                curtidas = curtidas + 1;
                return curtidas;
              }
            `),
            comment:
              'Nomes distintos eliminam o conflito. As contagens continuam globais, alteráveis por qualquer parte do código, o que é aceitável em um programa pequeno.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function incrementar(contagem) {
                return contagem + 1;
              }

              let curtidas = 0;
              curtidas = incrementar(curtidas);
            `),
            comment:
              'A função não depende de nada externo: recebe o valor e devolve o novo. Quem chama decide onde guardar o resultado, e a mesma função serve para qualquer contagem.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Investigando o escopo',
        steps: [
          'Declare uma constante global `const desconto = 5;` e uma função `aplicar(preco)` que retorna `preco - desconto`.',
          'Dentro da função, declare `const desconto = 20;` e chame `aplicar(100)`. Explique o resultado.',
          'Dentro de um `for (let i = 0; i < 3; i++)`, declare `const dobro = i * 2;`. Depois do laço, tente exibir `i` e `dobro`. Leia as mensagens de erro.',
          'Troque `let i` por `var i` no laço e exiba `i` depois dele. Compare com o passo anterior.',
        ],
        expected:
          'Com o `desconto` local, `aplicar(100)` retorna 80, porque a variável local sombreia a global. Depois do laço, `i` e `dobro` geram `ReferenceError`. Com `var`, `i` existe fora do laço e vale 3.',
        hint: 'A mensagem `ReferenceError: x is not defined` indica que a variável não existe naquele ponto, não que ela tem valor vazio.',
      },
    ],
    mistakes: [
      {
        title: 'Usar fora uma variável declarada dentro',
        description:
          'Variáveis de função e de bloco não existem fora deles. Retorne o valor ou declare a variável no nível em que ela será usada.',
      },
      {
        title: 'Esquecer `let` ou `const`',
        description:
          'Atribuir a um nome nunca declarado (`total = 10`) cria, fora do modo estrito, uma variável global sem que você perceba.',
      },
      {
        title: 'Usar `var` em código novo',
        description: 'O `var` ignora blocos e permite redeclarações. Use `let` e `const`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o código de dentro enxerga variáveis de fora, mas o contrário não ocorre?',
        answer:
          'Porque os escopos são aninhados: ao procurar um nome, o JavaScript busca no escopo atual e, se não encontrar, sobe para o escopo que o contém, até o global. Ele nunca desce para escopos internos, que podem nem existir no momento.',
      },
      {
        question:
          'Por que funções que usam apenas parâmetros e variáveis locais são mais fáceis de reutilizar?',
        answer:
          'Porque não dependem de nomes externos nem alteram o estado do resto do programa: podem ser copiadas para outro projeto e chamadas com quaisquer argumentos.',
      },
    ],
    summary: [
      'Escopo é a região do código em que uma variável existe.',
      'Global: todo o arquivo; de função: a função; de bloco: as chaves.',
      'O código de dentro enxerga o de fora; o de fora não enxerga o de dentro.',
      'Uma variável local com o mesmo nome sombreia a externa.',
      'Prefira variáveis locais, parâmetros e retornos a variáveis globais.',
    ],
    glossary: [
      { term: 'Escopo', definition: 'Região do código em que uma variável pode ser usada.' },
      { term: 'Variável global', definition: 'Variável declarada fora de funções e blocos.' },
      { term: 'Variável local', definition: 'Variável declarada dentro de uma função ou bloco.' },
      {
        term: 'Sombreamento',
        definition: 'Ocultação de uma variável externa por uma interna de mesmo nome.',
      },
    ],
    nextStep:
      'Você já escreve funções com `function`. A próxima aula apresenta uma sintaxe mais curta, muito usada em código moderno e em eventos: as arrow functions.',
    selfCheck: [
      {
        question:
          'Uma variável declarada com `let` dentro de um `if` pode ser usada depois do `if`?',
        answer: 'Não, pois ela tem escopo de bloco.',
      },
      {
        question: 'Uma função pode ler uma constante global?',
        answer: 'Sim, o código de dentro enxerga o de fora.',
      },
      {
        question: 'O que significa `ReferenceError: x is not defined`?',
        answer: 'Que não existe uma variável `x` acessível naquele ponto do código.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Scope',
        source: 'MDN Web Docs',
        url: `${MDN}/Glossary/Scope`,
      },
      {
        title: 'Variable scope, closure',
        source: 'javascript.info',
        url: 'https://javascript.info/closure',
      },
      {
        title: 'Function scope',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Functions#function_scope_and_conflicts`,
      },
    ],
  },
};
