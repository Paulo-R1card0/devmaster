import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN } from './helpers';

// JavaScript Básico — Módulo 5: Dados e interação com a página (aulas 5.4 a 5.6)

export const MODULE_5B: CourseLessonContent = {
  'eventos-respondendo-as-acoes-do-usuario': {
    introduction: [
      'Uma página interativa espera: espera um clique, uma tecla, o envio de um formulário. Quando a ação acontece, o navegador dispara um **evento**, e o código que estava aguardando é executado. Essa forma de programar, orientada a eventos, é a base de toda interface web.',
      'Nesta aula você vai registrar funções que respondem a eventos com `addEventListener`, usar o objeto do evento, impedir comportamentos padrão e tratar cliques em vários elementos com um único ouvinte.',
    ],
    objectives: [
      'Registrar funções que respondem a eventos com `addEventListener`',
      'Usar o objeto do evento (`event.target`, `event.key`) para obter detalhes da ação',
      'Usar `preventDefault` para impedir o comportamento padrão de um envio',
      'Escolher o evento adequado entre `click`, `input`, `change`, `submit` e `keydown`',
      'Aplicar a delegação de eventos para tratar vários elementos com um único ouvinte',
    ],
    priorKnowledge: [
      'Selecionar e alterar elementos do DOM (aula 5.3).',
      'Escrever arrow functions e callbacks (aula 4.4).',
    ],
    body: [
      { type: 'heading', text: 'Registrando um ouvinte' },
      {
        type: 'code',
        sample: js(`
          const botao = document.querySelector('#curtir');
          const contador = document.querySelector('#total-curtidas');
          let curtidas = 0;

          botao.addEventListener('click', () => {
            curtidas++;
            contador.textContent = curtidas;
          });
        `),
        explanation: [
          '`addEventListener(tipo, funcao)` registra a função para ser chamada **a cada vez** que o evento ocorrer naquele elemento.',
          'A função é passada, e não chamada: o navegador a chama no momento certo (uma callback).',
          'A variável `curtidas` fica fora da função para manter o valor entre os cliques.',
          'Um `button` dispara `click` também pelo teclado (Enter ou Espaço). Por isso, ações devem ficar em botões, e não em `div` com clique.',
        ],
      },
      { type: 'heading', text: 'Eventos comuns' },
      {
        type: 'list',
        items: [
          '`click`: clique (ou ativação pelo teclado) em botões e links.',
          '`input`: a cada alteração no conteúdo de um campo, enquanto se digita.',
          '`change`: quando o valor é confirmado, por exemplo ao escolher em um `select` ou sair do campo.',
          '`submit`: envio de um formulário, pelo botão ou pela tecla Enter, disparado no `form`.',
          '`keydown`: tecla pressionada.',
        ],
      },
      { type: 'heading', text: 'O objeto do evento' },
      {
        type: 'code',
        sample: js(`
          const campo = document.querySelector('#busca');
          const contagem = document.querySelector('#caracteres');

          campo.addEventListener('input', (event) => {
            const texto = event.target.value;
            contagem.textContent = \`\${texto.length}/100 caracteres\`;
          });

          document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
              campo.value = '';
            }
          });
        `),
        explanation: [
          'A função recebe automaticamente um objeto com os detalhes do evento, chamado por convenção `event` (ou `e`).',
          '`event.target` é o elemento onde o evento aconteceu; `event.key` é a tecla pressionada.',
        ],
      },
      { type: 'heading', text: 'Impedindo o comportamento padrão' },
      {
        type: 'code',
        sample: js(`
          const formulario = document.querySelector('#form-contato');

          formulario.addEventListener('submit', (event) => {
            event.preventDefault();
            const nome = formulario.querySelector('#nome').value;
            console.log('Recebido:', nome);
          });
        `),
        explanation: [
          'Por padrão, enviar um formulário recarrega a página (ou navega para o `action`). `preventDefault()` cancela isso, para que o JavaScript trate os dados.',
          'Ouça `submit` no `form`, e não `click` no botão: assim o envio pelo Enter também é tratado.',
        ],
      },
      { type: 'heading', text: 'Delegação de eventos' },
      {
        type: 'code',
        sample: js(`
          const lista = document.querySelector('#tarefas');

          lista.addEventListener('click', (event) => {
            const botao = event.target.closest('button.remover');
            if (botao) {
              botao.closest('li').remove();
            }
          });
        `),
        explanation: [
          'Eventos "sobem" do elemento clicado até os ancestrais (*propagação*). Um único ouvinte na lista recebe os cliques de todos os botões dentro dela.',
          '`closest(seletor)` procura, a partir do elemento clicado, o ancestral mais próximo que corresponde ao seletor.',
          'A vantagem: itens criados **depois**, com `createElement`, já funcionam, sem registrar um ouvinte para cada um.',
        ],
      },
      {
        type: 'comparison',
        title: 'Um botão de "Mostrar mais"',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="mostrar" onclick="mostrar()">Mostrar mais</div>
            `),
            comment:
              'Um `div` não recebe foco nem responde a Enter: quem usa teclado não consegue ativá-lo. O atributo `onclick` mistura JavaScript no HTML.',
          },
          {
            verdict: 'correta',
            sample: js(`
              // HTML: <button id="mostrar">Mostrar mais</button>
              const botao = document.querySelector('#mostrar');
              botao.addEventListener('click', () => {
                document.querySelector('#detalhes').style.display = 'block';
              });
            `),
            comment:
              'Botão real e ouvinte no JavaScript. Mas o estilo é alterado diretamente, e quem usa leitor de tela não é informado de que a área foi expandida.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              // HTML: <button id="mostrar" aria-expanded="false" aria-controls="detalhes">
              const botao = document.querySelector('#mostrar');
              const detalhes = document.querySelector('#detalhes');

              botao.addEventListener('click', () => {
                const aberto = detalhes.classList.toggle('aberto');
                botao.setAttribute('aria-expanded', String(aberto));
                botao.textContent = aberto ? 'Mostrar menos' : 'Mostrar mais';
              });
            `),
            comment:
              'O estado visual fica em uma classe, `aria-expanded` informa tecnologias assistivas e o texto do botão acompanha o estado. `toggle` devolve `true` quando a classe foi adicionada.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Lista de tarefas interativa',
        steps: [
          'Crie um `form` com um campo de texto e um botão "Adicionar", e uma `ul` vazia.',
          'No `submit`, impeça o recarregamento, crie um `li` com o texto digitado e um botão "Remover", e limpe o campo.',
          'Com delegação, faça o botão "Remover" excluir o item correspondente.',
          'Mostre abaixo do campo, a cada digitação, quantos caracteres foram digitados.',
          'Verifique se tudo funciona apenas com o teclado (Tab, Enter, Espaço).',
        ],
        expected:
          'Enter ou o botão adicionam a tarefa sem recarregar a página; os botões "Remover", inclusive de tarefas novas, excluem o item; o contador acompanha a digitação; tudo é acessível pelo teclado, porque só são usados `form` e `button`.',
        hint: 'Depois de adicionar, `campo.value = ""` limpa o campo e `campo.focus()` devolve o foco a ele.',
      },
    ],
    mistakes: [
      {
        title: 'Chamar a função em vez de passá-la',
        description:
          '`botao.addEventListener("click", mostrar())` executa `mostrar` imediatamente. Escreva `mostrar`, sem parênteses.',
      },
      {
        title: 'Ouvir `click` no botão de envio',
        description: 'O envio pela tecla Enter não é tratado. Ouça `submit` no `form`.',
      },
      {
        title: 'Esquecer `preventDefault` no `submit`',
        description: 'A página recarrega e o que o JavaScript fez desaparece.',
      },
    ],
    reflection: [
      {
        question:
          'Por que a delegação de eventos funciona para itens criados depois do registro do ouvinte?',
        answer:
          'Porque o ouvinte está no elemento pai, que já existia. Os cliques nos itens novos sobem até ele, e o código verifica qual item foi clicado no momento do evento.',
      },
      {
        question: 'Por que usar `button` em vez de `div` para ações clicáveis?',
        answer:
          'Porque o `button` recebe foco pelo teclado, é ativado por Enter e Espaço e é anunciado como botão por leitores de tela, sem nenhum código extra.',
      },
    ],
    summary: [
      '`addEventListener(tipo, funcao)` executa a função a cada ocorrência do evento.',
      'O objeto do evento traz detalhes: `target`, `key` e outros.',
      '`preventDefault()` cancela o comportamento padrão, como o recarregamento no `submit`.',
      'Ouça `submit` no formulário; prefira `button` para ações.',
      'Delegação: um ouvinte no pai trata eventos dos filhos, inclusive dos criados depois.',
    ],
    glossary: [
      {
        term: 'Evento',
        definition: 'Ação ou ocorrência que o navegador informa ao código, como um clique.',
      },
      { term: 'Ouvinte', definition: 'Função registrada para responder a um evento.' },
      {
        term: 'Propagação',
        definition: 'Subida do evento do elemento de origem até seus ancestrais.',
      },
      {
        term: 'Delegação',
        definition: 'Técnica de tratar eventos dos filhos em um único ouvinte no pai.',
      },
    ],
    nextStep:
      'O evento `submit` é o ponto em que os dados de um formulário chegam ao JavaScript. A próxima aula mostra como validá-los, complementando a validação nativa do HTML, e como comunicar os erros de forma clara e acessível.',
    selfCheck: [
      {
        question: 'Qual evento dispara a cada caractere digitado em um campo?',
        answer: '`input`.',
      },
      {
        question: 'O que `event.preventDefault()` faz em um `submit`?',
        answer: 'Impede o envio padrão, que recarregaria a página.',
      },
      {
        question: 'Em um ouvinte de clique na `ul`, como saber qual elemento foi clicado?',
        answer: 'Por `event.target` (com `closest` para chegar ao item desejado).',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Introduction to events',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/Events`,
      },
      {
        title: 'Event delegation',
        source: 'javascript.info',
        url: 'https://javascript.info/event-delegation',
      },
      {
        title: 'EventTarget: addEventListener() method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/EventTarget/addEventListener`,
      },
    ],
  },

  'validando-formularios-com-javascript': {
    introduction: [
      'No HTML Básico, você usou `required`, `type="email"` e `minlength` para que o navegador validasse campos sozinho. Isso cobre muitos casos, mas não todos: confirmar que duas senhas são iguais, exigir uma data futura ou mostrar mensagens no estilo da página exige JavaScript.',
      'Nesta aula você vai combinar a validação nativa com regras próprias, exibir mensagens de erro junto aos campos de forma acessível e entender por que a validação no navegador nunca substitui a do servidor.',
    ],
    objectives: [
      'Combinar a validação nativa do HTML com regras escritas em JavaScript',
      'Validar campos no `submit` e impedir o envio quando houver erros',
      'Exibir mensagens de erro associadas aos campos com `aria-describedby` e `aria-invalid`',
      'Usar `checkValidity` e `setCustomValidity` da API de validação',
      'Explicar por que a validação no navegador não substitui a validação no servidor',
    ],
    priorKnowledge: [
      'Usar a validação nativa de formulários (HTML Básico, aula 5.3).',
      'Tratar o evento `submit` com `preventDefault` (aula 5.4).',
    ],
    body: [
      { type: 'heading', text: 'Duas camadas de validação' },
      {
        type: 'list',
        items: [
          '**HTML**: `required`, `type`, `min`, `max`, `minlength`, `pattern`. Funciona mesmo se o JavaScript falhar e é a primeira camada.',
          '**JavaScript**: regras que dependem de vários campos ou de lógica (senhas iguais, data no futuro) e mensagens personalizadas.',
          '**Servidor** (fora deste curso): a única validação confiável. Qualquer pessoa pode desativar o JavaScript ou enviar dados diretamente, sem passar pelo formulário. A validação no navegador existe para **ajudar quem preenche**, não para proteger o sistema.',
        ],
      },
      {
        type: 'example',
        title: 'Formulário de cadastro',
        text: 'Cada campo tem um parágrafo de erro associado por `aria-describedby`; o formulário tem `novalidate` para que as mensagens do JavaScript substituam os balões nativos, mantendo as regras do HTML.',
        sample: html(`
          <form id="cadastro" novalidate>
            <label for="email">E-mail</label>
            <input id="email" type="email" required aria-describedby="erro-email">
            <p id="erro-email" class="erro"></p>

            <label for="senha">Senha (mínimo de 8 caracteres)</label>
            <input id="senha" type="password" minlength="8" required aria-describedby="erro-senha">
            <p id="erro-senha" class="erro"></p>

            <label for="confirmacao">Confirme a senha</label>
            <input id="confirmacao" type="password" required aria-describedby="erro-confirmacao">
            <p id="erro-confirmacao" class="erro"></p>

            <button type="submit">Cadastrar</button>
          </form>
        `),
        explanation: [
          '`novalidate` desativa apenas a **exibição** automática dos erros. As regras continuam disponíveis para o JavaScript consultar com `checkValidity`.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          const form = document.querySelector('#cadastro');

          function mostrarErro(campo, mensagem) {
            const erro = document.querySelector('#erro-' + campo.id);
            erro.textContent = mensagem;
            campo.setAttribute('aria-invalid', mensagem ? 'true' : 'false');
          }

          function validarCampo(campo) {
            if (campo.validity.valueMissing) return 'Preencha este campo.';
            if (campo.validity.typeMismatch) return 'Digite um e-mail válido, como nome@exemplo.com.';
            if (campo.validity.tooShort) return \`Use pelo menos \${campo.minLength} caracteres.\`;
            return '';
          }

          form.addEventListener('submit', (event) => {
            event.preventDefault();
            let primeiroInvalido = null;

            for (const campo of form.querySelectorAll('input')) {
              let mensagem = validarCampo(campo);
              if (!mensagem && campo.id === 'confirmacao' && campo.value !== form.senha.value) {
                mensagem = 'As senhas não coincidem.';
              }
              mostrarErro(campo, mensagem);
              if (mensagem && !primeiroInvalido) primeiroInvalido = campo;
            }

            if (primeiroInvalido) {
              primeiroInvalido.focus();
              return;
            }
            console.log('Formulário válido: os dados seguiriam para o servidor.');
          });
        `),
        explanation: [
          '`campo.validity` informa qual regra nativa falhou: `valueMissing` (vazio com `required`), `typeMismatch` (tipo errado), `tooShort` (abaixo de `minlength`), entre outras.',
          'A regra das senhas iguais, que o HTML não expressa, é verificada no JavaScript.',
          'A mensagem diz **o que fazer**, e não apenas "inválido".',
          '`aria-invalid` e `aria-describedby` fazem leitores de tela anunciarem o campo como inválido e lerem a mensagem associada.',
          'O foco vai para o primeiro campo com erro, para que a pessoa saiba onde corrigir.',
          '`form.senha` acessa o campo pelo `id`: elementos de formulário ficam disponíveis como propriedades do `form`.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Quando validar',
        text: 'Validar a cada tecla mostra erros antes de a pessoa terminar de digitar ("e-mail inválido" na primeira letra). Uma abordagem equilibrada: validar no envio e, depois que um campo foi marcado com erro, revalidá-lo no evento `input`, para que a mensagem desapareça assim que o problema for corrigido.',
      },
      {
        type: 'comparison',
        title: 'Avisando que as senhas não coincidem',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              if (senha.value !== confirmacao.value) {
                alert('Erro!');
              }
            `),
            comment:
              'O `alert` interrompe a pessoa, a mensagem não diz qual campo corrigir nem como, e o formulário é enviado assim mesmo, pois nada impede o envio.',
          },
          {
            verdict: 'correta',
            sample: js(`
              if (senha.value !== confirmacao.value) {
                event.preventDefault();
                erroConfirmacao.textContent = 'As senhas não coincidem.';
                erroConfirmacao.style.color = 'red';
              }
            `),
            comment:
              'Impede o envio e mostra uma mensagem clara junto ao campo. Mas a mensagem só é percebida visualmente, por cor, e o campo não é marcado como inválido para tecnologias assistivas.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              if (senha.value !== confirmacao.value) {
                event.preventDefault();
                mostrarErro(confirmacao, 'As senhas não coincidem. Digite a mesma senha nos dois campos.');
                confirmacao.focus();
              }
            `),
            comment:
              'A função reutilizável preenche a mensagem associada por `aria-describedby`, marca `aria-invalid` e o foco leva a pessoa ao campo. A cor fica no CSS, como reforço, e não como única indicação.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Validando um cadastro',
        steps: [
          'Monte o formulário do exemplo, com o CSS para `.erro` (texto em cor de alerta, com contraste adequado).',
          'Implemente a validação no `submit`, com mensagens para campo vazio, e-mail inválido, senha curta e senhas diferentes.',
          'Depois que um campo for marcado com erro, revalide-o no evento `input`.',
          'Teste cada erro isoladamente e todos juntos. Verifique se o foco vai para o primeiro campo inválido.',
          'Com o DevTools, inspecione um campo com erro e confira os atributos `aria-invalid` e `aria-describedby`.',
        ],
        expected:
          'Cada erro gera uma mensagem específica junto ao campo, o envio é bloqueado e o foco vai para o primeiro campo inválido. Corrigir um campo remove a mensagem durante a digitação. Com todos os campos válidos, o console mostra a mensagem de sucesso.',
        hint: 'Para revalidar só campos já marcados: no `input`, verifique `campo.getAttribute("aria-invalid") === "true"` antes de validar.',
      },
    ],
    mistakes: [
      {
        title: 'Confiar na validação do navegador como segurança',
        description:
          'Ela pode ser contornada. Toda regra importante precisa ser verificada também no servidor.',
      },
      {
        title: 'Mensagens genéricas',
        description: '"Campo inválido" não ajuda. Diga o que está errado e como corrigir.',
      },
      {
        title: 'Indicar erro apenas por cor',
        description:
          'Pessoas com daltonismo ou usando leitores de tela não percebem. Use texto, `aria-invalid` e, se quiser, um ícone.',
      },
    ],
    reflection: [
      {
        question: 'Por que manter os atributos de validação no HTML se o JavaScript também valida?',
        answer:
          'Porque eles continuam funcionando se o JavaScript não carregar, alimentam a API `validity` usada pelo próprio script e informam o tipo de dado ao navegador (teclado de e-mail no celular, por exemplo).',
      },
      {
        question: 'Se a validação no navegador pode ser contornada, por que fazê-la?',
        answer:
          'Porque ela melhora a experiência: a pessoa descobre e corrige erros imediatamente, sem esperar a resposta do servidor. Segurança e integridade dos dados ficam por conta do servidor.',
      },
    ],
    summary: [
      'Combine validação nativa (HTML) e regras próprias (JavaScript).',
      '`validity` informa qual regra nativa falhou.',
      'Mostre mensagens específicas junto aos campos, com `aria-describedby` e `aria-invalid`.',
      'Bloqueie o envio com `preventDefault` e leve o foco ao primeiro erro.',
      'Validação no navegador ajuda quem preenche; só o servidor garante os dados.',
    ],
    glossary: [
      { term: 'Validação', definition: 'Verificação de que os dados atendem às regras esperadas.' },
      {
        term: '`validity`',
        definition: 'Objeto do campo que indica quais regras de validação falharam.',
      },
      {
        term: '`aria-invalid`',
        definition: 'Atributo que indica a tecnologias assistivas que o valor do campo é inválido.',
      },
      {
        term: '`novalidate`',
        definition:
          'Atributo do `form` que desativa a exibição automática dos erros pelo navegador.',
      },
    ],
    nextStep:
      'Os dados validados precisam ser guardados ou enviados. A última aula do curso apresenta o JSON, formato usado para isso, e o tratamento de erros com `try...catch`, necessário quando os dados chegam com problemas.',
    selfCheck: [
      {
        question: 'Qual propriedade de `validity` indica um campo `required` vazio?',
        answer: '`valueMissing`.',
      },
      {
        question: 'O que o atributo `novalidate` desativa?',
        answer: 'A exibição automática dos erros pelo navegador; as regras continuam disponíveis.',
      },
      {
        question: 'A validação em JavaScript impede que dados inválidos cheguem ao servidor?',
        answer: 'Não; ela pode ser contornada, por isso o servidor também precisa validar.',
      },
    ],
    estimatedMinutes: 60,
    references: [
      {
        title: 'Client-side form validation',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Extensions/Forms/Form_validation`,
      },
      {
        title: 'ValidityState',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/ValidityState`,
      },
      {
        title: 'Form validation (Forms tutorial)',
        source: 'W3C (WAI)',
        url: 'https://www.w3.org/WAI/tutorials/forms/validation/',
      },
    ],
  },

  'json-e-tratamento-basico-de-erros': {
    introduction: [
      'Quando uma página guarda as preferências da pessoa no navegador ou recebe uma lista de produtos de um servidor, os dados viajam como **texto**. O formato mais usado para isso é o **JSON**, que representa objetos e arrays em texto. E texto vindo de fora pode estar incompleto ou corrompido, por isso esta aula também trata de como lidar com erros sem quebrar a página.',
      'Nesta aula você vai converter dados entre objetos e JSON, guardar dados no `localStorage` e tratar erros com `try...catch` e `throw`. É a última aula do JavaScript Básico e prepara o projeto final do curso.',
    ],
    objectives: [
      'Converter objetos e arrays em JSON com `JSON.stringify` e de volta com `JSON.parse`',
      'Diferenciar a sintaxe do JSON da sintaxe de objetos JavaScript',
      'Salvar e recuperar dados no `localStorage` usando JSON',
      'Tratar erros com `try...catch` sem interromper o restante da página',
      'Usar `throw` para sinalizar dados inválidos com erros próprios',
    ],
    priorKnowledge: [
      'Criar arrays e objetos (aulas 5.1 e 5.2).',
      'Interpretar mensagens de erro no console (aula 4.5).',
    ],
    body: [
      { type: 'heading', text: 'O formato JSON' },
      {
        type: 'code',
        sample: js(
          `
          {
            "nome": "Caneca",
            "preco": 35.9,
            "disponivel": true,
            "tags": ["cozinha", "presente"],
            "fabricante": null
          }
          `,
          'produto.json',
        ),
        explanation: [
          'JSON (*JavaScript Object Notation*) é um formato de **texto** inspirado nos objetos JavaScript e usado por praticamente todas as linguagens.',
          'Regras mais rígidas que as do JavaScript: chaves **sempre** entre aspas duplas; textos só com aspas duplas; sem vírgula depois do último item; sem comentários.',
          'Aceita textos, números, booleanos, `null`, arrays e objetos. Funções, `undefined` e datas não têm representação direta.',
        ],
      },
      { type: 'heading', text: 'Convertendo' },
      {
        type: 'code',
        sample: js(`
          const tarefas = [
            { texto: 'Estudar JSON', feita: false },
            { texto: 'Revisar eventos', feita: true },
          ];

          const texto = JSON.stringify(tarefas);
          console.log(typeof texto); // "string"

          const deVolta = JSON.parse(texto);
          console.log(deVolta[0].texto); // "Estudar JSON"
        `),
        explanation: [
          '`JSON.stringify(valor)` transforma objetos e arrays em texto JSON (serialização).',
          '`JSON.parse(texto)` faz o caminho inverso. Se o texto não for JSON válido, **lança um erro** (`SyntaxError`).',
          '`JSON.stringify(valor, null, 2)` gera o texto com indentação, útil para depuração.',
        ],
      },
      { type: 'heading', text: 'Guardando no navegador' },
      {
        type: 'code',
        sample: js(`
          function salvarTarefas(tarefas) {
            localStorage.setItem('tarefas', JSON.stringify(tarefas));
          }

          function carregarTarefas() {
            const texto = localStorage.getItem('tarefas');
            if (texto === null) return [];
            return JSON.parse(texto);
          }
        `),
        explanation: [
          '`localStorage` guarda pares de chave e **texto** no navegador, e os dados permanecem após fechar a página. Por isso os objetos são convertidos em JSON.',
          '`getItem` devolve `null` quando a chave não existe: nesse caso, a função devolve uma lista vazia.',
          'Os dados ficam apenas naquele navegador e podem ser apagados pela pessoa. Não guarde ali senhas ou dados sensíveis.',
          'O próprio DevMaster guarda seu progresso dessa forma.',
        ],
      },
      { type: 'heading', text: 'Tratando erros com `try...catch`' },
      {
        type: 'code',
        sample: js(`
          function carregarTarefas() {
            const texto = localStorage.getItem('tarefas');
            if (texto === null) return [];

            try {
              return JSON.parse(texto);
            } catch (erro) {
              console.error('Dados salvos corrompidos:', erro.message);
              return [];
            } finally {
              console.log('Leitura concluída.');
            }
          }
        `),
        explanation: [
          'O código em `try` é executado normalmente. Se uma linha lançar um erro, a execução salta para o `catch`, em vez de interromper o script.',
          'O `catch` recebe o objeto do erro, com `name` (por exemplo, `SyntaxError`) e `message`.',
          '`finally`, opcional, executa nos dois casos.',
          'Aqui, dados corrompidos não quebram a página: a lista começa vazia e o problema é registrado no console.',
        ],
      },
      { type: 'heading', text: 'Lançando seus próprios erros' },
      {
        type: 'code',
        sample: js(`
          function criarTarefa(texto) {
            if (typeof texto !== 'string' || texto.trim() === '') {
              throw new Error('A tarefa precisa de um texto.');
            }
            return { texto: texto.trim(), feita: false };
          }

          try {
            const tarefa = criarTarefa('   ');
          } catch (erro) {
            mensagem.textContent = erro.message;
          }
        `),
        explanation: [
          '`throw new Error(mensagem)` interrompe a função e sinaliza que algo está errado. Quem chama decide como tratar.',
          'Use `try...catch` em torno de operações que **podem** falhar por motivos externos (dados salvos, respostas de servidor, entrada do usuário), e não para esconder erros do seu próprio código.',
        ],
      },
      {
        type: 'comparison',
        title: 'Recuperando preferências salvas',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const preferencias = JSON.parse(localStorage.getItem('preferencias'));
              tema.value = preferencias.tema;
            `),
            comment:
              'Na primeira visita, `getItem` devolve `null` e `JSON.parse(null)` resulta em `null`: ler `.tema` gera `TypeError`. Se o texto salvo estiver corrompido, `JSON.parse` lança `SyntaxError`. Nos dois casos, o script para.',
          },
          {
            verdict: 'correta',
            sample: js(`
              let preferencias = { tema: 'claro' };
              try {
                preferencias = JSON.parse(localStorage.getItem('preferencias'));
              } catch {
                // ignora
              }
              tema.value = preferencias.tema;
            `),
            comment:
              'O texto corrompido é tratado, mas o caso `null` continua quebrando (`JSON.parse(null)` não lança erro; devolve `null`), e o `catch` vazio esconde o problema de quem depura.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const PADRAO = { tema: 'claro' };

              function carregarPreferencias() {
                const texto = localStorage.getItem('preferencias');
                if (texto === null) return PADRAO;
                try {
                  return { ...PADRAO, ...JSON.parse(texto) };
                } catch (erro) {
                  console.error('Preferências inválidas; usando o padrão.', erro);
                  return PADRAO;
                }
              }
            `),
            comment:
              'Ausência de dados e dados corrompidos são tratados separadamente, há sempre um valor padrão, e o erro fica registrado. `{ ...PADRAO, ...dados }` completa propriedades que faltem (o operador spread é aprofundado no JavaScript Intermediário).',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Tarefas que sobrevivem ao recarregamento',
        steps: [
          'Retome a lista de tarefas da aula 5.4 e guarde as tarefas em um array de objetos `{ texto, feita }`.',
          'A cada inclusão ou remoção, salve o array no `localStorage` com `JSON.stringify`.',
          'Ao carregar a página, recupere as tarefas com uma função que trate a ausência de dados e o JSON inválido.',
          'Recarregue a página (no laboratório da plataforma, execute o código de novo) e confira que as tarefas permanecem.',
          'Corrompa o valor salvo e verifique se a página continua funcionando. Em um arquivo aberto no navegador, edite o valor no DevTools (aba Application, em Local Storage). No laboratório, o `localStorage` é simulado e não aparece no DevTools: acrescente temporariamente `localStorage.setItem("tarefas", "{inválido")` antes da leitura, execute e depois remova a linha.',
        ],
        expected:
          'As tarefas permanecem após recarregar. Com o valor corrompido, a página abre com a lista vazia e o console mostra o erro registrado no `catch`, sem interromper o restante do script.',
        hint: 'Uma função `renderizar(tarefas)` que limpa a lista e recria os itens a partir do array facilita manter a tela e os dados sincronizados. No laboratório, os dados ficam salvos entre execuções; o botão "Apagar dados salvos" recomeça do zero.',
      },
    ],
    mistakes: [
      {
        title: 'Guardar objetos sem `JSON.stringify`',
        description:
          '`localStorage.setItem("x", objeto)` salva o texto "[object Object]". Converta antes.',
      },
      {
        title: 'Escrever JSON com a sintaxe do JavaScript',
        description: 'Chaves sem aspas, aspas simples e vírgula final tornam o JSON inválido.',
      },
      {
        title: '`catch` vazio',
        description:
          'Esconde o erro e dificulta a depuração. Registre o erro e defina um comportamento alternativo.',
      },
    ],
    reflection: [
      {
        question:
          'Por que dados lidos do `localStorage` precisam ser tratados como não confiáveis?',
        answer:
          'Porque podem não existir, ter sido salvos por uma versão antiga do código, editados manualmente ou corrompidos. O código que os lê precisa prever essas situações.',
      },
      {
        question: 'Por que não envolver todo o programa em um único `try...catch`?',
        answer:
          'Porque erros de programação seriam escondidos junto com os esperados, e o tratamento seria genérico. `try...catch` deve envolver operações específicas que podem falhar, com uma reação adequada a cada uma.',
      },
    ],
    summary: [
      'JSON é um formato de texto para objetos e arrays, com regras rígidas.',
      '`JSON.stringify` converte para texto; `JSON.parse` converte de volta e pode lançar erro.',
      '`localStorage` guarda textos no navegador; use JSON para estruturas.',
      '`try...catch` trata erros sem interromper a página; `throw` sinaliza erros próprios.',
      'Trate dados externos como não confiáveis e tenha valores padrão.',
    ],
    glossary: [
      { term: 'JSON', definition: 'Formato de texto para representar dados estruturados.' },
      { term: 'Serialização', definition: 'Conversão de uma estrutura de dados em texto.' },
      { term: '`localStorage`', definition: 'Armazenamento de pares chave e texto no navegador.' },
      {
        term: 'Exceção',
        definition: 'Erro lançado durante a execução, que pode ser tratado com `try...catch`.',
      },
    ],
    nextStep:
      'Este é o fim do conteúdo do JavaScript Básico. O próximo passo é o projeto independente do curso, a lista de compras interativa, que integra arrays, objetos, DOM, eventos, validação e `localStorage`. Depois dele, o JavaScript Intermediário aprofunda arrays, DOM e requisições a servidores.',
    selfCheck: [
      {
        question: 'Qual o tipo do resultado de `JSON.stringify({ a: 1 })`?',
        answer: '`string` (o texto `{"a":1}`).',
      },
      {
        question: "`{ nome: 'Ana' }` é JSON válido?",
        answer: 'Não: a chave e o texto precisam de aspas duplas.',
      },
      {
        question: 'O que acontece quando uma linha dentro de `try` lança um erro?',
        answer: 'A execução salta para o bloco `catch`, sem interromper o script.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Working with JSON',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Scripting/JSON`,
      },
      {
        title: 'Error handling, "try...catch"',
        source: 'javascript.info',
        url: 'https://javascript.info/try-catch',
      },
      {
        title: 'Window: localStorage property',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/Window/localStorage`,
      },
    ],
  },
};
