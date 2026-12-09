import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';
import { EXERCISES_M1_3 } from './html-avancado.m1-3.exercises';
import { EXERCISES_M4_5 } from './html-avancado.m4-5.exercises';

const course = 'html-avancado';

const EXISTING: readonly Exercise[] = [
  {
    id: 'html-avancado-botao-acessivel',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'navegacao-por-teclado-e-ordem-de-foco',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Corrija um botão inacessível',
    description:
      'O botão de fechar abaixo funciona com mouse, mas não recebe foco pelo teclado e não tem nome compreensível. Refatore o HTML sem mudar o JavaScript.',
    instructions: [
      'Troque a `div` por um elemento interativo nativo, mantendo a classe `fechar`.',
      'Garanta que o botão não envie formulários (`type="button"`).',
      'Dê ao botão um nome acessível em texto, já que "✕" não diz o que ele faz.',
      'O JavaScript (não editável) continua chamando `fechar()` no clique.',
    ],
    hints: [
      'Uma `div` com `onclick` não recebe foco pelo teclado nem é anunciada como botão. O elemento `<button>` já traz as duas coisas.',
      'Fora de um formulário, use `type="button"`: assim o botão nunca envia nada por engano.',
      'Para manter só o ícone visível, use `aria-label` com o nome do botão.',
    ],
    starter: {
      html: c(`
        <div class="aviso">
          <p>Seu progresso foi salvo.</p>
          <div class="fechar" onclick="fechar()">✕</div>
        </div>
      `),
      javascript: c(`
        function fechar() {
          document.querySelector('.aviso').hidden = true;
        }
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'button',
        kind: 'element',
        selector: 'button.fechar',
        min: 1,
        max: 1,
        description: 'O controle é um button com a classe fechar',
        hint: 'Use `<button class="fechar">`. Ele já recebe foco e responde a Enter e Espaço.',
      },
      {
        id: 'sem-div-clicavel',
        kind: 'element',
        selector: 'div[onclick]',
        min: 0,
        max: 0,
        description: 'Não há mais div com evento de clique',
        hint: 'Remova a `div` clicável: ela não é alcançável pelo teclado.',
      },
      {
        id: 'type',
        kind: 'attribute',
        selector: 'button.fechar',
        attribute: 'type',
        pattern: '^button$',
        flags: 'i',
        description: 'O botão tem type="button"',
        hint: 'Sem `type`, um botão dentro de um formulário é do tipo submit e envia o formulário.',
      },
      {
        id: 'nome-acessivel',
        kind: 'test',
        code: c(`
          const botao = document.querySelector('button.fechar');
          assert(botao, 'Não encontrei o botão.');
          const nome = (botao.getAttribute('aria-label') || botao.textContent || '').trim();
          assert(/[a-zà-ú]{3,}/i.test(nome), 'O nome acessível é "' + nome + '", que não descreve a ação.');
        `),
        description: 'O botão tem um nome que descreve a ação',
        hint: 'Escreva um texto como "Fechar aviso" no botão, ou use `aria-label="Fechar aviso"` mantendo o ✕.',
      },
      {
        id: 'funciona',
        kind: 'test',
        code: c(`
          const botao = document.querySelector('button.fechar');
          botao.click();
          assert(document.querySelector('.aviso').hidden, 'Clicar no botão não fechou o aviso.');
        `),
        description: 'Clicar no botão ainda fecha o aviso',
        hint: 'Mantenha `onclick="fechar()"` no botão (ou o mesmo comportamento).',
      },
    ],
    solution: {
      explanation: [
        '`button` traz foco, ativação por teclado e o papel de botão para tecnologias assistivas.',
        '`aria-label` dá um nome quando o conteúdo visível é só um ícone.',
      ],
      code: {
        html: c(`
          <div class="aviso">
            <p>Seu progresso foi salvo.</p>
            <button type="button" class="fechar" aria-label="Fechar aviso" onclick="fechar()">✕</button>
          </div>
        `),
      },
    },
  },
  {
    id: 'html-avancado-primeira-regra-aria',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'roles-estados-e-propriedades-aria',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'A primeira regra da ARIA',
    description: 'ARIA complementa o HTML, mas não substitui elementos nativos.',
    instructions: ['Escolha a implementação mais adequada.'],
    hints: [
      'A primeira regra da ARIA: se existe um elemento nativo com o papel e o comportamento de que você precisa, use-o.',
      'O HTML não tem um atributo para dizer "este menu está aberto". É aí que a ARIA complementa o elemento nativo.',
    ],
    question:
      'Você precisa de um controle que abre e fecha um menu de navegação. Qual implementação é a mais adequada?',
    options: [
      {
        id: 'a',
        text: '<div role="button" tabindex="0"> com eventos de clique e teclado escritos em JavaScript',
        feedback:
          'Funciona se tudo for implementado à mão, mas recria o que o HTML já oferece e costuma esquecer detalhes como a tecla Espaço.',
      },
      {
        id: 'b',
        text: '<button type="button" aria-expanded="false" aria-controls="menu">Menu</button>',
        feedback:
          'Isso: elemento nativo para o comportamento e ARIA só para o que o HTML não expressa (estado aberto/fechado).',
      },
      {
        id: 'c',
        text: '<span aria-label="Menu"> com evento de clique',
        feedback:
          'Um span não recebe foco nem tem papel de controle; o aria-label sozinho não o torna interativo.',
      },
      {
        id: 'd',
        text: '<a href="#" role="button"> com evento de clique',
        feedback:
          'Links servem para navegar. Usar um link falso como botão confunde o comportamento esperado (Espaço não ativa links).',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Primeira regra da ARIA: se existe um elemento nativo com o comportamento necessário, use-o.',
        '`aria-expanded` informa o estado do menu, algo que o HTML não expressa sozinho; atualize-o com JavaScript.',
      ],
    },
  },
];

export const EXERCISES: readonly Exercise[] = [...EXISTING, ...EXERCISES_M1_3, ...EXERCISES_M4_5];
