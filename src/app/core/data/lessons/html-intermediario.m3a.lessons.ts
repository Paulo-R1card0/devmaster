import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Intermediário — Módulo 3: Áudio, vídeo e incorporações (aulas 3.1 a 3.3)
// O HTML Básico não trata mídia: este módulo parte apenas de imagens e
// texto alternativo (HTML Básico, aula 3.4).

export const MODULE_3A: CourseLessonContent = {
  'o-elemento-video-formatos-controles-e-poster': {
    introduction: [
      'Antes do HTML5, vídeos na web dependiam de plugins como o Flash, que precisavam ser instalados, falhavam com frequência e não funcionavam em celulares. Hoje o elemento `video` reproduz vídeos de forma nativa, com controles acessíveis pelo teclado, em qualquer navegador.',
      'Nesta aula você vai inserir vídeos com `video`, oferecer formatos alternativos com `source`, escolher entre os atributos de reprodução (`controls`, `poster`, `preload`, `autoplay`) e reservar o espaço do vídeo para que a página não "pule" enquanto ele carrega.',
    ],
    objectives: [
      'Inserir um vídeo com `video`, controles e imagem de capa',
      'Configurar formatos alternativos com `source` e prever qual arquivo o navegador escolhe',
      'Configurar `preload`, `width` e `height` considerando consumo de dados e estabilidade do layout',
      'Avaliar quando a reprodução automática é aceitável',
      'Diferenciar o conteúdo de reserva do elemento de uma alternativa acessível ao vídeo',
    ],
    priorKnowledge: [
      'Imagens com `img`, `width`, `height` e texto alternativo (HTML Básico, aula 3.4).',
      'Caminhos relativos e organização de arquivos (HTML Básico, aulas 3.3 e 3.5).',
    ],
    body: [
      { type: 'heading', text: 'O elemento `video`' },
      {
        type: 'code',
        sample: html(`
          <video src="media/aula-flexbox.mp4" controls width="640" height="360"
                 poster="media/aula-flexbox-capa.jpg">
            Seu navegador não reproduz vídeos.
            <a href="media/aula-flexbox.mp4">Baixe o vídeo</a>.
          </video>
        `),
        explanation: [
          '`controls` exibe os controles nativos (reproduzir, volume, tela cheia, legendas), operáveis pelo teclado. Sem ele, o vídeo não pode ser iniciado, a menos que você crie controles com JavaScript.',
          '`poster` é a imagem mostrada antes da reprodução. Sem ela, aparece o primeiro quadro, muitas vezes uma tela preta.',
          '`width` e `height` informam a proporção. O navegador reserva o espaço antes de o vídeo carregar, e o texto abaixo não se desloca.',
          'O conteúdo entre as tags é o **conteúdo de reserva**: aparece só em navegadores sem suporte a `video`, hoje raríssimos.',
        ],
      },
      { type: 'heading', text: 'Formatos e o elemento `source`' },
      {
        type: 'paragraph',
        text: 'Um arquivo de vídeo é um **contêiner** (MP4, WebM) com faixas de imagem e som compactadas por **codecs** (H.264, VP9, AV1, AAC, Opus). Nem todo navegador reproduz todas as combinações. MP4 com H.264 e AAC é reproduzido por praticamente todos os navegadores; WebM com VP9 ou AV1 costuma gerar arquivos menores com a mesma qualidade.',
      },
      {
        type: 'code',
        sample: html(`
          <video controls width="640" height="360" poster="media/capa.jpg" preload="metadata">
            <source src="media/apresentacao.webm" type="video/webm">
            <source src="media/apresentacao.mp4" type="video/mp4">
            <p>
              Seu navegador não reproduz vídeos.
              <a href="media/apresentacao.mp4">Baixe o vídeo (MP4, 12 MB)</a>.
            </p>
          </video>
        `),
        explanation: [
          'O navegador percorre os `source` **em ordem** e usa o primeiro que consegue reproduzir. Coloque primeiro o formato preferido (menor) e por último o mais compatível.',
          'O atributo `type` permite descartar um formato sem baixar o arquivo. Sem ele, o navegador precisa começar o download para descobrir se consegue reproduzi-lo.',
          'Quando há `source`, o `video` não leva o atributo `src`.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'O conteúdo de reserva não é uma alternativa acessível',
        text: 'Quem não consegue ver ou ouvir o vídeo usa um navegador que **suporta** `video`, então nunca vê o conteúdo de reserva. A alternativa acessível vem de legendas, audiodescrição e transcrição, temas da aula 3.3.',
      },
      { type: 'heading', text: 'Atributos de carregamento e reprodução' },
      {
        type: 'list',
        items: [
          '`preload="none"`: nada é baixado até o clique. Economiza dados quando há vários vídeos na página.',
          '`preload="metadata"`: baixa só a duração e as dimensões. É um bom padrão.',
          '`preload="auto"`: o navegador pode baixar o vídeo inteiro. Use só quando é muito provável que a pessoa assista.',
          '`muted` começa sem som; `loop` repete; `playsinline` evita que o celular abra o vídeo em tela cheia.',
          '`autoplay` inicia sozinho. Os navegadores costumam bloquear a reprodução automática **com som** (as regras variam e consideram, por exemplo, se a pessoa já interagiu com o site): só com `muted` a reprodução automática é garantida.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Reprodução automática chama atenção, gasta dados e pode atrapalhar quem usa leitor de tela ou tem sensibilidade a movimento. Um caso aceitável é um vídeo decorativo curto, sem som e sem informação essencial; mesmo assim, ele deve poder ser pausado. A WCAG exige um meio de pausar conteúdo em movimento que dure mais de 5 segundos (critério 2.2.2), e os controles nativos atendem a essa exigência.',
      },
      {
        type: 'comparison',
        title: 'Vídeo de apresentação de um curso',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <video src="apresentacao.mp4" autoplay></video>
            `),
            comment:
              'Sem `controls`, não há como pausar nem ativar legendas. O `autoplay` com som costuma ser bloqueado, e o vídeo fica parado sem nenhum controle. Sem dimensões, a página se desloca ao carregar.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <video src="apresentacao.mp4" controls width="640" height="360"
                     poster="apresentacao-capa.jpg"></video>
            `),
            comment:
              'Controles, capa e espaço reservado. Há um único formato, e o navegador pode baixar parte do vídeo mesmo que ninguém assista.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <video controls width="640" height="360" poster="apresentacao-capa.jpg"
                     preload="metadata">
                <source src="apresentacao.webm" type="video/webm">
                <source src="apresentacao.mp4" type="video/mp4">
                <a href="apresentacao.mp4">Baixe o vídeo de apresentação (MP4)</a>
              </video>
            `),
            comment:
              'Dois formatos em ordem de preferência, com `type`; só os metadados são baixados antes do clique; e há um link para baixar o vídeo.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Vídeo em uma página local',
        text: 'Faça esta prática em uma pasta no seu computador, com um vídeo curto gravado no celular ou baixado de um banco de mídia livre. Vídeos funcionam no laboratório apenas a partir de endereços https.',
        steps: [
          'Crie a pasta `media` e coloque nela um vídeo MP4 e uma imagem para a capa.',
          'Insira o vídeo com `controls`, `poster`, `width`, `height` e `preload="metadata"`.',
          'Recarregue a página com a aba Rede aberta e observe quanto do vídeo é baixado antes de clicar em reproduzir. Troque para `preload="none"` e compare.',
          'Use apenas o teclado: dê Tab até o vídeo e use Espaço para reproduzir e pausar.',
        ],
        expected:
          'Com `metadata`, só uma pequena parte do arquivo é baixada antes do clique; com `none`, nada. A capa aparece no lugar do primeiro quadro, o espaço do vídeo é reservado desde o início, e os controles funcionam pelo teclado.',
        hint: 'Se o vídeo não aparecer, abra o console: um caminho errado gera erro 404 na aba Rede.',
      },
    ],
    mistakes: [
      {
        title: 'Vídeo sem `controls`',
        description:
          'Ninguém consegue pausar, ajustar o volume ou ativar legendas. Mantenha os controles nativos, a menos que crie controles acessíveis com JavaScript.',
      },
      {
        title: 'Esperar que `autoplay` funcione com som',
        description:
          'Os navegadores costumam bloquear a reprodução automática com som. Sem `muted`, o vídeo pode não iniciar.',
      },
      {
        title: '`source` na ordem errada',
        description:
          'O navegador usa o primeiro formato que consegue reproduzir. Com o arquivo maior primeiro, o menor nunca é usado.',
      },
    ],
    reflection: [
      {
        question:
          'Por que informar `width` e `height` melhora a experiência mesmo com CSS definindo a largura?',
        answer:
          'Porque o navegador usa a proporção entre eles para reservar a altura antes de o vídeo carregar. Sem isso, o espaço surge depois, e o conteúdo abaixo é empurrado, fazendo a pessoa perder o ponto de leitura ou clicar no lugar errado.',
      },
      {
        question: 'Em que situação um vídeo com `autoplay` pode ser adequado?',
        answer:
          'Quando é decorativo, curto, sem som (`muted`) e sem informação essencial, e mesmo assim pode ser pausado. Vídeos com conteúdo devem esperar a escolha da pessoa.',
      },
    ],
    summary: [
      '`video` com `controls` reproduz vídeos de forma nativa e acessível pelo teclado.',
      'Vários `source`, em ordem de preferência e com `type`, oferecem formatos alternativos.',
      '`poster` define a capa; `width` e `height` reservam o espaço; `preload` controla o download.',
      '`autoplay` só funciona com `muted` e deve ser reservado a vídeos decorativos.',
      'O conteúdo de reserva não substitui legendas e transcrições.',
    ],
    glossary: [
      {
        term: 'Contêiner',
        definition: 'Formato do arquivo de mídia (MP4, WebM) que reúne as faixas de imagem e som.',
      },
      {
        term: 'Codec',
        definition: 'Método de compressão de imagem ou som, como H.264, VP9, AAC e Opus.',
      },
      {
        term: 'Conteúdo de reserva',
        definition: 'Conteúdo exibido por navegadores que não suportam o elemento de mídia.',
      },
      {
        term: '`preload`',
        definition: 'Atributo que indica quanto da mídia pode ser baixado antes da reprodução.',
      },
    ],
    nextStep:
      'Áudio segue as mesmas ideias com outras escolhas de formato e de uso. A próxima aula trata do elemento `audio`, de podcasts e da reprodução automática de som.',
    selfCheck: [
      {
        question:
          'Com dois `source`, WebM e MP4 nessa ordem, qual arquivo um navegador que reproduz os dois usa?',
        answer: 'O WebM, porque é o primeiro que ele consegue reproduzir.',
      },
      {
        question: 'Que atributo é necessário para que `autoplay` funcione?',
        answer: '`muted`.',
      },
      {
        question: 'Qual valor de `preload` baixa apenas duração e dimensões?',
        answer: '`metadata`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: '<video>: The Video Embed element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/video`,
      },
      {
        title: 'Web video codec guide',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Media/Guides/Formats/Video_codecs`,
      },
      {
        title: 'Autoplay guide for media and Web Audio APIs',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Media/Guides/Autoplay`,
      },
    ],
  },

  'o-elemento-audio-e-multiplas-fontes': {
    introduction: [
      'Podcasts, aulas gravadas, pronúncias em um dicionário e trechos de entrevistas são conteúdos de áudio comuns em páginas web. O elemento `audio` funciona como o `video` da aula anterior, mas o áudio tem problemas próprios: não há imagem para mostrar que algo está tocando, e som inesperado é uma das experiências mais incômodas na web, principalmente para quem usa leitor de tela.',
      'Nesta aula você vai inserir áudio com fontes alternativas, decidir quando oferecer download e entender por que a reprodução automática de som é bloqueada pelos navegadores e desaconselhada pela WCAG.',
    ],
    objectives: [
      'Inserir áudio com `audio`, `controls` e fontes alternativas',
      'Escolher formatos de áudio considerando compatibilidade e tamanho',
      'Explicar por que o som automático prejudica quem usa leitor de tela',
      'Associar o áudio a um título, a uma descrição e a uma transcrição',
    ],
    priorKnowledge: ['O elemento `video`, `source` e os atributos de reprodução (aula 3.1).'],
    body: [
      { type: 'heading', text: 'O elemento `audio`' },
      {
        type: 'code',
        sample: html(`
          <figure>
            <figcaption>Episódio 12: como estudar programação com constância (24 min)</figcaption>
            <audio controls preload="metadata">
              <source src="podcast/ep12.opus" type="audio/ogg; codecs=opus">
              <source src="podcast/ep12.mp3" type="audio/mpeg">
              <a href="podcast/ep12.mp3">Baixe o episódio em MP3</a>
            </audio>
          </figure>
        `),
        explanation: [
          'Sem `controls`, o `audio` **não aparece** na página: não há o que clicar.',
          'Os `source` seguem a mesma regra do vídeo: o primeiro que o navegador consegue reproduzir é usado.',
          '`figure` e `figcaption` (aula 3.5) dão ao áudio um título visível, informando o assunto e a duração antes do clique.',
        ],
      },
      { type: 'heading', text: 'Formatos de áudio' },
      {
        type: 'list',
        items: [
          'MP3 (`audio/mpeg`): reproduzido por todos os navegadores atuais. É a escolha mais segura.',
          'AAC, em contêiner MP4 (`audio/mp4`): qualidade melhor que o MP3 no mesmo tamanho, com amplo suporte.',
          'Opus (`audio/ogg; codecs=opus` ou em WebM): muito eficiente, especialmente para voz; suportado pelos navegadores atuais.',
          'WAV: sem compressão. Arquivos muito grandes, adequados apenas a trechos curtos.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Para voz, como aulas e podcasts, a qualidade de 64 a 96 kbps costuma bastar e reduz bastante o arquivo. Um episódio de 30 minutos a 128 kbps ocupa cerca de 29 MB; a 64 kbps, cerca de 14 MB, uma diferença relevante para quem usa dados móveis.',
      },
      { type: 'heading', text: 'Som automático' },
      {
        type: 'paragraph',
        text: 'Quem usa leitor de tela ouve a página. Um áudio que começa sozinho se sobrepõe à voz do leitor, e a pessoa precisa encontrar o controle de pausa sem conseguir ouvir onde está. Por isso a WCAG exige que todo áudio automático com mais de 3 segundos possa ser pausado ou silenciado (critério 1.4.2), e os navegadores bloqueiam a reprodução automática com som na maioria dos casos. Na prática: não use `autoplay` em `audio`.',
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Música de fundo',
        text: 'Música de fundo em sites é desaconselhada: atrapalha leitores de tela, consome dados e raramente acrescenta informação. Se for essencial, comece pausada e com controles visíveis.',
      },
      { type: 'heading', text: 'Transcrição' },
      {
        type: 'paragraph',
        text: 'Pessoas surdas, quem está em um lugar silencioso e quem prefere ler precisam de uma alternativa ao áudio. Para conteúdo **só de áudio**, a WCAG pede uma **transcrição** em texto (critério 1.2.1). A transcrição também pode ser pesquisada, citada e lida por buscadores. O elemento `details` ou um link para uma página própria evitam que um texto longo domine a página.',
      },
      {
        type: 'code',
        sample: html(`
          <audio controls src="pronuncias/viewport.mp3"></audio>
          <p><a href="transcricoes/ep12.html">Transcrição do episódio 12</a></p>
        `),
      },
      {
        type: 'comparison',
        title: 'A pronúncia de uma palavra em um glossário',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p>viewport <audio src="viewport.mp3" autoplay></audio></p>
            `),
            comment:
              'Sem `controls`, o áudio é invisível; com `autoplay`, ele é bloqueado ou toca sem que a pessoa saiba de onde vem o som. Não há como ouvir de novo.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <p>viewport</p>
              <audio controls src="viewport.mp3"></audio>
            `),
            comment:
              'A pessoa decide quando ouvir e pode repetir. Os controles, porém, não dizem o que será reproduzido.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <p>
                <dfn>viewport</dfn> (pronúncia: "viu-port")
              </p>
              <p>Ouça a pronúncia:</p>
              <audio controls preload="none" src="viewport.mp3"></audio>
            `),
            comment:
              'A pronúncia também está escrita, para quem não pode ouvir; um texto visível diz o que o player reproduz; e nada é baixado antes do clique, o que importa em uma página com muitos termos.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Página de um episódio',
        steps: [
          'Grave um áudio curto no celular (30 segundos bastam) e converta-o para MP3 com um conversor de sua escolha.',
          'Em um arquivo local, crie a página do episódio: título, data com `time`, descrição curta, o `audio` com `controls` e `preload="metadata"` e um link de download.',
          'Escreva a transcrição do áudio e coloque-a abaixo do player, sob um título "Transcrição".',
          'Navegue pela página só com o teclado e confira se o player é alcançado e controlado.',
        ],
        expected:
          'O player aparece com os controles nativos e responde ao teclado. O título, a duração e a transcrição permitem decidir se vale ouvir e entender o conteúdo sem ouvir.',
        hint: 'A duração pode ser escrita na legenda ou no título: "Episódio 1 (30 s)".',
      },
    ],
    mistakes: [
      {
        title: '`audio` sem `controls`',
        description: 'O elemento não aparece nem pode ser acionado. Inclua sempre os controles.',
      },
      {
        title: 'Som automático',
        description:
          'Atrapalha leitores de tela e é bloqueado pelos navegadores. Deixe a pessoa iniciar o áudio.',
      },
      {
        title: 'Áudio sem transcrição',
        description:
          'Exclui quem não pode ouvir e impede buscar o conteúdo. Ofereça transcrição para todo conteúdo informativo em áudio.',
      },
    ],
    reflection: [
      {
        question:
          'Por que o som automático é mais grave para quem usa leitor de tela do que para quem enxerga?',
        answer:
          'Porque a pessoa depende do som do leitor para navegar. O áudio se sobrepõe à voz sintetizada, e ela precisa encontrar o controle de pausa sem ouvir a própria navegação.',
      },
      {
        question: 'Que benefícios uma transcrição traz além da acessibilidade?',
        answer:
          'O conteúdo pode ser pesquisado, copiado e citado, é lido mais rápido do que ouvido e é encontrado por buscadores.',
      },
    ],
    summary: [
      '`audio` com `controls` e vários `source` reproduz áudio de forma nativa.',
      'MP3 é o formato mais compatível; AAC e Opus geram arquivos menores com boa qualidade.',
      'Não use reprodução automática de som.',
      'Todo conteúdo informativo em áudio precisa de transcrição.',
    ],
    glossary: [
      {
        term: 'Taxa de bits (bitrate)',
        definition:
          'Quantidade de dados por segundo de mídia, em kbps; define qualidade e tamanho do arquivo.',
      },
      {
        term: 'Transcrição',
        definition: 'Versão em texto de um conteúdo de áudio.',
      },
      {
        term: 'Opus',
        definition: 'Codec de áudio aberto e eficiente, especialmente para voz.',
      },
    ],
    nextStep:
      'A transcrição atende ao áudio. Em vídeos, quem não ouve precisa do texto sincronizado com a imagem. A próxima aula trata de legendas com o elemento `track` e o formato WebVTT.',
    selfCheck: [
      {
        question: 'Um `audio` sem `controls` aparece na página?',
        answer: 'Não. Não há nada visível nem como iniciá-lo sem JavaScript.',
      },
      {
        question: 'Qual o tipo MIME de um arquivo MP3 no `source`?',
        answer: '`audio/mpeg`.',
      },
      {
        question: 'O que a WCAG exige para conteúdo só de áudio?',
        answer: 'Uma alternativa em texto, a transcrição.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: '<audio>: The Embed Audio element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/audio`,
      },
      {
        title: 'Web audio codec guide',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Media/Guides/Formats/Audio_codecs`,
      },
      {
        title: 'Understanding Success Criterion 1.4.2: Audio Control',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html',
      },
    ],
  },

  'legendas-e-transcricoes-com-track': {
    introduction: [
      'Para pessoas surdas ou com deficiência auditiva, um vídeo sem legendas é uma imagem em movimento sem conteúdo. Legendas também ajudam quem assiste em lugar barulhento, quem está aprendendo o idioma e quem prefere ver vídeos sem som, hábito comum em redes sociais.',
      'Nesta aula você vai adicionar legendas a um vídeo com o elemento `track`, escrever um arquivo de legendas no formato WebVTT, diferenciar os tipos de faixa de texto e complementar o vídeo com uma transcrição.',
    ],
    objectives: [
      'Adicionar faixas de legenda a um vídeo com `track`',
      'Escrever um arquivo WebVTT com marcações de tempo corretas',
      'Diferenciar legendas para surdos, legendas de tradução, descrições e capítulos',
      'Relacionar cada recurso (legenda, audiodescrição, transcrição) à necessidade que atende',
    ],
    priorKnowledge: [
      'O elemento `video` e `source` (aula 3.1).',
      'Transcrição de conteúdo em áudio (aula 3.2).',
    ],
    body: [
      { type: 'heading', text: 'O elemento `track`' },
      {
        type: 'code',
        sample: html(`
          <video controls width="640" height="360" poster="media/capa.jpg">
            <source src="media/aula.mp4" type="video/mp4">
            <track kind="captions" src="media/aula.pt-BR.vtt" srclang="pt-BR"
                   label="Português (para surdos)" default>
            <track kind="subtitles" src="media/aula.en.vtt" srclang="en" label="English">
          </video>
        `),
        explanation: [
          '`track` fica dentro do `video`, depois dos `source`.',
          '`kind` define o tipo da faixa; `src` aponta para o arquivo WebVTT; `srclang` informa o idioma; `label` é o nome mostrado no menu de legendas do player.',
          '`default` ativa a faixa automaticamente; no máximo uma faixa de legenda deve tê-lo.',
          'O arquivo de legenda precisa estar no mesmo site do vídeo, ou o servidor que o hospeda precisa permitir o acesso (CORS) e o vídeo usar o atributo `crossorigin`.',
        ],
      },
      { type: 'heading', text: 'Tipos de faixa' },
      {
        type: 'list',
        items: [
          '`captions`: legenda para pessoas surdas ou com deficiência auditiva. Inclui falas, **sons relevantes** ("[aplausos]", "[telefone toca]") e identificação de quem fala quando não é óbvio.',
          '`subtitles`: tradução das falas para outro idioma, para quem ouve, mas não entende a língua.',
          '`descriptions`: descrição em texto do que acontece na imagem, para ser lida por tecnologias assistivas. O suporte dos navegadores ainda é limitado.',
          '`chapters`: títulos de capítulos para navegação no vídeo.',
        ],
      },
      { type: 'heading', text: 'O formato WebVTT' },
      {
        type: 'code',
        sample: text(
          `
          WEBVTT

          00:00:00.500 --> 00:00:03.800
          Olá! Nesta aula vamos montar um layout com Flexbox.

          00:00:04.000 --> 00:00:07.200
          [som de teclado]
          Primeiro, criamos o contêiner.

          00:00:07.400 --> 00:00:11.000
          <v Ana>Repare que os itens ficaram lado a lado.
        `,
          'aula.pt-BR.vtt',
        ),
        explanation: [
          'A primeira linha é obrigatória e deve ser exatamente `WEBVTT`.',
          'Cada bloco (cue) tem o intervalo `início --> fim`, no formato `hh:mm:ss.mmm`, e o texto nas linhas seguintes. Uma linha em branco separa os blocos.',
          'O formato usa **ponto** antes dos milissegundos. O formato SRT, comum em outros players, usa vírgula, e o navegador não aceita SRT no `track`.',
          '`<v Ana>` identifica quem fala. Entre colchetes, sons que fazem parte do conteúdo.',
          'Salve o arquivo em UTF-8 para que os acentos apareçam corretamente.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Boas legendas',
        text: 'Até duas linhas por bloco, cerca de 40 caracteres por linha, e tempo suficiente para ler (pelo menos 1 segundo, mais em frases longas). Legendas geradas automaticamente ajudam como ponto de partida, mas erram nomes e termos técnicos: revise antes de publicar.',
      },
      { type: 'heading', text: 'Legenda, audiodescrição e transcrição' },
      {
        type: 'list',
        items: [
          '**Legenda** (`captions`): atende quem não ouve, sincronizada com a imagem. Exigida para vídeos gravados (WCAG 1.2.2).',
          '**Audiodescrição**: narração do que aparece na imagem e não é dito, para quem não vê. Pode ser uma versão do vídeo com narração extra ou estar no próprio roteiro ("Vou clicar em Salvar, o botão azul no canto superior direito").',
          '**Transcrição**: o texto completo, com falas e descrição das imagens relevantes. Atende surdos e cegos ao mesmo tempo e permite consultar o conteúdo sem assistir.',
        ],
      },
      {
        type: 'comparison',
        title: 'Legendas de uma videoaula',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <video controls src="aula.mp4">
                <track src="aula.srt">
              </video>
            `),
            comment:
              'O navegador não lê SRT. Sem `kind`, a faixa é tratada como `subtitles`; sem `srclang` e `label`, o menu de legendas não informa o idioma.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <video controls src="aula.mp4">
                <track kind="captions" src="aula.pt-BR.vtt" srclang="pt-BR" label="Português">
              </video>
            `),
            comment:
              'Faixa WebVTT do tipo certo, com idioma e nome. A pessoa precisa ativá-la no menu, e quem não pode assistir não tem alternativa.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <video controls src="aula.mp4" width="640" height="360">
                <track kind="captions" src="aula.pt-BR.vtt" srclang="pt-BR"
                       label="Português (para surdos)" default>
              </video>
              <p><a href="aula-transcricao.html">Transcrição completa da aula</a></p>
            `),
            comment:
              'As legendas já aparecem ativadas, o nome diz que incluem sons, e a transcrição atende quem não pode assistir e quem quer consultar o conteúdo depois.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Legendando um vídeo curto',
        text: 'Faça em uma pasta local: o arquivo de legenda precisa ser servido do mesmo lugar que a página. Abra a página com um servidor local (como a extensão Live Server do VS Code), porque alguns navegadores bloqueiam o carregamento de legendas em arquivos abertos diretamente do disco.',
        steps: [
          'Use o vídeo da aula 3.1 ou grave um vídeo de 20 a 30 segundos falando.',
          'Escreva um arquivo `.vtt` com pelo menos quatro blocos e um som entre colchetes.',
          'Adicione o `track` com `kind="captions"`, `srclang`, `label` e `default`.',
          'Reproduza o vídeo, confira a sincronia e ajuste os tempos. Em seguida, escreva a transcrição abaixo do vídeo.',
        ],
        expected:
          'As legendas aparecem desde o início, sincronizadas com a fala, e o menu do player mostra o nome da faixa. Um erro de formato (vírgula no lugar do ponto, falta da linha `WEBVTT`) faz as legendas não aparecerem, sem mensagem na página: confira o console.',
        hint: 'Para descobrir os tempos, pause o vídeo no início e no fim de cada frase e anote o tempo mostrado no player.',
      },
    ],
    mistakes: [
      {
        title: 'Usar arquivo SRT',
        description:
          'O `track` só aceita WebVTT. Converta o arquivo: o cabeçalho `WEBVTT` e o ponto nos milissegundos são as principais diferenças.',
      },
      {
        title: 'Legenda sem os sons',
        description:
          'Para quem não ouve, risos, música e alarmes fazem parte do conteúdo. Use `kind="captions"` e descreva os sons relevantes.',
      },
      {
        title: 'Publicar legendas automáticas sem revisão',
        description:
          'Erros em termos técnicos ou nomes mudam o sentido do conteúdo. Revise o texto e os tempos.',
      },
    ],
    reflection: [
      {
        question:
          'Por que uma transcrição pode ser mais útil do que legendas para uma pessoa surdocega?',
        answer:
          'Porque ela não vê a imagem nem ouve o som, e consome o conteúdo por uma linha braille. A transcrição, com falas e descrição das imagens, pode ser lida no próprio ritmo; legendas dependem de ver o vídeo.',
      },
      {
        question: 'Qual a diferença entre `captions` e `subtitles`?',
        answer:
          '`captions` é para quem não ouve: transcreve falas e sons. `subtitles` é para quem ouve, mas não entende o idioma: traduz apenas as falas.',
      },
    ],
    summary: [
      '`track` liga ao vídeo arquivos de texto sincronizado, com `kind`, `src`, `srclang` e `label`.',
      'WebVTT começa com `WEBVTT` e usa blocos `início --> fim` com milissegundos após ponto.',
      '`captions` inclui sons e é a legenda para pessoas surdas; `subtitles` traduz falas.',
      'Transcrições atendem quem não pode ver nem ouvir o vídeo e permitem consultar o conteúdo.',
    ],
    glossary: [
      {
        term: 'WebVTT',
        definition: 'Formato de texto de legendas e faixas sincronizadas usado pelo `track`.',
      },
      {
        term: 'Cue (bloco)',
        definition: 'Trecho de legenda com intervalo de tempo e texto.',
      },
      {
        term: 'Audiodescrição',
        definition: 'Narração das informações visuais de um vídeo para quem não vê.',
      },
      {
        term: '`srclang`',
        definition: 'Atributo que informa o idioma da faixa de texto.',
      },
    ],
    nextStep:
      'Nem toda mídia está no seu servidor: vídeos de plataformas e mapas são incorporados de outros sites. A próxima aula trata do `iframe` e dos cuidados de segurança e privacidade ao incorporar conteúdo de terceiros.',
    selfCheck: [
      {
        question: 'Qual é a primeira linha obrigatória de um arquivo WebVTT?',
        answer: '`WEBVTT`.',
      },
      {
        question: 'Que `kind` usar para legendas destinadas a pessoas surdas?',
        answer: '`captions`.',
      },
      {
        question: 'Como fazer uma faixa de legenda aparecer ativada sem que a pessoa a escolha?',
        answer: 'Com o atributo `default` no `track`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<track>: The Embed Text Track element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/track`,
      },
      {
        title: 'Web Video Text Tracks Format (WebVTT)',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/WebVTT_API/Web_Video_Text_Tracks_Format`,
      },
      {
        title: 'Making Audio and Video Media Accessible: Captions/Subtitles',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/media/av/captions/',
      },
    ],
  },
};
