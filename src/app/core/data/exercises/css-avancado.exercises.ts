import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';
import { EXERCISES_M1_3 } from './css-avancado.m1-3.exercises';
import { EXERCISES_M4_5 } from './css-avancado.m4-5.exercises';

const course = 'css-avancado';

const EXISTING: readonly Exercise[] = [
  {
    id: 'css-avancado-variaveis-e-escopo',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'propriedades-personalizadas-e-escopo',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Tema com propriedades personalizadas',
    description:
      'Propriedades personalizadas seguem a cascata: definidas na raiz, valem para todos; redefinidas em um elemento, valem só ali dentro.',
    instructions: [
      'Em `:root`, defina `--cor-primaria: #2563eb` e `--espaco: 16px`.',
      'Em `.botao`, use as variáveis no fundo (`background-color`) e no `padding`.',
      'Em `.secundario`, redefina apenas `--cor-primaria` para `#60a5fa`, sem repetir o background-color.',
    ],
    hints: [
      'Declare as variáveis em `:root` para que valham na página toda, e leia cada uma com `var(--nome)`.',
      'Propriedades personalizadas são herdadas: redefinir `--cor-primaria` em `.secundario` muda o valor só nesse botão e nos descendentes dele.',
    ],
    starter: {
      html: c(`
        <button class="botao">Começar curso</button>
        <button class="botao secundario">Ver currículo</button>
      `),
      css: c(`
        .botao {
          border: 0;
          border-radius: 8px;
          color: #f8fafc;
        }
      `),
    },
    editable: ['css'],
    environment: 'dom',
    checks: [
      {
        id: 'raiz',
        kind: 'test',
        code: c(`
          const raiz = getComputedStyle(document.documentElement);
          equal(raiz.getPropertyValue('--cor-primaria').trim().toLowerCase(), '#2563eb', '--cor-primaria:');
          equal(raiz.getPropertyValue('--espaco').trim(), '16px', '--espaco:');
        `),
        description: 'As variáveis estão definidas em :root',
        hint: 'Escreva `:root { --cor-primaria: #2563eb; --espaco: 16px; }`.',
      },
      {
        id: 'fundo-principal',
        kind: 'style',
        selector: '.botao:not(.secundario)',
        property: 'background-color',
        equals: ['rgb(37, 99, 235)'],
        description: 'O botão principal tem fundo #2563eb',
        hint: 'Use `background-color: var(--cor-primaria)` em `.botao`.',
      },
      {
        id: 'usa-var',
        kind: 'source',
        file: 'css',
        pattern: 'background(-color)?\\s*:\\s*var\\(\\s*--cor-primaria',
        description: 'O fundo usa var(--cor-primaria)',
        hint: 'O valor do fundo deve vir da variável, não de uma cor escrita diretamente.',
      },
      {
        id: 'padding',
        kind: 'style',
        selector: '.botao',
        property: 'padding-top',
        equals: ['16px'],
        description: 'O padding dos botões vem de --espaco (16px)',
        hint: 'Use `padding: var(--espaco)`.',
      },
      {
        id: 'secundario',
        kind: 'style',
        selector: '.secundario',
        property: 'background-color',
        equals: ['rgb(96, 165, 250)'],
        description: 'O botão secundário tem fundo #60a5fa',
        hint: 'Redefina a variável em `.secundario { --cor-primaria: #60a5fa; }`.',
      },
      {
        id: 'escopo',
        kind: 'css-rule',
        selectorPattern: '\\.secundario',
        property: '--cor-primaria',
        description: 'A cor do secundário foi trocada redefinindo a variável',
        hint: 'Em vez de repetir `background-color`, redefina `--cor-primaria` dentro de `.secundario`: o fundo herda o novo valor.',
      },
    ],
    solution: {
      explanation: [
        'Variáveis são herdadas: redefini-las em um elemento muda o valor para ele e seus descendentes.',
        'Assim, temas e variações mudam só valores, sem duplicar regras.',
      ],
      code: {
        css: c(`
          :root {
            --cor-primaria: #2563eb;
            --espaco: 16px;
          }
          .botao {
            background-color: var(--cor-primaria);
            padding: var(--espaco);
          }
          .secundario {
            --cor-primaria: #60a5fa;
          }
        `),
      },
    },
  },
];

export const EXERCISES: readonly Exercise[] = [...EXISTING, ...EXERCISES_M1_3, ...EXERCISES_M4_5];
