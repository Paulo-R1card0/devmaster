import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Básico — Módulo 2: Estrutura de um documento (aulas 2.1 a 2.3)

export const MODULE_2A: CourseLessonContent = {
  'tags-elementos-e-atributos': {
    introduction: [
      'Na aula 1.4 você escreveu seu primeiro documento copiando uma estrutura pronta. Para escrever HTML com autonomia, e não só repetir modelos, é preciso conhecer as regras que valem para **qualquer** elemento: como uma tag é escrita, o que um atributo informa e como os elementos se encaixam uns nos outros.',
      'Nesta aula você vai separar as partes de um elemento, distinguir elementos com conteúdo de elementos vazios, escrever atributos corretamente e consultar a referência de um elemento desconhecido.',
    ],
    objectives: [
      'Identificar tag de abertura, conteúdo, tag de fechamento e atributos em um elemento',
      'Diferenciar elementos com conteúdo de elementos vazios',
      'Escrever atributos com nome e valor entre aspas',
      'Corrigir aninhamentos em que as tags se cruzam',
      'Consultar a referência de um elemento na MDN para descobrir seus atributos',
    ],
    priorKnowledge: [
      'Criar, salvar e abrir um arquivo `.html` no navegador (aula 1.4).',
      'Reconhecer a estrutura mínima de um documento: `<!DOCTYPE html>`, `html`, `head` e `body` (aula 1.4).',
    ],
    body: [
      { type: 'heading', text: 'Por que o HTML usa tags' },
      {
        type: 'paragraph',
        text: 'Um texto puro não diz ao navegador o que é título, o que é parágrafo e o que é link. O HTML resolve esse problema **marcando** cada trecho com uma etiqueta, a **tag**, que informa o papel daquele conteúdo. Por isso ele é chamado de linguagem de marcação: o conteúdo continua sendo texto, mas ganha significado.',
      },
      { type: 'heading', text: 'Anatomia de um elemento' },
      {
        type: 'code',
        sample: html(`<a href="contato.html">Fale conosco</a>`),
        explanation: [
          '`<a href="contato.html">` é a **tag de abertura**: o nome do elemento (`a`) e, depois dele, os atributos.',
          '`Fale conosco` é o **conteúdo**: o que aparece na página.',
          '`</a>` é a **tag de fechamento**: o mesmo nome, precedido de barra.',
          'O **elemento** é o conjunto inteiro: abertura, conteúdo e fechamento.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Tag e elemento não são sinônimos',
        text: 'A tag é a marcação escrita entre `<` e `>`. O elemento é o que o navegador cria a partir dela, com o conteúdo incluído. Documentações e mensagens de erro usam os dois termos com precisão, e confundir um com o outro dificulta a leitura.',
      },
      { type: 'heading', text: 'Elementos vazios' },
      {
        type: 'paragraph',
        text: 'Alguns elementos não têm conteúdo: tudo o que eles precisam está nos atributos. São os **elementos vazios**, escritos apenas com a tag de abertura. Os mais comuns são `img` (imagem), `br` (quebra de linha), `hr` (separação temática), `meta` e `link`.',
      },
      {
        type: 'code',
        sample: html(`
          <img src="foto.jpg" alt="Equipe reunida na sala de aula">
          <br>
          <meta charset="UTF-8">
        `),
        explanation: [
          'Não existe `</img>` nem `</br>`: o navegador ignora essas tags de fechamento, e o validador aponta erro.',
          'Você vai encontrar a forma `<br />` em códigos antigos ou em outras linguagens baseadas em XML. No HTML, a barra final é permitida, mas não tem efeito; nesta plataforma, usamos a forma sem barra.',
        ],
      },
      { type: 'heading', text: 'Atributos' },
      {
        type: 'paragraph',
        text: 'Atributos acrescentam informações ao elemento. Eles ficam sempre na tag de abertura, no formato `nome="valor"`, separados por espaços. Cada elemento aceita atributos específicos (`href` em links, `src` e `alt` em imagens) e alguns **atributos globais**, aceitos por todos, como `id`, `class`, `lang` e `title`.',
      },
      {
        type: 'code',
        sample: html(`
          <p class="aviso" lang="en">Welcome!</p>
          <input type="checkbox" checked>
        `),
        explanation: [
          '`class="aviso"` e `lang="en"` são atributos globais: `class` agrupa elementos para o CSS, e `lang` informa o idioma do trecho, usado por leitores de tela na pronúncia.',
          '`checked` é um **atributo booleano**: a simples presença significa "verdadeiro", sem precisar de valor. Escrever `checked="false"` **não** desmarca a caixa.',
          'Use sempre aspas duplas nos valores. Sem aspas, um valor com espaço é cortado: `alt=Equipe reunida` vira `alt="Equipe"` mais um atributo desconhecido `reunida`.',
        ],
      },
      { type: 'heading', text: 'Aninhamento' },
      {
        type: 'paragraph',
        text: 'Elementos podem conter outros elementos. A regra é que o último aberto seja o primeiro fechado, como caixas dentro de caixas: uma caixa interna não pode atravessar a parede da externa.',
      },
      {
        type: 'example',
        title: 'Ênfase dentro de um parágrafo',
        text: 'O elemento `strong` está inteiramente dentro do `p`. Por isso, ele é fechado antes do parágrafo.',
        sample: html(`<p>Entregue o trabalho <strong>até sexta-feira</strong>.</p>`),
        explanation: [
          'Dizemos que `strong` é **filho** de `p`, e que `p` é o **pai** de `strong`.',
          'Essa relação de parentesco forma uma árvore, que o CSS e o JavaScript usam para encontrar elementos nos próximos cursos.',
        ],
      },
      { type: 'heading', text: 'Consultando a referência de um elemento' },
      {
        type: 'paragraph',
        text: 'Ninguém memoriza todos os elementos e atributos. Profissionais consultam a referência. Na MDN, a página de cada elemento informa o que ele representa, quais atributos aceita, se é vazio e exemplos de uso. Pesquise "MDN" seguido do nome do elemento, por exemplo "MDN img".',
      },
      {
        type: 'comparison',
        title: 'Uma imagem com legenda de crédito',
        text: 'As três versões tentam exibir a mesma foto com um crédito em destaque.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p>Foto: <strong>Ana Lima</p></strong>
              <img src=foto da turma.jpg></img>
            `),
            comment:
              'As tags `p` e `strong` se cruzam, o valor do `src` tem espaços sem aspas (o navegador lê apenas `foto`), falta o `alt` e há um `</img>` que não existe. O navegador tenta adivinhar a intenção, e cada navegador pode adivinhar de um jeito.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <p>Foto: <strong>Ana Lima</strong></p>
              <img src="foto da turma.jpg" alt="Turma reunida no laboratório">
            `),
            comment:
              'O aninhamento está correto, os valores têm aspas e a imagem tem texto alternativo. Funciona, mas o nome do arquivo com espaços obriga o navegador a convertê-los em `%20` no endereço.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <img src="foto-da-turma.jpg" alt="Turma reunida no laboratório" width="640" height="427">
              <p>Foto: <strong>Ana Lima</strong></p>
            `),
            comment:
              'O arquivo usa hífens em vez de espaços, e `width` e `height` permitem ao navegador reservar o espaço da imagem antes de ela carregar, evitando que o texto "pule" na tela. O crédito vem depois da imagem, na ordem em que a pessoa lê.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Dissecando e corrigindo elementos',
        steps: [
          'Copie o trecho abaixo para o `body` de um documento e abra-o no navegador.',
          'Para cada linha, anote: nome do elemento, atributos (com seus valores) e se o elemento é vazio.',
          'Encontre e corrija os três erros do trecho.',
          'Consulte a página do elemento `hr` na MDN e escreva, em um comentário, o que ele representa.',
        ],
        sample: html(`
          <h1>Curso de fotografia</h1>
          <p>Inscrições <em>abertas</p></em>
          <img src="camera.png" alt=Câmera antiga sobre a mesa>
          <hr>
          <a href=inscricao.html>Inscreva-se</a>
        `),
        expected:
          'Erros: `em` e `p` cruzados (o correto é `<p>Inscrições <em>abertas</em></p>`), `alt` sem aspas e `href` sem aspas. O `alt` sem aspas é o mais grave: o navegador entende apenas `alt="Câmera"`. Elementos vazios: `img` e `hr`. Segundo a MDN, o `hr` representa uma mudança de assunto entre parágrafos, e não apenas uma linha decorativa.',
        hint: 'Leia cada tag de fechamento e pergunte: o último elemento aberto já foi fechado? Depois, confira se todos os valores estão entre aspas.',
      },
    ],
    mistakes: [
      {
        title: 'Fechar elementos vazios',
        description:
          'Escrever `</img>`, `</br>` ou `</meta>` é um erro: esses elementos não têm conteúdo nem tag de fechamento.',
        sample: html(`<img src="logo.png" alt="Logotipo"></img>`),
      },
      {
        title: 'Valores com espaço sem aspas',
        description:
          'Sem aspas, o valor termina no primeiro espaço. O restante vira outros atributos, sem significado.',
        sample: html(`<img src="mapa.png" alt=Mapa do campus>`),
      },
      {
        title: 'Cruzar tags no aninhamento',
        description:
          'Fechar o elemento externo antes do interno quebra a árvore. O navegador corrige do seu jeito, e o resultado pode não ser o esperado.',
        sample: html(`<p><em>Atenção</p></em>`),
      },
      {
        title: 'Inventar atributos',
        description:
          'Atributos que o elemento não aceita, como `<p color="red">`, são ignorados. A aparência é responsabilidade do CSS; consulte a referência antes de usar um atributo.',
      },
    ],
    reflection: [
      {
        question:
          'Se o navegador "conserta" sozinho muitos erros de marcação, por que vale a pena escrever HTML correto?',
        answer:
          'Porque a correção automática é uma adivinhação. Navegadores, leitores de tela e buscadores podem adivinhar de formas diferentes, e o erro aparece de modo diferente em cada um. Além disso, CSS e JavaScript dependem da árvore de elementos: se ela não é a que você imaginou, os seletores e scripts falham sem motivo aparente.',
      },
      {
        question: 'Por que `checked="false"` deixa a caixa marcada?',
        answer:
          'Porque `checked` é um atributo booleano: o que importa é a presença, e não o valor. Qualquer valor escrito ainda é presença. Para desmarcar, é preciso remover o atributo.',
      },
    ],
    summary: [
      'Um elemento é formado por tag de abertura, conteúdo e tag de fechamento; atributos ficam na tag de abertura.',
      'Elementos vazios, como `img`, `br`, `hr` e `meta`, não têm conteúdo nem tag de fechamento.',
      'Atributos seguem o formato `nome="valor"`; atributos booleanos valem pela presença.',
      'No aninhamento, o último elemento aberto é o primeiro a ser fechado.',
      'A referência da MDN informa o significado e os atributos de cada elemento.',
    ],
    glossary: [
      { term: 'Tag', definition: 'Marcação entre `<` e `>` que abre ou fecha um elemento.' },
      {
        term: 'Elemento',
        definition: 'Unidade do documento formada pelas tags e pelo conteúdo entre elas.',
      },
      {
        term: 'Atributo',
        definition:
          'Informação adicional de um elemento, escrita na tag de abertura como `nome="valor"`.',
      },
      {
        term: 'Elemento vazio',
        definition: 'Elemento sem conteúdo nem tag de fechamento, como `img` e `br`.',
      },
      {
        term: 'Atributo booleano',
        definition: 'Atributo cuja presença significa verdadeiro, como `checked` e `required`.',
      },
      {
        term: 'Aninhamento',
        definition: 'Colocação de elementos dentro de outros, formando relações de pai e filho.',
      },
    ],
    nextStep:
      'Com as regras de qualquer elemento, a próxima aula examina os elementos que formam o esqueleto obrigatório de todo documento: `<!DOCTYPE html>`, `html`, `head` e `body`, e o que cada um informa ao navegador.',
    selfCheck: [
      {
        question:
          'Em `<img src="a.png" alt="Gráfico de vendas">`, quantos atributos há e o elemento é vazio?',
        answer: 'Dois atributos (`src` e `alt`), e sim, `img` é um elemento vazio.',
      },
      {
        question: 'O que está errado em `<p>Leia <strong>agora</p></strong>`?',
        answer:
          'As tags se cruzam. `strong` foi aberto dentro de `p` e deve ser fechado antes dele: `<p>Leia <strong>agora</strong></p>`.',
      },
      {
        question: 'Onde se escrevem os atributos de um elemento?',
        answer: 'Na tag de abertura, depois do nome do elemento.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Getting started with HTML',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax`,
      },
      {
        title: 'Void element',
        source: 'MDN Web Docs (glossário)',
        url: `${MDN}/Glossary/Void_element`,
      },
      {
        title: 'HTML attribute reference',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Attributes`,
      },
    ],
  },

  'doctype-html-head-e-body': {
    introduction: [
      'Todo documento HTML começa com as mesmas quatro peças: `<!DOCTYPE html>`, `html`, `head` e `body`. Você já as escreveu na aula 1.4. Agora é hora de entender **o que cada uma informa ao navegador** e o que acontece quando alguma delas falta ou está no lugar errado.',
      'Nesta aula você vai explicar a função de cada parte da estrutura obrigatória, distinguir o que vai no `head` do que vai no `body` e prever como o navegador reage a uma estrutura incompleta.',
    ],
    objectives: [
      'Explicar a função do `<!DOCTYPE html>` e do modo padrão de renderização',
      'Diferenciar o conteúdo do `head` (informações sobre a página) do conteúdo do `body` (o que é exibido)',
      'Classificar elementos como pertencentes ao `head` ou ao `body`',
      'Prever como o navegador trata um documento com a estrutura incompleta',
    ],
    priorKnowledge: [
      'Identificar tags, elementos, atributos e aninhamento (aula 2.1).',
      'Criar e abrir um documento HTML no navegador (aula 1.4).',
    ],
    body: [
      { type: 'heading', text: 'O esqueleto completo' },
      {
        type: 'code',
        sample: html(
          `
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <title>Biblioteca do bairro</title>
            </head>
            <body>
              <h1>Biblioteca do bairro</h1>
              <p>Aberta de segunda a sábado, das 8h às 18h.</p>
            </body>
          </html>
          `,
          'index.html',
        ),
        explanation: [
          'Cada parte tem uma função distinta, detalhada a seguir.',
          'A indentação deixa visível o aninhamento: `head` e `body` são filhos de `html`.',
        ],
      },
      { type: 'heading', text: '`<!DOCTYPE html>`: o modo de renderização' },
      {
        type: 'paragraph',
        text: 'O DOCTYPE não é um elemento, e sim uma **declaração** exigida pela especificação. Ele existe por razões históricas: antes da padronização, cada navegador interpretava o HTML de um jeito. Para não quebrar páginas antigas, os navegadores mantêm um **modo de compatibilidade** (*quirks mode*) que imita esses comportamentos antigos. O `<!DOCTYPE html>` no início do arquivo manda o navegador usar o **modo padrão**, que segue as especificações atuais.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Sem o DOCTYPE, a página até abre, mas no modo de compatibilidade algumas medidas e alinhamentos do CSS se comportam de forma diferente. O problema só aparece mais tarde, quando você estiliza a página e o resultado não corresponde à documentação.',
      },
      { type: 'heading', text: '`html`: o elemento raiz' },
      {
        type: 'paragraph',
        text: 'O `html` envolve todo o documento e é chamado de **elemento raiz**: todos os outros são seus descendentes. Nele fica o atributo `lang`, que informa o idioma principal. Leitores de tela usam o `lang` para escolher a pronúncia, e navegadores, para oferecer tradução e hifenização.',
      },
      { type: 'heading', text: '`head`: informações sobre a página' },
      {
        type: 'paragraph',
        text: 'O `head` guarda **metadados**: informações sobre o documento que não aparecem no corpo da página. Ali ficam a codificação de caracteres, o título exibido na aba, a ligação com folhas de estilo e scripts, e as descrições usadas por buscadores e redes sociais.',
      },
      { type: 'heading', text: '`body`: o conteúdo exibido' },
      {
        type: 'paragraph',
        text: 'O `body` contém tudo o que a pessoa vê e com que interage: títulos, textos, imagens, links, formulários. Um documento tem um único `head` e um único `body`, nessa ordem.',
      },
      {
        type: 'example',
        title: 'Onde fica cada elemento',
        text: 'Uma forma de decidir: se a informação é **sobre** a página, vai no `head`; se é **da** página, vai no `body`.',
        sample: text(
          `
          head: meta charset, title, link (para o CSS), meta viewport, meta description
          body: h1 a h6, p, a, img, ul, table, form, button
          `,
          'Classificação',
        ),
        explanation: [
          'O `title` aparece na aba e nos resultados de busca, mas não no corpo; por isso fica no `head`.',
          'O `h1` é o título visível do conteúdo; por isso fica no `body`. Os dois costumam ter textos parecidos, mas funções diferentes.',
        ],
      },
      { type: 'heading', text: 'Como o navegador trata uma estrutura incompleta' },
      {
        type: 'paragraph',
        text: 'A especificação do HTML define como o navegador deve **recuperar-se** de erros. Se `html`, `head` ou `body` faltarem, o navegador cria esses elementos sozinho. Se um parágrafo aparecer dentro do `head`, ele fecha o `head` naquele ponto e começa o `body`. Você pode conferir isso nas ferramentas do desenvolvedor (F12, aba Elements): elas mostram a árvore que o navegador realmente montou, que pode ser diferente do código que você escreveu.',
      },
      {
        type: 'comparison',
        title: 'A mesma página com estruturas diferentes',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <title>Biblioteca</title>
              <h1>Biblioteca do bairro</h1>
              <p>Aberta de segunda a sábado.</p>
            `),
            comment:
              'Sem DOCTYPE, a página abre no modo de compatibilidade. Sem `lang` e sem `charset`, o leitor de tela pode usar a pronúncia errada, e os acentos podem aparecer trocados. O navegador cria `html`, `head` e `body`, mas por adivinhação.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <!DOCTYPE html>
              <html>
              <head>
              <title>Biblioteca</title>
              </head>
              <body>
              <h1>Biblioteca do bairro</h1>
              <p>Aberta de segunda a sábado.</p>
              </body>
              </html>
            `),
            comment:
              'A estrutura obrigatória está completa e no modo padrão. Faltam o `lang` e o `charset`, e a falta de indentação esconde quem é filho de quem.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <!DOCTYPE html>
              <html lang="pt-BR">
                <head>
                  <meta charset="UTF-8">
                  <title>Biblioteca do bairro</title>
                </head>
                <body>
                  <h1>Biblioteca do bairro</h1>
                  <p>Aberta de segunda a sábado.</p>
                </body>
              </html>
            `),
            comment:
              'Estrutura completa, idioma e codificação declarados e indentação que mostra o aninhamento. O `title` é específico, e não um genérico "Biblioteca".',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Observando a recuperação de erros',
        steps: [
          'Crie um arquivo com apenas a linha `<p>Olá</p>` e abra-o no navegador.',
          'Abra as ferramentas do desenvolvedor (F12), aba **Elements** (ou **Inspetor**), e observe a árvore montada.',
          'Agora, coloque um `<p>Fora do lugar</p>` dentro do `head` de um documento completo e observe a árvore de novo.',
          'Corrija o documento e confira que a árvore passa a corresponder ao código.',
        ],
        expected:
          'No primeiro caso, a árvore mostra `html`, `head` (vazio) e `body` contendo o `p`: o navegador criou os três. No segundo, o `p` aparece no `body`, e os elementos que vinham depois dele no `head`, como o `title`, também podem ir parar no `body`. Depois da correção, a árvore e o código coincidem.',
        hint: 'No painel Elements, clique nos triângulos ao lado de `html` e `head` para expandir os filhos.',
      },
    ],
    mistakes: [
      {
        title: 'Conteúdo visível no `head`',
        description:
          'Títulos, parágrafos e imagens no `head` fazem o navegador encerrar o `head` antes da hora, e os metadados seguintes podem ser ignorados.',
      },
      {
        title: 'Dois `body` no mesmo documento',
        description:
          'Ao juntar trechos de páginas diferentes, é comum colar um segundo `<body>`. O documento deve ter um único `head` e um único `body`; junte o conteúdo dentro do mesmo `body`.',
      },
      {
        title: 'Confundir `title` com `h1`',
        description:
          'O `title` identifica a página na aba, nos favoritos e nas buscas; o `h1` é o título visível do conteúdo. Um não substitui o outro.',
        sample: html(`
          <head>
            <title>Inscrições abertas | Biblioteca do bairro</title>
          </head>
          <body>
            <h1>Inscrições abertas</h1>
          </body>
        `),
      },
    ],
    reflection: [
      {
        question:
          'Se o navegador cria `html`, `head` e `body` sozinho, por que escrever esses elementos?',
        answer:
          'Porque a criação automática segue regras de recuperação de erros que nem sempre correspondem à intenção. Um metadado pode ir parar no `body`, e o atributo `lang`, que só existe no `html` escrito por você, fica de fora. Escrever a estrutura torna o resultado previsível e verificável.',
      },
      {
        question: 'Por que o modo de compatibilidade ainda existe nos navegadores atuais?',
        answer:
          'Para não quebrar milhões de páginas antigas, escritas para os comportamentos dos navegadores da época. O DOCTYPE permite que páginas novas usem o modo padrão sem prejudicar as antigas.',
      },
    ],
    summary: [
      '`<!DOCTYPE html>` ativa o modo padrão de renderização.',
      '`html` é o elemento raiz e recebe o atributo `lang`.',
      '`head` guarda metadados, ou seja, informações **sobre** a página; `body` guarda o conteúdo exibido.',
      'O navegador recupera estruturas incompletas por regras próprias; as ferramentas do desenvolvedor mostram a árvore resultante.',
    ],
    glossary: [
      {
        term: 'DOCTYPE',
        definition: 'Declaração inicial que faz o navegador usar o modo padrão de renderização.',
      },
      {
        term: 'Modo de compatibilidade (quirks mode)',
        definition:
          'Modo que imita comportamentos de navegadores antigos, usado quando falta o DOCTYPE.',
      },
      { term: 'Elemento raiz', definition: 'O elemento `html`, que contém todos os demais.' },
      { term: 'Metadados', definition: 'Informações sobre o documento, guardadas no `head`.' },
      {
        term: 'Árvore do documento',
        definition: 'Estrutura de elementos que o navegador monta a partir do HTML.',
      },
    ],
    nextStep:
      'O `head` desta aula tinha apenas `charset` e `title`. A próxima aula detalha os metadados essenciais (`charset`, `title` e `viewport`) e mostra o efeito de cada um.',
    selfCheck: [
      {
        question: 'O `<meta charset="UTF-8">` fica no `head` ou no `body`? Por quê?',
        answer: 'No `head`, porque é uma informação sobre o documento, e não conteúdo exibido.',
      },
      {
        question: 'O que acontece se o DOCTYPE for esquecido?',
        answer:
          'A página abre no modo de compatibilidade, e alguns comportamentos de layout passam a imitar navegadores antigos.',
      },
      {
        question: 'Qual atributo do `html` informa o idioma e quem o utiliza?',
        answer: '`lang`. É usado por leitores de tela, tradutores e buscadores.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Doctype',
        source: 'MDN Web Docs (glossário)',
        url: `${MDN}/Glossary/Doctype`,
      },
      {
        title: 'Quirks Mode and Standards Mode',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Guides/Quirks_mode_and_standards_mode`,
      },
      {
        title: 'HTML Living Standard — The document element',
        source: 'WHATWG',
        url: 'https://html.spec.whatwg.org/multipage/semantics.html#the-html-element',
      },
    ],
  },

  'metadados-essenciais-charset-title-e-viewport': {
    introduction: [
      'Três linhas do `head` decidem se a página exibe os acentos corretamente, se é identificável na aba e nas buscas e se pode ser lida no celular. São os **metadados essenciais**: `charset`, `title` e `viewport`.',
      'Nesta aula você vai configurar esses três metadados, explicar o problema que cada um resolve e reconhecer os sintomas de quando algum falta.',
    ],
    objectives: [
      'Configurar a codificação de caracteres com `<meta charset="UTF-8">`',
      'Escrever títulos de página específicos e distinguíveis',
      'Configurar o viewport para telas de celular',
      'Diagnosticar acentos trocados e páginas minúsculas no celular a partir dos sintomas',
    ],
    priorKnowledge: [
      'Diferenciar o conteúdo do `head` e do `body` (aula 2.2).',
      'Escrever elementos vazios e atributos (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: '`charset`: como ler os bytes do arquivo' },
      {
        type: 'paragraph',
        text: 'Um arquivo é uma sequência de bytes. Para transformá-los em letras, o navegador precisa saber qual **codificação de caracteres** foi usada ao salvar o arquivo. A codificação padrão da web é a **UTF-8**, capaz de representar acentos, cedilha e caracteres de praticamente todos os idiomas.',
      },
      {
        type: 'code',
        sample: html(`
          <head>
            <meta charset="UTF-8">
            <title>Inscrições abertas | Biblioteca do bairro</title>
          </head>
        `),
        explanation: [
          'O `charset` deve ser o **primeiro** elemento do `head`: a especificação exige que ele apareça nos primeiros 1024 bytes do arquivo, antes de qualquer texto com acento.',
          'A declaração precisa corresponder à codificação real do arquivo. Editores como o VS Code salvam em UTF-8 por padrão, e o nome da codificação aparece na barra de status.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Sintoma de codificação errada',
        text: 'Textos como "InformaÃ§Ã£o" no lugar de "Informação" indicam que o arquivo foi salvo em UTF-8, mas lido com outra codificação. Confira o `charset` e a codificação de salvamento do editor.',
      },
      { type: 'heading', text: '`title`: o nome da página fora dela' },
      {
        type: 'paragraph',
        text: 'O `title` aparece na aba do navegador, nos favoritos, no histórico e como título clicável nos resultados de busca. Leitores de tela o anunciam ao abrir a página. Por isso, ele deve permitir distinguir esta página das outras: comece pelo assunto específico e termine com o nome do site.',
      },
      {
        type: 'example',
        title: 'Títulos para as páginas de um mesmo site',
        text: 'Com várias abas abertas, só o início do título fica visível. Começar pelo assunto específico permite encontrar a aba certa.',
        sample: text(
          `
          Horários de funcionamento | Biblioteca do bairro
          Inscrições para o clube de leitura | Biblioteca do bairro
          Contato | Biblioteca do bairro
          `,
          'Bons títulos',
        ),
      },
      { type: 'heading', text: '`viewport`: a página no celular' },
      {
        type: 'paragraph',
        text: 'Quando os smartphones surgiram, quase nenhum site tinha sido pensado para telas pequenas. Para exibi-los, os navegadores móveis passaram a **simular uma tela larga**, de cerca de 980 pixels, e a reduzir a página inteira para caber na tela. O texto fica minúsculo, e a pessoa precisa ampliar com os dedos.',
      },
      {
        type: 'code',
        sample: html(`<meta name="viewport" content="width=device-width, initial-scale=1">`),
        explanation: [
          '`width=device-width` informa que a página foi preparada para a largura real do aparelho e desliga a simulação de tela larga.',
          '`initial-scale=1` define o zoom inicial em 100%.',
          'Essa linha é a condição para o design responsivo, estudado no CSS Básico, módulo 5. Sem ela, nenhuma media query de celular funciona como esperado.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Não use `user-scalable=no` nem `maximum-scale=1`. Eles impedem a ampliação com os dedos, recurso de que pessoas com baixa visão dependem.',
      },
      {
        type: 'comparison',
        title: 'Três versões do `head`',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <head>
                <title>Página</title>
                <meta name="viewport" content="width=device-width, user-scalable=no">
              </head>
            `),
            comment:
              'Sem `charset`, os acentos dependem da configuração do navegador. O título "Página" não identifica nada, e o `user-scalable=no` bloqueia o zoom de quem precisa dele.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <head>
                <title>Clube de leitura</title>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
              </head>
            `),
            comment:
              'Os três metadados estão presentes e o zoom é permitido. Mas o `charset` vem depois do `title`, que já tem texto, e o título não informa de qual site a página é.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>Inscrições para o clube de leitura | Biblioteca do bairro</title>
              </head>
            `),
            comment:
              'O `charset` vem primeiro, e o título começa pelo assunto e termina com o nome do site. Esse é o `head` mínimo que você vai usar em todas as páginas daqui em diante.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Provocando e corrigindo os sintomas',
        steps: [
          'Crie uma página com o parágrafo "Informação, ação e atenção" e o `head` completo. Abra no navegador.',
          'Troque o `charset` para `ISO-8859-1`, salve e recarregue. Observe os acentos e volte para `UTF-8`.',
          'Abra as ferramentas do desenvolvedor, ative o modo de dispositivo (ícone de celular ou Ctrl+Shift+M) e escolha um celular.',
          'Remova o `meta viewport`, recarregue e compare o tamanho do texto. Depois, restaure a linha.',
        ],
        expected:
          'Com `ISO-8859-1`, os acentos aparecem trocados, por exemplo "InformaÃ§Ã£o". Sem o viewport, o texto fica bem menor no modo celular, porque a página é desenhada para cerca de 980 pixels e reduzida. Com o viewport, o texto volta ao tamanho legível.',
        hint: 'Se o texto não mudar de tamanho, confira se o modo de dispositivo está ativo e recarregue a página depois de salvar.',
      },
    ],
    mistakes: [
      {
        title: '`charset` depois de textos com acento',
        description:
          'Se o `title` com acentos vier antes do `charset`, o navegador pode já ter começado a ler o arquivo com outra codificação. Mantenha o `charset` como primeira linha do `head`.',
      },
      {
        title: 'O mesmo título em todas as páginas',
        description:
          'Títulos iguais tornam abas, favoritos e resultados de busca indistinguíveis. Cada página deve ter um título que descreva o próprio conteúdo.',
      },
      {
        title: 'Bloquear o zoom',
        description:
          '`user-scalable=no` e `maximum-scale=1` impedem a ampliação e prejudicam pessoas com baixa visão. Use apenas `width=device-width, initial-scale=1`.',
      },
    ],
    reflection: [
      {
        question:
          'Uma página sem `meta viewport` parece correta no computador. Por que o problema só aparece no celular?',
        answer:
          'Porque no computador a janela já é larga e não há simulação. Só o navegador móvel simula uma tela de cerca de 980 pixels e reduz a página. O teste no modo de dispositivo, ou em um celular real, é o único modo de perceber o problema.',
      },
      {
        question: 'Quem "lê" o `title`, e o que cada um faz com ele?',
        answer:
          'O navegador o mostra na aba e no histórico; buscadores o usam como título do resultado; leitores de tela o anunciam ao abrir a página; e as pessoas o usam para identificar abas e favoritos. Todos dependem de um título específico.',
      },
    ],
    summary: [
      '`<meta charset="UTF-8">` vem primeiro no `head` e define como os bytes viram letras.',
      'O `title` identifica a página fora dela e deve começar pelo assunto específico.',
      '`<meta name="viewport" content="width=device-width, initial-scale=1">` desliga a simulação de tela larga no celular.',
      'Bloquear o zoom prejudica a acessibilidade.',
    ],
    glossary: [
      {
        term: 'Codificação de caracteres',
        definition: 'Regra que associa bytes a caracteres; na web, o padrão é a UTF-8.',
      },
      {
        term: 'UTF-8',
        definition: 'Codificação capaz de representar caracteres de praticamente todos os idiomas.',
      },
      {
        term: 'Viewport',
        definition: 'Área do navegador em que a página é desenhada.',
      },
      {
        term: 'Modo de dispositivo',
        definition:
          'Recurso das ferramentas do desenvolvedor que simula telas de celulares e tablets.',
      },
    ],
    nextStep:
      'O documento agora tem um `head` completo. A próxima aula trata da forma de escrever o código: indentação, comentários e convenções que tornam um documento legível para outras pessoas e para você no futuro.',
    selfCheck: [
      {
        question: 'Qual é o sintoma de um arquivo lido com a codificação errada?',
        answer: 'Acentos e caracteres especiais trocados por símbolos, como "Ã§" no lugar de "ç".',
      },
      {
        question: 'Escreva um bom `title` para a página de contato do site "Padaria Central".',
        answer: 'Por exemplo, `<title>Contato | Padaria Central</title>`.',
      },
      {
        question: 'O que `width=device-width` faz no `meta viewport`?',
        answer:
          'Informa que a página usa a largura real do aparelho, desligando a simulação de tela larga.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: '<meta>: The metadata element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/meta`,
      },
      {
        title: '<title>: The Document Title element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/title`,
      },
      {
        title: 'Viewport meta tag',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/meta/name/viewport`,
      },
    ],
  },
};
