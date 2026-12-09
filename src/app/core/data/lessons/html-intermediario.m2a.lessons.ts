import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Intermediário — Módulo 2: Formulários e validação nativa (aulas 2.1 a 2.3)
// Parte do que o HTML Básico (aulas 5.1 a 5.3) já ensinou: aqui o foco é o
// que acontece no envio, a acessibilidade dos grupos e a escolha fina dos campos.

export const MODULE_2A: CourseLessonContent = {
  'anatomia-de-um-formulario-form-action-e-method': {
    introduction: [
      'No HTML Básico (aula 5.1) você construiu formulários com `form`, `label`, `input` e `button` e viu que `get` coloca os dados no endereço e `post` os envia no corpo da requisição. Isso basta para formulários simples, mas não explica problemas reais: por que um campo não chega ao servidor, por que acentos aparecem como `%C3%A9`, por que um arquivo enviado chega vazio ou por que um botão fora do `form` não envia nada.',
      'Nesta aula você vai acompanhar o caminho dos dados desde o clique até a requisição: como o navegador escolhe quais campos enviar, como os valores são codificados, o papel de `enctype` e como conferir tudo na aba Rede (Network) do DevTools.',
    ],
    objectives: [
      'Prever quais campos de um formulário são enviados e com que nomes',
      'Explicar como os dados são codificados em requisições `get` e `post`',
      'Escolher o `enctype` adequado para formulários com envio de arquivos',
      'Inspecionar o envio de um formulário na aba Rede do DevTools',
      'Associar campos e botões a um formulário com o atributo `form`',
    ],
    priorKnowledge: [
      'Formulários com `form`, `label`, `input` e `button` e a diferença entre `get` e `post` (HTML Básico, aula 5.1).',
      'Tipos de campo e controles de seleção (HTML Básico, aula 5.2).',
    ],
    body: [
      { type: 'heading', text: 'Quais campos são enviados' },
      {
        type: 'paragraph',
        text: 'Ao enviar, o navegador percorre os controles do formulário e monta o **conjunto de dados do formulário**: uma lista ordenada de pares `nome=valor`. Nem todo campo visível entra nessa lista. As regras abaixo explicam a maioria dos "campos que somem".',
      },
      {
        type: 'list',
        items: [
          'Campos sem `name` **não entram**.',
          'Campos com `disabled` não entram (e não podem ser editados). Use `readonly` quando o valor deve ser enviado, mas não alterado.',
          '`checkbox` e `radio` só entram quando **marcados**. Uma caixa desmarcada não envia "falso": simplesmente não aparece.',
          'Caixas marcadas sem `value` enviam o valor `on`. Declare sempre o `value` que o servidor espera.',
          'Vários campos com o mesmo `name` (como caixas de marcação de interesses) geram vários pares com o mesmo nome: `tema=html&tema=css`.',
          'Só o botão usado no envio entra no conjunto, e apenas se tiver `name`. Isso permite distinguir dois botões: "Salvar rascunho" e "Publicar".',
        ],
      },
      {
        type: 'code',
        sample: html(`
          <form action="/inscricao" method="get">
            <label for="nome">Nome</label>
            <input id="nome" name="nome" value="Ana Lúcia">

            <label for="cidade">Cidade</label>
            <input id="cidade" value="Recife">

            <label for="codigo">Código da turma</label>
            <input id="codigo" name="turma" value="T-12" readonly>

            <input type="checkbox" id="aviso" name="avisos" value="sim">
            <label for="aviso">Quero receber avisos</label>

            <button type="submit" name="acao" value="enviar">Enviar</button>
          </form>
        `),
        explanation: [
          '`cidade` não tem `name`: não é enviada, embora apareça preenchida.',
          'O campo `codigo` é enviado como `turma`: o que importa é o `name`, não o `id`.',
          '`readonly` envia o valor; com `disabled`, `turma` não seria enviada.',
          'Com a caixa desmarcada, `avisos` não aparece. O botão envia `acao=enviar`.',
        ],
      },
      {
        type: 'example',
        title: 'O endereço gerado',
        text: 'Com a caixa desmarcada, o envio produz o endereço abaixo. Repare na codificação: o espaço virou `+` e o "ú" virou `%C3%BA`, os bytes do caractere em UTF-8.',
        sample: text(`/inscricao?nome=Ana+L%C3%BAcia&turma=T-12&acao=enviar`),
        explanation: [
          'Esse formato se chama `application/x-www-form-urlencoded`. Letras sem acento, números e alguns sinais ficam como estão; o restante é convertido em `%` seguido do código do byte.',
          'O servidor decodifica os valores. Você só precisa reconhecer a codificação ao ler endereços e requisições.',
        ],
      },
      { type: 'heading', text: '`get` e `post` por dentro' },
      {
        type: 'paragraph',
        text: 'Com `get`, o conjunto de dados vira a **string de consulta** do endereço, depois do `?`. Com `post`, o navegador envia o mesmo texto no **corpo** da requisição, com o cabeçalho `Content-Type: application/x-www-form-urlencoded`. O conteúdo é igual; muda onde ele viaja. Por isso a escolha não é sobre "segurança", e sim sobre o **efeito** da ação: `get` para consultar (buscar, filtrar, paginar), `post` para criar ou alterar algo.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Dados no endereço ficam registrados',
        text: 'Endereços aparecem no histórico, em favoritos, em registros de servidores e no cabeçalho `Referer` enviado a outros sites. Nunca use `get` para senhas, documentos ou dados pessoais.',
      },
      { type: 'heading', text: '`enctype`: como o corpo é montado' },
      {
        type: 'list',
        items: [
          '`application/x-www-form-urlencoded` (padrão): pares `nome=valor` codificados, como no endereço.',
          '`multipart/form-data`: cada campo vai em uma parte separada do corpo. É **obrigatório** para enviar arquivos com `input type="file"`; sem ele, o servidor recebe apenas o nome do arquivo.',
          '`text/plain`: texto sem codificação, usado apenas para depuração. Evite.',
        ],
      },
      {
        type: 'code',
        sample: html(`
          <form action="/curriculos" method="post" enctype="multipart/form-data">
            <label for="arquivo">Currículo em PDF</label>
            <input type="file" id="arquivo" name="curriculo" accept="application/pdf">
            <button type="submit">Enviar currículo</button>
          </form>
        `),
        explanation: [
          'Arquivos exigem `method="post"` e `enctype="multipart/form-data"`.',
          '`accept` filtra a janela de escolha de arquivos, mas não impede outros tipos: o servidor sempre precisa conferir o arquivo recebido.',
        ],
      },
      { type: 'heading', text: 'Campos fora do `form`: o atributo `form`' },
      {
        type: 'paragraph',
        text: 'Às vezes o layout separa um campo do seu formulário, como um botão de envio fixo no rodapé da página. O atributo `form`, com o `id` do formulário, associa o controle ao formulário mesmo fora dele. Use com moderação: o código fica mais difícil de acompanhar.',
      },
      {
        type: 'code',
        sample: html(`
          <form id="pedido" action="/pedidos" method="post">
            <label for="qtd">Quantidade</label>
            <input type="number" id="qtd" name="quantidade" min="1" value="1">
          </form>

          <footer>
            <button type="submit" form="pedido">Finalizar pedido</button>
          </footer>
        `),
      },
      { type: 'heading', text: 'Investigando o envio no DevTools' },
      {
        type: 'paragraph',
        text: 'A aba **Rede** (Network) mostra cada requisição feita pela página. Ao enviar um formulário, selecione a requisição e abra a guia **Payload** (no Chrome) ou **Requisição** (no Firefox): ela lista exatamente os pares enviados. Marque "Preserve log" (preservar registro) antes de enviar, porque a página muda depois do envio e a lista seria apagada.',
      },
      {
        type: 'comparison',
        title: 'Um formulário de filtros de cursos',
        text: 'Os filtros de uma página de cursos devem gerar um endereço que possa ser salvo e compartilhado.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <form action="/cursos" method="post">
                <input type="checkbox" id="html" name="area">
                <label for="html">HTML</label>
                <input type="checkbox" id="css" name="area">
                <label for="css">CSS</label>
                <button type="submit">Filtrar</button>
              </form>
            `),
            comment:
              '`post` impede salvar e compartilhar o resultado, e recarregar a página pede reenvio dos dados. Sem `value`, as duas caixas enviam `area=on`: o servidor não sabe qual foi marcada.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <form action="/cursos" method="get">
                <input type="checkbox" id="html" name="area" value="html">
                <label for="html">HTML</label>
                <input type="checkbox" id="css" name="area" value="css">
                <label for="css">CSS</label>
                <button type="submit">Filtrar</button>
              </form>
            `),
            comment:
              'Com `get` e valores distintos, o endereço fica `/cursos?area=html&area=css`, que pode ser salvo. Falta indicar que as caixas formam um grupo.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <form action="/cursos" method="get">
                <fieldset>
                  <legend>Área</legend>
                  <input type="checkbox" id="html" name="area" value="html">
                  <label for="html">HTML</label>
                  <input type="checkbox" id="css" name="area" value="css">
                  <label for="css">CSS</label>
                </fieldset>
                <button type="submit">Filtrar cursos</button>
              </form>
            `),
            comment:
              'O grupo tem nome ("Área"), anunciado junto com cada opção, e o botão descreve a ação. O endereço gerado é o mesmo da versão correta.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Lendo os dados enviados',
        text: 'Faça esta prática em um arquivo no seu computador: o laboratório da plataforma simula o envio e não chega a gerar a requisição.',
        steps: [
          'Crie um formulário com `method="get"` e `action="resultado.html"` contendo: um campo de nome, um campo sem `name`, um campo `disabled` com valor, um campo `readonly` com valor e duas caixas de marcação com o mesmo `name` e `value` diferentes.',
          'Antes de enviar, anote quais pares você espera ver no endereço.',
          'Envie com uma caixa marcada e compare o endereço com a sua previsão. Escreva um nome com acento e espaço e observe a codificação.',
          'Troque para `method="post"`, abra a aba Rede com "Preserve log" marcado, envie de novo e localize os mesmos pares na guia Payload.',
        ],
        sample: html(`
          <form action="resultado.html" method="get">
            <label for="nome">Nome</label>
            <input id="nome" name="nome">
            <!-- acrescente os demais campos aqui -->
            <button type="submit">Enviar</button>
          </form>
        `),
        expected:
          'O endereço contém `nome`, o campo `readonly` e apenas as caixas marcadas; o campo sem `name` e o `disabled` não aparecem. Acentos e espaços aparecem codificados. Com `post`, o endereço fica sem dados, e os mesmos pares aparecem no Payload da requisição.',
        hint: 'O arquivo `resultado.html` não precisa existir: o navegador mostra erro, mas o endereço com os dados aparece na barra.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `disabled` para "travar" um valor que deve ser enviado',
        description:
          'Campos desativados não são enviados. Para exibir um valor fixo que precisa chegar ao servidor, use `readonly`.',
      },
      {
        title: 'Esperar "falso" de uma caixa desmarcada',
        description:
          'Caixas desmarcadas não enviam nada. O servidor deve tratar a ausência do nome como "não marcado".',
      },
      {
        title: 'Enviar arquivos sem `multipart/form-data`',
        description:
          'Com o `enctype` padrão, o corpo traz apenas o nome do arquivo, e o conteúdo se perde.',
      },
      {
        title: 'Confundir `id` com `name`',
        description:
          '`id` identifica o elemento na página (rótulo, CSS, JavaScript); `name` é o nome do dado enviado. Os dois costumam ter o mesmo valor, mas cumprem papéis diferentes.',
      },
    ],
    reflection: [
      {
        question:
          'Um formulário de busca usa `post`. Que problemas o usuário encontra ao tentar compartilhar ou recarregar o resultado?',
        answer:
          'O endereço não contém a busca, então o link compartilhado abre a página sem resultados, e favoritos não guardam a consulta. Ao recarregar, o navegador pergunta se deve reenviar os dados. Buscas não alteram nada no servidor e por isso devem usar `get`.',
      },
      {
        question: 'Por que `post` não torna o envio de uma senha seguro?',
        answer:
          '`post` só tira os dados do endereço. Na rede, o corpo da requisição viaja tão exposto quanto o endereço se a conexão não for criptografada. Quem protege os dados no caminho é o HTTPS.',
      },
    ],
    summary: [
      'Só são enviados campos com `name`, não desativados e, no caso de caixas e opções, marcados.',
      'Os dados viram pares `nome=valor` codificados: no endereço com `get`, no corpo com `post`.',
      '`get` serve para consultas; `post`, para ações que criam ou alteram dados.',
      'Envio de arquivos exige `post` e `enctype="multipart/form-data"`.',
      'A aba Rede do DevTools mostra exatamente o que foi enviado.',
    ],
    glossary: [
      {
        term: 'Conjunto de dados do formulário',
        definition:
          'Lista de pares `nome=valor` que o navegador monta a partir dos controles no envio.',
      },
      {
        term: 'String de consulta',
        definition: 'Parte do endereço depois de `?`, com pares `nome=valor` separados por `&`.',
      },
      {
        term: 'Codificação por cento',
        definition:
          'Representação de caracteres especiais como `%` seguido do código do byte, por exemplo `%C3%BA` para "ú".',
      },
      {
        term: '`enctype`',
        definition:
          'Atributo do `form` que define como o corpo de uma requisição `post` é montado.',
      },
      {
        term: '`readonly`',
        definition: 'Atributo que impede a edição de um campo, mas mantém seu valor no envio.',
      },
    ],
    nextStep:
      'Você sabe o que o formulário envia. A próxima aula trata de como ele é compreendido por quem preenche: rótulos, instruções e grupos de campos com `fieldset` e `legend`.',
    selfCheck: [
      {
        question:
          'Um formulário `get` tem `<input name="q" value="css grid">` e uma caixa `name="novo"` desmarcada. Qual é a string de consulta?',
        answer: '`?q=css+grid`. A caixa desmarcada não é enviada.',
      },
      {
        question: 'Que atributos um formulário precisa para enviar um arquivo?',
        answer:
          '`method="post"` e `enctype="multipart/form-data"`, além do `name` no campo de arquivo.',
      },
      {
        question: 'Como enviar um formulário com um botão que fica fora dele?',
        answer: 'Dando um `id` ao formulário e usando `form="esse-id"` no botão.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Sending form data',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data`,
      },
      {
        title: '<form>: The Form element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/form`,
      },
      {
        title: 'POST request method',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTTP/Reference/Methods/POST`,
      },
    ],
  },

  'rotulos-fieldset-e-legend': {
    introduction: [
      'Um formulário acessível não depende só de cada campo ter um rótulo, regra vista no HTML Básico. Pessoas que usam leitor de tela ouvem o formulário campo a campo, sem ver a página inteira: precisam saber a que grupo uma opção pertence, quais regras um campo tem e quais são obrigatórios, **no momento em que chegam ao campo**.',
      'Nesta aula você vai aprofundar a associação de rótulos, ligar instruções aos campos com `aria-describedby`, indicar campos obrigatórios de forma clara e agrupar campos relacionados com `fieldset` e `legend`, inclusive para desativar uma seção inteira.',
    ],
    objectives: [
      'Associar rótulos e instruções a cada campo de forma que sejam anunciados juntos',
      'Usar `aria-describedby` para ligar regras de preenchimento a um campo',
      'Agrupar campos relacionados com `fieldset` e `legend`',
      'Marcar campos obrigatórios de forma visível e compreensível',
      'Avaliar um formulário pela experiência de quem o percorre com o teclado',
    ],
    priorKnowledge: [
      'Associação de rótulos com `for` e `id` e o papel do `placeholder` (HTML Básico, aula 5.1).',
      'Agrupamento de opções com `fieldset` e `legend` (HTML Básico, aula 5.2).',
      'O que o formulário envia (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'O nome acessível de um campo' },
      {
        type: 'paragraph',
        text: 'Cada campo tem um **nome acessível**: o texto que o leitor de tela anuncia ao chegar nele. Para campos de formulário, esse nome vem do `label` associado. Quando não há rótulo, alguns leitores recorrem ao `placeholder` ou ao `title`, e outros não anunciam nada. Por isso o rótulo visível e associado é a regra: ele funciona para todos.',
      },
      {
        type: 'paragraph',
        text: 'Um campo pode ter **mais de um** rótulo associado (todos são lidos), mas cada rótulo aponta para um único campo. Um texto de rótulo deve ser curto e identificar o dado ("Data de nascimento"); regras e exemplos ficam em uma **instrução** separada.',
      },
      { type: 'heading', text: 'Instruções ligadas ao campo' },
      {
        type: 'paragraph',
        text: 'Texto solto perto do campo é visto por quem enxerga, mas o leitor de tela, ao entrar no campo, anuncia só o rótulo. O atributo `aria-describedby` recebe o `id` de um ou mais elementos e faz o conteúdo deles ser anunciado como **descrição** do campo, logo depois do rótulo.',
      },
      {
        type: 'code',
        sample: html(`
          <label for="senha">Senha</label>
          <p id="senha-regras" class="instrucao">
            Mínimo de 8 caracteres, com pelo menos um número.
          </p>
          <input type="password" id="senha" name="senha"
                 aria-describedby="senha-regras" minlength="8" required>
        `),
        explanation: [
          'Ao entrar no campo, o leitor anuncia algo como "Senha, campo de senha, obrigatório. Mínimo de 8 caracteres, com pelo menos um número."',
          'A instrução vem **antes** do campo no código: quem lê a página na ordem também a encontra antes de digitar.',
          'Vários `id` podem ser indicados, separados por espaço: `aria-describedby="senha-regras senha-erro"`. As mensagens de erro, tratadas no JavaScript Básico (aula 5.5), usam o mesmo mecanismo.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'ARIA complementa, não substitui',
        text: '`aria-describedby` não cria rótulo nem comportamento: apenas liga textos já visíveis. A primeira regra do uso de ARIA é preferir o elemento HTML nativo sempre que ele existir; o curso HTML Avançado trata ARIA em profundidade.',
      },
      { type: 'heading', text: 'Campos obrigatórios' },
      {
        type: 'list',
        items: [
          'Marque o campo com `required`: o navegador impede o envio vazio e informa a obrigatoriedade às tecnologias assistivas.',
          'Mostre a obrigatoriedade no rótulo, em texto: "Nome (obrigatório)". Um asterisco sozinho pode não ser anunciado nem compreendido.',
          'Se usar asterisco, explique-o uma vez no início do formulário ("Campos com * são obrigatórios") e esconda o símbolo dos leitores com `aria-hidden="true"`, porque `required` já informa.',
          'Quando quase todos os campos são obrigatórios, é mais claro marcar os **opcionais**: "Telefone (opcional)".',
        ],
      },
      { type: 'heading', text: '`fieldset` e `legend` além das opções' },
      {
        type: 'paragraph',
        text: 'No básico, `fieldset` agrupou botões de opção. O mesmo vale para qualquer conjunto de campos que só faz sentido junto: endereço, dados de pagamento, data dividida em dia, mês e ano. A `legend` é anunciada ao entrar no grupo (em alguns leitores, junto de cada campo), então deve ser curta: "Endereço de entrega", e não um parágrafo.',
      },
      {
        type: 'code',
        sample: html(`
          <fieldset>
            <legend>Endereço de entrega</legend>

            <label for="cep">CEP</label>
            <input id="cep" name="cep" autocomplete="postal-code" inputmode="numeric">

            <label for="rua">Rua e número</label>
            <input id="rua" name="rua" autocomplete="street-address">
          </fieldset>

          <fieldset disabled>
            <legend>Endereço de cobrança (igual ao de entrega)</legend>
            <label for="cep-cobranca">CEP</label>
            <input id="cep-cobranca" name="cep_cobranca">
          </fieldset>
        `),
        explanation: [
          '`fieldset disabled` desativa **todos** os campos do grupo de uma vez. Eles deixam de receber foco e não são enviados.',
          'Grupos aninhados são permitidos, mas raramente necessários: mais de dois níveis tornam o anúncio confuso.',
        ],
      },
      {
        type: 'comparison',
        title: 'Escolha do turno de uma inscrição',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p>Turno *</p>
              <input type="radio" name="turno" value="manha"> Manhã
              <input type="radio" name="turno" value="noite"> Noite
            `),
            comment:
              'As opções não têm rótulo associado, e a pergunta "Turno" não está ligada ao grupo: o leitor anuncia "botão de opção, 1 de 2" sem dizer o que está sendo escolhido. O asterisco não é explicado.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <fieldset>
                <legend>Turno</legend>
                <input type="radio" id="manha" name="turno" value="manha" required>
                <label for="manha">Manhã</label>
                <input type="radio" id="noite" name="turno" value="noite">
                <label for="noite">Noite</label>
              </fieldset>
            `),
            comment:
              'O grupo tem nome, cada opção tem rótulo e `required` em uma opção torna o grupo obrigatório. Quem enxerga, porém, não sabe que a escolha é obrigatória.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <fieldset aria-describedby="turno-info">
                <legend>Turno (obrigatório)</legend>
                <p id="turno-info">As aulas da noite começam às 19h.</p>
                <input type="radio" id="manha" name="turno" value="manha" required>
                <label for="manha">Manhã</label>
                <input type="radio" id="noite" name="turno" value="noite">
                <label for="noite">Noite</label>
              </fieldset>
            `),
            comment:
              'A obrigatoriedade aparece em texto na legenda, e a informação que ajuda a decidir é ligada ao grupo e anunciada ao entrar nele.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Ouvindo o próprio formulário',
        steps: [
          'Monte, no laboratório, um formulário com: nome (obrigatório), e-mail com uma instrução de formato ligada por `aria-describedby` e um grupo "Forma de contato" com três opções.',
          'Percorra o formulário apenas com Tab e Shift+Tab e confira se a ordem do foco segue a ordem visual.',
          'No DevTools, selecione o campo de e-mail e abra o painel **Accessibility** (Acessibilidade): confira o "Name" (nome) e a "Description" (descrição) calculados.',
          'Se tiver um leitor de tela (NVDA no Windows, VoiceOver no macOS ou TalkBack no Android), percorra o formulário e anote o que é anunciado em cada campo.',
        ],
        sample: html(`
          <form>
            <label for="nome">Nome (obrigatório)</label>
            <input id="nome" name="nome" required>
            <!-- continue: e-mail com instrução e o grupo de opções -->
            <button type="submit">Enviar</button>
          </form>
        `),
        expected:
          'O painel de acessibilidade mostra o nome vindo do `label` e a descrição vinda da instrução. Ao entrar em cada opção do grupo, a legenda "Forma de contato" é anunciada.',
        hint: 'Se a descrição aparecer vazia, confira se o `id` da instrução é exatamente o mesmo indicado em `aria-describedby`.',
      },
    ],
    mistakes: [
      {
        title: 'Instrução só visual',
        description:
          'Um texto de regras próximo ao campo, sem `aria-describedby`, não é anunciado ao entrar no campo.',
      },
      {
        title: 'Asterisco sem explicação',
        description:
          'O símbolo sozinho não diz nada a quem não conhece a convenção, e alguns leitores o leem como "asterisco". Escreva "obrigatório" ou explique o símbolo.',
      },
      {
        title: '`legend` longa',
        description:
          'A legenda pode ser repetida a cada campo do grupo. Um parágrafo como legenda torna o preenchimento cansativo; mova os detalhes para uma instrução.',
      },
      {
        title: '`fieldset` para efeito visual',
        description:
          'Usar `fieldset` só para desenhar uma borda cria grupos sem significado, anunciados sem motivo. Para efeito visual, use CSS em uma `div`.',
      },
    ],
    reflection: [
      {
        question: 'Por que a instrução de formato deve vir antes do campo no código, e não depois?',
        answer:
          'Porque quem percorre a página na ordem do código, como no modo de leitura dos leitores de tela, encontra a regra antes de preencher. Com `aria-describedby`, ela também é anunciada ao entrar no campo, mas a ordem natural continua ajudando quem lê sem entrar nos campos.',
      },
      {
        question: 'Quando `fieldset disabled` é melhor do que desativar cada campo?',
        answer:
          'Quando uma seção inteira depende de uma condição, como "endereço de cobrança igual ao de entrega". Um único atributo desativa e reativa todos os campos, sem risco de esquecer algum, e deixa clara a relação entre eles.',
      },
    ],
    summary: [
      'O nome acessível de um campo vem do `label`; regras e exemplos vão em instruções separadas.',
      '`aria-describedby` liga instruções e mensagens ao campo, que passam a ser anunciadas com ele.',
      'Indique a obrigatoriedade com `required` e em texto visível.',
      '`fieldset` e `legend` agrupam campos que só fazem sentido juntos; `fieldset disabled` desativa o grupo inteiro.',
      'O painel Accessibility do DevTools mostra o nome e a descrição calculados de cada campo.',
    ],
    glossary: [
      {
        term: 'Nome acessível',
        definition: 'Texto que identifica um elemento para as tecnologias assistivas.',
      },
      {
        term: 'Descrição acessível',
        definition:
          'Informação complementar anunciada depois do nome, como regras de preenchimento.',
      },
      {
        term: '`aria-describedby`',
        definition:
          'Atributo que liga um elemento ao texto de outros elementos, usado como descrição.',
      },
      {
        term: '`legend`',
        definition: 'Título de um `fieldset`, anunciado ao entrar no grupo de campos.',
      },
    ],
    nextStep:
      'Com rótulos e grupos claros, falta escolher o campo certo para cada dado. A próxima aula aprofunda os campos de texto, e-mail, senha e número, com `autocomplete` e `inputmode`.',
    selfCheck: [
      {
        question: 'Como fazer a instrução `<p id="dica-cpf">` ser anunciada junto do campo de CPF?',
        answer: 'Com `aria-describedby="dica-cpf"` no campo de CPF.',
      },
      {
        question: 'Os campos de um `fieldset disabled` são enviados?',
        answer: 'Não. Ficam desativados e fora do envio, como qualquer campo `disabled`.',
      },
      {
        question: 'Onde o painel Accessibility do DevTools mostra o texto de `aria-describedby`?',
        answer: 'Em "Description" (descrição), logo abaixo de "Name" (nome).',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<fieldset>: The Field Set element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/fieldset`,
      },
      {
        title: 'aria-describedby',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Accessibility/ARIA/Reference/Attributes/aria-describedby`,
      },
      {
        title: 'Forms Tutorial — Grouping Controls',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/forms/grouping/',
      },
      {
        title: 'Forms Tutorial — Form Instructions',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/forms/instructions/',
      },
    ],
  },

  'campos-de-texto-e-mail-senha-e-numero': {
    introduction: [
      'No HTML Básico (aula 5.2) você escolheu o `type` do campo pelo dado: `email`, `tel`, `number`, `date`, `password`. A escolha do tipo é só o começo. Em um formulário de cadastro real, o que mais reduz erros e desistências é o navegador **ajudar** a preencher: oferecer o teclado certo no celular, sugerir dados já salvos e permitir que gerenciadores de senha funcionem.',
      'Nesta aula você vai usar `autocomplete` para identificar cada dado, `inputmode` para escolher o teclado virtual e entender por que alguns dados que parecem números, como CPF e CEP, **não** devem usar `type="number"`.',
    ],
    objectives: [
      'Configurar `autocomplete` com o valor que identifica cada dado pessoal',
      'Escolher entre `type` e `inputmode` para definir o teclado virtual',
      'Justificar por que códigos numéricos não usam `type="number"`',
      'Configurar campos de senha compatíveis com gerenciadores de senhas',
      'Avaliar um formulário quanto ao esforço de preenchimento no celular',
    ],
    priorKnowledge: [
      'Tipos de campo: `email`, `tel`, `number`, `date` e `password` (HTML Básico, aula 5.2).',
      'Rótulos e instruções (aula 2.2).',
    ],
    body: [
      { type: 'heading', text: '`autocomplete`: dizendo ao navegador qual é o dado' },
      {
        type: 'paragraph',
        text: 'O atributo `autocomplete` não liga nem desliga sugestões apenas: ele **identifica** o dado com um valor padronizado. Com `autocomplete="email"`, o navegador sabe que é o e-mail da pessoa e oferece o endereço salvo; com `postal-code`, sugere o CEP. Isso economiza digitação e atende a um critério da WCAG (1.3.5, "Identificar o propósito da entrada").',
      },
      {
        type: 'code',
        sample: html(`
          <label for="nome">Nome completo</label>
          <input id="nome" name="nome" autocomplete="name">

          <label for="email">E-mail</label>
          <input type="email" id="email" name="email" autocomplete="email">

          <label for="tel">Celular</label>
          <input type="tel" id="tel" name="celular" autocomplete="tel">

          <label for="cep">CEP</label>
          <input id="cep" name="cep" autocomplete="postal-code" inputmode="numeric">

          <label for="nasc">Data de nascimento</label>
          <input type="date" id="nasc" name="nascimento" autocomplete="bday">
        `),
        explanation: [
          'Os valores (`name`, `email`, `tel`, `postal-code`, `bday`) são definidos pela especificação do HTML; não invente valores.',
          'Valores mais específicos existem quando o formulário separa os dados: `given-name` (nome) e `family-name` (sobrenome), `address-line1`, `address-level2` (cidade).',
          '`autocomplete="off"` desativa sugestões, mas os navegadores podem ignorá-lo em campos de login. Use-o só para dados que nunca devem ser reaproveitados, como um código de verificação único.',
        ],
      },
      { type: 'heading', text: '`type` ou `inputmode`?' },
      {
        type: 'paragraph',
        text: '`type` muda o **comportamento** do campo: validação, formato do valor e controles (o `number` ganha setas, aceita `min`, `max` e `step` e pode alterar o valor com a roda do mouse). `inputmode` muda **apenas o teclado virtual**, sem validar nem alterar o comportamento. Use o tipo quando o comportamento serve ao dado, e `inputmode` quando só o teclado importa.',
      },
      {
        type: 'list',
        items: [
          '`inputmode="numeric"`: só algarismos. Ideal para CEP, CPF, número do cartão e códigos.',
          '`inputmode="decimal"`: algarismos e separador decimal, para valores como "12,50".',
          '`inputmode="tel"`, `"email"`, `"url"` e `"search"`: teclados com os símbolos de cada caso.',
        ],
      },
      { type: 'heading', text: 'Quando um número não é um número' },
      {
        type: 'paragraph',
        text: '`type="number"` foi feito para **quantidades**: idade, número de pessoas, quantidade de itens. Um CPF, um CEP ou um número de cartão são **códigos** formados por algarismos: ninguém soma CEPs. Com `type="number"`, zeros à esquerda podem sumir, valores grandes viram notação científica em alguns navegadores, as setas permitem "incrementar" um CPF e a roda do mouse altera o valor sem querer. Para códigos, use `type="text"` com `inputmode="numeric"`.',
      },
      {
        type: 'comparison',
        title: 'O campo de CEP',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <label for="cep">CEP</label>
              <input type="number" id="cep" name="cep">
            `),
            comment:
              'O CEP "01310100" pode perder o zero inicial, o campo ganha setas que mudam o valor, e não há sugestão do CEP salvo.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <label for="cep">CEP</label>
              <input type="text" id="cep" name="cep" inputmode="numeric">
            `),
            comment:
              'O valor é guardado como texto, sem perder zeros, e o celular mostra o teclado numérico. Ainda falta ajudar no preenchimento e indicar o formato.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <label for="cep">CEP</label>
              <p id="cep-formato">8 algarismos, com ou sem hífen.</p>
              <input type="text" id="cep" name="cep" inputmode="numeric"
                     autocomplete="postal-code" aria-describedby="cep-formato"
                     pattern="[0-9]{5}-?[0-9]{3}">
            `),
            comment:
              'O navegador sugere o CEP salvo, o formato é informado antes do preenchimento e aceito com ou sem hífen, e o `pattern` (aprofundado na aula 2.6) recusa valores fora do formato.',
          },
        ],
      },
      { type: 'heading', text: 'Senhas e gerenciadores de senhas' },
      {
        type: 'paragraph',
        text: 'Gerenciadores de senhas, embutidos no navegador ou instalados, reconhecem campos de login pelo `autocomplete`. Use `current-password` no login e `new-password` no cadastro e na troca de senha: com `new-password`, o navegador oferece uma senha forte gerada. Com `username` no campo do usuário, ele associa a senha à conta certa.',
      },
      {
        type: 'code',
        sample: html(`
          <form action="/entrar" method="post">
            <label for="usuario">E-mail</label>
            <input type="email" id="usuario" name="usuario" autocomplete="username">

            <label for="senha">Senha</label>
            <input type="password" id="senha" name="senha" autocomplete="current-password">

            <button type="submit">Entrar</button>
          </form>
        `),
        explanation: [
          'Não bloqueie colar (`onpaste`) em campos de senha: impedir a colagem atrapalha justamente quem usa gerenciadores e senhas fortes.',
          'Limites de tamanho muito baixos (`maxlength="8"`) também empurram as pessoas para senhas fracas.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Outros atributos úteis',
        text: '`spellcheck="false"` desliga o corretor em campos como usuário e código; `autocapitalize="none"` evita que o celular comece o e-mail com letra maiúscula (em `type="email"` isso já é o padrão na maioria dos navegadores).',
      },
      {
        type: 'practice',
        title: 'Formulário de cadastro amigável no celular',
        steps: [
          'No laboratório, crie um formulário com nome completo, e-mail, celular, CPF, CEP e senha nova, todos com rótulo.',
          'Defina para cada campo o `type`, o `autocomplete` e, quando fizer sentido, o `inputmode`.',
          'Abra a página no celular (ou use a emulação de dispositivos do DevTools) e verifique o teclado de cada campo.',
          'Escreva, em um comentário no código, por que o CPF não usa `type="number"`.',
        ],
        sample: html(`
          <form action="/cadastro" method="post">
            <label for="nome">Nome completo</label>
            <input id="nome" name="nome">
            <!-- continue com e-mail, celular, CPF, CEP e senha -->
            <button type="submit">Criar conta</button>
          </form>
        `),
        expected:
          'E-mail com `type="email"` e `autocomplete="email"`; celular com `type="tel"` e `autocomplete="tel"`; CPF e CEP com `type="text"` e `inputmode="numeric"`; senha com `type="password"` e `autocomplete="new-password"`. No celular, cada campo abre o teclado adequado.',
        hint: 'A emulação do DevTools não mostra o teclado virtual. Se não tiver um celular, confira os atributos no painel Elements.',
      },
    ],
    mistakes: [
      {
        title: '`type="number"` para códigos',
        description:
          'CPF, CEP, cartão e telefone são sequências de algarismos, não quantidades. Use `type="text"` (ou `tel`) com `inputmode="numeric"`.',
      },
      {
        title: 'Inventar valores de `autocomplete`',
        description:
          'Valores fora da lista da especificação, como `autocomplete="cep"`, são ignorados. Consulte a lista oficial.',
      },
      {
        title: 'Desativar o preenchimento automático "por segurança"',
        description:
          '`autocomplete="off"` em todo o formulário obriga a redigitar dados e não protege nada. Use-o só em casos específicos, como códigos de uso único.',
      },
    ],
    reflection: [
      {
        question:
          'Por que identificar o propósito de cada campo com `autocomplete` é um critério de acessibilidade, e não apenas de conveniência?',
        answer:
          'Porque pessoas com deficiências motoras ou cognitivas têm mais dificuldade de digitar e de lembrar dados. Quando o navegador reconhece o dado, ele preenche por elas, e tecnologias assistivas podem até exibir ícones que explicam cada campo.',
      },
      {
        question: 'Em que situação `type="number"` é a escolha certa?',
        answer:
          'Quando o valor é uma quantidade, em que faz sentido aumentar, diminuir e limitar com `min`, `max` e `step`, como a quantidade de ingressos ou o número de parcelas.',
      },
    ],
    summary: [
      '`autocomplete` identifica o dado com um valor padronizado e permite o preenchimento automático.',
      '`type` define o comportamento e a validação; `inputmode`, apenas o teclado virtual.',
      'Códigos formados por algarismos usam `type="text"` com `inputmode="numeric"`.',
      'Campos de senha usam `current-password` ou `new-password` e não devem bloquear a colagem.',
    ],
    glossary: [
      {
        term: '`autocomplete`',
        definition:
          'Atributo que identifica o tipo de dado do campo para o preenchimento automático.',
      },
      {
        term: '`inputmode`',
        definition: 'Atributo que indica o teclado virtual adequado, sem mudar a validação.',
      },
      {
        term: 'Gerenciador de senhas',
        definition:
          'Ferramenta que gera, guarda e preenche senhas, reconhecendo os campos pelo `autocomplete`.',
      },
      {
        term: 'Código numérico',
        definition:
          'Identificador formado por algarismos, como CPF e CEP, que não representa uma quantidade.',
      },
    ],
    nextStep:
      'A próxima aula volta aos controles de seleção, agora com casos mais elaborados: `datalist` para sugestões, `optgroup` para listas longas e como decidir entre caixas, botões de opção e listas.',
    selfCheck: [
      {
        question: 'Qual `autocomplete` usar no campo de senha de um formulário de cadastro?',
        answer: '`new-password`.',
      },
      {
        question: 'Qual a diferença entre `type="number"` e `inputmode="numeric"`?',
        answer:
          '`type="number"` muda o comportamento e a validação do campo; `inputmode="numeric"` apenas pede o teclado numérico.',
      },
      {
        question: 'Que valor de `autocomplete` identifica o CEP?',
        answer: '`postal-code`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'HTML attribute: autocomplete',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Attributes/autocomplete`,
      },
      {
        title: 'inputmode',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Global_attributes/inputmode`,
      },
      {
        title: 'Understanding Success Criterion 1.3.5: Identify Input Purpose',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html',
      },
    ],
  },
};
