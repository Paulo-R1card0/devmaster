import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// HTML Intermediário: exercícios dos módulos 1 a 3 produzidos na Etapa 10.

const course = 'html-intermediario';

export const EXERCISES_M1_M3: readonly Exercise[] = [
  {
    id: 'html-intermediario-article-ou-section',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'secoes-de-conteudo-section-article-e-aside',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'article, section ou aside?',
    description:
      'A escolha entre os elementos de seção depende de uma pergunta: o conteúdo faz sentido sozinho, fora da página?',
    instructions: ['Leia a situação e escolha a marcação mais adequada.'],
    question:
      'A página de um curso tem uma lista de avaliações de alunos. Cada avaliação tem nome, nota e comentário, e o site também exibe essas mesmas avaliações, isoladas, na página inicial. Como marcar cada avaliação?',
    options: [
      {
        id: 'a',
        text: 'Uma `section` para cada avaliação.',
        feedback:
          '`section` agrupa uma parte temática de um documento maior. Uma avaliação que aparece sozinha em outra página é um conteúdo independente: o elemento é `article`.',
      },
      {
        id: 'b',
        text: 'Um `article` para cada avaliação, dentro de uma `section` "Avaliações" com título.',
        feedback:
          'Correto. Cada avaliação faz sentido fora da página (é reaproveitada na página inicial), então é um `article`. A `section` com título agrupa o conjunto como uma parte da página do curso.',
      },
      {
        id: 'c',
        text: 'Um `aside` para cada avaliação.',
        feedback:
          '`aside` é para conteúdo tangencial, que pode ser retirado sem prejudicar o principal. As avaliações fazem parte do conteúdo da página do curso.',
      },
      {
        id: 'd',
        text: 'Uma `div` para cada avaliação, porque elementos semânticos são só para o layout da página.',
        feedback:
          'Elementos semânticos descrevem o conteúdo em qualquer nível, não só as regiões principais. A `div` não comunica nada a leitores de tela e buscadores.',
      },
    ],
    correctOptionId: 'b',
    hints: [
      'Pergunte: cada avaliação faria sentido copiada para outro lugar, sozinha?',
      'Conteúdo independente e reutilizável é `article`; o agrupamento temático com título é `section`.',
    ],
    solution: {
      explanation: [
        '`article`: conteúdo completo e independente (post, comentário, avaliação, cartão de produto).',
        '`section`: parte temática de um documento, normalmente com título próprio.',
        '`aside`: conteúdo relacionado, mas secundário.',
      ],
    },
  },
  {
    id: 'html-intermediario-texto-semantico',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'elementos-de-texto-semanticos-time-mark-abbr-e-outros',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Corrija a marcação do aviso',
    description:
      'O aviso abaixo usa `span` e `b` só pela aparência. Troque-os pelos elementos de texto que descrevem o significado de cada trecho.',
    instructions: [
      'A data do evento deve usar `time` com o atributo `datetime` no formato `2026-03-15`.',
      'A sigla ENEM deve usar `abbr` com o significado completo em `title`.',
      'O trecho destacado por ser o resultado da busca ("inscrições abertas") deve usar `mark`.',
      'O aviso de importância ("Atenção") deve usar `strong` em vez de `b`.',
    ],
    hints: [
      'Comece pela data: `<time datetime="2026-03-15">15 de março</time>`.',
      'A sigla fica `<abbr title="Exame Nacional do Ensino Médio">ENEM</abbr>`.',
      '`mark` indica relevância no contexto (como um marca-texto); `strong` indica importância.',
    ],
    starter: {
      html: c(`
        <p><b>Atenção:</b> as <span class="destaque">inscrições abertas</span> para o simulado do
        <span class="sigla">ENEM</span> terminam em <span class="data">15 de março</span>.</p>
      `),
      css: 'body { font-family: system-ui, sans-serif; }\n',
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'time',
        kind: 'attribute',
        selector: 'time',
        attribute: 'datetime',
        pattern: '^2026-03-15$',
        description: 'A data usa time com datetime="2026-03-15"',
        hint: 'O atributo `datetime` usa o formato ano-mês-dia: `2026-03-15`.',
      },
      {
        id: 'abbr',
        kind: 'attribute',
        selector: 'abbr',
        attribute: 'title',
        pattern: 'Exame Nacional do Ensino M[ée]dio',
        flags: 'i',
        description: 'A sigla usa abbr com o significado em title',
        hint: 'Escreva o nome completo no `title` do `abbr`.',
      },
      {
        id: 'mark',
        kind: 'text',
        selector: 'mark',
        pattern: 'inscri[çc][õo]es abertas',
        flags: 'i',
        description: 'O trecho "inscrições abertas" usa mark',
        hint: 'Envolva o trecho destacado em `<mark>`.',
      },
      {
        id: 'strong',
        kind: 'test',
        code: c(`
          const forte = document.querySelector('strong');
          assert(forte && /aten/i.test(forte.textContent), 'Não encontrei "Atenção" dentro de strong.');
          assert(!document.querySelector('b'), 'Ainda há um elemento b no aviso.');
        `),
        description: '"Atenção" usa strong, e não há mais b',
        hint: '`b` só chama a atenção visualmente; `strong` comunica importância.',
      },
      {
        id: 'sem-span',
        kind: 'test',
        code: "equal(document.querySelectorAll('span').length, 0, 'Quantidade de span:');",
        description: 'Os span foram substituídos',
        hint: 'Cada `span` do aviso tem um elemento semântico correspondente.',
      },
    ],
    solution: {
      explanation: [
        'Cada trecho passou a ter um elemento que descreve o seu papel: data, sigla, destaque e importância.',
        'A aparência pode continuar a mesma com CSS; o ganho está no significado para buscadores, leitores de tela e ferramentas.',
      ],
      code: {
        html: c(`
          <p><strong>Atenção:</strong> as <mark>inscrições abertas</mark> para o simulado do
          <abbr title="Exame Nacional do Ensino Médio">ENEM</abbr> terminam em
          <time datetime="2026-03-15">15 de março</time>.</p>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-dados-enviados',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'anatomia-de-um-formulario-form-action-e-method',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O que o formulário envia?',
    description:
      'Prever o que chega ao servidor é a melhor forma de entender `name`, `method` e a codificação dos dados.',
    instructions: ['Leia o formulário e escolha o endereço gerado ao enviar.'],
    question:
      'O aluno digita "css grid" na busca, deixa o nível como está e clica em Buscar. Qual endereço o navegador abre?',
    code: {
      language: 'html',
      code: c(`
        <form action="/busca" method="get">
          <input type="search" name="q">
          <select name="nivel">
            <option value="todos">Todos</option>
            <option value="basico">Básico</option>
          </select>
          <input type="text" placeholder="Apelido">
          <button>Buscar</button>
        </form>
      `),
    },
    options: [
      {
        id: 'a',
        text: '`/busca?q=css+grid&nivel=todos`',
        feedback:
          'Correto. Com `method="get"` os dados vão na URL. O espaço é codificado como `+`, o select envia o `value` da opção selecionada, e o campo sem `name` não é enviado.',
      },
      {
        id: 'b',
        text: '`/busca?q=css grid&nivel=Todos&Apelido=`',
        feedback:
          'Três detalhes: o espaço é codificado (`+` ou `%20`), o select envia o `value` ("todos"), não o texto, e um campo sem `name` não entra nos dados.',
      },
      {
        id: 'c',
        text: '`/busca`, com os dados no corpo da requisição',
        feedback:
          'Isso aconteceria com `method="post"`. Com `get`, os dados vão na query string da URL.',
      },
      {
        id: 'd',
        text: '`/busca?css+grid&todos`',
        feedback:
          'Cada dado vai como par `nome=valor`. O nome vem do atributo `name` de cada campo.',
      },
    ],
    correctOptionId: 'a',
    hints: [
      'Com `get`, os dados viram pares `nome=valor` na URL, separados por `&`.',
      'Verifique quais campos têm `name` e o que o `select` envia: o texto ou o `value`?',
    ],
    solution: {
      explanation: [
        '`method="get"` coloca os dados na URL; é adequado para buscas, que podem ser salvas e compartilhadas.',
        'Só campos com `name` são enviados, e o `select` envia o `value` da opção.',
        'Você pode conferir isso na aba Rede do DevTools ao enviar um formulário real.',
      ],
    },
  },
  {
    id: 'html-intermediario-autocomplete',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'campos-de-texto-e-mail-senha-e-numero',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Cadastro que o navegador sabe preencher',
    description:
      'O formulário funciona, mas obriga a digitar tudo e abre o teclado errado no celular. Modifique os campos para que o navegador ajude o usuário.',
    instructions: [
      'Nome: `autocomplete="name"`.',
      'E-mail: tipo adequado e `autocomplete="email"`.',
      'Telefone: `type="tel"` e `autocomplete="tel"`.',
      'CEP: continue com `type="text"` (CEP não é uma quantidade), mas use `inputmode="numeric"` e `autocomplete="postal-code"`.',
      'Senha nova: `type="password"` e `autocomplete="new-password"`.',
    ],
    hints: [
      'O atributo `autocomplete` usa nomes padronizados, como `name`, `email` e `tel`.',
      'Para números que não são quantidades (CEP, cartão), prefira `inputmode="numeric"` a `type="number"`.',
      'Em cadastros, a senha usa `new-password`; em telas de entrada, `current-password`.',
    ],
    starter: {
      html: c(`
        <form>
          <label for="nome">Nome completo</label>
          <input id="nome" name="nome" type="text">

          <label for="email">E-mail</label>
          <input id="email" name="email" type="text">

          <label for="tel">Telefone</label>
          <input id="tel" name="tel" type="text">

          <label for="cep">CEP</label>
          <input id="cep" name="cep" type="number">

          <label for="senha">Crie uma senha</label>
          <input id="senha" name="senha" type="text">

          <button>Cadastrar</button>
        </form>
      `),
      css: 'form { display: grid; gap: 6px; max-width: 320px; font-family: system-ui, sans-serif; }\n',
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'nome',
        kind: 'attribute',
        selector: '#nome',
        attribute: 'autocomplete',
        pattern: '^name$',
        description: 'O nome usa autocomplete="name"',
        hint: 'Acrescente `autocomplete="name"` ao campo de nome.',
      },
      {
        id: 'email',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#email');
          equal(campo.type, 'email', 'Tipo do e-mail:');
          equal(campo.getAttribute('autocomplete'), 'email', 'autocomplete do e-mail:');
        `),
        description: 'O e-mail usa type="email" e autocomplete="email"',
        hint: 'O tipo `email` valida o formato e abre um teclado com @ no celular.',
      },
      {
        id: 'telefone',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#tel');
          equal(campo.type, 'tel', 'Tipo do telefone:');
          equal(campo.getAttribute('autocomplete'), 'tel', 'autocomplete do telefone:');
        `),
        description: 'O telefone usa type="tel" e autocomplete="tel"',
        hint: '`type="tel"` abre o teclado numérico de telefone sem validar um formato fixo.',
      },
      {
        id: 'cep',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#cep');
          equal(campo.type, 'text', 'Tipo do CEP:');
          equal(campo.getAttribute('inputmode'), 'numeric', 'inputmode do CEP:');
          equal(campo.getAttribute('autocomplete'), 'postal-code', 'autocomplete do CEP:');
        `),
        description: 'O CEP é texto com inputmode="numeric" e autocomplete="postal-code"',
        hint: '`type="number"` remove zeros à esquerda e mostra setas de incremento: um CEP não é uma quantidade.',
      },
      {
        id: 'senha',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('#senha');
          equal(campo.type, 'password', 'Tipo da senha:');
          equal(campo.getAttribute('autocomplete'), 'new-password', 'autocomplete da senha:');
        `),
        description: 'A senha usa type="password" e autocomplete="new-password"',
        hint: '`new-password` permite que o gerenciador de senhas sugira uma senha forte.',
      },
    ],
    solution: {
      explanation: [
        'Com `autocomplete`, o navegador e os gerenciadores de senha preenchem os dados corretos, o que reduz erros e ajuda quem tem dificuldade para digitar.',
        '`type` e `inputmode` escolhem o teclado no celular; `type="number"` fica para quantidades.',
      ],
      code: {
        html: c(`
          <form>
            <label for="nome">Nome completo</label>
            <input id="nome" name="nome" type="text" autocomplete="name">

            <label for="email">E-mail</label>
            <input id="email" name="email" type="email" autocomplete="email">

            <label for="tel">Telefone</label>
            <input id="tel" name="tel" type="tel" autocomplete="tel">

            <label for="cep">CEP</label>
            <input id="cep" name="cep" type="text" inputmode="numeric" autocomplete="postal-code">

            <label for="senha">Crie uma senha</label>
            <input id="senha" name="senha" type="password" autocomplete="new-password">

            <button>Cadastrar</button>
          </form>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-controles-de-selecao',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'campos-de-selecao-checkbox-radio-select-e-datalist',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'medio',
    title: 'Inscrição em uma oficina',
    description:
      'Uma escola recebe inscrições para oficinas de fim de semana. Escolha o controle certo para cada pergunta do formulário.',
    instructions: [
      'Turno (só um entre "manhã" e "tarde"): dois botões de opção com `name="turno"`, dentro de um `fieldset` com `legend`.',
      'Materiais que o aluno vai levar (pode marcar vários entre "notebook" e "fone"): caixas de seleção com `name="materiais"`.',
      'Oficina (uma entre muitas, agrupadas por área): um `select` com `name="oficina"` e pelo menos dois `optgroup` com `label`.',
      'Cidade (sugestões, mas aceita qualquer texto): um `input` com `name="cidade"` ligado a um `datalist` pelo atributo `list`.',
      'Cada controle precisa de um rótulo associado.',
    ],
    hints: [
      'Escolha única entre poucas opções visíveis: `radio`. Várias escolhas: `checkbox`. Muitas opções: `select`.',
      'Botões de opção do mesmo grupo compartilham o mesmo `name`; é isso que os torna exclusivos.',
      'O `list` do `input` deve ser igual ao `id` do `datalist`.',
    ],
    starter: {
      html: c(`
        <form>
          <!-- Turno -->

          <!-- Materiais -->

          <!-- Oficina -->

          <!-- Cidade -->

          <button>Inscrever</button>
        </form>
      `),
      css: 'form { display: grid; gap: 12px; max-width: 360px; font-family: system-ui, sans-serif; }\n',
    },
    editable: ['html', 'css'],
    environment: 'dom',
    checks: [
      {
        id: 'turno',
        kind: 'test',
        code: c(`
          const radios = document.querySelectorAll('input[type=radio][name=turno]');
          assert(radios.length >= 2, 'Crie pelo menos dois botões de opção com name="turno".');
          const grupo = radios[0].closest('fieldset');
          assert(grupo && grupo.querySelector('legend'), 'Os botões de turno devem estar em um fieldset com legend.');
          radios[0].checked = true;
          radios[1].checked = true;
          assert(!radios[0].checked, 'Os dois turnos ficaram marcados ao mesmo tempo.');
        `),
        description: 'Turno: botões de opção exclusivos em um fieldset com legend',
        hint: 'Use `type="radio"`, o mesmo `name="turno"` e agrupe com `fieldset` e `legend`.',
      },
      {
        id: 'materiais',
        kind: 'element',
        selector: 'input[type=checkbox][name=materiais]',
        min: 2,
        description: 'Materiais: pelo menos duas caixas de seleção',
        hint: 'Para várias escolhas, use `type="checkbox"` com `name="materiais"`.',
      },
      {
        id: 'oficina',
        kind: 'test',
        code: c(`
          const grupos = document.querySelectorAll('select[name=oficina] > optgroup[label]');
          assert(grupos.length >= 2, 'O select precisa de pelo menos dois optgroup com label.');
          for (const g of grupos) assert(g.querySelector('option'), 'Há um optgroup sem opções.');
        `),
        description: 'Oficina: select com opções agrupadas em optgroup',
        hint: '`<optgroup label="Tecnologia">` envolve as `option` daquela área.',
      },
      {
        id: 'cidade',
        kind: 'test',
        code: c(`
          const campo = document.querySelector('input[name=cidade]');
          assert(campo, 'Não encontrei o campo name="cidade".');
          const lista = campo.list;
          assert(lista && lista.tagName === 'DATALIST', 'O atributo list não aponta para um datalist.');
          assert(lista.options.length >= 2, 'O datalist precisa de pelo menos duas sugestões.');
        `),
        description: 'Cidade: campo de texto com sugestões de um datalist',
        hint: '`<input list="cidades">` e `<datalist id="cidades">` com algumas `option`.',
      },
      {
        id: 'rotulos',
        kind: 'test',
        code: c(`
          const controles = document.querySelectorAll('input, select');
          for (const controle of controles) {
            assert(controle.labels && controle.labels.length > 0, 'Um controle (' + (controle.name || controle.type) + ') está sem rótulo.');
          }
        `),
        description: 'Todos os controles têm rótulo associado',
        hint: 'Envolva cada controle em um `label` ou ligue `label for` ao `id` do controle.',
      },
    ],
    solution: {
      explanation: [
        'A pergunta define o controle: uma escolha entre poucas opções (radio), várias escolhas (checkbox), uma entre muitas (select) e texto livre com sugestões (datalist).',
        '`fieldset` e `legend` dão contexto ao grupo de botões de opção para quem usa leitor de tela.',
      ],
      code: {
        html: c(`
          <form>
            <fieldset>
              <legend>Turno</legend>
              <label><input type="radio" name="turno" value="manha"> Manhã</label>
              <label><input type="radio" name="turno" value="tarde"> Tarde</label>
            </fieldset>

            <fieldset>
              <legend>Materiais que vou levar</legend>
              <label><input type="checkbox" name="materiais" value="notebook"> Notebook</label>
              <label><input type="checkbox" name="materiais" value="fone"> Fone</label>
            </fieldset>

            <label for="oficina">Oficina</label>
            <select id="oficina" name="oficina">
              <optgroup label="Tecnologia">
                <option value="robotica">Robótica</option>
                <option value="sites">Criação de sites</option>
              </optgroup>
              <optgroup label="Artes">
                <option value="fotografia">Fotografia</option>
                <option value="desenho">Desenho</option>
              </optgroup>
            </select>

            <label for="cidade">Cidade</label>
            <input id="cidade" name="cidade" list="cidades">
            <datalist id="cidades">
              <option value="Recife"></option>
              <option value="Salvador"></option>
              <option value="Belo Horizonte"></option>
            </datalist>

            <button>Inscrever</button>
          </form>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-botoes-do-formulario',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'botoes-e-envio-do-formulario',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'O botão que enviava sem querer',
    description:
      'Neste formulário, clicar em "Mostrar senha" envia o formulário e o botão "Limpar" apaga tudo sem aviso. Corrija os botões.',
    instructions: [
      'O botão "Mostrar senha" não deve enviar o formulário: ele é um botão comum.',
      'Remova o botão "Limpar" (`type="reset"`): ele apaga os dados com um clique acidental.',
      'O botão de envio deve ser um `button` com `type="submit"` e o texto "Criar conta", no lugar do `input type="submit"`.',
    ],
    hints: [
      'Dentro de um `form`, um `button` sem `type` é um botão de envio.',
      'Para um botão que só executa uma ação na página, use `type="button"`.',
      'Um `button` aceita conteúdo (texto, ícones), ao contrário do `input type="submit"`.',
    ],
    starter: {
      html: c(`
        <form>
          <label for="usuario">Usuário</label>
          <input id="usuario" name="usuario">

          <label for="senha">Senha</label>
          <input id="senha" name="senha" type="password">
          <button id="mostrar">Mostrar senha</button>

          <input type="reset" value="Limpar">
          <input type="submit" value="Criar conta">
        </form>
      `),
      css: 'form { display: grid; gap: 6px; max-width: 320px; font-family: system-ui, sans-serif; }\n',
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'mostrar',
        kind: 'test',
        code: "equal(document.querySelector('#mostrar').type, 'button', 'Tipo do botão Mostrar senha:');",
        description: '"Mostrar senha" não envia o formulário',
        hint: 'Acrescente `type="button"` ao botão "Mostrar senha".',
      },
      {
        id: 'sem-reset',
        kind: 'test',
        code: "equal(document.querySelectorAll('[type=reset]').length, 0, 'Botões de limpar:');",
        description: 'Não há botão de limpar o formulário',
        hint: 'Apague o `input type="reset"`.',
      },
      {
        id: 'enviar',
        kind: 'test',
        code: c(`
          const form = document.querySelector('form');
          const botoes = Array.from(form.querySelectorAll('button')).filter((b) => b.type === 'submit');
          equal(botoes.length, 1, 'Quantidade de botões de envio:');
          assert(/criar conta/i.test(botoes[0].textContent), 'O botão de envio deve ter o texto "Criar conta".');
          assert(botoes[0].getAttribute('type') === 'submit', 'Declare type="submit" explicitamente.');
          assert(!form.querySelector('input[type=submit]'), 'Ainda há um input type="submit".');
        `),
        description: 'Há exatamente um botão de envio: um button type="submit" "Criar conta"',
        hint: 'Troque o `input type="submit"` por `<button type="submit">Criar conta</button>`.',
      },
    ],
    solution: {
      explanation: [
        'Declarar o `type` de todo `button` evita envios acidentais: `submit` envia, `button` não faz nada além do que o script definir.',
        'O botão de limpar raramente ajuda e pode apagar todo o trabalho do usuário.',
      ],
      code: {
        html: c(`
          <form>
            <label for="usuario">Usuário</label>
            <input id="usuario" name="usuario">

            <label for="senha">Senha</label>
            <input id="senha" name="senha" type="password">
            <button id="mostrar" type="button">Mostrar senha</button>

            <button type="submit">Criar conta</button>
          </form>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-video-acessivel',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'o-elemento-video-formatos-controles-e-poster',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Um vídeo que respeita quem assiste',
    description:
      'Marque o vídeo de apresentação de um curso com controles, imagem de capa, mais de um formato e um texto alternativo para navegadores sem suporte.',
    instructions: [
      'Crie um `video` com o atributo `controls` e sem `autoplay`.',
      'Use `poster` com o endereço `https://picsum.photos/640/360`.',
      'Ofereça duas fontes com `source`: `https://example.com/apresentacao.webm` (`type="video/webm"`) e `https://example.com/apresentacao.mp4` (`type="video/mp4"`).',
      'Dentro do `video`, depois das fontes, coloque um parágrafo com um link para baixar o arquivo MP4.',
      'Use `width="640"` e `height="360"` para reservar o espaço do vídeo.',
    ],
    hints: [
      'Os `source` ficam dentro do `video`; o navegador usa o primeiro formato que reconhecer.',
      'O conteúdo que não é `source` nem `track` só aparece em navegadores que não suportam `video`.',
      'Os vídeos de exemplo não existem: o laboratório verifica a marcação, não a reprodução.',
    ],
    starter: {
      html: c(`
        <h1>Apresentação do curso</h1>
        <!-- Seu vídeo aqui -->
      `),
      css: 'video { max-width: 100%; height: auto; }\n',
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'controles',
        kind: 'test',
        code: c(`
          const video = document.querySelector('video');
          assert(video, 'Não encontrei o video.');
          assert(video.hasAttribute('controls'), 'Falta o atributo controls.');
          assert(!video.hasAttribute('autoplay'), 'Retire o autoplay: o vídeo não deve começar sozinho.');
        `),
        description: 'O vídeo tem controles e não começa sozinho',
        hint: 'Escreva `<video controls>` e não use `autoplay`.',
      },
      {
        id: 'poster',
        kind: 'attribute',
        selector: 'video',
        attribute: 'poster',
        pattern: '^https://picsum\\.photos/640/360$',
        description: 'O vídeo tem imagem de capa (poster)',
        hint: '`poster="https://picsum.photos/640/360"`.',
      },
      {
        id: 'fontes',
        kind: 'test',
        code: c(`
          const tipos = Array.from(document.querySelectorAll('video > source')).map((s) => s.getAttribute('type'));
          assert(tipos.includes('video/webm'), 'Falta a fonte WebM com type="video/webm".');
          assert(tipos.includes('video/mp4'), 'Falta a fonte MP4 com type="video/mp4".');
        `),
        description: 'Há duas fontes, WebM e MP4, com type',
        hint: 'Cada `source` tem `src` e `type`.',
      },
      {
        id: 'alternativa',
        kind: 'element',
        selector: 'video p a[href$=".mp4"]',
        min: 1,
        description: 'Há um link para baixar o vídeo dentro do video',
        hint: 'Depois dos `source`, acrescente `<p>Seu navegador não exibe vídeos. <a href="...mp4">Baixe o vídeo</a>.</p>`.',
      },
      {
        id: 'dimensoes',
        kind: 'test',
        code: c(`
          const video = document.querySelector('video');
          equal(video.getAttribute('width'), '640', 'width:');
          equal(video.getAttribute('height'), '360', 'height:');
        `),
        description: 'O vídeo declara largura e altura',
        hint: 'Com `width` e `height`, o navegador reserva o espaço antes de carregar e a página não pula.',
      },
    ],
    solution: {
      explanation: [
        '`controls` dá ao usuário o comando da reprodução, e a ausência de `autoplay` evita som inesperado.',
        'Várias `source` aumentam a compatibilidade; o conteúdo interno serve de alternativa.',
      ],
      code: {
        html: c(`
          <h1>Apresentação do curso</h1>
          <video controls width="640" height="360" poster="https://picsum.photos/640/360">
            <source src="https://example.com/apresentacao.webm" type="video/webm">
            <source src="https://example.com/apresentacao.mp4" type="video/mp4">
            <p>Seu navegador não exibe vídeos. <a href="https://example.com/apresentacao.mp4">Baixe o vídeo</a>.</p>
          </video>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-legendas',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'legendas-e-transcricoes-com-track',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'facil',
    title: 'Legendas em português',
    description:
      'Complete o elemento `track` para oferecer legendas em português, ativadas por padrão.',
    instructions: [
      'O tipo da faixa é de legendas (tradução ou transcrição da fala).',
      'O idioma é português do Brasil.',
      'A legenda deve vir ativada por padrão.',
    ],
    hints: [
      'O atributo `kind` aceita `subtitles`, `captions`, `descriptions` e outros.',
      'O idioma da faixa vai em `srclang`, com o mesmo código usado no `lang` da página.',
      'O atributo booleano que ativa uma faixa por padrão é `default`.',
    ],
    language: 'html',
    template: c(`
      <video controls width="640" height="360">
        <source src="https://example.com/aula.mp4" type="video/mp4">
        <track src="https://example.com/aula.vtt" kind="{{tipo}}" srclang="{{idioma}}" label="Português" {{padrao}}>
      </video>
    `),
    blanks: [
      { id: 'tipo', label: 'Tipo da faixa', size: 9 },
      { id: 'idioma', label: 'Código do idioma', size: 5 },
      { id: 'padrao', label: 'Atributo para ativar por padrão', size: 7 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'tipo',
        kind: 'test',
        code: "equal(document.querySelector('track').kind, 'subtitles', 'kind:');",
        description: 'A faixa é de legendas (subtitles)',
        hint: 'Use `subtitles`. Para legendas que também descrevem sons, o valor seria `captions`.',
      },
      {
        id: 'idioma',
        kind: 'test',
        code: "equal(document.querySelector('track').srclang, 'pt-BR', 'srclang:');",
        description: 'O idioma é pt-BR',
        hint: 'O código de português do Brasil é `pt-BR`.',
      },
      {
        id: 'padrao',
        kind: 'test',
        code: "assert(document.querySelector('track').default, 'A faixa não está marcada como padrão.');",
        description: 'A legenda vem ativada por padrão',
        hint: 'Escreva apenas `default`, sem valor.',
      },
    ],
    solution: {
      explanation: [
        '`kind="subtitles"` com `srclang="pt-BR"` e `label` descreve a faixa; `default` a ativa ao abrir o vídeo.',
        'Legendas beneficiam pessoas surdas, quem assiste sem som e quem está aprendendo o idioma.',
      ],
    },
  },
  {
    id: 'html-intermediario-iframe-seguro',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'incorporando-mapas-e-videos-com-iframe',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Um mapa incorporado com segurança',
    description:
      'O mapa da escola foi incorporado sem título, sem limitar permissões e carregando junto com a página. Corrija o `iframe`.',
    instructions: [
      'Dê ao `iframe` um `title` que descreva o conteúdo (contendo a palavra "Mapa").',
      'Adie o carregamento com `loading="lazy"`.',
      'Restrinja o que o conteúdo incorporado pode fazer com `sandbox="allow-scripts allow-same-origin"`.',
      'Não envie o endereço completo da página para o site incorporado: `referrerpolicy="no-referrer"`.',
      'Remova o atributo `allow` que libera câmera e microfone: um mapa não precisa deles.',
    ],
    hints: [
      'Leitores de tela anunciam o `title` do `iframe`; sem ele, o usuário não sabe o que há ali.',
      '`sandbox` vazio bloqueia tudo; cada valor libera só um recurso.',
      'Quanto menos permissões, menor o impacto se o conteúdo incorporado for malicioso.',
    ],
    starter: {
      html: c(`
        <h2>Como chegar</h2>
        <iframe
          src="https://www.openstreetmap.org/export/embed.html?bbox=-34.91,-8.07,-34.87,-8.04"
          width="600" height="400"
          allow="camera; microphone"></iframe>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'titulo',
        kind: 'attribute',
        selector: 'iframe',
        attribute: 'title',
        pattern: 'mapa',
        flags: 'i',
        description: 'O iframe tem um title descritivo',
        hint: 'Por exemplo: `title="Mapa com a localização da escola"`.',
      },
      {
        id: 'lazy',
        kind: 'attribute',
        selector: 'iframe',
        attribute: 'loading',
        pattern: '^lazy$',
        description: 'O carregamento é adiado (loading="lazy")',
        hint: 'Acrescente `loading="lazy"`.',
      },
      {
        id: 'sandbox',
        kind: 'test',
        code: c(`
          const valores = document.querySelector('iframe').sandbox;
          assert(document.querySelector('iframe').hasAttribute('sandbox'), 'Falta o atributo sandbox.');
          assert(valores.contains('allow-scripts') && valores.contains('allow-same-origin'), 'O sandbox deve liberar allow-scripts e allow-same-origin.');
          equal(valores.length, 2, 'Quantidade de permissões no sandbox:');
        `),
        description: 'O sandbox libera só scripts e a própria origem',
        hint: '`sandbox="allow-scripts allow-same-origin"`, sem outras permissões.',
      },
      {
        id: 'referrer',
        kind: 'attribute',
        selector: 'iframe',
        attribute: 'referrerpolicy',
        pattern: '^no-referrer$',
        description: 'O endereço da página não é enviado (no-referrer)',
        hint: 'Acrescente `referrerpolicy="no-referrer"`.',
      },
      {
        id: 'sem-allow',
        kind: 'test',
        code: "assert(!document.querySelector('iframe').hasAttribute('allow'), 'O iframe ainda libera câmera e microfone.');",
        description: 'Câmera e microfone não são liberados',
        hint: 'Apague o atributo `allow`.',
      },
    ],
    solution: {
      explanation: [
        'Um `iframe` carrega código de outro site dentro da sua página: libere apenas o necessário.',
        '`title` garante acessibilidade, e `loading="lazy"` evita baixar o mapa antes de o usuário chegar até ele.',
      ],
      code: {
        html: c(`
          <h2>Como chegar</h2>
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=-34.91,-8.07,-34.87,-8.04"
            width="600" height="400"
            title="Mapa com a localização da escola"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            referrerpolicy="no-referrer"></iframe>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-figura',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'figuras-e-legendas-com-figure-e-figcaption',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'facil',
    title: 'figure, figcaption e alt',
    description:
      'Legenda e texto alternativo têm funções diferentes. Verifique se a diferença ficou clara.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    hints: [
      'Pense em quem lê cada texto: o `alt` substitui a imagem; a legenda é vista por todos.',
      'Reveja na aula que tipos de conteúdo podem ficar em um `figure`.',
    ],
    statements: [
      {
        id: 'alt-igual',
        text: 'Se uma imagem tem figcaption, o alt deve repetir exatamente o texto da legenda.',
        answer: false,
        justification:
          'Falso. O leitor de tela leria o mesmo texto duas vezes. O `alt` descreve o que a imagem mostra; a legenda acrescenta contexto (autoria, explicação, número da figura).',
        hint: 'O que um usuário de leitor de tela ouviria se os dois textos fossem iguais?',
      },
      {
        id: 'codigo',
        text: 'Um figure pode conter um trecho de código, um gráfico ou uma citação, e não só imagens.',
        answer: true,
        justification:
          'Verdadeiro. `figure` é para qualquer conteúdo referenciado pelo texto principal que pode ser movido sem perder o sentido.',
        hint: 'Reveja a definição de `figure`: ela fala de imagens ou de conteúdo autocontido?',
      },
      {
        id: 'posicao',
        text: 'O figcaption deve ser o primeiro ou o último filho do figure.',
        answer: true,
        justification:
          'Verdadeiro. A especificação só permite o `figcaption` no início ou no fim do `figure`.',
        hint: 'Onde a legenda aparece nos exemplos da aula?',
      },
      {
        id: 'decorativa',
        text: 'Toda imagem decorativa deve ficar em um figure com figcaption.',
        answer: false,
        justification:
          'Falso. Imagens decorativas usam `alt=""` e não precisam de `figure`; o `figure` é para conteúdo referenciado pelo texto.',
        hint: 'Uma imagem que não acrescenta informação precisa de legenda?',
      },
    ],
    solution: {
      explanation: [
        '`alt` substitui a imagem quando ela não é vista; `figcaption` legenda o conteúdo para todos.',
        '`figure` agrupa conteúdo autocontido (imagem, gráfico, código, citação) com a sua legenda.',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Exercícios complementares (Etapa 11, H1)
  // ---------------------------------------------------------------------------
  {
    id: 'html-intermediario-planejar-estrutura',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'planejando-a-estrutura-de-uma-pagina',
    type: 'multiple-choice',
    modality: 'problema',
    difficulty: 'medio',
    title: 'Planejando a página de um artigo do blog',
    description:
      'A página de um artigo do blog tem: logotipo e menu do site; o artigo, com título, data, texto e comentários; uma lista de artigos relacionados; e o rodapé com contato.',
    instructions: ['Escolha o planejamento que representa melhor o conteúdo.'],
    hints: [
      'Comece pelas regiões que se repetem em todas as páginas (cabeçalho, navegação, rodapé) e só depois divida o conteúdo principal.',
      'Pergunte de cada bloco: ele faz sentido sozinho (`article`)? É um assunto do artigo (`section`)? É complementar ao conteúdo (`aside`)?',
      'Uma página tem um único `main` visível.',
    ],
    question: 'Qual estrutura você usaria?',
    options: [
      {
        id: 'a',
        text: '`header` (logotipo e `nav`); `main` com um `article` (título, `time`, texto e uma `section` de comentários) e um `aside` com os relacionados; `footer`.',
        feedback:
          'Correto. O artigo é independente, os comentários são uma seção dele, e os relacionados complementam o conteúdo principal.',
      },
      {
        id: 'b',
        text: 'Um `main` para o artigo e outro `main` para os comentários, para separar o conteúdo do autor do conteúdo dos leitores.',
        feedback:
          'A página deve ter um único `main` visível: ele marca o conteúdo principal, para onde os leitores de tela e os links de pular levam. Os comentários são uma seção do artigo.',
      },
      {
        id: 'c',
        text: '`div class="topo"`, `div class="conteudo"`, `div class="lateral"` e `div class="rodape"`, com os nomes das classes descrevendo cada região.',
        feedback:
          'As classes ajudam quem lê o código, mas não chegam às tecnologias assistivas nem aos buscadores. Os elementos semânticos comunicam as regiões.',
      },
      {
        id: 'd',
        text: '`header` com o logotipo, o menu e os artigos relacionados dentro de um `aside`; `main` com o `article`; `footer`.',
        feedback:
          'Os relacionados não fazem parte do cabeçalho do site: eles complementam o artigo e ficam ao lado do conteúdo principal.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'O planejamento parte das regiões fixas (`header`, `nav`, `footer`) e, dentro do `main`, separa o que é independente (`article`), o que é parte dele (`section`) e o que é complementar (`aside`).',
        'Desenhar essas caixas antes de escrever o HTML evita trocar a estrutura depois, quando o CSS já depende dela.',
      ],
    },
  },
  {
    id: 'html-intermediario-audio-com-fontes',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'o-elemento-audio-e-multiplas-fontes',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'O episódio que ninguém consegue ouvir',
    description:
      'O áudio do episódio não aparece na página, começa a tocar sozinho (quando o navegador deixa) e só tem um formato. Corrija.',
    instructions: [
      'Mostre os controles nativos e remova a reprodução automática.',
      'Use `preload="metadata"`, para carregar só a duração antes do clique.',
      'Ofereça duas fontes com `source`: primeiro `podcast/ep12.opus` (`type="audio/ogg; codecs=opus"`) e, como alternativa, `podcast/ep12.mp3` (`type="audio/mpeg"`).',
      'Dentro do `audio`, deixe um link de download do MP3 para navegadores que não exibem o player.',
      'Depois do player, acrescente um link para `transcricoes/ep12.html` com o texto "Transcrição do episódio 12".',
    ],
    hints: [
      'Sem `controls`, o `audio` não aparece: não há onde clicar. E `autoplay` com som atrapalha quem usa leitor de tela.',
      'Com várias fontes, tire o `src` do `audio` e use um `<source>` para cada arquivo, em ordem de preferência. O `type` deixa o navegador pular formatos que ele não reproduz sem baixá-los.',
      'Conteúdo só de áudio precisa de uma transcrição (WCAG 1.2.1). O link fica fora do `audio`, para todos verem.',
    ],
    starter: {
      html: c(`
        <h2>Episódio 12: semântica na prática</h2>
        <p>Conversa sobre como escolher os elementos de uma página.</p>
        <audio src="podcast/ep12.opus" autoplay></audio>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'controles',
        kind: 'test',
        code: c(`
          const audio = document.querySelector('audio');
          assert(audio, 'O elemento audio sumiu.');
          assert(audio.hasAttribute('controls'), 'O audio precisa de controls.');
          assert(!audio.hasAttribute('autoplay'), 'Remova o autoplay.');
          equal(audio.getAttribute('preload'), 'metadata', 'preload do audio:');
        `),
        description: 'O player tem controles, sem reprodução automática',
        hint: '`<audio controls preload="metadata">`.',
      },
      {
        id: 'fontes',
        kind: 'test',
        code: c(`
          const audio = document.querySelector('audio');
          assert(!audio.hasAttribute('src'), 'Com várias fontes, o src fica nos elementos source, não no audio.');
          const fontes = [...audio.querySelectorAll('source')].map((s) => [s.getAttribute('src'), s.getAttribute('type')]);
          equal(fontes, [['podcast/ep12.opus', 'audio/ogg; codecs=opus'], ['podcast/ep12.mp3', 'audio/mpeg']], 'Fontes, na ordem:');
        `),
        description: 'Duas fontes com type, na ordem de preferência',
        hint: '`<source src="podcast/ep12.opus" type="audio/ogg; codecs=opus">` seguido de `<source src="podcast/ep12.mp3" type="audio/mpeg">`.',
      },
      {
        id: 'alternativas',
        kind: 'test',
        code: c(`
          const audio = document.querySelector('audio');
          assert(audio.querySelector('a[href="podcast/ep12.mp3"]'), 'Dentro do audio, falta o link de download do MP3.');
          const transcricao = document.querySelector('a[href="transcricoes/ep12.html"]');
          assert(transcricao && !audio.contains(transcricao), 'Depois do player, falta o link para a transcrição.');
          equal(transcricao.textContent.trim(), 'Transcrição do episódio 12', 'Texto do link da transcrição:');
        `),
        description: 'Há link de download dentro do player e link para a transcrição fora dele',
        hint: 'Dentro do `audio`: `<a href="podcast/ep12.mp3">Baixar o episódio (MP3)</a>`. Depois: `<p><a href="transcricoes/ep12.html">Transcrição do episódio 12</a></p>`.',
      },
    ],
    solution: {
      explanation: [
        'O navegador percorre os `source` em ordem e usa o primeiro que consegue reproduzir; o `type` evita baixar um arquivo só para descobrir que o formato não serve.',
        'O conteúdo dentro de `audio` só aparece quando o navegador não exibe o player. A transcrição, ao contrário, é para todos e fica fora dele.',
      ],
      code: {
        html: c(`
          <h2>Episódio 12: semântica na prática</h2>
          <p>Conversa sobre como escolher os elementos de uma página.</p>
          <audio controls preload="metadata">
            <source src="podcast/ep12.opus" type="audio/ogg; codecs=opus">
            <source src="podcast/ep12.mp3" type="audio/mpeg">
            <a href="podcast/ep12.mp3">Baixar o episódio (MP3)</a>
          </audio>
          <p><a href="transcricoes/ep12.html">Transcrição do episódio 12</a></p>
        `),
      },
    },
  },
];
