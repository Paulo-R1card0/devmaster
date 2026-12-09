import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN } from './helpers';

// HTML Intermediário — Módulo 3: Áudio, vídeo e incorporações (aulas 3.4 e 3.5)

export const MODULE_3B: CourseLessonContent = {
  'incorporando-mapas-e-videos-com-iframe': {
    introduction: [
      'O mapa com a localização de uma empresa, um vídeo hospedado em uma plataforma, um formulário de agendamento de outro serviço: todos chegam à página por um `iframe`, que exibe **outra página dentro da sua**. É prático, mas significa executar código de terceiros, carregar páginas inteiras (às vezes pesadas) e permitir que outro site saiba quem visitou o seu.',
      'Nesta aula você vai incorporar conteúdo com `iframe`, dar a ele um nome acessível, adiar seu carregamento e restringir o que ele pode fazer com `sandbox` e `allow`.',
    ],
    objectives: [
      'Incorporar conteúdo externo com `iframe` e um `title` descritivo',
      'Usar `loading="lazy"` e dimensões para reduzir o impacto no carregamento',
      'Configurar `sandbox` e `allow` concedendo apenas as permissões necessárias',
      'Avaliar riscos de segurança e de privacidade antes de incorporar um serviço',
      'Corrigir incorporações sem nome acessível ou com permissões excessivas',
    ],
    priorKnowledge: [
      'Atributos de mídia e dimensões (aula 3.1).',
      'Nome acessível de um elemento (aula 2.2).',
    ],
    body: [
      { type: 'heading', text: 'O elemento `iframe`' },
      {
        type: 'code',
        sample: html(`
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=-34.88,-8.07,-34.87,-8.06&layer=mapnik"
            title="Mapa: localização da escola, no centro do Recife"
            width="600" height="400"
            loading="lazy">
          </iframe>
          <p>
            <a href="https://www.openstreetmap.org/?mlat=-8.065&mlon=-34.875#map=17/-8.065/-34.875">
              Ver o mapa em tamanho maior
            </a>
          </p>
        `),
        explanation: [
          '`src` é o endereço da página incorporada. Serviços de mapas e vídeos oferecem um endereço próprio para incorporação, diferente do endereço normal.',
          '`title` é o **nome acessível** do quadro. Leitores de tela anunciam "Mapa: localização da escola, quadro"; sem `title`, anunciam apenas "quadro" ou o endereço.',
          '`width` e `height` reservam o espaço, como no vídeo.',
          '`loading="lazy"` adia o carregamento até o quadro se aproximar da área visível. Um mapa no rodapé deixa de pesar no carregamento inicial.',
          'O link abaixo oferece uma alternativa: o mapa em tamanho maior, útil no celular, ou quando o quadro falhar.',
        ],
      },
      { type: 'heading', text: 'O que um `iframe` pode fazer' },
      {
        type: 'paragraph',
        text: 'Um `iframe` de **outra origem** (outro domínio) não pode ler nem alterar a sua página: o navegador isola os documentos pela política de mesma origem. Mesmo assim, por padrão, ele pode executar scripts, abrir janelas, enviar formulários, tocar som e, com permissão, usar recursos como tela cheia. O atributo `sandbox` retira esses poderes, e cada palavra adicionada devolve um deles.',
      },
      {
        type: 'list',
        items: [
          '`sandbox` vazio: tudo bloqueado. O conteúdo é tratado como de origem desconhecida, sem scripts, formulários, janelas ou navegação.',
          '`allow-scripts`: permite JavaScript.',
          '`allow-same-origin`: mantém a origem real do conteúdo (necessário para serviços que usam cookies e armazenamento, como players de vídeo).',
          '`allow-popups`, `allow-forms`, `allow-presentation`: janelas novas, envio de formulários, modo de apresentação.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Uma combinação perigosa',
        text: '`allow-scripts` junto com `allow-same-origin` para conteúdo do **seu próprio domínio** anula o `sandbox`: o script incorporado pode acessar a página que o contém e remover o próprio atributo. Para conteúdo de terceiros (outra origem), a combinação é aceitável, porque a política de mesma origem continua separando os documentos.',
      },
      { type: 'heading', text: 'Permissões de recursos: `allow`' },
      {
        type: 'paragraph',
        text: 'Recursos sensíveis, como câmera, microfone, localização e tela cheia, são controlados pela **Permissions Policy**. O atributo `allow` lista o que o quadro pode pedir: `allow="fullscreen; picture-in-picture"`. Tudo que não estiver na lista é negado, e o serviço incorporado não pode nem pedir a permissão. Os códigos de incorporação prontos costumam pedir mais do que o necessário: revise-os.',
      },
      {
        type: 'code',
        sample: html(`
          <iframe
            src="https://www.youtube-nocookie.com/embed/ID_DO_VIDEO"
            title="Vídeo: como montar um layout com Grid (8 min)"
            width="560" height="315"
            loading="lazy"
            allow="fullscreen; picture-in-picture; encrypted-media"
            referrerpolicy="strict-origin-when-cross-origin">
          </iframe>
        `),
        explanation: [
          '`youtube-nocookie.com` é o modo de privacidade aprimorada do YouTube: o serviço afirma não armazenar informações sobre o visitante até que o vídeo seja reproduzido.',
          '`referrerpolicy="strict-origin-when-cross-origin"` envia ao serviço apenas o domínio da sua página, não o endereço completo. É o padrão dos navegadores atuais, declarado aqui para deixar a decisão explícita.',
          'Substitua `ID_DO_VIDEO` pelo identificador que aparece no endereço do vídeo.',
        ],
      },
      { type: 'heading', text: 'Privacidade e dependência' },
      {
        type: 'paragraph',
        text: 'Cada incorporação faz o navegador do visitante se conectar ao serviço, que recebe o endereço IP e pode usar cookies para identificá-lo. No Brasil, a LGPD trata dados pessoais, e o site que incorpora o serviço é responsável por informar o visitante. Além disso, se o serviço sair do ar ou mudar as regras, o conteúdo desaparece da sua página. Duas práticas reduzem os dois problemas: incorporar só o necessário e oferecer sempre um link ou alternativa.',
      },
      {
        type: 'comparison',
        title: 'Incorporação de um formulário de agendamento',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <iframe src="https://agenda.exemplo.com/form"
                      allow="camera; microphone; geolocation"></iframe>
            `),
            comment:
              'Sem `title`, o quadro é anunciado sem nome. As permissões de câmera, microfone e localização não têm relação com um agendamento, e o quadro carrega mesmo que a pessoa nunca role até ele.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <iframe src="https://agenda.exemplo.com/form"
                      title="Formulário de agendamento de visita"
                      width="600" height="700" loading="lazy"></iframe>
            `),
            comment:
              'Nome acessível, espaço reservado, carregamento adiado e nenhuma permissão extra. Ainda assim, scripts, janelas e navegação continuam liberados.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <iframe src="https://agenda.exemplo.com/form"
                      title="Formulário de agendamento de visita"
                      width="600" height="700" loading="lazy"
                      sandbox="allow-scripts allow-forms allow-same-origin">
              </iframe>
              <p>Se o formulário não carregar, <a href="https://agenda.exemplo.com/form">abra o agendamento em outra página</a>.</p>
            `),
            comment:
              'O `sandbox` libera só o que um formulário de terceiros precisa (scripts, envio e a própria origem) e bloqueia janelas e navegação da página principal. O link oferece uma saída se o serviço falhar.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Testando as restrições',
        text: 'Faça em um arquivo local: o laboratório da plataforma bloqueia quadros incorporados (`frame-src`) por segurança.',
        steps: [
          'Crie `principal.html` e `quadro.html` na mesma pasta. Em `quadro.html`, coloque um botão que exibe um `alert` e um link com `target="_top"` para outra página.',
          'Incorpore `quadro.html` em `principal.html` com um `title` e confirme que o botão e o link funcionam.',
          'Acrescente `sandbox` vazio e teste de novo. Depois acrescente apenas `allow-scripts` e observe o que volta a funcionar.',
          'Incorpore um mapa do OpenStreetMap (menu "Compartilhar", opção HTML) e acrescente `title` e `loading="lazy"`.',
        ],
        expected:
          'Com `sandbox` vazio, o botão não exibe o alerta e o link não navega. Com `allow-scripts`, o script volta a rodar, mas o `alert` continua bloqueado (exige `allow-modals`) e a navegação da página principal também (exige `allow-top-navigation`). O mapa aparece com nome acessível e só carrega perto da área visível.',
        hint: 'Alguns navegadores bloqueiam `iframe` de arquivos locais em situações específicas. Se o quadro não aparecer, use um servidor local, como a extensão Live Server do VS Code.',
      },
    ],
    mistakes: [
      {
        title: '`iframe` sem `title`',
        description:
          'O quadro é anunciado sem nome ou pelo endereço, e quem usa leitor de tela não sabe se vale entrar nele.',
      },
      {
        title: 'Aceitar o código de incorporação sem revisar',
        description:
          'Códigos prontos costumam pedir permissões que o conteúdo não usa. Mantenha só as necessárias.',
      },
      {
        title: '`allow-scripts allow-same-origin` em conteúdo do próprio domínio',
        description:
          'O conteúdo incorporado consegue remover o `sandbox`. Para conteúdo do próprio site, não combine as duas permissões.',
      },
    ],
    reflection: [
      {
        question:
          'Por que incorporar um vídeo pode afetar a privacidade de quem visita sua página, mesmo que ninguém reproduza o vídeo?',
        answer:
          'Porque o quadro é carregado do servidor do serviço, que recebe o IP, o navegador e possivelmente cookies do visitante. O modo de privacidade aprimorada e o `loading="lazy"` reduzem, mas não eliminam, esse contato.',
      },
      {
        question: 'Que critérios usar para decidir as palavras do `sandbox` de uma incorporação?',
        answer:
          'Começar com tudo bloqueado e liberar apenas o que o conteúdo precisa para funcionar, testando cada permissão. Qualquer poder que não tenha relação com a finalidade do conteúdo deve ficar de fora.',
      },
    ],
    summary: [
      '`iframe` exibe outra página dentro da sua; o `title` dá a ele um nome acessível.',
      '`loading="lazy"`, `width` e `height` reduzem o impacto no carregamento e no layout.',
      '`sandbox` retira poderes do conteúdo incorporado; cada palavra devolve um deles.',
      '`allow` lista os recursos sensíveis que o quadro pode pedir; o restante é negado.',
      'Incorporar serviços tem custo de privacidade e cria dependência: incorpore só o necessário e ofereça alternativa.',
    ],
    glossary: [
      {
        term: 'Origem',
        definition:
          'Combinação de protocolo, domínio e porta que identifica um site para o navegador.',
      },
      {
        term: 'Política de mesma origem',
        definition:
          'Regra que impede documentos de origens diferentes de lerem o conteúdo um do outro.',
      },
      {
        term: '`sandbox`',
        definition: 'Atributo que restringe o que o conteúdo de um `iframe` pode fazer.',
      },
      {
        term: 'Permissions Policy',
        definition:
          'Mecanismo que controla quais recursos sensíveis uma página ou quadro pode usar.',
      },
    ],
    nextStep:
      'Para fechar o módulo, a próxima aula trata de como apresentar imagens, gráficos, trechos de código e mídias com legenda visível, usando `figure` e `figcaption`.',
    selfCheck: [
      {
        question: 'Que atributo dá nome acessível a um `iframe`?',
        answer: '`title`.',
      },
      {
        question: 'Um `iframe` com `sandbox` vazio pode executar JavaScript?',
        answer: 'Não. É preciso acrescentar `allow-scripts`.',
      },
      {
        question: 'Como permitir tela cheia a um vídeo incorporado?',
        answer: 'Com `allow="fullscreen"` no `iframe`.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<iframe>: The Inline Frame element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/iframe`,
      },
      {
        title: 'Permissions Policy',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTTP/Guides/Permissions_Policy`,
      },
      {
        title: 'Same-origin policy',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/Security/Defenses/Same-origin_policy`,
      },
    ],
  },

  'figuras-e-legendas-com-figure-e-figcaption': {
    introduction: [
      'Livros e artigos científicos numeram gráficos e ilustrações ("Figura 3") e os explicam em uma legenda, para que o texto possa se referir a eles. Na web, o elemento `figure` cumpre esse papel: agrupa um conteúdo independente, como uma imagem, um gráfico, um trecho de código ou uma citação, com sua legenda, `figcaption`.',
      'Nesta aula você vai decidir quando um conteúdo é uma figura, escrever legendas que acrescentam informação e evitar a confusão mais comum: achar que a legenda substitui o texto alternativo.',
    ],
    objectives: [
      'Decidir se um conteúdo deve ser marcado como figura',
      'Marcar figuras com `figure` e `figcaption` na posição correta',
      'Diferenciar o papel do `alt` e da `figcaption` em uma imagem',
      'Escrever legendas que acrescentam informação ao conteúdo da figura',
    ],
    priorKnowledge: [
      'Imagens e texto alternativo (HTML Básico, aula 3.4).',
      'Elementos de seção e de texto semânticos (aulas 1.3 e 1.4).',
    ],
    body: [
      { type: 'heading', text: 'O que é uma figura' },
      {
        type: 'paragraph',
        text: 'Uma figura é um conteúdo **independente**, citado pelo texto principal, que poderia ser movido para outro lugar (um anexo, a lateral da página) sem prejudicar a leitura. O teste prático: se o texto diz "veja o gráfico abaixo" ou "como mostra a Figura 2", o conteúdo é uma figura. Uma foto decorativa ou um ícone ao lado de um botão não são.',
      },
      {
        type: 'code',
        sample: html(`
          <p>
            O tempo de carregamento caiu quase pela metade depois da compressão das imagens
            (figura 1).
          </p>

          <figure id="figura-1">
            <img src="graficos/carregamento.png" width="640" height="360"
                 alt="Gráfico de barras: 4,2 segundos antes da compressão e 2,3 segundos depois.">
            <figcaption>
              Figura 1: tempo médio de carregamento da página inicial, medido em março.
            </figcaption>
          </figure>
        `),
        explanation: [
          '`figcaption` deve ser o **primeiro ou o último** filho de `figure`.',
          'O `alt` descreve o que a imagem mostra, para quem não a vê. A legenda acrescenta o contexto (o que foi medido e quando), útil para todos.',
          'O `id` permite um link direto para a figura: `<a href="#figura-1">figura 1</a>`.',
        ],
      },
      { type: 'heading', text: 'Figuras não são só imagens' },
      {
        type: 'code',
        sample: html(`
          <figure>
            <figcaption>Exemplo 3: centralizando um elemento com Grid</figcaption>
            <pre><code>.caixa {
            display: grid;
            place-items: center;
          }</code></pre>
          </figure>

          <figure>
            <blockquote>
              <p>A força da web está em sua universalidade.</p>
            </blockquote>
            <figcaption>Tim Berners-Lee, criador da web</figcaption>
          </figure>
        `),
        explanation: [
          'Trechos de código numerados, citações com autoria, tabelas com legenda longa, vídeos e áudios também podem ser figuras.',
          'Na citação, o `figcaption` identifica a autoria fora do `blockquote`, porque o nome do autor não faz parte do texto citado.',
          'Para tabelas, prefira `caption`, a legenda própria da tabela (HTML Básico, aula 4.4).',
        ],
      },
      { type: 'heading', text: '`alt` e `figcaption` juntos' },
      {
        type: 'list',
        items: [
          'Imagem informativa com legenda: `alt` descreve a imagem; `figcaption` dá o contexto. Evite repetir o mesmo texto nos dois, porque o leitor de tela anunciaria duas vezes.',
          'Quando a legenda já descreve completamente a imagem, o `alt` pode ser mais curto, mas **não** deve ser omitido: sem o atributo `alt`, alguns leitores anunciam o nome do arquivo.',
          'Imagem decorativa não é figura: use `alt=""` e não use `figure`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Foto de uma obra em um artigo',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="figura">
                <img src="ponte.jpg">
                <p class="legenda">Ponte Maurício de Nassau, Recife</p>
              </div>
            `),
            comment:
              'Sem `alt`, o leitor de tela pode anunciar "ponte.jpg". A legenda está apenas visualmente perto da imagem; nada indica que as duas formam um conjunto.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <figure>
                <img src="ponte.jpg" alt="Ponte Maurício de Nassau, Recife">
                <figcaption>Ponte Maurício de Nassau, Recife</figcaption>
              </figure>
            `),
            comment:
              'A figura e a legenda estão associadas, mas o `alt` repete a legenda: quem usa leitor de tela ouve a mesma frase duas vezes e não sabe o que a foto mostra.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <figure>
                <img src="ponte.jpg" width="800" height="533"
                     alt="Ponte sobre um rio largo, com luminárias acesas e o céu alaranjado ao entardecer.">
                <figcaption>
                  Ponte Maurício de Nassau, no centro do Recife, fotografada em uma caminhada
                  pelo bairro. Foto: Ana Ribeiro (arquivo pessoal).
                </figcaption>
              </figure>
            `),
            comment:
              'O `alt` descreve o que se vê, e a legenda informa o que é, o contexto e o crédito. Os dois se complementam.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Artigo com figuras',
        steps: [
          'No laboratório, escreva um pequeno artigo (três parágrafos) sobre um tema de sua escolha.',
          'Inclua uma imagem informativa como figura numerada, com `alt` e `figcaption` que se complementam (use uma imagem de um endereço https, como de um banco de imagens livre).',
          'Inclua um trecho de código ou uma citação como figura.',
          'No texto, faça referência a cada figura por número, com um link para o `id` dela.',
        ],
        expected:
          'Cada figura tem `figcaption` como primeiro ou último filho; o `alt` descreve a imagem sem repetir a legenda; os links do texto levam às figuras.',
        hint: 'Leia o `alt` e a legenda em sequência, em voz alta. Se soar repetitivo, um dos dois precisa mudar.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `figure` para qualquer imagem',
        description:
          'Imagens decorativas ou ícones não são figuras. `figure` é para conteúdo independente citado pelo texto.',
      },
      {
        title: 'Repetir a legenda no `alt`',
        description: 'O leitor de tela anuncia o mesmo texto duas vezes. Cada um tem seu papel.',
      },
      {
        title: '`figcaption` no meio da figura',
        description:
          'A legenda deve ser o primeiro ou o último filho de `figure`; em outra posição, o HTML fica inválido.',
      },
    ],
    reflection: [
      {
        question: 'Por que a legenda não substitui o texto alternativo?',
        answer:
          'Porque têm públicos e funções diferentes. O `alt` substitui a imagem para quem não a vê, descrevendo o conteúdo visual. A legenda é vista por todos e acrescenta contexto, como fonte, data ou interpretação.',
      },
      {
        question: 'Como decidir se uma imagem em uma notícia é uma figura?',
        answer:
          'Verificando se ela é um conteúdo independente relacionado ao texto, que poderia ser movido sem prejudicar a leitura e que merece uma legenda. A foto principal de uma notícia, com crédito e legenda, costuma ser; uma vinheta decorativa, não.',
      },
    ],
    summary: [
      '`figure` agrupa um conteúdo independente, citado pelo texto, com sua legenda.',
      '`figcaption` é o primeiro ou o último filho de `figure`.',
      'Imagens, gráficos, código, citações e mídias podem ser figuras; imagens decorativas, não.',
      '`alt` descreve a imagem; `figcaption` acrescenta contexto. Não repita um no outro.',
    ],
    glossary: [
      {
        term: 'Figura',
        definition: 'Conteúdo independente, citado pelo texto principal, que pode ter legenda.',
      },
      {
        term: '`figcaption`',
        definition: 'Legenda de uma figura, primeiro ou último filho de `figure`.',
      },
      {
        term: 'Crédito',
        definition: 'Identificação do autor ou da fonte de uma imagem, comum na legenda.',
      },
    ],
    nextStep:
      'Com a mídia na página, o próximo módulo trata do que fica fora dela: os metadados do `head`, que definem como a página aparece em buscadores, abas e redes sociais.',
    selfCheck: [
      {
        question: 'Em que posições `figcaption` pode ficar dentro de `figure`?',
        answer: 'Como primeiro ou como último filho.',
      },
      {
        question: 'Uma foto decorativa no topo de uma página deve ser uma figura?',
        answer: 'Não. Ela usa `alt=""` e não precisa de `figure`.',
      },
      {
        question: 'O que o `alt` de um gráfico deve conter?',
        answer: 'Os dados ou a conclusão que o gráfico mostra, para quem não pode vê-lo.',
      },
    ],
    estimatedMinutes: 35,
    references: [
      {
        title: '<figure>: The Figure with Optional Caption element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/figure`,
      },
      {
        title: 'Images Tutorial — Complex Images',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/images/complex/',
      },
      {
        title: 'The figure element',
        source: 'WHATWG HTML Living Standard',
        url: 'https://html.spec.whatwg.org/multipage/grouping-content.html#the-figure-element',
      },
    ],
  },
};
