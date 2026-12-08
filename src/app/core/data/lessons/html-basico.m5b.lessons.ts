import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN } from './helpers';

// HTML Básico — Módulo 5: Formulários e páginas semânticas (aulas 5.4 e 5.5)

export const MODULE_5B: CourseLessonContent = {
  'estrutura-semantica-de-uma-pagina': {
    introduction: [
      'Quem visita um site reconhece, em segundos, o cabeçalho, o menu, o conteúdo principal e o rodapé, pela posição e pela aparência. Um leitor de tela, um buscador ou o modo de leitura do navegador não veem a aparência: só reconhecem essas regiões se o HTML as declarar.',
      'Nesta aula você vai estruturar uma página completa com `header`, `nav`, `main`, `section`, `article`, `aside` e `footer`, explicar o que cada elemento comunica e usar `div` apenas quando nenhum elemento semântico se aplica. O HTML Intermediário, módulo 1, aprofunda cada um desses elementos.',
    ],
    objectives: [
      'Estruturar uma página com `header`, `nav`, `main` e `footer`',
      'Diferenciar `section`, `article` e `aside` pelo papel do conteúdo',
      'Explicar como leitores de tela usam as regiões da página para navegar',
      'Escolher entre um elemento semântico e uma `div` para agrupar conteúdo',
    ],
    priorKnowledge: [
      'Organizar títulos em hierarquia (aula 3.1).',
      'Criar menus como listas de links (aula 4.1).',
      'Construir formulários (aulas 5.1 a 5.3).',
    ],
    body: [
      { type: 'heading', text: 'Semântica: o elemento diz o que o conteúdo é' },
      {
        type: 'paragraph',
        text: 'Um elemento **semântico** descreve o papel do conteúdo: `nav` é navegação, `main` é o conteúdo principal. Uma `div` é um agrupamento **sem significado**, útil para o CSS, mas que não informa nada. Até 2014, quando o HTML5 se tornou recomendação do W3C, as páginas eram feitas quase só de `div`s com classes como `class="menu"`; os elementos semânticos substituem essas convenções por marcações que qualquer ferramenta entende.',
      },
      { type: 'heading', text: 'As regiões de uma página' },
      {
        type: 'code',
        sample: html(
          `
          <body>
            <header>
              <a href="index.html"><img src="imagens/logotipo.svg" alt="Biblioteca do bairro — início" width="160" height="40"></a>
              <nav aria-label="Principal">
                <ul>
                  <li><a href="index.html">Início</a></li>
                  <li><a href="eventos/index.html">Eventos</a></li>
                  <li><a href="contato.html">Contato</a></li>
                </ul>
              </nav>
            </header>

            <main>
              <h1>Clube de leitura</h1>
              <section>
                <h2>Como funciona</h2>
                <p>Um encontro por mês para conversar sobre o livro escolhido.</p>
              </section>
              <section>
                <h2>Inscreva-se</h2>
                <form action="/inscricoes" method="post">...</form>
              </section>
            </main>

            <footer>
              <p>Biblioteca do bairro — Rua das Acácias, 120</p>
            </footer>
          </body>
          `,
          'index.html',
        ),
        explanation: [
          '`header`: o cabeçalho, com identidade do site e, em geral, a navegação principal.',
          '`nav`: um bloco de **links de navegação importantes**. Nem todo grupo de links é um `nav`; links soltos no texto não são.',
          '`main`: o conteúdo principal, **único** na página. Fica fora do `header` e do `footer`.',
          '`section`: uma seção temática do conteúdo, normalmente com um título próprio.',
          '`footer`: o rodapé, com informações sobre o site ou a seção (contato, direitos, links secundários).',
          '`aria-label="Principal"` dá um nome ao `nav`, útil quando a página tem mais de uma navegação.',
        ],
      },
      { type: 'heading', text: '`article` e `aside`' },
      {
        type: 'list',
        items: [
          '`article` é um conteúdo **independente**, que faria sentido sozinho fora da página: uma notícia, um post, um cartão de produto, um comentário. O teste é: ele poderia ser publicado em outro site, sozinho, e continuar compreensível?',
          '`aside` é um conteúdo **relacionado, mas secundário** ao que está ao redor: uma caixa de "leia também", uma nota explicativa, um bloco de patrocinadores.',
          '`section` agrupa partes de um mesmo assunto; ela não é independente como o `article`.',
        ],
      },
      {
        type: 'example',
        title: 'A página de notícias da biblioteca',
        text: 'Cada notícia é independente; a lista de mais lidas é secundária.',
        sample: html(`
          <main>
            <h1>Notícias</h1>
            <article>
              <h2>Novo acervo de quadrinhos</h2>
              <p>Chegaram 300 títulos doados por leitores.</p>
            </article>
            <article>
              <h2>Horário estendido em dezembro</h2>
              <p>A biblioteca abre até as 20h nas férias.</p>
            </article>
            <aside>
              <h2>Mais lidas da semana</h2>
              <ol>...</ol>
            </aside>
          </main>
        `),
      },
      { type: 'heading', text: 'Regiões e leitores de tela' },
      {
        type: 'paragraph',
        text: 'Leitores de tela transformam `header`, `nav`, `main`, `aside` e `footer` em **pontos de referência** (*landmarks*). A pessoa pode listar as regiões e saltar direto para o conteúdo principal, sem ouvir o menu em cada página. Por isso, todo o conteúdo visível deve estar dentro de alguma região, e o `main` deve conter o que é específico daquela página.',
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Quando a `div` é a escolha certa',
        text: 'A `div` continua útil para agrupar elementos apenas para fins de layout ou estilo, quando nenhum elemento semântico descreve o conteúdo. Por exemplo, um invólucro que limita a largura do conteúdo. O erro é usar `div` onde existe um elemento com significado.',
      },
      {
        type: 'comparison',
        title: 'O cabeçalho e o menu de um site',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="topo">
                <div class="logo">Biblioteca do bairro</div>
                <div class="menu">
                  <span><a href="index.html">Início</a></span>
                  <span><a href="contato.html">Contato</a></span>
                </div>
              </div>
            `),
            comment:
              'Visualmente pode ficar idêntico, mas para leitores de tela e buscadores não há cabeçalho nem navegação: só agrupamentos sem significado. O menu não é anunciado como lista nem como região.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <header>
                <p>Biblioteca do bairro</p>
                <nav>
                  <a href="index.html">Início</a>
                  <a href="contato.html">Contato</a>
                </nav>
              </header>
            `),
            comment:
              'As regiões de cabeçalho e navegação são reconhecidas. Os links, porém, não estão em lista, e a quantidade de opções não é anunciada.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <header>
                <a href="index.html">Biblioteca do bairro</a>
                <nav aria-label="Principal">
                  <ul>
                    <li><a href="index.html">Início</a></li>
                    <li><a href="contato.html">Contato</a></li>
                  </ul>
                </nav>
              </header>
            `),
            comment:
              'Regiões, nome da navegação e lista de links. O nome do site também é um link para a página inicial, convenção que os visitantes esperam.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Estruturando a página do evento',
        steps: [
          'Desenhe, em papel ou em um comentário, as regiões de uma página de evento: identidade e menu, conteúdo principal (descrição, programação e formulário de inscrição), uma caixa de "eventos anteriores" e o rodapé.',
          'Marque a página com `header`, `nav`, `main`, `section`, `aside` e `footer`, mantendo um `h1` no `main` e `h2` em cada seção.',
          'Coloque o formulário de inscrição da aula 5.3 dentro de uma `section`.',
          'Valide a página e confira se o esboço de títulos continua coerente.',
        ],
        expected:
          'A página tem um único `main` com o `h1` e as seções de descrição, programação e inscrição, cada uma com `h2`. O `aside` contém os eventos anteriores, o `nav` contém uma lista de links e o `footer` fica fora do `main`. O validador não aponta erros.',
        hint: 'Para decidir entre `section` e `aside`, pergunte: se eu remover este bloco, a página perde parte do assunto principal (section) ou só um complemento (aside)?',
      },
    ],
    mistakes: [
      {
        title: 'Mais de um `main` visível',
        description:
          'A página tem um único conteúdo principal. Dois `main` visíveis confundem a navegação por regiões.',
      },
      {
        title: '`section` como substituta de `div`',
        description:
          'Usar `section` para todo agrupamento cria regiões sem título e sem tema. Se o bloco não tem um assunto próprio, uma `div` é mais honesta.',
      },
      {
        title: 'Todo grupo de links dentro de `nav`',
        description:
          '`nav` é para blocos de navegação importantes. Links de redes sociais no rodapé ou links no meio do texto normalmente não precisam de `nav`.',
      },
    ],
    reflection: [
      {
        question:
          'Se duas páginas, uma feita com `div` e outra com elementos semânticos, têm a mesma aparência, o que muda para quem as visita?',
        answer:
          'Para quem enxerga e usa mouse, quase nada. Para quem usa leitor de tela, a página semântica permite pular direto para o conteúdo principal e reconhecer o menu; para buscadores e para o modo de leitura do navegador, ela indica o que é conteúdo e o que é acessório.',
      },
      {
        question: 'Como decidir se um bloco é `article`?',
        answer:
          'Perguntando se ele faria sentido sozinho, fora da página, como em um leitor de notícias ou compartilhado em uma rede social. Se sim, é um `article`; se depende do contexto ao redor, é uma `section` ou parte dela.',
      },
    ],
    summary: [
      'Elementos semânticos descrevem o papel do conteúdo; `div` não tem significado.',
      '`header`, `nav`, `main` (único) e `footer` formam as regiões principais da página.',
      '`section` agrupa partes de um assunto; `article` é independente; `aside` é secundário.',
      'Leitores de tela usam as regiões como pontos de referência para navegar.',
    ],
    glossary: [
      {
        term: 'Elemento semântico',
        definition: 'Elemento cujo nome descreve o papel do conteúdo.',
      },
      {
        term: 'Ponto de referência (landmark)',
        definition: 'Região da página reconhecida por tecnologias assistivas, como `nav` e `main`.',
      },
      { term: '`main`', definition: 'Conteúdo principal e específico da página; único.' },
      { term: '`article`', definition: 'Conteúdo independente, que faz sentido fora da página.' },
      { term: '`aside`', definition: 'Conteúdo relacionado, mas secundário.' },
    ],
    nextStep:
      'A página agora tem estrutura, formulário e conteúdo. A próxima aula reúne o que foi visto no curso em uma lista de checagem de acessibilidade básica e mostra como conferir uma página com ela.',
    selfCheck: [
      {
        question: 'Quantos `main` uma página deve ter?',
        answer: 'Um único `main` visível.',
      },
      {
        question: 'Uma caixa "Veja também" ao lado de uma notícia é `section` ou `aside`?',
        answer: '`aside`, porque é relacionada, mas secundária ao conteúdo principal.',
      },
      {
        question: 'Quando usar `div`?',
        answer:
          'Quando o agrupamento serve apenas para layout ou estilo e nenhum elemento semântico descreve o conteúdo.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Structuring documents',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Structuring_documents`,
      },
      {
        title: '<main>: The Main element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/main`,
      },
      {
        title: 'Page Structure Tutorial — Page Regions',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/page-structure/regions/',
      },
    ],
  },

  'acessibilidade-basica-no-html': {
    introduction: [
      'Ao longo do curso, várias decisões foram justificadas por quem usa leitor de tela, navega pelo teclado ou tem baixa visão: títulos em ordem, textos alternativos, rótulos, cabeçalhos de tabela. Isso não é um capítulo à parte: **acessibilidade é uma qualidade do HTML bem escrito**.',
      'Nesta aula você vai reunir essas práticas em uma lista de checagem, conferir uma página com ela usando o teclado e as ferramentas do navegador e corrigir os problemas encontrados. O HTML Avançado, módulo 1, aprofunda o tema com as diretrizes WCAG e ARIA.',
    ],
    objectives: [
      'Explicar quem é beneficiado por uma página acessível e de que forma',
      'Verificar uma página com uma lista de checagem de acessibilidade básica',
      'Navegar por uma página usando apenas o teclado',
      'Corrigir os problemas de acessibilidade mais comuns no HTML',
    ],
    priorKnowledge: [
      'Títulos, imagens e links (módulo 3).',
      'Tabelas com cabeçalhos (aulas 4.3 e 4.4).',
      'Formulários e estrutura semântica (aulas 5.1 a 5.4).',
    ],
    body: [
      { type: 'heading', text: 'Quem é beneficiado' },
      {
        type: 'list',
        items: [
          'Pessoas cegas, que usam **leitores de tela** (como NVDA, JAWS, VoiceOver e TalkBack) para ouvir a página.',
          'Pessoas com baixa visão, que **ampliam** a página ou usam alto contraste.',
          'Pessoas com limitações motoras, que navegam pelo **teclado** ou por dispositivos que o simulam.',
          'Pessoas com deficiências cognitivas, que se beneficiam de estrutura clara e instruções explícitas.',
          'Todos em situações temporárias: braço quebrado, sol na tela do celular, conexão lenta sem imagens.',
        ],
      },
      {
        type: 'paragraph',
        text: 'No Brasil, a Lei Brasileira de Inclusão (Lei nº 13.146/2015) estabelece a obrigatoriedade de acessibilidade nos sítios da internet mantidos por empresas com sede ou representação comercial no país e por órgãos de governo. A referência técnica internacional são as diretrizes WCAG, do W3C.',
      },
      { type: 'heading', text: 'Lista de checagem básica' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Idioma:** o `html` tem `lang` correto.',
          '**Título da página:** o `title` é específico.',
          '**Títulos:** há um `h1`, e a hierarquia não tem saltos.',
          '**Regiões:** o conteúdo está em `header`, `nav`, `main` e `footer`, com um único `main`.',
          '**Imagens:** todas têm `alt` adequado à função; as decorativas têm `alt=""`.',
          '**Links:** os textos descrevem o destino; não há "clique aqui".',
          '**Formulários:** todo campo tem `label` associado; grupos de opções têm `fieldset` e `legend`; as regras estão escritas.',
          '**Tabelas:** usadas só para dados, com `caption` e `th` com `scope`.',
          '**Teclado:** todos os links, campos e botões podem ser alcançados com Tab, na ordem de leitura, e o foco é visível.',
          '**Validação:** o documento não tem erros no validador.',
        ],
      },
      { type: 'heading', text: 'Navegando pelo teclado' },
      {
        type: 'paragraph',
        text: '**Tab** avança para o próximo elemento interativo, e **Shift+Tab** volta. **Enter** ativa links e botões; **Espaço** marca caixas e ativa botões; as **setas** mudam a opção em grupos de botões de opção. Elementos nativos como `a` com `href`, `button`, `input` e `select` já funcionam pelo teclado. É por isso que um "botão" feito com `div` e um clique de JavaScript é um problema: ele não recebe foco nem responde ao Enter.',
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'A ordem do teclado segue a ordem do código',
        text: 'O foco percorre os elementos na ordem em que aparecem no HTML. Se o CSS mudar visualmente a posição dos blocos, a ordem do teclado pode ficar sem sentido. Escreva o HTML na ordem lógica de leitura.',
      },
      { type: 'heading', text: 'Ferramentas de apoio' },
      {
        type: 'list',
        items: [
          'Painel **Accessibility** das ferramentas do desenvolvedor (Chrome e Edge) e **Accessibility Inspector** (Firefox): mostram o nome e o papel que cada elemento expõe às tecnologias assistivas.',
          '**Lighthouse** (no Chrome): relatório automático com uma seção de acessibilidade.',
          '**WAVE** (WebAIM): extensão que marca os problemas na própria página.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Ferramentas automáticas encontram apenas parte dos problemas. Elas detectam um `alt` ausente, mas não sabem se o `alt` presente descreve bem a imagem. A conferência manual, com a lista de checagem e o teclado, continua indispensável.',
      },
      {
        type: 'comparison',
        title: 'Um botão para abrir o regulamento',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`<div class="botao">Regulamento</div>`),
            comment:
              'Parece um botão, mas não recebe foco pelo teclado, não responde ao Enter e é anunciado como texto comum. Sem JavaScript, nem com clique funciona.',
          },
          {
            verdict: 'correta',
            sample: html(`<a href="regulamento.html">Clique aqui</a>`),
            comment:
              'Um link real, que recebe foco e funciona pelo teclado, já que a ação é ir para outra página. O texto, porém, não diz o destino.',
          },
          {
            verdict: 'melhor',
            sample: html(`<a href="regulamento.html">Regulamento do clube de leitura</a>`),
            comment:
              'Elemento nativo adequado à ação (navegar) e texto que descreve o destino. Se a ação fosse executar algo na página, como abrir um painel, o elemento correto seria `button`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Auditoria da página do evento',
        steps: [
          'Abra a página do evento da aula 5.4 e confira cada item da lista de checagem, anotando "atende" ou "não atende".',
          'Coloque o mouse de lado e percorra a página só com Tab, Shift+Tab, Enter, Espaço e setas. Preencha e envie o formulário assim.',
          'Rode o Lighthouse (aba Lighthouse das ferramentas do desenvolvedor, categoria Accessibility) e compare o relatório com suas anotações.',
          'Corrija os problemas encontrados e repita a conferência.',
        ],
        expected:
          'Todos os campos, links e botões são alcançados em uma ordem que faz sentido, e é possível enviar o formulário sem o mouse. O relatório do Lighthouse aponta parte dos problemas que você anotou, possivelmente outros, como contraste, que será tratado no CSS. Nenhum relatório automático confirma, sozinho, a qualidade dos textos alternativos.',
        hint: 'Se o foco "sumir" em algum momento, observe a barra de endereços e os elementos ao redor: ele pode estar em um elemento sem estilo de foco visível ou fora da área visível.',
      },
    ],
    mistakes: [
      {
        title: 'Elementos não nativos para ações',
        description:
          '`div` e `span` com clique não funcionam pelo teclado nem são anunciados como botões. Use `a` para navegar e `button` para executar ações.',
      },
      {
        title: 'Confiar só em ferramentas automáticas',
        description:
          'Uma nota alta no relatório automático não garante uma página acessível. Muitos critérios dependem de julgamento humano.',
      },
      {
        title: 'Remover o contorno de foco',
        description:
          'Ao estilizar a página, remover o contorno de foco deixa quem usa teclado sem saber onde está. Se mudar o estilo, ofereça outro indicador visível (tema do CSS Básico).',
      },
    ],
    reflection: [
      {
        question:
          'Por que acessibilidade é tratada como qualidade do HTML, e não como um recurso extra?',
        answer:
          'Porque a maior parte dela vem de usar os elementos corretamente: títulos, rótulos, textos alternativos, elementos nativos e estrutura semântica. Quando o HTML é bem escrito, a página já é em grande parte acessível; quando não é, nenhum ajuste posterior compensa totalmente.',
      },
      {
        question: 'Que itens da lista de checagem também beneficiam quem não tem deficiência?',
        answer:
          'Praticamente todos: títulos claros ajudam a escanear a página, rótulos visíveis evitam erros de preenchimento, textos de link descritivos ajudam a decidir onde clicar, e uma página que funciona pelo teclado é mais rápida de usar para quem preenche formulários longos.',
      },
    ],
    summary: [
      'Acessibilidade beneficia pessoas com deficiência e qualquer pessoa em situações temporárias.',
      'A lista de checagem básica cobre idioma, título, títulos, regiões, imagens, links, formulários, tabelas, teclado e validação.',
      'Elementos nativos funcionam pelo teclado; a ordem do foco segue a ordem do código.',
      'Ferramentas automáticas ajudam, mas não substituem a conferência manual.',
    ],
    glossary: [
      {
        term: 'Acessibilidade',
        definition:
          'Qualidade de uma página que pode ser usada por pessoas com diferentes capacidades.',
      },
      {
        term: 'Leitor de tela',
        definition: 'Programa que lê o conteúdo da tela em voz ou em braile.',
      },
      { term: 'Foco', definition: 'Indicação do elemento que recebe as ações do teclado.' },
      {
        term: 'WCAG',
        definition: 'Diretrizes de acessibilidade para conteúdo web, publicadas pelo W3C.',
      },
      {
        term: 'Elemento nativo',
        definition: 'Elemento do HTML com comportamento próprio, como `button`.',
      },
    ],
    nextStep:
      'Com esta aula, você concluiu o HTML Básico e pode construir o projeto final do curso, a página de inscrição em evento, de forma independente. O próximo passo é o CSS Básico, que dá aparência às páginas sem alterar sua estrutura.',
    selfCheck: [
      {
        question: 'Quais teclas avançam e voltam entre os elementos interativos?',
        answer: 'Tab avança e Shift+Tab volta.',
      },
      {
        question: 'Por que um "botão" feito com `div` é um problema?',
        answer: 'Porque não recebe foco, não responde ao teclado e não é anunciado como botão.',
      },
      {
        question: 'Um relatório automático sem erros garante que a página é acessível?',
        answer: 'Não. Ele detecta parte dos problemas; outros exigem conferência humana.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'Easy Checks — A First Review of Web Accessibility',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/test-evaluate/preliminary/',
      },
      {
        title: 'HTML: A good basis for accessibility',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Accessibility/HTML`,
      },
      {
        title: 'Lei nº 13.146, de 6 de julho de 2015 (Lei Brasileira de Inclusão)',
        source: 'Presidência da República — Planalto',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm',
      },
    ],
  },
};
