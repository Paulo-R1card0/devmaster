import { CourseLessonContent } from '../../models/lesson-content.model';
import { css, html, MDN } from './helpers';

// HTML Intermediário — Módulo 2: Formulários e validação nativa (aulas 2.4 a 2.6)

export const MODULE_2B: CourseLessonContent = {
  'campos-de-selecao-checkbox-radio-select-e-datalist': {
    introduction: [
      'No HTML Básico (aula 5.2) você aprendeu a escolher entre `checkbox`, `radio`, `select` e `textarea` pelo número de respostas possíveis. Formulários reais trazem casos menos óbvios: uma lista com 27 estados, uma cidade que pode não estar entre as sugestões, opções agrupadas por categoria, uma resposta "Outro" que pede um texto.',
      'Nesta aula você vai usar `datalist` para sugerir valores sem limitar a resposta, `optgroup` para organizar listas longas e critérios para decidir entre controles quando várias opções parecem servir.',
    ],
    objectives: [
      'Escolher o controle de seleção pelo número de opções e de respostas permitidas',
      'Usar `datalist` para sugerir valores em um campo de texto livre',
      'Organizar listas longas com `optgroup` e definir a opção inicial com `selected`',
      'Construir o padrão "Outro" com um campo de texto ligado à opção',
      'Justificar por que `select multiple` costuma ser evitado',
    ],
    priorKnowledge: [
      '`checkbox`, `radio`, `select`, `option` e `textarea` (HTML Básico, aula 5.2).',
      '`fieldset`, `legend` e instruções ligadas ao campo (aula 2.2).',
    ],
    body: [
      { type: 'heading', text: 'Um critério para escolher o controle' },
      {
        type: 'paragraph',
        text: 'Duas perguntas resolvem quase todos os casos: **quantas respostas** a pessoa pode dar e **quantas opções** existem. Ver todas as opções na tela ajuda a decidir, mas ocupa espaço; esconder as opções em uma lista economiza espaço, mas exige abrir, rolar e lembrar.',
      },
      {
        type: 'list',
        items: [
          'Uma resposta, até cerca de 7 opções: `radio` em um `fieldset`. Todas as opções ficam visíveis e são escolhidas com um clique.',
          'Uma resposta, muitas opções conhecidas (estados, países): `select`.',
          'Várias respostas: `checkbox` em um `fieldset`, mesmo com muitas opções.',
          'Uma confirmação isolada ("Li e aceito os termos"): um único `checkbox`.',
          'Resposta livre com sugestões comuns (cidade, cargo, curso): `input` com `datalist`.',
        ],
      },
      { type: 'heading', text: '`datalist`: sugestões sem restringir' },
      {
        type: 'paragraph',
        text: 'O `datalist` fornece uma lista de sugestões a um `input`, ligada pelo atributo `list`. Ao digitar, o navegador mostra as sugestões que combinam, mas a pessoa pode escrever **qualquer** valor. É a diferença essencial para o `select`, que só aceita as opções existentes.',
      },
      {
        type: 'code',
        sample: html(`
          <label for="cidade">Cidade</label>
          <input id="cidade" name="cidade" list="cidades" autocomplete="address-level2">
          <datalist id="cidades">
            <option value="Belo Horizonte"></option>
            <option value="Recife"></option>
            <option value="Salvador"></option>
            <option value="São Paulo"></option>
          </datalist>
        `),
        explanation: [
          'O `id` do `datalist` é o valor do atributo `list` do campo.',
          'Cada `option` tem um `value`; o que é enviado é o texto digitado ou escolhido, com o `name` do `input`.',
          'A aparência das sugestões é definida pelo navegador e varia bastante. Teste em mais de um navegador e não dependa do `datalist` para uma escolha obrigatória entre opções fixas.',
        ],
      },
      { type: 'heading', text: 'Listas longas: `optgroup` e a opção inicial' },
      {
        type: 'code',
        sample: html(`
          <label for="curso">Curso de interesse</label>
          <select id="curso" name="curso" required>
            <option value="">Selecione um curso</option>
            <optgroup label="Front-end">
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="js">JavaScript</option>
            </optgroup>
            <optgroup label="Back-end">
              <option value="java">Java</option>
              <option value="sql">SQL</option>
            </optgroup>
          </select>
        `),
        explanation: [
          '`optgroup` agrupa opções com um título (`label`) que não pode ser escolhido.',
          'A primeira opção com `value=""` funciona como instrução. Com `required`, o navegador recusa o envio enquanto ela estiver selecionada, garantindo uma escolha consciente.',
          'Sem essa opção, o primeiro curso já viria selecionado, e quem não reparasse enviaria "HTML" sem ter escolhido.',
          'Para pré-selecionar uma opção de propósito (por exemplo, o estado mais comum), use `selected` nela.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Evite `select multiple`',
        text: 'Com `multiple`, a lista aceita várias escolhas, mas exige Ctrl ou Cmd + clique, algo que poucas pessoas sabem, e um clique comum desfaz todas as escolhas anteriores. No celular, o comportamento muda de novo. Para várias respostas, caixas de marcação em um `fieldset` são mais claras.',
      },
      { type: 'heading', text: 'O padrão "Outro"' },
      {
        type: 'paragraph',
        text: 'Quando a lista não cobre todos os casos, uma opção "Outro" acompanhada de um campo de texto evita forçar a pessoa a escolher algo errado. O campo deve ter rótulo próprio e ficar logo após a opção.',
      },
      {
        type: 'code',
        sample: html(`
          <fieldset>
            <legend>Como conheceu o curso?</legend>
            <input type="radio" id="indicacao" name="origem" value="indicacao">
            <label for="indicacao">Indicação</label>
            <input type="radio" id="redes" name="origem" value="redes">
            <label for="redes">Redes sociais</label>
            <input type="radio" id="outro" name="origem" value="outro">
            <label for="outro">Outro</label>
            <label for="origem-outro">Qual?</label>
            <input id="origem-outro" name="origem_outro">
          </fieldset>
        `),
        explanation: [
          'O servidor recebe `origem=outro` e o texto em `origem_outro`.',
          'Exigir o texto apenas quando "Outro" estiver marcado depende de JavaScript, tema do JavaScript Intermediário (aula 3.3). No HTML, o campo fica sempre disponível.',
        ],
      },
      {
        type: 'comparison',
        title: 'Escolha da forma de pagamento (três opções, uma resposta)',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <label for="pagamento">Pagamento</label>
              <select id="pagamento" name="pagamento" multiple>
                <option>Pix</option>
                <option>Boleto</option>
                <option>Cartão</option>
              </select>
            `),
            comment:
              '`multiple` permite escolher várias formas, o que não faz sentido aqui. As opções não têm `value`, e o texto visível vira o valor enviado: mudar o texto quebraria o servidor.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <label for="pagamento">Pagamento</label>
              <select id="pagamento" name="pagamento" required>
                <option value="">Selecione</option>
                <option value="pix">Pix</option>
                <option value="boleto">Boleto</option>
                <option value="cartao">Cartão</option>
              </select>
            `),
            comment:
              'Uma resposta, valores estáveis e escolha obrigatória. Com apenas três opções, porém, a pessoa precisa abrir a lista para descobrir o que há nela.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <fieldset>
                <legend>Forma de pagamento</legend>
                <input type="radio" id="pix" name="pagamento" value="pix" required>
                <label for="pix">Pix</label>
                <input type="radio" id="boleto" name="pagamento" value="boleto">
                <label for="boleto">Boleto</label>
                <input type="radio" id="cartao" name="pagamento" value="cartao">
                <label for="cartao">Cartão</label>
              </fieldset>
            `),
            comment:
              'Com poucas opções, todas ficam visíveis e são escolhidas com um clique. O grupo tem nome, e o envio continua obrigatório.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Preferências de um curso',
        steps: [
          'No laboratório, crie: a escolha do turno (manhã, tarde ou noite, uma resposta); os temas de interesse (cinco opções, várias respostas); o estado (lista longa); e a cidade (texto livre com sugestões).',
          'Para cada pergunta, escreva em um comentário qual controle escolheu e por quê.',
          'No campo de cidade, digite uma cidade que não está nas sugestões e confirme que o valor é aceito.',
          'Torne o estado obrigatório e confirme que o formulário não é enviado com a opção inicial.',
        ],
        sample: html(`
          <form>
            <!-- Turno: ... porque ... -->
            <!-- Temas: ... porque ... -->
            <!-- Estado: ... porque ... -->
            <!-- Cidade: ... porque ... -->
            <button type="submit">Salvar preferências</button>
          </form>
        `),
        expected:
          'Turno com `radio` em `fieldset`; temas com `checkbox` em `fieldset`; estado com `select` e uma opção inicial de `value` vazio e `required`; cidade com `input` e `datalist`. Uma cidade fora da lista é aceita, e o envio sem estado é bloqueado.',
        hint: 'Se o `datalist` não aparecer, confira se o atributo `list` do campo é igual ao `id` do `datalist`.',
      },
    ],
    mistakes: [
      {
        title: 'Usar `datalist` quando a resposta precisa ser uma das opções',
        description:
          'O `datalist` aceita qualquer texto. Para restringir a escolha, use `select` ou botões de opção.',
      },
      {
        title: '`option` sem `value`',
        description:
          'Sem `value`, o texto visível é enviado. Uma correção de grafia na interface passa a quebrar o processamento no servidor.',
      },
      {
        title: 'Primeira opção válida pré-selecionada sem intenção',
        description:
          'Sem uma opção inicial vazia, o primeiro item é enviado mesmo quando a pessoa não escolheu nada.',
      },
    ],
    reflection: [
      {
        question:
          'Um formulário pergunta o cargo da pessoa. Por que `datalist` é melhor do que `select` nesse caso?',
        answer:
          'Porque os cargos são muito variados e nenhuma lista cobre todos. O `datalist` sugere os mais comuns, poupando digitação, sem impedir uma resposta que não esteja na lista.',
      },
      {
        question:
          'Por que botões de opção podem ser mais rápidos de usar do que um `select` com as mesmas três opções?',
        answer:
          'Porque as opções já estão visíveis: basta um clique, sem abrir a lista, ler e fechar. Com poucas opções, o espaço extra ocupado compensa o esforço economizado.',
      },
    ],
    summary: [
      'Escolha o controle pelo número de respostas e de opções.',
      '`datalist` sugere valores sem restringir a resposta; `select` só aceita as opções existentes.',
      '`optgroup` organiza listas longas; uma opção inicial com `value=""` e `required` força uma escolha consciente.',
      'Para várias respostas, prefira caixas de marcação a `select multiple`.',
    ],
    glossary: [
      {
        term: '`datalist`',
        definition: 'Lista de sugestões ligada a um campo de texto pelo atributo `list`.',
      },
      {
        term: '`optgroup`',
        definition: 'Grupo de opções de um `select`, com um título que não pode ser escolhido.',
      },
      {
        term: '`selected`',
        definition: 'Atributo que define a opção escolhida inicialmente em um `select`.',
      },
      {
        term: 'Padrão "Outro"',
        definition:
          'Opção que permite uma resposta fora da lista, acompanhada de um campo de texto.',
      },
    ],
    nextStep:
      'Com os campos definidos, falta o que dispara o envio. A próxima aula trata dos botões: tipos, envio pela tecla Enter, envios alternativos e por que o botão de limpar raramente ajuda.',
    selfCheck: [
      {
        question: 'Como ligar um `input` a um `<datalist id="cargos">`?',
        answer: 'Com o atributo `list="cargos"` no `input`.',
      },
      {
        question:
          'Qual controle usar para "Quais dias você pode estudar?" com sete dias da semana?',
        answer:
          'Caixas de marcação (`checkbox`) em um `fieldset`, porque há várias respostas possíveis.',
      },
      {
        question: 'Um `datalist` impede que a pessoa envie um valor fora da lista?',
        answer: 'Não. Ele apenas sugere; qualquer texto é aceito.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: '<datalist>: The HTML Data List element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/datalist`,
      },
      {
        title: '<optgroup>: The Option Group element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/optgroup`,
      },
      {
        title: '<select>: The HTML Select element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/select`,
      },
    ],
  },

  'botoes-e-envio-do-formulario': {
    introduction: [
      'Botões parecem o elemento mais simples de um formulário, mas boa parte dos defeitos de formulários reais está neles: o botão que envia sem querer, o botão que não envia, o "Limpar" que apaga dez minutos de preenchimento, o formulário enviado duas vezes por um clique duplo.',
      'Nesta aula você vai entender os três tipos de botão, o envio implícito pela tecla Enter, os atributos que permitem a um botão enviar o formulário de outra forma (`formaction`, `formnovalidate`) e as boas práticas para o texto e o estado dos botões.',
    ],
    objectives: [
      'Diferenciar os tipos `submit`, `button` e `reset` e prever o efeito de cada um',
      'Explicar o envio implícito pela tecla Enter',
      'Configurar envios alternativos com `formaction`, `formmethod` e `formnovalidate`',
      'Justificar por que `button` é preferível a `input type="submit"` e a elementos genéricos',
      'Corrigir botões que enviam sem intenção ou que não podem ser usados pelo teclado',
    ],
    priorKnowledge: [
      'Botões com `type` declarado (HTML Básico, aula 5.1).',
      'Conjunto de dados enviado e o atributo `form` (aula 2.1).',
    ],
    body: [
      { type: 'heading', text: 'Os três tipos' },
      {
        type: 'list',
        items: [
          '`submit` (padrão dentro de um `form`): valida e envia o formulário.',
          '`button`: não faz nada sozinho. Serve para ações executadas por JavaScript, como mostrar a senha ou adicionar uma linha.',
          '`reset`: devolve todos os campos aos valores iniciais, sem confirmação.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Como `submit` é o padrão, um `<button>Mostrar senha</button>` dentro do formulário **envia** o formulário. Declarar sempre o `type` evita esse defeito, um dos mais comuns em código real.',
      },
      { type: 'heading', text: '`button` ou `input type="submit"`?' },
      {
        type: 'paragraph',
        text: 'Os dois enviam. O `input` só aceita texto no atributo `value`; o `button` aceita conteúdo, como um ícone acompanhado de texto, e é mais fácil de estilizar. Prefira `button`. O que **nunca** deve ser usado é uma `div` ou um `span` com aparência de botão: eles não recebem foco pelo Tab, não respondem a Enter e Espaço e não são anunciados como botão.',
      },
      { type: 'heading', text: 'Envio implícito: a tecla Enter' },
      {
        type: 'paragraph',
        text: 'Ao pressionar Enter em um campo de texto, o navegador envia o formulário como se o **primeiro botão de envio** tivesse sido clicado. Isso é esperado por quem usa o teclado: em uma busca, ninguém procura o botão com o mouse. Duas consequências práticas: o primeiro botão `submit` do formulário deve ser a ação principal; e um formulário sem botão de envio só é enviado pelo Enter quando tem um único campo de texto, por isso inclua sempre o botão.',
      },
      { type: 'heading', text: 'Mais de uma forma de enviar' },
      {
        type: 'paragraph',
        text: 'Alguns formulários têm duas ações, como "Publicar" e "Salvar rascunho". Os atributos `formaction`, `formmethod`, `formenctype` e `formnovalidate` no **botão** substituem, só para aquele envio, os atributos correspondentes do `form`.',
      },
      {
        type: 'code',
        sample: html(`
          <form action="/artigos/publicar" method="post">
            <label for="titulo">Título</label>
            <input id="titulo" name="titulo" required>

            <label for="texto">Texto</label>
            <textarea id="texto" name="texto" required></textarea>

            <button type="submit">Publicar</button>
            <button type="submit" formaction="/artigos/rascunho" formnovalidate>
              Salvar rascunho
            </button>
          </form>
        `),
        explanation: [
          '"Publicar" é o primeiro botão: o Enter publica, a ação principal.',
          '"Salvar rascunho" envia para outro endereço e, com `formnovalidate`, ignora a validação: um rascunho pode estar incompleto.',
          'Outra solução é dar `name` e `value` aos botões (`name="acao" value="rascunho"`) e deixar o servidor decidir, como visto na aula 2.1.',
        ],
      },
      {
        type: 'comparison',
        title: 'O botão "Limpar"',
        text: 'Botões de limpar são clicados por engano com frequência, apagando o que foi preenchido; a própria documentação do elemento desaconselha seu uso na maioria dos formulários.',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <button type="reset">Limpar</button>
              <button type="submit">Enviar</button>
            `),
            comment:
              'O "Limpar" vem primeiro e tem o mesmo peso visual do envio: quem navega pela ordem encontra primeiro a ação destrutiva, que apaga tudo sem confirmação.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <button type="submit">Enviar inscrição</button>
              <button type="reset">Limpar formulário</button>
            `),
            comment:
              'A ação principal vem primeiro e os textos descrevem o efeito. O risco de apagar tudo por engano continua.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <button type="submit">Enviar inscrição</button>
            `),
            comment:
              'Na maioria dos formulários, não há motivo para apagar tudo de uma vez: sem o `reset`, o erro simplesmente não pode acontecer. Mantenha-o só quando recomeçar do zero for uma necessidade real, como em filtros de busca.',
          },
        ],
      },
      { type: 'heading', text: 'Desativar ou não desativar' },
      {
        type: 'paragraph',
        text: 'Desativar o botão de envio até o formulário estar válido parece útil, mas esconde o motivo: o botão não recebe foco, alguns leitores de tela nem o anunciam, e a pessoa não descobre o que falta. Em geral, deixe o botão ativo e mostre as mensagens de erro no envio. Desativar faz sentido **depois** do clique, enquanto o envio está em andamento, para evitar envios duplicados, um recurso que depende de JavaScript.',
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Texto do botão',
        text: 'Descreva a ação com um verbo e, se possível, o objeto: "Criar conta", "Salvar alterações", "Buscar cursos". Evite "OK", "Enviar" e "Clique aqui", que obrigam a ler o resto da página para entender o efeito.',
      },
      {
        type: 'practice',
        title: 'Duas ações em um formulário',
        steps: [
          'No laboratório, crie um formulário de comentário com nome (obrigatório) e comentário (obrigatório).',
          'Adicione o botão "Publicar comentário" e o botão "Pré-visualizar", que deve enviar para `/previa` sem exigir os campos obrigatórios.',
          'Adicione um botão "Mostrar dicas de formatação" que **não** envie o formulário.',
          'Preencha só o comentário, pressione Enter no campo de nome e observe qual ação acontece. Depois teste cada botão e confira as mensagens no console do laboratório.',
        ],
        sample: html(`
          <form action="/comentarios" method="post">
            <label for="nome">Nome</label>
            <input id="nome" name="nome" required>
            <label for="comentario">Comentário</label>
            <textarea id="comentario" name="comentario" required></textarea>
            <!-- botões aqui -->
          </form>
        `),
        expected:
          'Enter e "Publicar comentário" disparam a validação e acusam o nome vazio. "Pré-visualizar" (com `formaction="/previa"` e `formnovalidate`) envia mesmo incompleto, e o console do laboratório registra o envio simulado. "Mostrar dicas", com `type="button"`, não envia nada.',
        hint: 'O primeiro botão de envio do formulário é o acionado pelo Enter: coloque "Publicar comentário" antes de "Pré-visualizar".',
      },
    ],
    mistakes: [
      {
        title: 'Botão sem `type` para ações de JavaScript',
        description:
          'Dentro de um `form`, ele envia o formulário. Use `type="button"` em botões que não devem enviar.',
      },
      {
        title: '`div` com aparência de botão',
        description:
          'Não recebe foco, não responde ao teclado e não é anunciada como botão. Use `button`.',
      },
      {
        title: 'Desativar o envio até o formulário ficar válido',
        description:
          'A pessoa não descobre o que falta, e o botão desativado pode nem ser anunciado. Deixe-o ativo e explique os erros.',
      },
      {
        title: 'Ação secundária antes da principal',
        description:
          'O Enter aciona o primeiro botão de envio. Se ele for "Excluir" ou "Cancelar", o atalho mais natural dispara a ação errada.',
      },
    ],
    reflection: [
      {
        question: 'Por que o envio implícito pelo Enter é importante para a acessibilidade?',
        answer:
          'Porque quem usa só o teclado pode enviar o formulário a partir do campo em que está, sem percorrer a página até o botão. É um comportamento esperado em qualquer formulário.',
      },
      {
        question: 'Em que situação `formnovalidate` é adequado, e em que situação seria um erro?',
        answer:
          'É adequado em ações que aceitam dados incompletos, como salvar rascunho ou pré-visualizar. Seria um erro na ação principal, porque o servidor passaria a receber dados que não foram conferidos nem no navegador.',
      },
    ],
    summary: [
      'Declare sempre o `type`: `submit` envia, `button` não faz nada sozinho, `reset` apaga tudo.',
      'O Enter em um campo aciona o primeiro botão de envio: ele deve ser a ação principal.',
      '`formaction`, `formmethod` e `formnovalidate` permitem envios alternativos a partir do botão.',
      'Prefira `button` a `input type="submit"`, e nunca use elementos genéricos como botões.',
      'Evite botões de limpar e não desative o envio para "forçar" a validação.',
    ],
    glossary: [
      {
        term: 'Envio implícito',
        definition: 'Envio do formulário pela tecla Enter, que aciona o primeiro botão de envio.',
      },
      {
        term: '`formaction`',
        definition: 'Atributo do botão que substitui o `action` do formulário naquele envio.',
      },
      {
        term: '`formnovalidate`',
        definition: 'Atributo do botão que envia o formulário sem a validação nativa.',
      },
      {
        term: 'Envio duplicado',
        definition: 'Mesmo formulário enviado duas vezes, por clique duplo ou impaciência.',
      },
    ],
    nextStep:
      'Os botões disparam a validação nativa. A próxima aula aprofunda essa validação: padrões com `pattern`, passos com `step`, estilos de campos inválidos e mensagens que ajudam a corrigir.',
    selfCheck: [
      {
        question: 'Qual é o tipo de um `button` sem `type` dentro de um `form`?',
        answer: '`submit`.',
      },
      {
        question:
          'O que acontece ao pressionar Enter em um campo de texto de um formulário com dois botões de envio?',
        answer: 'O formulário é enviado como se o primeiro botão de envio tivesse sido clicado.',
      },
      {
        question: 'Que atributo faz um botão enviar o formulário sem validar os campos?',
        answer: '`formnovalidate`.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: '<button>: The Button element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/button`,
      },
      {
        title: 'Implicit submission',
        source: 'WHATWG HTML Living Standard',
        url: 'https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#implicit-submission',
      },
      {
        title: '<input type="reset">',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/input/reset`,
      },
    ],
  },

  'validacao-nativa-required-pattern-min-e-max': {
    introduction: [
      'O HTML Básico (aula 5.3) apresentou as regras de validação (`required`, `min`, `max`, `minlength`, `maxlength` e `pattern`) e mostrou que o navegador bloqueia o envio quando uma regra é violada. Nesta aula, o foco é **projetar** a validação: escrever padrões que aceitam o que devem aceitar, combinar regras, mostrar o estado dos campos sem acusar erro antes da hora e orientar a correção.',
      'Você também vai conhecer os estados de validade que o navegador calcula para cada campo. Eles são a base da validação com JavaScript, aprofundada no JavaScript Intermediário (aula 3.3).',
    ],
    objectives: [
      'Escrever expressões em `pattern` que aceitam todos os formatos válidos de um dado',
      'Combinar `min`, `max` e `step` para restringir valores numéricos e datas',
      'Estilizar campos válidos e inválidos com `:user-invalid` sem acusar erro antes do preenchimento',
      'Prever qual estado de validade o navegador atribui a um valor',
      'Avaliar se uma regra de validação ajuda ou atrapalha o preenchimento',
    ],
    priorKnowledge: [
      'Regras `required`, `min`, `max`, `minlength`, `maxlength` e `pattern` (HTML Básico, aula 5.3).',
      'Instruções ligadas ao campo com `aria-describedby` (aula 2.2) e o uso de `inputmode` (aula 2.3).',
      'Pseudo-classes no CSS (CSS Básico, aula 2.3).',
    ],
    body: [
      { type: 'heading', text: 'Como o `pattern` é aplicado' },
      {
        type: 'paragraph',
        text: 'O `pattern` é uma expressão regular aplicada ao **valor inteiro** do campo: o navegador acrescenta implicitamente o início e o fim, então `[0-9]{3}` aceita "123", mas não "1234" nem "a123". Ele só é verificado quando o campo **tem valor**: campo vazio passa no `pattern`, e é o `required` que trata a ausência.',
      },
      {
        type: 'list',
        items: [
          '`[0-9]` ou `\\d`: um algarismo. `[A-Za-z]`: uma letra sem acento.',
          '`{n}`: exatamente n vezes; `{n,m}`: de n a m vezes; `?`: opcional; `+`: uma ou mais.',
          '`(a|b)`: uma alternativa ou outra.',
          'Pontos, hífens e parênteses fora dos colchetes têm significado especial; para usar o caractere literal, escape com `\\`: `\\.`, `\\(`.',
        ],
      },
      {
        type: 'code',
        sample: html(`
          <label for="cpf">CPF</label>
          <p id="cpf-formato">11 algarismos, com ou sem pontos e hífen.</p>
          <input id="cpf" name="cpf" inputmode="numeric" required
                 aria-describedby="cpf-formato"
                 pattern="[0-9]{3}\\.?[0-9]{3}\\.?[0-9]{3}-?[0-9]{2}">
        `),
        explanation: [
          'Aceita "12345678901" e "123.456.789-01": os pontos e o hífen são opcionais (`?`).',
          'O `pattern` confere o **formato**, não se o CPF existe ou se os dígitos verificadores estão corretos. Essa verificação é do JavaScript e, principalmente, do servidor.',
          'Um padrão rígido demais ("só com pontos") recusa dados corretos e frustra quem preenche. Aceite variações e normalize no servidor.',
        ],
      },
      { type: 'heading', text: 'Números e datas: `min`, `max` e `step`' },
      {
        type: 'paragraph',
        text: '`step` define os valores permitidos a partir do mínimo: com `min="0"` e `step="0.5"`, valem 0, 0,5, 1... O padrão de `type="number"` é `step="1"`, por isso "2,5" é recusado em um campo numérico sem `step`, um defeito comum em campos de preço. Para aceitar qualquer casa decimal, use `step="any"`. Em `type="date"`, `min` e `max` usam o formato `AAAA-MM-DD`.',
      },
      {
        type: 'code',
        sample: html(`
          <label for="valor">Valor da doação (R$)</label>
          <input type="number" id="valor" name="valor" min="5" step="0.01" required>

          <label for="data">Data da visita</label>
          <input type="date" id="data" name="data" min="2026-01-05" max="2026-12-18">
        `),
      },
      { type: 'heading', text: 'Os estados de validade' },
      {
        type: 'paragraph',
        text: 'Para cada campo, o navegador calcula um conjunto de estados, disponível no JavaScript em `campo.validity`. Conhecer os nomes ajuda a entender as mensagens e a escrever as suas próprias depois.',
      },
      {
        type: 'list',
        items: [
          '`valueMissing`: `required` sem valor.',
          '`typeMismatch`: valor fora do formato do tipo (e-mail sem @, endereço sem protocolo em `url`).',
          '`patternMismatch`: valor que não combina com o `pattern`.',
          '`tooShort` e `tooLong`: fora de `minlength` e `maxlength`.',
          '`rangeUnderflow`, `rangeOverflow` e `stepMismatch`: fora de `min`, `max` e `step`.',
          '`badInput`: o navegador não consegue converter o que foi digitado (letras em um campo numérico).',
        ],
      },
      { type: 'heading', text: 'Mostrando o estado: `:invalid` e `:user-invalid`' },
      {
        type: 'paragraph',
        text: 'A pseudo-classe `:invalid` vale para todo campo inválido, **inclusive** um campo obrigatório que a pessoa nem começou a preencher. Estilizá-la com borda vermelha faz o formulário inteiro aparecer "errado" ao abrir a página. A pseudo-classe `:user-invalid` só vale depois que a pessoa interagiu com o campo (alterou e saiu dele, ou tentou enviar). É a escolha adequada para mostrar erros.',
      },
      {
        type: 'code',
        sample: css(`
          input:user-invalid {
            border-color: #b42318;
            outline: 2px solid #b42318;
          }

          input:user-invalid + .erro {
            display: block;
          }

          .erro {
            display: none;
            color: #b42318;
          }
        `),
        explanation: [
          'A cor não pode ser o único sinal do erro (critério 1.4.1 da WCAG): a mensagem em texto aparece junto.',
          'A mensagem escondida com `display: none` não é anunciada. Anunciar a mensagem ao aparecer exige JavaScript (`aria-describedby` e `aria-invalid`), como visto no JavaScript Básico, aula 5.5.',
          '`:user-invalid` é suportada pelos navegadores atuais (Chrome e Edge 119, Firefox 88, Safari 16.5 ou posteriores).',
        ],
      },
      {
        type: 'comparison',
        title: 'Validação de um campo de quantidade de ingressos',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <label for="qtd">Ingressos</label>
              <input id="qtd" name="ingressos" pattern="[1-4]" required>
              <style>input:invalid { border: 2px solid red; }</style>
            `),
            comment:
              'Um `pattern` para quantidade impede o uso das setas e não informa o limite. Com `:invalid`, o campo aparece vermelho antes de qualquer preenchimento, e a regra só é conhecida ao errar.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <label for="qtd">Ingressos</label>
              <input type="number" id="qtd" name="ingressos" min="1" max="4" value="1" required>
            `),
            comment:
              'Tipo numérico com `min` e `max`: o navegador valida a faixa e oferece as setas. A regra ainda não está escrita para quem preenche.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <label for="qtd">Ingressos</label>
              <p id="qtd-limite">De 1 a 4 por pessoa.</p>
              <input type="number" id="qtd" name="ingressos" min="1" max="4" value="1"
                     required aria-describedby="qtd-limite">
              <style>input:user-invalid { outline: 2px solid #b42318; }</style>
            `),
            comment:
              'O limite é informado antes do preenchimento e anunciado com o campo, e o destaque de erro só aparece depois que a pessoa interage.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'A validação do navegador é uma ajuda, não uma proteção',
        text: 'Qualquer pessoa pode remover atributos pelo DevTools ou enviar dados sem usar o formulário. A validação no navegador melhora a experiência; o servidor precisa validar tudo de novo.',
      },
      {
        type: 'practice',
        title: 'Validação de uma inscrição',
        steps: [
          'No laboratório, crie um formulário com: telefone com DDD (aceite "(81) 99999-0000" e "81999990000"), idade entre 16 e 99 anos e valor de contribuição em reais com centavos, a partir de R$ 10.',
          'Escreva uma instrução para cada campo e ligue-a com `aria-describedby`.',
          'Estilize os erros com `:user-invalid` e uma mensagem em texto.',
          'Teste valores no limite (15, 16, 99, 100; 9,99 e 10,00) e anote o estado de validade esperado para cada um.',
        ],
        sample: html(`
          <form>
            <label for="tel">Celular com DDD</label>
            <input id="tel" name="tel" type="tel" required>
            <!-- idade e contribuição -->
            <button type="submit">Inscrever-se</button>
          </form>
        `),
        expected:
          'Um `pattern` como `\\(?[0-9]{2}\\)? ?[0-9]{4,5}-?[0-9]{4}` aceita os dois formatos do telefone. A idade usa `type="number"` com `min="16"` e `max="99"`; a contribuição, `min="10"` e `step="0.01"`. 15 e 100 geram `rangeUnderflow` e `rangeOverflow`; sem `step`, "10,50" geraria `stepMismatch`. Nenhum campo aparece com erro antes da interação.',
        hint: 'Teste o `pattern` com cada formato antes de testar os outros campos: escape os parênteses com `\\(` e `\\)`.',
      },
    ],
    mistakes: [
      {
        title: 'Estilizar `:invalid` para mostrar erros',
        description:
          'Campos obrigatórios vazios são inválidos desde o início: o formulário abre cheio de erros. Use `:user-invalid`.',
      },
      {
        title: 'Esquecer o `step` em valores decimais',
        description:
          'Sem `step`, campos numéricos aceitam só inteiros a partir do mínimo, e "12,50" é recusado.',
      },
      {
        title: 'Padrões que exigem um único formato',
        description:
          'Exigir pontos e hífen no CPF, ou parênteses no telefone, recusa dados corretos. Aceite variações e informe o formato.',
      },
      {
        title: 'Confiar no `pattern` para verificar se o dado existe',
        description:
          'O padrão verifica o formato. Se o CPF é válido ou se o e-mail existe é tarefa do JavaScript e do servidor.',
      },
    ],
    reflection: [
      {
        question:
          'Por que um padrão de validação muito rígido pode reduzir a qualidade dos dados em vez de aumentá-la?',
        answer:
          'Porque pessoas com dados corretos em outro formato são recusadas e acabam desistindo ou inventando um valor que passe na regra. Aceitar variações e normalizar no servidor produz mais dados corretos.',
      },
      {
        question: 'Qual a diferença prática entre `:invalid` e `:user-invalid` para quem preenche?',
        answer:
          'Com `:invalid`, os campos obrigatórios aparecem com erro antes de qualquer ação, o que parece acusação. Com `:user-invalid`, o erro só aparece depois da interação, quando a pessoa pode de fato corrigi-lo.',
      },
    ],
    summary: [
      '`pattern` é aplicado ao valor inteiro e só quando o campo tem valor; `required` trata o campo vazio.',
      '`min`, `max` e `step` restringem números e datas; use `step="0.01"` ou `step="any"` para decimais.',
      'O navegador calcula estados como `valueMissing`, `patternMismatch` e `rangeOverflow`, usados depois no JavaScript.',
      'Mostre erros com `:user-invalid` e texto, nunca só com cor.',
      'A validação nativa melhora a experiência; o servidor valida de novo.',
    ],
    glossary: [
      {
        term: 'Expressão regular',
        definition: 'Padrão de texto usado em `pattern` para descrever os valores aceitos.',
      },
      {
        term: '`step`',
        definition: 'Intervalo entre os valores válidos de um campo numérico ou de data.',
      },
      {
        term: 'Estado de validade',
        definition: 'Motivo, calculado pelo navegador, pelo qual um campo é válido ou inválido.',
      },
      {
        term: '`:user-invalid`',
        definition: 'Pseudo-classe de campos inválidos com os quais a pessoa já interagiu.',
      },
    ],
    nextStep:
      'O módulo de formulários termina aqui; o projeto guiado do curso, o formulário de cadastro, reúne as seis aulas. O próximo módulo trata de outro tipo de conteúdo: áudio, vídeo e incorporações.',
    selfCheck: [
      {
        question:
          'Um campo com `pattern="[0-9]{5}"` e sem `required` é enviado vazio. Ele é válido?',
        answer: 'Sim. O `pattern` só é verificado quando há valor.',
      },
      {
        question: 'Que atributos aceitam valores de R$ 1,00 a R$ 500,00 com centavos?',
        answer: '`type="number"`, `min="1"`, `max="500"` e `step="0.01"`.',
      },
      {
        question: 'Qual estado de validade corresponde a "abc" em um campo `type="email"`?',
        answer: '`typeMismatch`.',
      },
    ],
    estimatedMinutes: 60,
    references: [
      {
        title: 'Client-side form validation',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Extensions/Forms/Form_validation`,
      },
      {
        title: 'HTML attribute: pattern',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Attributes/pattern`,
      },
      {
        title: ':user-invalid',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/CSS/Reference/Selectors/:user-invalid`,
      },
      {
        title: 'ValidityState',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/API/ValidityState`,
      },
    ],
  },
};
