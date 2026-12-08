import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN } from './helpers';

// JavaScript Básico — Módulo 3: Condicionais e laços de repetição (aulas 3.1 a 3.3)

export const MODULE_3A: CourseLessonContent = {
  'estruturas-if-else-if-e-else': {
    introduction: [
      'Até aqui, seus programas executaram todas as linhas, sempre na mesma ordem. Programas úteis precisam **decidir**: liberar o acesso só se a senha estiver correta, aplicar o frete grátis só acima de certo valor, mostrar "Bom dia" ou "Boa noite" conforme a hora. Essas decisões são escritas com estruturas condicionais.',
      'Nesta aula você vai escrever decisões com `if`, `else if` e `else`, organizar faixas de valores na ordem correta e reconhecer como valores que não são booleanos se comportam em uma condição.',
    ],
    objectives: [
      'Escrever decisões simples e compostas com `if`, `else if` e `else`',
      'Organizar condições de faixas de valores na ordem correta',
      'Prever qual bloco é executado para um valor de entrada',
      'Classificar valores como truthy ou falsy em uma condição',
    ],
    priorKnowledge: [
      'Usar operadores de comparação e booleanos (aula 2.4).',
      'Converter textos em números com `Number()` (aulas 1.4 e 2.5).',
    ],
    body: [
      { type: 'heading', text: 'A estrutura `if`' },
      {
        type: 'code',
        sample: js(`
          const total = 180;

          if (total >= 150) {
            console.log('Frete grátis!');
          }
        `),
        explanation: [
          'A **condição** entre parênteses é avaliada: se o resultado for `true`, o **bloco** entre chaves é executado; se for `false`, é ignorado.',
          'O programa continua normalmente depois do bloco, nos dois casos.',
        ],
      },
      { type: 'heading', text: 'Dois caminhos: `else`' },
      {
        type: 'code',
        sample: js(`
          if (total >= 150) {
            console.log('Frete grátis!');
          } else {
            console.log('Faltam R$ ' + (150 - total) + ' para o frete grátis.');
          }
        `),
        explanation: [
          '`else` não tem condição: ele é executado sempre que a condição do `if` for falsa.',
          'Exatamente um dos dois blocos é executado.',
        ],
      },
      { type: 'heading', text: 'Vários caminhos: `else if`' },
      {
        type: 'code',
        sample: js(`
          function classificarIdade(idade) {
            if (idade >= 60) {
              return 'pessoa idosa';
            } else if (idade >= 18) {
              return 'adulto';
            } else if (idade >= 12) {
              return 'adolescente';
            } else {
              return 'criança';
            }
          }
        `),
        explanation: [
          'As condições são testadas **de cima para baixo**. A primeira verdadeira tem seu bloco executado, e as demais são ignoradas.',
          'Por isso a ordem importa: começando pela maior faixa, cada `else if` só é testado quando as faixas acima já foram descartadas. `idade >= 18` não precisa de `&& idade < 60`.',
          'O `else` final cobre todos os casos restantes.',
          'Funções e `return` são o tema do módulo 4; por enquanto, leia `return` como "devolva este valor e encerre".',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Truthy e falsy',
        text: 'A condição não precisa ser um booleano. JavaScript converte o valor: `false`, `0`, `""` (texto vazio), `null`, `undefined` e `NaN` são **falsy** (tratados como falso); todo o resto é **truthy**, inclusive `"0"` e `"false"` em texto. `if (nome)` é uma forma curta de testar se `nome` não está vazio, mas `if (quantidade)` também rejeita a quantidade 0, que pode ser válida.',
      },
      {
        type: 'example',
        title: 'Saudação conforme a hora',
        text: 'Com `new Date().getHours()`, o programa obtém a hora atual (de 0 a 23) e escolhe a saudação.',
        sample: js(`
          const hora = new Date().getHours();
          let saudacao;

          if (hora < 12) {
            saudacao = 'Bom dia';
          } else if (hora < 18) {
            saudacao = 'Boa tarde';
          } else {
            saudacao = 'Boa noite';
          }

          console.log(saudacao);
        `),
        explanation: [
          'A variável é declarada com `let` antes do `if` porque recebe valor dentro dos blocos e é usada depois deles.',
        ],
      },
      {
        type: 'comparison',
        title: 'Classificando uma nota',
        text: 'Notas a partir de 7: aprovado; de 5 a 7: recuperação; abaixo de 5: reprovado.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              if (nota >= 5) {
                resultado = 'recuperação';
              } else if (nota >= 7) {
                resultado = 'aprovado';
              } else {
                resultado = 'reprovado';
              }
            `),
            comment:
              'A ordem está invertida: uma nota 9 satisfaz a primeira condição (`9 >= 5`) e recebe "recuperação". O `else if (nota >= 7)` nunca é alcançado.',
          },
          {
            verdict: 'correta',
            sample: js(`
              if (nota >= 7) {
                resultado = 'aprovado';
              }
              if (nota >= 5 && nota < 7) {
                resultado = 'recuperação';
              }
              if (nota < 5) {
                resultado = 'reprovado';
              }
            `),
            comment:
              'Três `if` independentes com faixas completas funcionam, mas todas as condições são sempre testadas, e as faixas precisam ser repetidas, abrindo espaço para lacunas (como esquecer o `< 7`).',
          },
          {
            verdict: 'melhor',
            sample: js(`
              if (nota >= 7) {
                resultado = 'aprovado';
              } else if (nota >= 5) {
                resultado = 'recuperação';
              } else {
                resultado = 'reprovado';
              }
            `),
            comment:
              'Da maior faixa para a menor, cada condição só é testada quando as anteriores falham: os limites aparecem uma vez, e o `else` garante que todo valor recebe uma classificação.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Calculando o frete',
        steps: [
          'Declare uma constante `total` com o valor de uma compra.',
          'Escreva uma estrutura condicional: acima de R$ 150, frete grátis; de R$ 80 a R$ 150, frete de R$ 10; abaixo de R$ 80, frete de R$ 20.',
          'Exiba no console o frete e o total com frete.',
          'Teste com 200, 150, 100, 80 e 30. Antes de executar, preveja cada resultado.',
        ],
        expected:
          'Com a ordem maior → menor (`total > 150`, depois `total >= 80`, depois `else`), os fretes são 0, 10, 10, 10 e 20, e os totais são 200, 160, 110, 90 e 50. Note que 150 não é "acima de 150", então paga R$ 10.',
        hint: 'Leia o enunciado com atenção aos limites: "acima de" é `>`; "a partir de" é `>=`.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `=` em vez de `===` na condição',
        description:
          '`if (x = 5)` atribui 5 a `x` e a condição fica sempre verdadeira. Para comparar, use `===`.',
      },
      {
        title: 'Ordem errada das faixas',
        description:
          'Com `else if`, a primeira condição verdadeira vence. Comece pela faixa mais restritiva.',
      },
      {
        title: 'Ponto e vírgula depois da condição',
        description: '`if (x > 5);` encerra o `if` ali mesmo; o bloco seguinte é executado sempre.',
      },
    ],
    reflection: [
      {
        question: 'Por que, com `else if`, a condição `nota >= 5` não precisa incluir `nota < 7`?',
        answer:
          'Porque ela só é testada quando a condição anterior, `nota >= 7`, foi falsa. Chegando ao `else if`, já se sabe que a nota é menor que 7.',
      },
      {
        question: 'Quando usar `if (valor)` como forma curta pode causar um erro?',
        answer:
          'Quando valores falsy, como `0` ou `""`, são válidos no problema. Por exemplo, uma quantidade 0 seria tratada como "não informada".',
      },
    ],
    summary: [
      '`if` executa um bloco quando a condição é verdadeira.',
      '`else` cobre o caso contrário; `else if` acrescenta alternativas.',
      'As condições são testadas de cima para baixo, e só o primeiro bloco verdadeiro é executado.',
      'Valores falsy: `false`, `0`, `""`, `null`, `undefined` e `NaN`.',
    ],
    glossary: [
      {
        term: 'Estrutura condicional',
        definition: 'Estrutura que escolhe qual trecho executar conforme uma condição.',
      },
      { term: 'Condição', definition: 'Expressão avaliada como verdadeira ou falsa.' },
      { term: 'Bloco', definition: 'Conjunto de instruções entre chaves.' },
      {
        term: 'Truthy / falsy',
        definition: 'Valores tratados como verdadeiros ou falsos em uma condição.',
      },
    ],
    nextStep:
      'Muitas decisões dependem de mais de uma condição ao mesmo tempo: "maior de idade **e** com documento", "cartão **ou** pix". A próxima aula apresenta os operadores lógicos.',
    selfCheck: [
      {
        question:
          'Com `if (x > 10) {...} else if (x > 5) {...} else {...}`, qual bloco executa para `x = 10`?',
        answer: 'O `else if`, pois 10 > 10 é falso e 10 > 5 é verdadeiro.',
      },
      {
        question: 'O texto `"0"` é truthy ou falsy?',
        answer: 'Truthy: só o texto vazio é falsy.',
      },
      {
        question:
          'Em uma estrutura com `if`, dois `else if` e `else`, quantos blocos são executados?',
        answer: 'Exatamente um.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Making decisions in your code — conditionals',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Conditionals`,
      },
      {
        title: "Conditional branching: if, '?'",
        source: 'javascript.info',
        url: 'https://javascript.info/ifelse',
      },
      {
        title: 'Falsy',
        source: 'MDN Web Docs',
        url: `${MDN}/Glossary/Falsy`,
      },
    ],
  },

  'operadores-logicos': {
    introduction: [
      'Para entrar no cinema, a pessoa precisa ter ingresso **e** idade suficiente para o filme. Para pagar, aceita-se cartão **ou** pix. Um aviso aparece se a pessoa **não** aceitou os termos. Decisões reais combinam condições, e os operadores lógicos fazem essa combinação.',
      'Nesta aula você vai combinar condições com `&&`, `||` e `!`, prever o resultado de expressões compostas, usar o curto-circuito a seu favor e conhecer o operador `??` para valores padrão.',
    ],
    objectives: [
      'Combinar condições com `&&` (e), `||` (ou) e `!` (não)',
      'Prever o resultado de expressões lógicas com tabelas-verdade',
      'Explicar a avaliação em curto-circuito',
      'Usar `??` para definir valores padrão sem descartar `0` e `""`',
    ],
    priorKnowledge: [
      'Escrever decisões com `if`, `else if` e `else` (aula 3.1).',
      'Usar comparações e booleanos (aula 2.4).',
    ],
    body: [
      { type: 'heading', text: 'Os três operadores' },
      {
        type: 'list',
        items: [
          '`a && b` (E): verdadeiro só se **as duas** condições forem verdadeiras.',
          '`a || b` (OU): verdadeiro se **pelo menos uma** for verdadeira.',
          '`!a` (NÃO): inverte o valor: `!true` é `false`.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          const idade = 17;
          const acompanhado = true;

          if (idade >= 18 || acompanhado) {
            console.log('Entrada permitida');
          }

          const temIngresso = true;
          const classificacao = 16;

          if (temIngresso && idade >= classificacao) {
            console.log('Pode assistir');
          }

          const aceitouTermos = false;
          if (!aceitouTermos) {
            console.log('Você precisa aceitar os termos.');
          }
        `),
        explanation: [
          'Na primeira decisão, a idade não basta, mas a companhia sim: com `||`, uma condição verdadeira é suficiente.',
          'Na segunda, as duas condições precisam ser verdadeiras.',
          'Nomes de variáveis booleanas como `aceitouTermos` tornam `!aceitouTermos` legível: "não aceitou os termos".',
        ],
      },
      { type: 'heading', text: 'Tabelas-verdade' },
      {
        type: 'code',
        sample: js(
          `
          // a      b      a && b   a || b
          // true   true   true     true
          // true   false  false    true
          // false  true   false    true
          // false  false  false    false
          `,
          'Tabela-verdade',
        ),
        explanation: ['`&&` só é verdadeiro na primeira linha; `||` só é falso na última.'],
      },
      { type: 'heading', text: 'Precedência e parênteses' },
      {
        type: 'paragraph',
        text: '`!` é avaliado primeiro, depois `&&` e, por último, `||`, assim como a multiplicação vem antes da soma. `a || b && c` significa `a || (b && c)`. Quando a expressão mistura `&&` e `||`, use parênteses: eles deixam a intenção explícita para quem lê.',
      },
      { type: 'heading', text: 'Curto-circuito' },
      {
        type: 'code',
        sample: js(`
          const usuario = null;

          if (usuario !== null && usuario.nome === 'Ana') {
            console.log('Olá, Ana');
          }
        `),
        explanation: [
          'Os operadores avaliam da esquerda para a direita e **param** assim que o resultado está decidido. Com `&&`, se a primeira condição é falsa, a segunda nem é avaliada.',
          'Aqui, isso evita o erro de ler `nome` de `null`: a segunda condição só é testada quando `usuario` existe.',
          'Com `||`, se a primeira condição for verdadeira, a segunda é ignorada.',
        ],
      },
      { type: 'heading', text: 'Valores padrão com `??`' },
      {
        type: 'code',
        sample: js(`
          const quantidadeInformada = 0;

          const comOu = quantidadeInformada || 1;      // 1  (0 é falsy)
          const comNullish = quantidadeInformada ?? 1; // 0  (só null/undefined são trocados)
        `),
        explanation: [
          '`||` devolve o primeiro valor truthy, por isso é usado como "valor padrão". Mas ele descarta `0` e `""`, que podem ser válidos.',
          '`??` (coalescência nula) só usa o valor da direita quando o da esquerda é `null` ou `undefined`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Verificando se a pessoa pode alugar um carro',
        text: 'Regra: ter 21 anos ou mais e possuir habilitação há pelo menos 2 anos.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              if (idade >= 21 || anosDeHabilitacao >= 2) {
                liberar();
              }
            `),
            comment:
              '`||` libera quem cumpre só um dos requisitos: uma pessoa de 30 anos habilitada há um mês seria aprovada.',
          },
          {
            verdict: 'correta',
            sample: js(`
              if (idade >= 21) {
                if (anosDeHabilitacao >= 2) {
                  liberar();
                }
              }
            `),
            comment:
              'Dois `if` aninhados produzem o resultado certo, mas a regra fica dividida em dois níveis; com mais requisitos, o código se aprofunda em "escada".',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const temIdade = idade >= 21;
              const temExperiencia = anosDeHabilitacao >= 2;

              if (temIdade && temExperiencia) {
                liberar();
              }
            `),
            comment:
              '`&&` expressa "os dois requisitos", e as constantes com nomes descritivos fazem a condição ser lida como a própria regra.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Regras de um desconto',
        steps: [
          'Declare `valor` (número), `ehCliente` (booleano) e `cupom` (texto, pode ser vazio).',
          'Regra: há desconto se o valor for maior que 100 **e** a pessoa for cliente, **ou** se o cupom for `"BEMVINDO"`.',
          'Escreva a condição com parênteses e exiba "Com desconto" ou "Sem desconto".',
          'Antes de executar, preveja o resultado para: (150, true, ""), (150, false, ""), (50, false, "BEMVINDO"), (50, true, "").',
        ],
        expected:
          'A condição `(valor > 100 && ehCliente) || cupom === "BEMVINDO"` resulta em: com desconto, sem desconto, com desconto, sem desconto.',
        hint: 'Monte a condição em partes: primeiro a regra do cliente entre parênteses, depois a do cupom.',
      },
    ],
    mistakes: [
      {
        title: 'Comparar com dois valores ao mesmo tempo',
        description:
          '`if (cor === "azul" || "verde")` é sempre verdadeiro, porque `"verde"` é truthy. Escreva `cor === "azul" || cor === "verde"`.',
      },
      {
        title: 'Escrever faixas como na matemática',
        description:
          '`5 <= nota <= 7` não funciona como se espera em JavaScript. Use `nota >= 5 && nota <= 7`.',
      },
      {
        title: 'Usar `||` para valor padrão quando 0 é válido',
        description: '`quantidade || 1` troca 0 por 1. Use `??`.',
      },
    ],
    reflection: [
      {
        question:
          'Por que a ordem das condições em `usuario !== null && usuario.nome === "Ana"` importa?',
        answer:
          'Por causa do curto-circuito: se `usuario` for `null`, a primeira condição é falsa e a segunda, que geraria um erro, não é avaliada. Invertida, a expressão tentaria ler `nome` de `null`.',
      },
      {
        question: 'Por que nomear partes de uma condição com constantes melhora o código?',
        answer:
          'Porque a condição passa a ser lida como a regra de negócio (`temIdade && temExperiencia`), e cada parte pode ser conferida separadamente durante a depuração.',
      },
    ],
    summary: [
      '`&&` exige todas as condições; `||` exige pelo menos uma; `!` inverte.',
      'Precedência: `!`, depois `&&`, depois `||`; use parênteses para clareza.',
      'Curto-circuito: a avaliação para assim que o resultado está decidido.',
      '`??` define um padrão só para `null` e `undefined`.',
    ],
    glossary: [
      { term: 'Operador lógico', definition: 'Operador que combina ou inverte valores booleanos.' },
      {
        term: 'Tabela-verdade',
        definition: 'Tabela com o resultado de um operador para cada combinação de entradas.',
      },
      {
        term: 'Curto-circuito',
        definition: 'Interrupção da avaliação quando o resultado já está definido.',
      },
      {
        term: 'Coalescência nula',
        definition: 'Operador `??`, que substitui apenas `null` e `undefined`.',
      },
    ],
    nextStep:
      'Quando uma variável pode assumir vários valores fixos, como os dias da semana, uma sequência longa de `else if` fica repetitiva. A próxima aula apresenta o `switch` e o operador ternário, para decisões curtas.',
    selfCheck: [
      {
        question: 'Qual o resultado de `true && false || true`?',
        answer: '`true`: `true && false` é `false`, e `false || true` é `true`.',
      },
      {
        question: 'Qual o resultado de `0 ?? 10`?',
        answer: '`0`.',
      },
      {
        question: 'Como verificar se `n` está entre 1 e 10, inclusive?',
        answer: '`n >= 1 && n <= 10`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Logical operators',
        source: 'javascript.info',
        url: 'https://javascript.info/logical-operators',
      },
      {
        title: 'Nullish coalescing operator (??)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Operators/Nullish_coalescing`,
      },
      {
        title: 'Logical AND (&&)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Operators/Logical_AND`,
      },
    ],
  },

  'switch-e-o-operador-ternario': {
    introduction: [
      'Algumas decisões comparam a mesma variável com uma lista de valores fixos: o dia da semana, a opção de um menu, o código de um status. Outras são tão curtas que um bloco `if...else` inteiro parece exagerado, como escolher entre "item" e "itens". Para esses dois casos, JavaScript oferece o `switch` e o operador ternário.',
      'Nesta aula você vai escrever decisões com `switch`, entender o papel do `break`, escrever escolhas curtas com o ternário e decidir quando cada estrutura deixa o código mais claro.',
    ],
    objectives: [
      'Escrever decisões com `switch`, `case`, `break` e `default`',
      'Explicar o efeito de omitir o `break` (fall-through)',
      'Usar o operador ternário para escolher entre dois valores',
      'Escolher entre `if`, `switch` e ternário conforme o tipo de decisão',
    ],
    priorKnowledge: [
      'Escrever decisões com `if`, `else if` e `else` (aula 3.1).',
      'Usar operadores lógicos (aula 3.2).',
    ],
    body: [
      { type: 'heading', text: '`switch`' },
      {
        type: 'code',
        sample: js(`
          const dia = new Date().getDay(); // 0 = domingo ... 6 = sábado
          let nome;

          switch (dia) {
            case 0:
              nome = 'domingo';
              break;
            case 6:
              nome = 'sábado';
              break;
            default:
              nome = 'dia útil';
          }

          console.log(nome);
        `),
        explanation: [
          'O valor entre parênteses é comparado com cada `case` usando **igualdade estrita** (`===`): `case "1"` não corresponde ao número 1.',
          'Quando um `case` corresponde, a execução começa ali e continua **até encontrar um `break`** ou o fim do `switch`.',
          '`default` é executado quando nenhum `case` corresponde, como o `else`.',
        ],
      },
      { type: 'heading', text: 'Agrupando casos' },
      {
        type: 'code',
        sample: js(`
          switch (opcao) {
            case 'pix':
            case 'boleto':
              console.log('Pagamento à vista: 5% de desconto');
              break;
            case 'cartao':
              console.log('Pagamento em até 3 vezes');
              break;
            default:
              console.log('Forma de pagamento inválida');
          }
        `),
        explanation: [
          'Sem `break` entre `pix` e `boleto`, os dois casos executam o mesmo bloco. Esse comportamento, chamado *fall-through*, é útil quando intencional.',
          'Esquecer o `break` sem querer faz o código "cair" no caso seguinte: um dos erros mais comuns com `switch`.',
        ],
      },
      { type: 'heading', text: 'O operador ternário' },
      {
        type: 'code',
        sample: js(`
          const quantidade = 3;
          const texto = quantidade === 1 ? 'item' : 'itens';

          console.log(\`\${quantidade} \${texto}\`); // "3 itens"
        `),
        explanation: [
          'Forma: `condição ? valorSeVerdadeiro : valorSeFalso`.',
          'O ternário é uma **expressão**: produz um valor, que pode ser guardado em uma variável ou usado dentro de uma template string.',
          'Ele serve para escolher entre **dois valores**. Para executar ações ou decidir entre muitos casos, prefira `if` ou `switch`.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Qual estrutura escolher?',
        text: 'Use **ternário** para escolher entre dois valores em uma expressão curta. Use **`switch`** quando uma única variável é comparada com vários valores fixos. Use **`if...else if`** para faixas (`>=`, `<`) e condições combinadas, que o `switch` não expressa bem.',
      },
      {
        type: 'comparison',
        title: 'Texto de status de um pedido',
        text: 'O status é um dos textos "pendente", "enviado" ou "entregue".',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const mensagem = status === 'pendente'
                ? 'Aguardando pagamento'
                : status === 'enviado'
                  ? 'A caminho'
                  : status === 'entregue'
                    ? 'Entregue'
                    : 'Status desconhecido';
            `),
            comment:
              'Ternários aninhados funcionam, mas exigem esforço para acompanhar qual `:` pertence a qual `?`. Acrescentar um status aumenta a confusão.',
          },
          {
            verdict: 'correta',
            sample: js(`
              let mensagem;
              if (status === 'pendente') {
                mensagem = 'Aguardando pagamento';
              } else if (status === 'enviado') {
                mensagem = 'A caminho';
              } else if (status === 'entregue') {
                mensagem = 'Entregue';
              } else {
                mensagem = 'Status desconhecido';
              }
            `),
            comment:
              'Legível e correto, mas `status ===` se repete em todas as condições, e a estrutura sugere faixas ou condições variadas, quando na verdade é uma lista de valores fixos.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              let mensagem;
              switch (status) {
                case 'pendente':
                  mensagem = 'Aguardando pagamento';
                  break;
                case 'enviado':
                  mensagem = 'A caminho';
                  break;
                case 'entregue':
                  mensagem = 'Entregue';
                  break;
                default:
                  mensagem = 'Status desconhecido';
              }
            `),
            comment:
              'O `switch` deixa explícito que uma variável é comparada com valores fixos; cada caso é uma linha da "tabela". (No módulo 5, objetos oferecem uma alternativa ainda mais curta para tabelas de valores.)',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Menu de opções',
        steps: [
          'Declare `const opcao = "2";` simulando a escolha de um menu: "1" para saldo, "2" para extrato, "3" para sair.',
          'Escreva um `switch` que exiba uma mensagem para cada opção e "Opção inválida" no `default`.',
          'Retire o `break` do `case "2"` e observe a saída. Recoloque-o.',
          'Mude para `const opcao = 2;` (número) e observe qual mensagem aparece. Explique o motivo.',
          'Exiba ao final, com um ternário, "Até logo!" se a opção for "3" e "Volte ao menu" nos outros casos.',
        ],
        expected:
          'Com `"2"`, aparece a mensagem do extrato. Sem o `break`, aparecem as mensagens do extrato e da opção seguinte. Com o número 2, aparece "Opção inválida", porque o `switch` usa `===` e `2 !== "2"`.',
        hint: 'Valores digitados em `prompt` ou campos de formulário são sempre texto: compare com `case "2"` ou converta antes.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o `break`',
        description:
          'A execução continua no `case` seguinte. Confira cada caso, exceto os agrupados de propósito.',
      },
      {
        title: 'Usar `switch` para faixas',
        description:
          '`case nota >= 7:` compara o valor com `true` ou `false`, raramente o que se deseja. Faixas pedem `if...else if`.',
      },
      {
        title: 'Ternários aninhados ou com ações',
        description:
          'Use o ternário para escolher valores, não para executar várias instruções. Se ele precisar de outro ternário dentro, troque por `if` ou `switch`.',
      },
    ],
    reflection: [
      {
        question: 'Por que o `switch` não encontra `case 2` quando o valor é o texto `"2"`?',
        answer:
          'Porque a comparação é estrita (`===`): texto e número são tipos diferentes, e nenhuma conversão é feita.',
      },
      {
        question: 'Em que situação o fall-through do `switch` é útil?',
        answer:
          'Quando vários valores devem levar à mesma ação, como `pix` e `boleto` com o mesmo desconto: os casos são agrupados sem `break` entre eles.',
      },
    ],
    summary: [
      '`switch` compara uma variável com valores fixos usando `===`.',
      '`break` encerra o caso; sem ele, a execução continua no seguinte.',
      '`default` cobre os valores não previstos.',
      'O ternário `c ? a : b` escolhe entre dois valores em uma expressão.',
      'Faixas e condições combinadas pedem `if...else if`.',
    ],
    glossary: [
      {
        term: '`switch`',
        definition: 'Estrutura que escolhe um caso conforme o valor de uma expressão.',
      },
      { term: '`break`', definition: 'Instrução que encerra o `switch` (ou um laço).' },
      {
        term: 'Fall-through',
        definition: 'Continuação da execução no caso seguinte quando falta `break`.',
      },
      { term: 'Operador ternário', definition: 'Operador `? :`, que escolhe entre dois valores.' },
    ],
    nextStep:
      'Condicionais decidem **se** algo acontece. A próxima aula trata de fazer algo acontecer **várias vezes**: os laços `while` e `do...while`.',
    selfCheck: [
      {
        question: 'Qual o valor de `const x = 10 > 5 ? "sim" : "não";`?',
        answer: '`"sim"`.',
      },
      {
        question: 'O que acontece se nenhum `case` corresponder e não houver `default`?',
        answer: 'Nada é executado dentro do `switch`.',
      },
      {
        question:
          'Para classificar temperaturas em "frio", "agradável" e "quente" por faixas, qual estrutura é mais adequada?',
        answer: '`if...else if`, porque a decisão envolve faixas.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'switch',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Statements/switch`,
      },
      {
        title: 'Conditional (ternary) operator',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Operators/Conditional_operator`,
      },
      {
        title: 'The "switch" statement',
        source: 'javascript.info',
        url: 'https://javascript.info/switch',
      },
    ],
  },
};
