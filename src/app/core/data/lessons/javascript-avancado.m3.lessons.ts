import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN, text } from './helpers';

// JavaScript Avançado — Módulo 3: Módulos, execução assíncrona e robustez

const REF = `${MDN}/Web/JavaScript/Reference`;

export const MODULE_3: CourseLessonContent = {
  'modulos-es-import-e-export': {
    introduction: [
      'No JavaScript Intermediário (aula 5.2) você organizou uma aplicação em estado, renderização e eventos, mas tudo continuava em um arquivo, ou em vários arquivos que dividiam o mesmo escopo global. Com isso, uma função chamada `formatar` em um arquivo pode sobrescrever outra com o mesmo nome, e a ordem das tags `script` passa a ser uma dependência escondida.',
      'Os **módulos ES** resolvem isso na própria linguagem: cada arquivo tem o seu escopo, declara o que oferece com `export` e o que usa com `import`. O navegador monta o grafo de dependências e carrega cada módulo uma única vez. Nesta aula você vai entender esse mecanismo e as regras que o diferenciam de scripts comuns.',
    ],
    objectives: [
      'Organizar código em módulos ES com exportações nomeadas e padrão',
      'Prever o efeito das ligações vivas, da execução única e do escopo de módulo',
      'Usar `import()` dinâmico para carregar código sob demanda',
      'Diagnosticar os erros mais comuns ao carregar módulos no navegador (caminho, MIME, `file://` e CORS)',
    ],
    priorKnowledge: [
      'Organização de uma aplicação em estado, renderização e eventos (JavaScript Intermediário, aula 5.2).',
      'Carregamento de scripts com `defer` e `async` (HTML Intermediário, aula 5.3).',
      'Escopo de módulo, citado na aula 1.2.',
    ],
    body: [
      { type: 'heading', text: 'Exportar e importar' },
      {
        type: 'code',
        sample: js(
          `
          // dinheiro.js
          const formato = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

          export function emReais(valor) {
            return formato.format(valor);
          }
          export const IMPOSTO_PADRAO = 15;

          export default function somar(...valores) {
            return valores.reduce((total, valor) => total + valor, 0);
          }
          `,
          'js/dinheiro.js',
        ),
        explanation: [
          '`emReais` e `IMPOSTO_PADRAO` são **exportações nomeadas**: quem importa usa exatamente esses nomes.',
          '`somar` é a **exportação padrão** (`default`): só pode haver uma por módulo, e quem importa escolhe o nome.',
          '`formato` não é exportado: é privado ao módulo, como uma variável de closure.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          // app.js
          import somar, { emReais, IMPOSTO_PADRAO as imposto } from './dinheiro.js';
          import * as dinheiro from './dinheiro.js';

          console.log(emReais(somar(10, 20)));   // 'R$ 30,00'
          console.log(imposto);                  // 15
          console.log(typeof dinheiro.emReais);  // 'function'
          `,
          'js/app.js',
        ),
        explanation: [
          'O caminho precisa ser relativo (`./`, `../`) ou absoluto e incluir a extensão `.js`: o navegador não "adivinha" o arquivo.',
          '`as` renomeia uma importação; `import * as dinheiro` reúne todas as exportações em um objeto de namespace.',
          'Na página, só o ponto de entrada é carregado: `<script type="module" src="js/app.js"></script>`. O navegador descobre e busca `dinheiro.js` pelo `import`.',
        ],
      },
      { type: 'heading', text: 'O que muda em relação a um script comum' },
      {
        type: 'list',
        items: [
          '**Escopo próprio**: declarações de topo não viram propriedades de `window`.',
          '**Modo estrito sempre**: atribuir a variável não declarada gera `ReferenceError`; `this` no topo é `undefined`.',
          '**Adiado por padrão**: `type="module"` se comporta como `defer`, executando depois da análise do HTML, na ordem do documento.',
          '**Execução única**: cada módulo é avaliado **uma vez** por URL, mesmo que seja importado por dez arquivos. Todos recebem a mesma instância, o que faz um módulo funcionar naturalmente como objeto único (*singleton*).',
          '**Ligações vivas e somente leitura**: o nome importado é uma ligação com a variável do módulo de origem, e não uma cópia.',
        ],
      },
      {
        type: 'code',
        sample: js(
          `
          // contador.js
          export let total = 0;
          export function incrementar() {
            total += 1;
          }

          // app.js
          import { total, incrementar } from './contador.js';
          console.log(total); // 0
          incrementar();
          console.log(total); // 1: a ligação acompanha a variável original
          total = 10;         // TypeError: Assignment to constant variable.
          `,
          'Ligações vivas',
        ),
        explanation: [
          'Quem importa enxerga as alterações feitas **dentro** do módulo de origem, mas não pode atribuir ao nome importado.',
          'Isso preserva o encapsulamento: o estado de `contador.js` só muda pelas funções que ele exporta.',
        ],
      },
      { type: 'heading', text: 'Testando módulos no laboratório' },
      {
        type: 'paragraph',
        text: 'O laboratório do DevMaster executa um único arquivo de script em um ambiente isolado, cuja política de segurança bloqueia importações de outros arquivos (`./util.js`). É uma proteção intencional, e não um defeito. Para observar a execução única e as ligações vivas sem vários arquivos, é possível criar um módulo em memória com `Blob` e carregá-lo com `import()`:',
      },
      {
        type: 'example',
        title: 'Um módulo criado em memória',
        text: 'Cole no laboratório (HTML) ou em um arquivo local. O código-fonte do módulo é um texto transformado em endereço `blob:`.',
        sample: html(`
          <script type="module">
            const fonte = \`
              console.log('avaliando o módulo');
              export let visitas = 0;
              export function visitar() { visitas += 1; }
            \`;
            const url = URL.createObjectURL(new Blob([fonte], { type: 'text/javascript' }));

            const a = await import(url);
            const b = await import(url);
            a.visitar();
            console.log(a === b, b.visitas); // true 1
          </script>
        `),
        explanation: [
          '"avaliando o módulo" aparece **uma vez**, embora o módulo tenha sido importado duas vezes.',
          '`a` e `b` são o mesmo objeto de namespace, e `b.visitas` mostra a alteração feita por `a.visitar()`: ligação viva.',
          '`await` no topo é permitido em módulos (*top-level await*).',
        ],
      },
      { type: 'heading', text: 'Importação dinâmica' },
      {
        type: 'code',
        sample: js(`
          const botao = document.querySelector('#exportar');

          botao.addEventListener('click', async () => {
            const { gerarPlanilha } = await import('./exportacao/planilha.js');
            gerarPlanilha(dados);
          });
        `),
        explanation: [
          '`import()` devolve uma promise com o namespace do módulo e pode ser usado em qualquer ponto, inclusive em scripts comuns.',
          'O código de exportação só é baixado quando alguém clica: a página inicial fica mais leve. Ferramentas de build usam esse ponto para dividir o código (*code splitting*).',
          'Se o arquivo não existir, a promise é rejeitada: trate com `try...catch`.',
        ],
      },
      { type: 'heading', text: 'Erros de carregamento mais comuns' },
      {
        type: 'list',
        items: [
          '**Abrir o HTML com `file://`**: os navegadores exigem que módulos sejam carregados por HTTP, com as regras de CORS. Use um servidor local, como a extensão Live Server do VS Code ou `npx serve` (Node.js).',
          '**Esquecer a extensão** (`./dinheiro` em vez de `./dinheiro.js`): o navegador pede um endereço que não existe (erro 404 na aba Rede).',
          '**Tipo MIME errado**: o servidor precisa enviar arquivos `.js` como `text/javascript`. Servidores mal configurados causam "Failed to load module script".',
          '**`import` em script sem `type="module"`**: gera `SyntaxError: Cannot use import statement outside a module`.',
          '**Nome não exportado**: importar `{ formatar }` de um módulo que não o exporta gera `SyntaxError` ao carregar o grafo, antes de executar qualquer linha.',
        ],
      },
      {
        type: 'comparison',
        title: 'Compartilhando utilitários entre duas páginas',
        versions: [
          {
            verdict: 'inadequada',
            sample: html(`
              <script src="js/utilitarios.js"></script>
              <script src="js/carrinho.js"></script>
              <!-- carrinho.js usa formatar(), definida em utilitarios.js -->
            `),
            comment:
              'Tudo vai para o escopo global: a dependência entre os arquivos fica implícita na ordem das tags, e qualquer função com o mesmo nome em outro script sobrescreve a anterior.',
          },
          {
            verdict: 'correta',
            sample: js(`
              // utilitarios.js — padrão anterior aos módulos: um único nome global
              window.Utilitarios = (function () {
                const formato = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
                return { formatar: (valor) => formato.format(valor) };
              })();
            `),
            comment:
              'Uma função executada imediatamente (IIFE) cria um escopo privado e expõe um único objeto global. Reduz colisões, mas a dependência continua implícita, e a ordem dos scripts ainda importa.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              // utilitarios.js
              const formato = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
              export const formatar = (valor) => formato.format(valor);

              // carrinho.js
              import { formatar } from './utilitarios.js';
            `),
            comment:
              'Cada arquivo declara as próprias dependências. Não há nomes globais, a ordem de carregamento é resolvida pelo navegador e um nome inexistente é detectado antes da execução.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Dividindo uma aplicação em módulos (ambiente local)',
        text: 'Esta prática exige vários arquivos, por isso é feita no computador, com o VS Code e um servidor local. O laboratório não carrega arquivos relativos.',
        steps: [
          'Crie `index.html` com `<script type="module" src="js/app.js"></script>` e as pastas `js/`.',
          'Crie `js/moeda.js`, exportando `emReais` (nomeada), e `js/carrinho.js`, que importa `emReais` e exporta `adicionar`, `listar` e `total` com estado privado.',
          'Em `js/app.js`, importe de `carrinho.js`, adicione dois itens e exiba o total formatado.',
          'Abra o `index.html` com `file://` e anote o erro do console; depois abra pelo servidor local (Live Server ou `npx serve`) e confira a aba Rede.',
          'Importe `carrinho.js` também em um segundo módulo e confirme, com um `console.log` no topo de `carrinho.js`, que ele é avaliado uma única vez.',
        ],
        expected:
          'Com `file://`, o console mostra um erro de CORS ou de origem ao carregar o módulo. Pelo servidor local, a aba Rede lista `app.js`, `carrinho.js` e `moeda.js` (cada um uma vez), o total aparece em reais e o `console.log` do topo de `carrinho.js` é exibido uma única vez, mesmo importado por dois módulos.',
        hint: 'Se aparecer 404, confira se o caminho do `import` começa com `./` e termina em `.js`.',
      },
    ],
    mistakes: [
      {
        title: 'Omitir a extensão ou o `./` no caminho',
        description:
          'No navegador, `import x from "util"` não procura um arquivo: especificadores sem `./` são tratados como nomes de pacote e só funcionam com um mapa de importação ou uma ferramenta de build.',
      },
      {
        title: 'Esperar uma cópia ao importar',
        description:
          'Importações são ligações vivas: mudanças feitas pelo módulo de origem aparecem em quem importa. Para "fotografar" um valor, copie-o para uma variável local.',
      },
      {
        title: 'Misturar `default` e nomeadas sem critério',
        description:
          'Exportações padrão podem ser importadas com qualquer nome, o que dificulta buscas e refatorações. Muitas equipes preferem apenas exportações nomeadas; escolha uma convenção e siga-a.',
      },
    ],
    reflection: [
      {
        question: 'Por que um módulo importado por vários arquivos não é executado várias vezes?',
        answer:
          'Porque o navegador mantém um mapa de módulos por URL. Na primeira importação, o módulo é buscado e avaliado; nas seguintes, a mesma instância já avaliada é devolvida. Assim, todos compartilham o mesmo estado do módulo.',
      },
      {
        question:
          'Que vantagem há em detectar um nome importado inexistente antes de executar o código?',
        answer:
          'O erro aparece imediatamente, ao carregar a página, e aponta o módulo e o nome. Com scripts globais, o mesmo problema só apareceria quando a função fosse chamada, talvez em um caminho raro da aplicação.',
      },
    ],
    summary: [
      'Cada módulo ES tem escopo próprio, executa em modo estrito e é adiado por padrão.',
      'Exportações nomeadas mantêm o nome; a padrão recebe o nome escolhido por quem importa.',
      'Importações são ligações vivas e somente leitura.',
      'Cada módulo é avaliado uma única vez por URL.',
      '`import()` carrega módulos sob demanda e devolve uma promise.',
    ],
    glossary: [
      {
        term: 'Módulo ES',
        definition: 'Arquivo JavaScript com escopo próprio, que usa `import` e `export`.',
      },
      {
        term: 'Exportação nomeada',
        definition: 'Valor exportado com um nome fixo, importado entre chaves.',
      },
      {
        term: 'Exportação padrão',
        definition: 'Valor principal de um módulo, importado com o nome que se quiser.',
      },
      {
        term: 'Ligação viva',
        definition: 'Nome importado que reflete o valor atual da variável no módulo de origem.',
      },
      {
        term: 'Importação dinâmica',
        definition: 'Carregamento de um módulo em tempo de execução com `import()`.',
      },
    ],
    nextStep:
      'Saber dividir em módulos não diz **como** dividir. A próxima aula trata da organização de pastas, das responsabilidades e da direção das dependências.',
    selfCheck: [
      {
        question: 'Quantas exportações padrão um módulo pode ter?',
        answer: 'Uma.',
      },
      {
        question: 'O que acontece ao atribuir um valor a um nome importado?',
        answer: '`TypeError`, porque a ligação é somente leitura.',
      },
      {
        question: 'Por que abrir um HTML com módulos via `file://` costuma falhar?',
        answer:
          'Porque os navegadores exigem que módulos sejam carregados por HTTP, com as regras de CORS; é preciso um servidor local.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'JavaScript modules',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Modules`,
      },
      {
        title: 'import',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Statements/import`,
      },
      {
        title: 'export',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Statements/export`,
      },
    ],
  },

  'organizacao-de-pastas-e-responsabilidades': {
    introduction: [
      'Módulos permitem dividir o código, mas não dizem onde cada coisa deve ficar. Projetos sem critério acabam com um `utils.js` de mil linhas, pastas que espelham tipos de arquivo em vez de assuntos e módulos que importam uns aos outros em círculo. Mudar uma regra de negócio passa a exigir abrir dez arquivos espalhados.',
      'Nesta aula você vai estruturar um projeto por responsabilidades, desenhar o grafo de dependências, manter as dependências em **uma direção** e diagnosticar dependências circulares, que em módulos ES produzem erros como "Cannot access before initialization".',
    ],
    objectives: [
      'Estruturar um projeto em pastas por funcionalidade e por camada de responsabilidade',
      'Analisar o grafo de dependências de um projeto, verificando se elas seguem uma única direção',
      'Diagnosticar dependências circulares e propor formas de eliminá-las',
      'Avaliar o uso de arquivos índice (barrel files) quanto a legibilidade e carregamento',
    ],
    priorKnowledge: [
      'Módulos ES: `import` e `export` (aula 3.1).',
      'Separação entre estado, renderização e eventos (JavaScript Intermediário, aula 5.2).',
      'Composição e injeção de dependências por parâmetro (aula 2.5).',
    ],
    body: [
      { type: 'heading', text: 'Responsabilidades em camadas' },
      {
        type: 'paragraph',
        text: 'Uma divisão frequente em aplicações de interface separa três responsabilidades. O **domínio** contém as regras do negócio e não sabe que existe navegador. Os **serviços** (ou infraestrutura) falam com o mundo externo: API, `localStorage`, relógio. A **interface** lê o DOM, trata eventos e chama o domínio e os serviços. A regra central é a **direção das dependências**: a interface depende do domínio, nunca o contrário.',
      },
      {
        type: 'code',
        sample: text(
          `
          interface  ──►  domínio  ◄──  serviços
             │                              ▲
             └──────────────────────────────┘

          ✔ interface importa domínio e serviços
          ✔ serviços importam domínio (para criar entidades)
          ✘ domínio importa interface ou serviços
          `,
          'Direção das dependências',
        ),
        explanation: [
          'O domínio é o código mais estável e mais valioso: pode ser testado sem navegador e reaproveitado em outra interface.',
          'Se o domínio importasse a interface, uma mudança de layout poderia quebrar uma regra de cálculo.',
        ],
      },
      { type: 'heading', text: 'Pastas por tipo ou por funcionalidade' },
      {
        type: 'code',
        sample: text(
          `
          Por tipo de arquivo              Por funcionalidade
          src/                             src/
            models/                          despesas/
              despesa.js                       despesa.js          (domínio)
              categoria.js                     regras.js           (domínio)
            services/                          repositorio.js      (serviço)
              api.js                           tela-despesas.js    (interface)
              armazenamento.js               categorias/
            views/                             categoria.js
              tela-despesas.js                 tela-categorias.js
              tela-categorias.js             compartilhado/
            utils.js                           moeda.js
                                             app.js
          `,
          'Duas organizações para a mesma aplicação',
        ),
        explanation: [
          'Por tipo, uma mudança na funcionalidade "despesas" passa por três pastas. Em projetos pequenos isso é aceitável; em projetos grandes, espalha o assunto.',
          'Por funcionalidade, o que muda junto fica junto. Dentro de cada pasta, os nomes ou subpastas ainda deixam claras as camadas.',
          '`compartilhado/` só recebe o que é realmente usado por mais de uma funcionalidade, e com nome específico (`moeda.js`), nunca um `utils.js` genérico.',
        ],
      },
      { type: 'heading', text: 'Dependências circulares' },
      {
        type: 'paragraph',
        text: 'Há uma dependência circular quando A importa B e B importa A, direta ou indiretamente. Módulos ES toleram ciclos, mas a ordem de avaliação faz um dos módulos executar antes de o outro terminar. Se ele usar, no topo, um valor do outro, o valor ainda está na zona morta temporal:',
      },
      {
        type: 'code',
        sample: js(
          `
          // categorias.js
          import { despesasPorCategoria } from './despesas.js';
          export const CATEGORIAS = ['mercado', 'transporte'];
          export function resumo() {
            return CATEGORIAS.map((c) => [c, despesasPorCategoria(c)]);
          }

          // despesas.js
          import { CATEGORIAS } from './categorias.js';
          const padrao = CATEGORIAS[0]; // ReferenceError: Cannot access 'CATEGORIAS' before initialization
          export function despesasPorCategoria(categoria) { /* ... */ }

          // app.js
          import { resumo } from './categorias.js';
          `,
          'Um ciclo entre dois módulos',
        ),
        explanation: [
          '`app.js` importa `categorias.js`, que começa importando `despesas.js`. Como `categorias.js` ainda não terminou de executar, `despesas.js` é avaliado **primeiro** e encontra `CATEGORIAS` não inicializada.',
          'O erro muda de lugar conforme o ponto de entrada, o que torna ciclos difíceis de diagnosticar.',
          'Soluções: mover o que os dois compartilham (`CATEGORIAS`) para um terceiro módulo que não importa nenhum deles; inverter a dependência passando a função por parâmetro; ou juntar os módulos, se eles forem, na verdade, um só assunto.',
        ],
      },
      { type: 'heading', text: 'Arquivos índice (barrel files)' },
      {
        type: 'code',
        sample: js(
          `
          // despesas/index.js
          export { Despesa } from './despesa.js';
          export { totalPorCategoria } from './regras.js';

          // app.js
          import { Despesa, totalPorCategoria } from './despesas/index.js';
          `,
          'Reexportação',
        ),
        explanation: [
          'Um índice define a **interface pública** da pasta: o que não é reexportado é considerado interno.',
          'Custo: quem importa uma coisa do índice faz o navegador carregar e avaliar tudo o que ele reexporta. Em pastas grandes, isso pesa no carregamento e facilita ciclos.',
          'Use índices em fronteiras de funcionalidade, não em todas as pastas.',
        ],
      },
      {
        type: 'comparison',
        title: 'Onde colocar a regra "despesas acima do limite geram alerta"',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              // tela-despesas.js
              formulario.addEventListener('submit', (evento) => {
                evento.preventDefault();
                const valor = Number(campoValor.value);
                const total = JSON.parse(localStorage.getItem('despesas') ?? '[]')
                  .reduce((soma, d) => soma + d.valor, 0);
                if (total + valor > 2000) alerta.hidden = false;
              });
            `),
            comment:
              'Regra de negócio, persistência e interface no mesmo ouvinte. Para testar o limite é preciso um DOM e um `localStorage`; para reusar a regra em outra tela, copiá-la.',
          },
          {
            verdict: 'correta',
            sample: js(`
              // regras.js
              export function ultrapassaLimite(despesas, novoValor, limite) {
                const total = despesas.reduce((soma, d) => soma + d.valor, 0);
                return total + novoValor > limite;
              }

              // tela-despesas.js
              import { ultrapassaLimite } from './regras.js';
              const despesas = JSON.parse(localStorage.getItem('despesas') ?? '[]');
              alerta.hidden = !ultrapassaLimite(despesas, Number(campoValor.value), 2000);
            `),
            comment:
              'A regra virou uma função pura no domínio, testável sem navegador. A tela, porém, ainda conhece o formato salvo no `localStorage`.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              // despesas/regras.js            (domínio: não importa nada da interface)
              export function ultrapassaLimite(despesas, novoValor, limite) {
                const total = despesas.reduce((soma, d) => soma + d.valor, 0);
                return total + novoValor > limite;
              }

              // despesas/repositorio.js       (serviço)
              export const repositorio = {
                listar: async () => JSON.parse(localStorage.getItem('despesas') ?? '[]'),
              };

              // despesas/tela-despesas.js     (interface)
              import { ultrapassaLimite } from './regras.js';
              import { repositorio } from './repositorio.js';
              const despesas = await repositorio.listar();
              alerta.hidden = !ultrapassaLimite(despesas, Number(campoValor.value), 2000);
            `),
            comment:
              'Cada responsabilidade tem seu módulo e as dependências seguem uma direção. Trocar o `localStorage` por uma API muda só o repositório, cuja interface já é assíncrona.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Desenhando e corrigindo o grafo de dependências',
        text: 'Use um projeto seu do JavaScript Intermediário ou a aplicação da prática da aula 3.1.',
        steps: [
          'Liste os módulos e desenhe uma seta de A para B sempre que A importar B.',
          'Classifique cada módulo como domínio, serviço ou interface e marque as setas que apontam do domínio para outra camada.',
          'Procure ciclos (um caminho de setas que volta ao início) e elimine-os extraindo o que é comum para um novo módulo.',
          'Reorganize as pastas por funcionalidade e confira que a aplicação continua funcionando no servidor local.',
        ],
        expected:
          'Um diagrama em que todas as setas saem da interface e dos serviços em direção ao domínio, sem ciclos. Ao abrir a aplicação, o console não mostra erros de inicialização, e as funções de domínio podem ser importadas em um arquivo de teste sem carregar o DOM.',
        hint: 'Se um módulo de domínio precisar avisar a interface de algo, ele devolve um valor ou recebe uma função por parâmetro, em vez de importar a interface.',
      },
    ],
    mistakes: [
      {
        title: 'O arquivo `utils.js` que cresce para sempre',
        description:
          'Um módulo genérico vira depósito de funções sem relação e é importado por todos, o que favorece ciclos. Nomeie módulos pelo assunto (`moeda.js`, `datas.js`).',
      },
      {
        title: 'Domínio que conhece o DOM',
        description:
          'Uma regra que lê `document.querySelector` não pode ser testada nem reaproveitada. Passe os dados como parâmetros.',
      },
      {
        title: 'Resolver ciclos com importação dinâmica',
        description:
          'Trocar um `import` por `import()` para "fugir" do erro esconde o problema de projeto. Reorganize as responsabilidades.',
      },
    ],
    reflection: [
      {
        question: 'Por que o domínio não deve importar módulos da interface?',
        answer:
          'Porque as regras de negócio são a parte mais estável e mais valiosa do sistema. Se dependessem da interface, mudanças visuais poderiam quebrá-las, e não seria possível testá-las sem navegador nem reaproveitá-las em outra tela.',
      },
      {
        question: 'Por que o erro causado por um ciclo muda conforme o ponto de entrada?',
        answer:
          'Porque a ordem de avaliação depende de qual módulo é importado primeiro. O módulo que fecha o ciclo é avaliado antes do outro terminar e, por isso, um ou outro encontra valores ainda não inicializados.',
      },
    ],
    summary: [
      'Domínio, serviços e interface têm responsabilidades diferentes.',
      'As dependências devem seguir uma direção: em direção ao domínio.',
      'Organizar por funcionalidade mantém junto o que muda junto.',
      'Ciclos entre módulos causam erros de inicialização difíceis de rastrear.',
      'Arquivos índice definem a interface de uma pasta, mas carregam tudo o que reexportam.',
    ],
    glossary: [
      {
        term: 'Domínio',
        definition:
          'Código com as regras do negócio, independente de interface e de infraestrutura.',
      },
      {
        term: 'Grafo de dependências',
        definition: 'Representação dos módulos e das importações entre eles.',
      },
      {
        term: 'Dependência circular',
        definition: 'Situação em que módulos dependem uns dos outros formando um ciclo.',
      },
      {
        term: 'Arquivo índice',
        definition: 'Módulo que reexporta a interface pública de uma pasta (barrel file).',
      },
    ],
    nextStep:
      'Até aqui, todo o código foi escrito por você. A próxima aula trata do código dos outros: pacotes instalados com npm, versões e segurança da cadeia de dependências.',
    selfCheck: [
      {
        question: 'Em uma aplicação em camadas, quem pode importar o domínio?',
        answer: 'A interface e os serviços; o domínio não importa nenhum deles.',
      },
      {
        question: 'Qual erro típico um ciclo entre módulos ES produz?',
        answer: '`ReferenceError: Cannot access ... before initialization`.',
      },
      {
        question: 'Cite uma forma de eliminar um ciclo entre dois módulos.',
        answer:
          'Mover o que ambos usam para um terceiro módulo, passar a dependência por parâmetro ou juntar os dois módulos.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'JavaScript modules',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/JavaScript/Guide/Modules`,
      },
      {
        title: 'Modules: Packages (exports e imports)',
        source: 'Node.js (documentação, em inglês)',
        url: 'https://nodejs.org/api/packages.html',
      },
      {
        title: 'import: cyclic imports',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Statements/import`,
      },
    ],
  },

  'gerenciamento-de-pacotes-com-npm': {
    introduction: [
      'Quase nenhum projeto profissional é escrito do zero: ferramentas de teste, formatadores e bibliotecas chegam como **pacotes**, instalados por um gerenciador. O npm, que acompanha o Node.js, é o mais usado no ecossistema JavaScript. Com ele vêm decisões importantes: que versão aceitar, como garantir que toda a equipe instale exatamente o mesmo código e como não instalar código malicioso.',
      'Nesta aula você vai configurar um projeto com `package.json`, interpretar versões semânticas, entender o papel do arquivo de trava (lockfile) e avaliar riscos da cadeia de dependências. A prática é feita no computador, com o Node.js LTS: o laboratório da plataforma não executa o npm.',
    ],
    objectives: [
      'Configurar um projeto com `package.json`, scripts e dependências de execução e de desenvolvimento',
      'Interpretar intervalos de versões semânticas (`^`, `~` e versão exata)',
      'Explicar o papel do lockfile e diferenciar `npm install` de `npm ci`',
      'Avaliar riscos de segurança de dependências, como pacotes maliciosos e scripts de instalação',
    ],
    priorKnowledge: [
      'Organização de pastas e módulos ES (aulas 3.1 e 3.2).',
      'Uso do terminal integrado do VS Code (HTML Básico, aula 1.3).',
    ],
    body: [
      { type: 'heading', text: 'Preparando o ambiente' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Instale a versão **LTS** do Node.js, a de suporte de longo prazo, a partir do site oficial. O npm vem junto.',
          'No terminal, confira com `node --version` e `npm --version`.',
          'Crie uma pasta para o projeto e execute `npm init -y`: o comando cria um `package.json` com valores padrão.',
        ],
      },
      { type: 'heading', text: 'Anatomia do `package.json`' },
      {
        type: 'code',
        sample: text(
          `
          {
            "name": "biblioteca-utilitarios",
            "version": "1.2.0",
            "type": "module",
            "exports": "./src/index.js",
            "scripts": {
              "test": "node --test",
              "format": "prettier --write src"
            },
            "dependencies": {
              "dayjs": "^1.11.10"
            },
            "devDependencies": {
              "prettier": "~3.3.3"
            }
          }
          `,
          'package.json',
        ),
        explanation: [
          '`"type": "module"` faz o Node.js tratar os arquivos `.js` do projeto como módulos ES.',
          '`exports` define o que outros projetos podem importar deste pacote: o resto fica interno.',
          '`scripts` dá nomes a comandos: `npm test` e `npm run format`. Pacotes instalados no projeto ficam disponíveis pelo nome dentro dos scripts.',
          '`dependencies` são necessárias para o código funcionar; `devDependencies`, só durante o desenvolvimento (testes, formatação, build). Instale estas com `npm install -D nome`.',
        ],
      },
      { type: 'heading', text: 'Versões semânticas' },
      {
        type: 'paragraph',
        text: 'Uma versão `MAIOR.MENOR.CORREÇÃO` (por exemplo, `1.11.10`) comunica o tipo de mudança. **Maior**: mudanças incompatíveis. **Menor**: funcionalidades novas compatíveis. **Correção**: correções compatíveis. Os símbolos no `package.json` dizem quais versões futuras são aceitas:',
      },
      {
        type: 'code',
        sample: text(
          `
          "1.11.10"    exatamente 1.11.10
          "~1.11.10"   >= 1.11.10 e < 1.12.0   (só correções)
          "^1.11.10"   >= 1.11.10 e < 2.0.0    (menores e correções)
          "^0.4.2"     >= 0.4.2   e < 0.5.0    (antes da 1.0, o ^ é mais restrito)
          `,
          'Intervalos de versão',
        ),
        explanation: [
          '`^` é o padrão do `npm install`. Ele confia que o autor do pacote respeita a convenção, o que nem sempre acontece.',
          'Antes da versão 1.0.0, a convenção considera a API instável; por isso `^0.4.2` não aceita `0.5.0`.',
        ],
      },
      { type: 'heading', text: 'O lockfile e a instalação reproduzível' },
      {
        type: 'paragraph',
        text: 'Como os intervalos aceitam várias versões, duas pessoas que instalam em dias diferentes podem receber códigos diferentes. O `package-lock.json` registra a versão **exata** de cada pacote instalado, inclusive das dependências das dependências, e a integridade (hash) de cada arquivo baixado. Ele deve ser versionado no Git. A pasta `node_modules`, ao contrário, é recriada a partir dele e nunca vai para o repositório.',
      },
      {
        type: 'list',
        items: [
          '`npm install` (sem nome): instala o que o `package.json` pede, respeitando o lockfile, e pode atualizá-lo se os intervalos mudaram.',
          '`npm ci`: instala **exatamente** o que está no lockfile, apaga o `node_modules` anterior e falha se o lockfile estiver em desacordo com o `package.json`. É o comando de servidores de integração contínua.',
          '`npx nome`: executa uma ferramenta sem instalá-la globalmente.',
        ],
      },
      { type: 'heading', text: 'Segurança da cadeia de dependências' },
      {
        type: 'list',
        items: [
          '**Cada dependência traz outras**: um pacote pequeno pode instalar dezenas. Confira o tamanho da árvore com `npm ls --all` antes de adotar um pacote.',
          '**Nomes parecidos** (*typosquatting*): pacotes maliciosos imitam nomes populares com uma letra trocada. Copie o nome da documentação oficial.',
          '**Scripts de instalação**: pacotes podem executar comandos ao serem instalados (`postinstall`). O npm permite desativá-los com `npm install --ignore-scripts`, ao custo de alguns pacotes deixarem de funcionar.',
          '**Vulnerabilidades conhecidas**: `npm audit` compara o lockfile com um banco de vulnerabilidades e sugere atualizações.',
          '**Critério de adoção**: manutenção recente, documentação, licença compatível e se o problema não é resolvido com poucas linhas próprias ou com a própria plataforma (por exemplo, `Intl` para datas e moedas).',
        ],
      },
      {
        type: 'comparison',
        title: 'Garantindo que toda a equipe execute o mesmo código',
        versions: [
          {
            verdict: 'inadequada',
            sample: text(`
              git add node_modules/
              # ou: lockfile no .gitignore e "*" como versão no package.json
            `),
            comment:
              'Versionar `node_modules` enche o repositório de milhares de arquivos (inclusive binários de outro sistema operacional). Já o `"*"` sem lockfile instala versões diferentes em cada máquina.',
          },
          {
            verdict: 'correta',
            sample: text(`
              # package.json com intervalos ^ e package-lock.json versionado
              npm install
            `),
            comment:
              'O lockfile fixa as versões e o `node_modules` é recriado. Mas `npm install` pode alterar o lockfile sem que ninguém perceba, se alguém editar o `package.json`.',
          },
          {
            verdict: 'melhor',
            sample: text(`
              # na máquina de desenvolvimento, ao mudar dependências:
              npm install -D vitest@^2
              git add package.json package-lock.json

              # na integração contínua e em instalações limpas:
              npm ci
              npm audit --omit=dev
            `),
            comment:
              'Mudanças de dependência são deliberadas e revisadas no lockfile; instalações automatizadas usam `npm ci`, que falha em caso de divergência, e a auditoria acompanha as dependências que vão para produção.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Criando o projeto da biblioteca (ambiente local)',
        text: 'Prepare a estrutura que será usada nas aulas de testes e no projeto "Biblioteca de utilitários testada".',
        steps: [
          'Crie a pasta `biblioteca-utilitarios`, execute `npm init -y` e acrescente `"type": "module"`.',
          'Crie `src/moeda.js` exportando `emReais` e um script `"test": "node --test"` no `package.json`.',
          'Instale o Prettier como dependência de desenvolvimento e crie o script `format`.',
          'Abra o `package-lock.json` e encontre a versão exata instalada do Prettier e o campo `integrity`.',
          'Apague `node_modules`, execute `npm ci` e confira que a mesma versão foi instalada.',
        ],
        expected:
          'O `package.json` lista o Prettier em `devDependencies` com `^` e a versão escolhida; o lockfile registra a versão exata e um `integrity` começando por `sha512-`. Depois de `npm ci`, `npx prettier --version` mostra a mesma versão do lockfile, e `npm test` executa (ainda sem testes, informando zero testes).',
        hint: 'Se `npm ci` reclamar de divergência, execute `npm install` uma vez para sincronizar o lockfile e versione os dois arquivos juntos.',
      },
    ],
    mistakes: [
      {
        title: 'Versionar `node_modules`',
        description:
          'A pasta é recriada a partir do lockfile e pode conter binários específicos do sistema. Inclua-a no `.gitignore`.',
      },
      {
        title: 'Instalar ferramentas de desenvolvimento como dependências comuns',
        description:
          'Testes e formatadores vão em `devDependencies` (`-D`). Assim, quem usa o pacote não as instala.',
      },
      {
        title: 'Adotar um pacote para uma tarefa de poucas linhas',
        description:
          'Cada dependência é código de terceiros que precisa ser atualizado e confiável. Prefira a plataforma (`Intl`, `structuredClone`, `fetch`) quando ela resolver.',
      },
    ],
    reflection: [
      {
        question: 'Por que o lockfile deve ir para o repositório, mas o `node_modules` não?',
        answer:
          'O lockfile é pequeno e descreve com exatidão o que instalar, permitindo reproduzir a instalação em qualquer máquina. O `node_modules` é o resultado dessa instalação: é grande, depende do sistema operacional e pode ser recriado a qualquer momento com `npm ci`.',
      },
      {
        question: 'Que riscos um único `npm install` de um pacote desconhecido pode trazer?',
        answer:
          'O pacote e todas as dependências dele entram no projeto e podem executar scripts de instalação na máquina. Um nome parecido com o de um pacote popular pode ser malicioso, e cada dependência é um ponto de vulnerabilidade a acompanhar.',
      },
    ],
    summary: [
      '`package.json` descreve o projeto, os scripts e as dependências.',
      '`dependencies` vão para a execução; `devDependencies`, só para o desenvolvimento.',
      '`^` aceita versões menores e correções; `~`, apenas correções.',
      'O lockfile fixa versões exatas e deve ser versionado; `npm ci` instala exatamente o que ele registra.',
      'Dependências são código de terceiros: avalie necessidade, origem e manutenção.',
    ],
    glossary: [
      {
        term: 'Pacote',
        definition: 'Código distribuído com um `package.json`, instalável por um gerenciador.',
      },
      {
        term: 'Versionamento semântico',
        definition: 'Convenção `MAIOR.MENOR.CORREÇÃO` que comunica o tipo de mudança.',
      },
      {
        term: 'Lockfile',
        definition: 'Arquivo que registra as versões exatas instaladas (`package-lock.json`).',
      },
      {
        term: 'Dependência de desenvolvimento',
        definition: 'Pacote necessário apenas para desenvolver, testar ou construir o projeto.',
      },
      {
        term: 'Typosquatting',
        definition: 'Publicação de pacote malicioso com nome parecido ao de um pacote conhecido.',
      },
    ],
    nextStep:
      'Com o código organizado e as ferramentas instaladas, a próxima aula volta à execução: a ordem exata em que o navegador executa código síncrono, microtarefas, tarefas e renderização.',
    selfCheck: [
      {
        question: 'A versão `2.0.0` satisfaz o intervalo `^1.4.0`?',
        answer: 'Não. `^1.4.0` aceita a partir de 1.4.0 e abaixo de 2.0.0.',
      },
      {
        question:
          'Qual comando instala exatamente o que está no lockfile e falha em caso de divergência?',
        answer: '`npm ci`.',
      },
      {
        question: 'Onde declarar um executor de testes no `package.json`?',
        answer: 'Em `devDependencies`, e o comando em `scripts.test`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Package management basics',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Learn_web_development/Extensions/Client-side_tools/Package_management`,
      },
      {
        title: 'An introduction to the npm package manager',
        source: 'Node.js (em inglês)',
        url: 'https://nodejs.org/en/learn/getting-started/an-introduction-to-the-npm-package-manager',
      },
      {
        title: 'Modules: Packages',
        source: 'Node.js (documentação, em inglês)',
        url: 'https://nodejs.org/api/packages.html',
      },
    ],
  },

  'o-event-loop-pilha-tarefas-e-microtarefas': {
    introduction: [
      'No JavaScript Intermediário (aula 4.1) você viu que o JavaScript executa uma coisa de cada vez e que callbacks de `setTimeout` e de promises esperam em filas. Aquela visão explica a ordem dos `console.log`, mas não explica por que uma barra de progresso atualizada em um laço só aparece no fim, por que uma cadeia de promises pode congelar a página tanto quanto um laço infinito ou quando exatamente o navegador desenha a tela.',
      'Nesta aula você vai estudar o **event loop** como a especificação HTML o descreve: uma tarefa por vez, a fila de microtarefas esvaziada depois de cada tarefa e a **renderização** encaixada entre as tarefas, com `requestAnimationFrame` antes de cada quadro. Com esse modelo, você vai prever a ordem de execução e diagnosticar travamentos.',
    ],
    objectives: [
      'Prever a ordem de execução entre código síncrono, microtarefas, tarefas e callbacks de `requestAnimationFrame`',
      'Explicar por que a renderização só acontece entre tarefas e o que isso implica para atualizações visuais',
      'Diagnosticar travamentos causados por tarefas longas e por cadeias de microtarefas',
      'Aplicar a divisão de trabalho em partes para manter a interface responsiva',
    ],
    priorKnowledge: [
      'Código síncrono e assíncrono, pilha e filas (JavaScript Intermediário, aula 4.1).',
      'Promises e `async`/`await` (JavaScript Intermediário, aulas 4.2 e 4.3).',
      'Pilha de chamadas e contextos de execução (aula 1.1).',
    ],
    body: [
      { type: 'heading', text: 'O ciclo, passo a passo' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Retirar **uma tarefa** da fila de tarefas e executá-la até a pilha ficar vazia. São tarefas: executar um script, um callback de `setTimeout`, um evento de clique, a chegada de uma mensagem.',
          'Executar **todas** as microtarefas, inclusive as que forem criadas durante esse processo, até a fila esvaziar. São microtarefas: reações de promises (`then`, `catch`, continuação após `await`), `queueMicrotask` e callbacks de `MutationObserver`.',
          'Se for o momento de um novo quadro (em geral, na frequência da tela, como 60 vezes por segundo), **atualizar a renderização**: executar os callbacks de `requestAnimationFrame`, recalcular estilos e layout e pintar.',
          'Voltar ao passo 1.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          console.log('1 síncrono');
          setTimeout(() => console.log('5 tarefa (setTimeout)'), 0);
          requestAnimationFrame(() => console.log('? antes do próximo quadro'));
          Promise.resolve().then(() => console.log('3 microtarefa'));
          queueMicrotask(() => console.log('4 microtarefa'));
          console.log('2 síncrono');
        `),
        explanation: [
          'Os números mostram a ordem garantida: o script inteiro é uma tarefa (1 e 2); depois, todas as microtarefas na ordem em que foram criadas (3 e 4); então a próxima tarefa (5).',
          'O callback de `requestAnimationFrame` roda antes do próximo quadro, mas sua posição em relação ao `setTimeout` **não é garantida**: depende de quando o navegador decide pintar. Não escreva código que dependa dessa ordem.',
        ],
      },
      { type: 'heading', text: 'A renderização espera a tarefa terminar' },
      {
        type: 'code',
        sample: html(`
          <progress id="barra" max="100" value="0"></progress>
          <script>
            const barra = document.getElementById('barra');
            for (let i = 1; i <= 100; i++) {
              barra.value = i;
              const fim = Date.now() + 20;
              while (Date.now() < fim) {} // simula 20 ms de cálculo por item
            }
            console.log('pronto');
          </script>
        `),
        explanation: [
          'A barra não avança aos poucos: a página fica congelada por cerca de 2 segundos e a barra aparece já cheia.',
          'O laço inteiro é uma única tarefa. Alterar `barra.value` muda o DOM, mas a **pintura** só acontece no passo 3, depois que a tarefa termina.',
          'Durante esse tempo, cliques e teclas ficam na fila: a página não responde. É o que as métricas chamam de **tarefa longa** (acima de 50 ms).',
        ],
      },
      { type: 'heading', text: 'Microtarefas também bloqueiam' },
      {
        type: 'code',
        sample: js(`
          function processarComPromises(itens, i = 0) {
            if (i === itens.length) return Promise.resolve();
            pesado(itens[i]);
            return Promise.resolve().then(() => processarComPromises(itens, i + 1));
          }
        `),
        explanation: [
          'Parece assíncrono, mas cada `then` cria uma microtarefa, e o passo 2 só termina quando a fila de microtarefas esvazia. Nenhuma renderização nem evento acontece até o último item.',
          'Promises organizam a **ordem** do código assíncrono; elas não "dão a vez" ao navegador. Para isso, é preciso agendar uma **tarefa**.',
        ],
      },
      { type: 'heading', text: 'Dividindo o trabalho em partes' },
      {
        type: 'code',
        sample: html(`
          <progress id="barra" max="100" value="0"></progress>
          <script>
            const barra = document.getElementById('barra');
            const darAVez = () => new Promise((resolver) => setTimeout(resolver, 0));

            async function processar() {
              for (let i = 1; i <= 100; i++) {
                const fim = Date.now() + 20;
                while (Date.now() < fim) {}
                barra.value = i;
                if (i % 5 === 0) await darAVez(); // devolve o controle ao event loop
              }
              console.log('pronto');
            }
            processar();
          </script>
        `),
        explanation: [
          'A cada 5 itens (cerca de 100 ms), `darAVez` agenda uma **tarefa** e espera por ela. Nesse intervalo, o navegador pode pintar a barra e atender cliques.',
          'O trabalho total demora o mesmo, ou um pouco mais, mas a página continua respondendo. É a técnica recomendada para otimizar tarefas longas.',
          'Quando o cálculo não precisa do DOM, a alternativa é tirá-lo da thread principal com um Web Worker (aula 5.2).',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Um detalhe da especificação: o atraso mínimo',
        text: '`setTimeout(f, 0)` não executa "imediatamente": entra na fila de tarefas. Além disso, a especificação HTML determina que, quando o nível de aninhamento passa de 5 (um callback de `setTimeout` que agenda outro, sucessivamente), atrasos menores que 4 ms passam a ser de 4 ms. Por isso, laços de `setTimeout` são uma forma lenta de dividir trabalho muito fino; agrupe vários itens por tarefa, como no exemplo.',
      },
      { type: 'heading', text: '`requestAnimationFrame` para mudanças visuais' },
      {
        type: 'code',
        sample: html(`
          <div id="caixa" style="width:40px;height:40px;background:#2563eb"></div>
          <script>
            const caixa = document.getElementById('caixa');
            let inicio;
            function passo(agora) {
              inicio ??= agora;
              const progresso = Math.min((agora - inicio) / 1000, 1);
              caixa.style.transform = 'translateX(' + progresso * 200 + 'px)';
              if (progresso < 1) requestAnimationFrame(passo);
              else console.log('animação concluída');
            }
            requestAnimationFrame(passo);
          </script>
        `),
        explanation: [
          'O callback recebe o horário do quadro; a posição é calculada pelo **tempo decorrido**, e não pelo número de quadros, então a velocidade é a mesma em telas de 60 Hz ou 120 Hz.',
          'Em abas em segundo plano, os navegadores suspendem ou reduzem os callbacks de `requestAnimationFrame`, economizando bateria.',
          'Para animações declarativas, CSS continua sendo a primeira escolha (CSS Avançado, módulo 3).',
        ],
      },
      {
        type: 'comparison',
        title: 'Filtrando 50 mil produtos enquanto o usuário digita',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              campo.addEventListener('input', () => {
                const termo = campo.value.toLowerCase();
                lista.replaceChildren(
                  ...produtos
                    .filter((p) => p.nome.toLowerCase().includes(termo))
                    .map(criarItem),
                );
              });
            `),
            comment:
              'Cada tecla dispara uma tarefa longa que filtra e recria milhares de elementos. As teclas seguintes ficam na fila e o campo "engasga".',
          },
          {
            verdict: 'correta',
            sample: js(`
              const filtrar = debounce(() => {
                const termo = campo.value.toLowerCase();
                const encontrados = produtos.filter((p) => p.nome.toLowerCase().includes(termo));
                lista.replaceChildren(...encontrados.slice(0, 100).map(criarItem));
              }, 200);
              campo.addEventListener('input', filtrar);
            `),
            comment:
              'O `debounce` (aula 1.3) evita filtrar a cada tecla, e só 100 itens são desenhados. Mas, quando o filtro roda, a tarefa ainda percorre os 50 mil produtos de uma vez.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              const darAVez = () => new Promise((r) => setTimeout(r, 0));
              let busca = 0;

              const filtrar = debounce(async () => {
                const minhaBusca = ++busca;
                const termo = campo.value.toLowerCase();
                const encontrados = [];
                for (let i = 0; i < produtos.length; i++) {
                  if (produtos[i].nome.toLowerCase().includes(termo)) encontrados.push(produtos[i]);
                  if (i % 5000 === 0) {
                    await darAVez();
                    if (minhaBusca !== busca) return; // uma busca mais nova começou
                  }
                }
                lista.replaceChildren(...encontrados.slice(0, 100).map(criarItem));
              }, 200);
              campo.addEventListener('input', filtrar);
            `),
            comment:
              'O filtro é dividido em partes que devolvem a vez ao event loop, e uma busca antiga é abandonada quando o usuário digita de novo. A página responde durante todo o processamento.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Observando a ordem e o travamento',
        text: 'Use o laboratório para os passos 1 a 3 e o DevTools do navegador para o passo 4.',
        steps: [
          'Antes de executar o trecho abaixo, escreva a ordem prevista das letras. Execute e compare.',
          'Troque `Promise.resolve().then` por `setTimeout(..., 0)` na linha da letra C e explique a nova ordem.',
          'Execute o exemplo da barra de progresso com e sem `darAVez` e descreva a diferença visual.',
          'No DevTools, aba Performance, grave a versão sem `darAVez` e localize a tarefa longa (marcada em vermelho).',
        ],
        sample: js(`
          setTimeout(() => console.log('A'), 0);
          Promise.resolve().then(() => {
            console.log('B');
            Promise.resolve().then(() => console.log('C'));
          });
          (async () => {
            console.log('D');
            await null;
            console.log('E');
          })();
          console.log('F');
        `),
        expected:
          'Ordem: D, F, B, E, C, A. D e F são síncronos (o corpo de uma função `async` roda de forma síncrona até o primeiro `await`); B e E são as microtarefas criadas durante o script, nessa ordem; C foi criada durante a execução de B e entra no fim da mesma fila, antes de qualquer tarefa; A é uma tarefa. Com `setTimeout` na letra C, a ordem passa a D, F, B, E, A, C, porque C vira uma tarefa agendada depois de A. Sem `darAVez`, a barra só aparece cheia; com ela, avança aos poucos, e a gravação mostra uma tarefa longa única no primeiro caso e várias tarefas curtas no segundo.',
        hint: 'Microtarefas criadas durante o esvaziamento da fila entram no fim da mesma fila e rodam antes de qualquer tarefa.',
      },
    ],
    mistakes: [
      {
        title: 'Achar que promises deixam a página respirar',
        description:
          'Microtarefas rodam todas antes da renderização. Para ceder a vez ao navegador, agende uma tarefa (`setTimeout`) ou use um Worker.',
      },
      {
        title: 'Esperar que mudanças no DOM apareçam durante um laço',
        description:
          'O DOM muda na hora, mas a pintura só acontece entre tarefas. Atualizações visuais intermediárias exigem dividir o trabalho.',
      },
      {
        title: 'Animar com `setInterval` e incrementos fixos',
        description:
          'Intervalos não acompanham os quadros e a velocidade varia com a carga. Use `requestAnimationFrame` e calcule pelo tempo decorrido, ou animações CSS.',
      },
    ],
    reflection: [
      {
        question: 'Por que a barra de progresso aparece já cheia na primeira versão?',
        answer:
          'Porque todo o laço é uma única tarefa. O valor da barra muda no DOM a cada volta, mas a renderização só acontece depois que a tarefa termina e as microtarefas esvaziam, quando o valor já é 100.',
      },
      {
        question: 'Em que situação dividir o trabalho com `setTimeout` não basta?',
        answer:
          'Quando o cálculo é pesado e indivisível, ou tão grande que, mesmo dividido, disputa a thread principal com a interface. Nesse caso, o cálculo deve ir para um Web Worker, que executa em outra thread.',
      },
    ],
    summary: [
      'O event loop executa uma tarefa, esvazia todas as microtarefas e, quando é hora de um quadro, renderiza.',
      'Promises e `queueMicrotask` criam microtarefas; `setTimeout`, eventos e mensagens criam tarefas.',
      'A pintura só acontece entre tarefas: tarefas longas congelam a página.',
      'Cadeias de microtarefas bloqueiam tanto quanto código síncrono.',
      'Dividir o trabalho e ceder a vez com uma tarefa mantém a interface responsiva.',
    ],
    glossary: [
      {
        term: 'Event loop',
        definition: 'Ciclo que executa tarefas, microtarefas e atualizações de renderização.',
      },
      {
        term: 'Tarefa',
        definition:
          'Unidade de trabalho da fila principal, como um script ou um callback de evento.',
      },
      {
        term: 'Microtarefa',
        definition: 'Trabalho executado logo após a tarefa atual, como reações de promises.',
      },
      {
        term: 'Tarefa longa',
        definition: 'Tarefa que ocupa a thread principal por mais de 50 ms.',
      },
      {
        term: '`requestAnimationFrame`',
        definition: 'Agenda uma função para executar antes da próxima pintura da tela.',
      },
    ],
    nextStep:
      'Código assíncrono também falha de forma assíncrona. A próxima aula trata de erros de domínio, de causas encadeadas e de onde capturar falhas síncronas e assíncronas.',
    selfCheck: [
      {
        question:
          'Uma microtarefa criada dentro de outra microtarefa roda antes ou depois do próximo `setTimeout`?',
        answer: 'Antes: a fila de microtarefas é esvaziada por completo antes da próxima tarefa.',
      },
      {
        question: 'Até onde o corpo de uma função `async` executa de forma síncrona?',
        answer: 'Até o primeiro `await`.',
      },
      {
        question: 'Qual técnica devolve o controle ao navegador no meio de um processamento?',
        answer: 'Aguardar uma tarefa, como `await new Promise((r) => setTimeout(r, 0))`.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'HTML Living Standard: Event loops',
        source: 'WHATWG (em inglês)',
        url: 'https://html.spec.whatwg.org/multipage/webappapis.html#event-loops',
      },
      {
        title: 'Using microtasks in JavaScript with queueMicrotask()',
        source: 'MDN Web Docs (em inglês)',
        url: `${MDN}/Web/API/HTML_DOM_API/Microtask_guide`,
      },
      {
        title: 'Optimize long tasks',
        source: 'web.dev (em inglês)',
        url: 'https://web.dev/articles/optimize-long-tasks',
      },
    ],
  },

  'tratamento-avancado-de-erros': {
    introduction: [
      'No JavaScript Intermediário você usou `try...catch`, exibiu estados de erro para requisições (aulas 4.3 e 4.5) e validou dados externos (aula 5.3). Em uma aplicação modular, porém, a pergunta deixa de ser "como capturar" e passa a ser **onde** capturar, **o que** lançar e **como não perder** a informação original no caminho.',
      'Nesta aula você vai projetar erros de domínio (aula 2.3), encadear causas com `cause`, lidar com várias falhas ao mesmo tempo com `AggregateError` e `Promise.allSettled`, evitar promises "soltas" e definir **fronteiras** onde os erros são tratados e apresentados.',
    ],
    objectives: [
      'Projetar classes de erro de domínio que permitam ao código decidir pela causa da falha',
      'Encadear a causa original ao converter erros técnicos em erros de domínio com `cause`',
      'Tratar várias falhas simultâneas com `AggregateError`, `Promise.any` e `Promise.allSettled`',
      'Decidir em que camada capturar cada erro, evitando erros engolidos e promises sem tratamento',
    ],
    priorKnowledge: [
      'Herança de `Error` e `instanceof` (aula 2.3).',
      'Event loop e microtarefas (aula 3.4).',
      '`try...catch` com `async`/`await` e estados de erro (JavaScript Intermediário, aulas 4.3 e 4.5).',
    ],
    body: [
      { type: 'heading', text: 'Erros técnicos e erros de domínio' },
      {
        type: 'paragraph',
        text: 'Um `TypeError: Failed to fetch` é um erro **técnico**: descreve o que falhou na infraestrutura. "Não foi possível carregar suas despesas" é um erro de **domínio**: descreve o que falhou para quem usa a aplicação. A camada de serviços converte um no outro, e a interface decide o que mostrar pelo **tipo** do erro, e não por trechos da mensagem.',
      },
      {
        type: 'code',
        sample: js(`
          class ErroDeDominio extends Error {
            constructor(mensagem, opcoes) {
              super(mensagem, opcoes);
              this.name = this.constructor.name;
            }
          }
          class DadosInvalidos extends ErroDeDominio {
            constructor(campo, mensagem) {
              super(mensagem);
              this.campo = campo;
            }
          }
          class FalhaDePersistencia extends ErroDeDominio {}

          try {
            throw new DadosInvalidos('valor', 'O valor deve ser maior que zero.');
          } catch (erro) {
            if (erro instanceof DadosInvalidos) console.log(erro.name, erro.campo, erro.message);
            else throw erro;
          }
        `),
        explanation: [
          'A saída é `DadosInvalidos valor O valor deve ser maior que zero.`',
          '`this.constructor.name` define o `name` automaticamente para todas as subclasses.',
          'O `catch` trata apenas o que sabe tratar e **relança** o resto. Capturar tudo para mostrar sempre a mesma mensagem esconde defeitos de programação.',
        ],
      },
      { type: 'heading', text: 'Encadeando a causa' },
      {
        type: 'code',
        sample: js(`
          class FalhaDePersistencia extends Error {
            constructor(mensagem, opcoes) {
              super(mensagem, opcoes);
              this.name = 'FalhaDePersistencia';
            }
          }

          function lerDespesas() {
            try {
              return JSON.parse('{ texto corrompido');
            } catch (erro) {
              throw new FalhaDePersistencia('Não foi possível ler as despesas salvas.', {
                cause: erro,
              });
            }
          }

          try {
            lerDespesas();
          } catch (erro) {
            console.log(erro.message);
            console.log('causa:', erro.cause.name);
          }
        `),
        explanation: [
          'O segundo argumento de `Error` aceita `{ cause }`: o erro original fica guardado em `erro.cause`, com mensagem e pilha.',
          'A interface usa a mensagem de domínio; quem investiga o defeito encontra o `SyntaxError` original. Antes de `cause`, a conversão costumava descartar essa informação.',
          'O console do navegador exibe a cadeia de causas ao mostrar o erro.',
        ],
      },
      { type: 'heading', text: 'Várias falhas ao mesmo tempo' },
      {
        type: 'code',
        sample: js(`
          const espelho = (nome, ok, ms) =>
            new Promise((resolver, rejeitar) =>
              setTimeout(() => (ok ? resolver(nome) : rejeitar(new Error(nome + ' fora do ar'))), ms),
            );

          Promise.any([espelho('A', false, 10), espelho('B', true, 30)]).then((vencedor) =>
            console.log('primeiro com sucesso:', vencedor),
          );

          Promise.any([espelho('A', false, 10), espelho('B', false, 20)]).catch((erro) => {
            console.log(erro.name, erro.errors.map((e) => e.message));
          });

          Promise.allSettled([espelho('A', true, 5), espelho('B', false, 5)]).then((resultados) =>
            console.log(resultados.map((r) => r.status)),
          );
        `),
        explanation: [
          '`Promise.any` resolve com o primeiro sucesso. Se **todas** falharem, rejeita com um `AggregateError`, cujo campo `errors` lista cada falha.',
          '`Promise.allSettled` nunca rejeita: devolve o resultado de cada promise com `status` igual a `"fulfilled"` ou `"rejected"`. É a escolha quando uma falha parcial é aceitável, como carregar vários painéis independentes.',
          '`Promise.all`, por outro lado, rejeita na primeira falha e descarta os demais resultados.',
        ],
      },
      { type: 'heading', text: 'Promises sem tratamento' },
      {
        type: 'code',
        sample: js(`
          window.addEventListener('unhandledrejection', (evento) => {
            console.error('Rejeição sem tratamento:', evento.reason.message);
          });

          async function salvar() {
            throw new Error('servidor indisponível');
          }

          salvar(); // sem await nem catch: a promise rejeitada fica "solta"
        `),
        explanation: [
          'Uma função `async` chamada sem `await` nem `.catch` devolve uma promise que ninguém observa. Se ela rejeitar, o `try...catch` de quem chamou não vê o erro.',
          'O navegador dispara o evento `unhandledrejection`, útil para **registrar** esses casos, mas não para tratá-los: nesse ponto, já não se sabe que operação falhou.',
          'Regra: toda promise é aguardada, retornada ou recebe um `.catch`.',
        ],
      },
      { type: 'heading', text: 'Fronteiras de tratamento' },
      {
        type: 'list',
        items: [
          '**Domínio**: lança erros de domínio quando uma regra é violada; não captura nada que não saiba resolver.',
          '**Serviços**: capturam erros técnicos (rede, JSON, armazenamento) e os convertem em erros de domínio com `cause`.',
          '**Interface**: é a fronteira. Captura erros de domínio e mostra uma mensagem adequada, um estado de erro e, quando faz sentido, uma ação (tentar de novo). Erros inesperados são registrados e exibidos de forma genérica.',
          '**`finally`**: libera recursos e restaura a interface (esconder o indicador de carregamento) em qualquer caminho.',
        ],
      },
      {
        type: 'comparison',
        title: 'Carregando as despesas salvas',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              async function carregar() {
                try {
                  const dados = await repositorio.listar();
                  renderizar(dados);
                } catch {
                  // ignora: a lista fica vazia
                }
              }
            `),
            comment:
              'O erro é engolido: o usuário vê uma lista vazia e pensa que perdeu os dados. Um defeito de programação dentro de `renderizar` também desaparece sem rastro.',
          },
          {
            verdict: 'correta',
            sample: js(`
              async function carregar() {
                try {
                  renderizar(await repositorio.listar());
                } catch (erro) {
                  console.error(erro);
                  mostrarErro('Não foi possível carregar as despesas.');
                }
              }
            `),
            comment:
              'O erro é registrado e o usuário recebe uma mensagem. Mas qualquer falha, inclusive um defeito em `renderizar`, recebe a mesma mensagem de "não foi possível carregar".',
          },
          {
            verdict: 'melhor',
            sample: js(`
              // serviço
              async function listar() {
                try {
                  return JSON.parse(localStorage.getItem('despesas') ?? '[]');
                } catch (erro) {
                  throw new FalhaDePersistencia('Dados salvos ilegíveis.', { cause: erro });
                }
              }

              // interface (fronteira)
              async function carregar() {
                indicador.hidden = false;
                try {
                  renderizar(await listar());
                } catch (erro) {
                  if (!(erro instanceof FalhaDePersistencia)) throw erro;
                  mostrarErro('Não foi possível ler suas despesas.', { tentarDeNovo: carregar });
                } finally {
                  indicador.hidden = true;
                }
              }
            `),
            comment:
              'O serviço converte o erro técnico preservando a causa; a interface trata apenas a falha esperada, oferece uma ação e relança defeitos de programação, que aparecem no console com a pilha completa. O `finally` restaura a interface em qualquer caminho.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Painel com três fontes independentes',
        text: 'Um painel mostra saldo, últimas despesas e metas, cada um vindo de uma função assíncrona que pode falhar.',
        steps: [
          'Crie três funções assíncronas que resolvem ou rejeitam após um atraso (use a função `espelho` da aula como modelo).',
          'Carregue as três com `Promise.allSettled` e exiba cada painel ou uma mensagem de erro própria para o painel que falhou.',
          'Converta a falha de uma das fontes em um erro de domínio com `cause` e mostre, no console, a mensagem de domínio e a causa.',
          'Chame uma função `async` que rejeita sem `await` e observe o evento `unhandledrejection`; depois corrija a chamada.',
        ],
        expected:
          'Os painéis que resolveram aparecem normalmente e apenas o que falhou mostra a mensagem de erro, sem derrubar os outros. O console mostra o erro de domínio e, em `cause`, o erro original. Antes da correção, o ouvinte de `unhandledrejection` registra a rejeição solta; depois de acrescentar `await` dentro de `try...catch` (ou `.catch`), o evento não ocorre mais.',
        hint: 'Percorra o resultado de `allSettled` com `for (const r of resultados)` e decida pelo `r.status`.',
      },
    ],
    mistakes: [
      {
        title: 'Engolir erros com `catch` vazio',
        description:
          'Um `catch {}` sem tratamento transforma falhas em comportamentos estranhos e sem rastro. Trate, converta ou relance.',
      },
      {
        title: 'Decidir pelo texto da mensagem',
        description:
          '`if (erro.message.includes("rede"))` quebra quando a mensagem muda ou é traduzida. Decida pelo tipo (`instanceof`) ou por um código estável.',
      },
      {
        title: 'Converter erros sem guardar a causa',
        description:
          '`throw new Error("Falha ao salvar")` dentro de um `catch` descarta o erro original. Passe `{ cause: erro }`.',
      },
      {
        title: 'Lançar valores que não são `Error`',
        description:
          '`throw "falhou"` não tem pilha nem `name`. Lance sempre instâncias de `Error` ou de subclasses.',
      },
    ],
    reflection: [
      {
        question: 'Por que a interface deve relançar erros que não reconhece?',
        answer:
          'Porque um erro inesperado costuma ser um defeito de programação. Se for tratado como uma falha esperada, recebe uma mensagem enganosa e some do registro. Relançado, aparece no console com a pilha completa e pode ser corrigido.',
      },
      {
        question: 'Quando `Promise.allSettled` é mais adequado que `Promise.all`?',
        answer:
          'Quando as operações são independentes e o sucesso parcial é útil, como painéis diferentes de uma página. `Promise.all` rejeita na primeira falha e descarta os resultados que deram certo.',
      },
    ],
    summary: [
      'Erros de domínio descrevem falhas para o negócio; erros técnicos, para a infraestrutura.',
      '`{ cause }` preserva o erro original ao convertê-lo.',
      '`Promise.any` rejeita com `AggregateError` só se todas falharem; `allSettled` devolve todos os resultados.',
      'Toda promise deve ser aguardada, retornada ou receber `.catch`.',
      'Cada camada trata o que sabe tratar; a interface é a fronteira que apresenta o erro.',
    ],
    glossary: [
      {
        term: 'Erro de domínio',
        definition:
          'Erro que representa a violação de uma regra ou uma falha do ponto de vista do negócio.',
      },
      {
        term: '`cause`',
        definition: 'Propriedade de `Error` que guarda o erro que originou o atual.',
      },
      {
        term: '`AggregateError`',
        definition: 'Erro que reúne várias falhas no campo `errors`.',
      },
      {
        term: 'Fronteira de erro',
        definition: 'Ponto da aplicação responsável por capturar e apresentar erros.',
      },
      {
        term: 'Promise solta',
        definition: 'Promise que ninguém aguarda nem trata, cujas rejeições passam despercebidas.',
      },
    ],
    nextStep:
      'O módulo 4 muda o foco da linguagem para a qualidade do código: legibilidade, padrões de projeto e testes automatizados, começando pelos princípios de código limpo.',
    selfCheck: [
      {
        question: 'Como acessar o erro original guardado em um erro convertido?',
        answer: 'Por `erro.cause`.',
      },
      {
        question: 'O que `Promise.any` devolve quando todas as promises rejeitam?',
        answer: 'Uma rejeição com `AggregateError`, cujo campo `errors` lista as falhas.',
      },
      {
        question: 'Para que serve o evento `unhandledrejection`?',
        answer: 'Para registrar rejeições de promises que ninguém tratou.',
      },
    ],
    estimatedMinutes: 75,
    references: [
      {
        title: 'Error',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Error`,
      },
      {
        title: 'Error: cause',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Error/cause`,
      },
      {
        title: 'AggregateError',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/AggregateError`,
      },
      {
        title: 'Promise.allSettled()',
        source: 'MDN Web Docs (em inglês)',
        url: `${REF}/Global_Objects/Promise/allSettled`,
      },
    ],
  },
};
