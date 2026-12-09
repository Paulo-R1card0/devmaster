import { Exercise } from '../../models/exercise.model';
import { dedent as c } from '../lessons/helpers';

// HTML Avançado — exercícios novos dos módulos 1 a 3 (Etapa 11, SE3).

const course = 'html-avancado';

export const EXERCISES_M1_3: readonly Exercise[] = [
  // ---------------------------------------------------------------------------
  // Módulo 1: Acessibilidade e ARIA
  // ---------------------------------------------------------------------------
  {
    id: 'html-avancado-classificar-criterios',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'principios-da-wcag',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Cada falha no seu princípio',
    description:
      'Classifique falhas encontradas em uma página de matrícula pelos princípios e critérios de sucesso da WCAG 2.2.',
    instructions: ['Indique se cada classificação está correta.'],
    hints: [
      'Pergunte o que a pessoa não consegue fazer: perceber o conteúdo, operar a interface, compreender o que acontece, ou usar com a tecnologia assistiva dela.',
      'Os critérios são numerados pelo princípio: 1 Perceptível, 2 Operável, 3 Compreensível, 4 Robusto.',
    ],
    statements: [
      {
        id: 'alt',
        text: 'A foto do campus sem texto alternativo falha o critério 1.1.1 (Conteúdo não textual), do princípio Perceptível.',
        answer: true,
        justification:
          'Quem não vê a imagem precisa de uma alternativa em texto para perceber a informação: é o primeiro critério do princípio Perceptível.',
        hint: 'A pessoa consegue perceber a informação da imagem sem enxergá-la?',
      },
      {
        id: 'teclado',
        text: 'Um botão que só responde ao clique do mouse falha um critério do princípio Perceptível.',
        answer: false,
        justification:
          'É uma falha de operação: o critério 2.1.1 (Teclado), do princípio Operável, exige que toda funcionalidade esteja disponível pelo teclado.',
        hint: 'O problema é perceber o botão ou acioná-lo?',
      },
      {
        id: 'foco',
        text: 'Remover o contorno de foco com `outline: none`, sem substituto, falha o critério 2.4.7 (Foco visível).',
        answer: true,
        justification:
          'Quem navega pelo teclado precisa ver onde está o foco. O 2.4.7 é de nível AA, do princípio Operável.',
        hint: 'Sem o contorno, como a pessoa sabe em que controle está?',
      },
      {
        id: 'sugestao',
        text: 'Uma mensagem "Dados inválidos", sem dizer como corrigir o CPF, é uma falha do princípio Robusto.',
        answer: false,
        justification:
          'É uma falha de compreensão: o critério 3.3.3 (Sugestão de erro), do princípio Compreensível, pede que a correção seja sugerida quando conhecida.',
        hint: 'A pessoa entende o que deve fazer para corrigir?',
      },
      {
        id: 'status',
        text: 'A mensagem "Matrícula salva", que aparece sem mover o foco e não é anunciada pelo leitor de tela, falha o critério 4.1.3 (Mensagens de status).',
        answer: true,
        justification:
          'O 4.1.3, do princípio Robusto, exige que mensagens de status possam ser anunciadas pelas tecnologias assistivas, por exemplo com `role="status"`.',
        hint: 'A tecnologia assistiva fica sabendo da mensagem?',
      },
    ],
    solution: {
      explanation: [
        'Classificar pelo princípio ajuda a entender o impacto: perceber, operar, compreender ou ser interpretado pelas tecnologias assistivas.',
        'O número do critério indica o princípio e a diretriz (2.1.1 é Operável, diretriz 2.1 Teclado). Cite sempre o número e o nome no relatório de auditoria.',
      ],
    },
  },
  {
    id: 'html-avancado-nome-acessivel',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'leitores-de-tela-e-a-arvore-de-acessibilidade',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'Qual nome o leitor de tela anuncia?',
    description:
      'Quando um elemento tem várias fontes possíveis de nome, o navegador segue uma ordem de precedência ao montar a árvore de acessibilidade.',
    instructions: ['Analise o botão e escolha o nome acessível calculado.'],
    hints: [
      'A ordem de precedência começa por `aria-labelledby`, depois `aria-label`, depois o conteúdo do elemento.',
      'O atributo `title` só vira nome quando não há nenhuma outra fonte; aqui ele vira a descrição.',
    ],
    question: 'Qual é o nome acessível do botão?',
    code: {
      language: 'html',
      code: c(`
        <h2 id="titulo-ajuda">Fechar janela de ajuda</h2>
        <button type="button" aria-labelledby="titulo-ajuda" aria-label="Fechar" title="Sair">✕</button>
      `),
    },
    options: [
      {
        id: 'a',
        text: '"Fechar janela de ajuda"',
        feedback:
          'Correto. `aria-labelledby` tem precedência sobre `aria-label` e sobre o conteúdo. O `title` ("Sair") vira a descrição acessível.',
      },
      {
        id: 'b',
        text: '"Fechar"',
        feedback:
          '`aria-label` seria usado se não houvesse `aria-labelledby`. Quando os dois existem, `aria-labelledby` vence.',
      },
      {
        id: 'c',
        text: '"✕"',
        feedback:
          'O conteúdo só é usado quando não há `aria-labelledby` nem `aria-label`. E "✕" sozinho não diz o que o botão faz.',
      },
      {
        id: 'd',
        text: '"Sair"',
        feedback: '`title` é a última opção para o nome. Aqui ele aparece como descrição.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'A precedência do cálculo de nome acessível é: `aria-labelledby`, `aria-label`, rótulo nativo ou conteúdo, e por último `title`.',
        'Usar várias fontes ao mesmo tempo esconde erros: quem lê o HTML pode achar que o nome é "Fechar". Use uma só fonte e confira o resultado no painel Accessibility do DevTools.',
      ],
    },
  },
  {
    id: 'html-avancado-relatorio-de-auditoria',
    courseSlug: course,
    moduleNumber: 1,
    lessonSlug: 'auditoria-de-acessibilidade-na-pratica',
    type: 'multiple-choice',
    modality: 'problema',
    difficulty: 'medio',
    title: 'Um registro de auditoria útil',
    description:
      'Na auditoria de uma página de matrícula, o botão "Enviar" da etapa 3 é uma `div` com `onclick`, sem foco pelo teclado. Escolha o registro que permite à equipe corrigir e priorizar o problema.',
    instructions: [
      'Um bom registro tem critério, evidência que permite reproduzir, impacto e prioridade justificada.',
    ],
    hints: [
      'Confira se o critério citado corresponde ao problema: a dificuldade é ver o botão ou acioná-lo?',
      'A prioridade depende do impacto na tarefa principal da página, não de quantas pessoas a equipe acha que são afetadas.',
    ],
    question: 'Qual registro está adequado?',
    options: [
      {
        id: 'a',
        text: 'Critério 2.1.1 Teclado (A). Evidência: ao navegar com Tab, o foco pula o botão "Enviar" da etapa 3 (passos e trecho do HTML anexados). Impacto: quem usa teclado não conclui a matrícula. Prioridade: alta, porque bloqueia a tarefa principal.',
        feedback:
          'Correto. O registro aponta o critério certo, permite reproduzir, descreve o impacto real e justifica a prioridade.',
      },
      {
        id: 'b',
        text: 'Critério 1.4.3 Contraste mínimo (AA). Evidência: botão "Enviar". Impacto: difícil de ver. Prioridade: média.',
        feedback:
          'O critério não corresponde ao problema encontrado (o botão não recebe foco), e a evidência não permite reproduzir nada.',
      },
      {
        id: 'c',
        text: 'Botão "Enviar" com problema de acessibilidade. Corrigir.',
        feedback:
          'Sem critério, evidência ou impacto, a equipe não sabe o que testar nem quanto o problema é grave.',
      },
      {
        id: 'd',
        text: 'Critério 2.1.1 Teclado (A). Evidência: o foco pula o botão "Enviar" ao usar Tab. Impacto: pequeno. Prioridade: baixa, porque poucas pessoas usam só o teclado.',
        feedback:
          'O critério e a evidência estão certos, mas a prioridade não: o problema impede concluir a tarefa principal. E pessoas com várias deficiências, e de tecnologias assistivas, dependem do teclado.',
      },
    ],
    correctOptionId: 'a',
    solution: {
      explanation: [
        'A WCAG-EM pede que cada problema seja registrado de forma verificável: o que falha, onde, como reproduzir e qual o efeito.',
        'Priorize pelo impacto nas tarefas principais (concluir uma matrícula, enviar um formulário), não por suposições sobre o público.',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 2: Imagens responsivas e performance
  // ---------------------------------------------------------------------------
  {
    id: 'html-avancado-escolha-do-srcset',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'srcset-e-sizes',
    type: 'multiple-choice',
    modality: 'interpretacao',
    difficulty: 'dificil',
    title: 'Que arquivo o navegador escolhe?',
    description:
      'Com `srcset` em descritores `w` e `sizes`, o navegador calcula quantos pixels a imagem precisa e escolhe um candidato.',
    instructions: [
      'Considere uma janela de 1280 px de largura (CSS), em uma tela de densidade 2, e `1em` igual a 16 px.',
    ],
    hints: [
      'Primeiro, descubra o espaço reservado: qual condição de `sizes` é verdadeira para 1280 px? (60em = 960 px)',
      'Multiplique o espaço pela densidade da tela e procure o menor candidato que cobre esse número de pixels.',
    ],
    question: 'Qual afirmação descreve a escolha?',
    code: {
      language: 'html',
      code: c(`
        <img
          src="aula-800.jpg"
          srcset="aula-400.jpg 400w, aula-800.jpg 800w, aula-1600.jpg 1600w"
          sizes="(min-width: 60em) 50vw, 100vw"
          alt="Estudantes em uma aula prática de programação"
          width="1600"
          height="900">
      `),
    },
    options: [
      {
        id: 'a',
        text: 'O espaço é de 1280 px CSS (100vw); o navegador escolhe aula-1600.jpg por ser o maior.',
        feedback:
          'Com 1280 px, a condição `(min-width: 60em)` é verdadeira: o espaço é 50vw, não 100vw. E o navegador não escolhe o maior por padrão, e sim o que cobre a necessidade.',
      },
      {
        id: 'b',
        text: 'O espaço é de 640 px CSS (50vw); em densidade 2, são necessários cerca de 1280 pixels, e o candidato que cobre isso é aula-1600.jpg.',
        feedback:
          'Correto. 640 px × 2 = 1280 pixels. aula-800.jpg ficaria borrada; aula-1600.jpg é o menor candidato suficiente. O navegador ainda pode considerar outros fatores, como uma versão já guardada em cache.',
      },
      {
        id: 'c',
        text: 'O espaço é de 640 px CSS; o navegador escolhe aula-800.jpg, que é maior que 640.',
        feedback:
          'Faltou considerar a densidade da tela: cada pixel CSS tem 2 pixels físicos, então 800 pixels não preenchem 640 px CSS com nitidez.',
      },
      {
        id: 'd',
        text: 'O navegador usa o `src`, aula-800.jpg, porque `srcset` só vale em celulares.',
        feedback:
          '`srcset` vale em qualquer tela. O `src` é o recuo para navegadores sem suporte e o valor inicial.',
      },
    ],
    correctOptionId: 'b',
    solution: {
      explanation: [
        '`sizes` informa o espaço que a imagem vai ocupar antes de o CSS ser carregado; o navegador multiplica esse espaço pela densidade da tela.',
        'Com descritores `w`, a escolha final é do navegador, que pode levar em conta cache, economia de dados e outros fatores.',
      ],
    },
  },
  {
    id: 'html-avancado-direcao-de-arte',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'o-elemento-picture-e-formatos-modernos-de-imagem',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'medio',
    title: 'Capa com direção de arte',
    description:
      'A capa do curso tem dois recortes: um panorâmico para telas largas e um quadrado para celulares. Os dois existem também em AVIF. Construa a marcação.',
    instructions: [
      'Use `<picture>` com uma `<img>` de recuo: `capa-quadrada.jpg`, com texto alternativo, `width="800"` e `height="800"`.',
      'Para telas a partir de `48em`, use o recorte panorâmico: uma `<source>` com `media="(min-width: 48em)"`, `type="image/avif"` e `srcset="capa-larga.avif"`, seguida de outra com o mesmo `media` e `srcset="capa-larga.jpg"`.',
      'Para as demais telas, uma `<source>` sem `media`, com `type="image/avif"` e `srcset="capa-quadrada.avif"`.',
      'Lembre que o navegador usa a **primeira** `<source>` compatível.',
    ],
    hints: [
      'A `<img>` vai por último dentro de `<picture>`: ela é o recuo e é quem recebe `alt`, `width` e `height`.',
      'Uma `<source>` sem `media` é compatível com todas as telas. Se ela vier antes das de tela larga, o recorte panorâmico nunca é usado.',
      'Ordem: larga em AVIF, larga em JPEG, quadrada em AVIF e, por fim, a `<img>` quadrada em JPEG.',
    ],
    starter: {
      html: c(`
        <h1>Curso de HTML Avançado</h1>
        <img src="capa-larga.jpg" alt="">
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'recuo',
        kind: 'test',
        code: c(`
          const img = document.querySelector('picture > img');
          assert(img, 'Não há <img> dentro de <picture>.');
          assert(/capa-quadrada\\.jpg$/.test(img.getAttribute('src') || ''), 'A <img> de recuo deve usar capa-quadrada.jpg.');
          assert((img.getAttribute('alt') || '').trim().length >= 10, 'O texto alternativo da capa está vazio ou curto demais.');
          equal([img.getAttribute('width'), img.getAttribute('height')], ['800', '800'], 'width e height:');
          equal(img.parentElement.lastElementChild, img, 'A <img> é o último filho de <picture>:');
        `),
        description: 'A imagem de recuo é a quadrada, com alt e dimensões',
        hint: '`<img src="capa-quadrada.jpg" alt="..." width="800" height="800">` no final do `<picture>`.',
      },
      {
        id: 'larga',
        kind: 'test',
        code: c(`
          const largas = [...document.querySelectorAll('picture > source[media]')].filter((s) => /48em/.test(s.media));
          const srcs = largas.map((s) => s.getAttribute('srcset'));
          assert(srcs.includes('capa-larga.avif') && srcs.includes('capa-larga.jpg'), 'Faltam as fontes panorâmicas em AVIF e em JPEG para telas largas.');
          const avif = largas.find((s) => s.getAttribute('srcset') === 'capa-larga.avif');
          equal(avif.getAttribute('type'), 'image/avif', 'type da fonte larga em AVIF:');
        `),
        description: 'Há fontes panorâmicas para telas a partir de 48em',
        hint: 'Duas `<source media="(min-width: 48em)">`: uma com `type="image/avif"`, outra com o JPEG.',
      },
      {
        id: 'ordem',
        kind: 'test',
        code: c(`
          const fontes = [...document.querySelectorAll('picture > source')];
          const primeiraSemMedia = fontes.findIndex((s) => !s.media);
          const ultimaComMedia = fontes.map((s) => Boolean(s.media)).lastIndexOf(true);
          assert(primeiraSemMedia !== -1, 'Falta a fonte quadrada em AVIF, sem media.');
          equal(fontes[primeiraSemMedia].getAttribute('srcset'), 'capa-quadrada.avif', 'srcset da fonte sem media:');
          assert(primeiraSemMedia > ultimaComMedia, 'Uma <source> sem media vem antes das de tela larga: ela seria escolhida em todas as telas.');
        `),
        description: 'As fontes estão em uma ordem que permite a direção de arte',
        hint: 'Coloque as fontes com `media` antes da fonte sem `media`.',
      },
    ],
    solution: {
      explanation: [
        '`<picture>` avalia as `<source>` em ordem e usa a primeira compatível (pela `media` e pelo `type`). Por isso as condições mais específicas vêm primeiro.',
        'A `<img>` é obrigatória: ela recebe o texto alternativo e as dimensões, e é usada quando nenhuma `<source>` serve.',
        'Direção de arte (recortes diferentes) e formato (AVIF ou JPEG) se combinam: cada recorte ganha uma versão por formato.',
      ],
      code: {
        html: c(`
          <h1>Curso de HTML Avançado</h1>
          <picture>
            <source media="(min-width: 48em)" type="image/avif" srcset="capa-larga.avif">
            <source media="(min-width: 48em)" srcset="capa-larga.jpg">
            <source type="image/avif" srcset="capa-quadrada.avif">
            <img src="capa-quadrada.jpg" alt="Tela de um editor de código com a estrutura de uma página HTML" width="800" height="800">
          </picture>
        `),
      },
    },
  },
  {
    id: 'html-avancado-lazy-sem-prejudicar-lcp',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'carregamento-sob-demanda-com-loading-e-decoding',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'medio',
    title: 'Carregamento sob demanda no lugar certo',
    description:
      'Alguém aplicou `loading="lazy"` na capa, que é o elemento de LCP, e esqueceu as imagens da galeria, que ficam muito abaixo da primeira tela. As dimensões também faltam. Corrija.',
    instructions: [
      'A capa (`.capa`) carrega imediatamente, com prioridade alta (`fetchpriority="high"`).',
      'As imagens da galeria usam `loading="lazy"` e `decoding="async"`.',
      'Todas as imagens têm `width` e `height` (capa: 1200 × 600; galeria: 400 × 300).',
    ],
    hints: [
      'O elemento de LCP está na primeira tela: adiar o carregamento dele atrasa justamente a métrica que se quer melhorar.',
      'Sem `width` e `height`, o navegador não reserva espaço, e o texto "pula" quando a imagem chega (CLS).',
      'Na capa: remova `loading="lazy"` e acrescente `fetchpriority="high"`. Na galeria: `loading="lazy" decoding="async"`.',
    ],
    starter: {
      html: c(`
        <header>
          <img class="capa" src="capa.jpg" alt="Turma reunida no laboratório de informática" loading="lazy">
          <h1>Semana de tecnologia</h1>
        </header>
        <p>Confira a programação completa abaixo.</p>
        <section class="galeria" aria-label="Fotos das edições anteriores">
          <img src="edicao-2024.jpg" alt="Oficina de robótica em 2024">
          <img src="edicao-2025.jpg" alt="Palestra de abertura em 2025">
          <img src="edicao-2026.jpg" alt="Equipes premiadas em 2026">
        </section>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'capa',
        kind: 'test',
        code: c(`
          const capa = document.querySelector('img.capa');
          assert(capa, 'A imagem .capa não existe mais.');
          assert(capa.getAttribute('loading') !== 'lazy', 'A capa (LCP) ainda tem loading="lazy".');
          equal(capa.getAttribute('fetchpriority'), 'high', 'fetchpriority da capa:');
        `),
        description: 'A capa carrega imediatamente e com prioridade alta',
        hint: 'Retire `loading="lazy"` da capa e acrescente `fetchpriority="high"`.',
      },
      {
        id: 'galeria-lazy',
        kind: 'attribute',
        selector: '.galeria img',
        attribute: 'loading',
        pattern: '^lazy$',
        all: true,
        description: 'Todas as imagens da galeria são carregadas sob demanda',
        hint: 'Acrescente `loading="lazy"` em cada imagem da galeria.',
      },
      {
        id: 'galeria-decoding',
        kind: 'attribute',
        selector: '.galeria img',
        attribute: 'decoding',
        pattern: '^async$',
        all: true,
        description: 'As imagens da galeria são decodificadas de forma assíncrona',
        hint: 'Acrescente `decoding="async"` em cada imagem da galeria.',
      },
      {
        id: 'dimensoes',
        kind: 'test',
        code: c(`
          const capa = document.querySelector('img.capa');
          equal([capa.getAttribute('width'), capa.getAttribute('height')], ['1200', '600'], 'Dimensões da capa:');
          for (const img of document.querySelectorAll('.galeria img')) {
            equal([img.getAttribute('width'), img.getAttribute('height')], ['400', '300'], 'Dimensões de ' + img.getAttribute('src') + ':');
          }
        `),
        description: 'Todas as imagens têm width e height',
        hint: 'Use os valores do enunciado: 1200 × 600 na capa e 400 × 300 na galeria.',
      },
    ],
    solution: {
      explanation: [
        '`loading="lazy"` é para imagens fora da primeira tela. Na imagem de LCP, ele atrasa o início do download até o layout ser calculado.',
        '`fetchpriority="high"` sinaliza que a capa é mais importante que outros recursos descobertos ao mesmo tempo.',
        '`width` e `height` dão a proporção ao navegador, que reserva o espaço antes do download e evita deslocamentos (CLS).',
      ],
      code: {
        html: c(`
          <header>
            <img class="capa" src="capa.jpg" alt="Turma reunida no laboratório de informática" width="1200" height="600" fetchpriority="high">
            <h1>Semana de tecnologia</h1>
          </header>
          <p>Confira a programação completa abaixo.</p>
          <section class="galeria" aria-label="Fotos das edições anteriores">
            <img src="edicao-2024.jpg" alt="Oficina de robótica em 2024" width="400" height="300" loading="lazy" decoding="async">
            <img src="edicao-2025.jpg" alt="Palestra de abertura em 2025" width="400" height="300" loading="lazy" decoding="async">
            <img src="edicao-2026.jpg" alt="Equipes premiadas em 2026" width="400" height="300" loading="lazy" decoding="async">
          </section>
        `),
      },
    },
  },
  {
    id: 'html-avancado-prioridade-de-recursos',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'preload-prefetch-e-prioridade-de-recursos',
    type: 'write-code',
    modality: 'problema',
    difficulty: 'dificil',
    title: 'Dicas de recurso que ajudam (e as que atrapalham)',
    description:
      'A página de inscrição tem um LCP alto. A análise mostrou três problemas: a imagem da capa só é descoberta quando o CSS é processado (ela é um `background-image`), a fonte é baixada duas vezes e um `preload` gasta banda com uma imagem do rodapé. Ajuste as dicas de recurso.',
    instructions: [
      'Remova o `preload` da imagem do rodapé, que usa `loading="lazy"` e fica fora da primeira tela.',
      'Corrija o `preload` da fonte para que ele seja reaproveitado: indique `type="font/woff2"` e `crossorigin`.',
      'Acrescente um `preload` da imagem `img/capa.avif`, com `as="image"`, `type="image/avif"` e `fetchpriority="high"`.',
      'Não altere o conteúdo da página.',
    ],
    hints: [
      'Um `preload` diz ao navegador "vou precisar disto logo". Para uma imagem que só aparece no fim da página, isso disputa banda com o que importa agora.',
      'Fontes são sempre buscadas em modo CORS. Um `preload` sem `crossorigin` não corresponde à requisição real, e a fonte é baixada de novo.',
      'Imagens em `background-image` só são descobertas depois do CSS. O `preload` antecipa a descoberta; `fetchpriority="high"` indica que é o recurso mais importante.',
    ],
    starter: {
      html: c(`
        <link rel="preload" href="img/rodape-parceiros.png" as="image">
        <link rel="preload" href="fontes/inter.woff2" as="font">
        <style>
          @font-face { font-family: "Inter"; src: url("fontes/inter.woff2") format("woff2"); }
          body { font-family: "Inter", sans-serif; }
          .capa { min-height: 60vh; background: #0f172a url("img/capa.avif") center / cover; color: white; }
        </style>
        <div class="capa"><h1>Inscrições abertas</h1></div>
        <p>Garanta sua vaga nos cursos avançados.</p>
        <footer>
          <img src="img/rodape-parceiros.png" alt="Logotipos das empresas parceiras" width="600" height="80" loading="lazy">
        </footer>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'sem-rodape',
        kind: 'element',
        selector: 'link[rel="preload"][href*="rodape"]',
        min: 0,
        max: 0,
        description: 'A imagem do rodapé não é mais pré-carregada',
        hint: 'Apague a linha `<link rel="preload" href="img/rodape-parceiros.png" as="image">`.',
      },
      {
        id: 'fonte',
        kind: 'test',
        code: c(`
          const fonte = document.querySelector('link[rel="preload"][as="font"]');
          assert(fonte, 'O preload da fonte sumiu.');
          equal(fonte.getAttribute('type'), 'font/woff2', 'type do preload da fonte:');
          assert(fonte.hasAttribute('crossorigin'), 'O preload da fonte não tem crossorigin: a fonte seria baixada duas vezes.');
        `),
        description: 'O preload da fonte tem type e crossorigin',
        hint: '`<link rel="preload" href="fontes/inter.woff2" as="font" type="font/woff2" crossorigin>`.',
      },
      {
        id: 'capa',
        kind: 'test',
        code: c(`
          const capa = document.querySelector('link[rel="preload"][href="img/capa.avif"]');
          assert(capa, 'Não há preload de img/capa.avif.');
          equal([capa.getAttribute('as'), capa.getAttribute('type'), capa.getAttribute('fetchpriority')], ['image', 'image/avif', 'high'], 'as, type e fetchpriority:');
        `),
        description: 'A imagem da capa é descoberta cedo e tem prioridade alta',
        hint: '`<link rel="preload" href="img/capa.avif" as="image" type="image/avif" fetchpriority="high">`.',
      },
      {
        id: 'conteudo',
        kind: 'test',
        code: c(`
          equal(document.querySelector('.capa h1')?.textContent, 'Inscrições abertas', 'Título da capa:');
          assert(document.querySelector('footer img[loading="lazy"]'), 'A imagem do rodapé deve continuar na página, com loading="lazy".');
        `),
        description: 'O conteúdo da página continua igual',
        hint: 'Mude apenas as tags `<link>`: a capa e o rodapé permanecem.',
      },
    ],
    solution: {
      explanation: [
        'Cada `preload` compete por banda com os demais recursos. Ele só ajuda quando o recurso é necessário cedo e seria descoberto tarde, como a capa em `background-image`.',
        'O `preload` precisa corresponder à requisição real (`as`, `type`, `crossorigin`); se não corresponder, o navegador baixa de novo e o aviso aparece no console do DevTools.',
        'Meça antes e depois: a aula 2.5 mostra como confirmar o efeito no LCP.',
      ],
      code: {
        html: c(`
          <link rel="preload" href="img/capa.avif" as="image" type="image/avif" fetchpriority="high">
          <link rel="preload" href="fontes/inter.woff2" as="font" type="font/woff2" crossorigin>
          <style>
            @font-face { font-family: "Inter"; src: url("fontes/inter.woff2") format("woff2"); }
            body { font-family: "Inter", sans-serif; }
            .capa { min-height: 60vh; background: #0f172a url("img/capa.avif") center / cover; color: white; }
          </style>
          <div class="capa"><h1>Inscrições abertas</h1></div>
          <p>Garanta sua vaga nos cursos avançados.</p>
          <footer>
            <img src="img/rodape-parceiros.png" alt="Logotipos das empresas parceiras" width="600" height="80" loading="lazy">
          </footer>
        `),
      },
    },
  },
  {
    id: 'html-avancado-ler-relatorio-lighthouse',
    courseSlug: course,
    moduleNumber: 2,
    lessonSlug: 'medindo-a-performance-com-o-lighthouse',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Interpretando um relatório do Lighthouse',
    description:
      'Um relatório de celular mostra: nota 62, LCP 4,3 s, CLS 0,18 e TBT 90 ms. Avalie cada afirmação.',
    instructions: [
      'Use os limites recomendados pelo web.dev: LCP bom até 2,5 s e ruim acima de 4 s; CLS bom até 0,1 e ruim acima de 0,25.',
    ],
    hints: [
      'Compare cada métrica com os limites de "bom" e de "ruim". Entre os dois, a faixa é "precisa melhorar".',
      'O Lighthouse é um teste de laboratório: um aparelho e uma rede simulados, sem pessoas reais interagindo.',
    ],
    statements: [
      {
        id: 'lcp',
        text: 'O LCP de 4,3 s está na faixa considerada ruim.',
        answer: true,
        justification: 'Acima de 4 segundos, o LCP é considerado ruim.',
        hint: 'Qual é o limite de "ruim" para o LCP?',
      },
      {
        id: 'cls',
        text: 'O CLS de 0,18 está na faixa considerada ruim.',
        answer: false,
        justification:
          'Está entre 0,1 e 0,25: "precisa melhorar". Ainda assim merece atenção, porque está acima do limite de "bom".',
        hint: 'O limite de "ruim" para o CLS é 0,25.',
      },
      {
        id: 'tbt',
        text: 'O TBT aparece no laboratório como métrica relacionada à interatividade, porque o INP depende de interações reais.',
        answer: true,
        justification:
          'Sem pessoas interagindo, o Lighthouse não mede o INP; o Total Blocking Time indica quanto a thread principal ficou bloqueada no carregamento.',
        hint: 'O Lighthouse clica e digita na página durante um carregamento simples?',
      },
      {
        id: 'variacao',
        text: 'Rodar o relatório de novo pode dar uma nota diferente, mesmo sem mudanças na página.',
        answer: true,
        justification:
          'A rede, a máquina e outros processos variam. Por isso a aula recomenda várias execuções e a comparação de medianas.',
        hint: 'O ambiente do teste é sempre idêntico?',
      },
      {
        id: 'nota-100',
        text: 'Uma nota 100 no Lighthouse garante uma boa experiência para as pessoas que usam o site.',
        answer: false,
        justification:
          'A nota é um teste de laboratório. A experiência real é medida em campo (como no CrUX), com aparelhos, redes e interações reais.',
        hint: 'Laboratório e campo medem a mesma coisa?',
      },
    ],
    solution: {
      explanation: [
        'Leia o relatório pelas métricas, não só pela nota: cada métrica tem limites e aponta um tipo de problema (carregamento, estabilidade, bloqueio).',
        'O LCP é a prioridade deste relatório; os diagnósticos do próprio relatório indicam as causas (por exemplo, a imagem de LCP adiada).',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Módulo 3: Elementos interativos nativos
  // ---------------------------------------------------------------------------
  {
    id: 'html-avancado-acordeao-nativo',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'conteudo-expansivel-com-details-e-summary',
    type: 'write-code',
    modality: 'modificar',
    difficulty: 'facil',
    title: 'Perguntas frequentes em grupo exclusivo',
    description:
      'As perguntas frequentes já usam `<details>`, mas várias ficam abertas ao mesmo tempo e a página fica longa. Modifique para que só uma fique aberta por vez.',
    instructions: [
      'Coloque todos os `<details>` em um grupo exclusivo chamado `faq`.',
      'A primeira pergunta começa aberta.',
      'Acrescente uma quarta pergunta, "Posso refazer um exercício?", com a resposta "Sim, quantas vezes quiser.".',
      'Cada `<details>` tem um `<summary>` como primeiro filho.',
    ],
    hints: [
      'Elementos `<details>` com o mesmo valor no atributo `name` formam um grupo: abrir um fecha os outros.',
      'O atributo booleano `open` define o estado inicial.',
    ],
    starter: {
      html: c(`
        <h2>Perguntas frequentes</h2>
        <details>
          <summary>Os cursos são gratuitos?</summary>
          <p>Sim, todos os cursos são gratuitos.</p>
        </details>
        <details>
          <summary>Preciso de cadastro?</summary>
          <p>Não. O progresso fica salvo no seu navegador.</p>
        </details>
        <details>
          <summary>Recebo certificado?</summary>
          <p>Ainda não. Os certificados estão em planejamento.</p>
        </details>
      `),
    },
    editable: ['html'],
    environment: 'dom',
    checks: [
      {
        id: 'quatro',
        kind: 'test',
        code: c(`
          const itens = [...document.querySelectorAll('details')];
          equal(itens.length, 4, 'Quantidade de perguntas:');
          for (const item of itens) {
            equal(item.firstElementChild?.tagName, 'SUMMARY', 'Primeiro filho de cada details:');
          }
          assert(/refazer um exercício/i.test(itens[3].querySelector('summary').textContent), 'A quarta pergunta não é "Posso refazer um exercício?".');
          assert(/quantas vezes quiser/i.test(itens[3].textContent), 'A resposta da quarta pergunta está diferente.');
        `),
        description: 'Há quatro perguntas, cada uma com summary',
        hint: 'Copie a estrutura de um `<details>` existente para a pergunta nova.',
      },
      {
        id: 'grupo',
        kind: 'attribute',
        selector: 'details',
        attribute: 'name',
        pattern: '^faq$',
        all: true,
        description: 'Todos os details estão no grupo faq',
        hint: 'Acrescente `name="faq"` em cada `<details>`.',
      },
      {
        id: 'exclusivo',
        kind: 'test',
        code: c(`
          const itens = [...document.querySelectorAll('details')];
          assert(itens[0].open, 'A primeira pergunta deveria começar aberta.');
          itens[2].open = true;
          assert(!itens[0].open, 'Abrir a terceira pergunta não fechou a primeira: o grupo não é exclusivo.');
          equal(itens.filter((item) => item.open).length, 1, 'Perguntas abertas ao mesmo tempo:');
        `),
        description: 'A primeira começa aberta e só uma fica aberta por vez',
        hint: 'Use `open` na primeira e o mesmo `name` em todas.',
      },
    ],
    solution: {
      explanation: [
        'O atributo `name` cria um grupo exclusivo sem JavaScript, como em botões de opção: abrir um `<details>` fecha os outros do mesmo grupo.',
        'Em navegadores sem suporte a `name`, os itens abrem de forma independente: a página continua funcional (aprimoramento progressivo).',
      ],
      code: {
        html: c(`
          <h2>Perguntas frequentes</h2>
          <details name="faq" open>
            <summary>Os cursos são gratuitos?</summary>
            <p>Sim, todos os cursos são gratuitos.</p>
          </details>
          <details name="faq">
            <summary>Preciso de cadastro?</summary>
            <p>Não. O progresso fica salvo no seu navegador.</p>
          </details>
          <details name="faq">
            <summary>Recebo certificado?</summary>
            <p>Ainda não. Os certificados estão em planejamento.</p>
          </details>
          <details name="faq">
            <summary>Posso refazer um exercício?</summary>
            <p>Sim, quantas vezes quiser.</p>
          </details>
        `),
      },
    },
  },
  {
    id: 'html-avancado-modal-acessivel',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'janelas-modais-com-dialog',
    type: 'write-code',
    modality: 'construir',
    difficulty: 'dificil',
    title: 'Confirmação de exclusão com dialog',
    description:
      'Antes de excluir um curso da lista, a página deve pedir confirmação em uma janela modal acessível, construída com `<dialog>`.',
    instructions: [
      'Crie `<dialog id="confirmacao">` nomeado pelo título `<h2 id="titulo-confirmacao">` (use `aria-labelledby`).',
      'Dentro dele, um `<form method="dialog">` com dois botões: "Cancelar" (`value="cancelar"`) e "Excluir" (`value="excluir"`). O foco inicial vai para "Cancelar", a opção menos destrutiva.',
      'O botão `#excluir-curso` abre o diálogo como **modal**.',
      'Quando o diálogo fecha, `#status` mostra "Curso excluído." se a resposta foi excluir, ou "Exclusão cancelada." nos outros casos (inclusive ao pressionar Esc).',
    ],
    hints: [
      '`showModal()` abre o diálogo na camada superior, torna o resto da página inerte e permite fechar com Esc. `show()` não faz isso.',
      'Em um `<form method="dialog">`, o botão clicado fecha o diálogo e o `value` dele vira `dialog.returnValue`.',
      'Trate o evento `close` do diálogo para escrever o status. Para o foco inicial, coloque "Cancelar" primeiro ou use `autofocus` nele.',
    ],
    starter: {
      html: c(`
        <h1>Meus cursos</h1>
        <p>CSS Avançado</p>
        <button type="button" id="excluir-curso">Excluir curso</button>
        <p id="status" role="status"></p>
      `),
      javascript: '// Abra o diálogo e trate o fechamento\n',
    },
    editable: ['html', 'javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'estrutura',
        kind: 'test',
        code: c(`
          const dialogo = document.querySelector('dialog#confirmacao');
          assert(dialogo, 'Não há <dialog id="confirmacao">.');
          equal(dialogo.getAttribute('aria-labelledby'), 'titulo-confirmacao', 'aria-labelledby do diálogo:');
          assert(dialogo.querySelector('h2#titulo-confirmacao'), 'O título h2#titulo-confirmacao deve estar dentro do diálogo.');
          const form = dialogo.querySelector('form');
          assert(form && form.getAttribute('method') === 'dialog', 'O diálogo precisa de um <form method="dialog">.');
          const valores = [...form.querySelectorAll('button')].map((b) => b.value).sort();
          equal(valores, ['cancelar', 'excluir'], 'Valores dos botões:');
        `),
        description: 'O diálogo tem título associado e formulário method="dialog"',
        hint: '`<dialog id="confirmacao" aria-labelledby="titulo-confirmacao">` com o `h2` e o `<form method="dialog">` dentro.',
      },
      {
        id: 'modal',
        kind: 'test',
        code: c(`
          const dialogo = document.querySelector('#confirmacao');
          // O avaliador roda em um iframe fora da tela; nele, o Chromium não entrega o
          // evento close quando quem fecha é um <form method="dialog">. Se o evento
          // não chegar, a verificação o reproduz, como o navegador faz na prévia.
          const fecharPeloBotao = async (valor) => {
            let recebido = false;
            dialogo.addEventListener('close', () => (recebido = true), { once: true });
            dialogo.querySelector('button[value="' + valor + '"]').click();
            await new Promise((resolve) => setTimeout(resolve, 100));
            assert(!dialogo.open, 'Clicar em "' + valor + '" não fechou o diálogo.');
            if (!recebido) dialogo.dispatchEvent(new Event('close'));
          };
          document.querySelector('#excluir-curso').click();
          assert(dialogo.open && dialogo.matches(':modal'), 'O diálogo não abriu como modal (use showModal).');
          const focaveis = [...dialogo.querySelectorAll('button, input, select, textarea, a[href]')];
          const inicial = dialogo.querySelector('[autofocus]') ?? focaveis[0];
          equal(inicial?.value, 'cancelar', 'Botão que recebe o foco inicial (o que tem autofocus ou o primeiro):');
          await fecharPeloBotao('excluir');
          equal(document.querySelector('#status').textContent.trim(), 'Curso excluído.', 'Status depois de excluir:');
        `),
        description:
          'O botão abre um modal, o foco começa em "Cancelar" e "Excluir" fecha com a resposta',
        hint: 'No clique de `#excluir-curso`, chame `dialogo.showModal()`. No evento `close`, leia `dialogo.returnValue`.',
      },
      {
        id: 'cancelar',
        kind: 'test',
        code: c(`
          const dialogo = document.querySelector('#confirmacao');
          // O avaliador roda em um iframe fora da tela; nele, o Chromium não entrega o
          // evento close quando quem fecha é um <form method="dialog">. Se o evento
          // não chegar, a verificação o reproduz, como o navegador faz na prévia.
          const fecharPeloBotao = async (valor) => {
            let recebido = false;
            dialogo.addEventListener('close', () => (recebido = true), { once: true });
            dialogo.querySelector('button[value="' + valor + '"]').click();
            await new Promise((resolve) => setTimeout(resolve, 100));
            assert(!dialogo.open, 'Clicar em "' + valor + '" não fechou o diálogo.');
            if (!recebido) dialogo.dispatchEvent(new Event('close'));
          };
          document.querySelector('#excluir-curso').click();
          await fecharPeloBotao('cancelar');
          equal(document.querySelector('#status').textContent.trim(), 'Exclusão cancelada.', 'Status depois de cancelar:');
          document.querySelector('#excluir-curso').click();
          dialogo.close();
          await new Promise((resolve) => setTimeout(resolve, 50));
          equal(document.querySelector('#status').textContent.trim(), 'Exclusão cancelada.', 'Status ao fechar sem escolher (como no Esc):');
        `),
        description: 'Cancelar ou fechar sem escolher informa o cancelamento',
        hint: 'Antes de abrir, zere `dialogo.returnValue = ""`; ao fechar, qualquer valor diferente de "excluir" é cancelamento.',
      },
    ],
    solution: {
      explanation: [
        '`showModal()` entrega o comportamento de modal: camada superior, fundo inerte, foco movido para dentro e Esc para fechar.',
        '`<form method="dialog">` fecha o diálogo sem enviar nada e registra o `value` do botão em `returnValue`. Zerar o valor antes de abrir evita reaproveitar a resposta anterior quando a pessoa sai com Esc.',
        'Pôr o foco em "Cancelar" segue a recomendação de começar pela ação menos destrutiva.',
      ],
      code: {
        html: c(`
          <h1>Meus cursos</h1>
          <p>CSS Avançado</p>
          <button type="button" id="excluir-curso">Excluir curso</button>
          <p id="status" role="status"></p>

          <dialog id="confirmacao" aria-labelledby="titulo-confirmacao">
            <h2 id="titulo-confirmacao">Excluir o curso?</h2>
            <p>O progresso salvo neste curso também será apagado.</p>
            <form method="dialog">
              <button value="cancelar" autofocus>Cancelar</button>
              <button value="excluir">Excluir</button>
            </form>
          </dialog>
        `),
        javascript: c(`
          const dialogo = document.querySelector("#confirmacao");
          const status = document.querySelector("#status");

          document.querySelector("#excluir-curso").addEventListener("click", () => {
            dialogo.returnValue = "";
            dialogo.showModal();
          });

          dialogo.addEventListener("close", () => {
            status.textContent = dialogo.returnValue === "excluir" ? "Curso excluído." : "Exclusão cancelada.";
          });
        `),
      },
    },
  },
  {
    id: 'html-avancado-popover-ou-dialog',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'a-api-popover',
    type: 'true-false',
    modality: 'interpretacao',
    difficulty: 'medio',
    title: 'Popover ou dialog?',
    description:
      'Popovers e diálogos aparecem sobre a página, mas têm comportamentos diferentes. Avalie cada afirmação.',
    instructions: ['Considere os comportamentos estudados nas aulas 3.2 e 3.3.'],
    hints: [
      'Pergunte se a interface exige uma decisão antes de continuar (modal) ou se convive com a página (leve).',
      'Lembre a diferença entre `popover="auto"` (fechamento leve) e `popover="manual"` (fecha só por comando).',
    ],
    statements: [
      {
        id: 'menu',
        text: 'Um menu de ações que deve fechar ao clicar fora é um bom caso para `popover` no modo `auto`.',
        answer: true,
        justification:
          'O modo `auto` tem fechamento leve: fecha ao clicar fora, com Esc e quando outro popover `auto` abre.',
        hint: 'Qual modo fecha ao clicar fora?',
      },
      {
        id: 'confirmacao',
        text: 'Uma confirmação de exclusão, que precisa de resposta antes de continuar, deve usar `<dialog>` aberto com `showModal()`.',
        answer: true,
        justification:
          'A decisão bloqueia a tarefa: o modal torna o resto da página inerte e concentra o foco nas opções.',
        hint: 'A pessoa pode continuar usando a página sem responder?',
      },
      {
        id: 'inerte',
        text: 'Um popover `auto` aberto torna o restante da página inerte, como um diálogo modal.',
        answer: false,
        justification:
          'O popover fica na camada superior, mas a página continua interativa. Só `showModal()` torna o fundo inerte.',
        hint: 'É possível clicar fora de um popover aberto?',
      },
      {
        id: 'sem-js',
        text: 'Um botão com `popovertarget` abre e fecha o popover sem nenhuma linha de JavaScript.',
        answer: true,
        justification:
          'O atributo declara a relação entre o botão e o popover; o navegador cuida da abertura, do fechamento e do estado expandido.',
        hint: 'O que o atributo `popovertarget` faz sozinho?',
      },
      {
        id: 'manual',
        text: 'Um popover com `popover="manual"` fecha quando a pessoa clica fora dele.',
        answer: false,
        justification:
          'O modo `manual` fecha só por comando (um botão ou um script). É útil para notificações empilhadas.',
        hint: 'Qual é a diferença entre os modos `auto` e `manual`?',
      },
    ],
    solution: {
      explanation: [
        'Use `<dialog>` com `showModal()` quando a pessoa precisa decidir antes de continuar; use popover para conteúdo leve, que convive com a página.',
        'Os dois usam a camada superior, então nenhum depende de `z-index`.',
      ],
    },
  },
  {
    id: 'html-avancado-progress-ou-meter',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'indicadores-com-progress-e-meter',
    type: 'complete-code',
    modality: 'completar',
    difficulty: 'medio',
    title: 'Andamento ou medida?',
    description:
      'Complete o painel com o elemento adequado a cada indicador e configure as faixas do armazenamento.',
    instructions: [
      'O envio do certificado é uma tarefa em andamento (45%).',
      'O armazenamento usado (9,2 GB de 10 GB) é uma medida dentro de uma faixa conhecida.',
      'No armazenamento, até 5 GB é uso baixo e acima de 8 GB é uso alto. O ideal é usar pouco: o valor ótimo fica na faixa baixa.',
    ],
    hints: [
      'Uma barra que avança até terminar indica o andamento de uma tarefa. Uma medida que pode subir e descer, dentro de limites, é outro elemento.',
      '`low` e `high` dividem a faixa em três regiões; `optimum` indica qual região é a boa.',
      'Para "o ideal é usar pouco", o `optimum` precisa ser um valor abaixo de `low`, como 0.',
    ],
    language: 'html',
    template: c(`
      <h2>Painel do estudante</h2>
      <p id="rotulo-envio">Envio do certificado</p>
      <p><{{envio}} id="envio" aria-labelledby="rotulo-envio" max="100" value="45">45%</progress></p>

      <p id="rotulo-disco">Armazenamento</p>
      <p><{{disco}} id="disco" aria-labelledby="rotulo-disco" min="0" max="10" low="5" high="{{alto}}" optimum="{{ideal}}" value="9.2">9,2 GB de 10 GB</meter></p>
    `),
    blanks: [
      { id: 'envio', label: 'Elemento do envio', size: 8 },
      { id: 'disco', label: 'Elemento do armazenamento', size: 8 },
      { id: 'alto', label: 'Limite de uso alto', size: 3 },
      { id: 'ideal', label: 'Valor ótimo', size: 3 },
    ],
    environment: 'dom',
    checks: [
      {
        id: 'progress',
        kind: 'test',
        code: c(`
          const envio = document.querySelector('#envio');
          equal(envio?.tagName, 'PROGRESS', 'Elemento do envio:');
          equal(envio.position, 0.45, 'Posição do envio (value / max):');
        `),
        description: 'O envio usa progress',
        hint: 'Andamento de tarefa: `<progress>`.',
      },
      {
        id: 'meter',
        kind: 'test',
        code: c(`
          const disco = document.querySelector('#disco');
          equal(disco?.tagName, 'METER', 'Elemento do armazenamento:');
          equal([disco.low, disco.high, disco.value], [5, 8, 9.2], 'low, high e value:');
        `),
        description: 'O armazenamento usa meter com as faixas do enunciado',
        hint: 'Medida em uma faixa: `<meter>`. O uso alto começa em 8.',
      },
      {
        id: 'otimo',
        kind: 'test',
        code: c(`
          const disco = document.querySelector('#disco');
          assert(disco.hasAttribute('optimum'), 'Falta o atributo optimum.');
          assert(disco.optimum < disco.low, 'O valor ótimo (' + disco.optimum + ') deveria ficar abaixo de low (5): o ideal é usar pouco.');
        `),
        description: 'O valor ótimo está na faixa baixa',
        hint: 'Use `optimum="0"`: assim a faixa baixa é a boa e o valor 9,2 cai na pior.',
      },
    ],
    solution: {
      explanation: [
        '`<progress>` mostra quanto de uma tarefa foi concluído; `<meter>` mostra uma medida escalar em uma faixa conhecida (disco, bateria, nota).',
        'Com `optimum` abaixo de `low`, o navegador entende que valores altos são ruins e pode mudar a cor da barra; o texto dentro do elemento continua importante para quem não vê o gráfico.',
      ],
    },
  },
  {
    id: 'html-avancado-painel-inerte',
    courseSlug: course,
    moduleNumber: 3,
    lessonSlug: 'inert-e-o-controle-do-foco',
    type: 'write-code',
    modality: 'corrigir',
    difficulty: 'dificil',
    title: 'O foco que escapa do painel',
    description:
      'O painel de filtros esconde o fundo com `aria-hidden`, mas a tecla Tab ainda alcança os links do fundo, que o leitor de tela não anuncia. Corrija o controle do foco.',
    instructions: [
      'Ao abrir o painel, o conteúdo de `#pagina` fica **inerte** (nem foco, nem clique, nem leitor de tela) e o foco vai para o primeiro controle do painel (`#gratuitos`).',
      'Ao fechar, o fundo volta ao normal e o foco retorna ao botão "Filtros".',
      'Não use `aria-hidden` no fundo.',
    ],
    hints: [
      '`aria-hidden="true"` esconde o conteúdo das tecnologias assistivas, mas os elementos continuam focáveis: o foco cai em algo "invisível".',
      'A propriedade `inert` faz as duas coisas: remove do foco e da árvore de acessibilidade, e bloqueia cliques.',
      'Na abertura: `pagina.inert = true; gratuitos.focus();`. No fechamento: `pagina.inert = false; botaoFiltros.focus();`.',
    ],
    starter: {
      html: c(`
        <div id="pagina">
          <button type="button" id="abrir-filtros">Filtros</button>
          <main>
            <h1>Cursos</h1>
            <a href="#html">HTML Avançado</a>
            <a href="#css">CSS Avançado</a>
          </main>
        </div>
        <aside id="filtros" aria-labelledby="titulo-filtros" hidden>
          <h2 id="titulo-filtros">Filtros</h2>
          <label><input type="checkbox" id="gratuitos"> Só gratuitos</label>
          <button type="button" id="fechar-filtros">Fechar</button>
        </aside>
      `),
      javascript: c(`
        const pagina = document.querySelector("#pagina");
        const painel = document.querySelector("#filtros");

        document.querySelector("#abrir-filtros").addEventListener("click", () => {
          painel.hidden = false;
          pagina.setAttribute("aria-hidden", "true");
        });

        document.querySelector("#fechar-filtros").addEventListener("click", () => {
          painel.hidden = true;
          pagina.removeAttribute("aria-hidden");
        });
      `),
    },
    editable: ['javascript'],
    environment: 'dom',
    checks: [
      {
        id: 'abrir',
        kind: 'test',
        code: c(`
          const focos = [];
          const focar = HTMLElement.prototype.focus;
          HTMLElement.prototype.focus = function (...args) {
            focos.push(this.id);
            return focar.apply(this, args);
          };
          try {
            document.querySelector('#abrir-filtros').click();
          } finally {
            HTMLElement.prototype.focus = focar;
          }
          const pagina = document.querySelector('#pagina');
          assert(pagina.inert, 'O fundo (#pagina) não ficou inerte ao abrir o painel.');
          assert(!pagina.hasAttribute('aria-hidden'), 'O fundo ainda usa aria-hidden.');
          equal(focos.at(-1), 'gratuitos', 'Elemento que recebeu focus() ao abrir:');
        `),
        description: 'Ao abrir, o fundo fica inerte e o foco vai para o painel',
        hint: 'Troque o `aria-hidden` por `pagina.inert = true` e mova o foco com `focus()`.',
      },
      {
        id: 'fechar',
        kind: 'test',
        code: c(`
          document.querySelector('#abrir-filtros').click();
          const focos = [];
          const focar = HTMLElement.prototype.focus;
          HTMLElement.prototype.focus = function (...args) {
            focos.push(this.id);
            return focar.apply(this, args);
          };
          try {
            document.querySelector('#fechar-filtros').click();
          } finally {
            HTMLElement.prototype.focus = focar;
          }
          assert(!document.querySelector('#pagina').inert, 'O fundo continuou inerte depois de fechar.');
          assert(document.querySelector('#filtros').hidden, 'O painel deveria ficar escondido.');
          equal(focos.at(-1), 'abrir-filtros', 'Elemento que recebeu focus() ao fechar:');
        `),
        description: 'Ao fechar, o fundo volta e o foco retorna ao botão',
        hint: 'No fechamento: `pagina.inert = false;` e `document.querySelector("#abrir-filtros").focus();`.',
      },
    ],
    solution: {
      explanation: [
        '`aria-hidden` sozinho cria um problema conhecido: elementos escondidos do leitor de tela, mas ainda focáveis. A pessoa chega a um link que não é anunciado.',
        '`inert` resolve foco, clique e acessibilidade de uma vez. Como o botão "Filtros" está dentro de `#pagina`, ele também fica inerte enquanto o painel está aberto, e volta a receber o foco ao fechar.',
        'Devolver o foco ao controle que abriu o painel mantém a pessoa no mesmo ponto da página.',
      ],
      code: {
        javascript: c(`
          const pagina = document.querySelector("#pagina");
          const painel = document.querySelector("#filtros");
          const botaoFiltros = document.querySelector("#abrir-filtros");

          botaoFiltros.addEventListener("click", () => {
            painel.hidden = false;
            pagina.inert = true;
            document.querySelector("#gratuitos").focus();
          });

          document.querySelector("#fechar-filtros").addEventListener("click", () => {
            painel.hidden = true;
            pagina.inert = false;
            botaoFiltros.focus();
          });
        `),
      },
    },
  },
];
