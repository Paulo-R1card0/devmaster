import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN, text } from './helpers';

// HTML Avançado — Módulo 5: Robustez, segurança e internacionalização

const W3C_I18N = 'https://www.w3.org/International';

export const MODULE_5: CourseLessonContent = {
  'politica-de-seguranca-de-conteudo-csp-e-integridade-de-recursos-sri': {
    introduction: [
      'No HTML Básico (aula 3.3) você usou `rel="noopener"` para que uma página aberta em nova aba não controlasse a sua; no HTML Intermediário (aula 5.3), carregou scripts externos com `defer` e `async`. Essas decisões têm uma dimensão de segurança: cada `<script>` executa com todos os poderes da página, venha ele do seu servidor, de uma CDN ou de um ataque de XSS.',
      'Duas defesas declaradas no próprio documento limitam esse risco. A **Content Security Policy (CSP)** diz ao navegador de onde scripts, estilos, imagens e conexões podem vir; o **Subresource Integrity (SRI)** garante que um arquivo externo é exatamente o que você revisou. Nesta aula você vai prever o que cada diretiva bloqueia, proteger scripts de terceiros com `integrity` e analisar a política do próprio laboratório do DevMaster, que executa o seu código com restrições fortes.',
    ],
    objectives: [
      'Prever o que cada diretiva de uma CSP bloqueia, incluindo `default-src`, `script-src`, `connect-src` e `frame-src`',
      'Aplicar `integrity` e `crossorigin` a scripts e estilos externos, calculando o hash do arquivo',
      'Avaliar uma política real, identificando concessões como `unsafe-inline` e as compensações que as tornam aceitáveis',
      'Planejar a adoção de uma CSP com o modo `Report-Only` antes de aplicá-la',
    ],
    priorKnowledge: [
      '`rel="noopener"` em links externos (HTML Básico, aula 3.3).',
      'Carregamento de scripts com `defer` e `async` (HTML Intermediário, aula 5.3).',
      'XSS e dados não confiáveis (JavaScript Avançado, aula 5.3, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'Como a CSP funciona' },
      {
        type: 'code',
        sample: text(
          `
          Content-Security-Policy: default-src 'self'; img-src 'self' https://imagens.exemplo-cdn.com;
            script-src 'self'; style-src 'self'; connect-src 'self' https://api.exemplo.com;
            frame-ancestors 'none'; base-uri 'self'; form-action 'self'
          `,
          'Cabeçalho HTTP enviado pelo servidor',
        ),
        explanation: [
          'A política é uma lista de **diretivas** separadas por ponto e vírgula. Cada uma controla um tipo de recurso: `script-src` (scripts), `style-src` (estilos), `img-src` (imagens), `connect-src` (`fetch`, XHR, WebSocket), `frame-src` (iframes), `font-src`, `media-src` e outras.',
          '`default-src` vale para os tipos que não têm diretiva própria. Aqui, uma fonte de outro domínio seria bloqueada, porque `font-src` não foi declarada e o padrão é `self`.',
          '`self` é a origem da própria página; `none` bloqueia tudo. Uma origem como `https://api.exemplo.com` libera aquele endereço.',
          'Com qualquer `script-src` que não inclua `unsafe-inline`, scripts embutidos e atributos de evento (`onclick`) são bloqueados; sem `unsafe-eval`, `eval` e `new Function` também.',
          'Algumas diretivas não controlam o carregamento de recursos: `frame-ancestors` (quem pode incorporar a página em um iframe), `base-uri` e `form-action`.',
        ],
      },
      { type: 'heading', text: 'Cabeçalho ou `<meta>`' },
      {
        type: 'code',
        sample: html(`
          <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:">
        `),
        explanation: [
          'Quando você não controla os cabeçalhos do servidor (por exemplo, em uma hospedagem estática simples), a política pode ser declarada com `<meta>`, o mais cedo possível no `<head>`.',
          'A especificação CSP3 determina que `frame-ancestors` seja ignorada em políticas declaradas por `<meta>`, e o modo `Report-Only` só existe como cabeçalho. Para essas partes, o cabeçalho é obrigatório.',
        ],
      },
      { type: 'heading', text: 'Scripts embutidos com nonce ou hash' },
      {
        type: 'code',
        sample: html(`
          <!-- Cabeçalho: Content-Security-Policy: script-src 'nonce-R4nd0mG3r4d0' 'strict-dynamic' -->
          <script nonce="R4nd0mG3r4d0">
            iniciarAplicacao();
          </script>
        `),
        explanation: [
          'Um **nonce** é um valor aleatório, gerado pelo servidor **a cada resposta**, repetido no cabeçalho e nos scripts legítimos. Um script injetado por XSS não conhece o valor e é bloqueado.',
          'Um **hash** (`sha256-...`) libera um script embutido específico pelo seu conteúdo, sem precisar de valor por resposta; qualquer mudança no script exige atualizar o hash.',
          '`strict-dynamic` permite que scripts liberados pelo nonce carreguem outros scripts, sem listar domínios. Políticas baseadas em nonce ou hash são mais robustas do que listas de domínios, que costumam incluir CDNs com conteúdo de terceiros.',
          'Um nonce fixo no código não protege nada: precisa ser imprevisível e novo a cada resposta, o que exige um servidor.',
        ],
      },
      { type: 'heading', text: 'Subresource Integrity' },
      {
        type: 'code',
        sample: html(`
          <script src="https://cdn.exemplo.com/biblioteca@4.2.1/biblioteca.min.js"
                  integrity="sha384-JrPio6f/YDu7yAmCgJRJqC/vIGlmrGvREYVLl+Nbu+R8sH+9eXJzUIkVuOUFr0EY"
                  crossorigin="anonymous"></script>
        `),
        explanation: [
          '`integrity` contém o hash criptográfico do arquivo esperado (os prefixos aceitos são `sha256`, `sha384` e `sha512`). O navegador calcula o hash do que recebeu e **recusa executar** um arquivo diferente.',
          'Se a CDN for comprometida ou o arquivo for trocado, o script simplesmente não roda, em vez de executar código malicioso na sua página.',
          '`crossorigin="anonymous"` é obrigatório para recursos de outra origem: a MDN explica que a verificação de integridade exige que o recurso seja pedido em modo CORS.',
          'SRI exige um endereço com **versão fixa**. Um endereço como `biblioteca@latest` muda de conteúdo a cada versão nova e quebraria a verificação.',
          'O hash pode ser calculado com `openssl dgst -sha384 -binary arquivo.js | openssl base64 -A`, ou no próprio navegador, como no exemplo a seguir.',
        ],
      },
      {
        type: 'example',
        title: 'A CSP do laboratório em ação',
        text: 'Cole no laboratório (HTML). O script tenta três coisas que a política do laboratório proíbe e calcula um hash SRI.',
        sample: html(`
          <p>Teste de CSP no laboratório.</p>
          <script>
            document.addEventListener('securitypolicyviolation', (evento) => {
              console.log('bloqueado pela diretiva', evento.effectiveDirective, '| recurso:', evento.blockedURI);
            });

            try {
              eval('1 + 1');
            } catch (erro) {
              console.log('eval:', erro.name);
            }

            const quadro = document.createElement('iframe');
            quadro.src = 'https://exemplo.com/';
            document.body.append(quadro);

            (async () => {
              const conteudo = new TextEncoder().encode('console.log("biblioteca");');
              const hash = await crypto.subtle.digest('SHA-384', conteudo);
              const base64 = btoa(String.fromCharCode(...new Uint8Array(hash)));
              console.log('integrity="sha384-' + base64 + '"');
            })();
          </script>
        `),
        explanation: [
          '`eval` lança `EvalError` e gera uma violação de `script-src`: a política do laboratório não inclui `unsafe-eval`.',
          'O iframe é bloqueado por `frame-src`, que no laboratório vale `none`.',
          'O hash impresso é `sha384-JrPio6f/YDu7yAmCgJRJqC/vIGlmrGvREYVLl+Nbu+R8sH+9eXJzUIkVuOUFr0EY`, o mesmo que o `openssl` produz para esse conteúdo e o mesmo usado no exemplo de SRI acima.',
          'O evento `securitypolicyviolation` permite observar as violações na própria página; em produção, os relatórios são enviados ao servidor pelos mecanismos de relatório da CSP.',
        ],
      },
      { type: 'heading', text: 'Estudo de caso: a política do laboratório' },
      {
        type: 'code',
        sample: text(
          `
          default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:;
          style-src 'unsafe-inline'; img-src https: data: blob:; media-src https: data: blob:;
          font-src data:; connect-src 'none'; frame-src 'none'; object-src 'none';
          base-uri 'none'; form-action 'none'; manifest-src 'none'
          `,
          'CSP do documento do aluno (src/app/core/sandbox/sandbox-document.ts)',
        ),
        explanation: [
          'A base é `default-src none`: tudo é proibido, e cada permissão é uma exceção justificada. É a abordagem de lista de permissões da aula de segurança do JavaScript Avançado.',
          '`script-src unsafe-inline` é uma **concessão**: o aluno escreve scripts embutidos, e o laboratório precisa executá-los. Em um site comum, isso anularia boa parte da proteção contra XSS.',
          'A concessão é aceitável porque outras camadas compensam: o iframe tem `sandbox` sem `allow-same-origin` (origem opaca, sem acesso a cookies, armazenamento ou ao DOM da aplicação), `connect-src none` impede que dados saiam pela rede e as mensagens para a aplicação são validadas (JavaScript Avançado, aula 5.3).',
          'Imagens e mídias de `https:` são permitidas para as aulas de imagens: elas não executam código. O envio de formulários é bloqueado por `form-action none`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Incluindo uma biblioteca de gráficos de uma CDN',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <script src="https://cdn.exemplo.com/graficos@latest/graficos.js"></script>
              <!-- sem CSP -->
            `),
            comment:
              'A página executa qualquer coisa que a CDN entregar, inclusive uma versão nova com quebras, ou um arquivo adulterado. Sem CSP, um XSS em qualquer parte da página também roda sem limites.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <script src="https://cdn.exemplo.com/graficos@3.1.0/graficos.js"
                      integrity="sha384-..." crossorigin="anonymous"></script>
              <!-- CSP: script-src 'self' https://cdn.exemplo.com -->
            `),
            comment:
              'Versão fixa e integridade verificada: o arquivo é exatamente o revisado. Mas a CSP libera o domínio inteiro da CDN, que hospeda milhares de outras bibliotecas, inclusive versões antigas com falhas, que um atacante poderia carregar.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <!-- Cabeçalho: script-src 'nonce-{aleatório por resposta}' 'strict-dynamic';
                   object-src 'none'; base-uri 'none' -->
              <script nonce="{aleatório por resposta}"
                      src="https://cdn.exemplo.com/graficos@3.1.0/graficos.js"
                      integrity="sha384-..." crossorigin="anonymous"></script>
            `),
            comment:
              'Só scripts marcados pelo servidor naquela resposta executam, e o arquivo da CDN ainda tem a integridade verificada. Uma alternativa igualmente boa é hospedar a biblioteca no próprio domínio, com `script-src self`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Lendo e testando políticas',
        text: 'Os passos 1 e 2 são de análise; os passos 3 e 4 são feitos no laboratório.',
        steps: [
          "Para a política `default-src 'self'; img-src *; script-src 'self' https://cdn.exemplo.com`, diga se são permitidos: um `<script>` embutido; `fetch(\"https://api.exemplo.com\")`; uma imagem de qualquer site; um iframe de `https://youtube.com`.",
          'Proponha uma política para uma página que usa só recursos próprios, imagens de `https://imagens.exemplo.com`, uma API em `https://api.exemplo.com` e não pode ser incorporada em iframes de outros sites.',
          'No exemplo do laboratório, calcule o `integrity` de outro texto e confira que mudar um único caractere muda o hash inteiro.',
          'Acrescente ao exemplo uma tentativa de criar um Worker a partir de `data:text/javascript,...` e explique a violação registrada.',
        ],
        expected:
          "Passo 1: script embutido bloqueado (sem `unsafe-inline`); `fetch` para a API bloqueado (cai em `default-src self`); imagens de qualquer site permitidas (`img-src *`); iframe do YouTube bloqueado (cai em `default-src`). Passo 2: algo como `default-src 'self'; img-src 'self' https://imagens.exemplo.com; connect-src 'self' https://api.exemplo.com; frame-ancestors 'none'`, enviada como cabeçalho por causa do `frame-ancestors`. Passo 3: qualquer alteração produz um hash completamente diferente. Passo 4: o Worker é bloqueado pela diretiva `worker-src`, que no laboratório só permite `blob:`.",
        hint: 'Para cada recurso, procure a diretiva específica; se ela não existir, vale `default-src`.',
      },
    ],
    mistakes: [
      {
        title: '`unsafe-inline` em `script-src` de um site comum',
        description:
          'Anula a principal proteção contra XSS. Mova os scripts para arquivos ou use nonce ou hash.',
      },
      {
        title: 'SRI com endereço sem versão',
        description:
          'Um endereço "mais recente" muda de conteúdo, e o navegador passa a bloquear o script. Fixe a versão e atualize o hash junto.',
      },
      {
        title: 'Esquecer `crossorigin` com `integrity`',
        description:
          'Sem modo CORS, a verificação de integridade de um recurso de outra origem falha e o recurso é bloqueado.',
      },
      {
        title: 'Aplicar uma CSP nova direto em produção',
        description:
          'Uma política incompleta quebra funcionalidades. Comece com `Content-Security-Policy-Report-Only`, que só relata violações, e corrija antes de aplicar.',
      },
    ],
    reflection: [
      {
        question: 'Por que a CSP é chamada de defesa em profundidade, e não de solução para XSS?',
        answer:
          'Porque ela não corrige o defeito que permitiu a injeção: limita o que o código injetado consegue fazer. A primeira defesa continua sendo tratar dados não confiáveis corretamente; a CSP reduz o estrago quando algo escapa.',
      },
      {
        question: 'Por que o laboratório pode usar `unsafe-inline` sem ficar inseguro?',
        answer:
          'Porque a segurança dele não depende só da CSP. O código roda em um iframe com origem opaca, sem acesso aos dados da aplicação, sem rede (`connect-src none`) e com mensagens validadas. A concessão é feita onde as outras camadas a compensam.',
      },
    ],
    summary: [
      'A CSP declara de onde cada tipo de recurso pode vir; `default-src` cobre os tipos sem diretiva própria.',
      'Sem `unsafe-inline` e `unsafe-eval`, scripts embutidos, atributos de evento e `eval` são bloqueados.',
      'Nonces e hashes liberam scripts específicos e são mais robustos do que listas de domínios.',
      'SRI (`integrity` com `crossorigin`) garante que um arquivo externo é o revisado.',
      '`frame-ancestors` e `Report-Only` exigem o cabeçalho HTTP, e não `<meta>`.',
    ],
    glossary: [
      {
        term: 'CSP',
        definition:
          'Content Security Policy: política que restringe as fontes de recursos de uma página.',
      },
      {
        term: 'Diretiva',
        definition: 'Regra da CSP para um tipo de recurso ou comportamento, como `script-src`.',
      },
      {
        term: 'Nonce',
        definition: 'Valor aleatório, único por resposta, que autoriza scripts específicos.',
      },
      {
        term: 'SRI',
        definition:
          'Subresource Integrity: verificação do hash de um recurso externo antes de usá-lo.',
      },
      {
        term: 'Defesa em profundidade',
        definition: 'Estratégia de usar várias camadas de proteção independentes.',
      },
    ],
    nextStep:
      'A próxima aula trata de outra forma de robustez: páginas que funcionam corretamente em vários idiomas e direções de escrita.',
    selfCheck: [
      {
        question: 'Qual diretiva controla `fetch` e WebSocket?',
        answer: '`connect-src`.',
      },
      {
        question: 'Que atributo deve acompanhar `integrity` em recursos de outra origem?',
        answer: '`crossorigin` (normalmente `"anonymous"`).',
      },
      {
        question: '`frame-ancestors` funciona em uma CSP declarada por `<meta>`?',
        answer: 'Não; a especificação manda ignorá-la nesse caso.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Content Security Policy (CSP)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTTP/Guides/CSP`,
      },
      {
        title: 'Subresource Integrity',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Security/Defenses/Subresource_Integrity`,
      },
      {
        title: 'Content Security Policy Level 3',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/CSP3/',
      },
      {
        title: 'Element: securitypolicyviolation event',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/Element/securitypolicyviolation_event`,
      },
    ],
  },

  'internacionalizacao-idioma-direcao-e-conteudo-bidirecional': {
    introduction: [
      'No HTML Básico (aulas 2.1 e 2.2), `<html lang="pt-BR">` apareceu como uma linha obrigatória do esqueleto da página. Ela parece um detalhe, mas define como o leitor de tela pronuncia o texto, como o navegador hifeniza as palavras, que aspas o elemento `<q>` usa e o que os tradutores automáticos fazem. E o idioma pode mudar dentro da página: uma citação em inglês, um nome em árabe, um produto com nome em japonês.',
      'Nesta aula você vai marcar idioma e direção corretamente em conteúdo multilíngue, entender por que textos da direita para a esquerda "embaralham" frases quando misturados com números e pontuação, e usar `dir="auto"` e `<bdi>` para conteúdo enviado por usuários.',
    ],
    objectives: [
      'Aplicar `lang` com etiquetas de idioma válidas na página e em trechos em outro idioma',
      'Marcar a direção do texto com `dir` (`ltr`, `rtl` e `auto`) em páginas e componentes',
      'Diagnosticar falhas de ordenação bidirecional e corrigi-las com `<bdi>` e `dir="auto"`',
      'Explicar os efeitos de `lang` e `dir` em leitores de tela, hifenização, tradução automática e propriedades lógicas do CSS',
    ],
    priorKnowledge: [
      'Esqueleto do documento e `lang` (HTML Básico, aulas 2.1 e 2.2).',
      'Elementos de texto semânticos (HTML Intermediário, aula 1.4).',
      'WCAG 3.1.1 e 3.1.2, idioma da página e das partes (aula 1.1).',
    ],
    body: [
      { type: 'heading', text: 'Etiquetas de idioma' },
      {
        type: 'code',
        sample: html(`
          <html lang="pt-BR">
            ...
            <p>Como diz o ditado, <q lang="en">less is more</q>.</p>
            <p>O curso foi traduzido para <span lang="es">español</span> e <span lang="ja">日本語</span>.</p>
            <a href="/en/" hreflang="en" lang="en">English version</a>
        `),
        explanation: [
          'O valor de `lang` é uma etiqueta BCP 47: idioma (`pt`), opcionalmente seguido de região (`BR`) ou escrita (`zh-Hans`). O W3C recomenda manter a etiqueta o mais curta possível, acrescentando região só quando faz diferença.',
          '`lang` nos trechos atende ao critério 3.1.2 da WCAG (Idioma de partes, AA): o leitor de tela troca a pronúncia para "less is more" e volta ao português depois.',
          '`<q>` usa as aspas do idioma do elemento: em português, as aspas tipográficas da língua; em outros idiomas, as daquele idioma.',
          'O nome de cada idioma em uma lista de versões deve ser escrito no próprio idioma, com o `lang` correspondente: quem procura "English" não procura "Inglês". `hreflang` informa o idioma da página de destino.',
        ],
      },
      { type: 'heading', text: 'O que o idioma afeta' },
      {
        type: 'list',
        items: [
          '**Leitores de tela**: escolhem a voz e as regras de pronúncia. Com o idioma errado, um texto em português lido com regras do inglês fica incompreensível.',
          '**Hifenização**: `hyphens: auto` no CSS depende do `lang` para saber onde quebrar as palavras.',
          '**Tradução automática**: tradutores usam `lang` para identificar o idioma de origem. `translate="no"` marca trechos que não devem ser traduzidos, como nomes de produtos ou código.',
          '**Fontes e caracteres**: o mesmo caractere chinês, japonês ou coreano pode ter formas diferentes; o `lang` orienta a escolha da fonte.',
          '**Formatação no JavaScript**: `Intl.NumberFormat` e `Intl.DateTimeFormat` recebem a etiqueta de idioma; ler `document.documentElement.lang` mantém números e datas coerentes com a página.',
        ],
      },
      { type: 'heading', text: 'Direção do texto' },
      {
        type: 'code',
        sample: html(`
          <html lang="ar" dir="rtl">
            <body>
              <h1>مرحبا</h1>
              <p dir="ltr" lang="en">Release notes</p>
            </body>
          </html>
        `),
        explanation: [
          'Árabe, hebraico, persa e urdu são escritos da direita para a esquerda. `dir="rtl"` no `<html>` inverte a direção de base do documento: alinhamento, ordem das colunas de uma tabela, posição da barra de rolagem e lado em que as listas começam.',
          'Use o atributo `dir` no HTML, e não `direction` no CSS: a direção é uma propriedade do **conteúdo**, e o CSS pode não ser carregado (em leitores de feed, por exemplo).',
          'Layouts que funcionam nas duas direções usam **propriedades lógicas** do CSS (`margin-inline-start`, `padding-inline-end`, `inset-inline`, `text-align: start`), que acompanham a direção automaticamente.',
        ],
      },
      { type: 'heading', text: 'O problema bidirecional' },
      {
        type: 'paragraph',
        text: 'Quando um texto em hebraico ou árabe aparece no meio de uma frase em português, o navegador aplica o **algoritmo bidirecional** do Unicode para ordenar os caracteres. Números e pontuação são "fracos": assumem a direção do texto vizinho. O resultado clássico é uma linha como "Usuário: ‏שרה‏ - 3 avaliações", em que o número 3 "gruda" no nome em hebraico e aparece do lado errado, embaralhando a frase.',
      },
      {
        type: 'code',
        sample: html(`
          <ul>
            <li><bdi>Ana</bdi> - 3 avaliações</li>
            <li><bdi>שרה</bdi> - 5 avaliações</li>
            <li><bdi>محمد</bdi> - 2 avaliações</li>
          </ul>

          <input type="text" name="comentario" dir="auto">
        `),
        explanation: [
          '`<bdi>` **isola** um trecho de direção desconhecida: o conteúdo é ordenado separadamente e não afeta o texto em volta. É a escolha para nomes de usuários, títulos e qualquer dado que pode estar em qualquer idioma.',
          'O `<bdi>` também usa `dir="auto"` por padrão: a direção do trecho é detectada pelo primeiro caractere forte.',
          '`dir="auto"` em campos de formulário e em blocos com conteúdo enviado por usuários faz o texto se alinhar conforme o idioma digitado.',
          'O W3C recomenda isolar conteúdo inserido dinamicamente, em vez de tentar corrigir a ordem com caracteres de controle invisíveis.',
        ],
      },
      {
        type: 'example',
        title: 'Direção detectada e formatação por idioma',
        text: 'Cole no laboratório (HTML). A lista mostra os nomes com e sem `<bdi>`, e o script consulta a direção calculada e formata valores com `Intl`.',
        sample: html(`
          <p>Sem isolamento: <span>שרה</span> - 3 avaliações</p>
          <p>Com isolamento: <bdi>שרה</bdi> - 3 avaliações</p>
          <p id="nome-auto" dir="auto">محمد</p>

          <script>
            const auto = document.getElementById('nome-auto');
            console.log('direção calculada com dir="auto":', getComputedStyle(auto).direction);
            console.log('o elemento corresponde a :dir(rtl)?', auto.matches(':dir(rtl)'));

            const valor = 1234.5;
            for (const idioma of ['pt-BR', 'en-US', 'de-DE', 'ar-EG']) {
              const formatado = new Intl.NumberFormat(idioma, { style: 'currency', currency: 'BRL' }).format(valor);
              console.log(idioma + ':', formatado);
            }
          </script>
        `),
        explanation: [
          'Na primeira linha, o "3" aparece encostado no nome, do lado errado; na segunda, a frase fica na ordem esperada.',
          'O console mostra `rtl` e `true`: `dir="auto"` detectou a escrita árabe, e a pseudoclasse `:dir()` permite estilizar pela direção calculada.',
          'O mesmo valor sai em formatos diferentes, com separadores de milhar e decimais de cada idioma e, em `ar-EG`, com algarismos arábico-orientais. Formatar à mão com `toFixed` e `replace` ignora essas regras.',
        ],
      },
      {
        type: 'comparison',
        title: 'Lista de comentários com nome e quantidade de curtidas',
        text: 'Os nomes são escritos pelos próprios usuários, em qualquer idioma.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <html>
              ...
              <li>{nome}: {curtidas} curtidas</li>
            `),
            comment:
              'Sem `lang` na página, o leitor de tela usa o idioma padrão do usuário, que pode não ser o português. Sem isolamento, um nome em árabe ou hebraico reordena os dois-pontos e o número.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <html lang="pt-BR">
              ...
              <li><bdi>{nome}</bdi>: {curtidas} curtidas</li>
            `),
            comment:
              'Idioma declarado e nome isolado: a frase fica na ordem certa. Mas o comentário em si, também escrito pelo usuário, continua alinhado à esquerda mesmo quando está em árabe, e a quantidade é formatada à mão.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <html lang="pt-BR">
              ...
              <li>
                <bdi>{nome}</bdi>: {new Intl.NumberFormat(document.documentElement.lang).format(curtidas)} curtidas
                <p dir="auto">{comentario}</p>
              </li>
            `),
            comment:
              'Nome isolado, comentário com direção detectada e número formatado pelas regras do idioma da página. O layout com propriedades lógicas do CSS completa o suporte a páginas inteiras da direita para a esquerda.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Corrigindo uma página multilíngue',
        text: 'Faça no laboratório.',
        sample: html(`
          <html>
          <p>Citação favorita: "Simplicity is prerequisite for reliability."</p>
          <p>Avaliações recentes:</p>
          <ul>
            <li>João: 5 estrelas</li>
            <li>نور: 4 estrelas</li>
          </ul>
          <label>Seu comentário <input></label>
          <nav><a href="/en/">Inglês</a> | <a href="/es/">Espanhol</a></nav>
        `),
        steps: [
          'Declare o idioma da página e marque o idioma da citação (use `<q>` no lugar das aspas digitadas).',
          'Isole os nomes das avaliações e confira, visualmente, a diferença na linha com o nome em árabe.',
          'Faça o campo de comentário detectar a direção do texto digitado.',
          'Corrija os links de idioma: nomes no próprio idioma, `lang` e `hreflang`.',
        ],
        expected:
          '`<html lang="pt-BR">`; `<q lang="en">Simplicity is prerequisite for reliability.</q>`; nomes em `<bdi>`, com a linha em árabe exibindo "4 estrelas" do lado correto; `<input dir="auto">`, que se alinha à direita ao receber texto em árabe; links como `<a href="/en/" hreflang="en" lang="en">English</a>` e `<a href="/es/" hreflang="es" lang="es">Español</a>`.',
        hint: 'Para digitar texto em árabe ou hebraico no teste, copie os nomes do exemplo da aula.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer `lang` no `<html>`',
        description:
          'Viola o critério 3.1.1 da WCAG e faz leitores de tela e tradutores adivinharem o idioma.',
      },
      {
        title: 'Usar `direction` no CSS para conteúdo RTL',
        description: 'A direção é do conteúdo. Use o atributo `dir`, que funciona mesmo sem CSS.',
      },
      {
        title: 'Inserir dados de usuários sem isolamento',
        description:
          'Nomes e títulos em escritas da direita para a esquerda reordenam números e pontuação vizinhos. Use `<bdi>` ou `dir="auto"`.',
      },
      {
        title: 'Bandeiras para representar idiomas',
        description:
          'Bandeiras representam países, e não idiomas: o espanhol não pertence a um só país. Use o nome do idioma, no próprio idioma.',
      },
    ],
    reflection: [
      {
        question: 'Por que `dir` deve estar no HTML, e não apenas no CSS?',
        answer:
          'Porque a direção faz parte do significado do texto, como o idioma. Um conteúdo exibido sem o CSS da página (em um leitor de feed, em modo de leitura ou em um e-mail) continuaria com a direção errada se ela estivesse só na folha de estilo.',
      },
      {
        question:
          'Por que números e pontuação se reorganizam perto de textos em árabe ou hebraico?',
        answer:
          'Porque o algoritmo bidirecional trata números e pontuação como caracteres de direção fraca, que assumem a direção do texto ao redor. Sem isolamento, eles "grudam" no trecho da direita para a esquerda e aparecem do lado oposto ao esperado.',
      },
    ],
    summary: [
      '`lang` com etiquetas BCP 47 define o idioma da página e de trechos.',
      'O idioma afeta pronúncia, hifenização, aspas, tradução, fontes e formatação.',
      '`dir` define a direção do conteúdo; `dir="auto"` a detecta pelo texto.',
      '`<bdi>` isola dados de direção desconhecida, evitando a reordenação de números e pontuação.',
      '`Intl` formata números e datas de acordo com o idioma.',
    ],
    glossary: [
      {
        term: 'Etiqueta de idioma',
        definition: 'Código BCP 47 que identifica um idioma, como `pt-BR` ou `en`.',
      },
      {
        term: 'Texto bidirecional',
        definition:
          'Texto que mistura escritas da esquerda para a direita e da direita para a esquerda.',
      },
      {
        term: '`<bdi>`',
        definition: 'Elemento que isola um trecho de direção desconhecida do texto ao redor.',
      },
      {
        term: 'Propriedades lógicas',
        definition: 'Propriedades CSS relativas ao fluxo do texto, como `margin-inline-start`.',
      },
    ],
    nextStep:
      'Uma página robusta também funciona quando os recursos falham. A próxima aula trata do aprimoramento progressivo: HTML que funciona antes do JavaScript.',
    selfCheck: [
      {
        question: 'Que atributo marca um trecho em inglês em uma página em português?',
        answer: '`lang="en"` no elemento do trecho.',
      },
      {
        question: 'Que elemento isola o nome de um usuário de direção desconhecida?',
        answer: '`<bdi>`.',
      },
      {
        question: 'Que valor de `dir` detecta a direção pelo conteúdo?',
        answer: '`auto`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Declaring language in HTML',
        source: 'W3C Internationalization (em inglês)',
        url: `${W3C_I18N}/questions/qa-html-language-declarations`,
      },
      {
        title: 'Inline markup and bidirectional text in HTML',
        source: 'W3C Internationalization (em inglês)',
        url: `${W3C_I18N}/articles/inline-bidi-markup/`,
      },
      {
        title: 'Choosing a Language Tag',
        source: 'W3C Internationalization (em inglês)',
        url: `${W3C_I18N}/questions/qa-choosing-language-tags`,
      },
      {
        title: '<bdi>: The Bidirectional Isolate element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/bdi`,
      },
    ],
  },

  'aprimoramento-progressivo-html-que-funciona-antes-do-javascript': {
    introduction: [
      'O JavaScript de uma página pode não executar por muitos motivos: uma conexão instável que interrompe o download, uma extensão que bloqueia um script, um erro em uma biblioteca de terceiros, um navegador antigo, uma rede corporativa com filtros. Em todos esses casos, uma página construída só com JavaScript mostra uma tela em branco ou botões que não fazem nada.',
      '**Aprimoramento progressivo** é a estratégia de construir em camadas: primeiro o HTML, que entrega o conteúdo e as funções essenciais; depois o CSS, que melhora a apresentação; por fim, o JavaScript, que acrescenta conveniência. Nesta aula você vai projetar interfaces assim, detectar recursos antes de usá-los e decidir o que é essencial em cada componente.',
    ],
    objectives: [
      'Projetar interfaces que funcionam com HTML antes do JavaScript e são aprimoradas quando o script carrega',
      'Aplicar detecção de recursos em JavaScript e no CSS antes de usar APIs e propriedades',
      'Diferenciar aprimoramento progressivo de degradação graciosa pelo ponto de partida do projeto',
      'Avaliar quais funções de um componente são essenciais e quais são aprimoramentos',
    ],
    priorKnowledge: [
      'Formulários com `action` e `method` (HTML Intermediário, aula 2.1).',
      'Carregamento de scripts com `defer` e `async` (HTML Intermediário, aula 5.3).',
      'Elementos nativos e Web Components (módulos 3 e 4, em especial a aula 4.5).',
    ],
    body: [
      { type: 'heading', text: 'As três camadas' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**HTML**: conteúdo, links e formulários que funcionam sozinhos. Um link leva a uma página; um formulário envia dados ao servidor. Essa camada atende a todos, inclusive a mecanismos de busca e leitores de feed.',
          '**CSS**: layout, tipografia e cores. Se o CSS não carregar, o conteúdo continua legível na ordem do HTML (aula 1.2).',
          '**JavaScript**: atualizações sem recarregar, validação instantânea, filtros ao vivo. Se falhar, a camada de baixo continua funcionando.',
        ],
      },
      {
        type: 'paragraph',
        text: 'A **degradação graciosa** parte do lado oposto: constrói a experiência completa e depois tenta garantir que algo funcione sem os recursos modernos. Na prática, o caminho de recuo costuma ficar esquecido. No aprimoramento progressivo, o caminho básico é o primeiro a ser construído e testado.',
      },
      { type: 'heading', text: 'Um formulário de busca em camadas' },
      {
        type: 'code',
        sample: html(`
          <form action="/busca" method="get" id="busca">
            <label for="termo">Buscar cursos</label>
            <input id="termo" name="q" type="search" required>
            <button>Buscar</button>
          </form>
          <section id="resultados" aria-live="polite"></section>
        `),
        explanation: [
          'Sem JavaScript, o formulário envia `GET /busca?q=...`, e o servidor devolve uma página de resultados. A função essencial (buscar) funciona.',
          'O endereço de resultados pode ser compartilhado e salvo nos favoritos, porque a busca está na URL.',
          'A validação `required` é do próprio HTML, e funciona sem script.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          const formulario = document.getElementById('busca');
          const resultados = document.getElementById('resultados');

          formulario.addEventListener('submit', async (evento) => {
            evento.preventDefault();
            const termo = new FormData(formulario).get('q');
            const endereco = '/busca?q=' + encodeURIComponent(termo);
            try {
              const resposta = await fetch(endereco, { headers: { Accept: 'application/json' } });
              if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
              mostrarResultados(await resposta.json());
              history.pushState({}, '', endereco);
            } catch {
              formulario.submit(); // em caso de falha, volta ao envio comum
            }
          });
        `),
        explanation: [
          'O JavaScript **intercepta** o envio quando está disponível e mostra os resultados sem recarregar a página.',
          '`history.pushState` mantém a URL igual à da versão sem script: compartilhar e voltar continuam funcionando.',
          'Se a requisição falhar, `formulario.submit()` faz o envio comum: o aprimoramento falha para o caminho básico, e não para uma tela vazia.',
        ],
      },
      { type: 'heading', text: 'Detectando recursos' },
      {
        type: 'code',
        sample: html(`
          <script>
            if ('showModal' in HTMLDialogElement.prototype) {
              // usar <dialog> modal
            }
            if (navigator.clipboard?.writeText) {
              // mostrar o botão "Copiar"
            }
          </script>

          <style>
            .galeria { display: flex; flex-wrap: wrap; }
            @supports (display: grid) {
              .galeria { display: grid; grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr)); }
            }
            @media (scripting: none) {
              .so-com-script { display: none; }
            }
          </style>
        `),
        explanation: [
          'Verifique se o recurso **existe**, e não qual é o navegador: a detecção de recursos continua correta quando um navegador passa a suportá-lo.',
          '`@supports` aplica regras só quando a propriedade e o valor são suportados (o CSS Avançado, aula 5.1, aprofunda).',
          'A característica de mídia `scripting` permite estilizar conforme o JavaScript esteja ativo. O Baseline a classifica como amplamente disponível desde junho de 2026 (consulta em 09/12/2026).',
          'Controles que só funcionam com JavaScript (como um botão "Copiar") devem ser **criados** pelo script, e não escritos no HTML, para não aparecerem quebrados quando o script falha.',
        ],
      },
      {
        type: 'example',
        title: 'Botão "Copiar" acrescentado só quando funciona',
        text: 'Cole no laboratório (HTML). O bloco de código é útil sem script; o botão aparece somente se o recurso de cópia existir.',
        sample: html(`
          <pre id="comando"><code>npm install --save-dev vitest</code></pre>

          <script>
            const bloco = document.getElementById('comando');
            const podeCopiar = Boolean(navigator.clipboard && navigator.clipboard.writeText);
            console.log('API de área de transferência disponível:', podeCopiar);

            if (podeCopiar) {
              const botao = document.createElement('button');
              botao.type = 'button';
              botao.textContent = 'Copiar comando';
              botao.addEventListener('click', async () => {
                try {
                  await navigator.clipboard.writeText(bloco.textContent);
                  botao.textContent = 'Copiado';
                } catch (erro) {
                  console.log('cópia não permitida aqui:', erro.name);
                  botao.textContent = 'Selecione o texto e copie com Ctrl+C';
                }
              });
              bloco.after(botao);
            }
          </script>
        `),
        explanation: [
          'O console informa se a API existe no ambiente. Mesmo existindo, a cópia pode ser recusada: o laboratório é um iframe isolado, e o navegador exige permissão para escrever na área de transferência a partir dele.',
          'Nos dois casos de falha (API ausente ou permissão negada), o código continua legível e selecionável, e a interface explica a alternativa.',
          'Esse é o padrão do aprimoramento: o conteúdo essencial está no HTML; a conveniência é acrescentada e pode falhar sem quebrar nada.',
        ],
      },
      {
        type: 'comparison',
        title: 'Filtro de cursos por nível',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div id="app"></div>
              <script src="/app.js"></script>
              <!-- todo o conteúdo e o filtro são criados pelo script -->
            `),
            comment:
              'Se `/app.js` falhar ou demorar, a página fica em branco. Mecanismos de busca e leitores de feed não veem os cursos, e o filtro não pode ser compartilhado por endereço.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <ul id="cursos"><!-- todos os cursos, gerados pelo servidor --></ul>
              <div class="filtros">
                <button data-nivel="basico">Básico</button>
                <button data-nivel="avancado">Avançado</button>
              </div>
              <noscript>Ative o JavaScript para filtrar.</noscript>
            `),
            comment:
              'O conteúdo está no HTML e continua acessível sem script. Mas os botões de filtro aparecem e não fazem nada quando o script falha (o `<noscript>` não cobre falhas de carregamento), e o filtro não tem endereço.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <form action="/cursos" method="get">
                <label for="nivel">Nível</label>
                <select id="nivel" name="nivel">
                  <option value="">Todos</option>
                  <option value="basico">Básico</option>
                  <option value="avancado">Avançado</option>
                </select>
                <button>Filtrar</button>
              </form>
              <ul id="cursos"><!-- cursos do nível pedido, gerados pelo servidor --></ul>
              <!-- Com JS: o filtro aplica ao mudar o select, sem recarregar,
                   esconde o botão e atualiza a URL com pushState. -->
            `),
            comment:
              'Sem script, o formulário filtra pelo servidor e o resultado tem endereço próprio. Com script, a mesma interface fica instantânea. Uma única marcação atende às duas situações.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Lista de tarefas em camadas',
        text: 'Faça a análise e o HTML; teste o comportamento no laboratório. Como o laboratório bloqueia o envio real de formulários (uma das suas proteções), ele mostra uma mensagem no lugar do envio, o que corresponde ao caminho sem script.',
        steps: [
          'Liste as funções de uma lista de tarefas (ver, adicionar, marcar como feita, reordenar arrastando, desfazer) e classifique cada uma como essencial ou aprimoramento.',
          'Escreva o HTML da camada básica: a lista e um formulário `method="post"` para adicionar tarefas, e um formulário por tarefa para marcá-la como feita.',
          'Escreva o JavaScript que intercepta os envios, atualiza a lista sem recarregar e anuncia a mudança em uma região `aria-live`.',
          'Remova o `<script>` e confirme que a interface continua compreensível: o laboratório registra o envio simulado.',
        ],
        expected:
          'Essenciais: ver, adicionar e marcar como feita, todas com formulários comuns. Aprimoramentos: atualizar sem recarregar, reordenar arrastando (com uma alternativa por botões, critério 2.5.7 da aula 1.1) e desfazer. Sem script, os formulários aparecem e o laboratório registra "[formulário] O envio foi simulado"; com script, a lista muda na hora e o anúncio é feito.',
        hint: 'Para cada função, pergunte: se o JavaScript falhar, a pessoa consegue concluir a tarefa principal?',
      },
    ],
    mistakes: [
      {
        title: 'Escrever no HTML controles que só funcionam com script',
        description:
          'Botões sem efeito confundem. Crie-os pelo JavaScript, ou use elementos que funcionam sem script, como formulários e links.',
      },
      {
        title: 'Confiar no `<noscript>`',
        description:
          '`<noscript>` só aparece quando o JavaScript está desativado, e não quando o script falha ao carregar ou lança um erro.',
      },
      {
        title: 'Detectar o navegador em vez do recurso',
        description:
          'Verificações pelo nome do navegador quebram quando ele evolui. Teste a existência do recurso.',
      },
    ],
    reflection: [
      {
        question:
          'Por que a falha de JavaScript não é um caso raro, mesmo com poucas pessoas desativando o JavaScript?',
        answer:
          'Porque a maioria das falhas não é escolha do usuário: downloads interrompidos, erros em scripts de terceiros, extensões, filtros de rede e navegadores antigos. Qualquer visita pode cair em uma dessas situações, e a página precisa continuar útil.',
      },
      {
        question: 'Qual a diferença prática entre aprimoramento progressivo e degradação graciosa?',
        answer:
          'O ponto de partida. No aprimoramento progressivo, a versão básica é construída e testada primeiro, então ela existe e funciona. Na degradação graciosa, a versão completa vem primeiro, e o recuo costuma ficar incompleto ou esquecido.',
      },
    ],
    summary: [
      'Aprimoramento progressivo constrói em camadas: HTML funcional, CSS e JavaScript.',
      'Links e formulários comuns garantem as funções essenciais sem script.',
      'O JavaScript intercepta e melhora o comportamento, voltando ao caminho básico quando falha.',
      'Detecte recursos (no JavaScript e com `@supports`), e não navegadores.',
      'Controles que dependem de script devem ser criados pelo script.',
    ],
    glossary: [
      {
        term: 'Aprimoramento progressivo',
        definition:
          'Estratégia que parte de uma base funcional em HTML e acrescenta melhorias em camadas.',
      },
      {
        term: 'Degradação graciosa',
        definition:
          'Estratégia que parte da experiência completa e tenta manter algo funcional sem recursos modernos.',
      },
      {
        term: 'Detecção de recursos',
        definition: 'Verificação da existência de uma API ou propriedade antes de usá-la.',
      },
    ],
    nextStep:
      'A última aula do curso aplica o aprimoramento a componentes de formulário: controles personalizados que participam do formulário como os nativos, com ElementInternals.',
    selfCheck: [
      {
        question: 'O `<noscript>` aparece quando um script falha ao carregar?',
        answer: 'Não; só quando o JavaScript está desativado.',
      },
      {
        question: 'Que regra do CSS aplica estilos só se uma propriedade for suportada?',
        answer: '`@supports`.',
      },
      {
        question: 'Por que manter a mesma URL na versão com e sem JavaScript?',
        answer: 'Para que compartilhar, salvar e voltar funcionem nas duas versões.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Progressive Enhancement',
        source: 'MDN Web Docs, glossário (em inglês)',
        url: `${MDN}/Glossary/Progressive_Enhancement`,
      },
      {
        title: 'Graceful degradation',
        source: 'MDN Web Docs, glossário (em inglês)',
        url: `${MDN}/Glossary/Graceful_degradation`,
      },
      {
        title: 'scripting',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@media/scripting`,
      },
      {
        title: '<noscript>: The Noscript element',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/HTML/Reference/Elements/noscript`,
      },
    ],
  },

  'controles-de-formulario-personalizados-com-elementinternals': {
    introduction: [
      'Na aula 4.3 você viu que um campo dentro de uma shadow root não participa do formulário da página: o `<label for>` não o alcança, e o valor não é enviado. Um seletor de avaliação feito como Custom Element, por mais bonito que seja, fica fora do `FormData`, da validação nativa e do botão "Limpar".',
      'A API **ElementInternals** resolve isso: um Custom Element declarado como **associado a formulários** passa a ter valor enviado com o formulário, validade, rótulos e estados, como um `<input>`. Nesta aula você vai construir um controle personalizado completo, com valor, validação, rótulo e comportamento de teclado, e integrar tudo o que o curso estudou.',
    ],
    objectives: [
      'Construir controles personalizados associados a formulários com `formAssociated` e `attachInternals()`',
      'Implementar valor, validação e mensagens com `setFormValue` e `setValidity`',
      'Configurar a semântica padrão com `internals.role` e as propriedades ARIA de `ElementInternals`, sem sobrescrever o autor da página',
      'Avaliar se um controle personalizado é necessário ou se um controle nativo estilizado atende',
    ],
    priorKnowledge: [
      'Custom Elements, Shadow DOM e slots (aulas 4.2 a 4.4).',
      'Quando usar Web Components (aula 4.5) e aprimoramento progressivo (aula 5.3).',
      'Validação nativa de formulários (HTML Intermediário, aula 2.6).',
    ],
    body: [
      { type: 'heading', text: 'Um elemento associado a formulários' },
      {
        type: 'code',
        sample: js(`
          class CampoNota extends HTMLElement {
            static formAssociated = true;
            #internos = this.attachInternals();

            get form() { return this.#internos.form; }
            get name() { return this.getAttribute('name'); }
            get validity() { return this.#internos.validity; }
            checkValidity() { return this.#internos.checkValidity(); }
          }
          customElements.define('campo-nota', CampoNota);
        `),
        explanation: [
          '`static formAssociated = true` declara que o elemento participa de formulários: ele passa a ser **rotulável** por `<label>`, conta em `form.elements` e recebe os ciclos de vida de formulário.',
          '`attachInternals()` devolve o objeto `ElementInternals`, a ponte entre o componente e o formulário. Ele deve ser guardado em um campo privado: só o componente pode definir o seu valor e a sua validade.',
          'Expor `form`, `name`, `validity` e `checkValidity()` imita a interface dos controles nativos, o que facilita o uso pela página.',
          'Segundo o Baseline, Custom Elements associados a formulários estão amplamente disponíveis desde setembro de 2025 (consulta em 09/12/2026).',
        ],
      },
      { type: 'heading', text: 'Valor, validade e ciclo de vida do formulário' },
      {
        type: 'list',
        items: [
          '`internos.setFormValue(valor)`: define o que é enviado com o `name` do elemento. Aceita texto, `File` ou `FormData`; `null` significa "sem valor".',
          '`internos.setValidity(flags, mensagem, ancora)`: define a validade com os mesmos indicadores de `ValidityState` (`valueMissing`, `rangeUnderflow`...). `setValidity({})` torna o campo válido. A âncora indica onde o navegador mostra a mensagem.',
          '`formResetCallback()`: chamado quando o formulário é redefinido; o componente volta ao valor inicial.',
          '`formDisabledCallback(desativado)`: chamado quando o elemento ou um `<fieldset>` ancestral é desativado.',
          '`formStateRestoreCallback(estado)`: chamado quando o navegador restaura o formulário (ao voltar no histórico, por exemplo).',
        ],
      },
      { type: 'heading', text: 'Semântica padrão sem sobrescrever o autor' },
      {
        type: 'paragraph',
        text: 'Na aula 4.2, o componente definia `role` com `setAttribute`, verificando antes se a página já havia definido um valor. `ElementInternals` oferece uma alternativa melhor: `internos.role` e propriedades como `internos.ariaValueNow` definem a **semântica padrão** do elemento, sem criar atributos visíveis. Se a página escrever `role` ou `aria-*` no elemento, os atributos da página prevalecem, como acontece com os elementos nativos.',
      },
      {
        type: 'example',
        title: 'Campo de nota de 1 a 5 com estrelas',
        text: 'Cole no laboratório (HTML). Use o mouse ou as setas do teclado, envie sem escolher uma nota e depois escolha uma e envie novamente. O laboratório simula o envio, e o script mostra o que seria enviado.',
        sample: html(`
          <form id="avaliacao">
            <label for="nota">Nota do curso</label>
            <campo-nota id="nota" name="nota" required></campo-nota>
            <label for="comentario">Comentário</label>
            <input id="comentario" name="comentario">
            <button>Enviar</button>
            <button type="reset">Limpar</button>
          </form>

          <script>
            class CampoNota extends HTMLElement {
              static formAssociated = true;
              #internos = this.attachInternals();
              #valor = 0;

              constructor() {
                super();
                const raiz = this.attachShadow({ mode: 'open' });
                raiz.innerHTML =
                  '<style>:host { display: inline-block; font-size: 1.5rem; cursor: pointer; }' +
                  ':host(:focus-visible) { outline: 3px solid #2563eb; outline-offset: 2px; }</style>' +
                  '<span aria-hidden="true" part="estrelas"></span>';
                this.#internos.role = 'slider';
                this.#internos.ariaValueMin = '1';
                this.#internos.ariaValueMax = '5';
                this.addEventListener('click', (e) => {
                  const largura = this.getBoundingClientRect().width;
                  this.#definir(Math.ceil((e.offsetX / largura) * 5));
                });
                this.addEventListener('keydown', (e) => {
                  const passos = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };
                  if (e.key in passos) {
                    e.preventDefault();
                    this.#definir(Math.min(5, Math.max(1, (this.#valor || 0) + passos[e.key])));
                  }
                });
              }

              connectedCallback() {
                if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
                this.#definir(0);
              }

              get form() { return this.#internos.form; }
              get name() { return this.getAttribute('name'); }
              get labels() { return this.#internos.labels; }

              #definir(valor) {
                this.#valor = valor;
                this.shadowRoot.querySelector('span').textContent = '★'.repeat(valor) + '☆'.repeat(5 - valor);
                this.#internos.ariaValueNow = valor ? String(valor) : null;
                this.#internos.ariaValueText = valor ? valor + ' de 5 estrelas' : 'sem nota';
                this.#internos.setFormValue(valor ? String(valor) : null);
                if (this.hasAttribute('required') && !valor) {
                  this.#internos.setValidity({ valueMissing: true }, 'Escolha uma nota de 1 a 5.');
                } else {
                  this.#internos.setValidity({});
                }
              }

              formResetCallback() {
                this.#definir(0);
              }
            }
            customElements.define('campo-nota', CampoNota);

            const formulario = document.getElementById('avaliacao');
            formulario.addEventListener('submit', () => {
              console.log('enviaria:', JSON.stringify(Object.fromEntries(new FormData(formulario))));
            });
            const nota = document.getElementById('nota');
            console.log('rótulos do campo:', nota.labels.length);
            console.log('formulário válido sem nota?', formulario.checkValidity());
          </script>
        `),
        explanation: [
          'Ao carregar, o console mostra 1 rótulo associado e `false`: o campo é obrigatório e ainda não tem nota.',
          'Ao enviar sem nota, o navegador bloqueia o envio e mostra "Escolha uma nota de 1 a 5.", como faria com um `<input required>`. Com uma nota, o console mostra algo como `{"nota":"4","comentario":""}`.',
          'O `<label for="nota">` funciona porque o elemento é associado a formulários: clicar no rótulo foca o campo, e o rótulo vira o nome acessível. Na árvore de acessibilidade do Chromium, o campo aparece como `slider` com o nome "Nota do curso", mínimo 1 e máximo 5. O `ariaValueText` existe porque, segundo a MDN, tecnologias assistivas anunciam esse texto no lugar do número.',
          '"Limpar" chama `formResetCallback`, que volta o campo a "sem nota".',
          'O `tabindex` e o papel são padrões que a página pode sobrescrever: o componente só define `tabindex` se ele não existir, e `internos.role` cede a um `role` escrito pela página.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Este controle depende de JavaScript. Seguindo a aula 5.3, uma versão robusta envolveria um HTML de base, como cinco botões de rádio em um `<fieldset>`, que o componente substituiria ao carregar. E, seguindo a aula 4.5, antes de construí-lo, vale perguntar se cinco `<input type="radio">` estilizados não resolveriam.',
      },
      {
        type: 'comparison',
        title: 'Seletor de nota em um formulário de avaliação',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <div class="estrelas" onclick="escolher(event)">☆☆☆☆☆</div>
              <input type="hidden" name="nota">
              <!-- o clique grava o valor no campo escondido -->
            `),
            comment:
              'Não recebe foco nem responde ao teclado; o leitor de tela lê cinco estrelas vazias. O campo escondido não pode ser obrigatório nem validado, e o "Limpar" do formulário não redefine as estrelas.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <fieldset>
                <legend>Nota do curso</legend>
                <label><input type="radio" name="nota" value="1" required> 1 estrela</label>
                <label><input type="radio" name="nota" value="2"> 2 estrelas</label>
                <!-- ... até 5 -->
              </fieldset>
            `),
            comment:
              'Nativo, acessível, obrigatório, com teclado e redefinição: funciona sem script. É a escolha certa na maioria dos projetos, inclusive estilizada como estrelas com CSS.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <campo-nota name="nota" required>
                <fieldset>
                  <legend>Nota do curso</legend>
                  <!-- os mesmos radios, como base sem script -->
                </fieldset>
              </campo-nota>
              <!-- O componente, associado ao formulário com ElementInternals,
                   assume o valor, a validade e o teclado quando carrega. -->
            `),
            comment:
              'Quando um sistema de design precisa do mesmo controle em várias aplicações, o componente associado ao formulário oferece a interface própria com o comportamento de um campo nativo, e os radios garantem a base sem JavaScript. Sem essa necessidade, a versão "correta" é suficiente.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Campo de quantidade associado ao formulário',
        text: 'Faça no laboratório, partindo do exemplo e do seletor de quantidade da aula 4.2.',
        steps: [
          'Transforme o `<seletor-quantidade>` em um elemento associado a formulários, com `name`, valor enviado e `min` e `max` validados com `rangeUnderflow` e `rangeOverflow`.',
          'Defina `internos.role = "spinbutton"` e mantenha `ariaValueNow`, `ariaValueMin` e `ariaValueMax` atualizados.',
          'Implemente `formResetCallback` e `formDisabledCallback`, desativando os botões internos quando o campo estiver desativado.',
          'Coloque o campo em um `<fieldset disabled>` e confira o efeito; depois envie o formulário e registre o `FormData` no console.',
        ],
        expected:
          'O valor aparece no `FormData` com o `name` do elemento. Valores fora da faixa tornam o formulário inválido, com mensagem. "Limpar" volta ao valor inicial. Dentro de um `<fieldset disabled>`, `formDisabledCallback(true)` é chamado, os botões internos ficam desativados e o valor não é enviado.',
        hint: 'Para a validação de faixa, chame `setValidity({ rangeUnderflow: true }, "Mínimo de " + min + ".")` quando o valor for menor do que o mínimo.',
      },
    ],
    mistakes: [
      {
        title: 'Expor o objeto `ElementInternals`',
        description:
          'Se a página tiver acesso a ele, pode alterar o valor e a validade por fora. Guarde-o em um campo privado.',
      },
      {
        title: 'Esquecer o estado sem valor',
        description:
          'Use `setFormValue(null)` quando não houver valor, e não uma string vazia, que seria enviada.',
      },
      {
        title: 'Definir `role` com `setAttribute`',
        description:
          'O atributo sobrescreve o que a página definiu. Use `internos.role` para a semântica padrão.',
      },
      {
        title: 'Construir o controle sem avaliar os nativos',
        description:
          'Radios, selects e inputs estilizados resolvem a maioria dos casos, sem custo de manutenção.',
      },
    ],
    reflection: [
      {
        question: 'Por que guardar `ElementInternals` em um campo privado?',
        answer:
          'Porque ele dá controle total sobre o valor, a validade e a semântica do elemento. Os controles nativos não permitem que a página altere a sua validade por fora; o campo privado reproduz essa garantia no componente.',
      },
      {
        question:
          'O que muda para o usuário quando o controle personalizado é associado ao formulário?',
        answer:
          'Ele passa a se comportar como os outros campos: o rótulo funciona, a validação nativa impede envios incompletos com uma mensagem, o "Limpar" o redefine e o valor é enviado junto. A pessoa não precisa aprender um comportamento diferente para aquele campo.',
      },
    ],
    summary: [
      '`static formAssociated = true` e `attachInternals()` associam um Custom Element a formulários.',
      '`setFormValue` define o valor enviado; `setValidity` integra o campo à validação nativa.',
      'Ciclos de vida como `formResetCallback` e `formDisabledCallback` completam o comportamento de campo.',
      '`internos.role` e as propriedades ARIA de `ElementInternals` definem a semântica padrão sem sobrescrever a página.',
      'Antes de criar um controle, avalie se um nativo estilizado resolve.',
    ],
    glossary: [
      {
        term: 'ElementInternals',
        definition: 'Objeto que conecta um Custom Element a formulários e à acessibilidade.',
      },
      {
        term: 'Elemento associado a formulários',
        definition:
          'Custom Element com `formAssociated`, que participa de formulários como um campo nativo.',
      },
      {
        term: 'Semântica padrão',
        definition:
          'Papel e propriedades ARIA definidos pelo componente, que a página pode sobrescrever.',
      },
    ],
    nextStep:
      'Este é o fim do HTML Avançado. O projeto "Biblioteca de componentes nativos" reúne `<dialog>`, `<details>`, popovers, templates, Web Components e controles associados a formulários, com aprimoramento progressivo e auditoria de acessibilidade.',
    selfCheck: [
      {
        question: 'Que propriedade estática associa um Custom Element a formulários?',
        answer: '`static formAssociated = true`.',
      },
      {
        question: 'Qual método define o valor enviado pelo elemento?',
        answer: '`internos.setFormValue(valor)`.',
      },
      {
        question: 'Como tornar um campo personalizado válido novamente?',
        answer: 'Com `internos.setValidity({})`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'ElementInternals',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/ElementInternals`,
      },
      {
        title: 'More capable form controls',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/more-capable-form-controls',
      },
      {
        title: 'aria-valuetext',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Accessibility/ARIA/Reference/Attributes/aria-valuetext`,
      },
      {
        title: 'HTML Living Standard — Form-associated custom elements',
        source: 'WHATWG (em inglês)',
        url: 'https://html.spec.whatwg.org/multipage/custom-elements.html#form-associated-custom-elements',
      },
    ],
  },
};
