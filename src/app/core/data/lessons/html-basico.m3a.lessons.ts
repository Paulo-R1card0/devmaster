import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Básico — Módulo 3: Textos, links e imagens (aulas 3.1 a 3.3)

export const MODULE_3A: CourseLessonContent = {
  'titulos-e-hierarquia-de-conteudo': {
    introduction: [
      'Antes de ler um texto longo, a maioria das pessoas passa os olhos pelos títulos para decidir o que ler. Quem usa leitor de tela faz o mesmo, pulando de título em título com uma tecla. Para que isso funcione, os títulos precisam formar um **sumário coerente** da página.',
      'Nesta aula você vai usar os elementos `h1` a `h6` para organizar o conteúdo, escolher o nível de cada título pela estrutura do assunto e verificar se a hierarquia não tem saltos.',
    ],
    objectives: [
      'Usar os elementos `h1` a `h6` para marcar títulos e subtítulos',
      'Escolher o nível de cada título pela estrutura do conteúdo, e não pelo tamanho da letra',
      'Construir o esboço de títulos de uma página sem saltos de nível',
      'Diagnosticar problemas de hierarquia a partir do esboço de uma página',
    ],
    priorKnowledge: [
      'Escrever documentos completos e válidos (módulo 2).',
      'Indentar e comentar o código (aula 2.4).',
    ],
    body: [
      { type: 'heading', text: 'Seis níveis de título' },
      {
        type: 'paragraph',
        text: 'O HTML tem seis elementos de título: `h1`, o mais importante, até `h6`. Eles funcionam como os níveis de um sumário de livro: capítulo, seção, subseção. O número indica a **posição na estrutura**, e não a aparência.',
      },
      {
        type: 'code',
        sample: html(`
          <h1>Guia de hortas caseiras</h1>
          <h2>Escolhendo o local</h2>
          <p>A maioria das hortaliças precisa de pelo menos seis horas de sol por dia.</p>
          <h2>Plantas para começar</h2>
          <h3>Temperos</h3>
          <p>Cebolinha e salsinha crescem bem em vasos pequenos.</p>
          <h3>Folhas</h3>
          <p>Alface e rúcula podem ser colhidas em poucas semanas.</p>
        `),
        explanation: [
          'Há um único `h1`, com o assunto da página inteira.',
          'Os `h2` dividem o assunto em grandes partes; os `h3` subdividem uma delas.',
          'Lidos em sequência, os títulos resumem a página: "Guia de hortas caseiras → Escolhendo o local → Plantas para começar → Temperos, Folhas".',
        ],
      },
      { type: 'heading', text: 'O esboço da página' },
      {
        type: 'paragraph',
        text: 'O conjunto dos títulos forma o **esboço** (*outline*) da página. Um bom teste é escrever apenas os títulos, com recuo conforme o nível, e perguntar: esse esboço resume a página? Falta alguma parte? Algum título está no nível errado?',
      },
      {
        type: 'code',
        sample: text(
          `
          h1 Guia de hortas caseiras
            h2 Escolhendo o local
            h2 Plantas para começar
              h3 Temperos
              h3 Folhas
          `,
          'Esboço',
        ),
      },
      { type: 'heading', text: 'Regras de uso' },
      {
        type: 'list',
        items: [
          '**Um `h1` por página**, com o assunto principal. A especificação não proíbe mais de um, mas um único `h1` torna o esboço inequívoco e é a prática recomendada.',
          '**Não pule níveis** ao descer: depois de um `h2`, a subseção é `h3`, e não `h4`. Ao subir, pode-se voltar a qualquer nível anterior.',
          '**Não escolha o nível pelo tamanho.** Se o `h2` parece grande demais, ajuste a aparência com CSS; o nível continua sendo `h2`.',
          '**Não use títulos para destacar** frases que não iniciam uma seção. Para destaque, existem `strong` e `em`, vistos na próxima aula.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Por que a hierarquia importa para a acessibilidade',
        text: 'Leitores de tela oferecem uma lista de títulos da página e permitem saltar de um para outro, inclusive por nível (por exemplo, a tecla 2 vai para o próximo `h2` em leitores como o NVDA). Um título fora de nível ou um texto comum com aparência de título quebra essa navegação.',
      },
      {
        type: 'comparison',
        title: 'Três marcações para a mesma página',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <h3>Guia de hortas caseiras</h3>
              <h1>Escolhendo o local</h1>
              <p>Seis horas de sol por dia.</p>
              <h5>Plantas para começar</h5>
            `),
            comment:
              'Os níveis foram escolhidos pelo tamanho visual: o assunto principal virou `h3`, uma seção virou `h1`, e há um salto até `h5`. O esboço resultante não resume a página.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <h1>Guia de hortas caseiras</h1>
              <h2>Escolhendo o local</h2>
              <p>Seis horas de sol por dia.</p>
              <h2>Plantas para começar</h2>
              <h2>Temperos</h2>
            `),
            comment:
              'Há um `h1` e não há saltos. Porém, "Temperos" é uma parte de "Plantas para começar", e não uma seção irmã: deveria ser `h3`.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <h1>Guia de hortas caseiras</h1>
              <h2>Escolhendo o local</h2>
              <p>Seis horas de sol por dia.</p>
              <h2>Plantas para começar</h2>
              <h3>Temperos</h3>
            `),
            comment:
              'Cada nível corresponde à relação real entre as partes do conteúdo, e o esboço lido sozinho descreve a página.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Do sumário ao HTML',
        steps: [
          'Escolha um assunto que você domina (um jogo, uma receita, um esporte) e escreva, em papel ou em um comentário, um sumário com três partes, uma delas com duas subpartes.',
          'Transforme o sumário em títulos `h1`, `h2` e `h3`, com um parágrafo curto depois de cada título.',
          'Escreva o esboço só com os títulos, recuados por nível, e confira se ele resume a página.',
          'Troque de propósito um `h3` por `h4` e explique, em um comentário, por que isso cria um salto.',
        ],
        expected:
          'A página tem um `h1`, três `h2` e dois `h3` dentro de um dos `h2`, cada título seguido de um parágrafo. O esboço mostra a mesma estrutura do sumário original. Com o `h4`, o esboço passa a ter um nível "fantasma" entre `h2` e `h4`, que confunde quem navega por títulos.',
        hint: 'Se ficar em dúvida sobre o nível, pergunte: este título é uma parte de qual outro? Ele fica um nível abaixo daquele.',
      },
    ],
    mistakes: [
      {
        title: 'Escolher o título pelo tamanho',
        description:
          'Usar `h4` porque "o `h2` é grande demais" quebra a hierarquia. O tamanho é ajustado com CSS; o nível segue o conteúdo.',
      },
      {
        title: 'Texto em negrito simulando título',
        description:
          'Um parágrafo com `strong` parece título, mas não aparece na lista de títulos dos leitores de tela. Se o texto inicia uma seção, use um elemento de título.',
        sample: html(`<p><strong>Plantas para começar</strong></p>`),
      },
      {
        title: 'Vários `h1` sem motivo',
        description:
          'Repetir o `h1` em cada seção apaga a diferença entre o assunto da página e suas partes. Use um `h1` e organize as seções com `h2`.',
      },
    ],
    reflection: [
      {
        question:
          'Se o CSS pode deixar um `h2` com a aparência que você quiser, qual é a diferença entre um `h2` e um parágrafo com letra grande?',
        answer:
          'O significado. O `h2` informa a navegadores, leitores de tela e buscadores que ali começa uma seção, e passa a fazer parte do esboço da página. O parágrafo grande só parece um título para quem vê; para as tecnologias assistivas, é texto comum.',
      },
      {
        question:
          'Por que é permitido voltar de um `h4` direto para um `h2`, mas não descer de um `h2` direto para um `h4`?',
        answer:
          'Porque voltar significa encerrar uma subseção e iniciar uma nova seção de nível mais alto, o que é uma estrutura válida. Descer pulando um nível cria uma subseção sem a seção intermediária, como um capítulo 2.1.1 sem o 2.1.',
      },
    ],
    summary: [
      '`h1` a `h6` marcam títulos pela posição na estrutura, como os níveis de um sumário.',
      'Use um `h1` com o assunto da página e não pule níveis ao descer.',
      'O esboço de títulos deve resumir a página.',
      'Aparência se ajusta com CSS; destaque sem início de seção se faz com `strong` ou `em`.',
    ],
    glossary: [
      {
        term: 'Título (heading)',
        definition: 'Elemento `h1` a `h6` que inicia uma seção do conteúdo.',
      },
      {
        term: 'Hierarquia de títulos',
        definition:
          'Relação de níveis entre os títulos, de `h1` (mais geral) a `h6` (mais específico).',
      },
      {
        term: 'Esboço (outline)',
        definition: 'Lista dos títulos da página organizados por nível.',
      },
      {
        term: 'Salto de nível',
        definition:
          'Passagem de um título para outro mais de um nível abaixo, como de `h2` para `h4`.',
      },
    ],
    nextStep:
      'Os títulos organizam as seções; dentro delas, o conteúdo é escrito em parágrafos. A próxima aula trata de parágrafos, quebras de linha e dos elementos de ênfase `strong` e `em`.',
    selfCheck: [
      {
        question: 'Uma página tem `h1`, `h2`, `h4`. O que há de errado?',
        answer: 'Há um salto de nível: depois de `h2`, a subseção deveria ser `h3`.',
      },
      {
        question: 'O nível de um título deve ser escolhido por qual critério?',
        answer: 'Pela posição daquele conteúdo na estrutura da página, nunca pelo tamanho visual.',
      },
      {
        question: 'Como um leitor de tela usa os títulos?',
        answer:
          'Lista os títulos e permite saltar entre eles, inclusive por nível, como em um sumário.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: '<h1>–<h6>: The HTML Section Heading elements',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/Heading_Elements`,
      },
      {
        title: 'Headings and sections',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/html/headings-and-sections',
      },
      {
        title: 'Page Structure Tutorial — Headings',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/page-structure/headings/',
      },
    ],
  },

  'paragrafos-quebras-de-linha-e-enfase': {
    introduction: [
      'Depois dos títulos, a maior parte de uma página é texto corrido. Marcá-lo bem significa dividir ideias em parágrafos, quebrar linhas apenas quando a quebra faz parte do conteúdo e indicar **por que** uma palavra se destaca: porque é importante ou porque deve ser lida com outra entonação.',
      'Nesta aula você vai usar `p`, `br`, `strong` e `em`, diferenciar importância de ênfase e evitar os elementos que mudam só a aparência.',
    ],
    objectives: [
      'Usar o elemento `p` para dividir o texto em parágrafos',
      'Diferenciar a quebra de linha com `br` da separação em parágrafos',
      'Diferenciar `strong` (importância) de `em` (ênfase na leitura)',
      'Escolher entre elementos de significado e elementos de aparência para destacar trechos',
    ],
    priorKnowledge: [
      'Organizar a página com títulos em hierarquia (aula 3.1).',
      'Aninhar elementos corretamente (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'Parágrafos' },
      {
        type: 'paragraph',
        text: 'O elemento `p` representa um **parágrafo**: um bloco de texto sobre uma mesma ideia. O navegador separa um parágrafo do outro com um espaço vertical. Como você viu na aula 2.4, pular linhas no código não cria parágrafos; cada um precisa do próprio `p`.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'O `p` não pode conter elementos de bloco, como títulos, listas ou outro `p`. Se você abrir um `ul` dentro de um `p`, o navegador fecha o parágrafo automaticamente antes da lista, e o `</p>` que você escreveu depois fica sobrando.',
      },
      { type: 'heading', text: 'Quebra de linha com `br`' },
      {
        type: 'paragraph',
        text: 'O `br` é um elemento vazio que quebra a linha **dentro** do mesmo bloco de texto. Ele existe para casos em que a quebra faz parte do conteúdo, como os versos de um poema ou as linhas de um endereço.',
      },
      {
        type: 'code',
        sample: html(`
          <p>
            Biblioteca do Bairro<br>
            Rua das Acácias, 120<br>
            São Paulo – SP
          </p>
        `),
        explanation: [
          'As três linhas formam um único endereço, por isso ficam no mesmo parágrafo, separadas por `br`.',
          'Se fossem três informações independentes, o correto seria usar três parágrafos ou uma lista.',
        ],
      },
      { type: 'heading', text: '`strong` e `em`: significados diferentes' },
      {
        type: 'paragraph',
        text: 'Os dois elementos destacam trechos, mas por motivos diferentes. O `strong` marca **importância, seriedade ou urgência**: algo que a pessoa não pode deixar de ler. O `em` marca **ênfase na fala**: a palavra que seria pronunciada com outra entonação, mudando o sentido da frase.',
      },
      {
        type: 'example',
        title: 'Importância e ênfase',
        text: 'Nos dois casos o navegador muda a aparência (negrito e itálico), mas o que importa é o significado.',
        sample: html(`
          <p><strong>Atenção:</strong> as inscrições terminam na sexta-feira.</p>
          <p>Eu não disse que <em>ela</em> pegou o livro.</p>
          <p>Eu não disse que ela pegou <em>o livro</em>.</p>
        `),
        explanation: [
          'No primeiro parágrafo, "Atenção" é um aviso importante: `strong`.',
          'Nos outros dois, a ênfase muda o sentido: no segundo, foi outra pessoa; no terceiro, ela pegou outra coisa.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Existem também `b` e `i`, que hoje têm usos específicos: `b` chama atenção sem indicar importância (como palavras-chave em um resumo), e `i` marca textos em outra voz, como termos estrangeiros ou nomes científicos. No dia a dia, `strong` e `em` cobrem quase todos os casos; se o objetivo é só mudar a aparência, use CSS.',
      },
      {
        type: 'code',
        sample: html(`<p>O manjericão (<i lang="la">Ocimum basilicum</i>) gosta de sol.</p>`),
        explanation: [
          'O nome científico não é enfatizado na fala; ele está em outro idioma, por isso `i` com `lang="la"` (latim).',
        ],
      },
      {
        type: 'comparison',
        title: 'Um aviso com destaque',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              ATENÇÃO<br><br>
              <b>As inscrições terminam na sexta.</b><br><br>
              Traga um documento com foto.
            `),
            comment:
              'Sem parágrafos, o texto fica solto no corpo. As linhas em branco são feitas com `br` repetidos, e o destaque usa `b`, que não comunica importância. O "ATENÇÃO" em maiúsculas pode ser soletrado letra por letra por alguns leitores de tela.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <p>Atenção:</p>
              <p><strong>As inscrições terminam na sexta.</strong></p>
              <p>Traga um documento com foto.</p>
            `),
            comment:
              'Cada ideia tem seu parágrafo e o destaque usa `strong`. Mas "Atenção:" ficou isolado em um parágrafo sem conteúdo próprio, separado do aviso a que se refere.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <p><strong>Atenção:</strong> as inscrições terminam na sexta-feira.</p>
              <p>Traga um documento com foto.</p>
            `),
            comment:
              'O aviso e seu rótulo ficam juntos, só o essencial recebe `strong` e o espaçamento entre os blocos fica por conta do navegador e, depois, do CSS.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Marcando um comunicado',
        steps: [
          'Escreva um comunicado curto sobre um evento, com um título `h1` e três parágrafos: o que é, quando e onde acontece, e o que levar.',
          'No parágrafo de local, escreva o endereço em duas linhas, com `br`.',
          'Destaque com `strong` a informação que ninguém pode deixar de ler.',
          'Escreva uma frase em que a ênfase de uma palavra mude o sentido, e marque essa palavra com `em`.',
        ],
        expected:
          'O comunicado tem `h1` e três `p`; o endereço usa um `br` dentro do mesmo parágrafo; há um `strong` em uma informação crítica, como a data-limite; e um `em` cujo sentido muda se a ênfase for retirada.',
        hint: 'Leia a frase com `em` em voz alta, enfatizando outra palavra. Se o sentido mudou, a marcação faz sentido.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `br` para separar parágrafos',
        description:
          'Sequências de `<br><br>` imitam parágrafos, mas não criam blocos de texto. Leitores de tela não os anunciam como parágrafos, e o espaçamento não pode ser controlado pelo CSS.',
      },
      {
        title: 'Destacar demais',
        description:
          'Quando tudo está em `strong`, nada se destaca. Reserve a importância para o que realmente não pode ser ignorado.',
      },
      {
        title: 'Lista ou título dentro de `p`',
        description:
          'Elementos de bloco não podem ficar dentro de um parágrafo. Feche o `p` antes da lista ou do título.',
        sample: html(`
          <p>Leve:
            <ul><li>Documento</li></ul>
          </p>
        `),
      },
    ],
    reflection: [
      {
        question: 'Se `strong` e `b` aparecem iguais na tela, por que escolher um ou outro?',
        answer:
          'Porque a escolha comunica o motivo do destaque a quem não vê a tela e a quem processa o conteúdo, como buscadores e ferramentas de resumo. A aparência pode ser mudada pelo CSS a qualquer momento; o significado só existe se estiver na marcação.',
      },
      {
        question: 'Em que situação o `br` é a escolha correta?',
        answer:
          'Quando a quebra de linha faz parte do próprio conteúdo, como em endereços e poemas, e as linhas não formam ideias independentes.',
      },
    ],
    summary: [
      'Cada parágrafo é um `p`; o navegador cuida do espaçamento.',
      '`br` quebra a linha dentro do mesmo bloco, quando a quebra faz parte do conteúdo.',
      '`strong` indica importância; `em` indica ênfase que altera o sentido.',
      '`b` e `i` têm usos específicos; para mudar apenas a aparência, use CSS.',
    ],
    glossary: [
      { term: 'Parágrafo', definition: 'Bloco de texto sobre uma ideia, marcado com `p`.' },
      {
        term: 'Quebra de linha',
        definition: 'Mudança de linha dentro do mesmo bloco, feita com `br`.',
      },
      {
        term: 'Importância',
        definition: 'Destaque de seriedade ou urgência, marcado com `strong`.',
      },
      { term: 'Ênfase', definition: 'Destaque de entonação que muda o sentido, marcado com `em`.' },
    ],
    nextStep:
      'O texto já está organizado em títulos e parágrafos. A próxima aula conecta páginas entre si com links e explica a diferença entre caminhos absolutos e relativos.',
    selfCheck: [
      {
        question: 'Qual elemento usar para destacar "Proibido fumar" em um aviso?',
        answer: '`strong`, porque indica importância.',
      },
      {
        question: 'Por que `<br><br>` não deve substituir parágrafos?',
        answer:
          'Porque não cria blocos de texto: o conteúdo continua sendo um único bloco para leitores de tela e para o CSS.',
      },
      {
        question: 'O que acontece com um `ul` escrito dentro de um `p`?',
        answer:
          'O navegador fecha o `p` antes da lista, porque parágrafos não podem conter elementos de bloco.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: '<p>: The Paragraph element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/p`,
      },
      {
        title: '<strong>: The Strong Importance element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/strong`,
      },
      {
        title: '<em>: The Emphasis element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/em`,
      },
    ],
  },

  'links-caminhos-absolutos-e-relativos': {
    introduction: [
      'O link é o que transforma documentos isolados em uma **rede**: a web. Um link leva a pessoa para outra página do mesmo site, para outro site, para um trecho da mesma página ou para um e-mail. Para funcionar, o endereço de destino precisa estar certo, e o texto do link precisa dizer para onde ele leva.',
      'Nesta aula você vai criar links com o elemento `a`, escrever caminhos absolutos e relativos, prever o destino de um caminho relativo e escrever textos de link compreensíveis fora de contexto.',
    ],
    objectives: [
      'Criar links com o elemento `a` e o atributo `href`',
      'Diferenciar caminhos absolutos de caminhos relativos',
      'Prever o destino de um caminho relativo a partir da pasta do arquivo atual',
      'Criar links para trechos da mesma página com `id` e `#`',
      'Escrever textos de link que descrevem o destino',
    ],
    priorKnowledge: [
      'Escrever atributos com valores entre aspas (aula 2.1).',
      'Saber que arquivos ficam em pastas no computador.',
    ],
    body: [
      { type: 'heading', text: 'O elemento `a`' },
      {
        type: 'code',
        sample: html(`<a href="https://www.w3.org/">Consórcio World Wide Web (W3C)</a>`),
        explanation: [
          '`a` vem de *anchor* (âncora). O atributo `href` (*hypertext reference*) guarda o endereço de destino.',
          'O conteúdo do elemento é o texto clicável. Ele é o que a pessoa lê e o que leitores de tela anunciam.',
        ],
      },
      { type: 'heading', text: 'Caminhos absolutos' },
      {
        type: 'paragraph',
        text: 'Um **caminho absoluto** contém o endereço completo: protocolo (`https://`), domínio e, opcionalmente, o caminho dentro do site. Ele leva ao mesmo lugar independentemente de onde o link estiver. Use-o para apontar para **outros sites**.',
      },
      { type: 'heading', text: 'Caminhos relativos' },
      {
        type: 'paragraph',
        text: 'Um **caminho relativo** é escrito a partir da pasta em que está o arquivo atual. Ele é usado para ligar as páginas do **seu** site: continua funcionando se o site inteiro mudar de endereço ou de computador, porque descreve apenas a posição de um arquivo em relação ao outro.',
      },
      {
        type: 'code',
        sample: text(
          `
          meu-site/
          ├── index.html
          ├── sobre.html
          └── eventos/
              ├── agenda.html
              └── fotos.html
          `,
          'Estrutura de pastas',
        ),
      },
      {
        type: 'list',
        items: [
          'De `index.html` para `sobre.html` (mesma pasta): `href="sobre.html"`.',
          'De `index.html` para `agenda.html` (uma pasta abaixo): `href="eventos/agenda.html"`.',
          'De `agenda.html` para `fotos.html` (mesma pasta): `href="fotos.html"`.',
          'De `agenda.html` para `index.html` (uma pasta acima): `href="../index.html"`. O `..` significa "a pasta que contém a pasta atual".',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Caminhos do seu computador',
        text: 'Nunca use caminhos como `C:\\Users\\ana\\site\\sobre.html` ou `file:///...` em links. Eles só existem no seu computador e quebram assim que o site é publicado ou aberto em outra máquina.',
      },
      { type: 'heading', text: 'Links para trechos da página e para e-mail' },
      {
        type: 'code',
        sample: html(`
          <a href="#horarios">Ver horários</a>
          ...
          <h2 id="horarios">Horários de funcionamento</h2>

          <a href="mailto:contato@exemplo.com">Escreva para contato@exemplo.com</a>
        `),
        explanation: [
          '`#horarios` leva ao elemento com `id="horarios"` na mesma página. O `id` deve ser único no documento.',
          'Também é possível combinar: `sobre.html#equipe` abre `sobre.html` já no trecho com `id="equipe"`.',
          '`mailto:` abre o programa de e-mail da pessoa com o destinatário preenchido. Mostre o endereço no texto, porque nem todos têm um programa configurado.',
        ],
      },
      { type: 'heading', text: 'Abrir em nova aba' },
      {
        type: 'paragraph',
        text: 'O atributo `target="_blank"` abre o destino em nova aba. Use com moderação: tirar a pessoa da aba atual sem aviso desorienta, principalmente quem usa leitor de tela. Quando fizer sentido (por exemplo, um documento de referência durante um formulário), avise no texto e acrescente `rel="noopener"`, que impede a página aberta de controlar a aba de origem. Navegadores atuais já aplicam esse comportamento por padrão, mas declará-lo deixa a intenção explícita e protege navegadores antigos.',
      },
      {
        type: 'code',
        sample: html(
          `<a href="https://validator.w3.org/" target="_blank" rel="noopener">Validador do W3C (abre em nova aba)</a>`,
        ),
      },
      { type: 'heading', text: 'Textos de link' },
      {
        type: 'paragraph',
        text: 'Leitores de tela permitem listar todos os links da página, fora do texto ao redor. Uma lista com "clique aqui", "clique aqui" e "saiba mais" não informa nada. O texto do link deve descrever o destino mesmo lido sozinho.',
      },
      {
        type: 'comparison',
        title: 'Um link para a agenda',
        text: 'O arquivo atual é `index.html`, na raiz do site; a agenda está em `eventos/agenda.html`.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(
              `<p>Para ver a agenda, <a href="C:\\Users\\ana\\meu-site\\eventos\\agenda.html">clique aqui</a>.</p>`,
            ),
            comment:
              'O caminho só existe no computador da autora, e "clique aqui" não descreve o destino fora da frase.',
          },
          {
            verdict: 'correta',
            sample: html(
              `<p>Para ver a agenda, <a href="eventos/agenda.html">clique aqui</a>.</p>`,
            ),
            comment:
              'O caminho relativo está correto e funciona em qualquer computador. O texto do link ainda não informa o destino.',
          },
          {
            verdict: 'melhor',
            sample: html(
              `<p>Confira a <a href="eventos/agenda.html">agenda de eventos de março</a>.</p>`,
            ),
            comment:
              'Caminho relativo correto e texto de link que descreve o destino mesmo quando lido sozinho, em uma lista de links.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Um pequeno site com três páginas',
        steps: [
          'Crie a pasta `meu-site` com `index.html`, `sobre.html` e a subpasta `eventos` com `agenda.html`, cada página com a estrutura completa e um `h1`.',
          'Em `index.html`, crie links para `sobre.html` e para `eventos/agenda.html`.',
          'Em `agenda.html`, crie um link de volta para `index.html`.',
          'Em `index.html`, acrescente um link externo absoluto e um link para um trecho da própria página, com `id`.',
          'Abra o site no navegador e clique em todos os links.',
        ],
        expected:
          'Todos os links funcionam. O link de volta usa `../index.html`. O link externo começa com `https://`, e o link interno usa `#` seguido do `id` de um título. Nenhum `href` contém `C:` ou `file:`.',
        hint: 'Se um link não abrir, observe a barra de endereços do navegador: ela mostra o caminho que ele tentou abrir. Compare com a posição real do arquivo.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer o protocolo em links externos',
        description:
          '`href="www.w3.org"` é tratado como caminho relativo: o navegador procura uma pasta chamada `www.w3.org` dentro do seu site. Links externos precisam de `https://`.',
      },
      {
        title: 'Diferença entre maiúsculas e minúsculas',
        description:
          'No seu computador, `Sobre.html` e `sobre.html` podem ser o mesmo arquivo; na maioria dos servidores, não. Use nomes em minúsculas e escreva os caminhos exatamente iguais.',
      },
      {
        title: 'Textos de link vagos',
        description:
          '"Clique aqui", "saiba mais" e "este link" não descrevem o destino. Escreva o assunto da página de destino no próprio link.',
      },
      {
        title: '`id` repetido',
        description:
          'Se dois elementos tiverem o mesmo `id`, o link com `#` vai para o primeiro, e o documento fica inválido.',
      },
    ],
    reflection: [
      {
        question: 'Por que os links entre as páginas do próprio site devem ser relativos?',
        answer:
          'Porque descrevem apenas a posição de um arquivo em relação ao outro. O site continua funcionando no seu computador, em um servidor de testes e no endereço definitivo, sem alterar nenhum link.',
      },
      {
        question: 'Quem é prejudicado por um link "clique aqui"?',
        answer:
          'Quem usa leitor de tela e navega pela lista de links, quem passa os olhos pela página procurando o que clicar e os buscadores, que usam o texto do link para entender a página de destino.',
      },
    ],
    summary: [
      'Links são criados com `a` e o destino fica em `href`.',
      'Caminhos absolutos, com `https://`, levam a outros sites; caminhos relativos ligam as páginas do próprio site.',
      'Em caminhos relativos, `pasta/arquivo.html` desce uma pasta e `../arquivo.html` sobe uma.',
      '`#id` leva a um trecho da página; `mailto:` abre o e-mail.',
      'O texto do link deve descrever o destino mesmo lido sozinho.',
    ],
    glossary: [
      {
        term: 'Link (hiperlink)',
        definition: 'Elemento `a` que leva a outro documento ou trecho.',
      },
      { term: '`href`', definition: 'Atributo com o endereço de destino do link.' },
      {
        term: 'Caminho absoluto',
        definition: 'Endereço completo, com protocolo e domínio, que não depende da página atual.',
      },
      {
        term: 'Caminho relativo',
        definition: 'Endereço escrito a partir da pasta do arquivo atual.',
      },
      {
        term: 'Âncora (fragmento)',
        definition: 'Parte do endereço depois de `#`, que aponta para um `id`.',
      },
    ],
    nextStep:
      'Os caminhos relativos desta aula também são usados para inserir imagens. A próxima aula trata do elemento `img` e de como escrever um texto alternativo que cumpre a função da imagem.',
    selfCheck: [
      {
        question:
          'Em `eventos/agenda.html`, qual `href` leva a `sobre.html`, que está na pasta acima?',
        answer: '`../sobre.html`.',
      },
      {
        question: 'Por que `href="www.exemplo.com"` não abre o site?',
        answer: 'Sem o protocolo, o endereço é tratado como caminho relativo dentro do site atual.',
      },
      {
        question: 'Qual atributo deve acompanhar `target="_blank"` e por quê?',
        answer: '`rel="noopener"`, que impede a página aberta de controlar a aba de origem.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: '<a>: The Anchor element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/a`,
      },
      {
        title: 'Creating links',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Creating_links`,
      },
      {
        title: 'Link Purpose (In Context) — Understanding SC 2.4.4',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html',
      },
    ],
  },
};
