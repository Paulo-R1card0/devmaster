import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN } from './helpers';

// HTML Básico — Módulo 5: Formulários e páginas semânticas (aulas 5.1 a 5.3)

export const MODULE_5A: CourseLessonContent = {
  'formularios-form-label-input-e-button': {
    introduction: [
      'Até aqui, as páginas apenas apresentavam informações. Inscrições, buscas, comentários e pedidos exigem o caminho inverso: a pessoa **envia** dados para o site. O elemento que permite isso é o **formulário**.',
      'Nesta aula você vai construir um formulário com `form`, `label`, `input` e `button`, explicar para onde e como os dados são enviados e associar cada campo a um rótulo visível. Os tipos de campo e a validação são tratados nas aulas seguintes; o HTML Intermediário aprofunda o tema.',
    ],
    objectives: [
      'Construir um formulário com `form`, `label`, `input` e `button`',
      'Associar cada campo a um rótulo com `for` e `id`',
      'Explicar a função dos atributos `action`, `method` e `name` no envio dos dados',
      'Justificar por que o `placeholder` não substitui o rótulo',
    ],
    priorKnowledge: [
      'Escrever atributos e elementos vazios (aula 2.1).',
      'Usar `id` como identificador único (aula 3.3).',
    ],
    body: [
      { type: 'heading', text: 'O que um formulário faz' },
      {
        type: 'paragraph',
        text: 'Um formulário reúne **campos** em que a pessoa digita ou escolhe valores e um **botão** que os envia. Ao enviar, o navegador monta pares `nome=valor` com os dados de cada campo e os manda ao endereço indicado. Do outro lado, um programa no servidor recebe e processa esses dados, por exemplo, gravando uma inscrição. Esse programa está fora do escopo deste curso; aqui, você constrói a parte que fica no navegador.',
      },
      {
        type: 'code',
        sample: html(`
          <form action="/inscricoes" method="post">
            <label for="nome">Nome completo</label>
            <input type="text" id="nome" name="nome">

            <label for="email">E-mail</label>
            <input type="email" id="email" name="email">

            <button type="submit">Enviar inscrição</button>
          </form>
        `),
        explanation: [
          '`form` envolve os campos. `action` é o endereço que recebe os dados; `method` é a forma de envio.',
          '`input` é um elemento vazio que cria um campo; o atributo `type` define o tipo de campo.',
          '`name` é o nome com que o valor é enviado: sem `name`, o campo **não é enviado**.',
          '`label` é o rótulo. O `for` do rótulo deve ser igual ao `id` do campo.',
          '`button type="submit"` envia o formulário.',
        ],
      },
      { type: 'heading', text: '`method`: `get` ou `post`' },
      {
        type: 'list',
        items: [
          '`get` coloca os dados no endereço, depois de `?`: `/busca?termo=html`. É adequado para **buscas e filtros**: o resultado pode ser salvo nos favoritos e compartilhado. É o padrão quando `method` é omitido.',
          '`post` envia os dados no corpo da requisição, sem aparecer no endereço. É adequado para **ações que criam ou alteram algo**, como inscrições e pedidos, e para dados pessoais.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: '`post` não é criptografia',
        text: 'Com `post`, os dados não aparecem no endereço, mas não ficam protegidos por isso. Quem protege os dados no caminho é o `https`. Nunca colete senhas ou dados sensíveis em páginas sem `https`.',
      },
      { type: 'heading', text: 'Rótulos: por que são obrigatórios' },
      {
        type: 'paragraph',
        text: 'O rótulo associado pelo `for` faz três coisas: o leitor de tela anuncia o rótulo ao entrar no campo ("Nome completo, campo de edição"); clicar no rótulo coloca o cursor no campo, o que aumenta a área de toque no celular; e o texto permanece visível enquanto a pessoa digita.',
      },
      {
        type: 'code',
        sample: html(`
          <!-- Associação implícita: o campo dentro do rótulo -->
          <label>
            Cidade
            <input type="text" name="cidade">
          </label>
        `),
        explanation: [
          'Também é possível colocar o campo dentro do `label`. A associação explícita, com `for` e `id`, é mais robusta e mais flexível para o CSS; use-a como padrão.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'O `placeholder` não é um rótulo',
        text: 'O `placeholder` mostra um texto de exemplo dentro do campo vazio e **desaparece ao digitar**. A pessoa esquece o que o campo pedia, o contraste costuma ser baixo e nem todo leitor de tela o anuncia. Use-o, se quiser, para mostrar um exemplo do formato ("ex.: 01310-100"), sempre com um rótulo visível.',
      },
      { type: 'heading', text: 'Botões' },
      {
        type: 'paragraph',
        text: 'Dentro de um formulário, todo `button` sem `type` é do tipo `submit` e envia o formulário. Por isso, declare sempre o tipo: `submit` para enviar e `button` para botões que não enviam (usados com JavaScript, no JavaScript Básico). O texto do botão deve descrever a ação: "Enviar inscrição" informa mais do que "OK" ou "Enviar".',
      },
      {
        type: 'comparison',
        title: 'O campo de e-mail de um formulário',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <form>
                <input type="text" placeholder="Seu e-mail">
                <button>OK</button>
              </form>
            `),
            comment:
              'Sem rótulo, o texto some ao digitar e não é anunciado com segurança. Sem `name`, o valor não é enviado. "OK" não descreve a ação, e o tipo `text` não ajuda o celular a mostrar o teclado de e-mail.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <form action="/newsletter" method="post">
                <label for="email">E-mail</label>
                <input type="email" id="email" name="email">
                <button type="submit">Enviar</button>
              </form>
            `),
            comment:
              'Rótulo associado, `name` presente, tipo adequado e botão com tipo declarado. O botão ainda poderia dizer o que acontece ao enviar.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <form action="/newsletter" method="post">
                <label for="email">E-mail para receber a agenda mensal</label>
                <input type="email" id="email" name="email" autocomplete="email">
                <button type="submit">Assinar a agenda</button>
              </form>
            `),
            comment:
              'O rótulo diz para que o dado será usado, o `autocomplete` permite ao navegador preencher o e-mail salvo e o botão descreve exatamente a ação.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Formulário de contato',
        steps: [
          'Crie um formulário com `action="/contato"` e `method="post"` e três campos de texto: nome, e-mail e assunto, cada um com `label` associado por `for` e `id` e com `name`.',
          'Acrescente um `button type="submit"` com um texto que descreva a ação.',
          'Clique em cada rótulo e verifique se o cursor vai para o campo correspondente.',
          'Troque o `method` para `get`, preencha e envie. Observe a barra de endereços.',
        ],
        expected:
          'Clicar no rótulo coloca o cursor no campo certo. Com `get`, o endereço termina com algo como `/contato?nome=Ana&email=ana%40exemplo.com&assunto=Horarios` (a página de destino não existe neste exercício, e o navegador mostra um erro, mas os dados aparecem no endereço). Campos sem `name` não aparecem na lista.',
        hint: 'Se clicar no rótulo não mover o cursor, compare letra por letra o `for` do rótulo e o `id` do campo.',
      },
    ],
    mistakes: [
      {
        title: 'Campo sem `name`',
        description:
          'O campo aparece na tela, mas o valor não é enviado. Todo campo cujo valor deve chegar ao servidor precisa de `name`.',
      },
      {
        title: '`for` e `id` diferentes',
        description:
          'Uma diferença de grafia (`for="Email"` e `id="email"`) desfaz a associação. O rótulo continua visível, mas não é anunciado nem move o cursor.',
      },
      {
        title: 'Usar `placeholder` como rótulo',
        description:
          'O texto desaparece ao digitar e pode não ser anunciado. O rótulo deve estar sempre visível.',
      },
      {
        title: 'Botão sem tipo',
        description:
          'Dentro de um `form`, um `button` sem `type` envia o formulário, inclusive quando a intenção era só abrir uma dica. Declare o tipo.',
      },
    ],
    reflection: [
      {
        question: 'Por que um campo bem rotulado ajuda também quem enxerga e usa mouse?',
        answer:
          'Porque o rótulo continua visível durante o preenchimento, lembrando o que foi pedido, e clicar nele foca o campo, aumentando a área clicável, o que ajuda principalmente no celular.',
      },
      {
        question: 'Uma busca deve usar `get` ou `post`? E uma inscrição?',
        answer:
          'Busca usa `get`: o resultado pode ser salvo e compartilhado pelo endereço, e nada é alterado no servidor. Inscrição usa `post`: cria um registro e contém dados pessoais que não devem ficar no endereço nem no histórico.',
      },
    ],
    summary: [
      '`form` reúne os campos; `action` define o destino e `method`, a forma de envio.',
      '`input` cria campos; sem `name`, o valor não é enviado.',
      'Todo campo precisa de `label` associado por `for` e `id`; o `placeholder` não substitui o rótulo.',
      '`get` serve para buscas; `post`, para ações que criam ou alteram dados.',
      'Declare sempre o `type` dos botões e descreva a ação no texto.',
    ],
    glossary: [
      {
        term: 'Formulário',
        definition: 'Conjunto de campos que enviam dados, marcado com `form`.',
      },
      {
        term: 'Campo (controle)',
        definition: 'Elemento em que a pessoa informa um valor, como `input`.',
      },
      { term: 'Rótulo', definition: 'Texto que identifica o campo, marcado com `label`.' },
      { term: '`name`', definition: 'Nome com que o valor do campo é enviado.' },
      { term: '`action`', definition: 'Endereço que recebe os dados do formulário.' },
      {
        term: '`method`',
        definition: 'Forma de envio: `get` (no endereço) ou `post` (no corpo da requisição).',
      },
    ],
    nextStep:
      'Todos os campos desta aula eram de texto. A próxima aula apresenta os tipos de campo (e-mail, número, data) e os controles de seleção (caixas de marcação, botões de opção e listas), escolhidos conforme o dado pedido.',
    selfCheck: [
      {
        question: 'Um campo sem `name` é enviado?',
        answer: 'Não. O valor só é enviado se o campo tiver `name`.',
      },
      {
        question: 'Como associar `<label>Telefone</label>` a um campo com `id="tel"`?',
        answer: 'Com `<label for="tel">Telefone</label>`.',
      },
      {
        question: 'Qual `method` deixa os dados visíveis no endereço?',
        answer: '`get`.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: '<form>: The Form element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/form`,
      },
      {
        title: '<label>: The Label element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/label`,
      },
      {
        title: 'Forms Tutorial — Labeling Controls',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/forms/labels/',
      },
    ],
  },

  'tipos-de-campos-e-controles-de-selecao': {
    introduction: [
      'Pedir um e-mail em um campo de texto comum funciona, mas desperdiça ajuda: o celular poderia mostrar um teclado com `@`, e o navegador poderia conferir o formato. Escolher o **tipo de campo** certo melhora a experiência e a qualidade dos dados.',
      'Nesta aula você vai escolher tipos de `input` conforme o dado pedido, usar caixas de marcação e botões de opção, criar listas de seleção com `select` e textos longos com `textarea`, e agrupar opções com `fieldset` e `legend`.',
    ],
    objectives: [
      'Escolher o tipo de `input` adequado a cada dado: e-mail, telefone, número, data, senha',
      'Diferenciar caixas de marcação (`checkbox`) de botões de opção (`radio`)',
      'Agrupar opções relacionadas com `fieldset` e `legend`',
      'Usar `select` e `textarea` para listas de opções e textos longos',
      'Escolher o controle adequado a uma pergunta pelo número de respostas possíveis',
    ],
    priorKnowledge: [
      'Construir formulários com `form`, `label`, `input`, `name` e `button` (aula 5.1).',
    ],
    body: [
      { type: 'heading', text: 'Tipos de `input` para textos e números' },
      {
        type: 'list',
        items: [
          '`type="email"`: teclado com `@` no celular e conferência do formato na validação.',
          '`type="tel"`: teclado numérico de telefone. Não confere o formato, porque os formatos variam entre países.',
          '`type="number"`: para **quantidades**, com setas de incremento. Não use para CEP, CPF ou cartão: não são quantidades, podem ter zeros à esquerda e as setas não fazem sentido.',
          '`type="date"`: seletor de data do próprio navegador; o valor é enviado no formato `AAAA-MM-DD`.',
          '`type="password"`: oculta os caracteres digitados.',
          '`type="search"`: campo de busca; alguns navegadores mostram um botão para limpar.',
        ],
      },
      {
        type: 'code',
        sample: html(`
          <label for="cep">CEP</label>
          <input type="text" id="cep" name="cep" inputmode="numeric" autocomplete="postal-code">

          <label for="ingressos">Quantidade de ingressos</label>
          <input type="number" id="ingressos" name="ingressos" min="1" max="4" value="1">
        `),
        explanation: [
          'O CEP é um texto formado por dígitos. `inputmode="numeric"` mostra o teclado numérico sem transformar o campo em número.',
          'A quantidade de ingressos é um número de verdade, com limites `min` e `max` e valor inicial `value`.',
          '`autocomplete` informa ao navegador qual dado salvo ele pode sugerir.',
        ],
      },
      { type: 'heading', text: 'Caixas de marcação e botões de opção' },
      {
        type: 'paragraph',
        text: 'Use **caixas de marcação** (`checkbox`) quando a pessoa pode marcar **nenhuma, uma ou várias** opções, e **botões de opção** (`radio`) quando deve escolher **exatamente uma**. Botões de opção formam um grupo pelo mesmo `name`: marcar um desmarca os outros. O `value` de cada opção é o que será enviado.',
      },
      {
        type: 'code',
        sample: html(`
          <fieldset>
            <legend>Turno preferido</legend>
            <input type="radio" id="manha" name="turno" value="manha" checked>
            <label for="manha">Manhã</label>
            <input type="radio" id="noite" name="turno" value="noite">
            <label for="noite">Noite</label>
          </fieldset>

          <fieldset>
            <legend>Temas de interesse</legend>
            <input type="checkbox" id="html" name="temas" value="html">
            <label for="html">HTML</label>
            <input type="checkbox" id="css" name="temas" value="css">
            <label for="css">CSS</label>
          </fieldset>
        `),
        explanation: [
          '`fieldset` agrupa as opções, e `legend` é a pergunta do grupo. O leitor de tela anuncia "Turno preferido, grupo" e depois "Manhã, botão de opção".',
          'Cada opção tem seu próprio rótulo. Sem a `legend`, a pessoa ouviria apenas "Manhã" e "Noite", sem saber a pergunta.',
          'No envio, as caixas de marcação geram um par por opção marcada: `temas=html&temas=css`.',
        ],
      },
      { type: 'heading', text: 'Listas de seleção e texto longo' },
      {
        type: 'code',
        sample: html(`
          <label for="estado">Estado</label>
          <select id="estado" name="estado">
            <option value="">Selecione</option>
            <option value="BA">Bahia</option>
            <option value="MG">Minas Gerais</option>
            <option value="SP">São Paulo</option>
          </select>

          <label for="mensagem">Mensagem</label>
          <textarea id="mensagem" name="mensagem" rows="5"></textarea>
        `),
        explanation: [
          '`select` mostra uma lista recolhida; cada `option` tem o texto exibido e o `value` enviado.',
          'Prefira `select` quando há muitas opções (mais de cinco, aproximadamente) e `radio` quando há poucas, que podem ficar todas visíveis.',
          '`textarea` aceita várias linhas. Ele não é vazio: o texto inicial fica entre as tags, e não em `value`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Perguntando a forma de pagamento',
        text: 'A pessoa deve escolher exatamente uma de três formas.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p>Forma de pagamento:</p>
              <input type="checkbox" name="pagamento" value="pix"> Pix
              <input type="checkbox" name="pagamento" value="boleto"> Boleto
              <input type="checkbox" name="pagamento" value="cartao"> Cartão
            `),
            comment:
              'Caixas de marcação permitem marcar várias formas, o que não faz sentido. Os textos não são rótulos (clicar neles não marca nada), e a pergunta é um parágrafo solto, não associado ao grupo.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <p>Forma de pagamento:</p>
              <input type="radio" id="pix" name="pagamento" value="pix">
              <label for="pix">Pix</label>
              <input type="radio" id="boleto" name="pagamento" value="boleto">
              <label for="boleto">Boleto</label>
              <input type="radio" id="cartao" name="pagamento" value="cartao">
              <label for="cartao">Cartão</label>
            `),
            comment:
              'Botões de opção com rótulos garantem uma única escolha. A pergunta, porém, ainda não está associada ao grupo.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <fieldset>
                <legend>Forma de pagamento</legend>
                <input type="radio" id="pix" name="pagamento" value="pix">
                <label for="pix">Pix</label>
                <input type="radio" id="boleto" name="pagamento" value="boleto">
                <label for="boleto">Boleto</label>
                <input type="radio" id="cartao" name="pagamento" value="cartao">
                <label for="cartao">Cartão de crédito</label>
              </fieldset>
            `),
            comment:
              '`fieldset` e `legend` associam a pergunta às opções, e cada opção é anunciada no contexto do grupo.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Inscrição em uma oficina',
        steps: [
          'Crie um formulário com: nome (texto), e-mail (`email`), telefone (`tel`) e data de nascimento (`date`), todos com rótulos e `name`.',
          'Acrescente um grupo de botões de opção para o nível ("Iniciante", "Intermediário") e um grupo de caixas de marcação para os dias disponíveis, cada grupo com `fieldset` e `legend`.',
          'Acrescente um `select` com três cidades e um `textarea` para observações.',
          'Envie com `method="get"` e leia no endereço os pares enviados.',
        ],
        expected:
          'O endereço mostra um par para cada campo preenchido, um único par `nivel=` e um par `dias=` para cada dia marcado. A data aparece no formato `AAAA-MM-DD`. No celular, ou no modo de dispositivo, os campos de e-mail e telefone abrem teclados diferentes.',
        hint: 'Se mais de um nível puder ser marcado ao mesmo tempo, os botões de opção não estão com o mesmo `name`.',
      },
    ],
    mistakes: [
      {
        title: '`type="number"` para códigos',
        description:
          'CEP, CPF e número de cartão não são quantidades: podem começar com zero, têm tamanho fixo e não devem ter setas. Use `type="text"` com `inputmode="numeric"`.',
      },
      {
        title: 'Botões de opção com `name` diferentes',
        description:
          'Cada `name` forma um grupo. Com nomes diferentes, todas as opções podem ser marcadas ao mesmo tempo.',
      },
      {
        title: 'Opções sem `value`',
        description:
          'Sem `value`, uma caixa de marcação é enviada como `on`, e não é possível saber qual opção foi escolhida.',
      },
      {
        title: 'Grupo de opções sem `legend`',
        description:
          'Sem a pergunta associada ao grupo, o leitor de tela anuncia apenas os rótulos das opções, como "Sim" e "Não", sem contexto.',
      },
    ],
    reflection: [
      {
        question:
          'Por que escolher o tipo de campo é uma decisão sobre dados, e não sobre aparência?',
        answer:
          'Porque o tipo define o que o dado é: um e-mail, uma quantidade, uma data. A partir disso, o navegador escolhe o teclado, oferece o preenchimento automático e confere o formato. Um tipo errado, como `number` para CEP, pode até alterar o valor enviado, removendo zeros à esquerda.',
      },
      {
        question:
          'Uma pergunta com duas respostas, "Sim" ou "Não", pode ser uma única caixa de marcação?',
        answer:
          'Pode, quando a pergunta é uma afirmação a confirmar, como "Quero receber a agenda por e-mail": marcada significa sim. Se "não responder" for diferente de "não", ou se as duas respostas precisarem ficar explícitas, use dois botões de opção.',
      },
    ],
    summary: [
      'O tipo de `input` (email, tel, number, date, password) adapta o teclado, o preenchimento e a validação.',
      '`number` é para quantidades; códigos numéricos usam `text` com `inputmode="numeric"`.',
      '`checkbox` permite várias escolhas; `radio`, exatamente uma, agrupada pelo mesmo `name`.',
      '`fieldset` e `legend` associam a pergunta a um grupo de opções.',
      '`select` serve para muitas opções e `textarea`, para textos longos.',
    ],
    glossary: [
      {
        term: 'Caixa de marcação',
        definition: 'Controle `checkbox`, que permite marcar várias opções.',
      },
      {
        term: 'Botão de opção',
        definition: 'Controle `radio`, que permite escolher uma opção do grupo.',
      },
      { term: '`fieldset`', definition: 'Elemento que agrupa campos relacionados.' },
      { term: '`legend`', definition: 'Título do grupo de campos de um `fieldset`.' },
      { term: '`select`', definition: 'Lista de opções recolhida, com elementos `option`.' },
      { term: '`textarea`', definition: 'Campo de texto com várias linhas.' },
    ],
    nextStep:
      'Os campos agora pedem o tipo certo de dado, mas nada impede o envio de um formulário vazio ou com valores impossíveis. A próxima aula usa a validação nativa do navegador para exigir e conferir os dados antes do envio.',
    selfCheck: [
      {
        question: 'Qual controle usar para "Selecione até três assuntos de interesse"?',
        answer: 'Caixas de marcação, porque várias opções podem ser marcadas.',
      },
      {
        question: 'Qual `type` usar para a quantidade de pessoas em uma reserva?',
        answer: '`number`, porque é uma quantidade, de preferência com `min` e `max`.',
      },
      {
        question: 'O que faz os botões de opção formarem um grupo?',
        answer: 'O mesmo valor no atributo `name`.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: '<input>: The HTML Input element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/input`,
      },
      {
        title: '<fieldset>: The Field Set element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/fieldset`,
      },
      {
        title: 'Learn Forms',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/forms',
      },
    ],
  },

  'validacao-nativa-de-formularios': {
    introduction: [
      'Um formulário de inscrição enviado sem e-mail, ou com 200 ingressos quando o limite é 4, gera trabalho para todo mundo: a pessoa só descobre o erro depois, e o sistema recebe dados inúteis. O HTML permite declarar **regras** em cada campo, e o próprio navegador confere essas regras antes de enviar.',
      'Nesta aula você vai aplicar os atributos de validação nativa, interpretar o comportamento do navegador quando uma regra falha e explicar os limites dessa validação.',
    ],
    objectives: [
      'Aplicar `required`, `min`, `max`, `minlength`, `maxlength` e `pattern` aos campos',
      'Prever o comportamento do navegador ao enviar um formulário que viola uma regra',
      'Escrever instruções visíveis que informem as regras antes do preenchimento',
      'Explicar por que a validação no navegador não substitui a validação no servidor',
    ],
    priorKnowledge: [
      'Construir formulários com rótulos e `name` (aula 5.1).',
      'Escolher tipos de campo (aula 5.2).',
    ],
    body: [
      { type: 'heading', text: 'Regras declaradas no HTML' },
      {
        type: 'code',
        sample: html(`
          <form action="/inscricoes" method="post">
            <label for="nome">Nome completo (obrigatório)</label>
            <input type="text" id="nome" name="nome" required minlength="3">

            <label for="email">E-mail (obrigatório)</label>
            <input type="email" id="email" name="email" required>

            <label for="ingressos">Ingressos (de 1 a 4)</label>
            <input type="number" id="ingressos" name="ingressos" min="1" max="4" value="1">

            <label for="cep">CEP (8 dígitos, sem traço)</label>
            <input type="text" id="cep" name="cep" inputmode="numeric" pattern="[0-9]{8}">

            <button type="submit">Enviar inscrição</button>
          </form>
        `),
        explanation: [
          '`required`: o campo não pode ficar vazio. É um atributo booleano.',
          '`minlength` e `maxlength`: tamanho mínimo e máximo de um texto.',
          '`min` e `max`: menor e maior valor de um número ou de uma data.',
          '`type="email"` já confere se o texto tem o formato de um e-mail.',
          '`pattern`: uma **expressão regular** que o valor inteiro deve atender. `[0-9]{8}` significa "exatamente oito dígitos".',
        ],
      },
      { type: 'heading', text: 'O que o navegador faz' },
      {
        type: 'paragraph',
        text: 'Ao clicar em enviar, o navegador confere cada campo. Se algum violar uma regra, o envio é **cancelado**, o foco vai para o primeiro campo inválido e uma mensagem aparece junto a ele, como "Preencha este campo" ou "O valor deve ser menor ou igual a 4". O texto da mensagem é definido pelo navegador e pelo idioma do sistema.',
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Informe as regras antes do erro',
        text: 'A mensagem do navegador aparece só depois da tentativa de envio. Escreva as regras no rótulo ou em um texto junto ao campo, como "(obrigatório)" ou "(8 dígitos, sem traço)", para que a pessoa preencha certo na primeira vez. Isso é especialmente importante com `pattern`, cuja mensagem padrão costuma ser apenas "Use o formato solicitado".',
      },
      { type: 'heading', text: 'Os limites da validação nativa' },
      {
        type: 'list',
        items: [
          '**Ela é uma ajuda, não uma proteção.** Qualquer pessoa pode remover os atributos pelas ferramentas do desenvolvedor ou enviar dados sem usar o formulário. O servidor **sempre** precisa conferir os dados de novo.',
          '**Ela não confere relações entre campos**, como "a confirmação de e-mail deve ser igual ao e-mail". Isso exige JavaScript, tema do JavaScript Básico, módulo 5.',
          '**As mensagens são genéricas.** Personalizá-las também exige JavaScript.',
          '**`novalidate` no `form` desliga a validação nativa.** É usado quando a página faz toda a validação com JavaScript.',
        ],
      },
      {
        type: 'example',
        title: 'Um padrão para placas de carro no formato Mercosul',
        text: 'O `pattern` descreve três letras, um dígito, uma letra ou dígito e mais dois dígitos.',
        sample: html(`
          <label for="placa">Placa (ex.: ABC1D23)</label>
          <input type="text" id="placa" name="placa" required pattern="[A-Z]{3}[0-9][A-Z0-9][0-9]{2}">
        `),
        explanation: [
          '`[A-Z]{3}`: três letras maiúsculas. `[0-9]`: um dígito. `[A-Z0-9]`: uma letra ou um dígito. `[0-9]{2}`: dois dígitos.',
          'O exemplo no rótulo mostra o formato esperado. Expressões regulares são estudadas com mais profundidade nos cursos de JavaScript; aqui, basta saber ler e adaptar padrões simples.',
        ],
      },
      {
        type: 'comparison',
        title: 'O campo de quantidade de ingressos',
        text: 'Cada pessoa pode comprar de 1 a 4 ingressos.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <label for="qtd">Quantidade</label>
              <input type="text" id="qtd" name="qtd">
            `),
            comment:
              'Qualquer texto é aceito, inclusive "muitos", "0" ou "200". O erro só é descoberto depois do envio, se for descoberto.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <label for="qtd">Quantidade</label>
              <input type="number" id="qtd" name="qtd" required min="1" max="4">
            `),
            comment:
              'O navegador exige um número entre 1 e 4. Mas a regra só é conhecida quando a pessoa erra e lê a mensagem.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <label for="qtd">Quantidade de ingressos (de 1 a 4)</label>
              <input type="number" id="qtd" name="qtd" required min="1" max="4" value="1">
            `),
            comment:
              'A regra está no rótulo, o valor inicial é válido e o navegador confere os limites. O servidor ainda deve conferir de novo ao receber.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Validando a inscrição na oficina',
        steps: [
          'Retome o formulário da aula 5.2. Torne obrigatórios o nome (com pelo menos 3 caracteres), o e-mail e o nível.',
          'Limite a data de nascimento com `max` para impedir datas futuras (use a data de hoje no formato `AAAA-MM-DD`).',
          'Acrescente o CEP com `pattern="[0-9]{8}"` e informe a regra no rótulo.',
          'Tente enviar o formulário vazio, depois com um e-mail sem `@` e, por fim, com um CEP de 7 dígitos. Anote a mensagem de cada tentativa.',
          'Pelas ferramentas do desenvolvedor, remova o `required` do nome e envie de novo.',
        ],
        expected:
          'Cada tentativa inválida é bloqueada, com o foco no primeiro campo com problema e uma mensagem do navegador. Em um grupo de botões de opção, basta um `required` em uma das opções para exigir a escolha. Ao remover o `required` pelas ferramentas, o envio acontece: a validação no navegador pode ser contornada.',
        hint: 'Se o CEP de 7 dígitos for aceito, confira se o `pattern` está no campo certo e se não há espaços dentro do valor do atributo.',
      },
    ],
    mistakes: [
      {
        title: 'Confiar apenas na validação do navegador',
        description:
          'Ela melhora a experiência, mas pode ser contornada. Dados que chegam ao servidor sempre precisam ser conferidos lá.',
      },
      {
        title: 'Regras escondidas',
        description:
          'Um `pattern` sem explicação no rótulo obriga a pessoa a adivinhar o formato por tentativa e erro.',
      },
      {
        title: '`pattern` em campos de e-mail ou número',
        description:
          '`type="email"` e `min`/`max` já conferem o formato e os limites. Expressões regulares próprias para e-mail costumam recusar endereços válidos.',
      },
    ],
    reflection: [
      {
        question: 'Se a validação nativa pode ser contornada, por que usá-la?',
        answer:
          'Porque ela atende a quem preenche de boa-fé, que é a maioria: os erros são apontados na hora, no campo certo, sem esperar a resposta do servidor. A segurança e a integridade dos dados continuam sendo responsabilidade do servidor.',
      },
      {
        question:
          'Por que é melhor escrever "(8 dígitos, sem traço)" no rótulo do que depender da mensagem de erro?',
        answer:
          'Porque a instrução prévia evita o erro, em vez de apenas avisá-lo depois. Além disso, a mensagem padrão para `pattern` não diz qual é o formato esperado.',
      },
    ],
    summary: [
      '`required`, `minlength`, `maxlength`, `min`, `max`, `pattern` e o próprio `type` declaram regras.',
      'O navegador bloqueia o envio, foca o primeiro campo inválido e mostra uma mensagem.',
      'Informe as regras no rótulo antes do preenchimento.',
      'A validação no navegador pode ser contornada; o servidor deve validar sempre.',
      'Relações entre campos e mensagens personalizadas exigem JavaScript.',
    ],
    glossary: [
      {
        term: 'Validação nativa',
        definition: 'Conferência das regras dos campos feita pelo navegador antes do envio.',
      },
      { term: '`required`', definition: 'Atributo que torna o campo obrigatório.' },
      {
        term: '`pattern`',
        definition: 'Atributo com uma expressão regular que o valor deve atender.',
      },
      {
        term: 'Expressão regular',
        definition: 'Notação que descreve padrões de texto, como "oito dígitos".',
      },
      {
        term: 'Validação no servidor',
        definition: 'Conferência dos dados pelo programa que os recebe; indispensável.',
      },
    ],
    nextStep:
      'O formulário está pronto, mas ainda é um fragmento solto. A próxima aula mostra como estruturar a página inteira com elementos semânticos (cabeçalho, navegação, conteúdo principal e rodapé) para que o formulário e o restante do conteúdo tenham contexto.',
    selfCheck: [
      {
        question: 'Qual atributo exige que um texto tenha no mínimo 10 caracteres?',
        answer: '`minlength="10"`.',
      },
      {
        question: 'O que o navegador faz quando um campo `required` está vazio no envio?',
        answer: 'Cancela o envio, coloca o foco no campo e mostra uma mensagem.',
      },
      {
        question: 'Por que o servidor precisa validar os dados mesmo com a validação nativa?',
        answer:
          'Porque ela pode ser desligada ou contornada, e os dados podem ser enviados sem o formulário.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Client-side form validation',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Extensions/Forms/Form_validation`,
      },
      {
        title: 'HTML attribute: pattern',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Attributes/pattern`,
      },
      {
        title: 'Forms Tutorial — Form Instructions',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/forms/instructions/',
      },
    ],
  },
};
