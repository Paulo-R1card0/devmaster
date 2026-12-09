import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN, text } from './helpers';

// CSS Avançado — Módulo 2: Arquitetura e metodologias

export const MODULE_2: CourseLessonContent = {
  'problemas-comuns-de-css-em-projetos-grandes': {
    introduction: [
      'No CSS Intermediário (aula 5.4) você refatorou uma folha de estilos pequena, removendo duplicação e especificidade desnecessária. Em um projeto real, com dezenas de páginas, várias pessoas e anos de manutenção, os mesmos problemas crescem até que ninguém tem coragem de apagar uma regra, e cada correção é feita com um seletor mais forte do que o anterior.',
      'Este módulo trata da arquitetura do CSS: convenções de nomes, organização de arquivos, camadas de cascata e resets. Esta primeira aula é de diagnóstico. Você vai reconhecer os sintomas de uma folha de estilos que não escala, medir o problema com números, em vez de impressões, e priorizar o que corrigir primeiro.',
    ],
    objectives: [
      'Diagnosticar problemas de escala em uma folha de estilos: especificidade crescente, acoplamento ao contexto, vazamentos, código morto e `!important`',
      'Analisar uma folha de estilos com medições, como a contagem de seletores com id e de `!important` e a cobertura de regras usadas',
      'Priorizar correções pelo risco e pelo impacto na manutenção',
      'Explicar por que cada problema tende a crescer com o tempo',
    ],
    priorKnowledge: [
      'Cascata, especificidade e herança (CSS Básico, módulo 2).',
      'Refatoração de folhas de estilo (CSS Intermediário, aula 5.4).',
      'Componentes com variações (CSS Intermediário, aula 5.3).',
    ],
    body: [
      { type: 'heading', text: 'Por que o CSS fica difícil de manter' },
      {
        type: 'paragraph',
        text: 'Todas as regras de uma página compartilham o mesmo espaço global: qualquer seletor pode atingir qualquer elemento. Em um projeto pequeno, isso é cômodo. Em um projeto grande, cada regra nova pode quebrar algo distante, e quem a escreve não tem como saber. O resultado é medo: em vez de alterar ou apagar regras existentes, as pessoas acrescentam regras novas, mais fortes. A folha cresce, e cada conflito fica mais difícil de resolver do que o anterior.',
      },
      { type: 'heading', text: 'Sintoma 1: a escalada de especificidade' },
      {
        type: 'code',
        sample: css(
          `
          .botao { background: #2563eb; }

          /* Meses depois: o botão do cabeçalho precisa ser diferente */
          .cabecalho .botao { background: #0f172a; }

          /* Uma página especial precisa do botão azul de novo */
          #pagina-promocao .cabecalho .botao { background: #2563eb; }

          /* Ninguém entende por que não funciona em um caso... */
          .botao.botao-destaque { background: #dc2626 !important; }
          `,
          'estilos.css',
        ),
        explanation: [
          'Cada regra vence a anterior acrescentando seletores: especificidade (0,1,0), depois (0,2,0), depois (1,2,0). A especificidade de um seletor é contada em três colunas: ids, classes (e atributos e pseudoclasses) e tipos.',
          'Quando nem um id resolve, aparece o `!important`, e a próxima correção precisará de outro `!important` com seletor mais forte.',
          'O problema não está em nenhuma regra isolada: está na **estratégia** de corrigir conflitos ganhando a disputa, em vez de eliminá-los.',
        ],
      },
      { type: 'heading', text: 'Sintoma 2: acoplamento ao contexto' },
      {
        type: 'code',
        sample: css(
          `
          .barra-lateral h3 { font-size: 1rem; }
          .barra-lateral .cartao { padding: 8px; }
          .rodape ul li a { color: #94a3b8; }
          `,
        ),
        explanation: [
          'O estilo do cartão depende de **onde** ele está. Mover o cartão para outra área muda sua aparência, e reutilizá-lo exige copiar regras.',
          '`.rodape ul li a` também depende da estrutura exata do HTML: trocar `<ul>` por `<nav>` com links diretos quebra o estilo.',
          'Seletores longos são um sinal desse acoplamento. A alternativa, estudada na próxima aula, é dar uma classe própria ao que precisa de estilo.',
        ],
      },
      { type: 'heading', text: 'Sintoma 3: vazamentos e seletores amplos' },
      {
        type: 'code',
        sample: css(
          `
          /* Escrito para o formulário de contato... */
          input { border: 2px solid #2563eb; }
          label { display: block; font-weight: 700; }
          `,
        ),
        explanation: [
          'Regras com seletores de tipo atingem **todos** os elementos daquele tipo, inclusive caixas de seleção, campos de busca e componentes criados depois por outras pessoas.',
          'Estilos de base para elementos são legítimos, mas devem ser poucos, intencionais e ficar em um lugar próprio (aula 2.5). Estilos de um componente não devem vazar para fora dele.',
        ],
      },
      { type: 'heading', text: 'Sintoma 4: código morto e números mágicos' },
      {
        type: 'list',
        items: [
          '**Código morto**: regras de páginas e componentes que não existem mais. Ninguém as apaga porque ninguém tem certeza de que não são usadas.',
          '**Números mágicos**: valores como `top: 37px` ou `margin-left: -3px`, ajustados até "ficar certo" em uma situação específica. Eles quebram quando o conteúdo, a fonte ou o tamanho da tela mudam.',
          '**Valores soltos**: dezenas de cores e espaçamentos parecidos, mas diferentes, que os tokens do módulo 1 resolveriam.',
        ],
      },
      { type: 'heading', text: 'Medindo em vez de opinar' },
      {
        type: 'paragraph',
        text: 'Um diagnóstico convincente usa números, que também permitem comparar o antes e o depois da refatoração. Algumas medidas simples: o número de regras e de seletores, quantos seletores usam id, quantas declarações usam `!important`, a maior especificidade encontrada e a porcentagem de CSS não usada em uma página.',
      },
      {
        type: 'list',
        items: [
          '**Coverage (Cobertura)**: no Chrome DevTools, abra o menu de comandos (`Ctrl + Shift + P`), digite "Coverage" e recarregue a página. O painel mostra, para cada arquivo, quantos bytes foram usados, e marca as regras não usadas.',
          'A cobertura mede **uma página em um estado**. Uma regra não usada na página inicial pode ser usada em um modal, em outra rota ou no tema escuro. Antes de apagar, percorra os estados relevantes ou procure o nome da classe no código.',
          'Buscas de texto no projeto (`.cartao-antigo`) confirmam se uma classe ainda aparece no HTML ou no JavaScript.',
        ],
      },
      {
        type: 'example',
        title: 'Um pequeno medidor de folha de estilos',
        text: 'Cole no laboratório (HTML). O script percorre as regras da página e conta os sinais de problema.',
        sample: html(
          `
          <style>
            .botao { background: #2563eb; color: white; }
            .cabecalho .botao { background: #0f172a; }
            #pagina-promocao .cabecalho .botao { background: #2563eb; }
            .botao.botao-destaque { background: #dc2626 !important; }
            .rodape ul li a { color: #94a3b8 !important; }
            input { border: 2px solid #2563eb; }
          </style>
          <p>Folha de estilos em análise.</p>

          <script>
            const regras = [...document.styleSheets].flatMap((folha) => [...folha.cssRules]);
            const seletores = regras.flatMap((r) => (r.selectorText ? r.selectorText.split(',') : []));
            const comId = seletores.filter((s) => s.includes('#')).length;
            // Conta no texto da regra: atalhos como background se expandem em várias propriedades.
            const importantes = regras.reduce((total, r) => total + (r.cssText.match(/!important/g) ?? []).length, 0);
            const profundidade = Math.max(...seletores.map((s) => s.trim().split(/\\s+/).length));

            console.log('regras:', regras.length, '| seletores:', seletores.length);
            console.log('seletores com id:', comId);
            console.log('declarações com !important:', importantes);
            console.log('maior número de partes em um seletor:', profundidade);
          </script>
          `,
        ),
        explanation: [
          'O console mostra 6 regras, 1 seletor com id, 2 declarações com `!important` e um seletor com 4 partes (`.rodape ul li a`).',
          'O `!important` é contado no texto de cada regra, porque `getPropertyPriority` percorreria as propriedades individuais: um único `background: ... !important` vale para várias delas (cor, imagem, posição, repetição...). A contagem é simplificada: ela não calcula a especificidade completa nem lê arquivos externos. Ferramentas de análise de CSS fazem isso em projetos reais; o importante é registrar os mesmos números antes e depois da refatoração.',
        ],
      },
      {
        type: 'comparison',
        title: 'O botão do cabeçalho precisa ser escuro',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .cabecalho .botao { background: #0f172a !important; }
          `,
            ),
            comment:
              'Resolve hoje e cria dois problemas: o botão passa a depender do contexto, e o `!important` obriga a próxima exceção a usar outro `!important`.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .cabecalho .botao { background: #0f172a; }
          `,
            ),
            comment:
              'Sem `!important`, a especificidade é previsível. Mas o estilo ainda depende de onde o botão está: um botão escuro em outro lugar exigirá outra regra contextual.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .botao--escuro { --botao-fundo: var(--cor-superficie-escura); }
          `,
              'O HTML do cabeçalho usa class="botao botao--escuro".',
            ),
            comment:
              'A variação tem nome e funciona em qualquer lugar. A especificidade continua baixa (uma classe), e a cor vem de um token. Quem lê o HTML sabe por que o botão é escuro.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Diagnóstico de uma folha de estilos',
        text: 'Use o medidor do exemplo no laboratório, trocando a folha analisada por esta.',
        sample: css(
          `
          #menu ul li a { color: #334155; }
          #menu ul li a:hover { color: #2563eb !important; }
          .conteudo .cartao h2 { font-size: 22px; margin-top: -3px; }
          .cartao-promocao-natal { border: 2px solid red; }
          button { border-radius: 0 !important; }
          .modal .formulario input[type='text'] { width: 317px; }
          `,
          'legado.css',
        ),
        steps: [
          'Registre as medidas: regras, seletores com id, `!important` e maior profundidade de seletor.',
          'Classifique cada regra pelos sintomas da aula (escalada de especificidade, acoplamento, vazamento, código morto, número mágico).',
          'Ordene as correções por prioridade e justifique a ordem.',
          'Explique por que não é seguro apagar `.cartao-promocao-natal` apenas porque a página inicial não a usa.',
        ],
        expected:
          '6 regras, 2 seletores com id, 2 `!important`, maior seletor com 4 partes. Acoplamento: `#menu ul li a`, `.conteudo .cartao h2` e `.modal .formulario input`; vazamento: `button { ... !important }`, que atinge todos os botões e não pode ser sobrescrito sem outro `!important`; números mágicos: `-3px` e `317px`; possível código morto: a promoção de Natal. Uma priorização razoável começa pelo `!important` global em `button` (maior alcance) e pelas regras com id. A classe da promoção pode ser usada em outra página ou em uma campanha sazonal: confirme com uma busca no projeto e na cobertura de outras rotas.',
        hint: 'Pergunte, para cada regra: "se eu mudar o HTML ou mover o componente, o estilo continua correto?"',
      },
    ],
    mistakes: [
      {
        title: 'Resolver conflitos aumentando a especificidade',
        description:
          'Cada vitória pela força exige uma regra ainda mais forte na próxima vez. Elimine o conflito na origem, com classes próprias e camadas (aula 2.4).',
      },
      {
        title: 'Apagar regras só pela cobertura de uma página',
        description:
          'A cobertura mede um estado de uma página. Percorra os outros estados e procure o seletor no código antes de remover.',
      },
      {
        title: 'Refatorar sem medir',
        description:
          'Sem números antes e depois, não há como mostrar que a refatoração reduziu o problema, nem perceber se ela criou outro.',
      },
    ],
    reflection: [
      {
        question: 'Por que o `!important` tende a se multiplicar em um projeto?',
        answer:
          'Porque a única forma de vencer uma declaração com `!important` é outra com `!important` e especificidade igual ou maior. Cada uso obriga o próximo conflito naquela propriedade a fazer o mesmo, e o mecanismo, criado para exceções, vira regra.',
      },
      {
        question: 'Qual é a relação entre seletores longos e acoplamento?',
        answer:
          'Cada parte do seletor é uma suposição sobre o HTML: que o elemento está dentro de certo ancestral, com certa estrutura. Quanto mais partes, mais suposições, e mais mudanças no HTML quebram o estilo.',
      },
    ],
    summary: [
      'O CSS compartilha um espaço global; sem estratégia, conflitos são resolvidos pela força.',
      'Sintomas: escalada de especificidade, `!important`, acoplamento ao contexto, vazamentos, código morto e números mágicos.',
      'Medidas simples tornam o diagnóstico objetivo e comparável.',
      'A cobertura do DevTools ajuda a achar código morto, mas mede só os estados visitados.',
    ],
    glossary: [
      {
        term: 'Especificidade',
        definition:
          'Peso de um seletor, contado em ids, classes e tipos, usado para resolver conflitos.',
      },
      {
        term: 'Acoplamento ao contexto',
        definition: 'Dependência do estilo de um componente em relação ao lugar onde ele está.',
      },
      {
        term: 'Código morto',
        definition: 'Regras que não se aplicam a nenhum elemento existente.',
      },
      {
        term: 'Número mágico',
        definition:
          'Valor ajustado por tentativa para um caso específico, sem relação com o sistema.',
      },
    ],
    nextStep:
      'A próxima aula apresenta a metodologia BEM, uma convenção de nomes que ataca o acoplamento e a escalada de especificidade.',
    selfCheck: [
      {
        question: 'Qual é a especificidade de `#menu .item a`?',
        answer: '(1,1,1): um id, uma classe e um tipo.',
      },
      {
        question: 'O que o painel Coverage mostra?',
        answer:
          'Quanto de cada arquivo de CSS e JavaScript foi usado na página, marcando as regras não usadas.',
      },
      {
        question: 'Por que `.rodape ul li a` é frágil?',
        answer: 'Porque depende da estrutura exata do HTML do rodapé.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Organizing your CSS',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Organizing`,
      },
      {
        title: 'Specificity',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Cascade/Specificity`,
      },
      {
        title: 'Coverage: Find unused JavaScript and CSS',
        source: 'Chrome for Developers (em inglês)',
        url: 'https://developer.chrome.com/docs/devtools/coverage',
      },
    ],
  },

  'metodologia-bem': {
    introduction: [
      'No CSS Intermediário (aula 5.3) você usou uma convenção "inspirada no BEM": `bloco__parte` e `bloco--variacao`. Nesta aula você vai conhecer a metodologia completa, as regras que a tornam eficaz contra os problemas da aula anterior e os casos em que ela gera dúvida: quando algo é um elemento ou um novo bloco, como representar estados e como combinar componentes.',
      'BEM significa **Block, Element, Modifier** (bloco, elemento e modificador). A MDN a descreve como uma convenção muito usada em projetos grandes, e é provável que você a encontre em código de outras equipes, mesmo sem que ninguém explique por que o CSS foi escrito assim.',
    ],
    objectives: [
      'Aplicar a convenção BEM a componentes, nomeando blocos, elementos e modificadores',
      'Decidir, em casos ambíguos, se uma parte é um elemento do bloco ou um novo bloco',
      'Analisar nomes e seletores, encontrando violações como elementos de elementos e modificadores isolados',
      'Avaliar BEM em comparação com classes utilitárias para um projeto dado',
    ],
    priorKnowledge: [
      'Problemas de escala em CSS (aula 2.1).',
      'Componentes reutilizáveis com base e variações (CSS Intermediário, aula 5.3).',
      'Estados ARIA, como `aria-expanded` (HTML Avançado, módulo 1, recomendado).',
    ],
    body: [
      { type: 'heading', text: 'Bloco, elemento e modificador' },
      {
        type: 'code',
        sample: html(
          `
          <article class="cartao cartao--destaque">
            <img class="cartao__imagem" src="capa.jpg" alt="">
            <h3 class="cartao__titulo">Curso de CSS</h3>
            <p class="cartao__resumo">Do básico ao avançado.</p>
            <a class="cartao__acao cartao__acao--secundaria" href="/css">Ver detalhes</a>
          </article>
          `,
        ),
        explanation: [
          '**Bloco** (`cartao`): um componente independente, que faz sentido sozinho e pode ser colocado em qualquer lugar.',
          '**Elemento** (`cartao__titulo`): uma parte do bloco, que não tem sentido fora dele. O nome junta bloco e elemento com dois sublinhados.',
          '**Modificador** (`cartao--destaque`, `cartao__acao--secundaria`): uma variação de aparência ou comportamento, com dois hífens. Ele sempre acompanha a classe base: `class="cartao cartao--destaque"`.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          .cartao { display: grid; gap: var(--espaco-2); padding: var(--espaco-4); }
          .cartao--destaque { border: 2px solid var(--cor-acao); }
          .cartao__titulo { font-size: 1.25rem; }
          .cartao__acao { color: var(--cor-acao); }
          .cartao__acao--secundaria { color: var(--cor-texto-secundario); }
          `,
        ),
        explanation: [
          'Todos os seletores têm **uma única classe**, com especificidade (0,1,0). Não há escalada: em um conflito, vence a regra que vem depois, e a ordem é controlada pela organização dos arquivos.',
          'Nenhum seletor depende de tags ou de ancestrais: trocar `<h3>` por `<h2>` não muda o estilo, e o cartão funciona em qualquer parte da página.',
          'O nome da classe documenta a relação: lendo `cartao__acao`, você sabe onde encontrar a regra e a que componente ela pertence.',
        ],
      },
      { type: 'heading', text: 'Regras que costumam ser quebradas' },
      {
        type: 'list',
        items: [
          '**Não existe elemento de elemento.** Um link dentro do resumo é `cartao__link`, e não `cartao__resumo__link`. O nome reflete o pertencimento ao bloco, e não a árvore do HTML, que pode mudar.',
          '**Modificador não vive sozinho.** `class="cartao--destaque"` sem `cartao` perde todos os estilos base.',
          '**Evite seletores aninhados.** `.cartao .cartao__titulo` volta a criar acoplamento e aumenta a especificidade sem necessidade.',
          '**Uma exceção aceitável**: um modificador de bloco que altera elementos, como `.cartao--compacto .cartao__imagem { display: none; }`. Mesmo nesse caso, prefira um modificador que troque variáveis (aula 1.1).',
        ],
      },
      { type: 'heading', text: 'Elemento ou novo bloco?' },
      {
        type: 'paragraph',
        text: 'A dúvida mais comum: um botão dentro do cartão é `cartao__botao` ou o bloco `botao`? Pergunte se a parte **faz sentido fora do bloco**. O botão é usado em formulários, modais e cabeçalhos: é um bloco próprio. O título do cartão só existe no cartão: é um elemento. Quando um bloco precisa de ajustes por estar dentro de outro, use um **mix**: o mesmo elemento recebe a classe do seu bloco e a de elemento do bloco externo.',
      },
      {
        type: 'code',
        sample: html(
          `
          <article class="cartao">
            ...
            <button class="botao botao--pequeno cartao__acao">Inscrever-se</button>
          </article>
          `,
        ),
        explanation: [
          '`botao` e `botao--pequeno` trazem a aparência do botão; `cartao__acao` cuida só da posição dentro do cartão (por exemplo, `justify-self: end`).',
          'Cada bloco continua responsável por si: o cartão não muda as cores do botão, e o botão não sabe que está em um cartão.',
        ],
      },
      { type: 'heading', text: 'Estados: modificadores ou atributos ARIA' },
      {
        type: 'code',
        sample: css(
          `
          /* Estado como modificador: o JavaScript precisa trocar a classe */
          .menu__painel--aberto { display: block; }

          /* Estado lido do atributo que já comunica o estado à acessibilidade */
          .menu__botao[aria-expanded='true'] + .menu__painel { display: block; }
          .menu__item[aria-current='page'] { font-weight: 700; }
          `,
        ),
        explanation: [
          'Muitos estados já existem como atributos ARIA ou nativos: `aria-expanded`, `aria-current`, `aria-pressed`, `:disabled`, `:checked`, `[open]`.',
          'Estilizar a partir desses atributos garante que a aparência e o que o leitor de tela anuncia nunca fiquem dessincronizados: o script atualiza um único lugar.',
          'Modificadores continuam adequados para variações de aparência que não são estados, como `botao--perigo`.',
        ],
      },
      { type: 'heading', text: 'BEM e classes utilitárias' },
      {
        type: 'paragraph',
        text: 'Uma alternativa popular são as **classes utilitárias**, cada uma com uma única declaração (`.p-4`, `.texto-centro`, `.flex`), combinadas no HTML. Elas evitam escrever CSS novo e mantêm a folha pequena, mas transferem as decisões para o HTML, que fica longo e repete combinações. BEM concentra as decisões no CSS e mantém o HTML descritivo. Muitos projetos combinam os dois: componentes em BEM e alguns utilitários de espaçamento e layout, aplicados por último.',
      },
      {
        type: 'example',
        title: 'Menu com estado vindo do ARIA',
        text: 'Cole no laboratório (HTML). O botão alterna apenas `aria-expanded`; o CSS mostra ou esconde o painel a partir dele.',
        sample: html(
          `
          <style>
            .menu__botao { padding: 8px 12px; }
            .menu__painel { display: none; margin-top: 8px; padding: 8px; border: 1px solid #94a3b8; }
            .menu__botao[aria-expanded='true'] + .menu__painel { display: block; }
            .menu__item[aria-current='page'] { font-weight: 700; }
          </style>
          <nav class="menu" aria-label="Cursos">
            <button class="menu__botao" type="button" aria-expanded="false" aria-controls="painel">Cursos</button>
            <ul class="menu__painel" id="painel">
              <li><a class="menu__item" href="#html">HTML</a></li>
              <li><a class="menu__item" href="#css" aria-current="page">CSS</a></li>
            </ul>
          </nav>

          <script>
            const botao = document.querySelector('.menu__botao');
            const painel = document.querySelector('.menu__painel');
            const mostrar = () => console.log('aria-expanded =', botao.getAttribute('aria-expanded'), '| painel:', getComputedStyle(painel).display);
            mostrar();
            botao.addEventListener('click', () => {
              const aberto = botao.getAttribute('aria-expanded') === 'true';
              botao.setAttribute('aria-expanded', String(!aberto));
              mostrar();
            });
          </script>
          `,
        ),
        explanation: [
          'O console mostra `false | painel: none` e, após o clique, `true | painel: block`.',
          'Não há classe de estado para esquecer de atualizar: se o atributo estiver errado, a interface também estará, e o erro aparece no teste visual.',
        ],
      },
      {
        type: 'comparison',
        title: 'Nomeando o cartão de um curso',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .lista-cursos .cartao h3 { font-size: 1.25rem; }
            .lista-cursos .cartao .botao.grande { padding: 16px; }
            .destaque { border: 2px solid #2563eb; }
          `,
            ),
            comment:
              'O estilo depende da lista e da tag `h3`; `.botao.grande` só funciona combinado; `.destaque` é um nome genérico que pode colidir com qualquer outra regra do projeto.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .cartao-titulo { font-size: 1.25rem; }
            .cartao-botao-grande { padding: 16px; }
            .cartao-destaque { border: 2px solid #2563eb; }
          `,
            ),
            comment:
              'Classes próprias, sem contexto e com especificidade baixa. Mas os nomes não distinguem parte de variação: `cartao-destaque` é um elemento chamado "destaque" ou um cartão destacado? E o botão foi copiado para dentro do cartão.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            .cartao__titulo { font-size: 1.25rem; }
            .cartao--destaque { border: 2px solid var(--cor-acao); }
            .cartao__acao { justify-self: end; }
            /* HTML: <button class="botao botao--grande cartao__acao"> */
          `,
            ),
            comment:
              'A sintaxe diferencia elemento (`__`) de modificador (`--`). O botão continua sendo o bloco `botao`, com o seu próprio modificador, e o cartão só cuida da posição, por meio de um mix.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Convertendo um componente para BEM',
        sample: html(
          `
          <div class="perfil grande">
            <img class="foto" src="avatar.png" alt="Ana Souza">
            <div class="info">
              <h2>Ana Souza</h2>
              <p class="info-cargo">Desenvolvedora</p>
              <a class="perfil info link" href="/ana">Ver perfil</a>
            </div>
            <span class="ativo">Online</span>
          </div>
          `,
        ),
        steps: [
          'Identifique o bloco, os elementos e os modificadores do componente.',
          'Reescreva o HTML com classes BEM, sem criar elementos de elementos.',
          'Escreva o CSS com seletores de uma única classe.',
          'Decida se "Online" deve ser um modificador do bloco, um elemento ou um atributo de estado, e justifique.',
        ],
        expected:
          'Bloco `perfil`, com o modificador `perfil--grande`; elementos `perfil__foto`, `perfil__info`, `perfil__nome`, `perfil__cargo` e `perfil__link` (e não `perfil__info__link`). O link usava a classe do bloco por engano. "Online" pode ser o elemento `perfil__status`, com o modificador `perfil__status--ativo`, ou um texto cujo estado vem de um atributo de dados; o importante é a justificativa, e o texto visível "Online" garante que o estado não depende só da cor.',
        hint: 'O nome de um elemento descreve o seu papel no bloco, e não a tag nem a posição na árvore.',
      },
    ],
    mistakes: [
      {
        title: 'Elementos de elementos',
        description:
          '`bloco__a__b` copia a árvore do HTML para o nome e quebra quando ela muda. Use `bloco__b`.',
      },
      {
        title: 'Modificador sem a classe base',
        description:
          '`class="botao--perigo"` não recebe os estilos de `.botao`. O modificador sempre acompanha a classe que modifica.',
      },
      {
        title: 'Transformar tudo em elemento',
        description:
          'Um botão ou um campo usados em vários lugares são blocos. Copiar seus estilos para `cartao__botao` duplica código; use um mix.',
      },
      {
        title: 'Estados duplicados em classe e atributo',
        description:
          'Manter `is-aberto` e `aria-expanded` juntos cria duas fontes de verdade. Quando o estado já existe em um atributo, estilize a partir dele.',
      },
    ],
    reflection: [
      {
        question: 'Como a convenção BEM reduz a escalada de especificidade?',
        answer:
          'Ao usar uma única classe por seletor, todas as regras têm a mesma especificidade. Conflitos passam a ser resolvidos pela ordem das regras, que é controlada pela organização do projeto, e não por seletores cada vez mais fortes.',
      },
      {
        question: 'Por que estilizar estados a partir de atributos ARIA é mais robusto?',
        answer:
          'Porque o mesmo atributo informa o estado à tecnologia assistiva e ao CSS. Não há como a interface mostrar o menu aberto enquanto o leitor de tela anuncia "recolhido", algo possível quando a classe visual e o atributo são atualizados separadamente.',
      },
    ],
    summary: [
      'BEM nomeia blocos (`bloco`), elementos (`bloco__elemento`) e modificadores (`bloco--modificador`).',
      'Seletores de uma única classe mantêm a especificidade baixa e uniforme.',
      'Não há elementos de elementos; modificadores sempre acompanham a classe base.',
      'Partes reutilizáveis são blocos próprios, combinados por mix.',
      'Estados que já existem em atributos ARIA ou nativos devem ser estilizados a partir deles.',
    ],
    glossary: [
      {
        term: 'Bloco',
        definition: 'Componente independente e reutilizável, como `cartao` ou `menu`.',
      },
      {
        term: 'Elemento',
        definition: 'Parte de um bloco que não tem sentido fora dele, como `cartao__titulo`.',
      },
      {
        term: 'Modificador',
        definition: 'Variação de um bloco ou elemento, como `cartao--destaque`.',
      },
      {
        term: 'Mix',
        definition: 'Elemento HTML com classes de mais de um bloco, como `botao cartao__acao`.',
      },
      {
        term: 'Classe utilitária',
        definition: 'Classe com uma única responsabilidade de estilo, combinada no HTML.',
      },
    ],
    nextStep:
      'Com nomes previsíveis, o próximo passo é organizar as regras em arquivos e decidir a ordem em que são carregadas.',
    selfCheck: [
      {
        question: 'Qual é o nome BEM de um ícone dentro do elemento `menu__item`?',
        answer: '`menu__icone`, ligado ao bloco, e não `menu__item__icone`.',
      },
      {
        question: 'Qual é a especificidade de `.cartao__titulo`?',
        answer: '(0,1,0), uma única classe.',
      },
      {
        question: 'O que é um mix em BEM?',
        answer: 'Um elemento com classes de blocos diferentes, como `botao cartao__acao`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Organizing your CSS (seção BEM)',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Organizing`,
      },
      {
        title: 'Specificity',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Cascade/Specificity`,
      },
      {
        title: 'aria-expanded',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded`,
      },
    ],
  },

  'organizacao-de-arquivos-de-estilo': {
    introduction: [
      'No CSS Básico (aula 5.5) a organização era interna a um arquivo: agrupar regras por seção e manter uma ordem consistente. Em um projeto com dezenas de componentes, um arquivo único com milhares de linhas fica difícil de navegar, provoca conflitos quando várias pessoas o editam e esconde a ordem em que as regras precisam aparecer.',
      'Nesta aula você vai planejar a estrutura de arquivos de estilo de um projeto médio, decidir como os arquivos chegam ao navegador e definir a ordem entre eles, preparando o uso das camadas da próxima aula.',
    ],
    objectives: [
      'Planejar a estrutura de pastas e arquivos de estilo de um projeto médio',
      'Justificar a ordem de carregamento dos grupos de estilos, do mais genérico ao mais específico',
      'Avaliar formas de entregar vários arquivos: vários `<link>`, `@import` e junção na etapa de build',
      'Analisar a organização de estilos de um projeto real, como o próprio DevMaster',
    ],
    priorKnowledge: [
      'Organização e boas práticas de CSS (CSS Básico, aula 5.5).',
      'Metodologia BEM (aula 2.2) e design tokens (aula 1.3).',
      'Carregamento e prioridade de recursos (HTML Avançado, módulo 2, recomendado).',
    ],
    body: [
      { type: 'heading', text: 'Do genérico ao específico' },
      {
        type: 'paragraph',
        text: 'A organização mais comum agrupa os estilos por **alcance**: primeiro o que afeta tudo e quase nunca muda, por último o que afeta pouco e precisa vencer conflitos. Essa ordem acompanha a cascata: regras posteriores vencem empates, então as exceções intencionais (utilitários) ficam no fim.',
      },
      {
        type: 'code',
        sample: text(
          `
          estilos/
          ├── tokens.css          primitivos e semânticos (módulo 1); só variáveis
          ├── reset.css           ajustes mínimos de elementos (aula 2.5)
          ├── base.css            tipografia e elementos HTML sem classe
          ├── layout/
          │   ├── pagina.css      estrutura geral, cabeçalho, rodapé
          │   └── grade.css
          ├── componentes/
          │   ├── botao.css       um bloco BEM por arquivo
          │   ├── cartao.css
          │   └── menu.css
          ├── utilitarios.css     exceções de uma declaração (.visualmente-oculto)
          └── principal.css       ponto de entrada: define a ordem
          `,
          'Estrutura de um projeto médio',
        ),
        explanation: [
          '**Tokens** vêm primeiro e não geram estilos: só declaram variáveis usadas por todo o resto.',
          '**Reset** e **base** estilizam elementos pelo tipo (`body`, `a`, `h1`), com especificidade baixa.',
          '**Layout** cuida da estrutura da página; **componentes** contêm um bloco BEM por arquivo, com o mesmo nome da classe. Quem procura `.cartao__titulo` sabe que está em `componentes/cartao.css`.',
          '**Utilitários** vêm por último, porque existem justamente para ajustar casos pontuais.',
        ],
      },
      { type: 'heading', text: 'Como os arquivos chegam ao navegador' },
      {
        type: 'list',
        items: [
          '**Vários `<link>` no HTML**: o navegador descobre todos de uma vez, ao ler o `<head>`, e pode baixá-los em paralelo. A ordem dos `<link>` define a ordem na cascata. Cada arquivo é uma requisição.',
          '**`@import` dentro de um CSS**: o arquivo importado só é descoberto depois que o arquivo que o importa foi baixado e lido. Imports encadeados (`principal.css` importa `componentes.css`, que importa `botao.css`) formam uma cadeia de requisições sequenciais, que atrasa a renderização. A documentação do Lighthouse chama isso de cadeias de requisições críticas.',
          '**Junção no build**: ferramentas de build (como as usadas pelo Angular, Vite e outras) leem os imports na hora de gerar o projeto e entregam um único arquivo (ou poucos), minificado. Você organiza em muitos arquivos, e o navegador recebe poucos.',
        ],
      },
      {
        type: 'code',
        sample: css(
          `
          /* principal.css: ponto de entrada processado pelo build */
          @import url('tokens.css');
          @import url('reset.css');
          @import url('base.css');
          @import url('layout/pagina.css');
          @import url('componentes/botao.css');
          @import url('componentes/cartao.css');
          @import url('utilitarios.css');
          `,
          'principal.css',
        ),
        explanation: [
          'A MDN lembra que `@import` deve aparecer no início da folha, antes de qualquer outra regra (exceto `@charset` e declarações de `@layer`); fora dessa posição, ele é ignorado.',
          'A lista de imports documenta a ordem da cascata em um único lugar.',
          'Sem um build que junte os arquivos, prefira vários `<link>` no HTML, que são descobertos em paralelo.',
        ],
      },
      { type: 'heading', text: 'Estilos junto do componente' },
      {
        type: 'paragraph',
        text: 'Frameworks como o Angular permitem que cada componente tenha o seu próprio arquivo de estilos, carregado junto com ele e, por padrão, isolado: as regras não vazam para outros componentes. Nesse modelo, a estrutura global fica pequena (tokens, reset, base e alguns padrões compartilhados), e os estilos de cada bloco ficam na pasta do componente.',
      },
      {
        type: 'example',
        title: 'Estudo de caso: os estilos do DevMaster',
        text: 'O DevMaster é um projeto Angular. A pasta `src/styles/` contém os estilos globais, divididos por responsabilidade, e cada componente tem o seu próprio arquivo `.scss`.',
        sample: text(
          `
          src/styles.scss              ponto de entrada global
          src/styles/_tokens.scss      cores (ligadas às variáveis do tema), tipografia, espaços
          src/styles/_mixins.scss      padrões reutilizáveis do Sass
          src/styles/_base.scss        elementos HTML e estilos gerais
          src/styles/_layout.scss      estrutura da página
          src/styles/_buttons.scss     botões compartilhados por toda a aplicação
          src/app/.../*.component.scss estilos de cada componente, isolados pelo Angular
          `,
          'Estrutura simplificada do repositório do DevMaster',
        ),
        explanation: [
          'O prefixo `_` indica um arquivo parcial do Sass, que só existe para ser importado; ele não gera um CSS próprio.',
          'Os botões ficam globais porque são usados em todas as páginas; componentes específicos, como o laboratório, guardam os seus estilos junto do código.',
          'O build do Angular junta tudo: o navegador recebe um arquivo de estilos globais e os estilos de cada componente, sem cadeias de `@import`.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'O laboratório do DevMaster trabalha com um único arquivo de CSS por exercício, e a sua política de segurança impede carregar folhas de estilo externas. A prática desta aula é feita no seu computador, com uma pasta de projeto aberta no editor e o HTML aberto no navegador.',
      },
      {
        type: 'comparison',
        title: 'Entregando os estilos de um projeto com 30 componentes',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            /* estilos.css, 4 000 linhas */
            /* ... cabeçalho ... cartões ... formulário de contato ... */
            /* ... promoção de Natal (2023?) ... correções urgentes ... */
          `,
            ),
            comment:
              'Tudo em um arquivo, sem ordem clara: difícil de navegar, com conflitos frequentes de edição entre pessoas da equipe e código morto escondido no meio.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            /* principal.css, carregado diretamente pelo navegador */
            @import url('base.css');
            @import url('componentes.css'); /* que importa cada componente */
          `,
            ),
            comment:
              'Os arquivos estão separados e a ordem está documentada. Mas, sem build, os imports encadeados viram requisições sequenciais, e a página demora mais para aparecer.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            /* principal.css, processado pelo build: gera um único arquivo */
            @import url('tokens.css');
            @import url('reset.css');
            @import url('base.css');
            @import url('componentes/botao.css');
            /* ... */
            @import url('utilitarios.css');
          `,
            ),
            comment:
              'Organização em muitos arquivos para quem escreve, e um único arquivo para o navegador. A ordem do genérico ao específico fica em um só lugar, e a próxima aula a reforça com `@layer`.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reorganizando um projeto (no seu computador)',
        text: 'Use um projeto seu ou crie uma pasta com um `index.html` e um CSS de pelo menos três componentes.',
        steps: [
          'Crie a estrutura de pastas da aula e distribua as regras existentes, um componente por arquivo.',
          'Crie o `principal.css` com os imports na ordem do genérico ao específico.',
          'Abra a página no navegador e, na aba Network (Rede) do DevTools, observe a ordem e o momento em que cada arquivo é baixado.',
          'Troque os imports por vários `<link>` no HTML e compare a linha do tempo das requisições.',
        ],
        expected:
          'Com `@import`, o painel Network mostra o `principal.css` primeiro e os importados só depois dele. Com vários `<link>`, os arquivos começam a ser baixados quase ao mesmo tempo. A aparência da página deve ser idêntica nas duas versões; se mudar, a ordem dos arquivos não foi preservada.',
        hint: 'Para enxergar melhor a diferença, ative a simulação de rede lenta (por exemplo, "Slow 4G") no painel Network.',
      },
    ],
    mistakes: [
      {
        title: '`@import` fora do início do arquivo',
        description:
          'Ele é ignorado sem aviso visível. Coloque os imports antes de qualquer regra.',
      },
      {
        title: 'Cadeias de `@import` em produção sem build',
        description:
          'Cada nível da cadeia só começa a baixar depois do anterior. Junte os arquivos no build ou use vários `<link>`.',
      },
      {
        title: 'Organizar por página em vez de por componente',
        description:
          'Arquivos como `pagina-inicial.css` acabam repetindo os mesmos componentes com pequenas diferenças. Organize pelos blocos reutilizáveis.',
      },
    ],
    reflection: [
      {
        question: 'Por que os utilitários ficam no fim da ordem de carregamento?',
        answer:
          'Porque são exceções intencionais, que devem vencer os estilos dos componentes em caso de empate de especificidade. Na cascata, a regra que vem depois vence o empate.',
      },
      {
        question: 'Organizar em muitos arquivos deixa o site mais lento?',
        answer:
          'Não necessariamente. O que importa é como os arquivos são entregues. Com um build que os junta, o navegador recebe um arquivo só. A lentidão vem de cadeias de `@import` processadas pelo navegador, e não da organização em si.',
      },
    ],
    summary: [
      'Organize os estilos do mais genérico ao mais específico: tokens, reset, base, layout, componentes e utilitários.',
      'Um bloco BEM por arquivo facilita encontrar e remover regras.',
      '`@import` deve vir no início da folha e, sem build, cria requisições sequenciais.',
      'Ferramentas de build juntam os arquivos: muitos para quem escreve, poucos para o navegador.',
    ],
    glossary: [
      {
        term: 'Ponto de entrada',
        definition: 'Arquivo que reúne os demais na ordem correta, como `principal.css`.',
      },
      {
        term: 'Cadeia de requisições críticas',
        definition:
          'Sequência de recursos que só são descobertos depois de outros, atrasando a renderização.',
      },
      {
        term: 'Build',
        definition: 'Etapa que transforma o código do projeto nos arquivos entregues ao navegador.',
      },
      {
        term: 'Arquivo parcial',
        definition: 'No Sass, arquivo com prefixo `_` que só existe para ser importado.',
      },
    ],
    nextStep:
      'A ordem dos arquivos ainda depende de disciplina: um import fora do lugar muda o resultado. A próxima aula mostra como as camadas de cascata tornam essa ordem explícita.',
    selfCheck: [
      {
        question: 'Onde um `@import` precisa estar para funcionar?',
        answer:
          'No início da folha, antes de qualquer regra (exceto `@charset` e declarações de `@layer`).',
      },
      {
        question: 'Por que vários `<link>` podem ser mais rápidos do que `@import` encadeados?',
        answer:
          'Porque o navegador descobre todos os `<link>` ao ler o HTML e baixa os arquivos em paralelo.',
      },
      {
        question: 'Qual grupo de estilos fica por último na ordem?',
        answer: 'Os utilitários.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '@import',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@import`,
      },
      {
        title: 'Organizing your CSS',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Organizing`,
      },
      {
        title: 'Avoid chaining critical requests',
        source: 'Chrome for Developers, Lighthouse (em inglês)',
        url: 'https://developer.chrome.com/docs/lighthouse/performance/critical-request-chains',
      },
    ],
  },

  'camadas-de-cascata-com-layer': {
    introduction: [
      'Nas aulas anteriores, a ordem entre grupos de estilos dependia de convenção: uma classe de componente vence um estilo de base porque tem mais especificidade, e um utilitário vence um componente porque vem depois. Basta um seletor mais forte no lugar errado, ou um arquivo de terceiros com regras complexas, para que a convenção falhe.',
      'As **camadas de cascata** (`@layer`) tornam essa ordem parte da própria linguagem: você declara as camadas e a ordem entre elas, e uma camada posterior vence uma anterior **independentemente da especificidade**. Nesta aula você vai prever o resultado de conflitos com camadas, inclusive com `!important`, e organizar um projeto e uma biblioteca de terceiros em camadas.',
    ],
    objectives: [
      'Prever o resultado de conflitos entre camadas, especificidade, ordem e `!important`',
      'Organizar uma folha de estilos em camadas declaradas explicitamente',
      'Planejar a integração de CSS de terceiros em uma camada, sem `!important`',
      'Aplicar `revert-layer` para desfazer uma declaração e voltar ao valor da camada anterior',
    ],
    priorKnowledge: [
      'Cascata e especificidade (CSS Básico, aula 2.4).',
      'Organização de arquivos de estilo (aula 2.3).',
      'Problemas de escala, em especial a escalada de especificidade (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'Onde as camadas entram na cascata' },
      {
        type: 'paragraph',
        text: 'Quando várias declarações disputam a mesma propriedade, a cascata compara critérios em ordem, e só passa ao próximo em caso de empate: primeiro a origem e a importância (estilos do navegador, do usuário e do autor, e se há `!important`); depois as **camadas**; só então a **especificidade**; por fim, a **ordem** em que as regras aparecem. Como as camadas vêm antes da especificidade, um seletor fraco em uma camada posterior vence um seletor forte em uma camada anterior.',
      },
      {
        type: 'code',
        sample: css(
          `
          @layer reset, base, componentes, utilitarios;

          @layer componentes {
            #promocao .botao.grande { background: #dc2626; } /* especificidade (1,2,0) */
          }

          @layer utilitarios {
            .fundo-neutro { background: #e2e8f0; } /* especificidade (0,1,0) */
          }
          `,
        ),
        explanation: [
          'A primeira linha **declara a ordem** das camadas. Fica no início do arquivo e é o único lugar que precisa ser consultado para saber quem vence.',
          'Um botão com as classes `botao grande fundo-neutro` dentro de `#promocao` fica cinza: `utilitarios` foi declarada depois de `componentes`, e isso é decidido antes de comparar especificidades.',
          'Um bloco `@layer nome { }` pode aparecer várias vezes, em arquivos diferentes: as regras se juntam na mesma camada, na posição definida pela declaração inicial.',
        ],
      },
      { type: 'heading', text: 'Estilos fora de camadas' },
      {
        type: 'paragraph',
        text: 'Regras que não estão em nenhuma camada formam, para a cascata, uma camada implícita **depois de todas as outras**. Por isso, um estilo fora de camada vence qualquer estilo em camada, mesmo com especificidade menor. Isso é útil para uma migração gradual: o código antigo continua fora de camadas e vence, enquanto o novo é organizado em camadas. Mas também surpreende: uma regra esquecida fora das camadas passa a ganhar de tudo.',
      },
      { type: 'heading', text: '`!important` inverte a ordem' },
      {
        type: 'code',
        sample: css(
          `
          @layer base, componentes;

          @layer base {
            :focus-visible { outline: 3px solid #2563eb !important; }
          }

          @layer componentes {
            .botao:focus-visible { outline: none !important; }
          }
          `,
        ),
        explanation: [
          'Para declarações normais, a camada posterior vence. Para declarações com `!important`, a ordem se **inverte**: vence a camada **anterior**. Aqui, o contorno de foco da camada `base` prevalece.',
          'Também se inverte a relação com estilos fora de camadas: um `!important` em uma camada vence um `!important` fora de camadas.',
          'Essa inversão permite que camadas de base protejam decisões essenciais, como o indicador de foco (critério 2.4.7 da WCAG), contra componentes que tentem removê-las.',
        ],
      },
      { type: 'heading', text: 'Camadas para CSS de terceiros' },
      {
        type: 'code',
        sample: css(
          `
          @layer terceiros, base, componentes, utilitarios;

          @import url('biblioteca-de-calendario.css') layer(terceiros);
          `,
        ),
        explanation: [
          '`@import ... layer(nome)` coloca todas as regras do arquivo importado em uma camada. Como `terceiros` foi declarada primeiro, qualquer regra sua vence as da biblioteca, por mais específicos que sejam os seletores dela.',
          'Sem camadas, a solução comum era escrever seletores ainda mais fortes, ou `!important`, para vencer a biblioteca: a escalada da aula 2.1.',
        ],
      },
      { type: 'heading', text: 'Subcamadas e `revert-layer`' },
      {
        type: 'code',
        sample: css(
          `
          @layer componentes {
            @layer botao, cartao;
          }
          @layer componentes.botao {
            .botao { padding: 12px 20px; }
          }

          @layer componentes {
            .cartao a { color: var(--cor-acao); }
            .cartao a.neutro { color: revert-layer; }
          }
          `,
        ),
        explanation: [
          'Camadas podem ser aninhadas e referenciadas com ponto: `componentes.botao`. A ordem entre as subcamadas vale dentro da camada mãe.',
          '`revert-layer` desfaz a declaração na camada atual: a propriedade volta ao valor que teria vindo das camadas anteriores, por exemplo a cor de link definida em `base`.',
          'Segundo o Baseline, as camadas de cascata são amplamente disponíveis desde setembro de 2024 (consulta em 09/12/2026).',
        ],
      },
      {
        type: 'example',
        title: 'Prevendo os vencedores',
        text: 'Cole no laboratório (HTML). Antes de executar, escreva a cor que você espera em cada caso.',
        sample: html(
          `
          <style>
            @layer base, componentes, utilitarios;
            @layer componentes { #t1.botao.grande { color: rgb(200, 0, 0); } }
            @layer utilitarios { .azul { color: rgb(0, 0, 200); } }

            @layer base { #t2 { color: rgb(0, 150, 0) !important; } }
            @layer componentes { #t2 { color: rgb(200, 0, 0) !important; } }

            p#t3 { color: rgb(0, 0, 0) !important; }
            @layer base { #t3 { color: rgb(0, 150, 0) !important; } }

            #t4 { color: rgb(90, 90, 90); }

            @layer base { .item { color: rgb(0, 150, 0); } }
            @layer componentes { .item { color: rgb(200, 0, 0); } .item.neutro { color: revert-layer; } }
          </style>
          <p id="t1" class="botao grande azul">1. Id e duas classes em componentes x utilitário</p>
          <p id="t2">2. !important em base x !important em componentes</p>
          <p id="t3">3. !important fora de camada x !important em base</p>
          <p id="t4" class="azul">4. Regra fora de camada x utilitário</p>
          <p id="t5" class="item neutro">5. revert-layer</p>

          <script>
            for (const id of ['t1', 't2', 't3', 't4', 't5']) {
              console.log(id, getComputedStyle(document.getElementById(id)).color);
            }
          </script>
          `,
        ),
        explanation: [
          '`t1`: azul, `rgb(0, 0, 200)`. A camada `utilitarios` vence `componentes`, apesar do id.',
          '`t2`: verde. Com `!important`, vence a camada anterior (`base`).',
          '`t3`: verde. Um `!important` em camada vence um `!important` fora de camadas.',
          '`t4`: cinza, `rgb(90, 90, 90)`. Uma regra normal fora de camadas vence qualquer camada.',
          '`t5`: verde. `revert-layer` descarta o vermelho de `componentes` e usa o valor de `base`.',
        ],
      },
      {
        type: 'comparison',
        title: 'Sobrescrevendo uma biblioteca de componentes de terceiros',
        text: 'A biblioteca estiliza seus botões com `.lib-form .lib-grupo button.lib-btn` (especificidade (0,3,1)).',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            .lib-btn { background: var(--cor-acao) !important; border-radius: 8px !important; }
          `,
            ),
            comment:
              'Funciona, mas cada ajuste exige `!important`, e qualquer estado (`:hover`, `:disabled`) da biblioteca precisará de outro. A próxima atualização da biblioteca pode quebrar tudo.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            .lib-form .lib-grupo button.lib-btn.lib-btn { background: var(--cor-acao); }
          `,
            ),
            comment:
              'Sem `!important`, mas copia a estrutura interna da biblioteca e repete a classe para ganhar especificidade. Se a biblioteca mudar os seletores, o ajuste deixa de funcionar.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            @layer terceiros, base, componentes;
            @import url('biblioteca.css') layer(terceiros);

            @layer componentes {
              .lib-btn { background: var(--cor-acao); border-radius: 8px; }
            }
          `,
            ),
            comment:
              'A biblioteca fica em uma camada anterior, e um seletor de uma classe basta. A ordem da cascata está declarada em uma linha, e atualizações da biblioteca não mudam quem vence.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Organizando uma folha em camadas',
        text: 'Faça no laboratório.',
        sample: css(
          `
          a { color: #2563eb; }
          * { margin: 0; box-sizing: border-box; }
          .botao { padding: 12px 20px; background: #2563eb; color: white; }
          .texto-centro { text-align: center; }
          #rodape a { color: #94a3b8; }
          .cartao a { color: #0f172a; }
          .oculto { display: none !important; }
          `,
        ),
        steps: [
          'Declare as camadas `reset, base, componentes, utilitarios` e distribua as regras entre elas.',
          'Substitua `#rodape a` por uma classe BEM, colocando a regra na camada adequada.',
          'Decida se `.oculto` ainda precisa de `!important` depois das camadas e justifique.',
          'Preveja a cor de um link com a classe `cartao` dentro do rodapé e confira no DevTools, na aba Computed, de qual camada vem o valor.',
        ],
        expected:
          '`*` vai para `reset`; `a` para `base`; `.botao`, `.cartao a` e o novo `.rodape__link` para `componentes`; `.texto-centro` e `.oculto` para `utilitarios`. Na camada `utilitarios`, `.oculto` já vence os componentes sem `!important`; manter o `!important` só faria sentido para vencer estilos fora de camadas, e então ele venceria também as camadas posteriores a `utilitarios`. Como `.cartao a` e `.rodape__link` estão na mesma camada (`componentes`), decide a especificidade: (0,1,1) contra (0,1,0), e vence `.cartao a`. O painel Styles do DevTools mostra o nome da camada acima de cada regra.',
        hint: 'Antes de comparar especificidades, pergunte: as duas regras estão na mesma camada?',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer regras fora de camadas',
        description:
          'Uma regra sem camada vence todas as camadas. Ao adotar camadas, coloque nelas todo o código, ou faça isso de forma consciente, como etapa de uma migração.',
      },
      {
        title: 'Supor que `!important` segue a ordem normal',
        description:
          'Com `!important`, a camada anterior vence. Um `!important` em `utilitarios` perde para um `!important` em `base`.',
      },
      {
        title: 'Não declarar a ordem no início',
        description:
          'Sem a declaração `@layer a, b, c;`, a ordem é a da primeira aparição de cada camada, o que depende da ordem dos arquivos. Declare a ordem explicitamente.',
      },
    ],
    reflection: [
      {
        question: 'Por que as camadas resolvem a escalada de especificidade?',
        answer:
          'Porque a disputa entre grupos de estilos (base, componentes, utilitários) é decidida pela ordem das camadas, antes da especificidade. Não é mais preciso escrever seletores mais fortes para que um grupo vença outro; a especificidade só decide conflitos dentro da mesma camada.',
      },
      {
        question: 'Qual é a utilidade da inversão de `!important` entre camadas?',
        answer:
          'Ela permite que as camadas iniciais, como reset e base, protejam regras essenciais. Uma decisão de acessibilidade marcada como `!important` na base não pode ser desfeita por um componente, nem com `!important`.',
      },
    ],
    summary: [
      'Camadas são comparadas antes da especificidade: a camada posterior vence.',
      'Declare a ordem no início: `@layer reset, base, componentes, utilitarios;`.',
      'Estilos fora de camadas vencem todas as camadas.',
      'Com `!important`, a ordem se inverte: vence a camada anterior.',
      '`@import ... layer()` coloca CSS de terceiros em uma camada; `revert-layer` volta ao valor das camadas anteriores.',
    ],
    glossary: [
      {
        term: 'Camada de cascata',
        definition: 'Grupo de regras com posição definida na cascata, criado com `@layer`.',
      },
      {
        term: 'Declaração de ordem',
        definition: 'Instrução `@layer a, b, c;` que fixa a ordem das camadas.',
      },
      {
        term: '`revert-layer`',
        definition:
          'Palavra-chave que descarta a declaração na camada atual e usa o valor das anteriores.',
      },
    ],
    nextStep:
      'A camada `reset` foi citada em todos os exemplos. A próxima aula trata do que colocar nela, e do que nunca colocar.',
    selfCheck: [
      {
        question:
          'Uma regra `.a` na camada `utilitarios` e `#b .a` na camada `componentes` (declarada antes): qual vence?',
        answer: 'A de `utilitarios`, porque a camada é comparada antes da especificidade.',
      },
      {
        question: 'Uma regra normal fora de camadas vence uma regra em camada?',
        answer: 'Sim.',
      },
      {
        question: 'Com `!important`, qual camada vence?',
        answer: 'A declarada antes.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: '@layer',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/At-rules/@layer`,
      },
      {
        title: 'Cascade layers',
        source: 'MDN Web Docs, Learn web development (em inglês)',
        url: `${MDN}/Learn_web_development/Core/Styling_basics/Cascade_layers`,
      },
      {
        title: 'CSS Cascading and Inheritance Level 5',
        source: 'W3C (em inglês)',
        url: 'https://www.w3.org/TR/css-cascade-5/',
      },
      {
        title: 'revert-layer',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Values/revert-layer`,
      },
    ],
  },

  'reset-e-normalizacao-de-estilos': {
    introduction: [
      'Todo navegador aplica uma folha de estilos própria antes da sua: margens em `<body>` e nos títulos, sublinhado nos links, uma fonte pequena e diferente nos botões. Esses padrões variam um pouco entre navegadores, e alguns atrapalham layouts modernos. Por isso quase todo projeto começa com um arquivo que ajusta esses valores.',
      'Há duas abordagens históricas: o **reset**, que zera quase tudo, e a **normalização**, que preserva padrões úteis e só corrige inconsistências. Nesta aula você vai escrever um reset moderno, pequeno e de baixa especificidade, justificando cada regra, e aprender a reconhecer as regras de reset que prejudicam a acessibilidade.',
    ],
    objectives: [
      'Diferenciar reset de normalização pelos objetivos e pelos efeitos',
      'Construir um reset moderno com `:where()` dentro de uma camada, justificando cada regra',
      'Avaliar regras de reset quanto aos efeitos na acessibilidade, como a remoção do indicador de foco',
      'Prever como o reset interage com componentes graças à especificidade zero e à camada',
    ],
    priorKnowledge: [
      'Camadas de cascata (aula 2.4).',
      '`box-sizing` e o cálculo de dimensões (CSS Básico, aula 4.2).',
      'Indicador de foco e WCAG 2.4.7 (HTML Avançado, aula 1.2, recomendada).',
    ],
    body: [
      { type: 'heading', text: 'Reset, normalização e o reset moderno' },
      {
        type: 'list',
        items: [
          '**Reset clássico**: zera margens, paddings, tamanhos de fonte, estilos de lista e muito mais. Todo elemento começa "em branco", e o projeto redefine tudo. Custo: perde padrões úteis, como os tamanhos de títulos e o espaçamento de parágrafos, que precisam ser reescritos.',
          '**Normalização**: mantém os padrões do navegador e só corrige diferenças entre navegadores. Foi muito útil quando essas diferenças eram grandes.',
          '**Reset moderno**: os navegadores atuais são bem mais consistentes, então o arquivo fica pequeno e corrige apenas o que atrapalha a maioria dos projetos. Cada regra tem um motivo que pode ser explicado.',
        ],
      },
      { type: 'heading', text: 'Um reset moderno, regra por regra' },
      {
        type: 'code',
        sample: css(
          `
          @layer reset {
            :where(*), :where(*)::before, :where(*)::after {
              box-sizing: border-box;
            }

            :where(body) {
              margin: 0;
              min-height: 100vh;
              line-height: 1.5;
            }

            :where(img, picture, svg, video, canvas) {
              display: block;
              max-width: 100%;
            }

            :where(input, button, textarea, select) {
              font: inherit;
            }

            :where(p, h1, h2, h3, h4, h5, h6) {
              overflow-wrap: break-word;
            }
          }
          `,
          'reset.css',
        ),
        explanation: [
          '`box-sizing: border-box`: largura e altura passam a incluir padding e borda, o que torna as medidas previsíveis (CSS Básico, aula 4.2). Pseudoelementos não podem ficar dentro de `:where()` (o navegador descarta essa parte da lista); por isso eles vêm depois: `:where(*)::before`. Essa parte tem especificidade (0,0,1), o que não atrapalha, porque a camada `reset` perde para as seguintes.',
          '`body`: remove a margem padrão de 8px, garante a altura mínima da tela e define uma altura de linha confortável para leitura (1,5 também é a referência do critério 1.4.12 da WCAG, Espaçamento de texto).',
          'Mídias: `display: block` remove o espaço que aparece abaixo de imagens tratadas como texto, e `max-width: 100%` impede que elas estourem o contêiner.',
          '`font: inherit` faz campos e botões usarem a fonte da página, em vez da fonte padrão dos controles, menor e diferente.',
          '`overflow-wrap: break-word` quebra palavras longas, como endereços e e-mails, que de outra forma estourariam o layout em telas estreitas.',
        ],
      },
      { type: 'heading', text: 'Por que `:where()` e uma camada' },
      {
        type: 'paragraph',
        text: '`:where()` aceita uma lista de seletores e tem **especificidade zero**, qualquer que seja o conteúdo. Assim, uma regra do reset perde para qualquer seletor de componente, até para um seletor de tipo como `img`. A camada `reset`, declarada primeiro, reforça essa garantia por outro caminho: qualquer camada posterior vence. As duas juntas tornam o reset impossível de "brigar" com o restante do projeto.',
      },
      { type: 'heading', text: 'O que um reset nunca deve fazer' },
      {
        type: 'code',
        sample: css(
          `
          /* NÃO faça isto */
          *:focus { outline: none; }
          button { all: unset; }
          html { font-size: 10px; }
          `,
        ),
        explanation: [
          'Remover o contorno de foco esconde de quem usa teclado onde está o foco: viola o critério 2.4.7 da WCAG (Foco visível). Se o contorno padrão não combina com o design, **substitua-o** por outro visível com `:focus-visible`, nunca o remova.',
          '`all: unset` em botões apaga também o cursor, o contorno de foco e outros padrões, que precisam ser recriados um a um; é fácil esquecer algum.',
          'Fixar `font-size` em pixels no `html` ignora o tamanho de fonte escolhido pelo usuário no navegador. Mantenha o tamanho padrão e use `rem` a partir dele.',
        ],
      },
      {
        type: 'example',
        title: 'O efeito de `font: inherit` e da especificidade zero',
        text: 'Cole no laboratório (HTML).',
        sample: html(
          `
          <style>
            @layer reset, componentes;
            body { font-family: Georgia, serif; font-size: 18px; }
            @layer reset {
              .com-reset :where(button) { font: inherit; }
              :where(img) { max-width: 100%; }
            }
            @layer componentes {
              .avatar { max-width: 48px; }
            }
          </style>
          <button id="b1">Sem reset</button>
          <div class="com-reset"><button id="b2">Com reset</button></div>
          <img class="avatar" id="foto" alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'/%3E">

          <script>
            const fonte = (id) => {
              const estilo = getComputedStyle(document.getElementById(id));
              return estilo.fontFamily + ' ' + estilo.fontSize;
            };
            console.log('sem reset:', fonte('b1'));
            console.log('com font: inherit:', fonte('b2'));
            console.log('max-width do avatar:', getComputedStyle(document.getElementById('foto')).maxWidth);
          </script>
          `,
        ),
        explanation: [
          'Sem o reset, o botão usa a fonte padrão dos controles (no Chromium, algo como `Arial 13.3333px`); com `font: inherit`, ele usa `Georgia, serif 18px`, como o restante da página.',
          'O avatar fica com `48px`: a regra do componente vence o `max-width: 100%` do reset, que está em uma camada anterior e tem especificidade zero.',
        ],
      },
      {
        type: 'comparison',
        title: 'Começando os estilos de um projeto novo',
        versions: [
          {
            verdict: 'inadequada',
            sample: css(
              `
            * { margin: 0; padding: 0; outline: none; font-size: 100%; }
            ul, ol { list-style: none; }
            a { color: inherit; text-decoration: none; }
          `,
            ),
            comment:
              'Remove o indicador de foco (falha no critério 2.4.7), apaga o tamanho dos títulos e tira o sublinhado dos links, que muitas vezes é o que os diferencia do texto. Tudo precisa ser recriado depois.',
          },
          {
            verdict: 'correta',
            sample: css(
              `
            *, *::before, *::after { box-sizing: border-box; }
            body { margin: 0; line-height: 1.5; }
            img { display: block; max-width: 100%; }
            button, input { font: inherit; }
          `,
            ),
            comment:
              'Regras pequenas e justificadas, sem prejudicar a acessibilidade. Mas `img` tem especificidade (0,0,1) e fica fora de camadas: uma regra de componente com seletor de tipo, ou que venha antes, pode perder para o reset.',
          },
          {
            verdict: 'melhor',
            sample: css(
              `
            @layer reset, base, componentes, utilitarios;
            @layer reset {
              :where(*), :where(*)::before, :where(*)::after { box-sizing: border-box; }
              :where(body) { margin: 0; line-height: 1.5; }
              :where(img, svg, video) { display: block; max-width: 100%; }
              :where(input, button, textarea, select) { font: inherit; }
            }
          `,
            ),
            comment:
              'As mesmas decisões, com especificidade zero e na primeira camada: qualquer estilo do projeto vence o reset sem esforço, e a ordem fica explícita.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Escrevendo e defendendo o seu reset',
        text: 'Faça no laboratório.',
        steps: [
          'Escreva um reset em `@layer reset` com `:where()`, contendo no máximo oito regras.',
          'Para cada regra, escreva um comentário de uma linha com o problema que ela resolve.',
          'Crie uma página de teste com título, parágrafo com um endereço longo, imagem larga, botão e campo de texto, e compare com e sem o reset.',
          'Navegue pela página com Tab e confirme que o indicador de foco continua visível em todos os controles.',
        ],
        expected:
          'Cada regra tem uma justificativa concreta, como "imagens largas estouravam o contêiner" ou "o botão usava outra fonte". Com o reset, o endereço longo quebra em vez de estourar a largura, a imagem cabe na tela e o botão usa a fonte da página. O foco continua visível, porque o reset não alterou `outline`.',
        hint: 'Se você não conseguir explicar uma regra, ela provavelmente não deveria estar no reset.',
      },
    ],
    mistakes: [
      {
        title: 'Remover o indicador de foco',
        description:
          '`outline: none` em `:focus` torna a página inutilizável por teclado. Substitua o estilo de foco, nunca o remova.',
      },
      {
        title: 'Copiar um reset sem entender',
        description:
          'Resets longos copiados de outros projetos trazem regras que ninguém sabe explicar e que precisam ser desfeitas depois.',
      },
      {
        title: 'Reset com especificidade alta',
        description:
          'Seletores como `body img` fazem o reset vencer estilos de componentes. Use `:where()` e a primeira camada.',
      },
    ],
    reflection: [
      {
        question: 'Por que o reset moderno é tão menor do que os resets antigos?',
        answer:
          'Porque os navegadores atuais aplicam padrões muito mais consistentes entre si. O reset deixou de corrigir diferenças entre navegadores e passou a ajustar apenas os padrões que atrapalham layouts modernos, como `box-sizing` e a fonte dos controles.',
      },
      {
        question: 'O que torna uma regra de reset prejudicial à acessibilidade?',
        answer:
          'Remover algo que comunica informação: o indicador de foco, o sublinhado que distingue links ou o tamanho de fonte escolhido pelo usuário. Um reset deve ajustar a aparência sem retirar sinais de que as pessoas dependem.',
      },
    ],
    summary: [
      'Reset zera padrões; normalização preserva e corrige; o reset moderno ajusta só o necessário.',
      'Regras típicas: `box-sizing`, margem do `body`, mídias responsivas, `font: inherit` em controles e quebra de palavras longas.',
      '`:where()` dá especificidade zero; a primeira camada garante que o projeto sempre vença.',
      'Nunca remova o indicador de foco nem fixe o tamanho de fonte da raiz em pixels.',
    ],
    glossary: [
      {
        term: 'Folha de estilos do navegador',
        definition: 'Estilos padrão aplicados pelo navegador antes dos estilos do autor.',
      },
      {
        term: 'Reset',
        definition: 'Conjunto de regras que remove ou ajusta os padrões do navegador.',
      },
      {
        term: 'Normalização',
        definition: 'Abordagem que mantém os padrões úteis e corrige diferenças entre navegadores.',
      },
      {
        term: '`:where()`',
        definition: 'Pseudoclasse que aceita uma lista de seletores e tem especificidade zero.',
      },
    ],
    nextStep:
      'Este é o fim do módulo 2. O módulo 3 trata de animações: como criá-las com `@keyframes` e como escolher o que animar sem prejudicar o desempenho.',
    selfCheck: [
      {
        question: 'Qual é a especificidade de `:where(.cartao img)`?',
        answer: 'Zero, (0,0,0).',
      },
      {
        question: 'Por que usar `font: inherit` em botões e campos?',
        answer: 'Para que usem a fonte da página, e não a fonte padrão dos controles.',
      },
      {
        question: 'Que critério da WCAG é violado por `*:focus { outline: none; }`?',
        answer: 'O 2.4.7, Foco visível.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: ':where()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Selectors/:where`,
      },
      {
        title: 'box-sizing',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Reference/Properties/box-sizing`,
      },
      {
        title: 'Understanding Success Criterion 2.4.7: Focus Visible',
        source: 'W3C WAI (em inglês)',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html',
      },
      {
        title: 'Introduction to the CSS cascade',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/CSS/Guides/Cascade/Introduction`,
      },
    ],
  },
};
