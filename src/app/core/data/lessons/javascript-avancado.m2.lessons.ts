import { CourseLessonContent } from '../../models/lesson-content.model';
import { js, MDN, text } from './helpers';

// JavaScript Avançado — Módulo 2: Protótipos e classes

const REF = `${MDN}/Web/JavaScript/Reference`;

export const MODULE_2: CourseLessonContent = {
  'cadeia-de-prototipos': {
    introduction: [
      'Um array recém-criado não tem uma propriedade chamada `map`, e mesmo assim `[1, 2].map(...)` funciona. Um texto não tem `toUpperCase`, e mesmo assim `"oi".toUpperCase()` funciona. Essas propriedades vêm de outro objeto, ligado ao primeiro: o **protótipo**. O modelo de objetos do JavaScript é baseado nessa ligação, e não em cópias de classes, como em Java ou C#.',
      'Entender a cadeia de protótipos explica o que acontece por trás das classes (aulas seguintes), por que `for...in` mostra propriedades "estranhas", por que um array guardado em um protótipo é compartilhado por todos os objetos e como um JSON malicioso pode alterar todos os objetos de uma aplicação, a chamada **poluição de protótipo**.',
    ],
    objectives: [
      'Rastrear a busca de uma propriedade pela cadeia de protótipos até encontrá-la ou chegar a `null`',
      'Diferenciar propriedades próprias e herdadas com `Object.hasOwn`, o operador `in` e `Object.keys`',
      'Explicar a relação entre funções construtoras, a propriedade `prototype` e o protótipo interno de cada objeto',
      'Analisar os riscos de alterar protótipos nativos e de mesclar dados externos sem filtrar chaves especiais',
    ],
    priorKnowledge: [
      'Objetos, propriedades e métodos (JavaScript Intermediário, aula 1.4).',
      'O valor de `this` em chamadas de método e com `new` (aula 1.4).',
      'Leitura de dados externos com `JSON.parse` (JavaScript Básico, aula 5.6).',
    ],
    body: [
      { type: 'heading', text: 'Todo objeto aponta para outro objeto' },
      {
        type: 'paragraph',
        text: 'Cada objeto tem uma ligação interna, chamada `[[Prototype]]` na especificação, para outro objeto ou para `null`. Essa ligação é lida com `Object.getPrototypeOf(obj)`. Seguindo as ligações, forma-se uma **cadeia** que sempre termina em `null`.',
      },
      {
        type: 'code',
        sample: js(`
          const notas = [7, 9];

          console.log(Object.getPrototypeOf(notas) === Array.prototype);            // true
          console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // true
          console.log(Object.getPrototypeOf(Object.prototype));                     // null
        `),
        explanation: [
          'Cadeia de `notas`: `notas` → `Array.prototype` → `Object.prototype` → `null`.',
          '`map`, `filter` e `push` moram em `Array.prototype`; `hasOwnProperty` e `toString`, em `Object.prototype`.',
          'Os milhares de arrays de uma aplicação compartilham os **mesmos** métodos: nenhum deles guarda uma cópia.',
        ],
      },
      { type: 'heading', text: 'A busca de propriedades' },
      {
        type: 'paragraph',
        text: 'Ao ler `obj.nome`, o motor procura `nome` nas propriedades **próprias** de `obj`. Se não encontrar, procura no protótipo, depois no protótipo do protótipo, até chegar a `null`; nesse caso, o resultado é `undefined`. `Object.create(proto)` cria um objeto com o protótipo escolhido e permite observar a busca sem classes:',
      },
      {
        type: 'code',
        sample: js(`
          const veiculo = {
            rodas: 4,
            descrever() {
              return this.modelo + ' com ' + this.rodas + ' rodas';
            },
          };

          const moto = Object.create(veiculo);
          moto.modelo = 'Moto X';
          moto.rodas = 2;

          console.log(moto.descrever());          // 'Moto X com 2 rodas'
          console.log(Object.hasOwn(moto, 'rodas'));     // true
          console.log(Object.hasOwn(moto, 'descrever')); // false: está no protótipo
          console.log('descrever' in moto);       // true: in considera a cadeia
          console.log(Object.keys(moto));         // ['modelo', 'rodas']
        `),
        explanation: [
          '`descrever` foi encontrado em `veiculo`, mas `this` continua sendo `moto`: a regra da chamada como método (aula 1.4) vale para métodos herdados.',
          '`moto.rodas = 2` criou uma propriedade própria que **sombreia** a do protótipo, como acontece com variáveis em escopos.',
          '`Object.hasOwn` e `Object.keys` só consideram propriedades próprias; `in` e `for...in` percorrem a cadeia.',
        ],
      },
      { type: 'heading', text: 'Leitura sobe a cadeia; escrita não' },
      {
        type: 'code',
        sample: js(`
          const modelo = { visitas: 0, tags: [] };
          const a = Object.create(modelo);
          const b = Object.create(modelo);

          a.visitas++;              // lê 0 do protótipo e cria a.visitas = 1
          console.log(a.visitas, b.visitas, modelo.visitas); // 1 0 0

          a.tags.push('novo');      // lê o array do protótipo e o ALTERA
          console.log(b.tags);      // ['novo']: o array é compartilhado
        `),
        explanation: [
          'Atribuir a uma propriedade (`a.visitas = ...`) sempre cria ou altera a propriedade **própria**. O protótipo não muda.',
          'Já `a.tags.push(...)` não é uma atribuição a `a`: é a leitura de `tags` (encontrada no protótipo) seguida de uma alteração **do array**, que é o mesmo para todos.',
          'Regra prática: protótipos guardam métodos e valores imutáveis; dados mutáveis pertencem a cada objeto, criados no construtor.',
        ],
      },
      { type: 'heading', text: 'Funções construtoras e a propriedade `prototype`' },
      {
        type: 'code',
        sample: js(`
          function Conta(titular) {
            this.titular = titular;
            this.saldo = 0;
          }
          Conta.prototype.depositar = function (valor) {
            this.saldo += valor;
          };

          const ana = new Conta('Ana');
          const bia = new Conta('Bia');
          ana.depositar(50);

          console.log(Object.getPrototypeOf(ana) === Conta.prototype); // true
          console.log(ana.depositar === bia.depositar);                // true
          console.log(ana.saldo, bia.saldo);                           // 50 0
        `),
        explanation: [
          'Toda função comum tem uma propriedade chamada `prototype`, um objeto comum. **Não** é o protótipo da função: é o objeto que será o protótipo das instâncias criadas com `new`.',
          '`new Conta("Ana")` cria um objeto vazio cujo `[[Prototype]]` é `Conta.prototype`, executa `Conta` com esse objeto como `this` e o devolve.',
          'Dados (`titular`, `saldo`) ficam em cada instância; o método fica uma vez só, no protótipo. As classes da próxima aula produzem exatamente essa estrutura.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: '`__proto__` e `Object.setPrototypeOf`',
        text: 'A propriedade `__proto__` existe por compatibilidade com código antigo; use `Object.getPrototypeOf` para ler o protótipo. Trocar o protótipo de um objeto que já existe (`Object.setPrototypeOf`) é desaconselhado pela MDN por ser uma operação lenta nos motores atuais: defina o protótipo na criação, com `Object.create` ou `new`.',
      },
      { type: 'heading', text: 'Segurança: poluição de protótipo' },
      {
        type: 'paragraph',
        text: 'Como todos os objetos comuns herdam de `Object.prototype`, alterar esse objeto altera o comportamento da aplicação inteira. Uma função ingênua que mescla dados recebidos de fora (configurações, JSON de uma API, parâmetros de URL) pode fazer exatamente isso quando os dados trazem a chave `__proto__`:',
      },
      {
        type: 'code',
        sample: js(`
          function mesclar(destino, origem) {
            for (const chave in origem) {
              const valor = origem[chave];
              if (typeof valor === 'object' && valor !== null) {
                destino[chave] ??= {};
                mesclar(destino[chave], valor);
              } else {
                destino[chave] = valor;
              }
            }
            return destino;
          }

          const recebido = JSON.parse('{"__proto__": {"ehAdmin": true}}');
          mesclar({}, recebido);

          const usuarioQualquer = {};
          console.log(usuarioQualquer.ehAdmin); // true: Object.prototype foi alterado
        `),
        explanation: [
          '`JSON.parse` cria uma propriedade **própria** chamada `"__proto__"`. Na mesclagem, `destino["__proto__"]` devolve o protótipo do destino, que é `Object.prototype`, e a recursão escreve `ehAdmin` nele.',
          'Uma verificação como `if (usuario.ehAdmin)` passa a ser verdadeira para todos os objetos: é uma falha de segurança real, catalogada como *prototype pollution*.',
          'Defesas: ignorar as chaves `__proto__`, `constructor` e `prototype`; mesclar apenas as chaves esperadas; usar objetos sem protótipo (`Object.create(null)`) ou `Map` para dicionários com chaves vindas de fora.',
        ],
      },
      {
        type: 'comparison',
        title: 'Formatando preços em toda a aplicação',
        text: 'A tentação é "ensinar" um método novo a todos os números. As três versões exibem `R$ 10,00`; a diferença está no que cada uma afeta.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              Number.prototype.emReais = function () {
                return 'R$ ' + this.toFixed(2).replace('.', ',');
              };

              console.log((10).emReais()); // 'R$ 10,00'
            `),
            comment:
              'Alterar um protótipo nativo afeta todo o código da página, inclusive bibliotecas, e pode colidir com métodos que a linguagem venha a criar. Já aconteceu: o método de arrays planejado como `flatten` foi renomeado para `flat` porque uma biblioteca antiga já tinha alterado `Array.prototype` com esse nome.',
          },
          {
            verdict: 'correta',
            sample: js(`
              function emReais(valor) {
                return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
                  .format(valor);
              }

              console.log(emReais(10)); // 'R$ 10,00'
            `),
            comment:
              'Uma função comum não altera nenhum protótipo e usa a formatação correta da localidade. Mas cria um novo formatador a cada chamada, um custo desnecessário em listas grandes.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const formatoReais = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              });

              const emReais = (valor) => formatoReais.format(valor);

              console.log(emReais(10)); // 'R$ 10,00'
            `),
            comment:
              'O formatador é criado uma vez e reaproveitado pelo closure, nenhum objeto nativo é alterado e a função pode ser exportada de um módulo (módulo 3) e testada isoladamente.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Rastreando uma cadeia de três níveis',
        text: 'Use o console do navegador ou o laboratório. Antes de executar cada `console.log`, escreva a previsão.',
        steps: [
          'Execute o código e preveja o resultado de cada linha marcada com `?`.',
          'Use `console.dir(gerente)` no console do DevTools e expanda `[[Prototype]]` até chegar a `Object.prototype`.',
          'Acrescente `gerente.projetos.push("Site")` e explique por que `estagiario.projetos` muda.',
          'Corrija a criação dos objetos para que cada um tenha o próprio array de projetos.',
        ],
        sample: js(`
          const pessoa = { projetos: [], apresentar() { return 'Sou ' + this.nome; } };
          const funcionario = Object.create(pessoa);
          funcionario.empresa = 'DevMaster';
          const gerente = Object.create(funcionario);
          gerente.nome = 'Clara';
          const estagiario = Object.create(funcionario);
          estagiario.nome = 'Davi';

          console.log(gerente.apresentar());              // ?
          console.log(gerente.empresa);                   // ?
          console.log(Object.hasOwn(gerente, 'empresa')); // ?
          console.log(Object.keys(gerente));              // ?
        `),
        expected:
          '`Sou Clara` (método de `pessoa`, com `this` igual a `gerente`); `DevMaster` (encontrado em `funcionario`); `false` (é herdado); `["nome"]` (só a propriedade própria). O `push` altera o único array, que mora em `pessoa`, por isso aparece para todos. A correção é criar `projetos` em cada objeto (`gerente.projetos = []`), ou, melhor, usar um construtor que inicialize os dados de cada instância.',
        hint: 'Para cada propriedade, pergunte: ela foi atribuída diretamente neste objeto? Se não, suba um nível na cadeia.',
      },
    ],
    mistakes: [
      {
        title: 'Confundir `prototype` com o protótipo do objeto',
        description:
          '`Conta.prototype` é o objeto que será protótipo das instâncias de `Conta`. O protótipo da função `Conta` é outro objeto (`Function.prototype`). Para o protótipo de um objeto, use sempre `Object.getPrototypeOf`.',
      },
      {
        title: 'Guardar dados mutáveis no protótipo',
        description:
          'Arrays e objetos no protótipo são compartilhados por todas as instâncias: alterar um altera todos. Inicialize dados no construtor.',
      },
      {
        title: 'Percorrer com `for...in` sem perceber a herança',
        description:
          '`for...in` inclui propriedades enumeráveis herdadas. Para as próprias, use `Object.keys`, `Object.entries` ou `Object.hasOwn` dentro do laço.',
      },
      {
        title: 'Mesclar dados externos sem filtrar chaves',
        description:
          'Funções de mesclagem recursiva que aceitam qualquer chave permitem poluição de protótipo. Filtre `__proto__`, `constructor` e `prototype` ou copie apenas as chaves esperadas.',
      },
    ],
    reflection: [
      {
        question: 'Por que `a.visitas++` não altera o protótipo, mas `a.tags.push(...)` altera?',
        answer:
          'Porque `a.visitas++` é uma atribuição a `a` e cria uma propriedade própria. Já `a.tags.push(...)` só lê `tags`, encontrada no protótipo, e altera o array encontrado, que é o mesmo objeto para todas as instâncias.',
      },
      {
        question:
          'Que vantagem de memória o modelo de protótipos oferece em comparação com copiar os métodos para cada objeto?',
        answer:
          'Os métodos existem uma única vez, no protótipo, e são encontrados pela busca na cadeia. Mil instâncias compartilham as mesmas funções, em vez de guardar mil cópias de cada método.',
      },
      {
        question:
          'Por que a poluição de protótipo é um problema de segurança, e não só um defeito?',
        answer:
          'Porque um dado vindo de fora passa a alterar o comportamento de todos os objetos da aplicação, inclusive verificações de permissão como `if (usuario.ehAdmin)`. Quem controla o dado controla uma parte da lógica do programa.',
      },
    ],
    summary: [
      'Todo objeto tem um protótipo, e a cadeia de protótipos termina em `null`.',
      'A leitura de uma propriedade sobe a cadeia; a atribuição sempre cria ou altera uma propriedade própria.',
      '`Object.hasOwn` e `Object.keys` consideram só propriedades próprias; `in` e `for...in`, a cadeia inteira.',
      'Com `new`, o protótipo da instância é o objeto `prototype` da função construtora, onde ficam os métodos compartilhados.',
      'Protótipos nativos não devem ser alterados, e dados externos não podem escrever em `__proto__`.',
    ],
    glossary: [
      {
        term: 'Protótipo',
        definition: 'Objeto ao qual outro objeto está ligado e do qual herda propriedades.',
      },
      {
        term: 'Cadeia de protótipos',
        definition: 'Sequência de protótipos percorrida na busca de uma propriedade, até `null`.',
      },
      {
        term: 'Propriedade própria',
        definition: 'Propriedade definida diretamente no objeto, e não herdada.',
      },
      {
        term: 'Propriedade `prototype`',
        definition:
          'Propriedade de uma função construtora com o objeto que será protótipo das instâncias.',
      },
      {
        term: 'Poluição de protótipo',
        definition:
          'Falha de segurança em que dados externos alteram `Object.prototype` ou outro protótipo compartilhado.',
      },
    ],
    nextStep:
      'A sintaxe de classes produz essa mesma estrutura com menos código e com regras mais seguras. A próxima aula usa classes para modelar entidades com validação.',
    selfCheck: [
      {
        question: 'Onde termina a cadeia de protótipos de um objeto literal comum?',
        answer: 'Em `Object.prototype`, cujo protótipo é `null`.',
      },
      {
        question: 'O que `Object.hasOwn(obj, "x")` devolve se `x` existe apenas no protótipo?',
        answer: '`false`.',
      },
      {
        question: 'Por que é arriscado mesclar um JSON externo em um objeto sem filtrar chaves?',
        answer:
          'Porque a chave `__proto__` pode fazer a mesclagem escrever em `Object.prototype`, alterando todos os objetos.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Inheritance and the prototype chain',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain`,
      },
      {
        title: 'Object.getPrototypeOf()',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Object/getPrototypeOf`,
      },
      {
        title: 'Object.hasOwn()',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Object/hasOwn`,
      },
      {
        title: '#SmooshGate FAQ (por que flatten virou flat)',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/blog/smooshgate',
      },
    ],
  },

  'classes-e-construtores': {
    introduction: [
      'Em uma aplicação de vendas, um produto com preço negativo ou sem nome não deveria existir. Quando os dados circulam como objetos literais montados em vários lugares, cada parte do código precisa lembrar de validar, e alguma esquece. **Classes** concentram em um único lugar a criação, as regras e as operações de uma entidade.',
      'Classes em JavaScript são construídas sobre os protótipos da aula anterior, mas não são apenas outra forma de escrever a mesma coisa: elas exigem `new`, executam em modo estrito e têm regras próprias de inicialização. Nesta aula você vai modelar entidades que garantem as próprias regras (invariantes) desde a criação.',
    ],
    objectives: [
      'Modelar entidades com classes, construtores, métodos e campos públicos',
      'Garantir as invariantes de uma entidade validando os dados no construtor',
      'Implementar getters e setters para valores derivados e atribuições validadas',
      'Comparar classes e funções construtoras quanto à estrutura gerada e às regras de execução',
    ],
    priorKnowledge: [
      'Cadeia de protótipos e funções construtoras (aula 2.1).',
      'Regras do `this`, inclusive com `new` (aula 1.4).',
      'Lançamento de erros com `throw` e `try...catch` (JavaScript Básico, aula 5.6).',
    ],
    body: [
      { type: 'heading', text: 'A mesma estrutura, outra sintaxe' },
      {
        type: 'code',
        sample: js(`
          class Produto {
            constructor(nome, preco) {
              this.nome = nome;
              this.preco = preco;
            }

            aplicarDesconto(percentual) {
              this.preco -= (this.preco * percentual) / 100;
            }
          }

          const caderno = new Produto('Caderno', 30);
          console.log(typeof Produto);                                    // 'function'
          console.log(Object.getPrototypeOf(caderno) === Produto.prototype); // true
          console.log(Object.hasOwn(caderno, 'aplicarDesconto'));         // false
        `),
        explanation: [
          '`class Produto` cria uma função construtora; os métodos vão para `Produto.prototype`, como na aula anterior.',
          '`constructor` é executado por `new` com o novo objeto como `this`: é onde cada instância recebe os próprios dados.',
        ],
      },
      { type: 'heading', text: 'Diferenças que importam' },
      {
        type: 'list',
        items: [
          '**`new` é obrigatório**: `Produto("x", 1)` lança `TypeError`. Uma função construtora chamada sem `new` executaria com `this` errado, em silêncio.',
          '**Modo estrito**: o corpo da classe sempre executa em modo estrito, então atribuir a variáveis não declaradas gera erro.',
          '**Métodos não enumeráveis**: não aparecem em `for...in`, ao contrário dos métodos atribuídos a `Conta.prototype` à mão.',
          '**Zona morta temporal**: como `let`, uma declaração `class` não pode ser usada antes da linha em que aparece (aula 1.1).',
        ],
      },
      { type: 'heading', text: 'Invariantes: a entidade nasce válida' },
      {
        type: 'paragraph',
        text: 'Uma **invariante** é uma regra que vale durante toda a vida do objeto, como "o preço é um número maior ou igual a zero". Se o construtor recusa dados inválidos, nenhum outro trecho do código precisa repetir a validação: qualquer `Produto` existente já é válido.',
      },
      {
        type: 'code',
        sample: js(`
          class Produto {
            constructor(nome, preco) {
              if (typeof nome !== 'string' || nome.trim() === '') {
                throw new TypeError('O nome do produto é obrigatório.');
              }
              if (!Number.isFinite(preco) || preco < 0) {
                throw new RangeError('O preço deve ser um número maior ou igual a zero.');
              }
              this.nome = nome.trim();
              this.preco = preco;
            }
          }

          try {
            new Produto('Mochila', -10);
          } catch (erro) {
            console.log(erro.name + ': ' + erro.message);
            // 'RangeError: O preço deve ser um número maior ou igual a zero.'
          }
        `),
        explanation: [
          '`TypeError` indica um valor do tipo errado; `RangeError`, um valor fora do intervalo permitido. Usar o tipo certo ajuda quem trata o erro.',
          '`Number.isFinite` recusa textos, `NaN` e `Infinity` de uma vez, sem converter o valor.',
          'O objeto nunca chega a existir em estado inválido: a exceção interrompe o `new`.',
        ],
      },
      { type: 'heading', text: 'Getters e setters' },
      {
        type: 'code',
        sample: js(`
          class ItemDoCarrinho {
            constructor(produto, quantidade) {
              this.produto = produto;
              this.quantidade = quantidade;
            }

            get subtotal() {
              return this.produto.preco * this.quantidade;
            }

            get quantidade() {
              return this._quantidade;
            }

            set quantidade(valor) {
              if (!Number.isInteger(valor) || valor < 1) {
                throw new RangeError('A quantidade deve ser um inteiro positivo.');
              }
              this._quantidade = valor;
            }
          }

          const item = new ItemDoCarrinho({ nome: 'Caneta', preco: 3 }, 4);
          console.log(item.subtotal); // 12: lido como propriedade, calculado na hora
          item.quantidade = 2;        // passa pelo setter
          console.log(item.subtotal); // 6
        `),
        explanation: [
          'Um **getter** é lido como propriedade (`item.subtotal`, sem parênteses), mas é calculado a cada leitura. Valores derivados nunca ficam desatualizados.',
          'Um **setter** intercepta a atribuição. Como o construtor também usa `this.quantidade = ...`, a validação vale na criação e em toda alteração posterior.',
          'O valor real fica em `_quantidade`. O sublinhado é só uma convenção: qualquer código ainda pode alterá-lo. A aula 2.4 resolve isso com campos privados.',
        ],
      },
      { type: 'heading', text: 'Campos públicos' },
      {
        type: 'code',
        sample: js(`
          class Pedido {
            itens = [];
            status = 'aberto';
            criadoEm = new Date();

            adicionar(item) {
              this.itens.push(item);
            }
          }

          const p1 = new Pedido();
          const p2 = new Pedido();
          p1.adicionar('Caderno');
          console.log(p1.itens, p2.itens); // ['Caderno'] []
        `),
        explanation: [
          'Campos declarados no corpo da classe são criados em **cada instância**, antes do corpo do construtor. Diferentemente de um array posto no protótipo (aula 2.1), cada pedido tem o próprio array.',
          'Campos com valor inicial deixam claro, logo no topo da classe, que dados cada instância possui.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Instâncias e JSON',
        text: '`JSON.stringify` grava apenas os dados próprios e enumeráveis; ao ler de volta com `JSON.parse`, o resultado é um objeto literal, sem os métodos nem as validações da classe. Para restaurar uma instância salva no `localStorage`, é preciso passar os dados de novo pelo construtor. A aula 2.4 mostra o padrão com um método estático `deJSON`.',
      },
      {
        type: 'comparison',
        title: 'Representando um produto da loja',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const produto = { nome: '', preco: '30' };

              function totalComFrete(produto, frete) {
                return produto.preco + frete; // '305' quando frete = 5
              }
            `),
            comment:
              'Objetos montados à mão, sem regra: o preço chega como texto, o nome vazio passa, e o defeito só aparece longe da origem, como um total `"305"`.',
          },
          {
            verdict: 'correta',
            sample: js(`
              class Produto {
                constructor(nome, preco) {
                  this.nome = nome;
                  this.preco = preco;
                }

                totalComFrete(frete) {
                  return this.preco + frete;
                }
              }
            `),
            comment:
              'Dados e operações ficam juntos, e todos os produtos têm a mesma forma. Mas nada impede `new Produto("", "30")`: a classe organiza, porém não protege.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              class Produto {
                constructor(nome, preco) {
                  if (typeof nome !== 'string' || nome.trim() === '') {
                    throw new TypeError('O nome do produto é obrigatório.');
                  }
                  if (!Number.isFinite(preco) || preco < 0) {
                    throw new RangeError('Preço inválido.');
                  }
                  this.nome = nome.trim();
                  this.preco = preco;
                }

                totalComFrete(frete) {
                  return this.preco + frete;
                }
              }

              console.log(new Produto('Caderno', 30).totalComFrete(5)); // 35
            `),
            comment:
              'O construtor garante as invariantes: todo `Produto` existente tem nome e preço numérico válido, e as operações podem confiar nisso sem repetir verificações.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma classe `Intervalo` que se protege',
        text: 'Modele um intervalo de números inteiros, usado, por exemplo, para filtrar produtos por faixa de preço.',
        steps: [
          'Crie `class Intervalo` com `constructor(inicio, fim)`, lançando `RangeError` se `inicio > fim` e `TypeError` se algum valor não for um inteiro.',
          'Acrescente o getter `tamanho`, que devolve `fim - inicio + 1`.',
          'Acrescente o método `contem(n)`, que indica se `n` está dentro do intervalo, inclusive nas pontas.',
          'Teste: `new Intervalo(1, 10).tamanho`, `new Intervalo(1, 10).contem(10)`, `new Intervalo(5, 1)` dentro de `try...catch` e `Intervalo(1, 2)` sem `new`.',
        ],
        sample: js(`
          class Intervalo {
            constructor(inicio, fim) {
              // valide e guarde os valores
            }
          }

          console.log(new Intervalo(1, 10).tamanho);   // 10
          console.log(new Intervalo(1, 10).contem(10)); // true
        `),
        expected:
          "`tamanho` devolve `10` e `contem(10)` devolve `true`. `new Intervalo(5, 1)` lança `RangeError` com a sua mensagem, e chamar `Intervalo(1, 2)` sem `new` lança `TypeError` (Class constructor Intervalo cannot be invoked without 'new'), gerado pela própria linguagem.",
        hint: '`Number.isInteger` responde se um valor é inteiro sem convertê-lo. Valide antes de atribuir qualquer campo.',
      },
    ],
    mistakes: [
      {
        title: 'Validar fora da classe',
        description:
          'Se cada tela valida antes de criar o objeto, alguma vai esquecer. A validação pertence ao construtor (e aos setters), o único caminho de criação.',
      },
      {
        title: 'Getter e campo com o mesmo nome',
        description:
          'Um setter `set quantidade(v) { this.quantidade = v; }` chama a si mesmo até estourar a pilha. Guarde o valor em outro nome, como `_quantidade` ou, melhor, em um campo privado.',
      },
      {
        title: 'Esquecer que JSON não guarda classes',
        description:
          'Depois de `JSON.parse`, os objetos não têm métodos nem validação. Recrie as instâncias passando os dados pelo construtor.',
      },
    ],
    reflection: [
      {
        question: 'Por que validar no construtor simplifica o resto do código?',
        answer:
          'Porque o construtor é o único caminho para criar a instância. Se ele recusa dados inválidos, toda instância existente é válida, e os métodos e o código que usa a classe não precisam repetir as mesmas verificações.',
      },
      {
        question:
          'Que problema a exigência de `new` nas classes evita, em comparação com funções construtoras?',
        answer:
          'Uma função construtora chamada sem `new` executa como chamada simples: `this` fica `undefined` em modo estrito (erro) ou vira o objeto global (atribuições silenciosas a `window`). A classe lança `TypeError` imediatamente.',
      },
    ],
    summary: [
      'Classes criam funções construtoras cujos métodos ficam no protótipo das instâncias.',
      'Classes exigem `new`, executam em modo estrito e têm métodos não enumeráveis.',
      'O construtor garante as invariantes da entidade: nenhuma instância nasce inválida.',
      'Getters calculam valores derivados; setters validam atribuições.',
      'Campos públicos são criados em cada instância, antes do corpo do construtor.',
    ],
    glossary: [
      {
        term: 'Classe',
        definition:
          'Declaração que define o construtor, os métodos e os campos de um tipo de objeto.',
      },
      {
        term: 'Instância',
        definition: 'Objeto criado a partir de uma classe com `new`.',
      },
      {
        term: 'Invariante',
        definition: 'Regra que precisa valer durante toda a vida de um objeto.',
      },
      {
        term: 'Getter',
        definition: 'Método acessado como propriedade, executado a cada leitura.',
      },
      {
        term: 'Setter',
        definition: 'Método executado quando se atribui um valor à propriedade.',
      },
    ],
    nextStep:
      'Algumas entidades são variações de outras: um erro de validação é um erro; uma notificação por SMS é uma notificação. A próxima aula trata da herança entre classes com `extends` e `super`.',
    selfCheck: [
      {
        question: 'Onde ficam os métodos declarados em uma classe?',
        answer: 'No objeto `prototype` da classe, compartilhados pelas instâncias.',
      },
      {
        question: 'O que acontece ao chamar uma classe sem `new`?',
        answer: 'É lançado um `TypeError`.',
      },
      {
        question: 'Qual a diferença entre ler `item.subtotal` (getter) e `item.subtotal()`?',
        answer:
          'O getter é lido sem parênteses, como propriedade. Com parênteses, o código tentaria chamar o número devolvido e lançaria `TypeError`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using classes',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Using_classes`,
      },
      {
        title: 'Classes',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Classes`,
      },
      {
        title: 'get',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Functions/get`,
      },
    ],
  },

  'heranca-com-extends-e-super': {
    introduction: [
      'Um sistema de pagamentos precisa distinguir um erro de rede de um cartão recusado e de um dado inválido, mas todos continuam sendo erros: têm mensagem, rastro da pilha e podem ser lançados e capturados. A **herança** permite declarar que uma classe é uma especialização de outra, reaproveitando o que é comum e acrescentando ou substituindo o que é específico.',
      'Nesta aula você vai usar `extends` e `super`, entender a cadeia de protótipos que eles criam e, principalmente, prever a **ordem de inicialização** entre a classe base e a derivada, a origem de alguns defeitos difíceis de encontrar.',
    ],
    objectives: [
      'Implementar herança entre classes com `extends` e `super`',
      'Prever a ordem de inicialização entre campos e construtores da classe base e da derivada',
      'Usar `super.metodo()` para estender comportamentos sem duplicar código',
      'Analisar as duas cadeias de protótipos criadas por `extends` e o funcionamento de `instanceof`',
    ],
    priorKnowledge: [
      'Classes, construtores e campos públicos (aula 2.2).',
      'Cadeia de protótipos (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: '`extends` e `super`' },
      {
        type: 'code',
        sample: js(`
          class Notificacao {
            constructor(destinatario, mensagem) {
              this.destinatario = destinatario;
              this.mensagem = mensagem;
            }

            resumo() {
              return 'Para ' + this.destinatario + ': ' + this.mensagem;
            }
          }

          class NotificacaoSms extends Notificacao {
            constructor(destinatario, mensagem) {
              super(destinatario, mensagem.slice(0, 160));
              this.canal = 'sms';
            }

            resumo() {
              return '[SMS] ' + super.resumo();
            }
          }

          const aviso = new NotificacaoSms('11 99999-0000', 'Seu pedido saiu para entrega.');
          console.log(aviso.resumo());
          // '[SMS] Para 11 99999-0000: Seu pedido saiu para entrega.'
        `),
        explanation: [
          '`super(...)` chama o construtor da classe base. Em uma classe derivada, ele precisa ser chamado **antes** de qualquer uso de `this`; caso contrário, a linguagem lança `ReferenceError`.',
          '`resumo` da classe derivada **substitui** (sobrescreve) o da base, e `super.resumo()` chama a versão original para estendê-la, sem copiar código.',
          'Se a classe derivada não declarar construtor, a linguagem cria um que repassa todos os argumentos para `super`.',
        ],
      },
      { type: 'heading', text: 'As duas cadeias criadas por `extends`' },
      {
        type: 'code',
        sample: js(`
          class Base {
            static criar() {
              return new this();
            }
          }
          class Derivada extends Base {}

          const d = Derivada.criar();
          console.log(Object.getPrototypeOf(Derivada.prototype) === Base.prototype); // true
          console.log(Object.getPrototypeOf(Derivada) === Base);                     // true
          console.log(d instanceof Derivada, d instanceof Base);                    // true true
        `),
        explanation: [
          '**Cadeia das instâncias**: `d` → `Derivada.prototype` → `Base.prototype` → `Object.prototype`. É ela que permite à instância usar métodos da base.',
          '**Cadeia dos construtores**: `Derivada` → `Base`. Por isso membros estáticos (aula 2.4) também são herdados: `Derivada.criar()` existe, e `this` dentro dele é `Derivada`.',
          '`instanceof` não olha nomes: verifica se `Derivada.prototype` aparece na cadeia de protótipos de `d`.',
        ],
      },
      { type: 'heading', text: 'A ordem de inicialização' },
      {
        type: 'paragraph',
        text: 'Ao executar `new Derivada()`, a ordem é: (1) o construtor da derivada começa; (2) `super()` executa a base, que inicializa os **campos da base** e roda o corpo do construtor da base; (3) ao voltar de `super()`, são inicializados os **campos da derivada**; (4) o restante do corpo do construtor da derivada é executado.',
      },
      {
        type: 'code',
        sample: js(`
          class Componente {
            nome = (console.log('1. campo da base'), 'componente');
            constructor() {
              console.log('2. construtor da base');
              this.renderizar();
            }
            renderizar() {}
          }

          class Botao extends Componente {
            rotulo = (console.log('3. campo da derivada'), 'Salvar');
            constructor() {
              super();
              console.log('4. construtor da derivada');
            }
            renderizar() {
              console.log('   renderizar vê rotulo =', this.rotulo);
            }
          }

          new Botao();
        `),
        explanation: [
          'A saída mostra a ordem 1, 2, 3, 4, e entre 2 e 3 aparece `renderizar vê rotulo = undefined`.',
          'O construtor da base chamou `renderizar`, que foi sobrescrito pela derivada, **antes** de o campo `rotulo` ser inicializado.',
          'Regra prática: não chame, no construtor da base, métodos que as derivadas possam sobrescrever. Separe a criação de uma etapa explícita (`montar()`, `iniciar()`) chamada depois de `new`.',
        ],
      },
      { type: 'heading', text: 'Estendendo classes nativas: erros próprios' },
      {
        type: 'code',
        sample: js(`
          class ErroDePagamento extends Error {
            constructor(mensagem, opcoes) {
              super(mensagem, opcoes);
              this.name = 'ErroDePagamento';
            }
          }

          class CartaoRecusado extends ErroDePagamento {
            constructor(motivo) {
              super('Cartão recusado: ' + motivo);
              this.name = 'CartaoRecusado';
              this.motivo = motivo;
            }
          }

          try {
            throw new CartaoRecusado('saldo insuficiente');
          } catch (erro) {
            console.log(erro instanceof CartaoRecusado, erro instanceof ErroDePagamento, erro instanceof Error);
            console.log(erro.name, '|', erro.message);
          }
        `),
        explanation: [
          'A saída é `true true true` e `CartaoRecusado | Cartão recusado: saldo insuficiente`.',
          'Uma hierarquia de erros permite capturar o caso geral (`ErroDePagamento`) ou o específico (`CartaoRecusado`). A aula 3.5 aprofunda esse uso, com `cause`.',
          'Definir `name` faz o console e os registros de erro exibirem o tipo correto.',
        ],
      },
      {
        type: 'comparison',
        title: 'Enviando notificações por e-mail e por SMS',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              class NotificacaoEmail {
                enviar(destino, texto) {
                  if (!destino || !texto) throw new Error('Dados incompletos.');
                  console.log('registrando envio...');
                  console.log('E-mail para ' + destino);
                }
              }
              class NotificacaoSms {
                enviar(destino, texto) {
                  if (!destino || !texto) throw new Error('Dados incompletos.');
                  console.log('registrando envio...');
                  console.log('SMS para ' + destino);
                }
              }
            `),
            comment:
              'Validação e registro duplicados: uma correção na regra precisa ser feita em cada classe, e a terceira forma de envio vai copiar o código de novo.',
          },
          {
            verdict: 'correta',
            sample: js(`
              class Notificacao {
                enviar(destino, texto) {
                  if (!destino || !texto) throw new Error('Dados incompletos.');
                  console.log('registrando envio...');
                }
              }
              class NotificacaoSms extends Notificacao {
                enviar(destino, texto) {
                  super.enviar(destino, texto);
                  console.log('SMS para ' + destino);
                }
              }
            `),
            comment:
              'O comum foi para a base e é reaproveitado com `super.enviar`. Porém cada derivada precisa lembrar de chamar `super` no ponto certo; esquecer a chamada desliga a validação sem nenhum aviso.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              class Notificacao {
                enviar(destino, texto) {
                  if (!destino || !texto) throw new Error('Dados incompletos.');
                  console.log('registrando envio...');
                  this.entregar(destino, texto);
                }
                entregar() {
                  throw new Error(this.constructor.name + ' precisa implementar entregar().');
                }
              }
              class NotificacaoSms extends Notificacao {
                entregar(destino) {
                  console.log('SMS para ' + destino);
                }
              }

              new NotificacaoSms().enviar('11 99999-0000', 'Pedido enviado');
            `),
            comment:
              'A base controla o fluxo (validar, registrar, entregar) e as derivadas só implementam a parte que varia. Não há como pular a validação, e uma derivada incompleta falha com mensagem clara. É o padrão conhecido como *template method*.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Uma hierarquia de erros HTTP',
        text: 'Modele os erros que uma camada de acesso a uma API pode lançar.',
        steps: [
          'Crie `ErroHttp extends Error` com `constructor(status, mensagem)`, guardando `status` e definindo `name`.',
          'Crie `ErroNaoEncontrado extends ErroHttp`, sempre com status 404, recebendo apenas o recurso (por exemplo, "/produtos/9").',
          'Lance um `ErroNaoEncontrado` e, no `catch`, confira `instanceof` para as três classes (`ErroNaoEncontrado`, `ErroHttp`, `Error`).',
          'Acrescente um campo `registradoEm = new Date()` em `ErroHttp` e um `console.log` em cada construtor para confirmar a ordem de inicialização.',
        ],
        expected:
          'As três verificações com `instanceof` devolvem `true`; `erro.status` é `404`, `erro.name` é `ErroNaoEncontrado` e a mensagem menciona o recurso. Os registros mostram primeiro o construtor de `ErroHttp` (com `registradoEm` já definido) e depois o de `ErroNaoEncontrado`.',
        hint: 'Em `ErroNaoEncontrado`, a primeira linha do construtor é `super(404, "Recurso não encontrado: " + recurso)`; `this.name` só pode ser definido depois dela.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `this` antes de `super()`',
        description:
          'Em uma classe derivada, `this` só existe depois que `super()` retorna. O acesso antes gera `ReferenceError`.',
      },
      {
        title: 'Chamar métodos sobrescrevíveis no construtor da base',
        description:
          'A versão da derivada executa antes de os campos da derivada existirem e encontra `undefined`. Mova essa chamada para um método de inicialização explícito.',
      },
      {
        title: 'Herdar só para reaproveitar código',
        description:
          'Se a derivada não é realmente um tipo especial da base, a herança cria um acoplamento difícil de desfazer. A aula 2.5 trata da alternativa: composição.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o método `renderizar` da derivada encontrou `rotulo` igual a `undefined`?',
        answer:
          'Porque foi chamado pelo construtor da base, durante `super()`. Os campos da derivada só são inicializados depois que `super()` retorna, então naquele momento `rotulo` ainda não existia na instância.',
      },
      {
        question: 'Como `instanceof` decide que um objeto é instância de uma classe?',
        answer:
          'Ele verifica se o objeto `prototype` da classe aparece em algum ponto da cadeia de protótipos do objeto. Não compara nomes nem a forma do objeto.',
      },
    ],
    summary: [
      '`extends` liga a cadeia das instâncias e a cadeia dos construtores.',
      '`super(...)` executa o construtor da base e precisa vir antes de qualquer `this`.',
      'Ordem: campos da base, construtor da base, campos da derivada, restante do construtor da derivada.',
      '`super.metodo()` estende um comportamento herdado sem duplicá-lo.',
      'Herdar de `Error` cria hierarquias de erros que podem ser capturadas por tipo.',
    ],
    glossary: [
      {
        term: 'Classe base',
        definition: 'Classe da qual outra herda (também chamada superclasse).',
      },
      {
        term: 'Classe derivada',
        definition: 'Classe declarada com `extends`, que especializa a base (subclasse).',
      },
      {
        term: 'Sobrescrita',
        definition: 'Definição, na classe derivada, de um método com o mesmo nome de um da base.',
      },
      {
        term: '`super`',
        definition: 'Acesso ao construtor ou aos métodos da classe base.',
      },
      {
        term: 'Template method',
        definition:
          'Padrão em que a base define o fluxo de um algoritmo e as derivadas implementam etapas.',
      },
    ],
    nextStep:
      'Herança organiza tipos, mas ainda deixa o estado exposto. A próxima aula mostra como proteger dados com campos privados e como usar membros estáticos.',
    selfCheck: [
      {
        question:
          'O que acontece se o construtor de uma classe derivada usar `this` antes de `super()`?',
        answer: '`ReferenceError`.',
      },
      {
        question:
          'Uma classe derivada sem construtor declarado repassa os argumentos de `new` para a base?',
        answer: 'Sim. A linguagem cria um construtor que chama `super(...args)`.',
      },
      {
        question: 'Membros estáticos da base podem ser chamados pela derivada?',
        answer: 'Sim, porque o protótipo do construtor derivado é o construtor da base.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'extends',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Classes/extends`,
      },
      {
        title: 'super',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Operators/super`,
      },
      {
        title: 'Using classes',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Using_classes`,
      },
    ],
  },

  'campos-privados-e-membros-estaticos': {
    introduction: [
      'Na aula 2.2, o setter de `quantidade` guardava o valor em `_quantidade`. O sublinhado avisa "não mexa", mas não impede nada: qualquer código pode escrever `item._quantidade = -5` e quebrar a invariante que o setter protegia. Até 2022, a única forma de esconder dados de verdade era o closure (aula 1.3).',
      'Os **campos e métodos privados** (`#nome`) dão às classes privacidade garantida pela linguagem. Nesta aula você também vai usar **membros estáticos**, que pertencem à classe e não às instâncias, para criar fábricas, constantes e conversões de JSON.',
    ],
    objectives: [
      'Encapsular estado com campos e métodos privados declarados com `#`',
      'Diferenciar a privacidade por `#`, por closure e pela convenção do sublinhado',
      'Usar membros estáticos para fábricas, constantes e reconstrução de instâncias a partir de JSON',
      'Decidir entre campo privado, closure e campo público conforme o requisito de encapsulamento',
    ],
    priorKnowledge: [
      'Classes, construtores, getters e setters (aula 2.2).',
      'Estado privado com closures (aula 1.3).',
      'Persistência com `localStorage` e JSON (JavaScript Intermediário, aula 3.5).',
    ],
    body: [
      { type: 'heading', text: 'Campos privados' },
      {
        type: 'code',
        sample: js(`
          class Conta {
            #saldo = 0;

            constructor(titular) {
              this.titular = titular;
            }

            depositar(valor) {
              this.#validar(valor);
              this.#saldo += valor;
            }

            sacar(valor) {
              this.#validar(valor);
              if (valor > this.#saldo) throw new RangeError('Saldo insuficiente.');
              this.#saldo -= valor;
            }

            get saldo() {
              return this.#saldo;
            }

            #validar(valor) {
              if (!Number.isFinite(valor) || valor <= 0) {
                throw new RangeError('Valor inválido.');
              }
            }
          }

          const conta = new Conta('Ana');
          conta.depositar(100);
          conta.saldo = 1000000;     // sem setter: ignorado fora do modo estrito, erro dentro dele
          console.log(conta.saldo);  // 100
          console.log(Object.keys(conta), JSON.stringify(conta)); // ['titular'] '{"titular":"Ana"}'
        `),
        explanation: [
          'O nome com `#` faz parte da sintaxe: `#saldo` só pode ser acessado dentro do corpo da classe. Escrever `conta.#saldo` fora dela é um **erro de sintaxe**, detectado antes de o código executar.',
          '`#validar` é um método privado: um detalhe de implementação que nenhum código externo pode chamar.',
          'Campos privados não aparecem em `Object.keys`, em `for...in` nem em `JSON.stringify`.',
          'O getter `saldo` sem setter deixa o valor somente leitura. Nos scripts comuns, a atribuição é ignorada; em módulos e classes, que são estritos, ela lança `TypeError`.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Privado é da classe, não da hierarquia',
        text: 'Uma classe derivada **não** acessa os campos `#` da base: escrever `this.#saldo` em `ContaPoupanca extends Conta` é erro de sintaxe, porque `#saldo` não foi declarado ali. Se as derivadas precisam do valor, a base oferece um getter ou um método. Isso mantém o encapsulamento também entre classes.',
      },
      { type: 'heading', text: 'Verificando a "marca" de uma instância' },
      {
        type: 'code',
        sample: js(`
          class Conta {
            #saldo = 0;
            static ehConta(objeto) {
              return #saldo in objeto;
            }
          }

          console.log(Conta.ehConta(new Conta()));       // true
          console.log(Conta.ehConta({ saldo: 0 }));      // false
          console.log(Conta.ehConta(Object.create(Conta.prototype))); // false
        `),
        explanation: [
          '`#saldo in objeto` responde se o objeto foi realmente criado pelo construtor de `Conta`.',
          'É mais confiável que `instanceof`, que é enganado por `Object.create(Conta.prototype)`: esse objeto tem o protótipo certo, mas nunca passou pelo construtor nem tem o campo privado.',
        ],
      },
      { type: 'heading', text: 'Membros estáticos' },
      {
        type: 'paragraph',
        text: 'Membros declarados com `static` pertencem à **classe**: são acessados como `Conta.metodo()`, e não por uma instância. São adequados para o que não depende de um objeto específico: constantes da classe, fábricas que criam instâncias e conversões.',
      },
      {
        type: 'code',
        sample: js(`
          class Tarefa {
            static PRIORIDADES = ['baixa', 'media', 'alta'];
            static #proximoId = 1;

            #id;
            constructor(titulo, prioridade = 'media') {
              if (!Tarefa.PRIORIDADES.includes(prioridade)) {
                throw new RangeError('Prioridade inválida: ' + prioridade);
              }
              this.#id = Tarefa.#proximoId++;
              this.titulo = titulo;
              this.prioridade = prioridade;
            }

            get id() {
              return this.#id;
            }

            toJSON() {
              return { id: this.#id, titulo: this.titulo, prioridade: this.prioridade };
            }

            static deJSON(dados) {
              return new Tarefa(dados.titulo, dados.prioridade);
            }
          }

          const salvo = JSON.stringify([new Tarefa('Estudar classes', 'alta')]);
          const restauradas = JSON.parse(salvo).map(Tarefa.deJSON);
          console.log(salvo);                       // '[{"id":1,"titulo":"Estudar classes","prioridade":"alta"}]'
          console.log(restauradas[0] instanceof Tarefa, restauradas[0].id); // true 2
        `),
        explanation: [
          '`toJSON` controla o que `JSON.stringify` grava, inclusive dados privados que você decida expor.',
          '`Tarefa.deJSON` é uma **fábrica estática**: reconstrói instâncias reais, passando os dados pelo construtor e, portanto, pela validação.',
          '`#proximoId` é um campo **estático privado**: um contador da classe que nenhum código externo altera.',
          'Repare que a tarefa restaurada recebeu o id 2: a fábrica criou uma tarefa **nova**. Se o id precisar ser preservado, o construtor deve aceitá-lo como parâmetro, e essa decisão faz parte do projeto da classe.',
        ],
      },
      {
        type: 'comparison',
        title: 'Protegendo o saldo de uma conta',
        text: 'A comparação pedida na matriz do curso: convenção, closure e campo privado.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              class Conta {
                constructor() {
                  this._saldo = 0; // "privado" por convenção
                }
                depositar(valor) {
                  if (valor <= 0) throw new RangeError('Valor inválido.');
                  this._saldo += valor;
                }
              }

              const conta = new Conta();
              conta._saldo = -500; // nada impede
            `),
            comment:
              'O sublinhado é apenas um aviso. Qualquer código ignora a validação de `depositar` e coloca a conta em um estado proibido.',
          },
          {
            verdict: 'correta',
            sample: js(`
              function criarConta() {
                let saldo = 0;
                return {
                  depositar(valor) {
                    if (valor <= 0) throw new RangeError('Valor inválido.');
                    saldo += valor;
                  },
                  get saldo() {
                    return saldo;
                  },
                };
              }
            `),
            comment:
              'O closure garante a privacidade. Mas cada conta recebe cópias próprias dos métodos (mais memória em listas grandes), não há `instanceof` nem herança, e não existe um tipo `Conta` para documentar.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              class Conta {
                #saldo = 0;
                depositar(valor) {
                  if (valor <= 0) throw new RangeError('Valor inválido.');
                  this.#saldo += valor;
                }
                get saldo() {
                  return this.#saldo;
                }
              }
            `),
            comment:
              'Privacidade garantida pela linguagem, métodos compartilhados no protótipo, tipo identificável (`instanceof` e `#saldo in`) e possibilidade de herança. Quando a entidade é um tipo do domínio, esta é a forma mais completa.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Refatorando uma classe com dados expostos',
        text: 'A classe abaixo guarda o estoque em um campo público e é salva no `localStorage`.',
        steps: [
          'Troque `_quantidade` por um campo privado `#quantidade`, mantendo a validação em um método privado `#validar`.',
          'Exponha a quantidade apenas por um getter e pelos métodos `entrada(n)` e `saida(n)`.',
          'Crie `toJSON()` e uma fábrica estática `Estoque.deJSON(dados)`.',
          'Salve com `JSON.stringify`, restaure com `JSON.parse(...)` e `Estoque.deJSON`, e confira que a instância restaurada valida `saida` maior que o estoque.',
        ],
        sample: js(`
          class Estoque {
            constructor(produto, quantidade) {
              this.produto = produto;
              this._quantidade = quantidade;
            }
            saida(n) {
              this._quantidade -= n;
            }
          }
        `),
        expected:
          'Fora da classe, `estoque.#quantidade` não pode ser escrito (erro de sintaxe) e `estoque._quantidade` não existe mais. `JSON.stringify` grava o que `toJSON` devolve, e o objeto restaurado é uma instância de `Estoque` que lança `RangeError` em uma saída maior que o estoque.',
        hint: 'Faça o construtor usar `#validar` também, para que dados inválidos vindos do JSON sejam recusados na restauração.',
      },
    ],
    mistakes: [
      {
        title: 'Tratar o sublinhado como proteção',
        description:
          '`_campo` é só uma convenção de leitura. Se a regra precisa ser garantida, use `#campo`.',
      },
      {
        title: 'Esperar que a derivada acesse `#campo` da base',
        description:
          'Campos privados são visíveis apenas no corpo da classe que os declara. Ofereça getters ou métodos protegidos por regras.',
      },
      {
        title: 'Usar membros estáticos para estado de cada instância',
        description:
          'Um campo `static` é único para a classe. Guardar nele o item selecionado, por exemplo, faz todas as instâncias compartilharem o mesmo valor.',
      },
    ],
    reflection: [
      {
        question:
          'Por que acessar `conta.#saldo` fora da classe é um erro de sintaxe, e não um erro em tempo de execução?',
        answer:
          'Porque os nomes privados são resolvidos pelo texto do código: `#saldo` só é um nome válido dentro do corpo da classe que o declara. O motor recusa o script inteiro antes de executá-lo, o que torna o vazamento impossível, e não apenas detectável.',
      },
      {
        question: 'Quando um closure ainda é preferível a uma classe com campos privados?',
        answer:
          'Quando não se precisa de um tipo, de herança ou de muitas instâncias: utilitários como `debounce` e `once`, ou um módulo que só expõe algumas funções. Nesses casos, a função fábrica é mais simples e deixa claro que não há instâncias a identificar.',
      },
    ],
    summary: [
      'Campos e métodos com `#` são privados à classe e garantidos pela linguagem.',
      '`#campo in objeto` verifica se o objeto foi criado pelo construtor da classe.',
      'Membros estáticos pertencem à classe: constantes, contadores e fábricas.',
      '`toJSON` e uma fábrica estática `deJSON` permitem salvar e restaurar instâncias com validação.',
      'Convenção, closure e campo privado oferecem níveis diferentes de proteção e de recursos.',
    ],
    glossary: [
      {
        term: 'Campo privado',
        definition: 'Campo declarado com `#`, acessível apenas dentro do corpo da classe.',
      },
      {
        term: 'Método privado',
        definition: 'Método declarado com `#`, que só pode ser chamado dentro da classe.',
      },
      {
        term: 'Membro estático',
        definition: 'Campo ou método que pertence à classe, e não às instâncias.',
      },
      {
        term: 'Fábrica estática',
        definition: 'Método estático que cria e devolve instâncias da classe.',
      },
      {
        term: 'Verificação de marca',
        definition: 'Uso de `#campo in obj` para confirmar que o objeto foi criado pela classe.',
      },
    ],
    nextStep:
      'Com herança, campos privados e estáticos, você tem as ferramentas para modelar tipos. A próxima aula discute quando a herança é a escolha errada e como compor objetos em vez de criar hierarquias.',
    selfCheck: [
      {
        question: 'Um campo `#total` aparece em `JSON.stringify(instancia)`?',
        answer: 'Não, a menos que a classe defina `toJSON` incluindo esse valor.',
      },
      {
        question: 'Como chamar um método estático `deJSON` da classe `Tarefa`?',
        answer: '`Tarefa.deJSON(dados)`, pela classe, e não por uma instância.',
      },
      {
        question: 'Qual verificação não é enganada por `Object.create(Conta.prototype)`?',
        answer: '`#campo in objeto`, feita dentro da classe.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Private elements',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Classes/Private_elements`,
      },
      {
        title: 'static',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Classes/static`,
      },
      {
        title: 'JSON.stringify(): toJSON() behavior',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/JSON/stringify`,
      },
    ],
  },

  'composicao-ou-heranca': {
    introduction: [
      'Hierarquias de classes costumam começar bem e envelhecer mal. Um jogo começa com `Personagem`, `Guerreiro` e `Mago`; depois surgem personagens que voam, que nadam, que voam e nadam, e a árvore de classes cresce em combinações. Uma alteração na classe base, inofensiva à primeira vista, quebra uma derivada que dependia de um detalhe interno.',
      'A recomendação "prefira composição à herança", consagrada na engenharia de software, não proíbe a herança: pede critério. Nesta aula você vai analisar os problemas típicos das hierarquias, montar objetos por **composição** (objetos que têm ou usam outros) e decidir, com critérios explícitos, qual abordagem cada caso pede.',
    ],
    objectives: [
      'Avaliar herança e composição para um domínio, justificando acoplamento e extensibilidade',
      'Diagnosticar os problemas da classe base frágil e da explosão de combinações',
      'Construir objetos por composição de comportamentos com delegação e objetos de estratégia',
      'Justificar a escolha entre "é um" e "tem um" com critérios explícitos',
    ],
    priorKnowledge: [
      'Herança com `extends` e `super` (aula 2.3).',
      'Campos privados e membros estáticos (aula 2.4).',
      'Fábricas de funções e closures (aula 1.3).',
    ],
    body: [
      { type: 'heading', text: 'Problema 1: a explosão de combinações' },
      {
        type: 'code',
        sample: text(
          `
          Personagem
          ├── Voador
          │   └── VoadorNadador      ← e se também lançar magia?
          ├── Nadador
          │   └── NadadorMago
          └── Mago
              └── MagoVoador         ← mesma habilidade de voar, copiada
          `,
          'Hierarquia por habilidades',
        ),
        explanation: [
          'Com 3 habilidades independentes, existem 7 combinações possíveis; com 5, 31. Cada nova habilidade dobra o número de classes necessárias.',
          'Como uma classe só pode ter uma base, a mesma habilidade acaba copiada em ramos diferentes da árvore.',
        ],
      },
      { type: 'heading', text: 'Problema 2: a classe base frágil' },
      {
        type: 'code',
        sample: js(`
          class Colecao {
            #itens = [];
            adicionar(item) {
              this.#itens.push(item);
            }
            adicionarVarios(lista) {
              for (const item of lista) this.adicionar(item);
            }
            get tamanho() {
              return this.#itens.length;
            }
          }

          class ColecaoContada extends Colecao {
            adicoes = 0;
            adicionar(item) {
              this.adicoes++;
              super.adicionar(item);
            }
            adicionarVarios(lista) {
              this.adicoes += lista.length;
              super.adicionarVarios(lista);
            }
          }

          const c = new ColecaoContada();
          c.adicionarVarios(['a', 'b']);
          console.log(c.tamanho, c.adicoes); // 2 4
        `),
        explanation: [
          'A contagem dobra porque `adicionarVarios` da base chama `this.adicionar`, que foi sobrescrito: cada item é contado duas vezes.',
          'A derivada dependia de um **detalhe interno** da base (se `adicionarVarios` usa ou não `adicionar`). Se alguém otimizar a base, o defeito muda de forma sem que a derivada seja tocada.',
          'Esse é o problema da **classe base frágil**: a herança expõe a implementação da base, e não só a sua interface.',
        ],
      },
      { type: 'heading', text: 'Composição: ter em vez de ser' },
      {
        type: 'code',
        sample: js(`
          class ColecaoContada {
            #colecao;
            #adicoes = 0;

            constructor(colecao) {
              this.#colecao = colecao;
            }
            adicionar(item) {
              this.#adicoes++;
              this.#colecao.adicionar(item);
            }
            adicionarVarios(lista) {
              this.#adicoes += lista.length;
              this.#colecao.adicionarVarios(lista);
            }
            get tamanho() {
              return this.#colecao.tamanho;
            }
            get adicoes() {
              return this.#adicoes;
            }
          }

          const c = new ColecaoContada(new Colecao());
          c.adicionarVarios(['a', 'b']);
          console.log(c.tamanho, c.adicoes); // 2 2
        `),
        explanation: [
          '`ColecaoContada` **tem** uma coleção e **delega** a ela o trabalho. Chamadas internas da coleção não passam mais pela classe externa, então a contagem fica correta.',
          'A dependência é apenas da interface pública (`adicionar`, `adicionarVarios`, `tamanho`). A coleção interna pode ser trocada por qualquer objeto com esses métodos.',
          'O custo é escrever os métodos de repasse. Em troca, o acoplamento fica explícito e pequeno.',
        ],
      },
      { type: 'heading', text: 'Compondo comportamentos' },
      {
        type: 'code',
        sample: js(`
          const podeVoar = (estado) => ({
            voar: () => estado.nome + ' voa a ' + estado.altitude + ' m',
          });
          const podeNadar = (estado) => ({
            nadar: () => estado.nome + ' nada',
          });

          function criarPersonagem(nome, ...habilidades) {
            const estado = { nome, altitude: 100 };
            return Object.assign({ nome }, ...habilidades.map((h) => h(estado)));
          }

          const pato = criarPersonagem('Pato', podeVoar, podeNadar);
          const peixe = criarPersonagem('Peixe', podeNadar);
          console.log(pato.voar(), '|', pato.nadar(), '|', 'voar' in peixe);
          // 'Pato voa a 100 m | Pato nada | false'
        `),
        explanation: [
          'Cada habilidade é uma fábrica que recebe o estado do personagem e devolve os métodos dela. Qualquer combinação é montada na criação, sem uma classe por combinação.',
          'Uma nova habilidade é uma nova função, e não uma nova camada na árvore.',
          'Quando se usa classes, o equivalente é receber as habilidades no construtor e delegar, como em `ColecaoContada`. A técnica de copiar métodos para o protótipo de uma classe é conhecida como **mixin** (veja a referência do javascript.info).',
        ],
      },
      { type: 'heading', text: 'Critérios de decisão' },
      {
        type: 'list',
        items: [
          '**Use herança** quando a relação "é um" for estável e verdadeira em todos os contextos (um `CartaoRecusado` é sempre um `ErroDePagamento`), quando a base tiver sido projetada para ser estendida e quando a hierarquia for rasa (um ou dois níveis).',
          '**Use composição** quando o comportamento variar de forma independente (frete, pagamento, notificação), quando as combinações forem muitas, quando você não controlar a classe base ou quando quiser trocar a implementação em tempo de execução ou nos testes.',
          '**Sinais de alerta** na herança: derivadas que sobrescrevem métodos para não fazer nada, hierarquias com mais de dois níveis e classes chamadas `Base`, `Comum` ou `Util` que só existem para compartilhar código.',
        ],
      },
      {
        type: 'comparison',
        title: 'Calculando o frete de um pedido',
        text: 'A loja oferece frete expresso, econômico e retirada na loja, e o marketing cria promoções que mudam a regra.',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              class Pedido {
                constructor(total) {
                  this.total = total;
                }
              }
              class PedidoExpresso extends Pedido {
                frete() { return 30; }
              }
              class PedidoEconomico extends Pedido {
                frete() { return 12; }
              }
              class PedidoEconomicoComFreteGratis extends PedidoEconomico {
                frete() { return this.total > 200 ? 0 : super.frete(); }
              }
            `),
            comment:
              'O tipo do pedido virou a forma de entrega. Trocar o frete exige criar outro pedido, e cada promoção gera uma nova classe combinada.',
          },
          {
            verdict: 'correta',
            sample: js(`
              class Pedido {
                constructor(total, modalidade) {
                  this.total = total;
                  this.modalidade = modalidade;
                }
                frete() {
                  switch (this.modalidade) {
                    case 'expresso': return 30;
                    case 'economico': return this.total > 200 ? 0 : 12;
                    case 'retirada': return 0;
                    default: throw new RangeError('Modalidade desconhecida.');
                  }
                }
              }
            `),
            comment:
              'Uma única classe, sem explosão de tipos, e a modalidade pode mudar. Mas toda regra nova altera o `switch` de `Pedido`, que passa a conhecer todas as formas de entrega.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const expresso = { calcular: () => 30 };
              const economico = { calcular: (pedido) => (pedido.total > 200 ? 0 : 12) };
              const retirada = { calcular: () => 0 };

              class Pedido {
                #frete;
                constructor(total, estrategiaDeFrete) {
                  this.total = total;
                  this.#frete = estrategiaDeFrete;
                }
                trocarFrete(estrategia) {
                  this.#frete = estrategia;
                }
                frete() {
                  return this.#frete.calcular(this);
                }
              }

              const pedido = new Pedido(250, economico);
              console.log(pedido.frete()); // 0
              pedido.trocarFrete(expresso);
              console.log(pedido.frete()); // 30
            `),
            comment:
              'O pedido **tem** uma estratégia de frete e delega o cálculo. Novas regras são novos objetos, sem tocar em `Pedido`; a estratégia muda em tempo de execução e pode ser substituída por uma versão simples nos testes.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Desfazendo uma hierarquia de relatórios',
        text: 'Um sistema tem `Relatorio`, `RelatorioPdf`, `RelatorioCsv`, `RelatorioPdfAssinado` e `RelatorioCsvCompactado`. Formato e pós-processamento variam de forma independente.',
        steps: [
          'Desenhe a hierarquia atual e calcule quantas classes seriam necessárias com 3 formatos e 3 pós-processamentos (assinar, compactar, nenhum).',
          'Proponha um `Relatorio` que receba no construtor um objeto `formato` (com `gerar(dados)`) e uma lista de `etapas` (cada uma com `aplicar(arquivo)`).',
          'Implemente dois formatos e duas etapas como objetos simples e monte um relatório CSV compactado e assinado.',
          'Escreva em três linhas a justificativa da escolha, usando os critérios da aula.',
        ],
        expected:
          'Com herança, seriam necessárias até 9 classes concretas (3 formatos × 3 opções de pós-processamento), e combinações de várias etapas aumentariam ainda mais esse número. Com composição, bastam 3 objetos de formato, 2 de etapa e uma classe `Relatorio` que chama `formato.gerar` e aplica as etapas em sequência. A justificativa cita a variação independente das duas dimensões e a troca de comportamento sem criar tipos.',
        hint: 'Em `Relatorio`, o método `exportar(dados)` pode ser `this.etapas.reduce((arquivo, etapa) => etapa.aplicar(arquivo), this.formato.gerar(dados))`.',
      },
    ],
    mistakes: [
      {
        title: 'Herdar para reaproveitar um método',
        description:
          'Reaproveitamento não é motivo suficiente para herança. Se a relação "é um" não é verdadeira, extraia o código comum para uma função ou um objeto e componha.',
      },
      {
        title: 'Sobrescrever sem conhecer a implementação da base',
        description:
          'Como no caso de `ColecaoContada`, a derivada pode depender de chamadas internas da base. Sobrescreva só métodos que a base documenta como pontos de extensão.',
      },
      {
        title: 'Composição sem interface definida',
        description:
          'Delegar a "qualquer objeto" sem combinar quais métodos ele precisa ter troca um acoplamento por outro. Documente a interface esperada (por exemplo, `calcular(pedido)`) e teste com pelo menos duas implementações.',
      },
    ],
    reflection: [
      {
        question: 'Por que a classe `ColecaoContada` composta não conta em dobro?',
        answer:
          'Porque ela não sobrescreve métodos da coleção interna: apenas chama a interface pública dela. Quando `adicionarVarios` da coleção chama o próprio `adicionar`, essa chamada fica dentro da coleção e não passa pelo contador.',
      },
      {
        question: 'Em que situação a herança continua sendo a melhor escolha?',
        answer:
          'Quando a relação "é um" é estável e verdadeira em qualquer contexto, a base foi projetada para extensão e a hierarquia é rasa, como em uma família de erros (`CartaoRecusado` é um `ErroDePagamento`) ou na extensão de classes da plataforma, como `HTMLElement` nos Web Components.',
      },
    ],
    summary: [
      'Hierarquias por combinação de características crescem de forma exponencial.',
      'Uma classe base frágil quebra derivadas que dependem de detalhes internos.',
      'Composição é ter ou usar outro objeto e delegar a ele parte do trabalho.',
      'Objetos de estratégia permitem trocar comportamento sem criar subclasses.',
      'Herança serve para relações "é um" estáveis e hierarquias rasas.',
    ],
    glossary: [
      {
        term: 'Composição',
        definition: 'Construção de um objeto a partir de outros objetos que ele contém ou usa.',
      },
      {
        term: 'Delegação',
        definition: 'Repasse de uma operação para outro objeto responsável por ela.',
      },
      {
        term: 'Classe base frágil',
        definition: 'Problema em que mudanças internas na base quebram classes derivadas.',
      },
      {
        term: 'Estratégia',
        definition: 'Objeto intercambiável que encapsula uma regra, como o cálculo do frete.',
      },
      {
        term: 'Mixin',
        definition:
          'Conjunto de métodos copiado para um objeto ou protótipo para acrescentar um comportamento.',
      },
    ],
    nextStep:
      'Com o domínio modelado, o próximo desafio é organizar o código em arquivos. O módulo 3 começa pelos módulos ES: `import` e `export`.',
    selfCheck: [
      {
        question: 'Qual pergunta distingue herança de composição?',
        answer: 'Se o objeto **é um** tipo do outro (herança) ou **tem/usa** outro (composição).',
      },
      {
        question: 'Por que composição facilita testes?',
        answer:
          'Porque a dependência pode ser substituída por uma versão simples (por exemplo, uma estratégia de frete fixa) sem criar subclasses.',
      },
      {
        question: 'Cite um sinal de alerta em uma hierarquia de classes.',
        answer:
          'Derivadas que sobrescrevem métodos para não fazer nada, mais de dois níveis ou classes que só existem para compartilhar código.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Using classes: when to use classes',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Using_classes`,
      },
      {
        title: 'Mixins',
        source: 'javascript.info (em inglês)',
        url: 'https://javascript.info/mixins',
      },
      {
        title: 'Object.assign()',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Object/assign`,
      },
    ],
  },
};
