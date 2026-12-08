import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, MDN, text } from './helpers';

// HTML Básico — Módulo 4: Listas e tabelas (aulas 4.4 e 4.5)

export const MODULE_4B: CourseLessonContent = {
  'cabecalhos-legendas-e-mesclagem-de-celulas': {
    introduction: [
      'A tabela da aula anterior já associava dados a cabeçalhos, mas não tinha título, não separava a linha de cabeçalhos dos dados e não permitia células que ocupam mais de uma coluna. Tabelas reais precisam de tudo isso: um boletim tem legenda, um horário tem intervalos que ocupam a semana inteira.',
      'Nesta aula você vai acrescentar legenda com `caption`, agrupar linhas com `thead`, `tbody` e `tfoot`, declarar a direção dos cabeçalhos com `scope` e mesclar células com `colspan` e `rowspan`, sem prejudicar a leitura.',
    ],
    objectives: [
      'Usar `caption` para dar título à tabela',
      'Agrupar linhas com `thead`, `tbody` e `tfoot`',
      'Usar `scope` para indicar se o cabeçalho é de coluna ou de linha',
      'Combinar células com `colspan` e `rowspan`, mantendo o número de colunas coerente',
      'Avaliar se uma mesclagem prejudica a leitura da tabela',
    ],
    priorKnowledge: ['Montar tabelas com `table`, `tr`, `th` e `td` (aula 4.3).'],
    body: [
      { type: 'heading', text: 'Legenda com `caption`' },
      {
        type: 'paragraph',
        text: 'O `caption` é o título da tabela. Ele fica logo depois da abertura do `table` e é anunciado por leitores de tela antes do conteúdo, permitindo decidir se vale a pena percorrê-la. Um título em parágrafo acima da tabela não tem essa associação.',
      },
      { type: 'heading', text: 'Grupos de linhas' },
      {
        type: 'code',
        sample: html(`
          <table>
            <caption>Gastos do primeiro trimestre</caption>
            <thead>
              <tr>
                <th scope="col">Mês</th>
                <th scope="col">Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Janeiro</th>
                <td>R$ 320,00</td>
              </tr>
              <tr>
                <th scope="row">Fevereiro</th>
                <td>R$ 280,00</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td>R$ 600,00</td>
              </tr>
            </tfoot>
          </table>
        `),
        explanation: [
          '`thead` agrupa as linhas de cabeçalho; `tbody`, as linhas de dados; e `tfoot`, as de resumo, como totais.',
          'Os grupos ajudam o CSS (por exemplo, fixar o cabeçalho ao rolar) e a impressão: em tabelas longas, o navegador pode repetir o `thead` em cada página impressa.',
          '`scope="col"` indica que o cabeçalho vale para a coluna abaixo dele; `scope="row"`, para a linha à direita.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Quando o `scope` faz diferença',
        text: 'Em tabelas simples, os navegadores costumam deduzir a direção dos cabeçalhos. Em tabelas com cabeçalhos de linha e coluna ao mesmo tempo, a dedução pode falhar. Declarar `scope` sempre torna a associação explícita e não custa nada.',
      },
      { type: 'heading', text: 'Mesclagem de células' },
      {
        type: 'paragraph',
        text: '`colspan="n"` faz a célula ocupar `n` colunas; `rowspan="n"` faz a célula ocupar `n` linhas. A regra de ouro: depois de mesclar, **some as células de cada linha**, contando os `colspan` e as células que descem de linhas anteriores por `rowspan`. Todas as linhas devem totalizar o mesmo número de colunas.',
      },
      {
        type: 'example',
        title: 'Um horário com intervalo',
        text: 'O intervalo acontece em todos os dias, por isso ocupa as três colunas de dias.',
        sample: html(`
          <table>
            <caption>Horário da turma A</caption>
            <thead>
              <tr>
                <th scope="col">Horário</th>
                <th scope="col">Segunda</th>
                <th scope="col">Terça</th>
                <th scope="col">Quarta</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">8h</th>
                <td rowspan="2">Laboratório de HTML</td>
                <td>Lógica</td>
                <td>Lógica</td>
              </tr>
              <tr>
                <th scope="row">9h</th>
                <td>CSS</td>
                <td>CSS</td>
              </tr>
              <tr>
                <th scope="row">10h</th>
                <td colspan="3">Intervalo</td>
              </tr>
            </tbody>
          </table>
        `),
        explanation: [
          'Na linha das 8h, o laboratório tem `rowspan="2"` e ocupa também a segunda-feira das 9h. Por isso, a linha das 9h tem só duas células de dados: a de segunda já está ocupada.',
          'Na linha das 10h, `colspan="3"` faz o intervalo ocupar segunda, terça e quarta.',
          'Contagem: todas as linhas somam 4 colunas (1 cabeçalho + 3 dias).',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        text: 'Mesclagens tornam a tabela mais difícil de percorrer por leitor de tela e de adaptar a telas pequenas. Mescle quando a informação realmente ocupa várias células, como o intervalo. Se a mesclagem servir só para "enfeitar", ou a tabela ficar confusa, considere dividi-la em duas tabelas mais simples.',
      },
      {
        type: 'comparison',
        title: 'O total de uma tabela de gastos',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <p><b>Gastos do trimestre</b></p>
              <table>
                <tr><td><b>Mês</b></td><td><b>Valor</b></td></tr>
                <tr><td>Janeiro</td><td>R$ 320,00</td></tr>
                <tr><td colspan="3">Total: R$ 320,00</td></tr>
              </table>
            `),
            comment:
              'O título está fora da tabela, os cabeçalhos são `td` em negrito e o `colspan="3"` cria uma terceira coluna que não existe nas outras linhas.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <table>
                <caption>Gastos do trimestre</caption>
                <tr><th>Mês</th><th>Valor</th></tr>
                <tr><td>Janeiro</td><td>R$ 320,00</td></tr>
                <tr><td>Total</td><td>R$ 320,00</td></tr>
              </table>
            `),
            comment:
              'Legenda e cabeçalhos corretos e número de colunas coerente. Mas o total está misturado aos dados, e os nomes dos meses não estão marcados como cabeçalhos de linha.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <table>
                <caption>Gastos do trimestre</caption>
                <thead>
                  <tr><th scope="col">Mês</th><th scope="col">Valor</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Janeiro</th><td>R$ 320,00</td></tr>
                </tbody>
                <tfoot>
                  <tr><th scope="row">Total</th><td>R$ 320,00</td></tr>
                </tfoot>
              </table>
            `),
            comment:
              'Os grupos de linhas separam cabeçalho, dados e resumo, e cada cabeçalho declara sua direção. Não houve necessidade de mesclar células.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Completando o horário',
        steps: [
          'Recrie a tabela "Horário da turma A" do exemplo e confirme no navegador que o laboratório ocupa duas linhas e o intervalo, três colunas.',
          'Acrescente uma linha às 11h em que uma palestra ocupa terça e quarta, e segunda tem "Projeto".',
          'Some as células de cada linha, contando `colspan` e as células que descem por `rowspan`, e confirme que todas somam 4.',
          'Valide a tabela no validador do W3C.',
        ],
        expected:
          'A nova linha tem `<th scope="row">11h</th>`, `<td>Projeto</td>` e `<td colspan="2">Palestra</td>`, somando 4 colunas. O validador não aponta "Table column ... established by element ... has no cells beginning in it" nem erros de linhas com larguras diferentes.',
        hint: 'Se uma célula aparecer "empurrada" para uma coluna extra à direita, alguma linha tem células a mais. Lembre-se das células ocupadas por `rowspan` das linhas anteriores.',
      },
    ],
    mistakes: [
      {
        title: 'Esquecer as células ocupadas por `rowspan`',
        description:
          'Na linha seguinte a um `rowspan="2"`, a célula daquela coluna já está ocupada. Escrevê-la de novo cria uma coluna extra.',
      },
      {
        title: 'Título da tabela fora dela',
        description:
          'Um parágrafo ou título acima da tabela não é associado a ela. Use `caption` como primeiro filho do `table`.',
      },
      {
        title: 'Mesclar por estética',
        description:
          'Mesclagens desnecessárias complicam a leitura por leitor de tela e a adaptação ao celular. Mescle apenas quando a informação ocupa realmente várias células.',
      },
    ],
    reflection: [
      {
        question: 'Por que o `caption` é preferível a um título acima da tabela?',
        answer:
          'Porque ele faz parte da tabela: leitores de tela o anunciam ao entrar nela e o usam para identificá-la na lista de tabelas da página. Um título solto não tem essa associação.',
      },
      {
        question: 'Quando vale mais dividir uma tabela em duas do que usar várias mesclagens?',
        answer:
          'Quando as mesclagens tornam difícil saber a que cabeçalhos uma célula pertence. Duas tabelas simples, cada uma com sua legenda, costumam ser mais fáceis de ler, de navegar por leitor de tela e de adaptar a telas pequenas.',
      },
    ],
    summary: [
      '`caption` dá título à tabela e deve ser o primeiro filho do `table`.',
      '`thead`, `tbody` e `tfoot` separam cabeçalho, dados e resumo.',
      '`scope="col"` e `scope="row"` declaram a direção dos cabeçalhos.',
      '`colspan` e `rowspan` mesclam células; todas as linhas devem somar o mesmo número de colunas.',
    ],
    glossary: [
      { term: '`caption`', definition: 'Legenda (título) da tabela.' },
      {
        term: 'Grupo de linhas',
        definition: 'Conjunto de linhas marcado com `thead`, `tbody` ou `tfoot`.',
      },
      {
        term: '`scope`',
        definition: 'Atributo que indica se o `th` vale para a coluna ou para a linha.',
      },
      { term: '`colspan`', definition: 'Número de colunas ocupadas por uma célula.' },
      { term: '`rowspan`', definition: 'Número de linhas ocupadas por uma célula.' },
    ],
    nextStep:
      'Você já domina listas e tabelas. A última aula do módulo reúne os dois temas e propõe critérios para decidir, diante de um conjunto de informações, qual estrutura usar.',
    selfCheck: [
      {
        question:
          'Uma tabela tem 4 colunas. Na linha do intervalo há uma célula de horário e uma célula de dado. Qual `colspan` essa célula de dado precisa?',
        answer: '`colspan="3"`, para que a linha some 4 colunas.',
      },
      {
        question: 'Qual atributo indica que "Janeiro" é cabeçalho da linha?',
        answer: '`scope="row"` no `th`.',
      },
      {
        question: 'Onde fica o `caption`?',
        answer: 'Logo depois da tag de abertura `table`, como primeiro filho.',
      },
    ],
    estimatedMinutes: 55,
    references: [
      {
        title: 'HTML table advanced features and accessibility',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/Table_accessibility`,
      },
      {
        title: '<th>: The Table Header element',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/HTML/Reference/Elements/th`,
      },
      {
        title: 'Tables with irregular headers',
        source: 'W3C WAI',
        url: 'https://www.w3.org/WAI/tutorials/tables/irregular/',
      },
    ],
  },

  'quando-usar-listas-e-quando-usar-tabelas': {
    introduction: [
      'Você conhece agora três estruturas para conjuntos de informações: listas, listas de descrição e tabelas. Diante de um conteúdo real, porém, a escolha nem sempre é óbvia. Contatos de uma empresa são lista de descrição ou tabela? Um cardápio é lista ou tabela?',
      'Nesta aula você vai aplicar critérios para escolher a estrutura adequada, justificar a escolha e reestruturar conteúdos marcados de forma inadequada.',
    ],
    objectives: [
      'Classificar conjuntos de informações por sua natureza: itens, pares ou dados cruzados',
      'Escolher entre lista, lista de descrição e tabela para um conteúdo',
      'Justificar a escolha da estrutura com critérios explícitos',
      'Corrigir um conteúdo marcado com a estrutura inadequada',
    ],
    priorKnowledge: [
      'Criar listas ordenadas, não ordenadas, aninhadas e de descrição (aulas 4.1 e 4.2).',
      'Montar tabelas com cabeçalhos, legenda e grupos (aulas 4.3 e 4.4).',
    ],
    body: [
      { type: 'heading', text: 'Três perguntas para decidir' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Cada informação faz sentido sozinha?** Se sim, trata-se de itens: use uma **lista**. Depois, pergunte se a ordem importa (`ol`) ou não (`ul`).',
          '**As informações vêm em pares de nome e valor, ou termo e explicação?** Se sim, use uma **lista de descrição** (`dl`).',
          '**Cada informação depende de dois critérios ao mesmo tempo, a linha e a coluna?** Se sim, e há vários registros com os mesmos atributos, use uma **tabela**.',
        ],
      },
      {
        type: 'example',
        title: 'Aplicando as perguntas',
        text: 'Quatro conteúdos de um mesmo site e a estrutura de cada um.',
        sample: text(
          `
          Links do menu              → ul (itens independentes, sem ordem)
          Passos para se inscrever   → ol (itens em sequência)
          Contato: telefone, e-mail  → dl (pares de nome e valor de um único registro)
          Preços por produto e tamanho → table (cada preço depende de produto e tamanho)
          `,
          'Classificação',
        ),
      },
      { type: 'heading', text: 'O caso dos vários registros' },
      {
        type: 'paragraph',
        text: 'Um único registro com atributos (o contato de **uma** empresa) é uma lista de descrição. Vários registros com os **mesmos** atributos (o contato de **várias** filiais) formam uma tabela: as filiais são as linhas, e os atributos, as colunas. A tabela permite comparar os registros, por exemplo, ver quais filiais abrem aos sábados.',
      },
      {
        type: 'code',
        sample: html(`
          <table>
            <caption>Contatos das filiais</caption>
            <thead>
              <tr>
                <th scope="col">Filial</th>
                <th scope="col">Telefone</th>
                <th scope="col">Abre aos sábados</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Centro</th><td>(11) 5555-0001</td><td>Sim</td></tr>
              <tr><th scope="row">Zona Norte</th><td>(11) 5555-0002</td><td>Não</td></tr>
            </tbody>
          </table>
        `),
      },
      { type: 'heading', text: 'Quando a resposta depende do uso' },
      {
        type: 'paragraph',
        text: 'Um cardápio com nome e preço de cada prato pode ser uma lista (cada prato é um item) ou uma tabela (pratos nas linhas, preço na coluna). Se houver uma única informação além do nome, a lista é mais simples e se adapta melhor ao celular. Se houver várias informações a comparar (preço, porção, calorias), a tabela é mais adequada. A decisão é técnica: justifique-a pelo tipo de leitura que a pessoa vai fazer.',
      },
      {
        type: 'comparison',
        title: 'Os contatos de uma única empresa',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <table>
                <tr><td>Telefone</td><td>(11) 5555-0000</td></tr>
                <tr><td>E-mail</td><td>contato@exemplo.com</td></tr>
              </table>
            `),
            comment:
              'Uma tabela sem cabeçalhos, usada para alinhar rótulos e valores. Não há dados cruzados: cada linha é um par isolado, e o leitor de tela anuncia uma tabela que não compara nada.',
          },
          {
            verdict: 'correta',
            sample: html(`
              <ul>
                <li>Telefone: (11) 5555-0000</li>
                <li>E-mail: contato@exemplo.com</li>
              </ul>
            `),
            comment:
              'É um conjunto de itens e funciona bem. Mas a relação entre o rótulo e o valor fica apenas no texto, sem marcação.',
          },
          {
            verdict: 'melhor',
            sample: html(`
              <dl>
                <dt>Telefone</dt>
                <dd><a href="tel:+551155550000">(11) 5555-0000</a></dd>
                <dt>E-mail</dt>
                <dd><a href="mailto:contato@exemplo.com">contato@exemplo.com</a></dd>
              </dl>
            `),
            comment:
              'A lista de descrição marca os pares de nome e valor. Os links `tel:` e `mailto:` permitem ligar ou escrever com um toque.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Escolhendo e justificando',
        steps: [
          'Para cada conteúdo, escolha a estrutura e escreva a justificativa em uma frase: (a) regras de uma biblioteca; (b) horário de funcionamento de segunda a domingo; (c) comparação de três planos de internet por preço, velocidade e franquia; (d) ficha técnica de um filme.',
          'Implemente o item (c) com legenda, cabeçalhos e `scope`.',
          'Implemente o item (d) com a estrutura escolhida.',
        ],
        expected:
          'Respostas esperadas: (a) `ul`, ou `ol` se as regras forem numeradas no regulamento; (b) `dl` (dia e horário) ou tabela de duas colunas, ambas aceitáveis se justificadas; (c) tabela, porque cada valor depende do plano e do atributo; (d) `dl`, porque é um único registro com pares de nome e valor. A tabela do item (c) tem `caption`, `thead` com `scope="col"` e o nome de cada plano em `th scope="row"`.',
        hint: 'Para cada conteúdo, faça as três perguntas na ordem. A primeira resposta "sim" indica a estrutura.',
      },
    ],
    mistakes: [
      {
        title: 'Tabela para um único registro',
        description:
          'Pares de rótulo e valor de uma única coisa não formam dados cruzados. Use uma lista de descrição.',
      },
      {
        title: 'Lista para dados que precisam ser comparados',
        description:
          'Planos com preço, velocidade e franquia em listas separadas obrigam a pessoa a memorizar valores para comparar. Com uma tabela, a comparação é direta.',
      },
      {
        title: 'Escolher pela aparência desejada',
        description:
          'Alinhamento em colunas pode ser obtido com CSS em qualquer estrutura. Escolha pela natureza da informação.',
      },
    ],
    reflection: [
      {
        question: 'Por que a mesma informação pode ser lista em um site e tabela em outro?',
        answer:
          'Porque a estrutura depende de quantos atributos existem e do tipo de leitura esperada. Com um único atributo, a lista é mais simples; com vários atributos a comparar entre registros, a tabela é mais útil.',
      },
      {
        question: 'Qual é o custo de escolher a estrutura errada para quem usa leitor de tela?',
        answer:
          'Uma tabela desnecessária obriga a navegar célula por célula, sem ganho. A falta de tabela onde há dados cruzados obriga a memorizar valores para compará-los. Nos dois casos, a pessoa gasta mais esforço para obter a mesma informação.',
      },
    ],
    summary: [
      'Itens independentes formam listas; a ordem decide entre `ol` e `ul`.',
      'Pares de nome e valor de um registro formam listas de descrição.',
      'Vários registros com os mesmos atributos, ou dados que dependem de linha e coluna, formam tabelas.',
      'A escolha deve ser justificada pela natureza da informação e pela leitura esperada.',
    ],
    glossary: [
      { term: 'Registro', definition: 'Conjunto de informações sobre uma mesma coisa.' },
      {
        term: 'Atributo (dado)',
        definition: 'Característica de um registro, como preço ou telefone.',
      },
      {
        term: 'Dados cruzados',
        definition: 'Informações que dependem da linha e da coluna ao mesmo tempo.',
      },
    ],
    nextStep:
      'Com o módulo 4, você conclui a estrutura de conteúdos e pode construir o projeto do cronograma de estudos. O módulo 5 trata de formulários, que permitem à página receber dados, e da estrutura semântica de páginas completas.',
    selfCheck: [
      {
        question: 'A ficha de um produto (marca, peso, cor) é lista de descrição ou tabela?',
        answer: 'Lista de descrição, porque é um único registro com pares de nome e valor.',
      },
      {
        question: 'E a comparação de cinco produtos por marca, peso e cor?',
        answer: 'Tabela, porque são vários registros com os mesmos atributos.',
      },
      {
        question: 'Qual é a primeira pergunta para escolher a estrutura?',
        answer: 'Se cada informação faz sentido sozinha. Se sim, a estrutura é uma lista.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'HTML table basics — When should you not use HTML tables?',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Structuring_content/HTML_table_basics`,
      },
      {
        title: 'Lists',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/html/lists',
      },
      {
        title: 'Tables',
        source: 'web.dev (Google)',
        url: 'https://web.dev/learn/html/tables',
      },
    ],
  },
};
