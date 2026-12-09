import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// JavaScript Avançado — exercícios novos dos módulos 4 e 5 (Etapa 11, SE3).

const course = 'javascript-avancado';

/** Executor de testes mínimo das aulas 4.3 a 4.5, igual ao usado nas aulas. */
const EXECUTOR = c(`
  async function teste(nome, corpo) {
    try {
      await corpo();
      console.log("✓ " + nome);
    } catch (erro) {
      console.error("✗ " + nome + " — " + erro.message);
    }
  }

  function esperar(atual) {
    return {
      toBe(esperado) {
        if (!Object.is(atual, esperado)) {
          throw new Error("esperado " + JSON.stringify(esperado) + ", recebido " + JSON.stringify(atual));
        }
      },
      toThrow(tipo) {
        try {
          atual();
        } catch (erro) {
          if (tipo && !(erro instanceof tipo)) throw new Error("lançou " + erro.name + ", esperado " + tipo.name);
          return;
        }
        throw new Error("esperava um erro, mas nada foi lançado");
      },
    };
  }
`);

export const EXERCISES_M4_5: readonly Exercise[] = [
  // ---------------------------------------------------------------------------
  // Módulo 4: Padrões de projeto e testes
  // ---------------------------------------------------------------------------
  {
    id: 'javascript-avancado-revisao-de-codigo',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'principios-de-codigo-limpo',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Revisão de código: média das aprovadas',
    description:
      'Você recebeu esta função para revisar. Além dos nomes que não dizem nada, ela tem um defeito na regra de aprovação e outro com listas sem aprovados. Corrija e deixe o código legível.',
    instructions: [
      'Renomeie a função para `mediaDasAprovadas(notas)`.',
      'A nota mínima de aprovação é 6, **inclusive**: declare a constante `NOTA_MINIMA` e use-a na comparação.',
      'Se nenhuma nota for aprovada (inclusive com a lista vazia), devolva `null` em vez de `NaN`.',
      'Use nomes descritivos para as variáveis internas.',
    ],
    hints: [
      'Comece pelos nomes: o que `l`, `t` e `n` representam? Com bons nomes, os defeitos ficam mais fáceis de ver.',
      'Teste mentalmente `[5, 6, 8]`: a nota 6 deveria entrar na média? E `[]`: quanto vale `0 / 0`?',
      'Filtre as aprovadas com `notas.filter((nota) => nota >= NOTA_MINIMA)` e trate a lista vazia antes de dividir.',
    ],
    starter: {
      javascript: c(`
        // Calcula a média das notas aprovadas
        function f(l) {
          let t = 0;
          let n = 0;
          for (let i = 0; i < l.length; i++) {
            if (l[i] > 6) {
              t += l[i];
              n++;
            }
          }
          return t / n;
        }
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'nome',
        kind: 'test',
        code: "assert(typeof mediaDasAprovadas === 'function', 'A função mediaDasAprovadas não existe.');",
        description: 'A função tem um nome que explica o que faz',
        hint: 'Renomeie `f` para `mediaDasAprovadas` e `l` para `notas`.',
      },
      {
        id: 'limite',
        kind: 'test',
        code: c(`
          equal(mediaDasAprovadas([5, 6, 8]), 7, 'Média de [5, 6, 8]:');
          equal(mediaDasAprovadas([10, 9, 2]), 9.5, 'Média de [10, 9, 2]:');
        `),
        description: 'A nota 6 conta como aprovada',
        hint: 'A regra diz "6 inclusive": use `>=`, não `>`.',
      },
      {
        id: 'sem-aprovadas',
        kind: 'test',
        code: c(`
          equal(mediaDasAprovadas([]), null, 'Lista vazia:');
          equal(mediaDasAprovadas([3, 4.5]), null, 'Nenhuma aprovada:');
        `),
        description: 'Sem aprovadas, a função devolve null',
        hint: 'Antes de dividir: `if (aprovadas.length === 0) return null;`.',
      },
      {
        id: 'constante',
        kind: 'source',
        file: 'javascript',
        pattern: 'const NOTA_MINIMA\\s*=\\s*6\\b[\\s\\S]*>=\\s*NOTA_MINIMA',
        description: 'A regra usa a constante NOTA_MINIMA',
        hint: 'Declare `const NOTA_MINIMA = 6;` e compare com `nota >= NOTA_MINIMA`.',
      },
    ],
    solution: {
      explanation: [
        'Nomes descritivos tornaram visível o defeito da regra: "aprovada" é `>= 6`, e o número solto `6` com `>` escondia isso.',
        'Uma constante nomeada documenta a regra e concentra a mudança se a nota mínima mudar.',
        'O caso sem aprovadas é um caso-limite: `0 / 0` é `NaN`, que se espalha silenciosamente. Devolver `null` deixa explícito que não há média.',
      ],
      code: {
        javascript: c(`
          const NOTA_MINIMA = 6;

          function mediaDasAprovadas(notas) {
            const aprovadas = notas.filter((nota) => nota >= NOTA_MINIMA);
            if (aprovadas.length === 0) return null;
            const soma = aprovadas.reduce((total, nota) => total + nota, 0);
            return soma / aprovadas.length;
          }
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-observador-com-eventtarget',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'padroes-module-factory-e-observer',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'dificil',
    title: 'Um estoque observável',
    description:
      'Partes diferentes da loja precisam saber quando o estoque muda, sem que o estoque conheça cada uma delas. Construa um objeto observável com as APIs nativas.',
    instructions: [
      'Crie a classe `Estoque`, que herda de `EventTarget` e guarda as quantidades de forma privada.',
      '`adicionar(produto, quantidade)` soma ao estoque e emite o evento `"mudou"` com `detail: { produto, quantidade }` (a quantidade nova do produto).',
      '`retirar(produto, quantidade)` subtrai e emite `"mudou"`. Lança `RangeError` se não houver quantidade suficiente, sem alterar nada. Quando o produto chega a 0, emite também `"esgotado"` com `detail: { produto }`.',
      '`quantidade(produto)` devolve a quantidade atual (0 para produtos desconhecidos).',
    ],
    hints: [
      'A classe herda `addEventListener`, `removeEventListener` e `dispatchEvent` de `EventTarget`. Chame `super()` no construtor, se criar um.',
      'Guarde as quantidades em um campo privado: `#quantidades = new Map();`.',
      'Emita com `this.dispatchEvent(new CustomEvent("mudou", { detail: { produto, quantidade: nova } }));`.',
    ],
    starter: { javascript: '// Crie a classe Estoque\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'eventos',
        kind: 'test',
        code: c(`
          const estoque = new Estoque();
          assert(estoque instanceof EventTarget, 'Estoque deve herdar de EventTarget.');
          const avisos = [];
          estoque.addEventListener('mudou', (evento) => avisos.push(evento.detail));
          estoque.adicionar('caderno', 5);
          estoque.adicionar('caderno', 2);
          estoque.retirar('caderno', 3);
          equal(avisos, [{ produto: 'caderno', quantidade: 5 }, { produto: 'caderno', quantidade: 7 }, { produto: 'caderno', quantidade: 4 }], 'Detalhes dos eventos mudou:');
          equal(estoque.quantidade('caderno'), 4, 'quantidade final:');
          equal(estoque.quantidade('lápis'), 0, 'Produto desconhecido:');
        `),
        description: 'Cada mudança emite "mudou" com a nova quantidade',
        hint: 'Depois de atualizar o `Map`, chame `this.dispatchEvent(new CustomEvent("mudou", { detail: ... }))`.',
      },
      {
        id: 'esgotado',
        kind: 'test',
        code: c(`
          const estoque = new Estoque();
          const esgotados = [];
          estoque.addEventListener('esgotado', (evento) => esgotados.push(evento.detail.produto));
          estoque.adicionar('caneta', 2);
          estoque.retirar('caneta', 1);
          equal(esgotados, [], 'Esgotados com 1 caneta:');
          estoque.retirar('caneta', 1);
          equal(esgotados, ['caneta'], 'Esgotados com 0 caneta:');
        `),
        description: 'Ao chegar a 0, emite "esgotado"',
        hint: 'Em `retirar`, depois de emitir "mudou", verifique `if (nova === 0)` e emita "esgotado".',
      },
      {
        id: 'insuficiente',
        kind: 'test',
        code: c(`
          const estoque = new Estoque();
          let avisos = 0;
          estoque.addEventListener('mudou', () => avisos++);
          estoque.adicionar('borracha', 1);
          let erro;
          try { estoque.retirar('borracha', 5); } catch (e) { erro = e; }
          assert(erro instanceof RangeError, 'Retirar mais do que existe deveria lançar RangeError.');
          equal(estoque.quantidade('borracha'), 1, 'Quantidade depois da tentativa:');
          equal(avisos, 1, 'Eventos mudou (a tentativa inválida não deve emitir):');
        `),
        description: 'Retirada maior que o estoque lança RangeError sem alterar nada',
        hint: 'Valide antes de alterar: `if (atual < quantidade) throw new RangeError(...)`.',
      },
      {
        id: 'cancelar',
        kind: 'test',
        code: c(`
          const estoque = new Estoque();
          let avisos = 0;
          const controle = new AbortController();
          estoque.addEventListener('mudou', () => avisos++, { signal: controle.signal });
          estoque.adicionar('régua', 1);
          controle.abort();
          estoque.adicionar('régua', 1);
          equal(avisos, 1, 'Avisos depois de cancelar a inscrição:');
          equal(Object.keys(estoque), [], 'Propriedades públicas da instância:');
        `),
        description: 'Inscrições podem ser canceladas, e o estado é privado',
        hint: 'Herdando de `EventTarget`, o cancelamento com `AbortController` já funciona. Use um campo `#quantidades` para o estado.',
      },
    ],
    solution: {
      explanation: [
        'O estoque não conhece quem o observa: ele só emite eventos. Interface, relatório e alertas se inscrevem e se desinscrevem sozinhos.',
        'Herdar de `EventTarget` reaproveita a implementação nativa do Observer, inclusive o cancelamento com `AbortController`.',
        'Validar antes de alterar garante que um erro não deixe o estoque em estado intermediário nem emita avisos falsos.',
      ],
      code: {
        javascript: c(`
          class Estoque extends EventTarget {
            #quantidades = new Map();

            quantidade(produto) {
              return this.#quantidades.get(produto) ?? 0;
            }

            adicionar(produto, quantidade) {
              const nova = this.quantidade(produto) + quantidade;
              this.#quantidades.set(produto, nova);
              this.dispatchEvent(new CustomEvent("mudou", { detail: { produto, quantidade: nova } }));
            }

            retirar(produto, quantidade) {
              const atual = this.quantidade(produto);
              if (atual < quantidade) {
                throw new RangeError("Estoque insuficiente de " + produto + ": há " + atual + ".");
              }
              const nova = atual - quantidade;
              this.#quantidades.set(produto, nova);
              this.dispatchEvent(new CustomEvent("mudou", { detail: { produto, quantidade: nova } }));
              if (nova === 0) {
                this.dispatchEvent(new CustomEvent("esgotado", { detail: { produto } }));
              }
            }
          }
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-primeiro-teste',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'introducao-a-testes-automatizados',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'facil',
    title: 'Organizar, agir e verificar',
    description:
      'Complete os dois testes de `aplicarDesconto` usando o executor mínimo da aula. Cada teste deve passar e aparecer com ✓ no console.',
    instructions: [
      'No primeiro teste, a etapa "agir" chama a função com o preço organizado e 10% de desconto.',
      'A etapa "verificar" compara o resultado com 180 usando o método de igualdade estrita do executor.',
      'No segundo teste, verifique que um percentual acima de 100 lança `RangeError`.',
    ],
    hints: [
      'A etapa "agir" é uma única chamada da função testada, com os dados organizados acima dela.',
      '`esperar(valor)` devolve um objeto com `toBe` (igualdade estrita) e `toThrow` (espera um erro).',
      'Para `toThrow`, passe uma **função** para `esperar`, e não o resultado da chamada: `esperar(() => ...)`.',
    ],
    language: 'javascript',
    template:
      '// Executor mínimo das aulas 4.3 a 4.5\n' +
      EXECUTOR +
      '\n' +
      c(`
        function aplicarDesconto(preco, percentual) {
          if (percentual < 0 || percentual > 100) {
            throw new RangeError("Percentual de desconto inválido.");
          }
          return preco - (preco * percentual) / 100;
        }

        teste("aplica 10% de desconto", () => {
          // Organizar
          const preco = 200;
          // Agir
          const resultado = {{acao}};
          // Verificar
          esperar(resultado).{{verificacao}}(180);
        });

        teste("percentual acima de 100 lança RangeError", () => {
          esperar(() => aplicarDesconto(100, 150)).{{erro}}(RangeError);
        });
      `),
    blanks: [
      { id: 'acao', label: 'Agir: chamada da função', size: 24 },
      { id: 'verificacao', label: 'Método de igualdade estrita', size: 6 },
      { id: 'erro', label: 'Método que espera um erro', size: 8 },
    ],
    environment: 'js',
    checks: [
      {
        id: 'desconto',
        kind: 'console',
        patterns: ['^✓ aplica 10% de desconto$'],
        description: 'O teste do desconto passa',
        hint: 'Agir: `aplicarDesconto(preco, 10)`. Verificar: `toBe`.',
      },
      {
        id: 'excecao',
        kind: 'console',
        patterns: ['^✓ percentual acima de 100 lança RangeError$'],
        description: 'O teste da exceção passa',
        hint: 'Use `toThrow`, que executa a função recebida e confere o tipo do erro.',
      },
      {
        id: 'usa-a-funcao',
        kind: 'test',
        code: "equal(aplicarDesconto(200, 10), 180, 'aplicarDesconto(200, 10):');",
        description: 'A função testada continua correta',
        hint: 'Os espaços ficam só nos testes; não altere `aplicarDesconto`.',
      },
      {
        id: 'agir-de-verdade',
        kind: 'source',
        file: 'javascript',
        pattern: 'resultado\\s*=\\s*aplicarDesconto\\(\\s*preco\\s*,\\s*10\\s*\\)',
        description: 'A etapa "agir" chama a função com o preço organizado',
        hint: 'Um teste que compara `180` com `180` sempre passa e não testa nada. Chame `aplicarDesconto(preco, 10)`.',
      },
    ],
    solution: {
      explanation: [
        'Organizar prepara os dados (`preco`), agir executa **uma** operação, verificar compara com o esperado. A estrutura deixa claro o que cada teste cobre.',
        '`toThrow` precisa receber uma função: se a chamada fosse feita fora dela, o erro seria lançado antes de `esperar` existir, e o teste quebraria em vez de passar.',
        'O critério do código-fonte existe porque um teste sem a chamada real (`esperar(180).toBe(180)`) passaria sempre: um teste também pode estar errado.',
      ],
    },
  },
  {
    id: 'javascript-avancado-casos-limite',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'testes-unitarios-na-pratica',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'A conta que não fecha',
    description:
      'Um restaurante divide a conta entre as pessoas da mesa. Com R$ 100,00 para 3 pessoas, o sistema cobra 3 × R$ 33,33 e perde um centavo. Encontre os casos-limite e reescreva `dividirConta`.',
    instructions: [
      '`dividirConta(totalEmCentavos, pessoas)` devolve um array com o valor de cada pessoa, em centavos.',
      'A soma das partes é sempre igual ao total, e as partes diferem em no máximo 1 centavo; os centavos que sobram ficam com as primeiras pessoas.',
      'Lança `RangeError` se `pessoas` não for um inteiro maior ou igual a 1, ou se o total não for um inteiro maior ou igual a 0.',
      'Antes de programar, liste os casos-limite: uma pessoa, conta zerada, total menor que o número de pessoas e entradas inválidas. Use o executor do código inicial para testá-los.',
    ],
    hints: [
      'Arredondar cada parte (`Math.round`) não garante a soma. Trabalhe com a divisão inteira e o resto.',
      '`Math.floor(total / pessoas)` é a parte base; `total % pessoas` é quantas pessoas pagam 1 centavo a mais.',
      'Valide no início: `Number.isInteger(pessoas) && pessoas >= 1` e `Number.isInteger(totalEmCentavos) && totalEmCentavos >= 0`.',
    ],
    starter: {
      javascript:
        EXECUTOR +
        '\n' +
        c(`
          function dividirConta(totalEmCentavos, pessoas) {
            const parte = Math.round(totalEmCentavos / pessoas);
            return Array(pessoas).fill(parte);
          }

          teste("divide R$ 90,00 entre 3", () => {
            esperar(dividirConta(9000, 3).join()).toBe("3000,3000,3000");
          });

          // Escreva aqui os testes dos casos-limite antes de corrigir a função.
        `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'soma',
        kind: 'test',
        code: c(`
          equal(dividirConta(10000, 3), [3334, 3333, 3333], 'R$ 100,00 para 3:');
          equal(dividirConta(1001, 4), [251, 250, 250, 250], 'R$ 10,01 para 4:');
          for (const [total, pessoas] of [[9999, 7], [12345, 6], [1, 1]]) {
            const partes = dividirConta(total, pessoas);
            equal(partes.reduce((a, b) => a + b, 0), total, 'Soma das partes de ' + total + ' para ' + pessoas + ':');
            assert(Math.max(...partes) - Math.min(...partes) <= 1, 'As partes diferem em mais de 1 centavo.');
          }
        `),
        description: 'A soma das partes fecha com o total',
        hint: 'Use a parte base (divisão inteira) e distribua o resto, 1 centavo para cada uma das primeiras pessoas.',
      },
      {
        id: 'limites',
        kind: 'test',
        code: c(`
          equal(dividirConta(5000, 1), [5000], 'Uma pessoa:');
          equal(dividirConta(0, 3), [0, 0, 0], 'Conta zerada:');
          equal(dividirConta(2, 3), [1, 1, 0], 'Total menor que o número de pessoas:');
        `),
        description: 'Uma pessoa, conta zerada e total menor que o número de pessoas',
        hint: 'Com a divisão inteira e o resto, esses casos saem certos sem tratamento especial. Teste-os mesmo assim.',
      },
      {
        id: 'invalidas',
        kind: 'test',
        code: c(`
          for (const [total, pessoas] of [[100, 0], [100, -2], [100, 1.5], [100, '3'], [-1, 2], [10.5, 2]]) {
            let erro;
            try { dividirConta(total, pessoas); } catch (e) { erro = e; }
            assert(erro instanceof RangeError, 'dividirConta(' + total + ', ' + JSON.stringify(pessoas) + ') deveria lançar RangeError.');
          }
        `),
        description: 'Entradas inválidas lançam RangeError',
        hint: 'Sem validação, `Array(0)` devolve uma lista vazia e `Array(-2)` lança outro tipo de erro. Valide antes de calcular.',
      },
    ],
    solution: {
      explanation: [
        'O teste inicial (R$ 90,00 para 3) passava por sorte: a divisão era exata. Os defeitos aparecem nos limites, como divisão com resto, total pequeno e entradas inválidas.',
        'Trabalhar em centavos inteiros e distribuir o resto garante a soma exata, sem arredondamento de ponto flutuante.',
        'Listar casos-limite antes de programar é uma forma de descobrir requisitos: o que deveria acontecer com 0 pessoas? A resposta virou uma regra (RangeError) e um teste.',
      ],
      code: {
        javascript:
          EXECUTOR +
          '\n' +
          c(`
            function dividirConta(totalEmCentavos, pessoas) {
              if (!Number.isInteger(pessoas) || pessoas < 1) {
                throw new RangeError("O número de pessoas deve ser um inteiro maior ou igual a 1.");
              }
              if (!Number.isInteger(totalEmCentavos) || totalEmCentavos < 0) {
                throw new RangeError("O total deve ser um número inteiro de centavos, maior ou igual a 0.");
              }
              const base = Math.floor(totalEmCentavos / pessoas);
              const resto = totalEmCentavos % pessoas;
              return Array.from({ length: pessoas }, (_, i) => base + (i < resto ? 1 : 0));
            }

            teste("divide R$ 90,00 entre 3", () => {
              esperar(dividirConta(9000, 3).join()).toBe("3000,3000,3000");
            });
            teste("distribui o centavo que sobra", () => {
              esperar(dividirConta(10000, 3).join()).toBe("3334,3333,3333");
            });
            teste("total menor que o número de pessoas", () => {
              esperar(dividirConta(2, 3).join()).toBe("1,1,0");
            });
            teste("conta zerada", () => {
              esperar(dividirConta(0, 2).join()).toBe("0,0");
            });
            teste("zero pessoas é inválido", () => {
              esperar(() => dividirConta(100, 0)).toThrow(RangeError);
            });
          `),
      },
    },
  },
  {
    id: 'javascript-avancado-refatorar-com-testes',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'refatoracao-com-seguranca',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'dificil',
    title: 'Frete: de if encadeado para tabela',
    description:
      'Cada nova região exige mais um `else if` em `calcularFrete`. Proteja o comportamento atual com testes de caracterização, troque a cadeia por uma tabela de regiões e só então acrescente a região nova.',
    instructions: [
      'Primeiro, escreva testes que registrem os resultados atuais (por exemplo, `calcularFrete("sul", 2, false)` devolve `23`). Eles precisam continuar passando depois da refatoração.',
      'Substitua a cadeia de `if`/`else if` por uma tabela (objeto ou `Map`) com a tarifa base e o valor por quilo de cada região.',
      'Acrescente a região `"centro-oeste"`: base 22 e 3 por quilo.',
      'Uma região desconhecida deve lançar `RangeError` (hoje devolve `NaN`).',
      'Mantenha o acréscimo de 50% para entrega expressa e o arredondamento em centavos.',
    ],
    hints: [
      'Refatorar é mudar a estrutura sem mudar o comportamento. Por isso os testes vêm antes e a região nova vem depois.',
      'Uma tabela como `{ sudeste: { base: 15, porKg: 2 }, ... }` substitui todos os ramos: a função passa a ser uma consulta e uma conta.',
      'Para regiões desconhecidas: `const tarifa = TARIFAS[regiao]; if (!tarifa) throw new RangeError(...)`. Se usar objeto, prefira `Object.hasOwn(TARIFAS, regiao)` para não aceitar nomes como `"toString"`.',
    ],
    starter: {
      javascript:
        EXECUTOR +
        '\n' +
        c(`
          function calcularFrete(regiao, pesoKg, expresso) {
            let valor;
            if (regiao === "sudeste") {
              valor = 15 + pesoKg * 2;
            } else if (regiao === "sul") {
              valor = 18 + pesoKg * 2.5;
            } else if (regiao === "nordeste") {
              valor = 25 + pesoKg * 3.5;
            } else if (regiao === "norte") {
              valor = 30 + pesoKg * 4;
            }
            if (expresso) {
              valor = valor * 1.5;
            }
            return Math.round(valor * 100) / 100;
          }

          // Testes de caracterização: registre o comportamento atual antes de mudar.
          teste("sul, 2 kg, normal", () => {
            esperar(calcularFrete("sul", 2, false)).toBe(23);
          });
        `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'comportamento',
        kind: 'test',
        code: c(`
          const casos = [
            ['sudeste', 1, false, 17], ['sudeste', 3.5, true, 33],
            ['sul', 2, false, 23], ['sul', 0.3, true, 28.13],
            ['nordeste', 4, false, 39], ['nordeste', 1.2, true, 43.8],
            ['norte', 2.5, false, 40], ['norte', 10, true, 105],
          ];
          for (const [regiao, peso, expresso, esperado] of casos) {
            equal(calcularFrete(regiao, peso, expresso), esperado, 'calcularFrete("' + regiao + '", ' + peso + ', ' + expresso + '):');
          }
        `),
        description: 'As regiões existentes mantêm exatamente os mesmos valores',
        hint: 'Rode seus testes de caracterização depois de cada passo da refatoração. Confira as tarifas copiadas para a tabela.',
      },
      {
        id: 'nova-regiao',
        kind: 'test',
        code: c(`
          equal(calcularFrete('centro-oeste', 2, false), 28, 'centro-oeste, 2 kg:');
          equal(calcularFrete('centro-oeste', 1, true), 37.5, 'centro-oeste, 1 kg, expresso:');
        `),
        description: 'A região centro-oeste foi acrescentada',
        hint: 'Com a tabela pronta, a nova região é uma linha: `"centro-oeste": { base: 22, porKg: 3 }`.',
      },
      {
        id: 'desconhecida',
        kind: 'test',
        code: c(`
          for (const regiao of ['sudoeste', 'toString', '']) {
            let erro;
            try { calcularFrete(regiao, 1, false); } catch (e) { erro = e; }
            assert(erro instanceof RangeError, 'calcularFrete("' + regiao + '") deveria lançar RangeError.');
          }
        `),
        description: 'Região desconhecida lança RangeError',
        hint: 'Verifique se a região existe na tabela antes de calcular. `"toString"` existe em todo objeto pela cadeia de protótipos: use `Object.hasOwn` ou um `Map`.',
      },
      {
        id: 'sem-cadeia',
        kind: 'source',
        file: 'javascript',
        pattern: 'else\\s+if',
        absent: true,
        description: 'A cadeia de else if foi substituída por uma tabela',
        hint: 'Guarde as tarifas em uma estrutura de dados e consulte-a pela região.',
      },
    ],
    solution: {
      explanation: [
        'Os testes de caracterização registram o que o código faz hoje, mesmo sem especificação. Eles permitem refatorar em passos pequenos, conferindo que nada mudou.',
        'A tabela separa dados (tarifas) de regras (base + peso, expresso, arredondamento). Uma região nova passa a ser uma linha de dados, não um ramo de código.',
        'Mudança de comportamento (região nova, `RangeError`) vem depois da refatoração, em um passo próprio e com testes novos.',
      ],
      code: {
        javascript:
          EXECUTOR +
          '\n' +
          c(`
            const TARIFAS = new Map([
              ["sudeste", { base: 15, porKg: 2 }],
              ["sul", { base: 18, porKg: 2.5 }],
              ["nordeste", { base: 25, porKg: 3.5 }],
              ["norte", { base: 30, porKg: 4 }],
              ["centro-oeste", { base: 22, porKg: 3 }],
            ]);
            const ACRESCIMO_EXPRESSO = 1.5;

            function calcularFrete(regiao, pesoKg, expresso) {
              const tarifa = TARIFAS.get(regiao);
              if (!tarifa) throw new RangeError("Região sem tarifa de frete: " + regiao);
              const valor = (tarifa.base + pesoKg * tarifa.porKg) * (expresso ? ACRESCIMO_EXPRESSO : 1);
              return Math.round(valor * 100) / 100;
            }

            teste("sul, 2 kg, normal", () => {
              esperar(calcularFrete("sul", 2, false)).toBe(23);
            });
            teste("norte, 10 kg, expresso", () => {
              esperar(calcularFrete("norte", 10, true)).toBe(105);
            });
            teste("região desconhecida", () => {
              esperar(() => calcularFrete("sudoeste", 1, false)).toThrow(RangeError);
            });
          `),
      },
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 5: Estruturas de dados, desempenho e segurança
  // ---------------------------------------------------------------------------
  {
    id: 'javascript-avancado-map-ou-objeto',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'map-set-e-o-protocolo-de-iteracao',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'O contador que quebra com "constructor"',
    description:
      'Um contador de palavras funciona com textos comuns, mas dá resultados absurdos com um texto sobre JavaScript que cita "constructor" e "__proto__". Descubra o motivo e escolha estruturas adequadas.',
    instructions: [
      '`contarPalavras(texto)` devolve um `Map` de palavra (em minúsculas) para quantidade, na ordem da primeira aparição.',
      'Palavras são sequências de letras, números ou `_`; pontuação e espaços separam palavras.',
      'O resultado precisa estar correto para qualquer palavra, inclusive `constructor`, `__proto__` e `toString`.',
      '`palavrasUnicas(texto)` devolve um array com as palavras sem repetição, na ordem da primeira aparição.',
    ],
    hints: [
      'Rode o código inicial com `contarPalavras("constructor constructor")` e veja o valor. De onde vem `contagem["constructor"]` antes de qualquer atribuição?',
      'Objetos literais herdam de `Object.prototype`: chaves como `constructor` e `toString` já "existem", e `__proto__` é especial. Um `Map` não tem chaves herdadas.',
      'Para extrair as palavras: `texto.toLowerCase().match(/[\\p{L}\\p{N}_]+/gu) ?? []`. Para as únicas: `[...new Set(palavras)]`.',
    ],
    starter: {
      javascript: c(`
        function contarPalavras(texto) {
          const contagem = {};
          for (const palavra of texto.toLowerCase().split(" ")) {
            contagem[palavra] = (contagem[palavra] || 0) + 1;
          }
          return contagem;
        }
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'mapa',
        kind: 'test',
        code: c(`
          const resultado = contarPalavras('Olá, mundo! Olá de novo.');
          assert(resultado instanceof Map, 'contarPalavras deve devolver um Map.');
          equal([...resultado], [['olá', 2], ['mundo', 1], ['de', 1], ['novo', 1]], 'Entradas do Map:');
        `),
        description: 'Devolve um Map, sem pontuação, na ordem de aparição',
        hint: 'Extraia as palavras com uma expressão regular e use `mapa.set(palavra, (mapa.get(palavra) ?? 0) + 1)`.',
      },
      {
        id: 'chaves-especiais',
        kind: 'test',
        code: c(`
          const resultado = contarPalavras('constructor __proto__ toString constructor hasOwnProperty');
          equal(resultado.get('constructor'), 2, 'constructor:');
          equal(resultado.get('__proto__'), 1, '__proto__:');
          equal(resultado.get('tostring'), 1, 'tostring:');
          equal(resultado.get('hasownproperty'), 1, 'hasownproperty:');
          equal(resultado.size, 4, 'Quantidade de palavras diferentes:');
        `),
        description: 'Palavras que coincidem com propriedades herdadas são contadas corretamente',
        hint: 'Em um objeto comum, `contagem["constructor"]` começa como a função `Object`. O `Map` não herda chaves.',
      },
      {
        id: 'unicas',
        kind: 'test',
        code: c(`
          equal(palavrasUnicas('A casa, a CASA e a rua.'), ['a', 'casa', 'e', 'rua'], 'palavrasUnicas:');
          equal(palavrasUnicas(''), [], 'Texto vazio:');
          equal(contarPalavras('   ').size, 0, 'contarPalavras com texto só de espaços:');
        `),
        description: 'palavrasUnicas remove repetições mantendo a ordem',
        hint: 'Um `Set` guarda valores sem repetição e preserva a ordem de inserção.',
      },
    ],
    solution: {
      explanation: [
        'Objetos literais herdam de `Object.prototype`. `contagem["constructor"]` já é uma função antes da primeira contagem, e `contagem["__proto__"] = 1` tenta trocar o protótipo em vez de criar uma chave.',
        '`Map` é a estrutura feita para dicionários com chaves arbitrárias: sem chaves herdadas, com `size` e com ordem de inserção garantida.',
        '`Set` resolve "valores únicos" diretamente. Os dois são iteráveis e podem ser espalhados em arrays.',
      ],
      code: {
        javascript: c(`
          function extrairPalavras(texto) {
            return texto.toLowerCase().match(/[\\p{L}\\p{N}_]+/gu) ?? [];
          }

          function contarPalavras(texto) {
            const contagem = new Map();
            for (const palavra of extrairPalavras(texto)) {
              contagem.set(palavra, (contagem.get(palavra) ?? 0) + 1);
            }
            return contagem;
          }

          function palavrasUnicas(texto) {
            return [...new Set(extrairPalavras(texto))];
          }
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-calculo-no-worker',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'web-workers-e-tarefas-longas',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'dificil',
    title: 'Um cálculo longo fora da thread principal',
    description:
      'Contar os números primos até alguns milhões trava a página: nenhum clique responde enquanto o cálculo roda. Mova o cálculo para um Web Worker e mantenha a interface responsiva.',
    instructions: [
      'Crie `contarPrimosNoWorker(limite)`, que devolve uma promise com a quantidade de primos menores ou iguais a `limite`.',
      'O cálculo deve rodar em um Worker criado a partir de um `Blob` (no laboratório, não há arquivos separados).',
      'Encerre o Worker depois de receber a resposta e rejeite a promise se ele emitir um erro.',
      'O botão "Calcular" deve mostrar "Calculando..." e, ao terminar, o resultado em `#resultado`.',
    ],
    hints: [
      'Escreva o código do Worker em um texto, crie `new Blob([codigo], { type: "text/javascript" })` e passe `URL.createObjectURL(blob)` para `new Worker(...)`.',
      'Dentro do Worker, `onmessage` recebe o limite em `event.data` e `postMessage(resultado)` devolve a resposta.',
      'Envolva a comunicação em `new Promise((resolve, reject) => { worker.onmessage = ...; worker.onerror = ...; worker.postMessage(limite); })` e chame `worker.terminate()` ao final.',
    ],
    starter: {
      html: c(`
        <label for="limite">Contar primos até</label>
        <input id="limite" type="number" value="2000000">
        <button type="button" id="calcular">Calcular</button>
        <p id="resultado" aria-live="polite"></p>
      `),
      javascript: c(`
        function contarPrimos(limite) {
          const composto = new Uint8Array(limite + 1);
          let total = 0;
          for (let n = 2; n <= limite; n++) {
            if (composto[n]) continue;
            total++;
            for (let m = n * n; m <= limite; m += n) composto[m] = 1;
          }
          return total;
        }

        document.querySelector("#calcular").addEventListener("click", () => {
          const limite = Number(document.querySelector("#limite").value);
          document.querySelector("#resultado").textContent = "Calculando...";
          // Trava a página enquanto calcula:
          document.querySelector("#resultado").textContent = contarPrimos(limite) + " primos";
        });
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'resultado',
        kind: 'test',
        code: c(`
          assert(typeof contarPrimosNoWorker === 'function', 'contarPrimosNoWorker não existe.');
          const promessa = contarPrimosNoWorker(100);
          assert(promessa instanceof Promise, 'contarPrimosNoWorker deve devolver uma promise.');
          equal(await promessa, 25, 'Primos até 100:');
          equal(await contarPrimosNoWorker(1000000), 78498, 'Primos até 1 000 000:');
        `),
        description: 'A função devolve a quantidade correta de primos',
        hint: 'Reaproveite o algoritmo de `contarPrimos` dentro do texto do Worker.',
      },
      {
        id: 'responsivo',
        kind: 'test',
        code: c(`
          let terminou = false;
          const promessa = contarPrimosNoWorker(3000000).then((total) => { terminou = true; return total; });
          await new Promise((resolve) => setTimeout(resolve, 0));
          assert(!terminou, 'O temporizador só rodou depois do cálculo: ele ainda bloqueia a thread principal.');
          equal(await promessa, 216816, 'Primos até 3 000 000:');
        `),
        description: 'A thread principal continua livre durante o cálculo',
        hint: 'Se o cálculo roda antes de `contarPrimosNoWorker` retornar, ele está na thread principal. Ele precisa estar no código do Worker.',
      },
      {
        id: 'interface',
        kind: 'test',
        code: c(`
          document.querySelector('#limite').value = '1000';
          document.querySelector('#calcular').click();
          equal(document.querySelector('#resultado').textContent, 'Calculando...', 'Texto logo depois do clique:');
          await new Promise((resolve) => setTimeout(resolve, 1500));
          equal(document.querySelector('#resultado').textContent, '168 primos', 'Texto ao terminar:');
        `),
        description: 'A interface mostra o andamento e o resultado',
        hint: 'No clique, mostre "Calculando..." e atualize o texto dentro do `then` (ou depois de um `await`).',
      },
      {
        id: 'worker',
        kind: 'source',
        file: 'javascript',
        pattern: 'new Worker\\([\\s\\S]*terminate\\(',
        description: 'Um Worker é criado e encerrado',
        hint: 'Crie o Worker com `new Worker(URL.createObjectURL(blob))` e chame `worker.terminate()` ao receber a resposta.',
      },
    ],
    solution: {
      explanation: [
        'A thread principal desenha a página e trata eventos. Uma tarefa longa nela impede tudo isso, e a página parece travada.',
        'O Worker roda em outra thread, com seu próprio escopo e sem acesso ao DOM. A comunicação é por mensagens copiadas (`postMessage`).',
        'Envolver o Worker em uma promise dá uma interface simples (`await contarPrimosNoWorker(n)`) e um lugar único para encerrá-lo e tratar erros.',
      ],
      code: {
        javascript: c(`
          const CODIGO_DO_WORKER = \`
            onmessage = (event) => {
              const limite = event.data;
              const composto = new Uint8Array(limite + 1);
              let total = 0;
              for (let n = 2; n <= limite; n++) {
                if (composto[n]) continue;
                total++;
                for (let m = n * n; m <= limite; m += n) composto[m] = 1;
              }
              postMessage(total);
            };
          \`;

          function contarPrimosNoWorker(limite) {
            const blob = new Blob([CODIGO_DO_WORKER], { type: "text/javascript" });
            const endereco = URL.createObjectURL(blob);
            const worker = new Worker(endereco);
            return new Promise((resolve, reject) => {
              worker.onmessage = (event) => resolve(event.data);
              worker.onerror = (event) => reject(new Error(event.message));
              worker.postMessage(limite);
            }).finally(() => {
              worker.terminate();
              URL.revokeObjectURL(endereco);
            });
          }

          document.querySelector("#calcular").addEventListener("click", async () => {
            const limite = Number(document.querySelector("#limite").value);
            const resultado = document.querySelector("#resultado");
            resultado.textContent = "Calculando...";
            try {
              resultado.textContent = (await contarPrimosNoWorker(limite)) + " primos";
            } catch (erro) {
              resultado.textContent = "Não foi possível calcular: " + erro.message;
            }
          });
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-validar-origem-da-mensagem',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'seguranca-em-aplicacoes-front-end-dados-nao-confiaveis-e-mensagens-entre-janelas',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'dificil',
    title: 'Mensagens de origem não confiável',
    description:
      'A página recebe avisos de um painel administrativo por `postMessage`. O ouvinte atual tem três falhas de segurança. Corrija todas.',
    instructions: [
      'Aceite mensagens apenas de origens que estão **exatamente** em `ORIGENS_PERMITIDAS`.',
      'Aceite apenas dados com o formato `{ tipo: "aviso", texto: <texto com até 200 caracteres> }`; ignore todo o resto.',
      'Exiba o texto como texto: marcação recebida não pode ser interpretada.',
      'Mantenha `ORIGENS_PERMITIDAS` e o elemento `#aviso`.',
    ],
    hints: [
      'Teste a verificação atual com a origem `https://escola.example.atacante.net`: ela passa em `includes`?',
      'Valide a estrutura antes de usar: `typeof dados === "object"`, `dados !== null`, `dados.tipo === "aviso"`, `typeof dados.texto === "string"` e o tamanho.',
      'Troque `innerHTML` por `textContent` e compare a origem com `ORIGENS_PERMITIDAS.includes(evento.origin)` (uma comparação exata com cada item da lista).',
    ],
    starter: {
      html: '<p id="aviso">Nenhum aviso.</p>\n',
      javascript: c(`
        const ORIGENS_PERMITIDAS = ["https://painel.escola.example"];

        window.addEventListener("message", (evento) => {
          if (evento.origin.includes("escola.example")) {
            document.querySelector("#aviso").innerHTML = evento.data.texto;
          }
        });
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'aceita-valida',
        kind: 'test',
        code: c(`
          const aviso = document.querySelector('#aviso');
          aviso.textContent = 'Nenhum aviso.';
          window.dispatchEvent(new MessageEvent('message', { origin: 'https://painel.escola.example', data: { tipo: 'aviso', texto: 'Aula cancelada hoje.' } }));
          equal(aviso.textContent, 'Aula cancelada hoje.', 'Aviso exibido:');
        `),
        description: 'Avisos válidos da origem permitida são exibidos',
        hint: 'A mensagem do painel tem origem e formato válidos: ela precisa continuar funcionando.',
      },
      {
        id: 'origem',
        kind: 'test',
        code: c(`
          const aviso = document.querySelector('#aviso');
          aviso.textContent = 'Nenhum aviso.';
          for (const origem of ['https://escola.example.atacante.net', 'https://atacante.example/escola.example', 'http://painel.escola.example', 'null']) {
            window.dispatchEvent(new MessageEvent('message', { origin: origem, data: { tipo: 'aviso', texto: 'Falso' } }));
          }
          equal(aviso.textContent, 'Nenhum aviso.', 'Texto depois de mensagens de outras origens:');
        `),
        description: 'Mensagens de outras origens são ignoradas',
        hint: '`includes` em um texto aceita qualquer origem que contenha o trecho. Compare a origem inteira com a lista.',
      },
      {
        id: 'formato',
        kind: 'test',
        code: c(`
          const aviso = document.querySelector('#aviso');
          aviso.textContent = 'Nenhum aviso.';
          const origin = 'https://painel.escola.example';
          for (const data of ['texto solto', null, { tipo: 'comando', texto: 'apagar' }, { tipo: 'aviso', texto: 42 }, { tipo: 'aviso', texto: 'x'.repeat(201) }]) {
            try {
              window.dispatchEvent(new MessageEvent('message', { origin, data }));
            } catch (e) { throw new Error('O ouvinte lançou um erro com dados inválidos: ' + e.message); }
          }
          equal(aviso.textContent, 'Nenhum aviso.', 'Texto depois de dados fora do formato:');
        `),
        description: 'Dados fora do formato esperado são ignorados',
        hint: 'Valide tipo, presença e tamanho de cada campo antes de usar a mensagem. Com `null`, acessar `data.texto` lançaria um erro.',
      },
      {
        id: 'texto',
        kind: 'test',
        code: c(`
          const aviso = document.querySelector('#aviso');
          const marcacao = '<img src="x" onerror="window.__invadido = true"><b>Oi</b>';
          window.dispatchEvent(new MessageEvent('message', { origin: 'https://painel.escola.example', data: { tipo: 'aviso', texto: marcacao } }));
          equal(aviso.children.length, 0, 'Elementos criados a partir da mensagem:');
          equal(aviso.textContent, marcacao, 'Texto exibido:');
        `),
        description: 'O texto recebido não é interpretado como HTML',
        hint: 'Use `textContent`: o navegador mostra os caracteres `<` e `>` em vez de criar elementos.',
      },
    ],
    solution: {
      explanation: [
        'Falha 1: `includes` aceita qualquer origem que contenha o trecho (`escola.example.atacante.net`). A comparação precisa ser exata, contra uma lista explícita.',
        'Falha 2: a mensagem é um dado externo. Sem validar a estrutura, um formato inesperado quebra o ouvinte ou executa ações não previstas.',
        'Falha 3: `innerHTML` com conteúdo recebido é uma injeção de HTML (XSS de DOM). `textContent` exibe o mesmo conteúdo como texto.',
      ],
      code: {
        javascript: c(`
          const ORIGENS_PERMITIDAS = ["https://painel.escola.example"];
          const TAMANHO_MAXIMO = 200;

          function avisoValido(dados) {
            return (
              typeof dados === "object" &&
              dados !== null &&
              dados.tipo === "aviso" &&
              typeof dados.texto === "string" &&
              dados.texto.length <= TAMANHO_MAXIMO
            );
          }

          window.addEventListener("message", (evento) => {
            if (!ORIGENS_PERMITIDAS.includes(evento.origin)) return;
            if (!avisoValido(evento.data)) return;
            document.querySelector("#aviso").textContent = evento.data.texto;
          });
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-biblioteca-documentada',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'contratos-de-tipos-com-jsdoc-e-verificacao-no-editor',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: utilitários de progresso com contrato',
    description:
      'Crie um pequeno conjunto de funções para resumir o progresso em um curso. Cada função deve ter o contrato documentado com JSDoc, validar os dados recebidos e não alterar o que recebe.',
    instructions: [
      'Documente o tipo `Aula` com `@typedef`: `titulo` (texto), `modulo` (número inteiro), `minutos` (número) e `concluida` (booleano).',
      '`validarAula(valor)` devolve a aula se ela respeita o tipo e lança `TypeError` com o nome do campo inválido na mensagem.',
      '`resumirCurso(aulas)` valida cada aula e devolve `{ total, concluidas, percentual, minutosRestantes }`, com o percentual arredondado para inteiro (0 em um curso sem aulas).',
      '`agruparPorModulo(aulas)` devolve um `Map` de número do módulo para a lista de títulos, com os módulos em ordem crescente, sem alterar o array recebido.',
      'Documente parâmetros e retornos de todas as funções com `@param` e `@returns`.',
    ],
    hints: [
      'Comece pelo `@typedef {Object} Aula` com uma linha `@property` para cada campo. Ele serve de especificação para `validarAula`.',
      'Em `validarAula`, teste um campo por vez e lance `new TypeError("Campo inválido: minutos")`, por exemplo. Use `Number.isInteger` para o módulo.',
      'Para agrupar em ordem, ordene uma **cópia** (`[...aulas].sort(...)` ou `toSorted`) e use `mapa.set(modulo, [...(mapa.get(modulo) ?? []), titulo])`.',
    ],
    starter: {
      javascript: c(`
        // @ts-check
        // Documente o tipo Aula e as funções com JSDoc.

        function validarAula(valor) {}

        function resumirCurso(aulas) {}

        function agruparPorModulo(aulas) {}
      `),
    },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'validar',
        kind: 'test',
        code: c(`
          const valida = { titulo: 'Closures', modulo: 1, minutos: 75, concluida: false };
          equal(validarAula(valida), valida, 'Aula válida:');
          const casos = [
            [{ ...valida, titulo: 3 }, 'titulo'],
            [{ ...valida, modulo: 1.5 }, 'modulo'],
            [{ ...valida, minutos: '75' }, 'minutos'],
            [{ ...valida, concluida: 'sim' }, 'concluida'],
          ];
          for (const [aula, campo] of casos) {
            let erro;
            try { validarAula(aula); } catch (e) { erro = e; }
            assert(erro instanceof TypeError, 'Campo ' + campo + ' inválido deveria lançar TypeError.');
            assert(erro.message.includes(campo), 'A mensagem deveria citar o campo ' + campo + ': ' + erro.message);
          }
          let erroNulo;
          try { validarAula(null); } catch (e) { erroNulo = e; }
          assert(erroNulo instanceof TypeError, 'validarAula(null) deveria lançar TypeError.');
        `),
        description: 'validarAula aceita aulas válidas e aponta o campo inválido',
        hint: 'Verifique primeiro se o valor é um objeto não nulo; depois, cada campo com `typeof` (e `Number.isInteger` para o módulo).',
      },
      {
        id: 'resumo',
        kind: 'test',
        code: c(`
          const aulas = [
            { titulo: 'Hoisting', modulo: 1, minutos: 75, concluida: true },
            { titulo: 'Protótipos', modulo: 2, minutos: 80, concluida: false },
            { titulo: 'Escopo', modulo: 1, minutos: 70, concluida: false },
          ];
          equal(resumirCurso(aulas), { total: 3, concluidas: 1, percentual: 33, minutosRestantes: 150 }, 'Resumo:');
          equal(resumirCurso([]), { total: 0, concluidas: 0, percentual: 0, minutosRestantes: 0 }, 'Curso sem aulas:');
          let erro;
          try { resumirCurso([{ titulo: 'X', modulo: 1, minutos: 10 }]); } catch (e) { erro = e; }
          assert(erro instanceof TypeError, 'resumirCurso deve validar as aulas.');
        `),
        description: 'resumirCurso calcula o resumo e valida os dados',
        hint: 'Use `validarAula` em cada aula; o percentual é `Math.round((concluidas / total) * 100)`, com cuidado para `total === 0`.',
      },
      {
        id: 'agrupar',
        kind: 'test',
        code: c(`
          const aulas = [
            { titulo: 'Protótipos', modulo: 2, minutos: 80, concluida: false },
            { titulo: 'Hoisting', modulo: 1, minutos: 75, concluida: true },
            { titulo: 'Workers', modulo: 5, minutos: 75, concluida: false },
            { titulo: 'Escopo', modulo: 1, minutos: 70, concluida: false },
          ];
          const copia = JSON.stringify(aulas);
          const grupos = agruparPorModulo(aulas);
          assert(grupos instanceof Map, 'agruparPorModulo deve devolver um Map.');
          equal([...grupos], [[1, ['Hoisting', 'Escopo']], [2, ['Protótipos']], [5, ['Workers']]], 'Grupos:');
          equal(JSON.stringify(aulas), copia, 'O array recebido foi alterado:');
        `),
        description: 'agruparPorModulo devolve um Map ordenado sem alterar a entrada',
        hint: 'Ordene uma cópia por `modulo` (a ordenação é estável e mantém a ordem original dentro do módulo) e preencha o `Map`.',
      },
      {
        id: 'typedef',
        kind: 'source',
        file: 'javascript',
        pattern: '@typedef\\s*\\{(Object|object)\\}\\s*Aula',
        description: 'O tipo Aula está documentado com @typedef',
        hint: 'Acima das funções: `/** @typedef {Object} Aula @property {string} titulo ... */`.',
      },
      {
        id: 'contratos',
        kind: 'source',
        file: 'javascript',
        pattern:
          '^(?=[\\s\\S]*@param\\s*\\{(Aula\\[\\]|Array<Aula>)\\})(?=(?:[\\s\\S]*?@returns?\\s*\\{){3})',
        description: 'As funções documentam parâmetros e retornos',
        hint: 'Use `@param {Aula[]} aulas` e um `@returns {...}` em cada uma das três funções.',
      },
    ],
    solution: {
      explanation: [
        'O `@typedef` documenta o formato uma vez; o editor usa esse contrato para apontar erros com `// @ts-check`, e `validarAula` aplica o mesmo contrato em tempo de execução, para dados que chegam de fora.',
        'JSDoc não impede valores errados durante a execução. Por isso dados externos continuam sendo validados (módulo 3), com erros que dizem qual campo falhou.',
        '`Map` mantém as chaves numéricas na ordem de inserção, e ordenar uma cópia evita efeitos colaterais em quem chamou a função.',
      ],
      code: {
        javascript: c(`
          // @ts-check

          /**
           * @typedef {Object} Aula
           * @property {string} titulo - Título exibido no currículo.
           * @property {number} modulo - Número do módulo, inteiro a partir de 1.
           * @property {number} minutos - Duração estimada, em minutos.
           * @property {boolean} concluida - Se a aula já foi concluída.
           */

          /**
           * Confere se um valor tem o formato de uma aula.
           * @param {unknown} valor - Dado recebido de fora (JSON, armazenamento).
           * @returns {Aula} A própria aula, se for válida.
           * @throws {TypeError} Com o nome do primeiro campo inválido.
           */
          function validarAula(valor) {
            if (typeof valor !== "object" || valor === null) throw new TypeError("A aula deve ser um objeto.");
            const aula = /** @type {Record<string, unknown>} */ (valor);
            if (typeof aula.titulo !== "string") throw new TypeError("Campo inválido: titulo");
            if (!Number.isInteger(aula.modulo)) throw new TypeError("Campo inválido: modulo");
            if (typeof aula.minutos !== "number" || Number.isNaN(aula.minutos)) throw new TypeError("Campo inválido: minutos");
            if (typeof aula.concluida !== "boolean") throw new TypeError("Campo inválido: concluida");
            return /** @type {Aula} */ (valor);
          }

          /**
           * Resume o progresso de um curso.
           * @param {Aula[]} aulas
           * @returns {{ total: number, concluidas: number, percentual: number, minutosRestantes: number }}
           */
          function resumirCurso(aulas) {
            const validas = aulas.map(validarAula);
            const concluidas = validas.filter((aula) => aula.concluida).length;
            const minutosRestantes = validas
              .filter((aula) => !aula.concluida)
              .reduce((soma, aula) => soma + aula.minutos, 0);
            const percentual = validas.length === 0 ? 0 : Math.round((concluidas / validas.length) * 100);
            return { total: validas.length, concluidas, percentual, minutosRestantes };
          }

          /**
           * Agrupa os títulos por módulo, em ordem crescente de módulo.
           * @param {Aula[]} aulas
           * @returns {Map<number, string[]>}
           */
          function agruparPorModulo(aulas) {
            const ordenadas = [...aulas].sort((a, b) => a.modulo - b.modulo);
            const grupos = new Map();
            for (const aula of ordenadas) {
              grupos.set(aula.modulo, [...(grupos.get(aula.modulo) ?? []), aula.titulo]);
            }
            return grupos;
          }
        `),
      },
    },
  },
];
