import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// HTML Intermediário: exercícios dos módulos 4 e 5 produzidos na Etapa 10.

const course = 'html-intermediario';

export const EXERCISES_M4_M5: readonly Exercise[] = [
  {
    id: 'html-intermediario-ordem-do-head',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'o-head-em-detalhes',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O que está errado neste head?',
    description:
      'A ordem e a presença de alguns elementos do `head` afetam como a página é lida e exibida.',
    instructions: ['Leia o `head` e escolha o problema que mais afeta a página.'],
    question:
      'Os acentos da página aparecem como "Ã§" em alguns navegadores. Qual é a causa mais provável?',
    code: {
      language: 'html',
      code: c(`
        <head>
          <title>Matrículas abertas | Escola Aurora</title>
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <link rel="stylesheet" href="estilos.css">
          <meta name="description" content="Matrículas para 2027.">
          <meta charset="UTF-8">
        </head>
      `),
    },
    options: [
      {
        id: 'a',
        text: 'O `meta charset` aparece depois de outros elementos; ele deve estar entre os primeiros 1024 bytes, de preferência como o primeiro elemento do `head`.',
        feedback:
          'Correto. O navegador precisa saber a codificação antes de interpretar textos como o `title`. Coloque `<meta charset="UTF-8">` como primeiro elemento do `head`.',
      },
      {
        id: 'b',
        text: 'A `meta description` deveria vir antes do `link`.',
        feedback:
          'A ordem entre `description` e `link` não afeta a codificação. O problema está em um elemento que o navegador precisa ler primeiro.',
      },
      {
        id: 'c',
        text: 'O `title` não pode ter o caractere "|".',
        feedback: 'O "|" é um separador comum em títulos e não causa problemas de codificação.',
      },
      {
        id: 'd',
        text: 'Falta o atributo `lang` no `head`.',
        feedback:
          'O `lang` fica no elemento `html` e indica o idioma, não a codificação dos caracteres.',
      },
    ],
    correctOptionId: 'a',
    hints: [
      'Qual elemento do `head` informa como os bytes do arquivo viram caracteres?',
      'O navegador lê o arquivo de cima para baixo: o que acontece com o `title` se a codificação só é declarada depois?',
    ],
    solution: {
      explanation: [
        '`<meta charset="UTF-8">` deve ser o primeiro elemento do `head`.',
        'Uma ordem recomendada: `charset`, `viewport`, `title`, `description`, depois `link` e `script`.',
      ],
    },
  },
  {
    id: 'html-intermediario-open-graph',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'open-graph-e-pre-visualizacao-em-redes-sociais',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'O cartão do link compartilhado',
    description:
      'Complete as metatags Open Graph para que o link da página gere uma pré-visualização com título, descrição e imagem.',
    instructions: [
      'As metatags Open Graph usam o atributo `property` (e não `name`).',
      'Preencha os nomes das propriedades de título, descrição e imagem.',
      'A imagem precisa de um endereço absoluto (com `https://`).',
    ],
    hints: [
      'Todas as propriedades começam com o prefixo `og:`.',
      'Os nomes são `og:title`, `og:description` e `og:image`.',
      'Um endereço relativo como `/capa.png` não funciona: o site que lê as tags não sabe de qual domínio ele é.',
    ],
    language: 'html',
    template: c(`
      <!DOCTYPE html>
      <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <title>Oficina de robótica | Escola Aurora</title>
          <meta {{atributo}}="{{titulo}}" content="Oficina de robótica">
          <meta property="{{descricao}}" content="Monte e programe um robô em quatro sábados.">
          <meta property="{{imagem}}" content="{{endereco}}">
          <meta property="og:type" content="website">
        </head>
        <body>
          <h1>Oficina de robótica</h1>
        </body>
      </html>
    `),
    blanks: [
      { id: 'atributo', label: 'Atributo das metatags Open Graph', size: 8 },
      { id: 'titulo', label: 'Propriedade do título', size: 8 },
      { id: 'descricao', label: 'Propriedade da descrição', size: 14 },
      { id: 'imagem', label: 'Propriedade da imagem', size: 8 },
      { id: 'endereco', label: 'Endereço absoluto da imagem', size: 32 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'titulo',
        kind: 'test',
        code: c(`
          const meta = document.querySelector('meta[property="og:title"]');
          assert(meta, 'Não encontrei <meta property="og:title">.');
          equal(meta.content, 'Oficina de robótica', 'content do título:');
        `),
        description: 'O título usa property="og:title"',
        hint: 'O atributo é `property` e o valor é `og:title`.',
      },
      {
        id: 'descricao',
        kind: 'element',
        selector: 'meta[property="og:description"][content]',
        min: 1,
        description: 'A descrição usa og:description',
        hint: 'Use `property="og:description"`.',
      },
      {
        id: 'imagem',
        kind: 'test',
        code: c(`
          const meta = document.querySelector('meta[property="og:image"]');
          assert(meta, 'Não encontrei <meta property="og:image">.');
          assert(/^https:\\/\\/\\S+\\.\\S+/.test(meta.content), 'O endereço da imagem deve ser absoluto e começar com https://.');
        `),
        description: 'A imagem usa og:image com endereço absoluto',
        hint: 'Exemplo: `https://escola-aurora.example/img/robotica.png`.',
      },
    ],
    solution: {
      explanation: [
        'As redes sociais leem `og:title`, `og:description` e `og:image` para montar o cartão do link.',
        'Endereços absolutos são obrigatórios porque a página é lida fora do seu site.',
        'Para conferir o resultado em uma página publicada, use as ferramentas de depuração de compartilhamento das redes.',
      ],
    },
  },
  {
    id: 'html-intermediario-revisao-de-seo',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'boas-praticas-de-seo-na-estrutura-do-html',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Revisão de SEO de uma página de curso',
    description:
      'A página abaixo tem problemas que dificultam o entendimento por buscadores e leitores de tela. Corrija a estrutura sem mudar o conteúdo.',
    instructions: [
      'Defina o idioma da página em `html lang="pt-BR"`.',
      'Escreva um `title` específico, com o nome do curso (contendo "Fotografia").',
      'A página deve ter exatamente um `h1`; os outros títulos viram `h2`.',
      'A imagem precisa de um `alt` descritivo.',
      'Troque o link "clique aqui" por um texto que descreva o destino (contendo "programa").',
    ],
    hints: [
      'Comece pelo `head`: `lang`, depois o `title`.',
      'Os títulos formam um sumário: um `h1` (o assunto da página) e `h2` para as seções.',
      'Um link é lido fora de contexto em listas de links: "clique aqui" não diz para onde ele leva.',
    ],
    starter: {
      html: c(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <title>Página</title>
          </head>
          <body>
            <h1>Curso de Fotografia</h1>
            <img src="https://picsum.photos/600/300" width="600" height="300">
            <h1>O que você vai aprender</h1>
            <p>Luz, enquadramento e edição básica.</p>
            <h1>Inscrições</h1>
            <p>Veja o programa completo: <a href="/fotografia/programa">clique aqui</a>.</p>
          </body>
        </html>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'lang',
        kind: 'test',
        code: "equal(document.documentElement.lang, 'pt-BR', 'lang:');",
        description: 'O idioma é pt-BR',
        hint: 'Escreva `<html lang="pt-BR">`.',
      },
      {
        id: 'title',
        kind: 'test',
        code: "assert(/fotografia/i.test(document.title), 'O title deve citar o curso de Fotografia.');",
        description: 'O title é específico',
        hint: 'Exemplo: `<title>Curso de Fotografia | Escola Aurora</title>`.',
      },
      {
        id: 'um-h1',
        kind: 'test',
        code: c(`
          equal(document.querySelectorAll('h1').length, 1, 'Quantidade de h1:');
          assert(document.querySelectorAll('h2').length >= 2, 'As seções devem usar h2.');
        `),
        description: 'Há um único h1 e as seções usam h2',
        hint: 'Mantenha "Curso de Fotografia" como `h1` e transforme os outros em `h2`.',
      },
      {
        id: 'alt',
        kind: 'attribute',
        selector: 'img',
        attribute: 'alt',
        pattern: '\\S{3,}',
        description: 'A imagem tem alt descritivo',
        hint: 'Descreva a imagem, por exemplo: `alt="Câmera fotográfica sobre uma mesa"`.',
      },
      {
        id: 'link',
        kind: 'test',
        code: c(`
          const link = document.querySelector('a[href="/fotografia/programa"]');
          assert(link, 'O link para /fotografia/programa sumiu.');
          assert(!/clique aqui/i.test(link.textContent), 'O link ainda diz "clique aqui".');
          assert(/programa/i.test(link.textContent), 'O texto do link deve descrever o destino (o programa do curso).');
        `),
        description: 'O texto do link descreve o destino',
        hint: 'Exemplo: `<a href="/fotografia/programa">programa completo do curso</a>`.',
      },
    ],
    solution: {
      explanation: [
        'Buscadores usam `title`, títulos, `alt` e textos de links para entender a página; leitores de tela usam os mesmos elementos para navegar.',
        'Boas práticas de SEO na estrutura são, em grande parte, boas práticas de acessibilidade.',
      ],
      code: {
        html: c(`
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <title>Curso de Fotografia | Escola Aurora</title>
            </head>
            <body>
              <h1>Curso de Fotografia</h1>
              <img src="https://picsum.photos/600/300" width="600" height="300" alt="Câmera fotográfica sobre uma mesa">
              <h2>O que você vai aprender</h2>
              <p>Luz, enquadramento e edição básica.</p>
              <h2>Inscrições</h2>
              <p>Veja o <a href="/fotografia/programa">programa completo do curso</a>.</p>
            </body>
          </html>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-sumario',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'documentos-extensos-sumario-ancoras-e-links-de-pular',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Sumário e link de pular para um regulamento',
    description:
      'O regulamento de um concurso é longo. Acrescente um link para pular ao conteúdo e um sumário que leve a cada seção.',
    instructions: [
      'O primeiro elemento do `body` deve ser um link "Pular para o conteúdo" que aponta para `#conteudo`.',
      'O `main` deve ter `id="conteudo"`.',
      'Dê um `id` a cada `h2` do regulamento.',
      'Antes das seções, crie um `nav` com `aria-label="Sumário"` e uma lista de links, um para cada `h2`.',
    ],
    hints: [
      'Uma âncora é um link para `#id`: `<a href="#premios">Prêmios</a>` leva ao elemento com `id="premios"`.',
      'Use ids curtos e sem acento, como `inscricao`, `premios` e `prazos`.',
      'O link de pular pode ficar escondido até receber foco; aqui, basta que ele exista e seja o primeiro.',
    ],
    starter: {
      html: c(`
        <header>
          <p>Escola Aurora</p>
        </header>
        <main>
          <h1>Regulamento do Concurso de Redação</h1>

          <h2>Inscrição</h2>
          <p>Podem participar alunos do ensino médio...</p>

          <h2>Prêmios</h2>
          <p>Os três primeiros colocados recebem...</p>

          <h2>Prazos</h2>
          <p>As redações devem ser entregues até...</p>
        </main>
      `),
      css: 'body { font-family: system-ui, sans-serif; }\n',
    },
    editable: ['html', 'css'],
    environment: 'dom',
    checks: [
      {
        id: 'pular',
        kind: 'test',
        code: c(`
          const primeiro = document.body.firstElementChild;
          assert(primeiro && primeiro.matches('a[href="#conteudo"]'), 'O primeiro elemento do body deve ser o link para #conteudo.');
          assert(/pular/i.test(primeiro.textContent), 'O texto do link deve dizer "Pular para o conteúdo".');
        `),
        description: 'O link de pular é o primeiro elemento do body',
        hint: 'Coloque `<a href="#conteudo">Pular para o conteúdo</a>` antes do `header`.',
      },
      {
        id: 'alvo',
        kind: 'element',
        selector: 'main#conteudo',
        min: 1,
        description: 'O main tem id="conteudo"',
        hint: 'Acrescente `id="conteudo"` ao `main`.',
      },
      {
        id: 'ids',
        kind: 'test',
        code: c(`
          const titulos = document.querySelectorAll('main h2');
          equal(titulos.length, 3, 'Quantidade de h2:');
          for (const h2 of titulos) assert(h2.id, 'O título "' + h2.textContent.trim() + '" está sem id.');
        `),
        description: 'Cada h2 tem um id',
        hint: 'Exemplo: `<h2 id="premios">Prêmios</h2>`.',
      },
      {
        id: 'sumario',
        kind: 'test',
        code: c(`
          const nav = document.querySelector('nav[aria-label="Sumário"]');
          assert(nav, 'Não encontrei o nav com aria-label="Sumário".');
          const alvos = Array.from(nav.querySelectorAll('li > a')).map((a) => a.getAttribute('href'));
          const ids = Array.from(document.querySelectorAll('main h2')).map((h) => '#' + h.id);
          equal(alvos, ids, 'Links do sumário:');
        `),
        description: 'O sumário tem um link para cada seção, na ordem',
        hint: 'Cada `href` do sumário é `#` seguido do `id` de um `h2`, na mesma ordem do texto.',
      },
    ],
    solution: {
      explanation: [
        'O link de pular permite que quem navega pelo teclado chegue ao conteúdo sem passar pelo cabeçalho.',
        'O sumário com âncoras permite ir direto à seção desejada e compartilhar um link para ela.',
      ],
      code: {
        html: c(`
          <a href="#conteudo">Pular para o conteúdo</a>
          <header>
            <p>Escola Aurora</p>
          </header>
          <main id="conteudo">
            <h1>Regulamento do Concurso de Redação</h1>
            <nav aria-label="Sumário">
              <ul>
                <li><a href="#inscricao">Inscrição</a></li>
                <li><a href="#premios">Prêmios</a></li>
                <li><a href="#prazos">Prazos</a></li>
              </ul>
            </nav>

            <h2 id="inscricao">Inscrição</h2>
            <p>Podem participar alunos do ensino médio...</p>

            <h2 id="premios">Prêmios</h2>
            <p>Os três primeiros colocados recebem...</p>

            <h2 id="prazos">Prazos</h2>
            <p>As redações devem ser entregues até...</p>
          </main>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-atributos-data',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'classes-ids-e-atributos-data-o-html-como-base-para-css-e-javascript',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'medio',
    title: 'Dados para o script sem poluir as classes',
    description:
      'O script de filtro lê a categoria de cada curso a partir da classe. Modifique o HTML para guardar a categoria em `data-categoria`, deixando as classes só para o estilo.',
    instructions: [
      'Cada `li` da lista ganha `data-categoria` com a categoria ("frontend" ou "design").',
      'Retire das classes os nomes de categoria (`cat-frontend` e `cat-design`); mantenha a classe `curso`.',
      'Os botões de filtro passam a usar `data-filtro` com o valor da categoria, em vez de `id`.',
      'O JavaScript já está pronto para ler `dataset.categoria` e `dataset.filtro`: só o HTML muda.',
    ],
    hints: [
      'Um atributo `data-categoria="design"` é lido no JavaScript como `elemento.dataset.categoria`.',
      'Classes descrevem a aparência ou o papel visual; dados para o script ficam em `data-*`.',
      'Teste no laboratório: clicar em "Design" deve esconder os cursos de front-end.',
    ],
    starter: {
      html: c(`
        <div class="filtros">
          <button type="button" id="frontend">Front-end</button>
          <button type="button" id="design">Design</button>
        </div>
        <ul>
          <li class="curso cat-frontend">HTML Intermediário</li>
          <li class="curso cat-design">Tipografia</li>
          <li class="curso cat-frontend">CSS Intermediário</li>
        </ul>
      `),
      css: '.curso { padding: 4px 0; }\n',
      javascript: c(`
        // Já adaptado para os atributos data-*: não é preciso mudar.
        for (const botao of document.querySelectorAll("[data-filtro]")) {
          botao.addEventListener("click", () => {
            for (const curso of document.querySelectorAll(".curso")) {
              curso.hidden = curso.dataset.categoria !== botao.dataset.filtro;
            }
          });
        }
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'dados',
        kind: 'test',
        code: c(`
          const categorias = Array.from(document.querySelectorAll('li.curso')).map((li) => li.dataset.categoria);
          equal(categorias, ['frontend', 'design', 'frontend'], 'Categorias dos cursos:');
        `),
        description: 'Cada curso tem data-categoria',
        hint: 'Exemplo: `<li class="curso" data-categoria="frontend">`.',
      },
      {
        id: 'classes',
        kind: 'test',
        code: c(`
          for (const li of document.querySelectorAll('li')) {
            assert(li.classList.contains('curso'), 'Um item perdeu a classe curso.');
            assert(!/cat-/.test(li.className), 'Ainda há classes cat-* nos itens.');
          }
        `),
        description: 'As classes cat-* foram retiradas e a classe curso foi mantida',
        hint: 'Deixe apenas `class="curso"` em cada item.',
      },
      {
        id: 'filtro',
        kind: 'test',
        code: c(`
          const botao = document.querySelector('[data-filtro="design"]');
          assert(botao, 'Não encontrei o botão com data-filtro="design".');
          assert(document.querySelector('[data-filtro="frontend"]'), 'Não encontrei o botão com data-filtro="frontend".');
          botao.click();
          const visiveis = Array.from(document.querySelectorAll('li.curso')).filter((li) => !li.hidden).map((li) => li.textContent.trim());
          equal(visiveis, ['Tipografia'], 'Cursos visíveis depois de filtrar por Design:');
        `),
        description: 'Os botões usam data-filtro e o filtro funciona',
        hint: 'Troque `id="design"` por `data-filtro="design"` (e o mesmo para front-end).',
      },
    ],
    solution: {
      explanation: [
        'Com `data-*`, o script lê dados sem depender de nomes de classes que podem mudar por motivos visuais.',
        'Cada atributo tem um papel: `class` para estilo, `id` para identificar um elemento único, `data-*` para dados do script.',
      ],
      code: {
        html: c(`
          <div class="filtros">
            <button type="button" data-filtro="frontend">Front-end</button>
            <button type="button" data-filtro="design">Design</button>
          </div>
          <ul>
            <li class="curso" data-categoria="frontend">HTML Intermediário</li>
            <li class="curso" data-categoria="design">Tipografia</li>
            <li class="curso" data-categoria="frontend">CSS Intermediário</li>
          </ul>
        `),
      },
    },
  },
  {
    id: 'html-intermediario-defer-ou-async',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'carregando-css-e-javascript-link-script-defer-e-async',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'defer, async ou nenhum dos dois?',
    description:
      'A forma de carregar um script muda quando ele executa e o que ele encontra na página.',
    instructions: ['Marque cada afirmação como verdadeira ou falsa.'],
    hints: [
      'Lembre a linha do tempo: o HTML é lido de cima para baixo, e um script comum interrompe a leitura.',
      'Compare a ordem de execução: `defer` respeita a ordem do documento; `async` executa assim que baixa.',
    ],
    statements: [
      {
        id: 'defer-dom',
        text: 'Um script com defer no head encontra todos os elementos do body quando executa.',
        answer: true,
        justification:
          'Verdadeiro. Scripts com `defer` executam depois que o HTML foi todo analisado, antes do evento `DOMContentLoaded`.',
        hint: 'Quando um script com `defer` executa: antes ou depois de o HTML ser lido?',
      },
      {
        id: 'async-ordem',
        text: 'Dois scripts com async sempre executam na ordem em que aparecem no HTML.',
        answer: false,
        justification:
          'Falso. Cada script `async` executa assim que termina de baixar; o menor pode executar primeiro. Use `defer` quando a ordem importa.',
        hint: 'O que define o momento de execução de um script `async`?',
      },
      {
        id: 'comum-bloqueia',
        text: 'Um script sem defer nem async no head interrompe a leitura do HTML até ser baixado e executado.',
        answer: true,
        justification:
          'Verdadeiro. Por isso ele não encontra os elementos do `body` e atrasa a exibição da página.',
        hint: 'Reveja o primeiro diagrama da aula.',
      },
      {
        id: 'async-analytics',
        text: 'async é adequado para um script independente, como um contador de visitas, que não depende de outros scripts nem do DOM.',
        answer: true,
        justification:
          'Verdadeiro. Scripts independentes podem executar a qualquer momento, sem bloquear a página.',
        hint: 'Que tipo de script não se importa com a ordem nem com o momento de execução?',
      },
    ],
    solution: {
      explanation: [
        '`defer`: baixa em paralelo e executa na ordem, depois da leitura do HTML. É a escolha padrão para scripts da página.',
        '`async`: baixa em paralelo e executa assim que pode, sem ordem garantida. É bom para scripts independentes.',
      ],
    },
  },
  {
    id: 'html-intermediario-portal-integrador',
    courseSlug: course,
    moduleNumber: 5,
    lessonSlug: 'manutencao-de-html-padroes-repetidos-validacao-e-revisao',
    type: 'challenge',
    modality: 'integrador',
    difficulty: 'dificil',
    title: 'Desafio: página de evento completa',
    description:
      'Monte a página de uma feira de ciências reunindo o que você estudou no curso: estrutura semântica, metadados, sumário, formulário acessível e mídia.',
    instructions: [
      'Documento completo: `lang="pt-BR"`, `meta charset` como primeiro elemento do `head`, `viewport`, `title` específico e `meta name="description"`.',
      'Um link "Pular para o conteúdo" como primeiro elemento do `body`, apontando para o `main`.',
      'Um `header` com o nome do evento em `h1` e um `main` com um sumário (`nav`) para pelo menos três seções `h2` com `id`.',
      'Uma das seções tem um `figure` com imagem (com `alt`) e `figcaption`.',
      'Outra seção tem um formulário de inscrição: nome e e-mail obrigatórios, com rótulos, `autocomplete` e um botão `type="submit"`.',
      'A data do evento aparece em um `time` com `datetime`.',
    ],
    hints: [
      'Comece pelo esqueleto: `head` completo, depois `header`, `main` e `footer`.',
      'Escreva primeiro os `h2` com `id`; o sumário é uma lista de links para esses ids.',
      'Use os critérios da avaliação como lista de revisão: corrija um de cada vez.',
    ],
    starter: {
      html: c(`
        <!DOCTYPE html>
        <html>
          <head>
          </head>
          <body>
          </body>
        </html>
      `),
      css: 'body { font-family: system-ui, sans-serif; max-width: 760px; margin: 0 auto; padding: 16px; }\nimg { max-width: 100%; height: auto; }\n',
    },
    editable: ['html', 'css'],
    environment: 'dom',
    checks: [
      {
        id: 'head',
        kind: 'test',
        code: c(`
          equal(document.documentElement.lang, 'pt-BR', 'lang:');
          const primeiro = document.head.firstElementChild;
          assert(primeiro && primeiro.matches('meta[charset]'), 'O meta charset deve ser o primeiro elemento do head.');
          assert(document.querySelector('meta[name=viewport]'), 'Falta a meta viewport.');
          assert(document.title.trim().length >= 10, 'O title deve ser específico.');
          const desc = document.querySelector('meta[name=description]');
          assert(desc && desc.content.trim().length >= 20, 'Falta uma meta description com conteúdo.');
        `),
        description: 'O head tem idioma, codificação, viewport, title e description',
        hint: 'Reveja o módulo 4: `charset` primeiro, depois `viewport`, `title` e `description`.',
      },
      {
        id: 'pular',
        kind: 'test',
        code: c(`
          const primeiro = document.body.firstElementChild;
          assert(primeiro && primeiro.matches('a[href^="#"]'), 'O primeiro elemento do body deve ser o link de pular.');
          const alvo = document.querySelector(primeiro.getAttribute('href'));
          assert(alvo && alvo.tagName === 'MAIN', 'O link de pular deve apontar para o id do main.');
        `),
        description: 'O link de pular leva ao main',
        hint: '`<a href="#conteudo">Pular para o conteúdo</a>` e `<main id="conteudo">`.',
      },
      {
        id: 'estrutura',
        kind: 'test',
        code: c(`
          assert(document.querySelector('header h1'), 'Falta o h1 dentro do header.');
          equal(document.querySelectorAll('h1').length, 1, 'Quantidade de h1:');
          const secoes = document.querySelectorAll('main h2[id]');
          assert(secoes.length >= 3, 'O main precisa de pelo menos três h2 com id.');
        `),
        description: 'Há header com h1 e pelo menos três seções h2 com id',
        hint: 'Um único `h1` no `header`; as seções do `main` usam `h2` com `id`.',
      },
      {
        id: 'sumario',
        kind: 'test',
        code: c(`
          const links = Array.from(document.querySelectorAll('main nav a[href^="#"]'));
          assert(links.length >= 3, 'O sumário precisa de pelo menos três links.');
          for (const a of links) assert(document.querySelector(a.getAttribute('href')), 'O link ' + a.getAttribute('href') + ' não leva a nenhum elemento.');
        `),
        description: 'O sumário leva a seções que existem',
        hint: 'Cada link do `nav` aponta para o `id` de um `h2`.',
      },
      {
        id: 'figura',
        kind: 'test',
        code: c(`
          const figura = document.querySelector('figure');
          assert(figura, 'Falta o figure.');
          const img = figura.querySelector('img');
          assert(img && img.alt.trim(), 'A imagem do figure precisa de alt.');
          assert(figura.querySelector('figcaption'), 'Falta o figcaption.');
        `),
        description: 'Há um figure com imagem descrita e legenda',
        hint: '`<figure><img src="..." alt="..."><figcaption>...</figcaption></figure>`.',
      },
      {
        id: 'formulario',
        kind: 'test',
        code: c(`
          const form = document.querySelector('main form');
          assert(form, 'Falta o formulário de inscrição.');
          const email = form.querySelector('input[type=email]');
          assert(email && email.required, 'O e-mail deve ser obrigatório e do tipo email.');
          assert(email.getAttribute('autocomplete') === 'email', 'O e-mail deve ter autocomplete="email".');
          const nome = Array.from(form.querySelectorAll('input')).find((i) => i.getAttribute('autocomplete') === 'name');
          assert(nome && nome.required, 'O nome deve ser obrigatório, com autocomplete="name".');
          for (const campo of form.querySelectorAll('input')) assert(campo.labels.length, 'Há um campo sem rótulo.');
          assert(form.querySelector('button[type=submit]'), 'Falta o botão type="submit".');
        `),
        description: 'O formulário tem nome e e-mail obrigatórios, rotulados e com autocomplete',
        hint: 'Reveja o módulo 2: `label for`, `required`, `type="email"` e `autocomplete`.',
      },
      {
        id: 'data',
        kind: 'element',
        selector: 'time[datetime]',
        min: 1,
        description: 'A data do evento usa time com datetime',
        hint: 'Exemplo: `<time datetime="2027-05-20">20 de maio</time>`.',
      },
    ],
    solution: {
      explanation: [
        'A página combina os cinco módulos: semântica, formulários, mídia, metadados e organização de documentos extensos.',
        'Use um validador de HTML, como o do W3C, para revisar páginas reais além destes critérios.',
      ],
      code: {
        html: c(`
          <!DOCTYPE html>
          <html lang="pt-BR">
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1">
              <title>Feira de Ciências 2027 | Escola Aurora</title>
              <meta name="description" content="Projetos dos alunos, oficinas e premiação da Feira de Ciências da Escola Aurora.">
            </head>
            <body>
              <a href="#conteudo">Pular para o conteúdo</a>
              <header>
                <h1>Feira de Ciências 2027</h1>
                <p>Em <time datetime="2027-05-20">20 de maio</time>, no ginásio da escola.</p>
              </header>
              <main id="conteudo">
                <nav aria-label="Sumário">
                  <ul>
                    <li><a href="#projetos">Projetos</a></li>
                    <li><a href="#galeria">Galeria</a></li>
                    <li><a href="#inscricao">Inscrição</a></li>
                  </ul>
                </nav>

                <h2 id="projetos">Projetos</h2>
                <p>Mais de 40 projetos de alunos do ensino médio.</p>

                <h2 id="galeria">Galeria</h2>
                <figure>
                  <img src="https://picsum.photos/700/400" width="700" height="400" alt="Alunos apresentando um vulcão de bicarbonato">
                  <figcaption>Feira de 2026: o projeto mais votado pelo público.</figcaption>
                </figure>

                <h2 id="inscricao">Inscrição</h2>
                <form>
                  <label for="nome">Nome</label>
                  <input id="nome" name="nome" autocomplete="name" required>
                  <label for="email">E-mail</label>
                  <input id="email" name="email" type="email" autocomplete="email" required>
                  <button type="submit">Inscrever</button>
                </form>
              </main>
              <footer>
                <p>Escola Aurora</p>
              </footer>
            </body>
          </html>
        `),
      },
    },
  },
  // ---------------------------------------------------------------------------
  // Exercícios complementares (Etapa 11, H1)
  // ---------------------------------------------------------------------------
  {
    id: 'html-intermediario-titulo-e-descricao',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'title-e-meta-description',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'O título e a descrição de uma página de curso',
    description:
      'A página apresenta o curso de CSS Intermediário do site DevMaster, que ensina Flexbox, Grid e responsividade em 25 aulas.',
    instructions: ['Compare as propostas e escolha a melhor para esta página.'],
    hints: [
      'O título aparece na aba e no resultado da busca, onde os buscadores cortam textos longos: o assunto vem antes do nome do site.',
      'A descrição não melhora a posição na busca, mas ajuda a pessoa a decidir o clique. E cada página precisa dos seus próprios textos.',
    ],
    question: 'Qual proposta você escolheria?',
    options: [
      {
        id: 'a',
        text: 'Título "DevMaster"; descrição "Bem-vindo ao DevMaster, a melhor plataforma de estudos."',
        feedback:
          'Vago: o título não diz o assunto da página, e a descrição serviria para qualquer página do site. Os buscadores tendem a reescrever textos assim.',
      },
      {
        id: 'b',
        text: 'Título "CSS Intermediário: Flexbox, Grid e responsividade | DevMaster"; descrição "Monte layouts com Flexbox e Grid e crie páginas responsivas em 25 aulas com exercícios no navegador."',
        feedback:
          'Correto. Título único e específico, com o assunto primeiro e a marca no fim; a descrição resume o que a pessoa vai encontrar.',
      },
      {
        id: 'c',
        text: 'Título "DevMaster | Cursos | CSS | Intermediário | Flexbox | Grid | Layout | Responsivo | Aprenda CSS grátis online"; descrição com as mesmas palavras repetidas.',
        feedback:
          'Uma lista de palavras-chave é cortada no resultado, começa pela marca e não descreve a página. Repetir termos não melhora a posição na busca.',
      },
      {
        id: 'd',
        text: 'Usar o título e a descrição da opção b em todas as 25 aulas do curso, para reforçar a marca.',
        feedback:
          'Títulos repetidos impedem distinguir as páginas nas abas e na busca, e os buscadores podem substituí-los. Cada aula precisa do seu título.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        'Um bom `title` é único, específico e curto, com o assunto antes do nome do site. A `meta description` resume a página em uma ou duas frases.',
        'Os buscadores podem reescrever títulos vagos, longos ou repetidos e trocar descrições genéricas por trechos do conteúdo.',
      ],
    },
  },
  {
    id: 'html-intermediario-icones-do-site',
    courseSlug: course,
    moduleNumber: 4,
    lessonSlug: 'favicon-e-icones-do-site',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'facil',
    title: 'Os três ícones do site',
    description:
      'Complete as declarações do `<head>` para o ícone da aba (em ICO e em SVG) e para o ícone usado na tela inicial de celulares.',
    instructions: [
      'O `favicon.ico` tem 32 × 32 pixels.',
      'O `icone.svg` é um ícone vetorial: informe o tipo de mídia dele.',
      'O `apple-touch-icon.png` (180 × 180 pixels) é usado quando a página é adicionada à tela inicial.',
    ],
    hints: [
      'Os ícones da aba usam o mesmo valor de `rel`; o atributo `sizes` informa a dimensão no formato largura × altura, com um "x" minúsculo.',
      'O tipo de mídia do SVG é `image/svg+xml`. O ícone da tela inicial tem um `rel` próprio, com o mesmo nome do arquivo.',
    ],
    language: 'html',
    template: c(`
      <link rel="{{aba}}" href="/favicon.ico" sizes="{{tamanho}}">
      <link rel="icon" href="/icone.svg" type="{{tipo}}">
      <link rel="{{inicial}}" href="/apple-touch-icon.png">
    `),
    blanks: [
      { id: 'aba', label: 'rel do ícone da aba', size: 8 },
      { id: 'tamanho', label: 'Tamanho do favicon.ico', size: 6 },
      { id: 'tipo', label: 'Tipo de mídia do SVG', size: 14 },
      { id: 'inicial', label: 'rel do ícone da tela inicial', size: 16 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'favicon',
        kind: 'test',
        code: c(`
          const ico = document.querySelector('link[href="/favicon.ico"]');
          equal([ico?.getAttribute('rel'), ico?.getAttribute('sizes')], ['icon', '32x32'], 'rel e sizes do favicon.ico:');
        `),
        description: 'O favicon.ico é declarado como ícone de 32x32',
        hint: '`rel="icon"` e `sizes="32x32"`.',
      },
      {
        id: 'svg',
        kind: 'attribute',
        selector: 'link[href="/icone.svg"]',
        attribute: 'type',
        pattern: '^image/svg\\+xml$',
        description: 'O ícone SVG informa o tipo image/svg+xml',
        hint: '`type="image/svg+xml"`.',
      },
      {
        id: 'tela-inicial',
        kind: 'attribute',
        selector: 'link[href="/apple-touch-icon.png"]',
        attribute: 'rel',
        pattern: '^apple-touch-icon$',
        description: 'O ícone da tela inicial usa rel="apple-touch-icon"',
        hint: '`rel="apple-touch-icon"`.',
      },
    ],
    solution: {
      explanation: [
        'O `.ico` atende navegadores e ferramentas antigas; o SVG fica nítido em qualquer tamanho; o `apple-touch-icon` é usado ao adicionar a página à tela inicial.',
        'Três declarações cobrem os casos comuns. Teste o resultado em uma aba e no "adicionar à tela inicial" de um celular.',
      ],
    },
  },
];
