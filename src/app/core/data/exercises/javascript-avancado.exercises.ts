import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';
import { EXERCISES_M1_3 } from './javascript-avancado.m1-3.exercises';
import { EXERCISES_M4_5 } from './javascript-avancado.m4-5.exercises';

const course = 'javascript-avancado';

const EXISTING: readonly Exercise[] = [
  {
    id: 'javascript-avancado-contador-com-closure',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'closures-na-pratica',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Contador com estado privado',
    description:
      'Uma closure permite que uma função lembre variáveis do escopo onde foi criada. Use isso para criar contadores independentes, com estado protegido.',
    instructions: [
      'Crie a função `criarContador(inicio)`, com `inicio` padrão 0.',
      'Ela retorna um objeto com os métodos `incrementar()`, que soma 1 e retorna o novo valor, e `valor()`, que retorna o valor atual.',
      'Cada contador criado tem o próprio estado.',
      'O valor não pode ser alterado diretamente de fora (não exponha uma propriedade com o número).',
    ],
    hints: [
      'Declare `let atual = inicio;` dentro de `criarContador` e use essa variável nos métodos.',
      'Os métodos "lembram" de `atual` mesmo depois de `criarContador` terminar: isso é a closure.',
    ],
    starter: { javascript: '// Crie a função criarContador\n' },
    editable: ['javascript'],
    environment: 'js',
    checks: [
      {
        id: 'incrementa',
        kind: 'test',
        code: c(`
          const contador = criarContador();
          equal(contador.incrementar(), 1, 'Primeiro incrementar():');
          equal(contador.incrementar(), 2, 'Segundo incrementar():');
          equal(contador.valor(), 2, 'valor():');
        `),
        description: 'incrementar() soma 1 e retorna o novo valor',
        hint: 'Em `incrementar`, faça `atual += 1` e retorne `atual`.',
      },
      {
        id: 'inicio',
        kind: 'test',
        code: c(`
          const contador = criarContador(10);
          equal(contador.valor(), 10, 'valor() inicial:');
          equal(contador.incrementar(), 11, 'incrementar():');
        `),
        description: 'Aceita um valor inicial',
        hint: 'Use o parâmetro `inicio` como valor inicial da variável interna.',
      },
      {
        id: 'independentes',
        kind: 'test',
        code: c(`
          const a = criarContador();
          const b = criarContador();
          a.incrementar();
          a.incrementar();
          b.incrementar();
          equal(a.valor(), 2, 'Contador a:');
          equal(b.valor(), 1, 'Contador b:');
        `),
        description: 'Cada contador tem estado próprio',
        hint: 'A variável precisa ser declarada dentro de `criarContador`, não fora: assim cada chamada cria uma nova.',
      },
      {
        id: 'privado',
        kind: 'test',
        code: c(`
          const contador = criarContador(5);
          const numeros = Object.keys(contador).filter((chave) => typeof contador[chave] === 'number');
          equal(numeros, [], 'Propriedades numéricas expostas:');
          for (const chave of Object.keys(contador)) {
            if (typeof contador[chave] !== 'function') contador[chave] = 999;
          }
          equal(contador.valor(), 5, 'valor() depois de tentar alterar o objeto:');
        `),
        description: 'O valor não pode ser alterado de fora',
        hint: 'Não guarde o número em uma propriedade do objeto retornado; deixe-o só na variável da closure.',
      },
    ],
    solution: {
      explanation: [
        'Cada chamada de `criarContador` cria um novo escopo com sua própria variável `atual`.',
        'Os métodos retornados mantêm acesso a ela, mas nenhum código externo consegue alterá-la diretamente.',
      ],
      code: {
        javascript: c(`
          function criarContador(inicio = 0) {
            let atual = inicio;
            return {
              incrementar() {
                atual += 1;
                return atual;
              },
              valor() {
                return atual;
              },
            };
          }
        `),
      },
    },
  },
  {
    id: 'javascript-avancado-valor-do-this',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'as-regras-do-this',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'Qual é o valor de this?',
    description:
      'O this depende de como a função é chamada, e arrow functions seguem uma regra própria.',
    instructions: ['Analise o código e escolha a saída.'],
    hints: [
      'Em `curso.normal()`, a função é chamada como método: `this` é o objeto antes do ponto.',
      'Uma arrow function não tem `this` próprio: usa o do escopo onde foi escrita. No nível superior de um módulo, esse valor é `undefined`.',
      '`typeof solta` não chama a função: só pergunta o tipo do valor guardado na variável.',
    ],
    question:
      'O código abaixo está em um módulo (`<script type="module">`). O que ele exibe no console?',
    code: {
      language: 'javascript',
      code: c(`
        const curso = {
          nome: "JavaScript",
          normal() {
            return this.nome;
          },
          seta: () => typeof this,
        };
        const solta = curso.normal;
        console.log(curso.normal(), curso.seta(), typeof solta);
      `),
    },
    options: [
      {
        id: 'a',
        text: 'JavaScript object function',
        feedback:
          'A arrow function não recebe o this do objeto: ela usa o this do escopo onde foi escrita, fora do objeto.',
      },
      {
        id: 'b',
        text: 'JavaScript undefined function',
        feedback:
          'Correto. normal() é chamado como método (this = curso). A arrow usa o this do módulo, que é undefined. E solta continua sendo uma função.',
      },
      {
        id: 'c',
        text: 'undefined undefined undefined',
        feedback: 'Ao chamar curso.normal(), o this é o objeto antes do ponto: curso.',
      },
      {
        id: 'd',
        text: 'Um TypeError',
        feedback:
          'Nada aqui chama uma função sem this de forma inválida: solta só é atribuída, não chamada.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Chamada como método (`obj.metodo()`): this é o objeto antes do ponto.',
        'Arrow functions não têm this próprio: usam o do escopo léxico. Em módulos ES, o this no topo é undefined.',
        'Se `solta()` fosse chamada, perderia o vínculo com curso; `bind` resolve isso.',
      ],
    },
  },
];

export const EXERCISES: readonly Exercise[] = [...EXISTING, ...EXERCISES_M1_3, ...EXERCISES_M4_5];
