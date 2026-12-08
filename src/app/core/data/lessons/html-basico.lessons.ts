import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, js, MDN, text } from './helpers';
import { MODULE_2A } from './html-basico.m2a.lessons';
import { MODULE_2B } from './html-basico.m2b.lessons';
import { MODULE_3A } from './html-basico.m3a.lessons';
import { MODULE_3B } from './html-basico.m3b.lessons';
import { MODULE_4A } from './html-basico.m4a.lessons';
import { MODULE_4B } from './html-basico.m4b.lessons';
import { MODULE_5A } from './html-basico.m5a.lessons';
import { MODULE_5B } from './html-basico.m5b.lessons';

// HTML Básico — Módulo 1: Introdução à web e ao HTML

const MODULE_1: CourseLessonContent = {
  'como-a-web-funciona-navegador-servidor-e-url': {
    introduction: [
      'Toda vez que você abre um site, uma pequena conversa acontece em poucos milissegundos: o seu navegador pede um arquivo a um computador do outro lado da internet, recebe a resposta e transforma esse arquivo em uma página. Entender essa conversa é o primeiro passo para criar páginas, porque é exatamente isso que você vai produzir: os arquivos que o navegador pede e exibe.',
      'Nesta aula você vai conhecer os três personagens principais dessa história, o **navegador**, o **servidor** e a **URL**, e acompanhar passo a passo o que acontece entre digitar um endereço e ver a página pronta.',
    ],
    objectives: [
      'Explicar o papel do navegador (cliente) e do servidor na web',
      'Identificar as partes de uma URL: protocolo, domínio e caminho',
      'Descrever o ciclo de requisição e resposta HTTP',
      'Reconhecer que uma página é formada por vários arquivos baixados separadamente',
    ],
    priorKnowledge: [
      'Usar um navegador para abrir sites e digitar endereços na barra de endereços.',
      'Nenhum conhecimento de programação é necessário: esta é a aula de abertura da trilha.',
    ],
    body: [
      { type: 'heading', text: 'Cliente e servidor' },
      {
        type: 'paragraph',
        text: 'A web funciona no modelo **cliente-servidor**. O cliente é o programa que pede algo: no nosso caso, o navegador (Chrome, Firefox, Edge, Safari). O servidor é um computador ligado à internet o tempo todo, com um programa que espera pedidos e responde com arquivos.',
      },
      {
        type: 'paragraph',
        text: 'Uma boa comparação é um restaurante: você (cliente) faz um pedido ao garçom, a cozinha (servidor) prepara e devolve o prato. Você não precisa saber como a cozinha funciona por dentro; basta fazer o pedido no formato que ela entende. Na web, esse formato combinado se chama **HTTP** (Hypertext Transfer Protocol).',
      },
      { type: 'heading', text: 'Anatomia de uma URL' },
      {
        type: 'paragraph',
        text: 'Para fazer um pedido, o navegador precisa saber **onde** está o recurso. É para isso que serve a URL (Uniform Resource Locator), o endereço que aparece na barra do navegador. Veja um exemplo e suas partes:',
      },
      {
        type: 'list',
        items: [
          '`https://` é o **protocolo**: as regras da conversa. O `s` de HTTPS indica que a comunicação é criptografada.',
          '`www.exemplo.com.br` é o **domínio**: o nome do servidor. Ele é traduzido para um número de IP pelo sistema de DNS, como uma agenda de contatos da internet.',
          '`/cursos/html` é o **caminho**: qual recurso você quer dentro daquele servidor.',
          '`?nivel=basico` é a **query string** (opcional): informações extras enviadas junto com o pedido.',
          '`#modulo-1` é o **fragmento** (opcional): aponta para um trecho da página. Ele não é enviado ao servidor; o próprio navegador o usa para rolar até a seção certa.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'O domínio é apenas um nome amigável. Computadores se encontram na rede por endereços IP (como `142.250.79.46`). O DNS faz essa tradução antes de qualquer arquivo ser pedido.',
      },
      { type: 'heading', text: 'O ciclo de requisição e resposta' },
      {
        type: 'paragraph',
        text: 'Quando você digita uma URL e pressiona Enter, acontece a seguinte sequência:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'O navegador consulta o DNS para descobrir o IP do domínio.',
          'Ele abre uma conexão com o servidor nesse IP.',
          'Envia uma **requisição** HTTP, por exemplo: "GET /cursos/html", que significa "me entregue o recurso /cursos/html".',
          'O servidor processa o pedido e devolve uma **resposta** com um código de status (`200` quando deu certo, `404` quando o recurso não existe) e o conteúdo, normalmente um documento HTML.',
          'O navegador lê o HTML e descobre que precisa de outros arquivos: folhas de estilo (CSS), scripts (JavaScript), imagens e fontes. Para cada um, faz uma nova requisição.',
          'Com tudo em mãos, o navegador monta e desenha a página na tela. Esse processo se chama **renderização**.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O formato de uma requisição é texto simples. Uma versão resumida do que o navegador envia é parecida com isto:',
      },
      {
        type: 'code',
        sample: text(
          `
          GET /cursos/html HTTP/1.1
          Host: www.exemplo.com.br
          Accept: text/html
          `,
          'Requisição HTTP (simplificada)',
        ),
        explanation: [
          'A primeira linha diz o **método** (`GET`, buscar), o caminho e a versão do protocolo.',
          '`Host` informa qual site é desejado, porque um mesmo servidor pode hospedar vários domínios.',
          '`Accept` avisa que tipo de conteúdo o navegador espera receber: aqui, um documento HTML.',
        ],
      },
      {
        type: 'example',
        title: 'Observando as requisições de uma página real',
        text: 'Abra qualquer site, pressione `F12` para abrir as ferramentas do desenvolvedor e vá até a aba **Network** (Rede). Atualize a página com `F5`. Cada linha da lista é uma requisição: o primeiro item costuma ser o documento HTML, seguido de arquivos `.css`, `.js`, imagens e fontes. A coluna **Status** mostra o código de resposta de cada um.',
        explanation: [
          'Repare que uma única página pode gerar dezenas de requisições.',
          'Se algum arquivo aparecer com status `404`, ele não foi encontrado, e a página pode ficar sem estilo ou sem imagem.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Você não precisa de um servidor para começar a estudar. O navegador também consegue abrir arquivos HTML direto do seu computador; nesse caso a URL começa com `file://` em vez de `https://`. É assim que você vai trabalhar nas próximas aulas.',
      },
      {
        type: 'comparison',
        title: 'Compartilhando o endereço de uma página',
        text: 'Uma pessoa quer enviar a um colega o endereço da agenda de eventos do site da biblioteca.',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(`file:///C:/Users/ana/Downloads/agenda.html`, 'Endereço enviado'),
            comment:
              'É o caminho de um arquivo no computador de quem enviou. O protocolo `file:` não passa por nenhum servidor: no computador do colega, esse arquivo não existe.',
          },
          {
            verdict: 'correta',
            sample: text(
              `http://bibliotecadobairro.exemplo/eventos/agenda.html`,
              'Endereço enviado',
            ),
            comment:
              'É uma URL real, com domínio e caminho, que qualquer pessoa pode abrir. Mas usa `http`: os dados trafegam sem criptografia, e os navegadores atuais marcam a página como "não segura".',
          },
          {
            verdict: 'melhor',
            sample: text(
              `https://bibliotecadobairro.exemplo/eventos/agenda.html`,
              'Endereço enviado',
            ),
            comment:
              'Mesmo recurso, com `https`: a conexão entre navegador e servidor é criptografada, e ninguém no caminho pode ler ou alterar a página. É o padrão esperado para qualquer site hoje.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Desmontando URLs reais',
        text: 'Escolha três endereços que você usa no dia a dia (um site de notícias, uma busca e uma página com `#` no final, se encontrar).',
        steps: [
          'Copie cada URL da barra de endereços para um arquivo de texto.',
          'Separe e nomeie as partes de cada uma: protocolo, domínio, caminho, query string e fragmento (algumas podem não existir).',
          'Abra as ferramentas do desenvolvedor (`F12`), vá à aba **Network** (Rede) e recarregue uma das páginas.',
          'Conte quantas requisições foram feitas e anote o tipo de três delas (documento, folha de estilo, script ou imagem).',
        ],
        expected:
          'Cada URL foi separada em partes, com as opcionais marcadas como ausentes quando não existirem. Na aba Network você deve ver uma primeira requisição do tipo documento (o HTML) e várias outras disparadas depois dela, o que confirma que a página é montada a partir de muitos arquivos.',
        hint: 'Na busca, o termo pesquisado aparece depois do `?`, em pares `nome=valor` separados por `&`. Se a lista da aba Network estiver vazia, mantenha a aba aberta e recarregue a página.',
      },
    ],
    mistakes: [
      {
        title: 'Achar que a internet e a web são a mesma coisa',
        description:
          'A internet é a rede física e lógica que conecta computadores. A web é um dos serviços que funcionam sobre ela, baseado em HTTP e páginas HTML. E-mail e jogos online, por exemplo, também usam a internet sem fazer parte da web.',
      },
      {
        title: 'Confundir o domínio com o caminho',
        description:
          'Em `https://loja.com/produtos/camiseta`, o domínio é apenas `loja.com`. Tudo o que vem depois da primeira barra é o caminho dentro daquele servidor. Essa distinção será importante quando você criar links entre páginas.',
      },
      {
        title: 'Pensar que a página chega pronta do servidor',
        description:
          'O servidor envia arquivos de texto. Quem interpreta o HTML, aplica o CSS, executa o JavaScript e desenha a página é o navegador. Por isso o mesmo site pode ter pequenas diferenças de aparência entre navegadores.',
      },
    ],
    summary: [
      'A web segue o modelo cliente-servidor: o navegador pede, o servidor responde.',
      'A URL indica o protocolo, o domínio e o caminho do recurso desejado.',
      'O DNS traduz o domínio para o endereço IP do servidor.',
      'Cada arquivo da página (HTML, CSS, JavaScript, imagens) é obtido por uma requisição HTTP separada.',
      'O navegador é responsável por montar e exibir a página a partir desses arquivos.',
    ],
    reflection: [
      {
        question:
          'Por que o fragmento (`#secao`) não é enviado ao servidor, enquanto a query string (`?busca=html`) é?',
        answer:
          'Porque o fragmento serve ao próprio navegador: indica um ponto dentro de um documento que ele já recebeu. A query string, por outro lado, muda o que o servidor deve devolver, como os resultados de uma busca; por isso precisa fazer parte da requisição.',
      },
      {
        question:
          'Uma página carrega o HTML, mas aparece sem cores e sem imagens. Com base no ciclo de requisição e resposta, o que pode ter acontecido?',
        answer:
          'O documento HTML foi entregue, mas as requisições seguintes, feitas para o CSS e para as imagens, falharam (por exemplo, com `404` por causa de um caminho errado). Como cada arquivo é pedido separadamente, uma parte da página pode chegar enquanto outra não. A aba Network mostra quais requisições falharam.',
      },
    ],
    glossary: [
      {
        term: 'Cliente',
        definition: 'Programa que faz pedidos a um servidor. Na web, normalmente o navegador.',
      },
      {
        term: 'Servidor',
        definition:
          'Computador com um programa que recebe requisições e devolve respostas, como arquivos HTML.',
      },
      {
        term: 'URL',
        definition:
          'Endereço de um recurso na web, formado por protocolo, domínio, caminho e partes opcionais.',
      },
      {
        term: 'HTTP',
        definition:
          'Protocolo que define o formato das requisições e respostas trocadas entre cliente e servidor; HTTPS é a versão criptografada.',
      },
      {
        term: 'DNS',
        definition: 'Sistema que traduz nomes de domínio em endereços IP.',
      },
      {
        term: 'Código de status',
        definition:
          'Número que resume o resultado de uma resposta HTTP, como `200` (sucesso) e `404` (não encontrado).',
      },
    ],
    nextStep:
      'A próxima aula mostra **o que vem dentro** das respostas que você acabou de observar: o HTML, o CSS e o JavaScript, e a responsabilidade de cada um na página.',
    selfCheck: [
      {
        question: 'Na URL `https://loja.com.br/produtos?cor=azul#avaliacoes`, qual é o caminho?',
        answer:
          '`/produtos`. O domínio é `loja.com.br`, a query string é `?cor=azul` e o fragmento é `#avaliacoes`.',
      },
      {
        question: 'O que significa uma resposta com status `404`?',
        answer:
          'Que o servidor recebeu o pedido, mas não encontrou o recurso solicitado naquele caminho.',
      },
      {
        question: 'Quem traduz `loja.com.br` para um endereço IP?',
        answer: 'O DNS, antes de o navegador abrir a conexão com o servidor.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'How the web works',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Getting_started/Web_standards/How_the_web_works`,
      },
      {
        title: 'What is a URL?',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Howto/Web_mechanics/What_is_a_URL`,
      },
      {
        title: 'An overview of HTTP',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTTP/Guides/Overview`,
      },
    ],
  },

  'o-papel-do-html-do-css-e-do-javascript': {
    introduction: [
      'Quase toda página da web é construída com três linguagens que trabalham juntas: **HTML**, **CSS** e **JavaScript**. Cada uma tem uma responsabilidade bem definida, e entender essa divisão evita um erro muito comum de quem está começando: tentar resolver com uma linguagem um problema que pertence a outra.',
      'Nesta aula você vai ver o que cada linguagem faz, como elas se conectam e por que manter essas responsabilidades separadas deixa o código mais fácil de manter.',
    ],
    objectives: [
      'Descrever a responsabilidade do HTML, do CSS e do JavaScript',
      'Reconhecer a qual camada pertence cada parte de uma interface',
      'Explicar como os três arquivos se ligam a uma mesma página',
      'Justificar a separação de responsabilidades entre estrutura, apresentação e comportamento',
    ],
    priorKnowledge: [
      'O ciclo de requisição e resposta e o fato de uma página ser formada por vários arquivos (aula 1.1).',
    ],
    body: [
      { type: 'heading', text: 'Três camadas, três responsabilidades' },
      {
        type: 'paragraph',
        text: 'Uma forma prática de entender as três linguagens é compará-las a uma casa:',
      },
      {
        type: 'list',
        items: [
          '**HTML é a estrutura**: paredes, portas e cômodos. Ele define o que existe na página e o significado de cada parte: isto é um título, isto é um parágrafo, isto é um botão, isto é uma lista.',
          '**CSS é a aparência**: pintura, iluminação e decoração. Ele define cores, tamanhos, espaçamentos, fontes e a posição dos elementos na tela.',
          '**JavaScript é o comportamento**: a parte elétrica e hidráulica. Ele faz a página reagir ao usuário: abrir um menu, validar um formulário, buscar dados novos sem recarregar a página.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O HTML é a única camada obrigatória. Uma página sem CSS fica simples, mas legível; sem JavaScript, perde interatividade, mas continua mostrando o conteúdo. Sem HTML, não existe página.',
      },
      { type: 'heading', text: 'Vendo as três camadas em um exemplo' },
      {
        type: 'paragraph',
        text: 'Imagine um botão que mostra uma mensagem quando clicado. Cada linguagem cuida de uma parte. Primeiro, o HTML diz que existe um botão e um parágrafo:',
      },
      {
        type: 'code',
        sample: html(
          `
          <button id="saudacao">Dizer olá</button>
          <p id="mensagem"></p>
          `,
          'index.html',
        ),
        explanation: [
          '`<button>` cria um botão. O texto entre as tags é o que aparece nele.',
          '`<p>` cria um parágrafo, por enquanto vazio.',
          'O atributo `id` dá um nome único a cada elemento, para que CSS e JavaScript consigam encontrá-los.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Em seguida, o CSS define a aparência do botão. Note que ele não cria nada novo: apenas estiliza o que o HTML já declarou.',
      },
      {
        type: 'code',
        sample: css(
          `
          #saudacao {
            padding: 12px 20px;
            border-radius: 8px;
            background: #2563eb;
            color: white;
          }
          `,
          'estilos.css',
        ),
        explanation: [
          '`#saudacao` seleciona o elemento cujo `id` é "saudacao".',
          'Cada linha dentro das chaves é uma **declaração**: uma propriedade (como `background`) e um valor (como `#2563eb`).',
        ],
      },
      {
        type: 'paragraph',
        text: 'Por fim, o JavaScript adiciona o comportamento: quando o botão for clicado, o texto do parágrafo muda.',
      },
      {
        type: 'code',
        sample: js(
          `
          const botao = document.querySelector('#saudacao');
          const mensagem = document.querySelector('#mensagem');

          botao.addEventListener('click', () => {
            mensagem.textContent = 'Olá! Bem-vindo ao DevMaster.';
          });
          `,
          'script.js',
        ),
        explanation: [
          '`document.querySelector` encontra um elemento da página a partir de um seletor, o mesmo tipo usado no CSS.',
          '`addEventListener("click", ...)` registra uma função que será executada a cada clique.',
          '`textContent` altera o texto do parágrafo. Você vai estudar tudo isso em detalhes no curso de JavaScript.',
        ],
      },
      { type: 'heading', text: 'Como os arquivos se conectam' },
      {
        type: 'paragraph',
        text: 'O navegador sempre começa pelo HTML. É dentro dele que indicamos quais arquivos CSS e JavaScript devem ser carregados:',
      },
      {
        type: 'code',
        sample: html(
          `
          <head>
            <link rel="stylesheet" href="estilos.css">
          </head>
          <body>
            <button id="saudacao">Dizer olá</button>
            <p id="mensagem"></p>
            <script src="script.js"></script>
          </body>
          `,
          'index.html',
        ),
        explanation: [
          '`<link rel="stylesheet">` carrega a folha de estilos. Ela fica no `<head>` para que a página já apareça estilizada.',
          '`<script src="...">` carrega o JavaScript. Colocá-lo no fim do `<body>` garante que os elementos já existam quando o script rodar.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Separação de responsabilidades',
        text: 'Manter estrutura, aparência e comportamento em arquivos separados permite mudar o visual inteiro de um site sem tocar no HTML, ou corrigir um script sem risco de quebrar o layout. Equipes profissionais organizam o código assim para que cada parte possa evoluir de forma independente.',
      },
      {
        type: 'comparison',
        title: 'Um aviso em vermelho',
        text: 'A página precisa de um aviso destacado em vermelho. Observe onde cada versão coloca a aparência.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`<p><font color="red">Inscrições encerradas</font></p>`),
            comment:
              'O elemento `font` é obsoleto: mistura aparência no HTML e não comunica que o texto é um aviso. Para mudar a cor de todos os avisos, seria preciso editar cada um, página por página.',
          },
          {
            verdict: 'correta',
            sample: html(`<p style="color: red">Inscrições encerradas</p>`),
            comment:
              'A cor agora é definida em CSS, a linguagem certa para a aparência. Mas o estilo está preso a este parágrafo: outros avisos precisariam repetir a mesma declaração.',
          },
          {
            verdict: 'melhor',
            sample: html(`<p class="aviso">Inscrições encerradas</p>`),
            comment:
              'O HTML diz apenas o que o conteúdo é (um aviso, pela classe), e uma folha de estilos define `.aviso { color: red; }` uma única vez para todo o site. Cada linguagem cuida de sua responsabilidade.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Classificando as camadas de uma interface',
        text: 'Abra a página inicial de um site que você conhece e observe-a com atenção.',
        steps: [
          'Liste cinco partes que você vê: por exemplo, o título principal, o menu, a cor do fundo, um botão que abre algo e um campo de busca.',
          'Para cada parte, escreva qual camada é responsável por ela: estrutura (HTML), aparência (CSS) ou comportamento (JavaScript). Algumas partes envolvem mais de uma camada.',
          'Pressione `F12`, abra a aba **Elements** (Elementos) e procure no HTML um dos itens da sua lista.',
        ],
        expected:
          'O título e o menu existem no HTML (estrutura); cores, tamanhos e posições vêm do CSS; ações como abrir um menu ou sugerir termos de busca dependem de JavaScript. Um botão, por exemplo, é estrutura (o elemento existe no HTML), aparência (cor e formato) e comportamento (o que acontece ao clicar).',
        hint: 'Pergunte-se: "isso continuaria existindo se eu removesse o CSS?" Se sim, é conteúdo do HTML. "Isso muda quando eu interajo?" Então provavelmente há JavaScript envolvido.',
      },
    ],
    mistakes: [
      {
        title: 'Usar HTML para definir aparência',
        description:
          'Escolher `<h1>` só porque o texto fica grande, ou usar várias quebras de linha `<br>` para criar espaço, mistura estrutura com aparência. Escolha a tag pelo significado do conteúdo e ajuste tamanho e espaçamento no CSS.',
        sample: html(
          `
          <!-- Evite: <br> usado apenas para dar espaço -->
          <p>Primeiro parágrafo</p>
          <br><br><br>
          <p>Segundo parágrafo</p>
          `,
        ),
      },
      {
        title: 'Achar que JavaScript é obrigatório para tudo',
        description:
          'Muitos comportamentos já vêm prontos no HTML: links navegam, formulários enviam dados e o elemento `<details>` abre e fecha conteúdo sem nenhuma linha de JavaScript. Use JavaScript quando o HTML e o CSS não resolverem.',
      },
      {
        title: 'Confundir JavaScript com Java',
        description:
          'Apesar do nome parecido, são linguagens diferentes, criadas por empresas diferentes e com propósitos diferentes. JavaScript é a linguagem nativa dos navegadores.',
      },
    ],
    summary: [
      'HTML define a estrutura e o significado do conteúdo.',
      'CSS define a aparência: cores, espaçamentos, tipografia e layout.',
      'JavaScript define o comportamento e a interação com o usuário.',
      'O HTML é o ponto de partida e carrega o CSS com `<link>` e o JavaScript com `<script>`.',
      'Separar as responsabilidades torna o código mais fácil de entender e manter.',
    ],
    reflection: [
      {
        question:
          'Se o CSS de um site não carregar, a página continua utilizável? Por que isso importa?',
        answer:
          'Em geral, sim: o conteúdo e os links continuam lá, apenas sem a aparência planejada. Isso acontece porque a estrutura está no HTML, separada da apresentação. Essa separação é o que permite que a página funcione em conexões ruins, em leitores de tela e em dispositivos diferentes.',
      },
      {
        question:
          'Por que não é uma boa ideia escrever a aparência diretamente no HTML, mesmo que funcione?',
        answer:
          'Porque mistura duas responsabilidades no mesmo lugar. Para mudar uma cor usada em vinte páginas, seria preciso editar as vinte. Com o CSS em um arquivo separado, a decisão fica em um único ponto, e o HTML continua descrevendo apenas o que o conteúdo é.',
      },
    ],
    glossary: [
      {
        term: 'Estrutura',
        definition:
          'O conteúdo e o seu significado: títulos, parágrafos, listas, links. É a camada do HTML.',
      },
      {
        term: 'Apresentação',
        definition:
          'A aparência do conteúdo: cores, fontes, espaçamentos e layout. É a camada do CSS.',
      },
      {
        term: 'Comportamento',
        definition: 'O que a página faz em resposta a ações ou eventos. É a camada do JavaScript.',
      },
      {
        term: 'Separação de responsabilidades',
        definition:
          'Princípio de manter cada parte do sistema cuidando de uma única função, o que facilita entender e manter o código.',
      },
    ],
    nextStep:
      'Para escrever as três camadas você precisa de um ambiente de trabalho. A próxima aula prepara o editor de código, a pasta do projeto e o navegador.',
    selfCheck: [
      {
        question: 'A cor de fundo de um botão é responsabilidade de qual camada?',
        answer: 'Do CSS, que cuida da apresentação.',
      },
      {
        question:
          'Qual elemento do HTML carrega uma folha de estilos externa? E um arquivo JavaScript?',
        answer:
          '`<link rel="stylesheet" href="...">` para o CSS e `<script src="..."></script>` para o JavaScript.',
      },
      {
        question: 'Uma página precisa de JavaScript para exibir um texto e um link?',
        answer: 'Não. Texto e links são estrutura e funcionam apenas com HTML.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'HTML: HyperText Markup Language',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML`,
      },
      {
        title: 'CSS: Cascading Style Sheets',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS`,
      },
      {
        title: 'JavaScript',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript`,
      },
    ],
  },

  'preparando-o-ambiente-editor-de-codigo-e-navegador': {
    introduction: [
      'Para escrever HTML você precisa de apenas duas ferramentas: um **editor de código**, onde os arquivos são criados, e um **navegador**, onde o resultado é visualizado. As duas são gratuitas e funcionam em Windows, macOS e Linux.',
      'Nesta aula você vai preparar esse ambiente, organizar uma pasta de projeto e conhecer o fluxo de trabalho que vai usar em todo o curso: editar, salvar e atualizar o navegador.',
    ],
    objectives: [
      'Instalar e configurar um editor de código',
      'Organizar uma pasta de projeto com nomes de arquivos adequados',
      'Abrir um arquivo HTML no navegador e ver as alterações',
      'Localizar o HTML, os estilos, os erros e os arquivos carregados nas ferramentas do desenvolvedor',
    ],
    priorKnowledge: [
      'Criar, renomear e mover arquivos e pastas no seu sistema operacional.',
      'A ideia de que o navegador monta a página a partir de arquivos HTML, CSS e JavaScript (aulas 1.1 e 1.2).',
    ],
    body: [
      { type: 'heading', text: 'Por que usar um editor de código' },
      {
        type: 'paragraph',
        text: 'Um arquivo HTML é texto puro. Em teoria, até o Bloco de Notas serve para escrevê-lo. Mas um editor de código oferece recursos que aceleram o trabalho e evitam erros: **destaque de sintaxe** (cores diferentes para tags, atributos e textos), **autocompletar**, indentação automática e a visão de todos os arquivos do projeto ao mesmo tempo.',
      },
      {
        type: 'paragraph',
        text: 'O editor mais usado atualmente é o **Visual Studio Code** (VS Code), gratuito e mantido pela Microsoft. Ele é o recomendado neste curso, mas qualquer editor de código funciona.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Não use editores de texto formatado, como Word ou Google Docs. Eles salvam informações de formatação junto com o texto e trocam aspas retas (`"`) por aspas curvas, o que quebra o código.',
      },
      { type: 'heading', text: 'Organizando a pasta do projeto' },
      {
        type: 'paragraph',
        text: 'Crie uma pasta para seus estudos, por exemplo `estudos-html`, e abra-a no VS Code pelo menu **File > Open Folder**. Trabalhar com a pasta aberta (e não com arquivos soltos) permite ver e criar arquivos pela barra lateral do editor. Uma estrutura simples para começar:',
      },
      {
        type: 'code',
        sample: text(
          `
          estudos-html/
          ├── index.html
          ├── sobre.html
          └── imagens/
              └── foto-perfil.jpg
          `,
          'Estrutura de pastas',
        ),
        explanation: [
          '`index.html` é o nome convencional da página principal. Servidores abrem esse arquivo automaticamente quando nenhum outro é indicado.',
          'Imagens e outros recursos ficam em pastas próprias, o que mantém o projeto organizado conforme cresce.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Siga estas regras ao nomear arquivos e pastas. Elas evitam problemas quando o site for publicado em um servidor:',
      },
      {
        type: 'list',
        items: [
          'Use apenas letras minúsculas: muitos servidores diferenciam `Foto.jpg` de `foto.jpg`.',
          'Não use espaços nem acentos: prefira `minha-pagina.html` a `Minha Página.html`.',
          'Separe palavras com hífen, que é o padrão mais legível em URLs.',
          'Mantenha a extensão correta: `.html` para páginas, `.css` para estilos, `.js` para scripts.',
        ],
      },
      { type: 'heading', text: 'O fluxo de trabalho: editar, salvar, atualizar' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Crie ou edite o arquivo no VS Code.',
          'Salve com `Ctrl + S` (`Cmd + S` no macOS). O navegador só enxerga o que foi salvo.',
          'Abra o arquivo no navegador: dê dois cliques nele no explorador de arquivos ou arraste-o para uma aba.',
          'A cada nova alteração, salve e atualize a aba com `F5` (`Cmd + R` no macOS).',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Ative o salvamento automático no VS Code em **File > Auto Save**. Assim você elimina o erro mais comum de iniciantes: alterar o código, esquecer de salvar e achar que a mudança não funcionou.',
      },
      { type: 'heading', text: 'Conhecendo as ferramentas do desenvolvedor' },
      {
        type: 'paragraph',
        text: 'Todo navegador moderno tem as **ferramentas do desenvolvedor** (DevTools). Abra com `F12` ou clicando com o botão direito em qualquer parte da página e escolhendo **Inspecionar**. As abas que você mais vai usar:',
      },
      {
        type: 'list',
        items: [
          '**Elements** (Elementos): mostra o HTML da página como o navegador o entendeu e os estilos aplicados a cada elemento.',
          '**Console**: exibe mensagens e erros, principalmente de JavaScript.',
          '**Network** (Rede): lista os arquivos baixados, como você viu na primeira aula.',
        ],
      },
      {
        type: 'example',
        title: 'Testando o ambiente',
        text: 'Crie o arquivo `index.html` na pasta do projeto, escreva a linha abaixo, salve e abra no navegador. Depois altere o texto, salve e atualize a página para confirmar que o fluxo está funcionando.',
        sample: html(`<h1>Meu ambiente está pronto!</h1>`, 'index.html'),
        explanation: [
          'Se o título aparece grande e em negrito, o navegador interpretou a tag `<h1>` corretamente.',
          'Se aparecer o texto com os sinais `<h1>` visíveis, o arquivo provavelmente foi salvo com a extensão errada, como `index.html.txt`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Três formas de começar um projeto',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(
              `
              Escrever o HTML em um processador de textos (Word, Google Docs)
              e salvar como "pagina.html.docx" na Área de Trabalho.
              `,
              'Fluxo',
            ),
            comment:
              'Processadores de texto acrescentam formatação própria e trocam aspas retas por aspas curvas, que o HTML não reconhece. O arquivo nem chega a ser um `.html`.',
          },
          {
            verdict: 'correta',
            sample: text(
              `
              Escrever no Bloco de Notas, salvar como "index.html"
              e abrir com dois cliques no navegador.
              `,
              'Fluxo',
            ),
            comment:
              'Funciona: é texto puro com a extensão certa. Mas não há destaque de sintaxe, indentação automática nem aviso de tags sem fechamento, e é fácil salvar como `index.html.txt` sem perceber.',
          },
          {
            verdict: 'melhor',
            sample: text(
              `
              Criar a pasta "meu-site", abri-la no VS Code,
              criar "index.html" dentro dela e manter o navegador ao lado:
              editar → salvar (Ctrl+S) → atualizar (F5).
              `,
              'Fluxo',
            ),
            comment:
              'O editor mostra a pasta inteira, destaca erros e formata o código. A pasta do projeto concentra todos os arquivos desde o início, e o ciclo editar-salvar-atualizar fica rápido.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Montando e verificando o ambiente',
        steps: [
          'Crie uma pasta chamada `meu-primeiro-site` e abra a pasta inteira no editor (no VS Code, **File > Open Folder**).',
          'Crie dentro dela um arquivo `index.html` com o conteúdo abaixo e salve.',
          'Abra o arquivo no navegador (arraste-o para a janela ou dê dois cliques).',
          'Troque o texto do parágrafo no editor, salve e atualize o navegador (`F5`).',
          'Pressione `F12` e encontre o seu parágrafo na aba **Elements**.',
        ],
        sample: html(
          `
        <!DOCTYPE html>
        <html lang="pt-BR">
          <head>
            <meta charset="UTF-8">
            <title>Teste do ambiente</title>
          </head>
          <body>
            <p>Meu ambiente está funcionando.</p>
          </body>
        </html>
      `,
          'index.html',
        ),
        expected:
          'A barra de título da aba mostra "Teste do ambiente", o parágrafo aparece com acentos corretos e a alteração surge depois de salvar e atualizar. Na aba Elements, o `<p>` aparece dentro do `<body>`.',
        hint: 'Se a alteração não aparecer, confira se o arquivo foi salvo (muitos editores mostram um ponto na aba quando há mudanças não salvas) e se o navegador está mostrando o mesmo arquivo que você editou: o caminho aparece na barra de endereços.',
      },
    ],
    mistakes: [
      {
        title: 'Extensão `.txt` escondida pelo sistema',
        description:
          'O Windows oculta extensões conhecidas por padrão. Um arquivo criado no Bloco de Notas pode se chamar `index.html.txt` sem que você perceba. Ative a exibição de extensões no explorador de arquivos ou crie os arquivos direto pelo editor.',
      },
      {
        title: 'Editar um arquivo e abrir outro no navegador',
        description:
          'É comum ter cópias do mesmo arquivo em pastas diferentes. Confira na barra de endereço do navegador qual caminho está aberto e compare com o arquivo do editor.',
      },
      {
        title: 'Nomes com espaços e acentos',
        description:
          'Um arquivo chamado `Página Inicial.html` funciona no seu computador, mas gera URLs como `P%C3%A1gina%20Inicial.html` e pode falhar em servidores. Use `pagina-inicial.html`.',
      },
    ],
    summary: [
      'Um editor de código e um navegador são suficientes para começar.',
      'Abra a pasta do projeto inteira no editor, não arquivos soltos.',
      'Nomeie arquivos em minúsculas, sem espaços e sem acentos, separando palavras com hífen.',
      'O ciclo de trabalho é editar, salvar e atualizar o navegador.',
      'As ferramentas do desenvolvedor (`F12`) mostram o HTML, os estilos, os erros e os arquivos carregados.',
    ],
    reflection: [
      {
        question: 'Por que abrir a pasta inteira no editor é melhor do que abrir arquivos soltos?',
        answer:
          'Porque um site é um conjunto de arquivos que se referenciam (HTML que carrega CSS, imagens, scripts). Com a pasta aberta, o editor mostra a estrutura do projeto, sugere caminhos e permite buscar em todos os arquivos, o que evita erros de caminho e arquivos esquecidos.',
      },
      {
        question:
          'Você alterou um estilo no DevTools e a página ficou certa. Ao atualizar, a mudança sumiu. O que isso revela sobre o papel do DevTools?',
        answer:
          'Que o DevTools altera apenas a cópia da página carregada na memória do navegador, não o arquivo no disco. Ele serve para inspecionar e testar; a correção definitiva precisa ser feita no arquivo, no editor.',
      },
    ],
    glossary: [
      {
        term: 'Editor de código',
        definition:
          'Programa para escrever código com recursos como destaque de sintaxe, autocompletar e busca no projeto.',
      },
      {
        term: 'Pasta do projeto',
        definition:
          'Pasta que reúne todos os arquivos de um site e que é aberta inteira no editor.',
      },
      {
        term: 'Ferramentas do desenvolvedor (DevTools)',
        definition:
          'Painéis do navegador, abertos com `F12`, que mostram o HTML, os estilos, o console e a rede da página.',
      },
      {
        term: 'Extensão de arquivo',
        definition:
          'Final do nome do arquivo, como `.html` ou `.css`, que indica o tipo de conteúdo.',
      },
    ],
    nextStep:
      'Com o ambiente pronto, a próxima aula escreve o primeiro documento HTML completo, explicando cada parte da sua estrutura.',
    selfCheck: [
      {
        question:
          'Qual nome de arquivo é mais adequado: `Minha Página.html`, `minha-pagina.html` ou `MinhaPágina.HTML`?',
        answer:
          '`minha-pagina.html`: minúsculas, sem espaços e sem acentos, com hífen separando as palavras.',
      },
      {
        question: 'Qual é o ciclo de trabalho ao editar uma página localmente?',
        answer: 'Editar no editor, salvar o arquivo e atualizar o navegador.',
      },
      {
        question: 'Em qual aba do DevTools você confere se um arquivo CSS foi carregado?',
        answer: 'Na aba **Network** (Rede), que lista cada arquivo pedido e o status da resposta.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Installing basic software',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Getting_started/Environment_setup/Installing_software`,
      },
      {
        title: 'Dealing with files',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files`,
      },
      {
        title: 'Documentação do Visual Studio Code',
        source: 'Visual Studio Code (em inglês)',
        url: 'https://code.visualstudio.com/docs',
      },
    ],
  },

  'seu-primeiro-arquivo-html': {
    introduction: [
      'Chegou a hora de escrever uma página completa. Até aqui você viu tags isoladas, mas todo documento HTML segue uma **estrutura básica** que diz ao navegador que tipo de documento é, em que idioma está escrito, como os caracteres foram codificados e qual é o conteúdo visível.',
      'Nesta aula você vai entender cada linha dessa estrutura, aprender a anatomia de um elemento HTML e montar sua primeira página com título, parágrafos e um link.',
    ],
    objectives: [
      'Escrever a estrutura básica de um documento HTML5',
      'Explicar a função de `<!DOCTYPE>`, `<html>`, `<head>` e `<body>`',
      'Identificar tags de abertura e fechamento, atributos e conteúdo',
      'Aninhar e indentar elementos corretamente',
    ],
    priorKnowledge: [
      'Ambiente preparado: editor com a pasta do projeto aberta e o ciclo editar, salvar e atualizar (aula 1.3).',
      'O papel do HTML como camada de estrutura (aula 1.2).',
    ],
    body: [
      { type: 'heading', text: 'Anatomia de um elemento' },
      {
        type: 'paragraph',
        text: 'HTML é uma linguagem de **marcação**: você envolve o conteúdo com tags que dizem o que ele é. Um **elemento** é formado por uma tag de abertura, o conteúdo e uma tag de fechamento:',
      },
      {
        type: 'code',
        sample: html(`<a href="https://www.devmaster.com.br">Visite o DevMaster</a>`),
        explanation: [
          '`<a ...>` é a **tag de abertura**. `a` é o nome do elemento (de "anchor", âncora), usado para links.',
          '`href="..."` é um **atributo**: uma informação extra sobre o elemento. Atributos ficam na tag de abertura, no formato `nome="valor"`.',
          '`Visite o DevMaster` é o **conteúdo**, o texto que aparece na página.',
          '`</a>` é a **tag de fechamento**, com uma barra antes do nome.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Alguns elementos não têm conteúdo e, por isso, não têm tag de fechamento. São os **elementos vazios**, como `<img>` (imagem), `<br>` (quebra de linha) e `<meta>`.',
      },
      { type: 'heading', text: 'A estrutura básica de um documento' },
      {
        type: 'paragraph',
        text: 'Todo documento HTML começa com o mesmo esqueleto. No VS Code, digite `!` em um arquivo `.html` vazio e pressione `Tab` para gerá-lo automaticamente. Mas é importante entender cada parte:',
      },
      {
        type: 'code',
        sample: html(
          `
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Minha primeira página</title>
            </head>
            <body>
              <h1>Olá, mundo!</h1>
              <p>Esta é a minha primeira página em HTML.</p>
            </body>
          </html>
          `,
          'index.html',
        ),
        explanation: [
          '`<!DOCTYPE html>` informa que o documento usa o HTML moderno (HTML5). Sem ele, o navegador entra no "modo de compatibilidade" e pode exibir a página de forma inconsistente.',
          '`<html lang="pt-BR">` é o elemento raiz, que envolve todo o resto. O atributo `lang` indica o idioma, usado por leitores de tela para pronunciar o texto corretamente e por buscadores.',
          '`<head>` guarda informações **sobre** a página, que não aparecem no conteúdo: codificação, título, folhas de estilo.',
          '`<meta charset="UTF-8">` define a codificação de caracteres. Sem ela, acentos como "ç" e "ã" podem aparecer como símbolos estranhos.',
          '`<meta name="viewport" ...>` faz a página se adaptar à largura de celulares em vez de exibir uma versão de desktop miniaturizada.',
          '`<title>` define o texto da aba do navegador e o título exibido nos resultados de busca.',
          '`<body>` contém tudo o que aparece na tela.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'O `<title>` não é a mesma coisa que o `<h1>`. O primeiro aparece na aba do navegador; o segundo é o título principal visível dentro da página.',
      },
      { type: 'heading', text: 'Aninhamento e indentação' },
      {
        type: 'paragraph',
        text: 'Elementos podem conter outros elementos. Isso se chama **aninhamento**, e cria uma relação de pai e filho: no exemplo acima, `<body>` é pai de `<h1>` e de `<p>`. A regra é simples: **o último elemento aberto é o primeiro a ser fechado**.',
      },
      {
        type: 'code',
        sample: html(
          `
          <!-- Correto: <strong> abre e fecha dentro de <p> -->
          <p>Estudar HTML é <strong>essencial</strong> para a web.</p>

          <!-- Incorreto: as tags se cruzam -->
          <p>Estudar HTML é <strong>essencial</p></strong>
          `,
        ),
        explanation: [
          'Tudo entre `<!--` e `-->` é um **comentário**: o navegador ignora e o texto não aparece na página.',
          'No exemplo incorreto, o navegador tenta "consertar" o erro por conta própria, e o resultado pode ser diferente do esperado.',
        ],
      },
      {
        type: 'paragraph',
        text: 'A **indentação** (o recuo no início das linhas) não muda o resultado na tela, mas mostra visualmente quem está dentro de quem. Use dois espaços por nível, como nos exemplos desta aula.',
      },
      {
        type: 'example',
        title: 'Uma página de apresentação',
        text: 'Junte o que você aprendeu em uma página sobre você. Copie o código, troque os textos pelos seus dados, salve e abra no navegador.',
        sample: html(
          `
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Ana Souza | Estudante de programação</title>
            </head>
            <body>
              <h1>Ana Souza</h1>
              <p>Estou aprendendo a criar páginas para a web.</p>
              <p>Meu objetivo é me tornar <strong>desenvolvedora front-end</strong>.</p>
              <p>Estudo pelo <a href="https://www.devmaster.com.br">DevMaster</a>.</p>
            </body>
          </html>
          `,
          'index.html',
        ),
        explanation: [
          '`<strong>` indica um trecho de grande importância; o navegador o exibe em negrito.',
          'O link usa `<a>` com o atributo `href` apontando para o endereço de destino.',
          'Confira a aba do navegador: o texto exibido é o do `<title>`.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Para checar se o seu HTML está correto, use o validador oficial do W3C (link nas referências). Ele aponta tags não fechadas, atributos inválidos e outros problemas.',
      },
      {
        type: 'comparison',
        title: 'Três versões do mesmo documento',
        text: 'As três versões abaixo exibem o mesmo texto. A diferença está no que acontece fora da sua tela: acentuação, idioma, celulares e manutenção.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(
              `
            <html>
            <title>Receitas</title>
            <h1>Receitas da vovó
            <p>Bolo de cenoura e pão de queijo.</p>
            </html>
          `,
              'index.html',
            ),
            comment:
              'Sem `<!DOCTYPE html>`, o navegador entra no modo de compatibilidade (quirks mode). Sem `charset`, os acentos podem virar símbolos estranhos. O `<h1>` não foi fechado, e não há `<head>` nem `<body>`: o navegador tenta adivinhar a estrutura, e cada navegador pode adivinhar de um jeito.',
          },
          {
            verdict: 'correta',
            sample: html(
              `
            <!DOCTYPE html>
            <html>
            <head>
            <meta charset="UTF-8">
            <title>Receitas</title>
            </head>
            <body>
            <h1>Receitas da vovó</h1>
            <p>Bolo de cenoura e pão de queijo.</p>
            </body>
            </html>
          `,
              'index.html',
            ),
            comment:
              'A estrutura obrigatória está completa e todas as tags estão fechadas. Ainda faltam o idioma da página e a adaptação a celulares, e a falta de indentação dificulta enxergar o que está dentro de quê.',
          },
          {
            verdict: 'melhor',
            sample: html(
              `
            <!DOCTYPE html>
            <html lang="pt-BR">
              <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Receitas da vovó</title>
              </head>
              <body>
                <h1>Receitas da vovó</h1>
                <p>Bolo de cenoura e pão de queijo.</p>
              </body>
            </html>
          `,
              'index.html',
            ),
            comment:
              '`lang="pt-BR"` permite que leitores de tela pronunciem o texto corretamente e que o navegador ofereça tradução; `viewport` faz a página se ajustar à largura do celular. A indentação mostra o aninhamento de relance. Esta é a base que você vai repetir em todos os projetos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Escrevendo a estrutura de memória',
        text: 'Feche esta aula ou role a página para não ver os exemplos.',
        steps: [
          'Em um arquivo novo, `sobre.html`, escreva de memória a estrutura completa de um documento HTML5.',
          'No `<body>`, coloque um título `<h1>` com o seu nome e dois parágrafos sobre você.',
          'Abra o arquivo no navegador e confira se os acentos aparecem corretamente.',
          'Compare o seu arquivo com a versão "melhor" da comparação acima e anote o que faltou.',
        ],
        expected:
          'O documento começa com `<!DOCTYPE html>`, tem `<html lang="pt-BR">` como raiz, um `<head>` com `charset`, `viewport` e `<title>`, e um `<body>` com o título e os parágrafos. Todas as tags estão fechadas na ordem inversa da abertura, e a indentação mostra o aninhamento.',
        hint: 'Se os acentos aparecerem trocados por símbolos, falta (ou está fora do lugar) o `<meta charset="UTF-8">`, que deve ser uma das primeiras linhas do `<head>`.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer de fechar uma tag',
        description:
          'Um `<strong>` sem `</strong>` deixa todo o texto seguinte em negrito. Quando algo "vaza" para o resto da página, procure a tag que ficou aberta.',
        sample: html(
          `<p>Texto com <strong>destaque.</p>\n<p>Este parágrafo também ficará em negrito.</p>`,
        ),
      },
      {
        title: 'Colocar conteúdo visível dentro do `<head>`',
        description:
          'Títulos, parágrafos e imagens devem ficar no `<body>`. O `<head>` é reservado para informações sobre o documento.',
      },
      {
        title: 'Esquecer o `<meta charset="UTF-8">`',
        description:
          'Sem a codificação declarada, palavras como "programação" podem aparecer como "programaÃ§Ã£o". Mantenha essa linha como a primeira dentro do `<head>`.',
      },
      {
        title: 'Esquecer as aspas nos valores de atributos',
        description:
          'Valores sem aspas quebram quando contêm espaços. Escreva sempre `href="pagina.html"`, com aspas.',
      },
    ],
    summary: [
      'Um elemento é formado por tag de abertura, conteúdo e tag de fechamento; atributos ficam na tag de abertura.',
      'Todo documento começa com `<!DOCTYPE html>` e tem `<html>` como elemento raiz.',
      '`<head>` contém informações sobre a página; `<body>` contém o conteúdo visível.',
      '`lang`, `charset` e `viewport` garantem idioma, acentuação e adaptação a celulares.',
      'Elementos aninhados devem ser fechados na ordem inversa em que foram abertos.',
    ],
    reflection: [
      {
        question:
          'Por que o conteúdo do `<head>` não aparece na página, se ele também está no arquivo HTML?',
        answer:
          'Porque o `<head>` guarda informações **sobre** o documento (metadados), como codificação, título da aba e configurações para celulares. Ele é lido pelo navegador e por outros programas, como buscadores, mas não é conteúdo a ser exibido. O que o usuário vê fica no `<body>`.',
      },
      {
        question:
          'O navegador exibiu corretamente uma página com uma tag sem fechamento. Isso significa que o código está correto?',
        answer:
          'Não. O navegador corrige erros automaticamente para mostrar algo, mas a correção é uma adivinhação e pode mudar a estrutura de formas inesperadas, afetando estilos, scripts e leitores de tela. Código correto não depende da tolerância do navegador.',
      },
    ],
    glossary: [
      {
        term: 'Elemento',
        definition:
          'Unidade da estrutura HTML, normalmente formada por tag de abertura, conteúdo e tag de fechamento.',
      },
      {
        term: 'Tag',
        definition: 'Marcação entre `<` e `>` que abre ou fecha um elemento, como `<p>` e `</p>`.',
      },
      {
        term: 'Atributo',
        definition:
          'Informação adicional escrita na tag de abertura, no formato `nome="valor"`, como `lang="pt-BR"`.',
      },
      {
        term: 'Aninhamento',
        definition:
          'Colocação de elementos dentro de outros; os internos devem ser fechados antes dos externos.',
      },
      {
        term: 'Metadados',
        definition:
          'Informações sobre o documento, colocadas no `<head>`, como `charset` e `title`.',
      },
    ],
    nextStep:
      'A próxima aula, **Tags, elementos e atributos** (módulo 2), aprofunda a anatomia vista aqui: elementos vazios, regras de atributos e como consultar a referência de cada elemento.',
    selfCheck: [
      {
        question: 'Qual é a primeira linha de um documento HTML5?',
        answer: '`<!DOCTYPE html>`, que faz o navegador usar o modo padrão de renderização.',
      },
      {
        question: 'Em qual parte do documento fica o `<title>`?',
        answer:
          'No `<head>`. Ele define o texto da aba do navegador, não um título visível na página.',
      },
      {
        question: 'O trecho `<p><strong>Olá</p></strong>` está correto?',
        answer:
          'Não. Os elementos foram fechados fora de ordem; o correto é `<p><strong>Olá</strong></p>`.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Getting started with HTML',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax`,
      },
      {
        title: 'Learn HTML',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/html',
      },
      {
        title: 'Markup Validation Service',
        source: 'W3C',
        url: 'https://validator.w3.org/',
      },
    ],
  },
};

export const CONTENT: CourseLessonContent = {
  ...MODULE_1,
  ...MODULE_2A,
  ...MODULE_2B,
  ...MODULE_3A,
  ...MODULE_3B,
  ...MODULE_4A,
  ...MODULE_4B,
  ...MODULE_5A,
  ...MODULE_5B,
};
