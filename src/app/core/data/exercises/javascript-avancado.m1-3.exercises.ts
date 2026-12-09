import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// JavaScript Avançado — exercícios novos dos módulos 1 a 3 (Etapa 11, SE3).

const course = 'javascript-avancado';

export const EXERCISES_M1_3: readonly Exercise[] = [
  // ---------------------------------------------------------------------------
  // Módulo 1: Escopo, closures e this
  // ---------------------------------------------------------------------------
  {
    id: 'javascript-avancado-zona-morta',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'contexto-de-execucao-e-hoisting',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'typeof e a zona morta temporal',
    description:
      'Na fase de criação do contexto, `var` e `let` são registradas de formas diferentes. Preveja o efeito disso em um `typeof`.',
    instructions: ['Analise o código e escolha o que acontece ao executá-lo.'],
    hints: [
      'Na fase de criação, `var` é registrada e inicializada com `undefined`; `let` é registrada, mas fica sem inicialização até a linha da declaração.',
      'O `typeof` só é seguro para nomes que não foram declarados. Um nome declarado com `let` antes da sua linha está na zona morta temporal.',
    ],
    question: 'O que o código exibe no console?',
    code: {
      language: 'javascript',
      code: c(`
        console.log(typeof a);
        console.log(typeof b);
        var a = 1;
        let b = 2;
      `),
    },
    options: [
      {
        id: 'a',
        text: '"undefined" e "undefined"',
        feedback:
          'Seria assim se `b` não tivesse sido declarada. Como existe um `let b` no mesmo escopo, o nome está na zona morta temporal até a sua linha.',
      },
      {
        id: 'b',
        text: '"undefined" e, em seguida, um ReferenceError',
        feedback:
          "Correto. `a` já existe com o valor `undefined` (hoisting de `var`). `b` existe, mas não foi inicializada: qualquer acesso, inclusive `typeof`, lança `ReferenceError: Cannot access 'b' before initialization`.",
      },
      {
        id: 'c',
        text: 'Um ReferenceError já na primeira linha',
        feedback:
          'A `var` é inicializada com `undefined` na fase de criação, então `typeof a` funciona e exibe "undefined".',
      },
      {
        id: 'd',
        text: '"number" e "number"',
        feedback:
          'O hoisting registra o nome, não o valor. As atribuições `= 1` e `= 2` só acontecem quando a execução chega a essas linhas.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Hoisting é o registro dos nomes na fase de criação do contexto, antes de qualquer linha executar.',
        '`var` nasce inicializada com `undefined`; `let`, `const` e `class` ficam na zona morta temporal até a linha da declaração, e acessá-las antes lança `ReferenceError`.',
        'A zona morta transforma um erro silencioso (`undefined`) em um erro explícito, que aponta a linha do problema.',
      ],
    },
  },
  {
    id: 'javascript-avancado-corrigir-escopo',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'escopo-lexico',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Dois defeitos de escopo',
    description:
      'Um editor gera funções de atalho para cada comando e conta quantos comandos foram registrados. Os dois recursos têm defeitos causados por escopo. Corrija sem mudar os nomes das funções.',
    instructions: [
      'Sintoma 1: `criarAtalhos(["Salvar", "Abrir"])[0]()` deveria devolver `"Ctrl+1: Salvar"`, mas devolve `"Ctrl+3: undefined"`.',
      'Sintoma 2: `registrar(["Salvar", "Abrir"])` deveria somar 2 ao contador global `total` e devolver o novo total, mas devolve `NaN` e o total não muda.',
      'Corrija a causa de cada sintoma, mantendo `criarAtalhos`, `registrar` e a variável global `total`.',
    ],
    hints: [
      'Descubra quantas variáveis `i` existem em cada função: `var` tem escopo de função, `let` tem escopo de bloco (e uma nova variável a cada volta do `for`).',
      'No sintoma 2, procure uma segunda declaração de `total` dentro de `registrar`: ela é içada e sombreia a variável global.',
      'Troque `var i` por `let i` no laço que cria funções e remova a palavra `var` de dentro do laço de `registrar`.',
    ],
    starter: {
      javascript: c(`
        function criarAtalhos(nomes) {
          var atalhos = [];
          for (var i = 0; i < nomes.length; i++) {
            atalhos.push(function () {
              return "Ctrl+" + (i + 1) + ": " + nomes[i];
            });
          }
          return atalhos;
        }

        var total = 0;

        function registrar(nomes) {
          for (var i = 0; i < nomes.length; i++) {
            var total = total + 1;
          }
          return total;
        }
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'atalhos',
        kind: 'test',
        code: c(`
          const atalhos = criarAtalhos(['Salvar', 'Abrir']);
          equal(atalhos[0](), 'Ctrl+1: Salvar', 'Primeiro atalho:');
          equal(atalhos[1](), 'Ctrl+2: Abrir', 'Segundo atalho:');
        `),
        description: 'Cada atalho lembra o próprio índice',
        hint: 'Com `var`, todas as funções compartilham o mesmo `i`, que vale `nomes.length` no fim do laço. Use `let i` para criar um `i` por volta.',
      },
      {
        id: 'contador',
        kind: 'test',
        code: c(`
          total = 0;
          const primeiro = registrar(['Salvar', 'Abrir']);
          assert(!Number.isNaN(primeiro), 'registrar devolveu NaN: a conta usou uma variável total local, ainda undefined.');
          equal(primeiro, 2, 'Retorno de registrar com 2 nomes:');
          equal(registrar(['Fechar']), 3, 'Retorno da segunda chamada:');
          equal(total, 3, 'Valor da variável global total:');
        `),
        description: 'registrar soma no contador global e devolve o novo total',
        hint: 'O `var total` dentro da função cria uma variável local, içada com `undefined`: `undefined + 1` é `NaN`. Atribua à variável global: `total = total + 1;`.',
      },
    ],
    solution: {
      explanation: [
        'Sintoma 1: `var i` pertence à função inteira; as funções criadas no laço fecham sobre a mesma variável e a leem depois do laço, quando ela vale 2. Com `let`, cada volta do `for` cria uma nova ligação de `i`.',
        'Sintoma 2: `var total` dentro da função é içada para o topo de `registrar` e sombreia a global. A conta usa a local (`undefined + 1`), e a global nunca muda.',
        'Os dois defeitos vêm da mesma regra: o escopo é decidido pelo lugar onde a declaração está escrita (escopo léxico), não por onde o valor é usado.',
      ],
      code: {
        javascript: c(`
          function criarAtalhos(nomes) {
            const atalhos = [];
            for (let i = 0; i < nomes.length; i++) {
              atalhos.push(() => "Ctrl+" + (i + 1) + ": " + nomes[i]);
            }
            return atalhos;
          }

          var total = 0;

          function registrar(nomes) {
            for (let i = 0; i < nomes.length; i++) {
              total = total + 1;
            }
            return total;
          }
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-bind-no-ouvinte',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'call-apply-e-bind',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'O método que perdeu o this',
    description:
      'O placar funciona quando `placar.marcar()` é chamado diretamente, mas, ao clicar no botão, aparece "NaN". Corrija a forma como o método é passado ao ouvinte.',
    instructions: [
      'Ao clicar em "Marcar ponto", `placar.pontos` deve aumentar 1 e o texto de `#pontos` deve mostrar o novo valor.',
      'O botão não deve ganhar propriedades do placar.',
      'Ao clicar em "Zerar daqui a pouco", o placar deve voltar a 0 depois de 100 ms.',
      'Não altere o objeto `placar`: corrija apenas as linhas que registram os ouvintes.',
    ],
    hints: [
      'Em um ouvinte de evento, uma função comum é chamada com `this` igual ao elemento que recebeu o evento. Quem é `this` dentro de `marcar` quando o botão é clicado?',
      'Passar `placar.marcar` entrega só a função, sem o objeto. O mesmo acontece com `setTimeout(placar.zerar, ...)`.',
      'Use `placar.marcar.bind(placar)` ou uma arrow function: `() => placar.marcar()`.',
    ],
    starter: {
      html: c(`
        <button type="button" id="marcar">Marcar ponto</button>
        <button type="button" id="zerar">Zerar daqui a pouco</button>
        <p>Pontos: <span id="pontos">0</span></p>
      `),
      javascript: c(`
        const placar = {
          pontos: 0,
          marcar() {
            this.pontos += 1;
            this.exibir();
          },
          zerar() {
            this.pontos = 0;
            this.exibir();
          },
          exibir() {
            document.querySelector("#pontos").textContent = this.pontos;
          },
        };

        document.querySelector("#marcar").addEventListener("click", placar.marcar);
        document.querySelector("#zerar").addEventListener("click", () => {
          setTimeout(placar.zerar, 100);
        });
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'clique',
        kind: 'test',
        code: c(`
          placar.pontos = 0;
          const botao = document.querySelector('#marcar');
          try { botao.click(); botao.click(); } catch (e) { throw new Error('O clique lançou um erro: ' + e.message); }
          equal(placar.pontos, 2, 'placar.pontos depois de dois cliques:');
          equal(document.querySelector('#pontos').textContent, '2', 'Texto de #pontos:');
          assert(!('pontos' in botao), 'O botão ganhou a propriedade pontos: o this do método era o botão.');
        `),
        description: 'O clique altera o placar, e não o botão',
        hint: 'Registre `placar.marcar.bind(placar)` como ouvinte.',
      },
      {
        id: 'timer',
        kind: 'test',
        code: c(`
          placar.pontos = 5;
          placar.exibir();
          document.querySelector('#zerar').click();
          await new Promise((resolve) => setTimeout(resolve, 250));
          equal(placar.pontos, 0, 'placar.pontos depois do temporizador:');
          equal(document.querySelector('#pontos').textContent, '0', 'Texto de #pontos:');
        `),
        description: 'O temporizador zera o placar',
        hint: 'O `setTimeout` também chama a função sem o objeto. Use `setTimeout(() => placar.zerar(), 100)` ou `placar.zerar.bind(placar)`.',
      },
      {
        id: 'objeto-intacto',
        kind: 'source',
        file: 'javascript',
        pattern: 'this\\.pontos \\+= 1',
        description: 'O objeto placar continua usando this',
        hint: 'A correção está em como o método é passado, não no método. Mantenha `this.pontos += 1`.',
      },
    ],
    solution: {
      explanation: [
        'O valor de `this` é decidido na chamada. Ao passar `placar.marcar`, o navegador chama a função com `this` igual ao botão; `this.pontos` vira `undefined + 1`, ou seja, `NaN`, gravado no botão.',
        '`bind` cria uma nova função com o `this` fixo. A arrow function resolve de outra forma: ela chama `placar.zerar()` como método, com o objeto antes do ponto.',
        'Para poder remover o ouvinte depois (`removeEventListener`), guarde a função criada por `bind` em uma variável.',
      ],
      code: {
        javascript: c(`
          const placar = {
            pontos: 0,
            marcar() {
              this.pontos += 1;
              this.exibir();
            },
            zerar() {
              this.pontos = 0;
              this.exibir();
            },
            exibir() {
              document.querySelector("#pontos").textContent = this.pontos;
            },
          };

          const marcarPonto = placar.marcar.bind(placar);
          document.querySelector("#marcar").addEventListener("click", marcarPonto);
          document.querySelector("#zerar").addEventListener("click", () => {
            setTimeout(() => placar.zerar(), 100);
          });
        `),
      },
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 2: Protótipos e classes
  // ---------------------------------------------------------------------------
  {
    id: 'javascript-avancado-busca-no-prototipo',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'cadeia-de-prototipos',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'O que o delete remove?',
    description:
      'Leitura percorre a cadeia de protótipos; escrita e `delete` agem só no próprio objeto. Preveja o resultado.',
    instructions: ['Analise o código e escolha a saída.'],
    hints: [
      'Separe o que é propriedade própria de `moto` do que está no protótipo `base`.',
      '`delete` remove apenas propriedades próprias. Depois de remover a própria, a leitura volta a encontrar a do protótipo.',
    ],
    question: 'O que o último console.log exibe?',
    code: {
      language: 'javascript',
      code: c(`
        const base = { tipo: "veículo", rodas: 4 };
        const moto = Object.create(base);
        moto.rodas = 2;

        delete moto.rodas;
        delete moto.tipo;

        console.log(moto.rodas, moto.tipo, Object.hasOwn(moto, "tipo"), "tipo" in moto);
      `),
    },
    options: [
      {
        id: 'a',
        text: 'undefined undefined false false',
        feedback:
          '`delete moto.tipo` não alcança o protótipo: `tipo` nunca foi própria de `moto`. E, sem a `rodas` própria, a leitura encontra a do protótipo.',
      },
      {
        id: 'b',
        text: '2 veículo true true',
        feedback:
          '`delete moto.rodas` removeu a propriedade própria, que sombreava a do protótipo. E `tipo` não é própria de `moto`.',
      },
      {
        id: 'c',
        text: '4 veículo false true',
        feedback:
          'Correto. A `rodas` própria foi removida, então a leitura encontra `4` no protótipo. `delete moto.tipo` não faz nada (devolve `true` mesmo assim). `tipo` não é própria (`hasOwn` é false), mas é alcançável pela cadeia (`in` é true).',
      },
      {
        id: 'd',
        text: '4 undefined false false',
        feedback:
          '`delete` em `moto` não altera `base`. O protótipo continua com `tipo`, e a leitura o encontra.',
      },
    ],
    correctOptionId: 'c',
    solution: {
      explanation: [
        'A leitura `moto.x` procura no objeto e, se não encontrar, sobe a cadeia de protótipos. Uma propriedade própria com o mesmo nome sombreia a do protótipo.',
        'Atribuição e `delete` atuam somente sobre o próprio objeto. Por isso o protótipo, compartilhado por todas as instâncias, não muda.',
        '`Object.hasOwn` responde "é própria?"; o operador `in` responde "é alcançável pela cadeia?".',
      ],
    },
  },
  {
    id: 'javascript-avancado-classe-com-validacao',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'classes-e-construtores',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Uma classe que garante as próprias regras',
    description:
      'Crie a classe `Duracao`, que representa a duração de uma aula em minutos e nunca existe em um estado inválido.',
    instructions: [
      '`new Duracao(minutos)` guarda o valor em `totalMinutos`.',
      'O construtor lança `RangeError` se `minutos` não for um número inteiro maior ou igual a 0.',
      '`formatar()` devolve `"45min"` abaixo de uma hora e `"1h 05min"` a partir de uma hora (minutos sempre com dois dígitos).',
      '`somar(outra)` devolve uma **nova** `Duracao` com a soma, sem alterar as duas originais.',
    ],
    hints: [
      'Valide antes de atribuir: `if (!Number.isInteger(minutos) || minutos < 0) throw new RangeError(...)`.',
      'Para formatar, separe `Math.floor(total / 60)` e `total % 60`, e use `String(resto).padStart(2, "0")`.',
      'Em `somar`, retorne `new Duracao(this.totalMinutos + outra.totalMinutos)`: o construtor já valida o resultado.',
    ],
    starter: { javascript: '// Crie a classe Duracao\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'construtor',
        kind: 'test',
        code: c(`
          const d = new Duracao(90);
          equal(d.totalMinutos, 90, 'totalMinutos:');
          assert(d instanceof Duracao, 'O objeto não é uma instância de Duracao.');
        `),
        description: 'O construtor guarda os minutos',
        hint: 'No construtor: `this.totalMinutos = minutos;`.',
      },
      {
        id: 'validacao',
        kind: 'test',
        code: c(`
          for (const invalido of [-5, 1.5, '30', NaN]) {
            let erro;
            try { new Duracao(invalido); } catch (e) { erro = e; }
            assert(erro instanceof RangeError, 'new Duracao(' + JSON.stringify(invalido) + ') deveria lançar RangeError.');
          }
          equal(new Duracao(0).totalMinutos, 0, 'Duração zero é válida:');
        `),
        description: 'Valores inválidos lançam RangeError',
        hint: '`Number.isInteger` rejeita frações, textos e `NaN` de uma vez. Combine com `minutos < 0`.',
      },
      {
        id: 'formatar',
        kind: 'test',
        code: c(`
          equal(new Duracao(45).formatar(), '45min', 'Duracao(45):');
          equal(new Duracao(65).formatar(), '1h 05min', 'Duracao(65):');
          equal(new Duracao(120).formatar(), '2h 00min', 'Duracao(120):');
        `),
        description: 'formatar segue o padrão pedido',
        hint: 'Abaixo de 60, devolva só os minutos. Acima, use horas e minutos com `padStart(2, "0")`.',
      },
      {
        id: 'somar',
        kind: 'test',
        code: c(`
          const a = new Duracao(50);
          const b = new Duracao(25);
          const soma = a.somar(b);
          assert(soma instanceof Duracao, 'somar deve devolver uma Duracao.');
          assert(soma !== a && soma !== b, 'somar deve criar um novo objeto.');
          equal(soma.totalMinutos, 75, 'Soma:');
          equal([a.totalMinutos, b.totalMinutos], [50, 25], 'Originais depois da soma:');
        `),
        description: 'somar devolve uma nova Duracao sem alterar as originais',
        hint: 'Não altere `this.totalMinutos` em `somar`: crie e devolva uma nova instância.',
      },
    ],
    solution: {
      explanation: [
        'A validação no construtor é a invariante da classe: todo objeto `Duracao` que existe tem minutos válidos, então os métodos não precisam verificar de novo.',
        '`somar` devolve um novo objeto. Objetos de valor imutáveis evitam que uma referência compartilhada mude sem aviso.',
      ],
      code: {
        javascript: c(`
          class Duracao {
            constructor(minutos) {
              if (!Number.isInteger(minutos) || minutos < 0) {
                throw new RangeError("A duração deve ser um número inteiro de minutos, maior ou igual a 0.");
              }
              this.totalMinutos = minutos;
            }

            formatar() {
              const horas = Math.floor(this.totalMinutos / 60);
              const minutos = this.totalMinutos % 60;
              if (horas === 0) return minutos + "min";
              return horas + "h " + String(minutos).padStart(2, "0") + "min";
            }

            somar(outra) {
              return new Duracao(this.totalMinutos + outra.totalMinutos);
            }
          }
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-subclasse',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'heranca-com-extends-e-super',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Completando uma subclasse',
    description:
      'Complete `ProdutoDigital` para herdar de `Produto`, inicializar a parte herdada e reaproveitar a descrição da classe-mãe.',
    instructions: [
      '`ProdutoDigital` herda de `Produto`.',
      'O construtor inicializa `nome` e `preco` pela classe-mãe antes de usar `this`.',
      '`descricao()` reaproveita a descrição da classe-mãe e acrescenta o tamanho do download.',
    ],
    hints: [
      'A palavra-chave que declara a herança vem logo depois do nome da classe.',
      'Em uma subclasse, o construtor precisa chamar o construtor da classe-mãe antes de usar `this`.',
      'Para chamar o método da classe-mãe que foi sobrescrito, use `super.nomeDoMetodo()`.',
    ],
    language: 'javascript',
    template: c(`
      class Produto {
        constructor(nome, preco) {
          this.nome = nome;
          this.preco = preco;
        }

        descricao() {
          return this.nome + ": R$ " + this.preco.toFixed(2);
        }
      }

      class ProdutoDigital {{heranca}} {
        constructor(nome, preco, tamanhoMb) {
          {{inicializacao}};
          this.tamanhoMb = tamanhoMb;
        }

        descricao() {
          return {{reaproveitamento}} + " (download de " + this.tamanhoMb + " MB)";
        }
      }
    `),
    blanks: [
      { id: 'heranca', label: 'Declaração de herança', size: 16 },
      { id: 'inicializacao', label: 'Chamada ao construtor da classe-mãe', size: 18 },
      { id: 'reaproveitamento', label: 'Descrição da classe-mãe', size: 18 },
    ],
    environment: 'js',
    checks: [
      {
        id: 'heranca',
        kind: 'test',
        code: c(`
          const curso = new ProdutoDigital('Curso de Git', 49.9, 350);
          assert(curso instanceof Produto, 'ProdutoDigital não herda de Produto.');
          equal([curso.nome, curso.preco, curso.tamanhoMb], ['Curso de Git', 49.9, 350], 'Campos da instância:');
        `),
        description: 'A subclasse herda de Produto e inicializa os campos herdados',
        hint: 'Use `extends Produto` na declaração e `super(nome, preco)` no construtor.',
      },
      {
        id: 'descricao',
        kind: 'test',
        code: c(`
          const curso = new ProdutoDigital('Curso de Git', 49.9, 350);
          equal(curso.descricao(), 'Curso de Git: R$ 49.90 (download de 350 MB)', 'descricao():');
          equal(new Produto('Caneca', 30).descricao(), 'Caneca: R$ 30.00', 'Produto continua igual:');
        `),
        description: 'descricao reaproveita o método da classe-mãe',
        hint: 'Chame `super.descricao()`: ele executa o método de `Produto` com o mesmo `this`.',
      },
    ],
    solution: {
      explanation: [
        '`extends` liga o protótipo de `ProdutoDigital.prototype` a `Produto.prototype`.',
        'Em uma classe derivada, `this` só existe depois de `super(...)`: é o construtor da classe-mãe que cria o objeto.',
        '`super.descricao()` evita duplicar a formatação do preço: se a regra mudar em `Produto`, a subclasse acompanha.',
      ],
    },
  },
  {
    id: 'javascript-avancado-campos-privados',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'campos-privados-e-membros-estaticos',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'dificil',
    title: 'Protegendo o carrinho',
    description:
      'O carrinho funciona, mas qualquer código pode trocar ou alterar a lista de itens e quebrar o total. Modifique a classe para proteger o estado e acrescente uma forma de criação.',
    instructions: [
      'Guarde a lista em um campo privado: depois da mudança, `Object.keys(carrinho)` deve ser uma lista vazia.',
      'Exponha os itens com um getter `itens` que devolve uma **cópia**: alterar o array lido não pode mudar o total.',
      '`adicionar(nome, preco, quantidade = 1)` lança `RangeError` se a quantidade não for um inteiro maior ou igual a 1.',
      'Crie o método estático `Carrinho.deLista(lista)`, que recebe objetos `{ nome, preco, quantidade }` e devolve um carrinho preenchido.',
      'Mantenha o getter `total`.',
    ],
    hints: [
      'Campos privados são declarados no corpo da classe (`#itens = [];`) e usados como `this.#itens`.',
      'Para devolver uma cópia: `return this.#itens.map((item) => ({ ...item }));`.',
      'Um método estático é chamado na classe, não na instância: `static deLista(lista) { const carrinho = new Carrinho(); ... return carrinho; }`.',
    ],
    starter: {
      javascript: c(`
        class Carrinho {
          constructor() {
            this.itens = [];
          }

          adicionar(nome, preco, quantidade = 1) {
            this.itens.push({ nome, preco, quantidade });
          }

          get total() {
            return this.itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
          }
        }
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'total',
        kind: 'test',
        code: c(`
          const carrinho = new Carrinho();
          carrinho.adicionar('Caderno', 20, 2);
          carrinho.adicionar('Caneta', 5);
          equal(carrinho.total, 45, 'total:');
          equal(carrinho.itens.length, 2, 'Quantidade de itens lidos:');
        `),
        description: 'O carrinho continua calculando o total',
        hint: 'Troque `this.itens` por `this.#itens` em todos os métodos.',
      },
      {
        id: 'privado',
        kind: 'test',
        code: c(`
          const carrinho = new Carrinho();
          carrinho.adicionar('Caderno', 20);
          equal(Object.keys(carrinho), [], 'Propriedades próprias visíveis:');
          carrinho.itens.push({ nome: 'Intruso', preco: 1000, quantidade: 1 });
          carrinho.itens[0].preco = 0;
          equal(carrinho.total, 20, 'total depois de alterar o array lido:');
        `),
        description: 'A lista fica privada, e a leitura devolve uma cópia',
        hint: 'Use um campo `#itens` e um getter `itens` que devolve cópias dos objetos.',
      },
      {
        id: 'quantidade',
        kind: 'test',
        code: c(`
          const carrinho = new Carrinho();
          for (const invalida of [0, -1, 1.5, '2']) {
            let erro;
            try { carrinho.adicionar('Item', 10, invalida); } catch (e) { erro = e; }
            assert(erro instanceof RangeError, 'Quantidade ' + JSON.stringify(invalida) + ' deveria lançar RangeError.');
          }
          equal(carrinho.total, 0, 'total depois das tentativas inválidas:');
        `),
        description: 'Quantidades inválidas lançam RangeError',
        hint: 'No início de `adicionar`: `if (!Number.isInteger(quantidade) || quantidade < 1) throw new RangeError(...)`.',
      },
      {
        id: 'estatico',
        kind: 'test',
        code: c(`
          assert(typeof Carrinho.deLista === 'function', 'Carrinho.deLista não existe como método estático.');
          const carrinho = Carrinho.deLista([
            { nome: 'Livro', preco: 50, quantidade: 1 },
            { nome: 'Marcador', preco: 2, quantidade: 3 },
          ]);
          assert(carrinho instanceof Carrinho, 'deLista deve devolver um Carrinho.');
          equal(carrinho.total, 56, 'total do carrinho criado:');
          assert(typeof new Carrinho().deLista === 'undefined', 'deLista deve ser estático, não um método da instância.');
        `),
        description: 'Carrinho.deLista cria um carrinho preenchido',
        hint: 'Declare `static deLista(lista)` e, dentro dele, use `adicionar` para cada objeto (assim a validação também vale).',
      },
    ],
    solution: {
      explanation: [
        'O campo `#itens` só é acessível dentro do corpo da classe: nenhum código externo consegue trocá-lo, e ele nem aparece em `Object.keys`.',
        'O getter devolve cópias. Sem isso, `carrinho.itens.push(...)` ainda alteraria o estado interno, mesmo com o campo privado.',
        '`deLista` é estático porque cria instâncias: pertence à classe, não a um carrinho específico. Ao usar `adicionar`, reaproveita a validação.',
      ],
      code: {
        javascript: c(`
          class Carrinho {
            #itens = [];

            static deLista(lista) {
              const carrinho = new Carrinho();
              for (const { nome, preco, quantidade } of lista) {
                carrinho.adicionar(nome, preco, quantidade);
              }
              return carrinho;
            }

            adicionar(nome, preco, quantidade = 1) {
              if (!Number.isInteger(quantidade) || quantidade < 1) {
                throw new RangeError("A quantidade deve ser um número inteiro maior ou igual a 1.");
              }
              this.#itens.push({ nome, preco, quantidade });
            }

            get itens() {
              return this.#itens.map((item) => ({ ...item }));
            }

            get total() {
              return this.#itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
            }
          }
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-composicao-em-vez-de-heranca',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'composicao-ou-heranca',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Notificações por vários canais',
    description:
      'A escola avisa os alunos por e-mail, por SMS ou pelos dois. A primeira versão usou herança e já precisa de uma classe para cada combinação. Reescreva com composição: um notificador que recebe os canais que deve usar.',
    instructions: [
      '`canalEmail(endereco)` devolve um objeto com `nome: "e-mail"` e `enviar(mensagem)`, que retorna `"E-mail para <endereco>: <mensagem>"`.',
      '`canalSms(numero)` devolve um objeto com `nome: "sms"` e `enviar(mensagem)`, que retorna `"SMS para <numero>: <mensagem>"`, cortando a mensagem em 160 caracteres.',
      '`criarNotificador(canais)` devolve um objeto com `enviar(mensagem)`, que chama todos os canais e devolve a lista de retornos, e `adicionarCanal(canal)`.',
      'Qualquer objeto com `enviar` deve funcionar como canal, inclusive um criado por outra pessoa.',
      'Não use `extends`.',
    ],
    hints: [
      'Pergunte "o notificador **é um** e-mail?" e "o notificador **tem** canais?". A segunda pergunta indica composição.',
      'Cada canal é uma função fábrica que devolve um objeto pequeno, com `nome` e `enviar`.',
      'O notificador guarda os canais em um array e, em `enviar`, faz `canais.map((canal) => canal.enviar(mensagem))`.',
    ],
    starter: {
      javascript: c(`
        // Primeira versão: uma classe por combinação de canais.
        class Notificador {
          enviar(mensagem) {
            return [];
          }
        }

        class NotificadorEmail extends Notificador {
          constructor(endereco) {
            super();
            this.endereco = endereco;
          }
          enviar(mensagem) {
            return ["E-mail para " + this.endereco + ": " + mensagem];
          }
        }

        class NotificadorEmailSms extends NotificadorEmail {
          constructor(endereco, numero) {
            super(endereco);
            this.numero = numero;
          }
          enviar(mensagem) {
            return [...super.enviar(mensagem), "SMS para " + this.numero + ": " + mensagem];
          }
        }

        // E um aviso só por SMS? E por push? Reescreva com composição.
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'canais',
        kind: 'test',
        code: c(`
          equal(canalEmail('ana@escola.example').nome, 'e-mail', 'Nome do canal de e-mail:');
          equal(canalEmail('ana@escola.example').enviar('Aula amanhã'), 'E-mail para ana@escola.example: Aula amanhã', 'Envio por e-mail:');
          equal(canalSms('11 99999-0000').enviar('Aula amanhã'), 'SMS para 11 99999-0000: Aula amanhã', 'Envio por SMS:');
          const longa = 'x'.repeat(200);
          equal(canalSms('1').enviar(longa), 'SMS para 1: ' + 'x'.repeat(160), 'SMS com mensagem longa:');
        `),
        description: 'Os canais de e-mail e SMS funcionam isoladamente',
        hint: 'Crie as duas fábricas. No SMS, use `mensagem.slice(0, 160)`.',
      },
      {
        id: 'combinacao',
        kind: 'test',
        code: c(`
          const notificador = criarNotificador([canalEmail('ana@escola.example'), canalSms('1')]);
          equal(notificador.enviar('Prova na sexta'), ['E-mail para ana@escola.example: Prova na sexta', 'SMS para 1: Prova na sexta'], 'Retorno de enviar:');
          equal(criarNotificador([canalSms('2')]).enviar('Oi'), ['SMS para 2: Oi'], 'Notificador só com SMS:');
          equal(criarNotificador([]).enviar('Oi'), [], 'Notificador sem canais:');
        `),
        description: 'O notificador combina qualquer conjunto de canais',
        hint: '`criarNotificador` guarda o array e, em `enviar`, devolve `canais.map((canal) => canal.enviar(mensagem))`.',
      },
      {
        id: 'novo-canal',
        kind: 'test',
        code: c(`
          const notificador = criarNotificador([canalEmail('ana@escola.example')]);
          notificador.adicionarCanal({ nome: 'push', enviar: (mensagem) => 'Push: ' + mensagem });
          equal(notificador.enviar('Nota publicada'), ['E-mail para ana@escola.example: Nota publicada', 'Push: Nota publicada'], 'Retorno com um canal novo:');
        `),
        description: 'Um canal novo entra sem criar classes',
        hint: '`adicionarCanal(canal)` só precisa fazer `canais.push(canal)`.',
      },
      {
        id: 'sem-heranca',
        kind: 'source',
        file: 'javascript',
        pattern: '\\bextends\\b',
        absent: true,
        description: 'A solução não usa herança',
        hint: 'Remova as classes da primeira versão: os comportamentos vêm dos canais que o notificador recebe.',
      },
    ],
    solution: {
      explanation: [
        'Com herança, cada combinação de canais vira uma classe nova (e-mail, e-mail + SMS, SMS + push...). O número de classes cresce com as combinações.',
        'Com composição, o notificador **tem** canais. Qualquer objeto com `enviar` serve, e as combinações são montadas na criação, sem classes novas.',
        'A herança continua adequada quando a relação "é um" é estável; aqui o comportamento varia por configuração, e a composição representa isso melhor.',
      ],
      code: {
        javascript: c(`
          function canalEmail(endereco) {
            return {
              nome: "e-mail",
              enviar: (mensagem) => "E-mail para " + endereco + ": " + mensagem,
            };
          }

          function canalSms(numero) {
            return {
              nome: "sms",
              enviar: (mensagem) => "SMS para " + numero + ": " + mensagem.slice(0, 160),
            };
          }

          function criarNotificador(canais) {
            const lista = [...canais];
            return {
              enviar: (mensagem) => lista.map((canal) => canal.enviar(mensagem)),
              adicionarCanal: (canal) => {
                lista.push(canal);
              },
            };
          }
        `),
      },
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 3: Módulos, execução assíncrona e robustez
  // ---------------------------------------------------------------------------
  {
    id: 'javascript-avancado-exportar-e-importar',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'modulos-es-import-e-export',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Qual importação falha?',
    description:
      'Exportações nomeadas e a exportação padrão são importadas de formas diferentes. Descubra qual linha impede o módulo de carregar.',
    instructions: [
      'O arquivo `formatos.js` está abaixo. Cada alternativa é uma linha de outro módulo que o importa.',
    ],
    hints: [
      'Identifique o que é exportação nomeada (`export const`) e o que é exportação padrão (`export default`).',
      'Entre chaves, o nome precisa ser exatamente o de uma exportação nomeada. A exportação padrão se chama `default`.',
    ],
    question:
      'Qual destas importações faz o navegador recusar o módulo com um SyntaxError antes de executar qualquer linha?',
    code: {
      language: 'javascript',
      code: c(`
        // formatos.js
        export const moeda = (valor) => "R$ " + valor.toFixed(2);

        export default function data(d) {
          return d.toISOString().slice(0, 10);
        }
      `),
    },
    options: [
      {
        id: 'a',
        text: 'import data, { moeda } from "./formatos.js";',
        feedback:
          'Válida: o nome antes da vírgula recebe a exportação padrão (qualquer nome serve), e `moeda` vem entre chaves.',
      },
      {
        id: 'b',
        text: 'import { data } from "./formatos.js";',
        feedback:
          'Correto: esta falha. `data` é o nome interno da função, mas ela foi exportada como `default`. O erro é "does not provide an export named \'data\'", detectado na ligação dos módulos, antes da execução.',
      },
      {
        id: 'c',
        text: 'import { default as data } from "./formatos.js";',
        feedback: 'Válida: é a forma explícita de importar a exportação padrão com um nome.',
      },
      {
        id: 'd',
        text: 'import * as formatos from "./formatos.js";',
        feedback: 'Válida: cria um objeto de namespace com `formatos.moeda` e `formatos.default`.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Importações nomeadas exigem o nome exato da exportação. A exportação padrão é registrada com o nome `default`.',
        'Como as importações são estáticas, o navegador confere todas antes de executar: um nome inexistente é um SyntaxError de carregamento, não um `undefined` em tempo de execução.',
      ],
    },
  },
  {
    id: 'javascript-avancado-dependencias-circulares',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'organizacao-de-pastas-e-responsabilidades',
    type: 'multiple-choice',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Um ciclo entre módulos',
    description:
      "Ao abrir a loja, o console mostra `ReferenceError: Cannot access 'formatarPreco' before initialization`. Diagnostique o ciclo e escolha a melhor correção.",
    instructions: ['O ponto de entrada é `main.js`. Analise os três módulos.'],
    hints: [
      'Desenhe as setas de importação: quem importa quem? Existe um caminho que volta ao início?',
      'Em um ciclo, um dos módulos executa antes do outro terminar. Qual módulo executa primeiro, e o que ele usa no nível superior?',
      'A melhor correção faz as dependências seguirem uma direção só, sem esconder o ciclo.',
    ],
    question: 'Qual mudança resolve o problema da forma mais sustentável?',
    code: {
      language: 'javascript',
      code: c(`
        // main.js
        import { mostrarCarrinho } from "./interface.js";
        mostrarCarrinho();

        // interface.js
        import { carrinho } from "./carrinho.js";
        export const formatarPreco = (centavos) => "R$ " + (centavos / 100).toFixed(2);
        export function mostrarCarrinho() {
          console.log(carrinho.resumo);
        }

        // carrinho.js
        import { formatarPreco } from "./interface.js";
        export const carrinho = { itens: [], resumo: "Total: " + formatarPreco(0) };
      `),
    },
    options: [
      {
        id: 'a',
        text: 'Trocar `export const formatarPreco = ...` por uma declaração `function formatarPreco`',
        feedback:
          'Funciona neste caso, porque declarações de função são içadas, mas só esconde o ciclo. A próxima constante usada no nível superior quebra de novo.',
      },
      {
        id: 'b',
        text: 'Mover `formatarPreco` para um módulo `formatos.js`, sem importações, e fazer `interface.js` e `carrinho.js` importarem dele',
        feedback:
          'Correto. A formatação é uma utilidade e não pertence à interface. Com ela em um módulo próprio, as setas seguem uma direção só (interface → carrinho → formatos) e o ciclo deixa de existir.',
      },
      {
        id: 'c',
        text: 'Importar `carrinho.js` antes de `interface.js` em `main.js`',
        feedback:
          'Muda a ordem de avaliação, mas o ciclo continua: agora `interface.js` executa primeiro, e qualquer uso de `carrinho` no seu nível superior quebraria. A correção depende de um detalhe frágil.',
      },
      {
        id: 'd',
        text: 'Juntar os três arquivos em um só',
        feedback:
          'Elimina o erro, mas desfaz a organização por responsabilidades. O problema é a direção das dependências, não a quantidade de arquivos.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'O ciclo é `interface.js` → `carrinho.js` → `interface.js`. Como `main.js` importa `interface.js`, a dependência `carrinho.js` é avaliada primeiro e usa `formatarPreco`, que ainda está na zona morta temporal.',
        'Utilitários puros (formatação, cálculos) devem ficar em módulos sem dependências, na base do grafo. Assim as camadas de cima importam as de baixo, nunca o contrário.',
      ],
    },
  },
  {
    id: 'javascript-avancado-versoes-semanticas',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'gerenciamento-de-pacotes-com-npm',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Intervalos de versão no package.json',
    description:
      'Interprete os intervalos de versão semântica e o papel do lockfile. Para cada afirmação, indique se é verdadeira ou falsa.',
    instructions: ['Considere o comportamento do npm descrito na aula.'],
    hints: [
      'Na versão semântica, `MAIOR.MENOR.CORREÇÃO`: só a mudança de MAIOR pode quebrar a API.',
      '`^` aceita menores e correções; `~` aceita só correções; antes da 1.0.0, o `^` também trava a versão menor.',
    ],
    statements: [
      {
        id: 'caret',
        text: 'O intervalo `^1.4.2` aceita a versão `1.9.0`.',
        answer: true,
        justification:
          '`^1.4.2` significa `>= 1.4.2` e `< 2.0.0`: aceita versões menores e correções novas.',
        hint: 'O `^` permite mudanças que não alteram a versão maior.',
      },
      {
        id: 'caret-maior',
        text: 'O intervalo `^1.4.2` aceita a versão `2.0.0`.',
        answer: false,
        justification:
          'Mudar a versão maior indica quebra de compatibilidade, e o `^` nunca a aceita a partir da 1.0.0.',
        hint: 'Qual é o limite superior do `^` quando a versão maior é 1?',
      },
      {
        id: 'til',
        text: 'O intervalo `~1.4.2` aceita a versão `1.5.0`.',
        answer: false,
        justification: '`~1.4.2` significa `>= 1.4.2` e `< 1.5.0`: aceita apenas correções.',
        hint: 'O `~` é mais restrito que o `^`.',
      },
      {
        id: 'zero',
        text: 'O intervalo `^0.3.1` aceita a versão `0.4.0`.',
        answer: false,
        justification:
          'Antes da 1.0.0, a API é considerada instável, e o `^` trava a versão menor: `^0.3.1` vai até `< 0.4.0`.',
        hint: 'Lembre a regra especial para versões que começam com 0.',
      },
      {
        id: 'lockfile',
        text: 'O `npm ci` instala exatamente as versões registradas no `package-lock.json` e falha se ele estiver em desacordo com o `package.json`.',
        answer: true,
        justification:
          'Por isso `npm ci` é o comando de servidores de integração contínua: a instalação é reproduzível e não atualiza o lockfile.',
        hint: 'Qual é a diferença entre `npm install` e `npm ci`?',
      },
    ],
    solution: {
      explanation: [
        'Intervalos no `package.json` dizem quais versões são aceitáveis; o `package-lock.json` diz qual versão foi de fato instalada.',
        'Versionar o lockfile e usar `npm ci` em automações garante que todos executem o mesmo código.',
      ],
    },
  },
  {
    id: 'javascript-avancado-ordem-com-raf',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'o-event-loop-pilha-tarefas-e-microtarefas',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'Microtarefas, tarefas e quadros',
    description:
      'Preveja a ordem das mensagens considerando o que o event loop garante e o que ele não garante.',
    instructions: ['Analise o código e escolha a descrição correta da saída.'],
    hints: [
      'Primeiro roda todo o código síncrono. Depois, a fila de microtarefas é esvaziada, na ordem em que foram agendadas.',
      '`setTimeout` agenda uma tarefa; `requestAnimationFrame` roda na etapa de renderização, quando o navegador decide desenhar um quadro.',
    ],
    question: 'Qual descrição da saída está correta?',
    code: {
      language: 'javascript',
      code: c(`
        console.log("A");
        setTimeout(() => console.log("B"), 0);
        requestAnimationFrame(() => console.log("C"));
        Promise.resolve().then(() => console.log("D"));
        queueMicrotask(() => console.log("E"));
        console.log("F");
      `),
    },
    options: [
      {
        id: 'a',
        text: 'Sempre A, F, D, E, B, C',
        feedback:
          'O início está certo, mas a posição de C em relação a B não é garantida: depende de quando o navegador vai desenhar o próximo quadro.',
      },
      {
        id: 'b',
        text: 'A, F, D, E e depois B e C, em uma ordem que pode variar',
        feedback:
          'Correto. Síncronos primeiro (A, F); depois as microtarefas na ordem de agendamento (D, E). B é uma tarefa e C roda antes do próximo quadro; qual vem antes depende do momento da renderização.',
      },
      {
        id: 'c',
        text: 'A, F, E, D, B, C',
        feedback:
          'A fila de microtarefas segue a ordem de agendamento: o `then` de D foi agendado antes do `queueMicrotask` de E.',
      },
      {
        id: 'd',
        text: 'A, B, C, D, E, F',
        feedback:
          'Nenhum callback interrompe o código síncrono: F é exibido antes de qualquer callback.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Ordem garantida: código síncrono, depois todas as microtarefas (promises e `queueMicrotask`), na ordem em que foram agendadas.',
        'Entre a próxima tarefa (`setTimeout`) e os callbacks de `requestAnimationFrame` não há ordem fixa: a renderização acontece quando o navegador decide desenhar.',
        'Código que depende dessa ordem é frágil. Para atualizar a tela, use `requestAnimationFrame`; para continuar depois de uma operação, encadeie promises.',
      ],
    },
  },
  {
    id: 'javascript-avancado-erros-de-dominio',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'tratamento-avancado-de-erros',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'dificil',
    title: 'Erros de domínio com causa',
    description:
      'Uma inscrição chega como texto JSON. Construa um erro próprio para problemas de validação, preserve a causa original e trate apenas os erros esperados.',
    instructions: [
      'Crie a classe `ErroDeValidacao`, que herda de `Error`, tem `name` igual a `"ErroDeValidacao"` e uma propriedade `campo`. O construtor recebe `(campo, mensagem, opcoes)` e repassa `opcoes` ao `Error`.',
      '`validarInscricao(dados)` devolve `{ nome, idade }` com o nome sem espaços nas pontas. Lança `ErroDeValidacao` no campo `"nome"` se o nome estiver vazio, e no campo `"idade"` se a idade não for um inteiro maior ou igual a 16.',
      '`processarInscricao(texto)` converte o JSON e valida. Se o JSON for inválido, lança `ErroDeValidacao` no campo `"json"`, com o erro original em `cause`.',
      '`mensagemParaUsuario(funcao)` executa `funcao`. Devolve `"ok"` se der certo, a mensagem do erro se for um `ErroDeValidacao`, e relança qualquer outro erro.',
    ],
    hints: [
      'Na classe: `constructor(campo, mensagem, opcoes) { super(mensagem, opcoes); this.name = "ErroDeValidacao"; this.campo = campo; }`.',
      'Em `processarInscricao`, envolva só o `JSON.parse` em `try...catch` e lance `new ErroDeValidacao("json", "...", { cause: erro })`.',
      'Em `mensagemParaUsuario`, use `if (erro instanceof ErroDeValidacao) return erro.message;` e `throw erro;` no restante.',
    ],
    starter: {
      javascript:
        '// Crie ErroDeValidacao, validarInscricao, processarInscricao e mensagemParaUsuario\n',
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'classe',
        kind: 'test',
        code: c(`
          const erro = new ErroDeValidacao('nome', 'Informe o nome.');
          assert(erro instanceof Error, 'ErroDeValidacao deve herdar de Error.');
          equal([erro.name, erro.campo, erro.message], ['ErroDeValidacao', 'nome', 'Informe o nome.'], 'name, campo e message:');
        `),
        description: 'ErroDeValidacao herda de Error e informa o campo',
        hint: 'Chame `super(mensagem, opcoes)` e defina `this.name` e `this.campo`.',
      },
      {
        id: 'validar',
        kind: 'test',
        code: c(`
          equal(validarInscricao({ nome: '  Ana ', idade: 17 }), { nome: 'Ana', idade: 17 }, 'Inscrição válida:');
          const campoDoErro = (dados) => {
            try { validarInscricao(dados); } catch (e) { return e instanceof ErroDeValidacao ? e.campo : 'outro erro: ' + e.name; }
            return 'nenhum erro';
          };
          equal(campoDoErro({ nome: '   ', idade: 20 }), 'nome', 'Nome vazio:');
          equal(campoDoErro({ nome: 'Bia', idade: 15 }), 'idade', 'Idade 15:');
          equal(campoDoErro({ nome: 'Bia', idade: '18' }), 'idade', 'Idade como texto:');
        `),
        description: 'validarInscricao lança erros de domínio com o campo correto',
        hint: 'Use `typeof dados.nome !== "string" || dados.nome.trim() === ""` e `!Number.isInteger(dados.idade) || dados.idade < 16`.',
      },
      {
        id: 'causa',
        kind: 'test',
        code: c(`
          let erro;
          try { processarInscricao('{"nome": "Ana"'); } catch (e) { erro = e; }
          assert(erro instanceof ErroDeValidacao, 'JSON inválido deveria gerar ErroDeValidacao.');
          equal(erro.campo, 'json', 'Campo do erro:');
          assert(erro.cause instanceof SyntaxError, 'A causa original (SyntaxError) não foi preservada em cause.');
          equal(processarInscricao('{"nome": "Ana", "idade": 30}'), { nome: 'Ana', idade: 30 }, 'JSON válido:');
        `),
        description: 'JSON inválido vira erro de domínio, com a causa preservada',
        hint: 'Passe `{ cause: erro }` como terceiro argumento e repasse esse objeto ao `super`.',
      },
      {
        id: 'relancar',
        kind: 'test',
        code: c(`
          equal(mensagemParaUsuario(() => processarInscricao('{"nome": "Ana", "idade": 30}')), 'ok', 'Sem erro:');
          equal(mensagemParaUsuario(() => validarInscricao({ nome: 'Bia', idade: 10 })).length > 0, true, 'Erro de validação vira mensagem:');
          let erro;
          try { mensagemParaUsuario(() => null.nome); } catch (e) { erro = e; }
          assert(erro instanceof TypeError, 'Um TypeError (defeito do programa) deveria ser relançado, não escondido.');
        `),
        description: 'Só erros esperados viram mensagem; os demais são relançados',
        hint: 'Teste o tipo com `instanceof ErroDeValidacao`; se não for, `throw erro;`.',
      },
    ],
    solution: {
      explanation: [
        'Uma classe de erro própria permite distinguir problemas esperados (dados inválidos) de defeitos do programa (um `TypeError`). Só os primeiros devem virar mensagem para a pessoa usuária.',
        '`cause` preserva o erro original: quem depura vê a mensagem de domínio e, junto, a falha técnica que a provocou.',
        'Capturar tudo e esconder o erro dificulta encontrar defeitos. Relançar o que não se sabe tratar mantém o problema visível.',
      ],
      code: {
        javascript: c(`
          class ErroDeValidacao extends Error {
            constructor(campo, mensagem, opcoes) {
              super(mensagem, opcoes);
              this.name = "ErroDeValidacao";
              this.campo = campo;
            }
          }

          function validarInscricao(dados) {
            if (typeof dados.nome !== "string" || dados.nome.trim() === "") {
              throw new ErroDeValidacao("nome", "Informe o nome.");
            }
            if (!Number.isInteger(dados.idade) || dados.idade < 16) {
              throw new ErroDeValidacao("idade", "A idade mínima é 16 anos.");
            }
            return { nome: dados.nome.trim(), idade: dados.idade };
          }

          function processarInscricao(texto) {
            let dados;
            try {
              dados = JSON.parse(texto);
            } catch (erro) {
              throw new ErroDeValidacao("json", "Os dados da inscrição não estão em JSON válido.", { cause: erro });
            }
            return validarInscricao(dados);
          }

          function mensagemParaUsuario(funcao) {
            try {
              funcao();
              return "ok";
            } catch (erro) {
              if (erro instanceof ErroDeValidacao) return erro.message;
              throw erro;
            }
          }
        `),
      },
    },
  },
];
