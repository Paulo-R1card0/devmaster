import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Básico — Módulo 3: Textos, links e imagens (aulas 3.4 e 3.5)

export const MODULE_3B: CourseLessonContent = {
  'imagens-e-texto-alternativo': {
    introduction: [
      'Imagens explicam, ilustram e emocionam, mas nem todas as pessoas as veem: há quem use leitor de tela, quem navegue com imagens desligadas para economizar dados e casos em que o arquivo simplesmente não carrega. Em todas essas situações, o que sobra é o **texto alternativo**.',
      'Nesta aula você vai inserir imagens com `img`, escrever textos alternativos de acordo com a função de cada imagem, informar as dimensões para evitar saltos na página e escolher o formato de arquivo adequado.',
    ],
    objectives: [
      'Inserir imagens com o elemento `img` e os atributos `src` e `alt`',
      'Escrever textos alternativos de acordo com a função da imagem no contexto',
      'Usar `alt=""` em imagens decorativas',
      'Usar `width` e `height` para reservar o espaço da imagem',
      'Escolher entre JPEG, PNG, SVG e WebP conforme o tipo de imagem',
    ],
    priorKnowledge: [
      'Escrever caminhos relativos (aula 3.3).',
      'Reconhecer elementos vazios (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'O elemento `img`' },
      {
        type: 'code',
        sample: html(
          `<img src="imagens/horta.jpg" alt="Canteiro com alfaces e cebolinhas em vasos" width="800" height="533">`,
        ),
        explanation: [
          '`img` é um elemento vazio: tudo o que ele precisa está nos atributos.',
          '`src` indica o arquivo, com as mesmas regras de caminho dos links.',
          '`alt` traz o texto que substitui a imagem quando ela não é vista. É obrigatório.',
          '`width` e `height` informam as dimensões originais, em pixels, sem unidade.',
        ],
      },
      { type: 'heading', text: 'O texto alternativo depende da função da imagem' },
      {
        type: 'paragraph',
        text: 'Não existe um texto alternativo certo para uma imagem isolada; existe um certo para **a imagem naquele contexto**. A pergunta-guia é: se eu substituísse a imagem por um texto, o que eu escreveria para que a pessoa não perdesse nada?',
      },
      {
        type: 'list',
        items: [
          '**Imagem informativa** (foto de um produto, ilustração de um conceito): descreva o que ela comunica, de forma breve. Ex.: `alt="Canteiro com alfaces e cebolinhas em vasos"`.',
          '**Imagem funcional** (dentro de um link ou botão): descreva a ação ou o destino, e não a aparência. Um ícone de lupa em um botão de busca tem `alt="Buscar"`, e não `alt="Lupa"`.',
          '**Imagem com texto** (um cartaz, um logotipo): repita o texto que aparece na imagem. O logotipo dentro do link da página inicial costuma ter `alt="Página inicial da Biblioteca do bairro"`.',
          '**Imagem decorativa** (ornamentos, fotos de fundo sem informação): use `alt=""`, com aspas vazias. O leitor de tela ignora a imagem.',
          '**Imagem complexa** (gráfico, mapa): um `alt` curto identifica a imagem, e os dados ficam no texto da página, perto dela.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: '`alt=""` não é o mesmo que não ter `alt`',
        text: 'Sem o atributo `alt`, muitos leitores de tela leem o nome do arquivo, como "IMG underline 2 0 3 4 ponto jpg". Com `alt=""`, a imagem é ignorada de propósito. O atributo vazio é uma decisão; a ausência do atributo é um erro.',
      },
      {
        type: 'list',
        items: [
          'Não comece com "Imagem de" ou "Foto de": o leitor de tela já anuncia que é uma imagem.',
          'Não repita o texto que já está ao lado da imagem, como a legenda.',
          'Seja breve: em geral, uma frase curta é suficiente.',
        ],
      },
      { type: 'heading', text: 'Dimensões e estabilidade da página' },
      {
        type: 'paragraph',
        text: 'O texto chega ao navegador antes das imagens. Sem `width` e `height`, o navegador não sabe quanto espaço a imagem vai ocupar e desenha o texto colado no topo; quando a imagem chega, tudo é empurrado para baixo. Esse salto faz a pessoa perder o ponto de leitura ou clicar no lugar errado. Com as dimensões, o espaço fica reservado desde o início. O tamanho exibido continua podendo ser ajustado com CSS, que você vai estudar no CSS Básico.',
      },
      { type: 'heading', text: 'Formatos de imagem' },
      {
        type: 'list',
        items: [
          '**JPEG** (`.jpg`): fotografias. Arquivos pequenos, com perda de qualidade controlável.',
          '**PNG** (`.png`): imagens com transparência, capturas de tela e desenhos com áreas de cor uniforme.',
          '**SVG** (`.svg`): ícones, logotipos e ilustrações vetoriais. Não perde nitidez em nenhum tamanho.',
          '**WebP** (`.webp`): formato moderno, geralmente menor que JPEG e PNG com qualidade equivalente, aceito por todos os navegadores atuais.',
        ],
      },
      {
        type: 'comparison',
        title: 'O ícone de busca dentro de um link',
        text: 'O link leva à página de busca do site e contém apenas um ícone de lupa.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`<a href="busca.html"><img src="lupa.svg"></a>`),
            comment:
              'Sem `alt`, o leitor de tela anuncia algo como "link, lupa ponto svg" ou apenas "link". A pessoa não sabe para onde ele leva.',
          },
          {
            verdict: 'correta',
            sample: html(`<a href="busca.html"><img src="lupa.svg" alt="Ícone de lupa"></a>`),
            comment:
              'Há texto alternativo, mas ele descreve a aparência. A função da imagem nesse contexto é indicar a ação de buscar.',
          },
          {
            verdict: 'melhor',
            sample: html(
              `<a href="busca.html"><img src="lupa.svg" alt="Buscar no site" width="24" height="24"></a>`,
            ),
            comment:
              'O texto alternativo descreve a função do link, e as dimensões reservam o espaço do ícone.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Um texto alternativo para cada função',
        steps: [
          'Crie uma pasta `imagens` no site da aula anterior e coloque nela três imagens: uma foto, um logotipo e um ornamento decorativo.',
          'Na página inicial, insira a foto com um `alt` que descreva o que ela comunica no contexto da página.',
          'Coloque o logotipo dentro de um link para `index.html`, com `alt` que descreva o destino.',
          'Insira o ornamento com `alt=""`. Acrescente `width` e `height` às três imagens.',
          'Troque o nome de um dos arquivos no `src` por um nome inexistente e observe o que o navegador mostra.',
        ],
        expected:
          'Com o nome errado, o navegador exibe o ícone de imagem quebrada e o texto alternativo no lugar dela, e o espaço reservado por `width` e `height` se mantém. O `alt` do logotipo descreve o destino, por exemplo "Página inicial da Biblioteca do bairro", e o ornamento não é anunciado por leitores de tela.',
        hint: 'Para descobrir as dimensões de uma imagem, abra-a no navegador: muitos mostram a largura e a altura na aba. Também é possível ver nas propriedades do arquivo.',
      },
    ],
    mistakes: [
      {
        title: 'Omitir o `alt`',
        description:
          'Sem o atributo, o leitor de tela pode ler o nome do arquivo, e o validador aponta erro. Toda imagem precisa de `alt`, mesmo que vazio.',
      },
      {
        title: 'Descrever a aparência de imagens funcionais',
        description:
          'Em links e botões, o `alt` deve dizer o que acontece ao clicar ("Buscar no site"), e não o que se vê ("Lupa").',
      },
      {
        title: 'Texto alternativo redundante',
        description:
          '"Foto de uma foto do evento" ou a repetição da legenda que já está ao lado obriga a ouvir a mesma informação duas vezes.',
      },
      {
        title: 'Imagens gigantes reduzidas na tela',
        description:
          'Usar uma foto de 4000 pixels para exibi-la com 400 obriga o visitante a baixar um arquivo muitas vezes maior que o necessário. Redimensione a imagem antes de publicar.',
      },
    ],
    reflection: [
      {
        question:
          'Por que a mesma foto pode precisar de textos alternativos diferentes em páginas diferentes?',
        answer:
          'Porque o `alt` substitui a função da imagem no contexto. A foto de uma pessoa em uma notícia sobre um prêmio deve dizer quem é e o que ela faz ali; a mesma foto como ilustração decorativa de uma página de contato pode nem precisar de descrição.',
      },
      {
        question:
          'Que problemas `width` e `height` resolvem, se o tamanho da imagem pode ser definido pelo CSS?',
        answer:
          'Eles informam a proporção da imagem antes de o arquivo chegar, e assim o navegador reserva o espaço e evita que o conteúdo pule. O CSS pode mudar o tamanho exibido sem perder essa proporção.',
      },
    ],
    summary: [
      '`img` é vazio e precisa de `src` e `alt`.',
      'O texto alternativo depende da função da imagem: informativa, funcional, com texto, decorativa ou complexa.',
      '`alt=""` indica imagem decorativa; a ausência do `alt` é um erro.',
      '`width` e `height` reservam o espaço e evitam saltos de conteúdo.',
      'JPEG para fotos, PNG para transparência, SVG para ícones e logotipos, WebP como alternativa moderna e leve.',
    ],
    glossary: [
      {
        term: 'Texto alternativo',
        definition: 'Texto do atributo `alt`, que substitui a imagem quando ela não é vista.',
      },
      {
        term: 'Imagem decorativa',
        definition: 'Imagem sem informação para o conteúdo, marcada com `alt=""`.',
      },
      {
        term: 'Imagem funcional',
        definition: 'Imagem que é o conteúdo de um link ou botão; seu `alt` descreve a ação.',
      },
      {
        term: 'Imagem vetorial',
        definition:
          'Imagem descrita por formas geométricas, como o SVG, que não perde nitidez ao ampliar.',
      },
      {
        term: 'Deslocamento de layout',
        definition:
          'Salto de conteúdo causado por elementos que chegam depois sem espaço reservado.',
      },
    ],
    nextStep:
      'O site agora tem páginas, imagens e links entre eles. A próxima aula organiza esses arquivos em pastas e mostra como evitar e corrigir caminhos quebrados.',
    selfCheck: [
      {
        question: 'Qual `alt` usar em uma linha ondulada que só separa seções visualmente?',
        answer: '`alt=""`, porque a imagem é decorativa.',
      },
      {
        question:
          'Um botão de imprimir contém o ícone de uma impressora. Qual deve ser o `alt` do ícone?',
        answer: '"Imprimir", porque o texto descreve a ação, e não a aparência.',
      },
      {
        question: 'Qual formato é mais adequado para o logotipo de um site?',
        answer: 'SVG, que se mantém nítido em qualquer tamanho.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<img>: The Image Embed element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/img`,
      },
      {
        title: 'An alt Decision Tree',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/images/decision-tree/',
      },
      {
        title: 'Image file type and format guide',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Media/Guides/Formats/Image_types`,
      },
    ],
  },

  'organizando-arquivos-e-pastas-do-site': {
    introduction: [
      'Um site com duas páginas pode ficar todo em uma pasta. Com vinte páginas, dezenas de imagens, folhas de estilo e scripts, a falta de organização torna difícil encontrar arquivos e fácil quebrar links. Organizar os arquivos é uma decisão de projeto, que se toma no início.',
      'Nesta aula você vai organizar um site em pastas por tipo de arquivo, entender o papel do `index.html`, nomear arquivos de forma segura e corrigir caminhos quebrados depois de mover arquivos.',
    ],
    objectives: [
      'Organizar os arquivos de um site em pastas por tipo de conteúdo',
      'Explicar o papel do arquivo `index.html` em uma pasta',
      'Aplicar convenções de nomes de arquivos e pastas',
      'Corrigir caminhos relativos quebrados depois de mover arquivos',
    ],
    priorKnowledge: [
      'Escrever caminhos relativos com `pasta/arquivo` e `../` (aula 3.3).',
      'Inserir imagens com `src` (aula 3.4).',
    ],
    body: [
      { type: 'heading', text: 'Uma estrutura de pastas comum' },
      {
        type: 'code',
        sample: text(
          `
          biblioteca/
          ├── index.html
          ├── sobre.html
          ├── contato.html
          ├── eventos/
          │   ├── index.html
          │   └── clube-de-leitura.html
          ├── imagens/
          │   ├── logotipo.svg
          │   └── fachada.jpg
          ├── css/
          │   └── estilos.css
          └── js/
              └── principal.js
          `,
          'Estrutura do site',
        ),
        explanation: [
          'As páginas principais ficam na **raiz** (a pasta do site).',
          'Recursos do mesmo tipo ficam juntos: `imagens`, `css` e `js`. As duas últimas serão usadas nos cursos de CSS e JavaScript.',
          'Seções com várias páginas, como `eventos`, ganham uma pasta própria.',
        ],
      },
      { type: 'heading', text: 'O papel do `index.html`' },
      {
        type: 'paragraph',
        text: 'Quando um endereço aponta para uma **pasta**, e não para um arquivo, o servidor entrega o arquivo `index.html` dessa pasta. Por isso a página inicial do site se chama `index.html`, e o endereço `exemplo.com/eventos/` abre `eventos/index.html`. No seu computador, sem servidor, o navegador mostra a lista de arquivos da pasta, e os links precisam do nome completo do arquivo.',
      },
      { type: 'heading', text: 'Nomes de arquivos e pastas' },
      {
        type: 'list',
        items: [
          'Somente letras minúsculas, números e hífens: `clube-de-leitura.html`.',
          'Sem acentos, cedilha ou espaços: `programacao.html`, e não `programação.html`.',
          'Nomes que descrevem o conteúdo: `fachada-da-biblioteca.jpg`, e não `IMG_2034.jpg`.',
          'A mesma grafia nos arquivos e nos links. Em muitos servidores, `Fachada.jpg` e `fachada.jpg` são arquivos diferentes.',
        ],
      },
      { type: 'heading', text: 'Mover arquivos muda os caminhos' },
      {
        type: 'paragraph',
        text: 'Um caminho relativo descreve a posição de um arquivo **em relação ao outro**. Ao mover uma página para outra pasta, todos os caminhos **dentro dela** (para imagens, estilos e outras páginas) e todos os links **que apontam para ela** precisam ser revisados.',
      },
      {
        type: 'example',
        title: 'Movendo a página do clube de leitura',
        text: 'A página estava na raiz, com uma imagem em `imagens/capa.jpg`. Depois, foi movida para a pasta `eventos`.',
        sample: html(`
          <!-- Antes, em clube-de-leitura.html (na raiz) -->
          <img src="imagens/capa.jpg" alt="Capa do livro do mês">
          <a href="index.html">Início</a>

          <!-- Depois, em eventos/clube-de-leitura.html -->
          <img src="../imagens/capa.jpg" alt="Capa do livro do mês">
          <a href="../index.html">Início</a>
        `),
        explanation: [
          'A página desceu uma pasta, então os caminhos para a raiz precisam de um `../`.',
          'Na página inicial, o link para o clube passa de `clube-de-leitura.html` para `eventos/clube-de-leitura.html`.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Diagnosticando um caminho quebrado',
        text: 'Abra as ferramentas do desenvolvedor (F12), aba **Network** (Rede), e recarregue a página. Arquivos não encontrados aparecem em vermelho com o código **404**. Clique na linha para ver o endereço completo que o navegador tentou abrir e compare-o com a localização real do arquivo.',
      },
      {
        type: 'comparison',
        title: 'Três organizações para o mesmo site',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(
              `
              Site Novo/
              ├── Página Inicial.html
              ├── IMG_2034.JPG
              ├── foto final (2).jpg
              ├── estilo.css
              └── Sobre nós.html
              `,
              'Estrutura',
            ),
            comment:
              'Espaços, acentos, maiúsculas e nomes sem significado. Os espaços viram `%20` nos endereços, as maiúsculas quebram links em servidores, e ninguém sabe o que é `IMG_2034.JPG`.',
          },
          {
            verdict: 'correta',
            sample: text(
              `
              site-novo/
              ├── index.html
              ├── sobre.html
              ├── fachada.jpg
              ├── logotipo.svg
              └── estilos.css
              `,
              'Estrutura',
            ),
            comment:
              'Nomes seguros e descritivos, com `index.html` como página inicial. Mas tudo está na mesma pasta: com o crescimento do site, páginas e recursos se misturam.',
          },
          {
            verdict: 'melhor',
            sample: text(
              `
              site-novo/
              ├── index.html
              ├── sobre.html
              ├── imagens/
              │   ├── fachada.jpg
              │   └── logotipo.svg
              └── css/
                  └── estilos.css
              `,
              'Estrutura',
            ),
            comment:
              'Páginas na raiz e recursos agrupados por tipo. Novos arquivos têm lugar óbvio, e os caminhos seguem um padrão previsível: `imagens/...`, `css/...`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reorganizando um site desorganizado',
        steps: [
          'Crie a pasta `desafio` com `Inicio.html`, `foto 1.jpg` (qualquer imagem) e `Sobre Nos.html`, ligados entre si por links e com a imagem inserida na página inicial.',
          'Renomeie os arquivos seguindo as convenções e mova a imagem para uma pasta `imagens`.',
          'Abra a página inicial e use a aba Network para encontrar os caminhos quebrados.',
          'Corrija todos os `href` e `src` até que nenhum erro 404 apareça e todos os links funcionem.',
        ],
        expected:
          'A estrutura final tem `index.html`, `sobre.html` e `imagens/foto-1.jpg` (ou outro nome descritivo). Os links usam os novos nomes, e o `src` da imagem é `imagens/foto-1.jpg`. A aba Network não mostra erros 404.',
        hint: 'Depois de renomear, faça uma lista de todos os arquivos que citavam o nome antigo. Cada um deles precisa ser atualizado.',
      },
    ],
    mistakes: [
      {
        title: 'Página inicial com outro nome',
        description:
          'Chamar a página inicial de `home.html` ou `pagina-inicial.html` faz o servidor não a encontrar quando o endereço aponta para a pasta. Use `index.html`.',
      },
      {
        title: 'Mover arquivos sem revisar os caminhos',
        description:
          'Cada página movida muda os caminhos relativos dentro dela e os links que apontam para ela. Revise ambos e confira com a aba Network.',
      },
      {
        title: 'Acentos e espaços nos nomes',
        description:
          'Funcionam em alguns ambientes e quebram em outros, dependendo do sistema e do servidor. Evite-os desde o início.',
      },
    ],
    reflection: [
      {
        question:
          'Por que vale a pena decidir a estrutura de pastas no início, mesmo em um site pequeno?',
        answer:
          'Porque mudá-la depois obriga a revisar caminhos em vários arquivos, com risco de deixar links quebrados. Uma estrutura previsível desde o início faz cada arquivo novo ter um lugar evidente.',
      },
      {
        question:
          'Por que um site que funciona no seu computador pode apresentar links quebrados no servidor?',
        answer:
          'Porque o servidor pode diferenciar maiúsculas de minúsculas, não aceitar caminhos do disco local (como `C:\\...`) e entregar `index.html` para endereços de pasta de um jeito que o computador local não faz.',
      },
    ],
    summary: [
      'Páginas na raiz; recursos agrupados em pastas por tipo (`imagens`, `css`, `js`).',
      '`index.html` é o arquivo entregue quando o endereço aponta para uma pasta.',
      'Nomes em minúsculas, sem acentos e espaços, com hífens e conteúdo descritivo.',
      'Mover um arquivo exige revisar os caminhos dentro dele e os que apontam para ele.',
      'A aba Network mostra os arquivos não encontrados (erro 404).',
    ],
    glossary: [
      { term: 'Raiz do site', definition: 'Pasta principal que contém todos os arquivos do site.' },
      {
        term: '`index.html`',
        definition: 'Arquivo entregue pelo servidor quando o endereço aponta para uma pasta.',
      },
      { term: 'Erro 404', definition: 'Resposta do servidor quando o arquivo pedido não existe.' },
      {
        term: 'Recurso',
        definition: 'Arquivo usado por uma página, como imagem, folha de estilo ou script.',
      },
    ],
    nextStep:
      'Com textos, links, imagens e arquivos organizados, você já pode construir a página pessoal, primeiro projeto do curso. O módulo 4 começa pelas listas, que organizam conjuntos de itens.',
    selfCheck: [
      {
        question: 'Que arquivo o servidor entrega para o endereço `exemplo.com/eventos/`?',
        answer: '`eventos/index.html`.',
      },
      {
        question:
          'Uma página em `eventos/` usa `src="imagens/logo.svg"`, mas a pasta `imagens` está na raiz. Qual é o caminho correto?',
        answer: '`../imagens/logo.svg`.',
      },
      {
        question: 'Como descobrir o endereço exato de uma imagem que não carregou?',
        answer:
          'Na aba Network das ferramentas do desenvolvedor, onde a requisição aparece com erro 404.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Dealing with files',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files`,
      },
      {
        title: 'What is a URL?',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Howto/Web_mechanics/What_is_a_URL`,
      },
      {
        title: '404',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTTP/Reference/Status/404`,
      },
    ],
  },
};
