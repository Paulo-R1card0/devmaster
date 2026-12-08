import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

const course = 'html-basico';

export const EXERCISES: readonly Exercise[] = [
  {
    id: 'html-basico-papel-de-cada-linguagem',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'o-papel-do-html-do-css-e-do-javascript',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'facil',
    hints: [
      'Separe o pedido em três partes: o que existe na página, como ela aparece e o que acontece quando alguém interage.',
      'Pergunte, para cada parte: isso é estrutura, apresentação ou comportamento?',
      'Reagir a um clique é comportamento, e só uma das três linguagens executa ações.',
    ],
    title: 'Quem faz o quê na página',
    description:
      'Identificar a responsabilidade de cada linguagem evita escolher a ferramenta errada para um problema.',
    instructions: ['Leia a situação e escolha a divisão de responsabilidades correta.'],
    question:
      'Uma página precisa de um botão "Inscrever-se" azul, com cantos arredondados, que mostre uma mensagem de confirmação quando clicado. Como as tecnologias se dividem?',
    options: [
      {
        id: 'a',
        text: 'Só HTML: o botão, a cor e a mensagem são definidos por tags.',
        feedback:
          'O HTML descreve o que existe na página (o botão), mas não cuida de aparência nem de reagir a cliques.',
      },
      {
        id: 'b',
        text: 'HTML cria o botão, CSS define a cor e os cantos, JavaScript mostra a mensagem ao clicar.',
        feedback: 'Exato: estrutura, apresentação e comportamento, cada um com sua linguagem.',
      },
      {
        id: 'c',
        text: 'CSS cria o botão e mostra a mensagem; HTML define a cor.',
        feedback:
          'O CSS não cria elementos nem responde a eventos, e cor é uma questão de apresentação, não de estrutura.',
      },
      {
        id: 'd',
        text: 'JavaScript faz tudo, e o HTML é dispensável.',
        feedback:
          'Até é possível gerar elementos com JavaScript, mas eles continuam sendo HTML. Começar pelo HTML deixa a página acessível e funcional mesmo antes do script.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'HTML: estrutura e significado (o botão existe e é um botão).',
        'CSS: apresentação (cor, cantos arredondados, espaçamento).',
        'JavaScript: comportamento (reagir ao clique e exibir a mensagem).',
      ],
    },
  },
  {
    id: 'html-basico-primeiro-documento',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'seu-primeiro-arquivo-html',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'facil',
    title: 'Estrutura básica de um documento',
    description:
      'Todo arquivo HTML começa pela mesma estrutura. Escrevê-la de memória é o primeiro passo para criar qualquer página.',
    instructions: [
      'Declare o tipo do documento com `<!DOCTYPE html>`.',
      'Crie o elemento `html` com o idioma português (`lang="pt-BR"`).',
      'No `head`, defina a codificação UTF-8 e um título para a aba.',
      'No `body`, coloque um título principal (`h1`) e um parágrafo de apresentação.',
    ],
    hints: [
      'A codificação é definida por uma tag `meta` com o atributo `charset`.',
      'O texto do `title` aparece na aba do navegador, não na página.',
    ],
    starter: { html: '' },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'doctype',
        kind: 'source',
        file: 'html',
        pattern: '^\\s*<!doctype\\s+html\\s*>',
        flags: 'i',
        description: 'O documento começa com <!DOCTYPE html>',
        hint: 'A declaração precisa ser a primeira linha do arquivo. Sem ela, o navegador usa o modo de compatibilidade e pode exibir a página de forma diferente.',
      },
      {
        id: 'tags-estruturais',
        kind: 'source',
        file: 'html',
        pattern: '^(?=[\\s\\S]*<html[\\s>])(?=[\\s\\S]*<head[\\s>])(?=[\\s\\S]*<body[\\s>])',
        flags: 'i',
        description: 'As tags html, head e body foram escritas',
        hint: 'O navegador cria essas tags sozinho quando faltam, mas escrevê-las deixa a estrutura explícita e facilita a leitura.',
      },
      {
        id: 'idioma',
        kind: 'attribute',
        selector: 'html',
        attribute: 'lang',
        pattern: '^pt',
        flags: 'i',
        description: 'O elemento html declara o idioma português',
        hint: 'Use `<html lang="pt-BR">`. O idioma orienta leitores de tela, tradutores e buscadores.',
      },
      {
        id: 'charset',
        kind: 'attribute',
        selector: 'head meta[charset]',
        attribute: 'charset',
        pattern: '^utf-8$',
        flags: 'i',
        description: 'O head define a codificação UTF-8',
        hint: 'Adicione `<meta charset="UTF-8">` dentro do head, de preferência como primeira linha.',
      },
      {
        id: 'titulo-aba',
        kind: 'text',
        selector: 'head > title',
        pattern: '\\S',
        description: 'O head tem um title com texto',
        hint: 'Crie `<title>` dentro do head com um texto que descreva a página.',
      },
      {
        id: 'h1',
        kind: 'text',
        selector: 'body h1',
        pattern: '\\S',
        description: 'O body tem um título principal (h1)',
        hint: 'O conteúdo visível fica dentro do body. Comece com um `<h1>` que diga do que se trata a página.',
      },
      {
        id: 'paragrafo',
        kind: 'text',
        selector: 'body p',
        pattern: '\\S',
        description: 'O body tem um parágrafo com texto',
        hint: 'Use `<p>` para o texto de apresentação, depois do título.',
      },
    ],
    solution: {
      explanation: [
        'O DOCTYPE vem antes de tudo e ativa o modo padrão do navegador.',
        'O `head` guarda informações sobre a página (codificação, título da aba); o `body`, o que aparece na tela.',
        'A ordem dos elementos e o texto podem variar: o importante é a estrutura.',
      ],
      code: {
        html: c(`
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <title>Minha primeira página</title>
            </head>
            <body>
              <h1>Olá, eu sou a Ana</h1>
              <p>Estou aprendendo HTML no DevMaster.</p>
            </body>
          </html>
        `),
      },
    },
  },
  {
    id: 'html-basico-estrutura-verdadeiro-ou-falso',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'seu-primeiro-arquivo-html',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'facil',
    hints: [
      'Lembre-se da diferença entre o que fica no head (informações sobre a página) e no body (conteúdo visível).',
      'Onde o texto do title aparece de fato quando você abre a página? Olhe a aba do navegador.',
      'O DOCTYPE é uma declaração, não um elemento com abertura e fechamento.',
    ],
    title: 'O que fica onde no documento',
    description:
      'Afirmações comuns sobre a estrutura de um arquivo HTML. Algumas são armadilhas frequentes.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    statements: [
      {
        id: 'title-visivel',
        text: 'O texto do elemento title aparece como um título grande no topo da página.',
        answer: false,
        justification:
          'Falso. O title fica no head e aparece na aba do navegador, nos favoritos e nos resultados de busca. O título visível é o h1.',
        hint: 'Lembre-se de onde o title é escrito e de que o head não é exibido na página.',
      },
      {
        id: 'body-visivel',
        text: 'Tudo o que o visitante vê na página fica dentro do body.',
        answer: true,
        justification:
          'Verdadeiro. O body reúne o conteúdo exibido; o head guarda informações sobre o documento.',
        hint: 'Pense na diferença entre informações sobre a página e o conteúdo da página.',
      },
      {
        id: 'doctype-fechamento',
        text: '<!DOCTYPE html> é uma tag que precisa ser fechada no final do arquivo.',
        answer: false,
        justification:
          'Falso. O DOCTYPE não é um elemento: é uma declaração que informa o tipo do documento e não tem fechamento.',
        hint: 'Reveja se o DOCTYPE é um elemento como os outros.',
      },
      {
        id: 'sem-servidor',
        text: 'Um arquivo .html pode ser aberto diretamente no navegador, sem servidor.',
        answer: true,
        justification:
          'Verdadeiro. O navegador lê o arquivo do computador (endereço file://). Servidores entram em cena para publicar o site.',
        hint: 'Reveja como você abriu seu primeiro arquivo na aula.',
      },
    ],
    solution: {
      explanation: [
        'head: informações sobre a página (title, meta). body: conteúdo visível.',
        'O DOCTYPE é uma declaração única no início do arquivo.',
      ],
    },
  },
  {
    id: 'html-basico-completar-atributos',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'tags-elementos-e-atributos',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'facil',
    title: 'Complete os atributos',
    description:
      'Atributos dão informações extras aos elementos. Links e imagens não funcionam sem os atributos certos.',
    instructions: [
      'Preencha cada lacuna com o nome do atributo correto.',
      'O link deve levar à página sobre.html; a imagem deve indicar o arquivo e ter um texto alternativo.',
    ],
    hints: [
      'Os três atributos têm nomes curtos, de três a quatro letras.',
      'O link precisa de um atributo que diga o destino; a imagem, de um que diga o arquivo de origem.',
      'O texto alternativo usa a abreviação da palavra em inglês para "alternativo".',
    ],
    language: 'html',
    template: c(`
      <a {{endereco}}="sobre.html">Conheça o DevMaster</a>
      <img {{arquivo}}="logo.png" {{alternativo}}="Logotipo do DevMaster">
    `),
    blanks: [
      { id: 'endereco', label: 'Atributo com o endereço do link', size: 6 },
      { id: 'arquivo', label: 'Atributo com o caminho da imagem', size: 6 },
      { id: 'alternativo', label: 'Atributo com o texto alternativo da imagem', size: 6 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'href',
        kind: 'attribute',
        selector: 'a',
        attribute: 'href',
        pattern: 'sobre\\.html$',
        description: 'O link aponta para sobre.html',
        hint: 'O endereço de destino de um link fica no atributo `href` (hypertext reference).',
      },
      {
        id: 'src',
        kind: 'attribute',
        selector: 'img',
        attribute: 'src',
        pattern: 'logo\\.png$',
        description: 'A imagem indica o arquivo logo.png',
        hint: 'O caminho da imagem vai no atributo `src` (source, fonte).',
      },
      {
        id: 'alt',
        kind: 'attribute',
        selector: 'img',
        attribute: 'alt',
        pattern: '\\S',
        description: 'A imagem tem texto alternativo',
        hint: 'O texto que descreve a imagem para quem não a vê fica no atributo `alt`.',
      },
    ],
    solution: {
      explanation: [
        '`href` define o destino do link.',
        '`src` indica o arquivo da imagem e `alt` descreve a imagem para leitores de tela e para quando ela não carrega.',
      ],
      code: {
        html: c(`
          <a href="sobre.html">Conheça o DevMaster</a>
          <img src="logo.png" alt="Logotipo do DevMaster">
        `),
      },
    },
  },
  {
    id: 'html-basico-anatomia-do-elemento',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'tags-elementos-e-atributos',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'facil',
    hints: [
      'Divida o código em partes: o que está entre < e >, o que está dentro da tag de abertura e o conteúdo.',
      'Uma informação extra escrita na tag de abertura, no formato nome="valor", tem um nome específico.',
    ],
    title: 'Tag, elemento ou atributo?',
    description: 'Usar os nomes certos ajuda a entender documentações e mensagens de erro.',
    instructions: ['Observe o código e responda.'],
    question: 'No código abaixo, o que é `href`?',
    code: { language: 'html', code: '<a href="contato.html">Fale conosco</a>' },
    options: [
      {
        id: 'a',
        text: 'Um elemento',
        feedback:
          'O elemento é o conjunto completo: tag de abertura, conteúdo e tag de fechamento.',
      },
      {
        id: 'b',
        text: 'A tag de abertura',
        feedback:
          'A tag de abertura é `<a ...>` inteira. Repare no que vem dentro dela, depois do nome.',
      },
      {
        id: 'c',
        text: 'Um atributo',
        feedback: 'Isso: `href` é um atributo, com o valor "contato.html".',
      },
      {
        id: 'd',
        text: 'O conteúdo do elemento',
        feedback: 'O conteúdo é o que fica entre as tags: "Fale conosco".',
      },
    ],
    correctOptionId: 'c',
    solution: {
      explanation: [
        '`<a href="contato.html">` é a tag de abertura; `</a>` é a de fechamento.',
        '`href="contato.html"` é um atributo (nome e valor) escrito na tag de abertura.',
        'Tudo junto, incluindo o texto "Fale conosco", forma o elemento `a`.',
      ],
    },
  },
  {
    id: 'html-basico-hierarquia-de-titulos',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'titulos-e-hierarquia-de-conteudo',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'facil',
    hints: [
      'Comece pelo esqueleto: um único título principal e, abaixo dele, as duas seções.',
      'Os níveis de título funcionam como um sumário: o número indica a profundidade.',
      'Cada título de seção precisa de texto logo depois: verifique se há um parágrafo após cada h2.',
    ],
    title: 'Títulos e parágrafos de uma receita',
    description:
      'Títulos organizam o conteúdo como um sumário. Leitores de tela permitem navegar por eles, então a hierarquia importa.',
    instructions: [
      'Crie um título principal (`h1`) com o nome de uma receita.',
      'Crie as seções "Ingredientes" e "Modo de preparo" com títulos de segundo nível (`h2`).',
      'Depois de cada `h2`, escreva pelo menos um parágrafo.',
      'Não pule níveis: depois de um `h2`, use `h3` (e não `h4`) se precisar de subseções.',
    ],
    starter: {
      html: '<!-- Escreva a receita aqui. Não é preciso a estrutura completa do documento. -->\n',
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'um-h1',
        kind: 'element',
        selector: 'h1',
        min: 1,
        max: 1,
        description: 'Há exatamente um título principal (h1)',
        hint: 'Use um único `h1` para o assunto da página. As seções ficam com `h2`.',
      },
      {
        id: 'dois-h2',
        kind: 'element',
        selector: 'h2',
        min: 2,
        description: 'Há pelo menos dois títulos de seção (h2)',
        hint: 'Crie um `h2` para "Ingredientes" e outro para "Modo de preparo".',
      },
      {
        id: 'secoes',
        kind: 'test',
        code: c(`
          const titulos = [...document.querySelectorAll('h2')].map((h) => h.textContent.toLowerCase());
          assert(titulos.some((t) => t.includes('ingrediente')), 'Não encontrei um h2 sobre ingredientes.');
          assert(titulos.some((t) => t.includes('preparo')), 'Não encontrei um h2 sobre o modo de preparo.');
        `),
        description: 'As seções se chamam "Ingredientes" e "Modo de preparo"',
        hint: 'Os textos dos `h2` devem nomear as seções pedidas.',
      },
      {
        id: 'paragrafos',
        kind: 'test',
        code: c(`
          for (const h2 of document.querySelectorAll('h2')) {
            const seguinte = h2.nextElementSibling;
            assert(seguinte && seguinte.tagName === 'P', 'O título "' + h2.textContent.trim() + '" não é seguido de um parágrafo.');
          }
        `),
        description: 'Cada h2 é seguido por um parágrafo',
        hint: 'Logo depois de cada `h2`, escreva um `<p>` com o conteúdo da seção.',
      },
      {
        id: 'niveis',
        kind: 'test',
        code: c(`
          let anterior = 0;
          for (const h of document.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
            const nivel = Number(h.tagName[1]);
            assert(nivel <= anterior + 1, h.tagName.toLowerCase() + ' aparece logo depois de um nível ' + anterior + '.');
            anterior = nivel;
          }
        `),
        description: 'Nenhum nível de título é pulado',
        hint: 'A hierarquia deve descer de um em um: h1, depois h2, depois h3. Escolha o nível pelo significado, não pelo tamanho da fonte.',
      },
    ],
    solution: {
      explanation: [
        'O `h1` resume a página inteira; cada `h2` abre uma seção.',
        'O tamanho visual dos títulos pode ser mudado com CSS; o nível representa a importância na estrutura.',
      ],
      code: {
        html: c(`
          <h1>Bolo de cenoura</h1>
          <h2>Ingredientes</h2>
          <p>3 cenouras, 3 ovos, 2 xícaras de farinha e 1 xícara de açúcar.</p>
          <h2>Modo de preparo</h2>
          <p>Bata a cenoura com os ovos, misture os secos e asse por 40 minutos.</p>
        `),
      },
    },
  },
  {
    id: 'html-basico-links-relativos-e-absolutos',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'links-caminhos-absolutos-e-relativos',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Menu com links internos e externos',
    description:
      'Sites combinam links para páginas próprias (caminhos relativos) e para outros sites (endereços absolutos).',
    instructions: [
      'Crie três links com texto descritivo.',
      'Um link relativo para a página `sobre.html`, que fica na mesma pasta.',
      'Um link absoluto (começando com `https://`) para um site externo.',
      'Faça o link externo abrir em nova aba de forma segura, com `target="_blank"` e `rel="noopener"`.',
    ],
    hints: [
      'Um caminho relativo não começa com `http`: é escrito a partir da pasta da página atual.',
      'O link externo precisa do endereço completo, com o protocolo no início.',
      'Abrir em nova aba exige dois atributos no mesmo link: um que define o destino da abertura e outro que protege a página original.',
    ],
    starter: { html: '<nav>\n  <!-- Crie os links aqui -->\n</nav>\n' },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'tres-links',
        kind: 'element',
        selector: 'a[href]',
        min: 3,
        description: 'Há pelo menos três links com href',
        hint: 'Cada link é um `<a>` com o atributo `href`.',
      },
      {
        id: 'relativo',
        kind: 'attribute',
        selector: 'a[href]',
        attribute: 'href',
        pattern: '^(\\./)?sobre\\.html$',
        description: 'Um link relativo leva a sobre.html',
        hint: 'Para um arquivo na mesma pasta, basta o nome: `href="sobre.html"`.',
      },
      {
        id: 'absoluto',
        kind: 'attribute',
        selector: 'a[href]',
        attribute: 'href',
        pattern: '^https://[^\\s/]+\\.[^\\s]+',
        description: 'Um link absoluto usa https://',
        hint: 'Endereços de outros sites são completos: protocolo, domínio e caminho, como `https://developer.mozilla.org/`.',
      },
      {
        id: 'nova-aba-segura',
        kind: 'attribute',
        selector: 'a[target="_blank"]',
        attribute: 'rel',
        pattern: '\\bnoopener\\b|\\bnoreferrer\\b',
        description: 'O link que abre em nova aba usa rel="noopener"',
        hint: 'Adicione `target="_blank"` e `rel="noopener"` ao link externo. O rel impede que a nova aba controle a página de origem.',
      },
      {
        id: 'texto-descritivo',
        kind: 'test',
        code: c(`
          for (const a of document.querySelectorAll('a')) {
            const texto = a.textContent.trim().toLowerCase();
            assert(texto.length >= 3, 'Há um link sem texto visível.');
            assert(!['clique aqui', 'aqui', 'link'].includes(texto), 'O texto "' + texto + '" não diz para onde o link leva.');
          }
        `),
        description: 'Todos os links têm texto que descreve o destino',
        hint: 'Evite "clique aqui": quem navega pela lista de links de um leitor de tela ouve só o texto do link.',
      },
    ],
    solution: {
      explanation: [
        'Links relativos continuam funcionando quando o site muda de domínio.',
        '`target="_blank"` abre nova aba; `rel="noopener"` protege a página de origem.',
      ],
      code: {
        html: c(`
          <nav>
            <a href="index.html">Início</a>
            <a href="sobre.html">Sobre o curso</a>
            <a href="https://developer.mozilla.org/pt-BR/" target="_blank" rel="noopener">Documentação da MDN</a>
          </nav>
        `),
      },
    },
  },
  {
    id: 'html-basico-texto-alternativo',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'imagens-e-texto-alternativo',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    hints: [
      'Pergunte-se: se a imagem sumisse, quem usa leitor de tela perderia alguma informação?',
      'Imagens que só enfeitam não devem gerar leitura; o atributo continua presente, mas de um jeito especial.',
    ],
    title: 'Texto alternativo de imagem decorativa',
    description: 'O alt certo depende da função da imagem na página.',
    instructions: ['Escolha a melhor opção para a situação.'],
    question:
      'Um cartão de curso tem um traço ondulado puramente decorativo entre o título e o texto. Qual é o alt adequado para essa imagem?',
    options: [
      {
        id: 'a',
        text: 'Não escrever o atributo alt.',
        feedback:
          'Sem alt, muitos leitores de tela leem o nome do arquivo, como "onda-azul-final-2.png", o que só atrapalha.',
      },
      {
        id: 'b',
        text: 'alt="" (vazio)',
        feedback:
          'Correto: alt vazio indica que a imagem é decorativa e deve ser ignorada por leitores de tela.',
      },
      {
        id: 'c',
        text: 'alt="imagem"',
        feedback:
          'Dizer que é uma imagem não transmite informação nenhuma e ainda interrompe a leitura.',
      },
      {
        id: 'd',
        text: 'alt="Traço ondulado azul decorativo em formato PNG"',
        feedback:
          'Descrever detalhadamente algo que não tem função faz a pessoa ouvir um texto inútil. Descrições servem para imagens que informam.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Imagens informativas: o alt descreve a informação que a imagem transmite.',
        'Imagens decorativas: `alt=""`, para que sejam ignoradas. Melhor ainda: aplicá-las com CSS.',
      ],
    },
  },
  {
    id: 'html-basico-listas-da-receita',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'listas-ordenadas-e-nao-ordenadas',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'facil',
    hints: [
      'Decida primeiro: a ordem dos itens importa? Para os ingredientes, não; para os passos, sim.',
      'Existe um elemento de lista para cada caso, e os dois usam o mesmo elemento para cada item.',
      'Confira se cada item está dentro da lista, e não solto no body.',
    ],
    title: 'Ingredientes e passos em listas',
    description:
      'Listas comunicam se a ordem importa: ingredientes podem vir em qualquer ordem; passos de preparo, não.',
    instructions: [
      'Crie uma lista não ordenada com pelo menos três ingredientes.',
      'Crie uma lista ordenada com pelo menos três passos de preparo.',
      'Coloque cada item dentro de um `li`.',
    ],
    starter: { html: '<h2>Ingredientes</h2>\n\n<h2>Modo de preparo</h2>\n' },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'ul',
        kind: 'element',
        selector: 'ul > li',
        min: 3,
        description: 'A lista não ordenada (ul) tem pelo menos três itens',
        hint: 'Ingredientes vão em `<ul>`, com cada um em um `<li>`.',
      },
      {
        id: 'ol',
        kind: 'element',
        selector: 'ol > li',
        min: 3,
        description: 'A lista ordenada (ol) tem pelo menos três itens',
        hint: 'Passos em sequência vão em `<ol>`: o navegador numera automaticamente.',
      },
      {
        id: 'filhos',
        kind: 'test',
        code: c(`
          for (const lista of document.querySelectorAll('ul, ol')) {
            for (const filho of lista.children) {
              assert(filho.tagName === 'LI', 'Há um ' + filho.tagName.toLowerCase() + ' diretamente dentro de ' + lista.tagName.toLowerCase() + '.');
            }
          }
          assert(document.querySelectorAll('li').length === document.querySelectorAll('ul > li, ol > li').length, 'Há itens li fora de uma lista.');
        `),
        description: 'As listas contêm apenas itens li, e todo li está em uma lista',
        hint: 'Dentro de `ul` e `ol` só podem ficar elementos `li`. Textos e outros elementos vão dentro dos itens.',
      },
      {
        id: 'texto',
        kind: 'test',
        code: c(`
          for (const li of document.querySelectorAll('li')) assert(li.textContent.trim(), 'Há um item vazio.');
        `),
        description: 'Nenhum item está vazio',
        hint: 'Escreva o texto de cada ingrediente e passo dentro do `li`.',
      },
    ],
    solution: {
      explanation: [
        '`ul` quando a ordem não muda o sentido; `ol` quando muda.',
        'A numeração da `ol` é gerada pelo navegador e se ajusta sozinha ao inserir passos.',
      ],
      code: {
        html: c(`
          <h2>Ingredientes</h2>
          <ul>
            <li>2 xícaras de farinha</li>
            <li>3 ovos</li>
            <li>1 xícara de leite</li>
          </ul>
          <h2>Modo de preparo</h2>
          <ol>
            <li>Misture os ovos e o leite.</li>
            <li>Acrescente a farinha aos poucos.</li>
            <li>Asse por 30 minutos.</li>
          </ol>
        `),
      },
    },
  },
  {
    id: 'html-basico-formulario-de-inscricao',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'formularios-form-label-input-e-button',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Formulário de inscrição em uma oficina',
    description:
      'Uma biblioteca vai abrir inscrições para uma oficina gratuita e precisa de um formulário simples, utilizável por qualquer pessoa, inclusive quem usa leitor de tela.',
    instructions: [
      'Crie um `form` com três campos: nome, e-mail e idade.',
      'Associe cada campo a um `label` visível, usando `for` e `id`.',
      'Use o tipo de campo adequado para o e-mail e para a idade.',
      'Dê a cada campo um atributo `name`.',
      'Termine com um botão de envio. Escolha um texto que diga o que acontece ao clicar (a verificação automática confere só que o texto existe; a clareza dele é decisão sua).',
    ],
    hints: [
      'Pense no que cada campo precisa para funcionar: um rótulo que o identifique, um nome para o envio dos dados e um tipo que ajude o navegador.',
      'O `label` é ligado ao campo quando o valor do `for` é igual ao `id` do campo.',
      'Para e-mail e números existem tipos próprios de `input`, que mudam o teclado no celular e permitem validar o valor.',
    ],
    starter: { html: '<h1>Oficina de escrita criativa</h1>\n\n' },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'form',
        kind: 'element',
        selector: 'form',
        min: 1,
        max: 1,
        description: 'A página tem um formulário',
        hint: 'Envolva todos os campos e o botão em um elemento `<form>`.',
      },
      {
        id: 'campos',
        kind: 'element',
        selector: 'form input',
        min: 3,
        description: 'O formulário tem pelo menos três campos de entrada',
        hint: 'Crie um `input` para o nome, um para o e-mail e um para a idade.',
      },
      {
        id: 'rotulos',
        kind: 'test',
        code: c(`
          const campos = document.querySelectorAll('form input:not([type=hidden])');
          assert(campos.length > 0, 'Não encontrei campos no formulário.');
          for (const campo of campos) {
            assert(campo.labels && campo.labels.length > 0, 'O campo "' + (campo.name || campo.id || campo.type) + '" não tem um label associado.');
            assert(campo.labels[0].textContent.trim(), 'Há um label sem texto.');
          }
        `),
        description: 'Todo campo tem um rótulo (label) associado, com texto',
        hint: 'Escreva `<label for="email">E-mail</label>` e `<input id="email" ...>`: o `for` deve ser igual ao `id`.',
        investigate:
          'Inspecione cada `input` no DevTools, abra a aba Accessibility e veja o "Name" calculado: se estiver vazio, o campo não tem rótulo associado.',
      },
      {
        id: 'tipos',
        kind: 'test',
        code: c(`
          assert(document.querySelector('form input[type=email]'), 'Nenhum campo usa type="email".');
          assert(document.querySelector('form input[type=number]'), 'Nenhum campo usa type="number".');
        `),
        description: 'O e-mail usa type="email" e a idade, type="number"',
        hint: 'Troque o tipo padrão (`text`) pelo tipo que corresponde ao dado: `email` e `number`.',
      },
      {
        id: 'nomes',
        kind: 'attribute',
        selector: 'form input',
        attribute: 'name',
        pattern: '\\S',
        all: true,
        description: 'Todos os campos têm o atributo name',
        hint: 'Sem `name`, o valor do campo não é enviado com o formulário. Use nomes curtos, como `nome`, `email` e `idade`.',
      },
      {
        id: 'botao',
        kind: 'test',
        code: c(`
          const botao = document.querySelector('form button, form input[type=submit]');
          assert(botao, 'Não encontrei um botão de envio dentro do formulário.');
          const tipo = (botao.getAttribute('type') || 'submit').toLowerCase();
          assert(tipo === 'submit', 'O botão é do tipo "' + tipo + '", e não envia o formulário.');
          const texto = (botao.textContent || botao.value || '').trim();
          assert(texto, 'O botão não tem texto.');
        `),
        description: 'Há um botão de envio com texto',
        hint: 'Use `<button type="submit">Fazer inscrição</button>`: um texto específico diz o que acontece ao clicar.',
      },
    ],
    solution: {
      explanation: [
        'Cada `label` está ligado ao seu campo pelo par `for`/`id`: clicar no rótulo foca o campo, e leitores de tela anunciam o rótulo.',
        '`type="email"` e `type="number"` ajustam o teclado no celular e habilitam a validação nativa (aula 5.3).',
        '`name` identifica cada valor nos dados enviados.',
      ],
      code: {
        html: c(`
          <h1>Oficina de escrita criativa</h1>

          <form action="/inscricao" method="post">
            <label for="nome">Nome completo</label>
            <input id="nome" name="nome" type="text">

            <label for="email">E-mail</label>
            <input id="email" name="email" type="email">

            <label for="idade">Idade</label>
            <input id="idade" name="idade" type="number">

            <button type="submit">Fazer inscrição</button>
          </form>
        `),
      },
    },
  },
  {
    id: 'html-basico-corrigir-validacao',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'validacao-nativa-de-formularios',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Corrigindo um formulário que aceita qualquer coisa',
    description:
      'O formulário de cadastro de uma academia está sendo enviado com campos vazios, e-mails inválidos e idades negativas. Corrija-o usando apenas a validação nativa do HTML, sem JavaScript.',
    instructions: [
      'Torne obrigatórios o nome, o e-mail e a idade.',
      'Faça o navegador recusar e-mails sem o formato correto.',
      'Limite a idade a valores de 14 a 100.',
      'Exija uma senha com pelo menos 8 caracteres.',
      'Não remova os rótulos nem os nomes dos campos.',
    ],
    hints: [
      'Leia cada campo e pergunte: "que regra o navegador deveria conferir aqui?". Cada regra corresponde a um atributo.',
      'Os atributos de validação da aula 5.3 são `required`, `min`, `max`, `minlength` e o próprio `type`.',
      'Confira o tipo do campo de e-mail: com o tipo errado, nenhuma regra de formato é aplicada.',
    ],
    starter: {
      html: c(`
        <form>
          <label for="nome">Nome</label>
          <input id="nome" name="nome" type="text">

          <label for="email">E-mail</label>
          <input id="email" name="email" type="text">

          <label for="idade">Idade</label>
          <input id="idade" name="idade" type="number">

          <label for="senha">Senha (mínimo de 8 caracteres)</label>
          <input id="senha" name="senha" type="password">

          <button type="submit">Cadastrar</button>
        </form>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'obrigatorios',
        kind: 'test',
        code: c(`
          for (const id of ['nome', 'email', 'idade']) {
            const campo = document.getElementById(id);
            assert(campo, 'O campo #' + id + ' não existe mais.');
            assert(campo.required, 'O campo #' + id + ' não é obrigatório.');
          }
        `),
        description: 'Nome, e-mail e idade são obrigatórios',
        hint: 'O atributo booleano `required` impede o envio com o campo vazio.',
      },
      {
        id: 'email',
        kind: 'test',
        code: c(`
          const campo = document.getElementById('email');
          campo.value = 'ana-sem-arroba';
          assert(!campo.checkValidity(), 'O navegador aceitou "ana-sem-arroba" como e-mail.');
          campo.value = 'ana@exemplo.com';
          assert(campo.checkValidity(), 'O navegador recusou "ana@exemplo.com".');
        `),
        description: 'E-mails sem o formato correto são recusados',
        hint: 'Com `type="text"`, qualquer texto é aceito. O tipo `email` confere o formato.',
      },
      {
        id: 'idade',
        kind: 'test',
        code: c(`
          const campo = document.getElementById('idade');
          for (const [valor, valido] of [['-3', false], ['13', false], ['14', true], ['100', true], ['101', false]]) {
            campo.value = valor;
            equal(campo.checkValidity(), valido, 'Idade ' + valor + ' válida?');
          }
        `),
        description: 'A idade aceita apenas valores de 14 a 100',
        hint: 'Em campos numéricos, `min` e `max` definem o intervalo aceito (os limites são incluídos).',
      },
      {
        id: 'senha',
        kind: 'attribute',
        selector: '#senha',
        attribute: 'minlength',
        pattern: '^8$',
        description: 'A senha exige pelo menos 8 caracteres',
        hint: 'O atributo `minlength` define a quantidade mínima de caracteres de um campo de texto ou senha.',
      },
      {
        id: 'rotulos',
        kind: 'test',
        code: c(`
          for (const campo of document.querySelectorAll('form input')) {
            assert(campo.labels && campo.labels.length, 'O campo "' + campo.id + '" perdeu o rótulo.');
            assert(campo.name, 'O campo "' + campo.id + '" perdeu o atributo name.');
          }
        `),
        description: 'Os rótulos e nomes dos campos foram mantidos',
        hint: 'Corrija acrescentando atributos, sem apagar `label`, `id` ou `name`.',
      },
    ],
    solution: {
      explanation: [
        'Cada defeito tinha um atributo correspondente: `required` para campos vazios, `type="email"` para o formato, `min`/`max` para o intervalo e `minlength` para o tamanho da senha.',
        'A validação nativa melhora a experiência de quem preenche, mas não protege o sistema: o servidor precisa repetir as verificações.',
      ],
      code: {
        html: c(`
          <form>
            <label for="nome">Nome</label>
            <input id="nome" name="nome" type="text" required>

            <label for="email">E-mail</label>
            <input id="email" name="email" type="email" required>

            <label for="idade">Idade</label>
            <input id="idade" name="idade" type="number" min="14" max="100" required>

            <label for="senha">Senha (mínimo de 8 caracteres)</label>
            <input id="senha" name="senha" type="password" minlength="8">

            <button type="submit">Cadastrar</button>
          </form>
        `),
      },
    },
  },
  {
    id: 'html-basico-elemento-semantico',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'estrutura-semantica-de-uma-pagina',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'facil',
    title: 'Qual elemento para cada parte da página?',
    description:
      'A estrutura semântica permite que leitores de tela ofereçam atalhos para as regiões da página. Interprete a situação e escolha o elemento adequado.',
    instructions: ['Leia a descrição e escolha o elemento mais adequado.'],
    question:
      'Uma página de notícias tem, no topo, o logo e um conjunto de links para as seções do site (Política, Esportes, Cultura). Qual estrutura descreve corretamente o conjunto de links?',
    options: [
      {
        id: 'a',
        text: '`<div class="menu">` com os links dentro',
        feedback:
          'Funciona visualmente, mas `div` não tem significado: leitores de tela não identificam o bloco como navegação.',
      },
      {
        id: 'b',
        text: '`<nav>` com uma lista de links dentro',
        feedback:
          'Correto: `nav` marca um grupo de links de navegação principal, e a lista informa quantos itens há.',
      },
      {
        id: 'c',
        text: '`<aside>` com os links dentro',
        feedback:
          '`aside` é para conteúdo complementar, relacionado indiretamente ao principal, como uma barra lateral de leitura.',
      },
      {
        id: 'd',
        text: '`<footer>` com os links dentro',
        feedback:
          '`footer` é o rodapé de uma seção ou da página. Os links estão no topo e servem para navegar.',
      },
    ],
    correctOptionId: 'b',
    hints: [
      'Pergunte-se qual é a função do conjunto de links, e não onde ele está.',
      'Existe um elemento cujo nome significa exatamente essa função.',
    ],
    solution: {
      explanation: [
        '`<nav>` identifica a navegação principal. Dentro dele, uma `ul` organiza os links.',
        'O conjunto todo (logo e navegação) pode estar dentro de um `<header>`.',
      ],
    },
  },
  {
    id: 'html-basico-acessibilidade-verdadeiro-ou-falso',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'acessibilidade-basica-no-html',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'facil',
    hints: [
      'Pense em quem não enxerga cores, ou usa só o teclado, ou ouve a página por um leitor de tela.',
      'Uma informação transmitida apenas por cor chega a todas essas pessoas?',
      'Compare o que um button oferece sem código extra (foco pelo teclado, ativação com Enter) com um div.',
    ],
    title: 'Acessibilidade básica: verdadeiro ou falso?',
    description: 'Avalie cada afirmação sobre práticas de acessibilidade estudadas no módulo.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    statements: [
      {
        id: 'alt-decorativa',
        text: 'Uma imagem puramente decorativa deve ter `alt=""` (vazio), para que leitores de tela a ignorem.',
        answer: true,
        justification:
          'Verdadeiro. O `alt` vazio indica que a imagem não traz informação; sem o atributo, alguns leitores leem o nome do arquivo.',
        hint: 'Pense no que um leitor de tela faz com uma imagem sem informação.',
      },
      {
        id: 'cor',
        text: 'Destacar em vermelho os campos com erro é suficiente para informar o problema.',
        answer: false,
        justification:
          'Falso. A cor não pode ser a única forma de transmitir informação: pessoas com daltonismo ou que usam leitores de tela não a percebem. Acrescente texto.',
        hint: 'Considere quem não enxerga cores ou não enxerga a tela.',
      },
      {
        id: 'div-botao',
        text: 'Um `div` com evento de clique é tão acessível quanto um `button`.',
        answer: false,
        justification:
          'Falso. O `div` não recebe foco pelo teclado, não é ativado por Enter ou Espaço e não é anunciado como botão.',
        hint: 'Tente usar o elemento só com o teclado.',
      },
      {
        id: 'lang',
        text: 'O atributo `lang="pt-BR"` no `html` ajuda leitores de tela a pronunciar o texto corretamente.',
        answer: true,
        justification:
          'Verdadeiro. O idioma declarado define a voz e as regras de pronúncia usadas pelo sintetizador.',
        hint: 'Pense em como o leitor de tela decide como ler as palavras.',
      },
    ],
    solution: {
      explanation: [
        'Acessibilidade básica começa no HTML: elementos nativos, textos alternativos adequados, idioma declarado e informação que não dependa só de cor.',
      ],
    },
  },
];
