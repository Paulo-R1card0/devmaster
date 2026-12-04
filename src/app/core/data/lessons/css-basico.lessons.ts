import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// CSS Básico — Módulo 1: Introdução ao CSS

export const CONTENT: CourseLessonContent = {
  'o-que-e-css-e-como-o-navegador-o-aplica': {
    introduction: [
      'No curso de HTML você aprendeu a estruturar o conteúdo. Sem estilos, porém, toda página se parece: texto preto em fundo branco, títulos grandes, links azuis sublinhados. O **CSS** (Cascading Style Sheets, ou folhas de estilo em cascata) é a linguagem que define a aparência desse conteúdo: cores, fontes, espaçamentos, tamanhos e a disposição dos elementos na tela.',
      'Nesta aula você vai entender o que o CSS faz, de onde vêm os estilos que o navegador já aplica sozinho e como ele decide qual regra vale quando várias disputam o mesmo elemento.',
    ],
    objectives: [
      'Explicar o papel do CSS na construção de uma página',
      'Reconhecer os estilos padrão que o navegador aplica',
      'Entender, em linhas gerais, o que é a cascata',
      'Escrever e aplicar suas primeiras regras CSS',
    ],
    body: [
      { type: 'heading', text: 'Conteúdo e apresentação separados' },
      {
        type: 'paragraph',
        text: 'O HTML diz **o que** cada parte é; o CSS diz **como** ela deve parecer. Essa separação permite que o mesmo HTML ganhe aparências completamente diferentes. Um exemplo histórico é o site CSS Zen Garden, em que centenas de designers criaram visuais distintos usando exatamente o mesmo documento HTML, mudando apenas o CSS.',
      },
      { type: 'heading', text: 'Os estilos que o navegador já aplica' },
      {
        type: 'paragraph',
        text: 'Mesmo sem nenhuma linha de CSS, um `<h1>` aparece grande e em negrito, e um `<a>` aparece azul e sublinhado. Isso acontece porque todo navegador tem uma **folha de estilos padrão** (user agent stylesheet). Quando você escreve CSS, está acrescentando ou substituindo essas regras.',
      },
      {
        type: 'code',
        sample: css(
          `
          /* Uma parte do que os navegadores aplicam por padrão */
          h1 {
            display: block;
            font-size: 2em;
            font-weight: bold;
            margin: 0.67em 0;
          }
          `,
          'Estilo padrão do navegador (aproximado)',
        ),
        explanation: [
          'É por isso que existem margens entre títulos e parágrafos mesmo sem você ter definido nenhuma.',
          'Cada navegador tem pequenas diferenças nesses valores, o que explica pequenas variações de aparência entre eles.',
        ],
      },
      { type: 'heading', text: 'Como o navegador aplica o CSS' },
      {
        type: 'list',
        ordered: true,
        items: [
          'O navegador lê o HTML e monta a árvore de elementos (o DOM).',
          'Lê as folhas de estilo e monta uma estrutura parecida para as regras CSS.',
          'Para cada elemento, procura todas as regras que se aplicam a ele.',
          'Quando duas regras definem a mesma propriedade com valores diferentes, resolve o conflito pela **cascata**.',
          'Calcula tamanhos e posições (layout) e, por fim, desenha a página.',
        ],
      },
      { type: 'heading', text: 'A cascata, em poucas palavras' },
      {
        type: 'paragraph',
        text: 'O "C" de CSS vem de cascata: o conjunto de regras que decide qual valor vence. Você estudará o tema a fundo no módulo 2, mas duas ideias já ajudam agora:',
      },
      {
        type: 'list',
        items: [
          '**Ordem**: com regras igualmente específicas, a que aparece **depois** vence.',
          '**Especificidade**: seletores mais específicos vencem os mais genéricos. Uma regra para uma classe vence uma regra para a tag, independentemente da ordem.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          p {
            color: gray;
          }

          p {
            color: navy; /* vence: mesma especificidade, aparece depois */
          }
          `,
        ),
      },
      {
        type: 'example',
        title: 'Seu primeiro estilo',
        text: 'Crie uma página com um título e um parágrafo e adicione o bloco `<style>` no `<head>`. Salve e abra no navegador para ver a página ganhar fundo escuro, texto claro e uma fonte diferente.',
        sample: html(
          `
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <title>Primeiro CSS</title>
              <style>
                body {
                  font-family: system-ui, sans-serif;
                  background-color: #080d18;
                  color: #f8fafc;
                }

                h1 {
                  color: #60a5fa;
                }
              </style>
            </head>
            <body>
              <h1>Aprendendo CSS</h1>
              <p>O CSS define a aparência da página.</p>
            </body>
          </html>
          `,
          'index.html',
        ),
        explanation: [
          'A regra de `body` define fonte, cor de fundo e cor do texto da página inteira.',
          'O `<p>` não tem regra própria, mas fica claro porque **herda** a cor do `body`. Várias propriedades de texto são herdadas pelos elementos filhos.',
          'A regra de `h1` troca apenas a cor do título; o tamanho e o negrito continuam vindo do estilo padrão do navegador.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        text: 'Comece a reparar no CSS dos sites que você usa. Clique com o botão direito em um elemento, escolha "Inspecionar" e veja, no painel de estilos, as regras aplicadas. Na última aula deste módulo você vai aprender a usar essa ferramenta em detalhes.',
      },
    ],
    mistakes: [
      {
        title: 'Tentar mudar a aparência pelo HTML',
        description:
          'Atributos antigos como `bgcolor`, `align` e a tag `<font>` não fazem parte do HTML moderno. Toda decisão visual pertence ao CSS.',
      },
      {
        title: 'Achar que o navegador mostra a página "sem estilo"',
        description:
          'Mesmo sem CSS, o navegador aplica sua folha padrão. Por isso margens e tamanhos aparecem onde você não definiu nada.',
      },
      {
        title: 'Escrever CSS fora de um bloco ou arquivo de estilos',
        description:
          'Regras CSS escritas soltas no `<body>` aparecem como texto na página. Elas precisam estar em `<style>`, em um arquivo `.css` ou no atributo `style`.',
      },
    ],
    summary: [
      'CSS define a aparência; HTML define a estrutura e o significado.',
      'O navegador aplica uma folha de estilos padrão antes de qualquer CSS seu.',
      'Quando regras conflitam, a cascata decide o vencedor pela especificidade e pela ordem.',
      'Algumas propriedades, como `color` e `font-family`, são herdadas pelos elementos filhos.',
    ],
    references: [
      {
        title: 'What is CSS?',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/CSS/First_steps/What_is_CSS`,
      },
      {
        title: 'How CSS works',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/CSS/First_steps/How_CSS_works`,
      },
      {
        title: 'CSS Zen Garden',
        source: 'csszengarden.com (em inglês)',
        url: 'https://www.csszengarden.com/',
      },
    ],
  },

  'sintaxe-seletores-propriedades-e-valores': {
    introduction: [
      'Todo código CSS é formado por **regras**, e toda regra tem a mesma estrutura: um seletor que escolhe os elementos e um bloco de declarações que diz o que mudar neles. Dominar essa estrutura é o que permite ler e escrever qualquer folha de estilos.',
      'Nesta aula você vai conhecer as partes de uma regra, os seletores mais usados no dia a dia e como agrupar e organizar declarações.',
    ],
    objectives: [
      'Identificar seletor, propriedade, valor e declaração em uma regra CSS',
      'Usar seletores de tipo, classe, id e descendente',
      'Agrupar seletores para evitar repetição',
      'Escrever CSS legível, com comentários e formatação consistente',
    ],
    body: [
      { type: 'heading', text: 'Anatomia de uma regra' },
      {
        type: 'code',
        sample: css(
          `
          h1 {
            color: #2563eb;
            font-size: 32px;
          }
          `,
        ),
        explanation: [
          '`h1` é o **seletor**: indica a quais elementos a regra se aplica.',
          'As chaves `{ }` delimitam o **bloco de declarações**.',
          '`color: #2563eb;` é uma **declaração**, formada por uma **propriedade** (`color`), dois-pontos, um **valor** (`#2563eb`) e ponto e vírgula.',
          'Uma regra pode ter quantas declarações forem necessárias.',
        ],
      },
      { type: 'heading', text: 'Seletores essenciais' },
      {
        type: 'paragraph',
        text: 'Considere este HTML, que vamos estilizar com diferentes seletores:',
      },
      {
        type: 'code',
        sample: html(
          `
          <header id="topo">
            <h1>DevMaster</h1>
          </header>
          <p class="destaque">Cursos gratuitos de programação.</p>
          <p>Aprenda no seu ritmo.</p>
          <ul class="menu">
            <li><a href="/cursos">Cursos</a></li>
          </ul>
          `,
          'index.html',
        ),
      },
      {
        type: 'code',
        sample: css(
          `
          /* Tipo: todos os elementos <p> */
          p {
            line-height: 1.6;
          }

          /* Classe: elementos com class="destaque" */
          .destaque {
            font-weight: bold;
          }

          /* Id: o elemento com id="topo" (único na página) */
          #topo {
            padding: 16px;
          }

          /* Descendente: <a> que estão dentro de .menu */
          .menu a {
            text-decoration: none;
          }

          /* Universal: todos os elementos */
          * {
            box-sizing: border-box;
          }
          `,
          'estilos.css',
        ),
        explanation: [
          'O seletor de **tipo** usa o nome da tag e atinge todos os elementos daquele tipo.',
          'O seletor de **classe** começa com ponto. Um elemento pode ter várias classes (`class="card destaque"`) e uma classe pode ser usada em vários elementos.',
          'O seletor de **id** começa com `#`. Como o id é único, a regra atinge um só elemento.',
          'O seletor **descendente** é formado por dois seletores separados por espaço: o segundo precisa estar dentro do primeiro.',
          'O seletor **universal** `*` atinge tudo; use com moderação.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        text: 'Prefira classes para estilizar. Elas são reutilizáveis e têm especificidade moderada. Ids têm especificidade muito alta e dificultam sobrescrever estilos depois; reserve-os para âncoras de links e para JavaScript.',
      },
      { type: 'heading', text: 'Agrupando seletores' },
      {
        type: 'paragraph',
        text: 'Quando várias regras têm as mesmas declarações, separe os seletores por vírgula em vez de repetir o bloco:',
      },
      {
        type: 'code',
        sample: css(
          `
          h1,
          h2,
          h3 {
            font-family: Georgia, serif;
            color: #0f172a;
          }
          `,
        ),
        explanation: [
          'A vírgula significa "e também": a regra vale para `h1`, para `h2` e para `h3`.',
          'Colocar um seletor por linha facilita a leitura e a revisão.',
        ],
      },
      { type: 'heading', text: 'Valores e unidades' },
      {
        type: 'list',
        items: [
          '**Palavras-chave**: `bold`, `center`, `none`, `auto`.',
          '**Cores**: nomes (`navy`), hexadecimal (`#2563eb`), `rgb(37 99 235)`.',
          '**Medidas**: `px` (pixels), `%` (relativo ao elemento pai), `rem` (relativo ao tamanho da fonte da raiz). Você vai estudar unidades em detalhes no módulo 3.',
          '**Listas de valores**: `font-family: system-ui, Arial, sans-serif;` tenta cada fonte em ordem, até encontrar uma disponível.',
        ],
      },
      {
        type: 'example',
        title: 'Estilizando um cartão de aviso',
        text: 'Combine seletores de classe e descendente para estilizar um bloco de aviso sem afetar o restante da página.',
        sample: css(
          `
          .aviso {
            padding: 16px;
            border-left: 4px solid #2563eb;
            background-color: #eff6ff;
          }

          .aviso strong {
            color: #1d4ed8;
          }
          `,
          'estilos.css',
        ),
        explanation: [
          'Só os elementos com `class="aviso"` ganham fundo, borda e espaçamento.',
          'O `<strong>` fica azul apenas quando está **dentro** de um aviso; em outras partes da página ele não muda.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o ponto e vírgula',
        description:
          'Sem `;` entre as declarações, o navegador junta as duas linhas em um único valor inválido e ignora ambas.',
        sample: css(`.titulo {\n  color: navy   /* falta ; */\n  font-size: 24px;\n}`),
      },
      {
        title: 'Esquecer o ponto do seletor de classe',
        description:
          'Escrever `destaque { }` procura uma tag chamada `<destaque>`, que não existe. O seletor correto é `.destaque`.',
      },
      {
        title: 'Espaço entre o número e a unidade',
        description:
          '`16 px` é inválido. Número e unidade devem ficar juntos: `16px`. A exceção é o valor `0`, que dispensa unidade.',
      },
      {
        title: 'Confundir agrupamento com descendente',
        description:
          '`.menu, a` atinge os elementos `.menu` **e** todos os links da página. `.menu a` atinge só os links dentro de `.menu`. A diferença é apenas uma vírgula.',
      },
    ],
    summary: [
      'Uma regra CSS é formada por seletor e bloco de declarações `propriedade: valor;`.',
      'Os seletores mais usados são tipo, classe (`.`), id (`#`) e descendente (espaço).',
      'Prefira classes para estilizar; evite ids no CSS.',
      'Vírgulas agrupam seletores que compartilham as mesmas declarações.',
    ],
    references: [
      {
        title: 'CSS selectors',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/CSS_selectors`,
      },
      {
        title: 'Getting started with CSS',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/CSS/First_steps/Getting_started`,
      },
      {
        title: 'Selectors',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/learn/css/selectors',
      },
    ],
  },

  'css-inline-interno-e-externo': {
    introduction: [
      'Existem três formas de levar CSS até uma página: direto no elemento (inline), em um bloco `<style>` dentro do documento (interno) ou em um arquivo separado (externo). As três funcionam, mas cada uma tem consequências diferentes para organização, reaproveitamento e desempenho.',
      'Nesta aula você vai conhecer as três formas, entender por que o arquivo externo é o padrão profissional e saber quando as outras duas ainda fazem sentido.',
    ],
    objectives: [
      'Aplicar estilos com o atributo `style`, com `<style>` e com `<link>`',
      'Comparar as vantagens e limitações de cada forma',
      'Organizar um projeto com uma folha de estilos externa',
      'Entender como a forma escolhida afeta a cascata',
    ],
    body: [
      { type: 'heading', text: 'CSS inline' },
      {
        type: 'code',
        sample: html(`<p style="color: #2563eb; font-weight: bold;">Matrículas abertas!</p>`),
        explanation: [
          'As declarações ficam no atributo `style`, sem seletor e sem chaves.',
          'O estilo vale só para aquele elemento.',
          'Estilos inline vencem quase todas as regras das folhas de estilo, o que torna difícil sobrescrevê-los depois.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O CSS inline mistura apresentação e conteúdo e não pode ser reaproveitado: se cinquenta parágrafos precisam do mesmo destaque, você repete o atributo cinquenta vezes. Hoje ele aparece principalmente quando valores são definidos por JavaScript ou em e-mails HTML, que têm suporte limitado a folhas de estilo.',
      },
      { type: 'heading', text: 'CSS interno' },
      {
        type: 'code',
        sample: html(
          `
          <head>
            <style>
              .aviso {
                color: #2563eb;
                font-weight: bold;
              }
            </style>
          </head>
          <body>
            <p class="aviso">Matrículas abertas!</p>
          </body>
          `,
        ),
        explanation: [
          'As regras ficam em um bloco `<style>` no `<head>` e podem ser reaproveitadas dentro **daquele documento**.',
          'Se o site tiver várias páginas, cada uma precisa repetir o bloco.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O CSS interno é prático em exemplos, protótipos e páginas únicas. Também é usado como técnica de otimização para incluir os estilos essenciais da primeira tela diretamente no HTML.',
      },
      { type: 'heading', text: 'CSS externo' },
      {
        type: 'code',
        sample: html(
          `
          <head>
            <meta charset="UTF-8">
            <title>DevMaster</title>
            <link rel="stylesheet" href="css/estilos.css">
          </head>
          `,
          'index.html',
        ),
      },
      {
        type: 'code',
        sample: css(
          `
          .aviso {
            color: #2563eb;
            font-weight: bold;
          }
          `,
          'css/estilos.css',
        ),
        explanation: [
          '`<link rel="stylesheet">` indica que o arquivo é uma folha de estilos; `href` é o caminho até ele.',
          'O caminho é relativo à página: `css/estilos.css` significa "pasta css, ao lado deste HTML".',
          'O arquivo `.css` contém apenas regras CSS, sem a tag `<style>`.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Essa é a forma recomendada para qualquer site real, por três motivos:',
      },
      {
        type: 'list',
        items: [
          '**Reaproveitamento**: todas as páginas usam o mesmo arquivo. Mudar a cor da marca em um lugar atualiza o site inteiro.',
          '**Organização**: HTML e CSS ficam separados, e cada pessoa da equipe sabe onde procurar.',
          '**Desempenho**: o navegador guarda o arquivo em cache. Ao visitar a segunda página, ele já tem os estilos e não precisa baixá-los de novo.',
        ],
      },
      { type: 'heading', text: 'Quando as três se misturam' },
      {
        type: 'paragraph',
        text: 'Uma página pode usar as três formas ao mesmo tempo. Entre folhas externas e blocos `<style>`, vale a ordem em que aparecem no documento (respeitada a especificidade). O inline, por sua vez, vence as regras das folhas de estilo.',
      },
      {
        type: 'code',
        sample: html(
          `
          <head>
            <link rel="stylesheet" href="estilos.css"> <!-- p { color: gray; } -->
            <style>
              p { color: navy; }  /* vence o arquivo: vem depois */
            </style>
          </head>
          <body>
            <p style="color: green;">Este texto fica verde.</p>
          </body>
          `,
        ),
      },
      {
        type: 'example',
        title: 'Organizando o projeto',
        text: 'Crie uma pasta `css` no seu projeto, mova os estilos do bloco `<style>` da aula anterior para `css/estilos.css` e substitua o bloco por um `<link>`. Depois crie uma segunda página, `sobre.html`, com o mesmo `<link>`: as duas páginas passam a compartilhar a aparência.',
        explanation: [
          'Se os estilos não forem aplicados, abra a aba **Network** do DevTools e procure o arquivo CSS. Um status `404` indica caminho errado.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Caminho errado no `href`',
        description:
          'Se o HTML está na raiz e o CSS em `css/estilos.css`, escrever `href="estilos.css"` faz o navegador procurar o arquivo no lugar errado, e a página fica sem estilos, sem nenhuma mensagem visível.',
      },
      {
        title: 'Colocar a tag `<style>` dentro do arquivo `.css`',
        description:
          'Arquivos `.css` contêm só regras. A tag `<style>` é HTML e, dentro do arquivo CSS, é tratada como um seletor inválido.',
      },
      {
        title: 'Usar inline para resolver conflitos',
        description:
          'Adicionar `style="..."` porque "a classe não funcionou" esconde o problema real (geralmente especificidade ou ordem) e cria estilos difíceis de manter. Investigue o conflito com o DevTools.',
      },
    ],
    summary: [
      'Inline (`style`) vale para um elemento só e é difícil de sobrescrever.',
      'Interno (`<style>`) vale para um documento e é útil em protótipos e páginas únicas.',
      'Externo (`<link>` + arquivo `.css`) é o padrão profissional: reaproveitável, organizado e armazenado em cache.',
      'Entre folhas de estilo, a ordem no documento importa; o inline vence as regras das folhas, exceto as marcadas com `!important`.',
    ],
    references: [
      {
        title: 'Getting started with CSS: adding CSS to a document',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/CSS/First_steps/Getting_started`,
      },
      {
        title: '<link>: The External Resource Link element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Element/link`,
      },
    ],
  },

  'inspecionando-estilos-com-o-devtools': {
    introduction: [
      'Mais cedo ou mais tarde, uma regra CSS "não vai funcionar". Em vez de tentar alterações às cegas, profissionais abrem as ferramentas do desenvolvedor e descobrem exatamente quais regras estão aplicadas, qual venceu e por quê.',
      'Nesta aula você vai usar o painel de estilos do DevTools para inspecionar elementos, testar mudanças em tempo real e diagnosticar os problemas mais comuns de CSS.',
    ],
    objectives: [
      'Inspecionar um elemento e localizar suas regras no painel de estilos',
      'Identificar regras sobrescritas e declarações inválidas',
      'Editar estilos em tempo real para testar ideias',
      'Usar a aba Computed e o diagrama do box model',
    ],
    body: [
      { type: 'heading', text: 'Abrindo o inspetor' },
      {
        type: 'paragraph',
        text: 'Clique com o botão direito no elemento que quer analisar e escolha **Inspecionar**, ou pressione `Ctrl + Shift + C` (`Cmd + Shift + C` no macOS) e clique no elemento. O painel **Elements** abre com o elemento selecionado no HTML e, ao lado, o painel **Styles** com todas as regras que se aplicam a ele.',
      },
      { type: 'heading', text: 'Lendo o painel Styles' },
      {
        type: 'list',
        items: [
          'As regras aparecem da **mais forte para a mais fraca**: a do topo é a que vence.',
          'Ao lado de cada regra aparece o arquivo e a linha de onde ela veio, como `estilos.css:12`. Clicar nesse link abre o arquivo.',
          'Declarações **riscadas** foram sobrescritas por uma regra mais forte.',
          'Declarações com um **ícone de alerta** são inválidas: propriedade com erro de digitação ou valor não aceito.',
          'A seção "user agent stylesheet" mostra os estilos padrão do navegador.',
          'A seção "Inherited from" mostra propriedades herdadas de elementos ancestrais.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          /* estilos.css */
          .card .titulo {
            color: #2563eb;
          }

          .titulo {
            color: #dc2626; /* aparecerá riscada no DevTools */
          }
          `,
        ),
        explanation: [
          'Mesmo aparecendo depois, `.titulo` perde para `.card .titulo`, que é mais específica (duas classes contra uma).',
          'O DevTools mostra a declaração vermelha riscada e a azul ativa, deixando claro qual regra venceu.',
        ],
      },
      { type: 'heading', text: 'Editando em tempo real' },
      {
        type: 'paragraph',
        text: 'Tudo no painel Styles é editável. Clique em um valor para alterá-lo, use as setas do teclado para aumentar ou diminuir números, marque e desmarque a caixa ao lado de uma declaração para ligá-la e desligá-la, ou clique em uma área vazia da regra para adicionar uma nova declaração. As cores têm um seletor visual: clique no quadradinho colorido.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'As alterações feitas no DevTools são temporárias e desaparecem ao atualizar a página. Quando encontrar o valor ideal, copie-o para o seu arquivo CSS.',
      },
      { type: 'heading', text: 'A aba Computed e o box model' },
      {
        type: 'paragraph',
        text: 'A aba **Computed** mostra o valor final de cada propriedade, depois de cascata, herança e cálculos. Se você definiu `font-size: 1.5rem`, ela mostra o valor em pixels, como `24px`. No topo da aba fica o diagrama do **box model**: conteúdo, `padding`, `border` e `margin` com suas medidas. Passar o mouse sobre cada camada destaca a área correspondente na página. Você vai estudar o box model a fundo no módulo 4.',
      },
      {
        type: 'example',
        title: 'Diagnosticando um estilo que não aparece',
        text: 'Você escreveu a regra abaixo, mas o botão continua cinza. Siga o roteiro de diagnóstico:',
        sample: css(
          `
          .botao-principal {
            background-colour: #2563eb;
            color: white;
          }
          `,
          'estilos.css',
        ),
        explanation: [
          '1. Inspecione o botão. A regra `.botao-principal` aparece no painel? Se não aparecer, o seletor não corresponde ao elemento (confira o nome da classe no HTML) ou o arquivo CSS não foi carregado (confira a aba Network).',
          '2. A regra aparece, mas `background-colour` tem um ícone de alerta: o nome correto da propriedade é `background-color`, com a grafia americana.',
          '3. Corrija direto no DevTools para confirmar que resolve, e depois corrija no arquivo.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'A regra aparece para o elemento? Se não, verifique o seletor e o carregamento do arquivo.',
          'A declaração está riscada? Procure acima a regra que a sobrescreveu.',
          'A declaração tem ícone de alerta? Corrija o nome da propriedade ou o valor.',
          'Está tudo ativo, mas o resultado não muda? Confira a aba Computed e o box model.',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Editar no DevTools e esquecer de salvar no arquivo',
        description:
          'O resultado parece perfeito, a página é atualizada e tudo volta ao que era. Faça disso um hábito: testou no DevTools, copie para o código.',
      },
      {
        title: 'Inspecionar o elemento errado',
        description:
          'Ao clicar em um texto, você pode selecionar um `<span>` interno em vez do `<button>` que o envolve. Confira no painel Elements qual nó está destacado e suba na árvore se necessário.',
      },
      {
        title: 'Ignorar o cache do navegador',
        description:
          'Às vezes o navegador usa uma cópia antiga do arquivo CSS. Com o DevTools aberto, atualize com `Ctrl + Shift + R` (`Cmd + Shift + R` no macOS) para forçar o download.',
      },
    ],
    summary: [
      'O painel Styles lista as regras de um elemento da mais forte para a mais fraca.',
      'Declarações riscadas foram sobrescritas; declarações com alerta são inválidas.',
      'Edições no DevTools são ótimas para testar, mas precisam ser copiadas para o arquivo.',
      'A aba Computed mostra os valores finais e o diagrama do box model.',
    ],
    references: [
      {
        title: 'View and change CSS',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/devtools/css',
      },
      {
        title: 'What are browser developer tools?',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn/Common_questions/Tools_and_setup/What_are_browser_developer_tools`,
      },
    ],
  },
};
