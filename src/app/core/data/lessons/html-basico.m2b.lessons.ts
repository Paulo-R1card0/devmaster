import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Básico — Módulo 2: Estrutura de um documento (aulas 2.4 e 2.5)

export const MODULE_2B: CourseLessonContent = {
  'comentarios-indentacao-e-boas-praticas': {
    introduction: [
      'O navegador não se importa com espaços, quebras de linha ou letras maiúsculas nos nomes das tags: um documento inteiro em uma única linha é exibido da mesma forma. Quem se importa são as **pessoas** que leem o código, inclusive você, semanas depois. Código difícil de ler esconde erros e torna cada alteração arriscada.',
      'Nesta aula você vai organizar um documento com indentação consistente, escrever comentários que explicam decisões e adotar as convenções usadas pela maioria das equipes.',
    ],
    objectives: [
      'Organizar um documento com indentação que revele o aninhamento',
      'Escrever comentários HTML que explicam intenções, e não o óbvio',
      'Aplicar convenções de escrita: tags em minúsculas, aspas duplas e nomes de arquivo sem espaços',
      'Revisar um documento desorganizado sem alterar o resultado exibido',
    ],
    priorKnowledge: [
      'Aninhar elementos corretamente (aula 2.1).',
      'Escrever a estrutura completa do documento com `head` e `body` (aulas 2.2 e 2.3).',
    ],
    body: [
      { type: 'heading', text: 'Espaços em branco no HTML' },
      {
        type: 'paragraph',
        text: 'No conteúdo dos elementos, o navegador **reduz sequências de espaços, tabulações e quebras de linha a um único espaço**. Por isso, pular linhas no código não cria parágrafos na página, e você pode distribuir o código em várias linhas para lê-lo melhor sem mudar o resultado.',
      },
      {
        type: 'code',
        sample: html(`
          <p>Este     texto
             aparece      em uma linha só.</p>
        `),
        explanation: [
          'Na página, o texto aparece como "Este texto aparece em uma linha só.".',
          'Para separar ideias, use elementos (`p`, listas, títulos), e não espaços. Quebras de linha dentro de um endereço ou poema são feitas com `br`, que a aula 3.2 detalha.',
        ],
      },
      { type: 'heading', text: 'Indentação' },
      {
        type: 'paragraph',
        text: '**Indentar** é recuar cada elemento filho em relação ao pai. Com isso, a estrutura da árvore fica visível: basta olhar a margem esquerda para saber quem está dentro de quem e onde cada elemento termina. A convenção mais comum é usar 2 espaços por nível; o importante é manter o mesmo padrão no arquivo inteiro.',
      },
      {
        type: 'example',
        title: 'Uma lista dentro de uma seção do corpo',
        text: 'Cada nível de aninhamento ganha 2 espaços. Elementos curtos, como os itens da lista, ficam em uma linha.',
        sample: html(`
          <body>
            <h1>Clube de leitura</h1>
            <p>Próximos encontros:</p>
            <ul>
              <li>12 de março</li>
              <li>9 de abril</li>
            </ul>
          </body>
        `),
        explanation: [
          'O `ul` está recuado em relação ao `body`, e os `li`, em relação ao `ul`.',
          'A tag de fechamento fica alinhada com a de abertura, o que facilita encontrar o fim de cada elemento.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Deixe a ferramenta formatar',
        text: 'Editores como o VS Code formatam o documento automaticamente (no VS Code, Shift+Alt+F no Windows e Linux, ou Shift+Option+F no macOS). Formatar com frequência mantém o padrão e revela erros de aninhamento: quando a indentação gerada "entorta", alguma tag está sem fechamento.',
      },
      { type: 'heading', text: 'Comentários' },
      {
        type: 'paragraph',
        text: 'Comentários são trechos ignorados pelo navegador, escritos entre `<!--` e `-->`. Eles servem para explicar **por que** algo foi feito, marcar seções longas ou deixar avisos para quem vai manter o código.',
      },
      {
        type: 'code',
        sample: html(`
          <!-- Horários confirmados com a coordenação em março; revisar em julho. -->
          <p>Aberta de segunda a sábado, das 8h às 18h.</p>

          <!-- Comentário inútil: repete o que o código já diz -->
          <!-- parágrafo -->
          <p>Entrada gratuita.</p>
        `),
        explanation: [
          'O primeiro comentário informa algo que o código não mostra: a origem e a validade da informação.',
          'O segundo apenas repete que existe um parágrafo, o que qualquer pessoa vê ao ler a tag.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Comentários são públicos',
        text: 'Comentários não aparecem na página, mas qualquer pessoa os lê pelo "Exibir código-fonte" do navegador. Nunca escreva senhas, dados pessoais ou observações internas em comentários.',
      },
      { type: 'heading', text: 'Convenções de escrita' },
      {
        type: 'list',
        items: [
          'Nomes de tags e atributos em **minúsculas**: `<p>`, e não `<P>`. O HTML aceita os dois, mas minúsculas são o padrão da comunidade e da especificação.',
          'Valores de atributos sempre entre **aspas duplas**.',
          'Nomes de arquivos em minúsculas, sem acentos e sem espaços, com hífens separando palavras: `clube-de-leitura.html`. Alguns servidores diferenciam maiúsculas de minúsculas, e espaços viram `%20` nos endereços.',
          'Um elemento de bloco por linha; elementos curtos podem ficar inteiros em uma linha.',
        ],
      },
      {
        type: 'comparison',
        title: 'O mesmo trecho, três níveis de organização',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <BODY><H1>Clube de leitura</H1><P>Encontros:</P><UL><LI>12 de março<LI>9 de abril</UL>
              <!-- lista --></BODY>
            `),
            comment:
              'Tudo em uma linha, tags em maiúsculas, `li` sem fechamento e um comentário que não acrescenta nada. O navegador exibe a página, mas encontrar um erro aqui exige ler caractere por caractere.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <body>
              <h1>Clube de leitura</h1>
              <p>Encontros:</p>
              <ul>
              <li>12 de março</li>
              <li>9 de abril</li>
              </ul>
              </body>
            `),
            comment:
              'Tags em minúsculas e todas fechadas, um elemento por linha. Sem indentação, porém, não se vê que os `li` estão dentro do `ul`.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <body>
                <h1>Clube de leitura</h1>

                <!-- Datas confirmadas com a biblioteca; atualizar a cada semestre. -->
                <p>Encontros:</p>
                <ul>
                  <li>12 de março</li>
                  <li>9 de abril</li>
                </ul>
              </body>
            `),
            comment:
              'A indentação mostra a árvore, uma linha em branco separa os blocos de assunto e o comentário registra uma informação que o código não contém.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reorganizando sem mudar o resultado',
        steps: [
          'Copie o trecho abaixo para o `body` de um documento e abra no navegador. Tire uma captura de tela.',
          'Reescreva o trecho com indentação de 2 espaços, tags em minúsculas e todas as tags fechadas.',
          'Acrescente um comentário útil, que explique uma decisão ou a origem de uma informação.',
          'Recarregue a página e compare com a captura: o resultado deve ser idêntico.',
        ],
        sample: html(`
          <H2>Cardápio</H2><P>Pratos do dia</P><OL><LI>Arroz e feijão<LI>Salada</OL><P>Preços sujeitos a alteração</P>
        `),
        expected:
          'O trecho reorganizado tem `h2`, `p`, `ol` com dois `li` fechados e outro `p`, cada um em sua linha, com os `li` recuados dentro do `ol`. A página continua exatamente igual: indentação e comentários não mudam o que é exibido.',
        hint: 'Comece fechando os `li`. Depois, use a formatação automática do editor e confira se a indentação gerada corresponde ao aninhamento que você esperava.',
      },
    ],
    mistakes: [
      {
        title: 'Usar espaços ou linhas em branco para formatar a página',
        description:
          'Espaços repetidos e linhas em branco no código não aparecem na página. Para separar conteúdos, use os elementos adequados; para controlar distâncias, use CSS.',
      },
      {
        title: 'Comentário sem fechamento',
        description:
          'Esquecer o `-->` transforma em comentário todo o restante do documento, que some da página.',
        sample: html(`
          <!-- Seção de contato
          <p>Telefone: (11) 5555-0000</p>
        `),
      },
      {
        title: 'Indentação que não corresponde ao aninhamento',
        description:
          'Recuar um elemento que não está dentro do anterior engana quem lê. A indentação deve refletir a árvore real; a formatação automática ajuda a manter isso.',
      },
    ],
    reflection: [
      {
        question:
          'O navegador ignora indentação e comentários. Por que eles são considerados parte da qualidade do código?',
        answer:
          'Porque o código é lido muito mais vezes do que é escrito, por pessoas que precisam entendê-lo para corrigi-lo ou ampliá-lo. Indentação e comentários reduzem o tempo para entender a estrutura e diminuem a chance de introduzir erros ao modificá-la.',
      },
      {
        question: 'Quando um comentário é melhor do que nenhum, e quando é pior?',
        answer:
          'É melhor quando registra algo que o código não diz: um motivo, uma origem, um aviso. É pior quando repete o óbvio, porque polui a leitura, ou quando fica desatualizado e passa a contradizer o código.',
      },
    ],
    summary: [
      'O navegador reduz espaços e quebras de linha a um espaço; a forma do código não altera a página.',
      'Indentação consistente revela o aninhamento e ajuda a encontrar tags sem fechamento.',
      'Comentários explicam decisões, são visíveis no código-fonte e nunca devem conter dados sensíveis.',
      'Convenções: minúsculas, aspas duplas, nomes de arquivo sem espaços e acentos.',
    ],
    glossary: [
      { term: 'Indentação', definition: 'Recuo de cada elemento filho em relação ao pai.' },
      {
        term: 'Comentário',
        definition: 'Trecho entre `<!--` e `-->`, ignorado pelo navegador.',
      },
      {
        term: 'Espaço em branco',
        definition: 'Espaços, tabulações e quebras de linha, reduzidos a um espaço na exibição.',
      },
      {
        term: 'Formatação automática',
        definition: 'Recurso do editor que reorganiza a indentação do código.',
      },
    ],
    nextStep:
      'Código organizado facilita encontrar erros, mas não garante que eles não existam. A próxima aula apresenta o validador do W3C, que confere o documento com as regras do HTML e aponta cada problema.',
    selfCheck: [
      {
        question:
          'Duas linhas em branco entre dois parágrafos no código aumentam a distância entre eles na página?',
        answer: 'Não. Espaços em branco no código são reduzidos; a distância é definida pelo CSS.',
      },
      {
        question:
          'Qual destes nomes de arquivo segue as convenções: `Fale Conosco.html` ou `fale-conosco.html`?',
        answer: '`fale-conosco.html`: minúsculas, sem espaços, com hífen.',
      },
      {
        question: 'Por que não guardar uma senha em um comentário HTML?',
        answer:
          'Porque comentários são enviados ao navegador e qualquer pessoa os lê no código-fonte.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Comments',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Guides/Comments`,
      },
      {
        title: 'Handling whitespace in HTML',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Guides/Text/Whitespace`,
      },
      {
        title: 'Getting started with HTML',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax`,
      },
    ],
  },

  'validando-o-html': {
    introduction: [
      'O navegador exibe quase qualquer coisa, mesmo cheia de erros, porque corrige o documento por conta própria. Isso é ótimo para quem visita a página, mas ruim para quem a escreve: o erro fica escondido até causar um problema em outro lugar, como um estilo que não se aplica ou um leitor de tela que pula um trecho.',
      'Nesta aula você vai usar o validador do W3C para conferir um documento, interpretar as mensagens de erro e aviso e corrigir os problemas apontados.',
    ],
    objectives: [
      'Usar o validador do W3C para conferir um documento por endereço, arquivo ou texto',
      'Diferenciar erros de avisos nas mensagens do validador',
      'Interpretar uma mensagem de erro e localizar sua causa no código',
      'Corrigir um documento inválido até que o validador não aponte erros',
    ],
    priorKnowledge: [
      'Escrever a estrutura completa do documento, com metadados (aulas 2.2 e 2.3).',
      'Organizar o código com indentação (aula 2.4).',
    ],
    body: [
      { type: 'heading', text: 'O que é validar' },
      {
        type: 'paragraph',
        text: '**Validar** é conferir se o documento segue as regras da especificação do HTML: elementos permitidos em cada lugar, atributos obrigatórios, tags fechadas e valores aceitos. O validador do W3C (validator.w3.org) faz essa conferência e lista cada problema com a linha em que ocorre.',
      },
      {
        type: 'paragraph',
        text: 'Um documento válido não é automaticamente bom, já que o validador não sabe se o texto alternativo descreve bem a imagem. Mas um documento inválido tem, com certeza, algo que cada navegador pode interpretar de um jeito.',
      },
      { type: 'heading', text: 'As três formas de enviar o documento' },
      {
        type: 'list',
        items: [
          '**Validate by URI**: para páginas já publicadas na internet.',
          '**Validate by File Upload**: para enviar o arquivo `.html` do seu computador.',
          '**Validate by Direct Input**: para colar o código. É a forma mais prática durante os estudos.',
        ],
      },
      { type: 'heading', text: 'Lendo as mensagens' },
      {
        type: 'paragraph',
        text: 'O validador classifica as mensagens em **Error** (o documento viola uma regra e deve ser corrigido) e **Warning** (algo permitido, mas provavelmente indesejado, como a falta do atributo `lang`). Cada mensagem informa a linha e a coluna e destaca o trecho do código.',
      },
      {
        type: 'example',
        title: 'Um documento com três problemas',
        text: 'Este documento parece correto no navegador, mas o validador aponta problemas.',
        sample: html(
          `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="UTF-8">
            </head>
            <body>
              <h1>Clube de leitura</h1>
              <img src="capa.jpg">
              <p>Inscrições <strong>abertas</p></strong>
            </body>
          </html>
          `,
          'documento.html',
        ),
        explanation: [
          '**Error: Element `head` is missing a required instance of child element `title`.** O `title` é obrigatório.',
          '**Error: An `img` element must have an `alt` attribute...** O texto alternativo é obrigatório (podendo ser vazio para imagens decorativas).',
          '**Error: End tag `p` seen, but there were open elements.** e mensagens seguintes: as tags `strong` e `p` se cruzam.',
          '**Warning: Consider adding a `lang` attribute to the `html` start tag...** Não impede a validação, mas afeta leitores de tela e tradutores.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Corrija de cima para baixo',
        text: 'Um único erro, como uma tag sem fechamento, pode gerar vários outros mais abaixo, porque o validador passa a interpretar o resto do documento de forma diferente. Corrija o primeiro erro, valide de novo e repita. Muitas vezes a lista inteira desaparece.',
      },
      { type: 'heading', text: 'Mensagens comuns e o que significam' },
      {
        type: 'list',
        items: [
          '`Stray end tag`: uma tag de fechamento sem a abertura correspondente, como um `</div>` a mais ou um `</img>`.',
          '`Unclosed element`: um elemento foi aberto e não foi fechado.',
          '`Duplicate ID`: dois elementos com o mesmo `id`, que deve ser único no documento.',
          '`Attribute X not allowed on element Y`: o atributo não existe para aquele elemento; consulte a referência.',
        ],
      },
      {
        type: 'comparison',
        title: 'Três formas de lidar com o validador',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(
              `
              "No navegador ficou certo, então está certo."
              (nunca validar)
              `,
              'Atitude',
            ),
            comment:
              'O navegador esconde os erros corrigindo-os por adivinhação. Eles voltam como estilos que não se aplicam ou conteúdos que o leitor de tela anuncia de forma estranha.',
          },
          {
            verdict: 'correta',
            sample: text(
              `
              Validar ao terminar a página e corrigir todos os erros.
              `,
              'Atitude',
            ),
            comment:
              'O documento final fica válido, mas os erros acumulados durante o desenvolvimento se combinam e geram listas longas, difíceis de interpretar.',
          },
          {
            verdict: 'melhor',
            sample: text(
              `
              Validar a cada bloco concluído, corrigir de cima para baixo
              e ler cada aviso para decidir se ele indica um problema real.
              `,
              'Atitude',
            ),
            comment:
              'Poucos erros por vez, cada um ligado ao trecho recém-escrito. Os avisos são tratados como alertas a analisar, e não ignorados nem tratados como erros.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Do documento inválido ao válido',
        steps: [
          'Acesse validator.w3.org e escolha **Validate by Direct Input**.',
          'Cole o documento do exemplo desta aula e clique em **Check**.',
          'Corrija o primeiro erro da lista, valide de novo e observe quantas mensagens desaparecem.',
          'Repita até não haver erros. Depois, resolva também o aviso sobre o `lang`.',
        ],
        expected:
          'Ao final, o validador exibe "Document checking completed. No errors or warnings to show.". O documento corrigido tem `lang="pt-BR"`, um `title`, `alt` na imagem e `<p>Inscrições <strong>abertas</strong></p>`.',
        hint: 'Se o validador estiver indisponível, confira a lista de mensagens comuns desta aula: os três erros do exemplo estão nela.',
      },
    ],
    mistakes: [
      {
        title: 'Corrigir todos os erros de uma vez',
        description:
          'Muitos erros são consequência do primeiro. Tentar corrigir todos de uma vez leva a mudanças desnecessárias. Corrija um, valide de novo.',
      },
      {
        title: 'Ignorar os avisos',
        description:
          'Avisos não invalidam o documento, mas costumam apontar problemas de acessibilidade ou de idioma. Leia cada um e decida conscientemente.',
      },
      {
        title: 'Confundir válido com acessível ou bem escrito',
        description:
          'O validador confere regras de sintaxe e estrutura. Ele não sabe se os títulos estão na ordem lógica nem se o `alt` descreve a imagem; essas decisões continuam sendo suas.',
      },
    ],
    reflection: [
      {
        question:
          'Por que um único erro no início do documento pode gerar dezenas de mensagens no validador?',
        answer:
          'Porque o validador continua a leitura a partir da árvore que montou. Uma tag sem fechamento faz todos os elementos seguintes parecerem estar dentro dela, e cada um vira uma violação. Corrigida a causa, as consequências desaparecem.',
      },
      {
        question: 'Um documento sem erros no validador está pronto para ser publicado?',
        answer:
          'Não necessariamente. Ele segue as regras de sintaxe, mas ainda pode ter títulos fora de ordem, textos alternativos ruins ou links com textos vagos. A validação é uma conferência necessária, mas não suficiente.',
      },
    ],
    summary: [
      'Validar confere o documento com as regras da especificação; o navegador esconde erros ao corrigi-los.',
      'Erros violam regras e devem ser corrigidos; avisos indicam algo provavelmente indesejado.',
      'Corrija de cima para baixo e valide de novo a cada correção.',
      'Documento válido não significa documento acessível ou bem estruturado.',
    ],
    glossary: [
      {
        term: 'Validação',
        definition: 'Conferência de um documento com as regras da especificação do HTML.',
      },
      {
        term: 'Validador',
        definition: 'Ferramenta que realiza a validação, como o Markup Validation Service do W3C.',
      },
      { term: 'Erro (validador)', definition: 'Violação de uma regra da especificação.' },
      {
        term: 'Aviso (validador)',
        definition: 'Construção permitida, mas que provavelmente indica um problema.',
      },
      {
        term: 'Tag órfã (stray end tag)',
        definition: 'Tag de fechamento sem a abertura correspondente.',
      },
    ],
    nextStep:
      'Com a estrutura do documento dominada e validada, o módulo 3 trata do conteúdo. A primeira aula organiza os textos com títulos e mostra por que a hierarquia deve seguir o assunto, e não o tamanho da letra.',
    selfCheck: [
      {
        question: 'Qual a diferença entre um erro e um aviso no validador?',
        answer:
          'O erro viola uma regra e torna o documento inválido; o aviso aponta algo permitido, mas provavelmente indesejado.',
      },
      {
        question: 'O que significa `Stray end tag img`?',
        answer:
          'Há uma tag de fechamento `</img>` sem abertura correspondente. Como `img` é vazio, essa tag não existe e deve ser removida.',
      },
      {
        question: 'Por que validar novamente depois de corrigir apenas o primeiro erro?',
        answer:
          'Porque os erros seguintes podem ser consequência dele e desaparecer com a correção.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'Markup Validation Service',
        source: 'W3C',
        url: 'https://validator.w3.org/',
      },
      {
        title: 'Debugging HTML',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Debugging_HTML`,
      },
      {
        title: 'HTML Living Standard',
        source: 'WHATWG',
        url: 'https://html.spec.whatwg.org/multipage/',
      },
    ],
  },
};
