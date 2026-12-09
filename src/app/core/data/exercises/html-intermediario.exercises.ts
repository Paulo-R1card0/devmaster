import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';
import { EXERCISES_M1_M3 } from './html-intermediario.m1-3.exercises';
import { EXERCISES_M4_M5 } from './html-intermediario.m4-5.exercises';

const course = 'html-intermediario';

export const EXERCISES: readonly Exercise[] = [
  {
    id: 'html-intermediario-semantica-verdadeiro-ou-falso',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'por-que-a-semantica-importa',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'facil',
    title: 'Mitos e fatos sobre semântica',
    description:
      'Semântica é sobre significado, não sobre aparência. Teste se essa diferença ficou clara.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    hints: [
      'Separe duas perguntas: o que muda na tela e o que muda para quem usa um leitor de tela ou um buscador.',
      'Elementos semânticos trazem significado e, no caso dos interativos, comportamento de teclado; a aparência vem do CSS.',
    ],
    statements: [
      {
        id: 'aparencia',
        text: 'Trocar uma div por nav muda a aparência padrão do conteúdo.',
        answer: false,
        justification:
          'Falso. nav e div são exibidos da mesma forma (como blocos). A diferença está no significado, usado por tecnologias assistivas e buscadores.',
        hint: 'Pense no que muda para quem vê a página e para quem a lê com um leitor de tela.',
      },
      {
        id: 'regioes',
        text: 'Leitores de tela permitem saltar diretamente para regiões como nav e main.',
        answer: true,
        justification:
          'Verdadeiro. Esses elementos viram pontos de referência (landmarks), e o usuário pode pular para eles sem ouvir a página inteira.',
        hint: 'Reveja o que a aula diz sobre pontos de referência.',
      },
      {
        id: 'varios-main',
        text: 'Uma página pode exibir vários elementos main ao mesmo tempo.',
        answer: false,
        justification:
          'Falso. Só pode haver um main visível por página: ele representa o conteúdo principal, único daquela página.',
        hint: 'Reveja qual é a função do main e quantas vezes ele aparece.',
      },
      {
        id: 'button',
        text: 'Um button recebe foco pelo teclado e é ativado com Enter ou Espaço sem código extra.',
        answer: true,
        justification:
          'Verdadeiro. Elementos nativos trazem esses comportamentos prontos; uma div clicável precisaria de tabindex, role e tratamento de teclado.',
        hint: 'Compare um elemento interativo nativo com uma div com evento de clique.',
      },
    ],
    solution: {
      explanation: [
        'Elementos semânticos não mudam a aparência: mudam o significado.',
        'Esse significado é usado por leitores de tela, buscadores e por quem mantém o código.',
      ],
    },
  },
  {
    id: 'html-intermediario-pagina-semantica',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'elementos-de-estrutura-header-nav-main-e-footer',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'medio',
    title: 'Desafio: esqueleto semântico de um blog',
    description:
      'Monte a estrutura da página inicial de um blog usando os elementos de estrutura e deixe o menu na horizontal com CSS.',
    instructions: [
      'Crie um `header` com o nome do blog em um `h1` e um `nav` com pelo menos três links organizados em uma lista.',
      'Crie um único `main` com pelo menos um `article`; cada artigo deve ter um título `h2`.',
      'Crie um `footer` fora do `main`, com um texto de rodapé.',
      'No CSS, faça os itens do menu ficarem lado a lado.',
    ],
    hints: [
      'Uma lista de links é `nav > ul > li > a`.',
      'Para colocar os itens lado a lado, `display: flex` na `ul` é uma boa opção.',
    ],
    starter: {
      html: c(`
        <!DOCTYPE html>
        <html lang="pt-BR">
          <head>
            <meta charset="UTF-8">
            <title>Blog</title>
          </head>
          <body>
            <!-- Monte a estrutura aqui -->
          </body>
        </html>
      `),
      css: 'body {\n  font-family: system-ui, sans-serif;\n  margin: 0 auto;\n  max-width: 900px;\n  padding: 16px;\n}\n',
    },
    editable: ['html', 'css'],
    environment: 'dom',
    checks: [
      {
        id: 'header-h1',
        kind: 'text',
        selector: 'header h1',
        pattern: '\\S',
        description: 'O header contém o nome do blog em um h1',
        hint: 'Coloque o `h1` dentro do `header`.',
      },
      {
        id: 'nav-lista',
        kind: 'element',
        selector: 'nav ul > li > a[href]',
        min: 3,
        description: 'O nav tem pelo menos três links em uma lista',
        hint: 'Dentro do `nav`, use uma `ul` com um `li` por link.',
      },
      {
        id: 'main-unico',
        kind: 'element',
        selector: 'main',
        min: 1,
        max: 1,
        description: 'Há exatamente um main',
        hint: 'O `main` envolve o conteúdo principal e aparece uma só vez.',
      },
      {
        id: 'artigos',
        kind: 'test',
        code: c(`
          const artigos = document.querySelectorAll('main article');
          assert(artigos.length >= 1, 'Nenhum article dentro do main.');
          for (const artigo of artigos) assert(artigo.querySelector('h2'), 'Há um article sem título h2.');
        `),
        description: 'O main tem artigos, cada um com um h2',
        hint: 'Cada post é um `article` com seu próprio título `h2`.',
      },
      {
        id: 'footer',
        kind: 'test',
        code: c(`
          const footer = document.querySelector('footer');
          assert(footer, 'Não encontrei o footer.');
          assert(!footer.closest('main'), 'O footer da página está dentro do main.');
          assert(footer.textContent.trim(), 'O footer está vazio.');
        `),
        description: 'O footer fica fora do main e tem texto',
        hint: 'O rodapé da página é irmão do `main`, não filho dele.',
      },
      {
        id: 'menu-horizontal',
        kind: 'layout',
        selector: 'nav li',
        arrangement: 'row',
        min: 3,
        description: 'Os itens do menu ficam lado a lado',
        hint: 'Por padrão, itens de lista ficam um embaixo do outro. Aplique `display: flex` à `ul` do menu.',
      },
    ],
    solution: {
      explanation: [
        '`header`, `nav`, `main` e `footer` criam as regiões da página.',
        'Cada `article` é um conteúdo independente e começa com seu título.',
        'O CSS só cuida da disposição: a estrutura continua a mesma sem ele.',
      ],
      code: {
        html: c(`
          <header>
            <h1>Blog do Dev</h1>
            <nav>
              <ul>
                <li><a href="index.html">Início</a></li>
                <li><a href="artigos.html">Artigos</a></li>
                <li><a href="contato.html">Contato</a></li>
              </ul>
            </nav>
          </header>
          <main>
            <article>
              <h2>Por que aprender HTML semântico</h2>
              <p>Semântica deixa o site acessível e fácil de manter.</p>
            </article>
          </main>
          <footer>
            <p>Blog do Dev, 2026</p>
          </footer>
        `),
        css: 'nav ul {\n  display: flex;\n  gap: 16px;\n  list-style: none;\n  padding: 0;\n}',
      },
    },
  },
  {
    id: 'html-intermediario-formulario-newsletter',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'rotulos-fieldset-e-legend',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Formulário de inscrição acessível',
    description:
      'Um campo sem rótulo é um campo sem nome para quem usa leitor de tela. Crie um formulário pequeno, mas correto.',
    instructions: [
      'Crie um `form` com um campo de e-mail (`type="email"`), obrigatório e com o atributo `name`.',
      'Associe um `label` ao campo, com `for` e `id` ou envolvendo o campo.',
      'Adicione um botão de envio.',
    ],
    hints: [
      'Cada campo precisa de três coisas: um `label` ligado a ele, um `name` (para entrar nos dados enviados) e o tipo adequado.',
      'O valor de `for` no label deve ser igual ao `id` do campo.',
    ],
    starter: { html: '<!-- Crie o formulário aqui -->\n' },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'campo-email',
        kind: 'element',
        selector: 'form input[type="email" i]',
        min: 1,
        description: 'O formulário tem um campo do tipo email',
        hint: 'Use `<input type="email">`: em celulares, ele abre o teclado com @ e valida o formato.',
      },
      {
        id: 'rotulo',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('input[type="email" i]');
          assert(campo, 'Não encontrei o campo de e-mail.');
          assert(campo.labels && campo.labels.length > 0, 'Nenhum label está associado ao campo.');
          assert(campo.labels[0].textContent.trim(), 'O label está vazio.');
        `),
        description: 'O campo tem um label associado, com texto',
        hint: 'Escreva `<label for="email">E-mail</label>` e dê `id="email"` ao campo. Clicar no rótulo passa a focar o campo.',
      },
      {
        id: 'obrigatorio',
        kind: 'attribute',
        selector: 'input[type="email" i]',
        attribute: 'required',
        description: 'O campo é obrigatório',
        hint: 'Adicione o atributo `required` ao campo.',
      },
      {
        id: 'name',
        kind: 'attribute',
        selector: 'input[type="email" i]',
        attribute: 'name',
        pattern: '\\S',
        description: 'O campo tem o atributo name',
        hint: 'Sem `name`, o valor do campo não é enviado com o formulário.',
      },
      {
        id: 'botao',
        kind: 'element',
        selector: 'form button:not([type]), form button[type="submit"], form input[type="submit"]',
        min: 1,
        description: 'O formulário tem um botão de envio',
        hint: 'Um `<button>` dentro do form envia o formulário (o tipo padrão é submit).',
      },
    ],
    solution: {
      explanation: [
        'O `label` associado dá nome ao campo e aumenta a área clicável.',
        '`type="email"` e `required` ativam a validação nativa do navegador.',
      ],
      code: {
        html: c(`
          <form>
            <label for="email">Seu e-mail</label>
            <input id="email" name="email" type="email" required>
            <button>Inscrever-se</button>
          </form>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-validacao-nativa',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'validacao-nativa-required-pattern-min-e-max',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Validação de idade sem JavaScript',
    description:
      'Os atributos de validação do HTML impedem envios inválidos antes de qualquer script. A avaliação testa o comportamento do campo, não o texto digitado.',
    instructions: [
      'O campo deve aceitar apenas números.',
      'O preenchimento deve ser obrigatório.',
      'A idade mínima aceita é 18 anos.',
    ],
    hints: [
      'Cada lacuna corresponde a um atributo de validação estudado na aula: tipo, obrigatoriedade e limite.',
      'Para números, o tipo é `number`; o obrigatório é o atributo booleano `required`; o limite inferior é `min`.',
    ],
    language: 'html',
    template: c(`
      <form>
        <label for="idade">Idade</label>
        <input id="idade" name="idade" type="{{tipo}}" {{obrigatorio}} min="{{minimo}}" max="120">
        <button>Enviar</button>
      </form>
    `),
    blanks: [
      { id: 'tipo', label: 'Tipo do campo', size: 8 },
      { id: 'obrigatorio', label: 'Atributo de preenchimento obrigatório', size: 9 },
      { id: 'minimo', label: 'Valor mínimo', size: 4 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'numerico',
        kind: 'test',
        code: "equal(document.querySelector('#idade').type, 'number', 'Tipo do campo:');",
        description: 'O campo é numérico',
        hint: 'O tipo de campo para números é `number`.',
      },
      {
        id: 'vazio-invalido',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#idade');
          campo.value = '';
          assert(campo.validity.valueMissing, 'Um campo vazio foi considerado válido.');
        `),
        description: 'Um campo vazio é recusado',
        hint: 'O atributo que torna o preenchimento obrigatório é `required` (sem valor).',
      },
      {
        id: 'menor-invalido',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#idade');
          campo.value = '17';
          assert(campo.validity.rangeUnderflow, 'A idade 17 foi aceita.');
        `),
        description: 'Idades abaixo de 18 são recusadas',
        hint: 'O atributo `min` define o menor valor aceito. Ele deve ser 18.',
      },
      {
        id: 'valido',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#idade');
          campo.value = '18';
          assert(campo.checkValidity(), 'A idade 18 deveria ser aceita.');
        `),
        description: 'A idade 18 é aceita',
        hint: 'Confira se o mínimo é exatamente 18 e se o tipo permite números.',
      },
    ],
    solution: {
      explanation: [
        '`type="number"` restringe a entrada a números; `required` exige preenchimento; `min="18"` define o limite inferior.',
        'A validação do navegador melhora a experiência, mas o servidor sempre precisa validar de novo.',
      ],
      code: {
        html: '<input id="idade" name="idade" type="number" required min="18" max="120">',
      },
    },
  },
  ...EXERCISES_M1_M3,
  ...EXERCISES_M4_M5,
];
