import { CourseLessonContent } from '../../models/lesson-content.model';
import { html, js, MDN } from './helpers';

// JavaScript Intermediário — Módulo 5: Organização e qualidade de aplicações

const API = 'https://api.devmaster.example';

export const MODULE_5: CourseLessonContent = {
  'funcoes-que-guardam-estado-closures-na-interface': {
    introduction: [
      'No JavaScript Básico (aula 4.3) você viu que variáveis declaradas dentro de uma função só existem ali dentro. Mas há um detalhe que muda tudo: uma função criada dentro de outra **continua enxergando** as variáveis de fora, mesmo depois que a função externa terminou. Essa combinação de função e variáveis lembradas é uma **closure**.',
      'Você já usou closures sem perceber: todo ouvinte de evento que usa uma variável declarada antes dele é uma. Nesta aula você vai usá-las de propósito, para criar funções com estado próprio e ouvintes configurados.',
    ],
    objectives: [
      'Explicar o que é uma closure e por que a função interna mantém acesso às variáveis externas',
      'Criar funções com estado privado usando funções fábrica',
      'Usar closures para configurar ouvintes de eventos sem variáveis globais',
      'Prever o valor capturado por closures em laços com `let` e `var`',
    ],
    priorKnowledge: [
      'Escopo de variáveis (JavaScript Básico, aula 4.3).',
      'Funções como valores e arrow functions (JavaScript Básico, aulas 4.1 e 4.4).',
    ],
    body: [
      { type: 'heading', text: 'Uma função que lembra' },
      {
        type: 'code',
        sample: js(`
          function criarContador() {
            let total = 0;
            return function incrementar() {
              total += 1;
              return total;
            };
          }

          const contarCliques = criarContador();
          const contarVisitas = criarContador();
          console.log(contarCliques()); // 1
          console.log(contarCliques()); // 2
          console.log(contarVisitas()); // 1 — outro total, independente
        `),
        explanation: [
          '`criarContador` terminou, mas `total` continua existindo, porque `incrementar` ainda se refere a ele.',
          'Cada chamada de `criarContador` cria um **novo** `total`: os dois contadores não se misturam.',
          'Ninguém de fora consegue alterar `total` diretamente: o único jeito é chamar a função. Isso é **estado privado**.',
        ],
      },
      { type: 'heading', text: 'Ouvintes configurados' },
      {
        type: 'code',
        sample: js(`
          function criarLimitador(campo, saida, maximo) {
            return () => {
              const restantes = maximo - campo.value.length;
              saida.textContent = \`\${restantes} caracteres restantes\`;
              saida.classList.toggle('alerta', restantes < 10);
            };
          }

          for (const campo of document.querySelectorAll('[data-maximo]')) {
            const saida = document.getElementById(campo.getAttribute('aria-describedby'));
            const atualizar = criarLimitador(campo, saida, Number(campo.dataset.maximo));
            campo.addEventListener('input', atualizar);
            atualizar();
          }
        `),
        explanation: [
          'Cada campo recebe um ouvinte que lembra **o seu** campo, a sua saída e o seu limite.',
          'Nenhuma variável global é necessária, e a função devolvida tem nome (`atualizar`), o que permite removê-la depois.',
        ],
      },
      { type: 'heading', text: 'Closures em laços: `let` e `var`' },
      {
        type: 'code',
        sample: js(`
          for (var i = 1; i <= 3; i++) {
            setTimeout(() => console.log('var:', i), 0);  // 4, 4, 4
          }
          for (let j = 1; j <= 3; j++) {
            setTimeout(() => console.log('let:', j), 0);  // 1, 2, 3
          }
        `),
        explanation: [
          'Com `var`, existe uma única variável `i` para o laço inteiro; quando as funções rodam, ela já vale 4.',
          'Com `let`, cada volta do laço tem sua própria `j`, e cada função lembra a sua.',
          'Esse é um dos motivos pelos quais `var` deixou de ser usado.',
        ],
      },
      {
        type: 'callout',
        variant: 'dica',
        title: 'Veja as variáveis lembradas',
        text: 'No DevTools, pause dentro de uma função (com `debugger` ou um ponto de interrupção) e abra o painel Escopo (Scope): a seção "Closure" mostra as variáveis que a função está lembrando.',
      },
      {
        type: 'comparison',
        title: 'Botão "Desfazer" com limite de tentativas',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              var tentativas = 3;
              function desfazer() {
                if (tentativas === 0) return;
                tentativas--;
                // ...
              }
            `),
            comment:
              'Estado em variável global: qualquer script pode alterá-lo, e não é possível ter dois botões com contagens independentes.',
          },
          {
            verdict: 'correta',
            sample: js(`
              botao.dataset.tentativas = '3';
              botao.addEventListener('click', () => {
                const restantes = Number(botao.dataset.tentativas);
                if (restantes === 0) return;
                botao.dataset.tentativas = String(restantes - 1);
              });
            `),
            comment:
              'Cada botão tem sua contagem, mas o estado fica no DOM, como texto, e precisa ser convertido a cada uso.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function criarDesfazer(botao, limite, acao) {
                let restantes = limite;
                return () => {
                  if (restantes === 0) return;
                  restantes -= 1;
                  acao();
                  botao.disabled = restantes === 0;
                };
              }
              botao.addEventListener('click', criarDesfazer(botao, 3, desfazerUltimaEdicao));
            `),
            comment:
              'Estado privado em uma closure, independente para cada botão, e o botão fica desativado quando as tentativas acabam.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Contadores de caracteres com closures',
        steps: [
          'Complete `criarLimitador` para devolver uma função que atualiza a contagem do seu campo.',
          'Registre a função devolvida como ouvinte de `input` em cada campo com `data-maximo`.',
          'Confirme que os dois campos têm contagens independentes.',
          'Pause dentro da função devolvida com `debugger`, no DevTools do navegador, e encontre as variáveis da closure.',
        ],
        sample: html(`
          <p><label for="titulo">Título</label><br><input id="titulo" data-maximo="40" aria-describedby="titulo-cont"><br><small id="titulo-cont"></small></p>
          <p><label for="resumo">Resumo</label><br><textarea id="resumo" data-maximo="140" aria-describedby="resumo-cont"></textarea><br><small id="resumo-cont"></small></p>
          <style>.alerta { color: #b91c1c; font-weight: 700; }</style>
          <script>
            function criarLimitador(campo, saida, maximo) {
              // devolva uma função que mostre quantos caracteres restam
            }
          </script>
        `),
        expected:
          'Cada campo mostra "N caracteres restantes" de acordo com o seu limite (40 e 140), e a contagem fica em destaque quando faltam menos de 10.',
        hint: 'Chame a função devolvida uma vez logo depois de criá-la, para mostrar a contagem inicial.',
      },
    ],
    mistakes: [
      {
        title: 'Achar que a variável é copiada',
        description:
          'A closure lembra a variável, não o valor do momento: se a variável mudar, a função vê o valor novo.',
      },
      {
        title: '`var` em laços com funções',
        description: 'Todas as funções compartilham a mesma variável. Use `let`.',
      },
      {
        title: 'Estado global para o que é de um componente',
        description:
          'Variáveis globais impedem ter dois componentes independentes. Guarde o estado em uma closure ou em um objeto do componente.',
      },
    ],
    reflection: [
      {
        question: 'Por que closures permitem "estado privado"?',
        answer:
          'Porque a variável só é acessível pelas funções criadas no mesmo escopo. Quem tem a função pode usá-la, mas não consegue ler ou alterar a variável diretamente, o que impede alterações acidentais.',
      },
      {
        question: 'Onde você já usou closures sem perceber?',
        answer:
          'Em qualquer ouvinte de evento ou função passada a `setTimeout`, `map` ou `then` que usa uma variável declarada fora dela, como o elemento selecionado antes do `addEventListener`.',
      },
    ],
    summary: [
      'Uma closure é uma função que lembra as variáveis do escopo onde foi criada.',
      'Funções fábrica criam funções com estado privado e independente.',
      'Closures configuram ouvintes sem variáveis globais.',
      'Em laços, `let` cria uma variável por volta; `var`, uma para o laço todo.',
    ],
    glossary: [
      {
        term: 'Closure',
        definition: 'Combinação de uma função com as variáveis do escopo em que ela foi criada.',
      },
      {
        term: 'Função fábrica',
        definition: 'Função que cria e devolve outras funções ou objetos configurados.',
      },
      {
        term: 'Estado privado',
        definition: 'Dados acessíveis apenas por funções específicas, sem acesso direto de fora.',
      },
    ],
    nextStep:
      'Closures ajudam a organizar partes pequenas. A próxima aula organiza uma aplicação inteira: estado, renderização e eventos, cada um em seu lugar.',
    selfCheck: [
      {
        question: 'Duas chamadas de `criarContador()` compartilham o mesmo `total`?',
        answer: 'Não; cada chamada cria um `total` novo.',
      },
      {
        question: 'Qual a saída de `for (var i = 0; i < 2; i++) setTimeout(() => console.log(i))`?',
        answer: '2 e 2.',
      },
      {
        question: 'Onde ver as variáveis de uma closure no DevTools?',
        answer: 'No painel Escopo (Scope), na seção "Closure", com a execução pausada.',
      },
    ],
    estimatedMinutes: 40,
    references: [
      {
        title: 'Closures',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Guide/Closures`,
      },
      {
        title: 'let',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Statements/let`,
      },
    ],
  },

  'organizando-uma-aplicacao-estado-renderizacao-e-eventos': {
    introduction: [
      'Uma aplicação pequena cabe em um arquivo sem organização. Quando ela cresce (filtros, persistência, busca na API, várias telas), o código vira um emaranhado: ouvintes que alteram o DOM, salvam no `localStorage` e fazem `fetch`, tudo misturado. Encontrar um erro exige ler tudo.',
      'Nesta aula você vai organizar uma aplicação em partes com responsabilidades claras: estado, ações, renderização, persistência e eventos. É a mesma separação que frameworks de interface adotam, aqui escrita à mão.',
    ],
    objectives: [
      'Organizar uma aplicação em estado, ações, renderização, persistência e eventos',
      'Escrever ações que só alteram o estado e funções de renderização que só leem o estado',
      'Calcular valores derivados (filtros, contagens) a partir do estado em vez de guardá-los',
      'Reescrever código misturado em funções de responsabilidade única',
    ],
    priorKnowledge: [
      'Renderização a partir de dados (aula 2.5).',
      'Delegação de eventos (aula 3.4) e persistência (aula 3.5).',
    ],
    body: [
      { type: 'heading', text: 'As partes' },
      {
        type: 'list',
        items: [
          '**Estado**: um objeto com tudo o que descreve a situação da aplicação. Só dados, nada de elementos do DOM.',
          '**Ações**: funções que recebem uma intenção (adicionar, filtrar, concluir) e alteram o estado. Não tocam no DOM.',
          '**Seletores (valores derivados)**: funções que calculam, a partir do estado, o que mostrar: a lista filtrada, o total.',
          '**Renderização**: uma função que lê o estado e atualiza o DOM. Não altera o estado.',
          '**Persistência**: salvar e carregar (aula 3.5), chamada depois das ações.',
          '**Eventos**: ouvintes que traduzem o que a pessoa fez em ações. Pouca lógica.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          // ----- estado
          const estado = carregar() ?? { tarefas: [], filtro: 'todas' };

          // ----- ações
          function atualizar(mudanca) {
            mudanca(estado);
            salvar(estado);
            render();
          }
          const acoes = {
            adicionar: (titulo) => atualizar((s) => s.tarefas.push({ id: crypto.randomUUID(), titulo, feita: false })),
            alternar: (id) => atualizar((s) => {
              const t = s.tarefas.find((t) => t.id === id);
              if (t) t.feita = !t.feita;
            }),
            filtrar: (filtro) => atualizar((s) => { s.filtro = filtro; }),
          };

          // ----- valores derivados
          function tarefasVisiveis(s) {
            if (s.filtro === 'pendentes') return s.tarefas.filter((t) => !t.feita);
            if (s.filtro === 'feitas') return s.tarefas.filter((t) => t.feita);
            return s.tarefas;
          }

          // ----- renderização
          function render() {
            lista.replaceChildren(...tarefasVisiveis(estado).map(criarItem));
            contador.textContent = \`\${estado.tarefas.filter((t) => !t.feita).length} pendente(s)\`;
          }

          // ----- eventos
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            acoes.adicionar(new FormData(form).get('titulo'));
            form.reset();
          });
          lista.addEventListener('click', (e) => {
            const item = e.target.closest('[data-id]');
            if (e.target.closest('[data-action="alternar"]') && item) acoes.alternar(item.dataset.id);
          });
          render();
        `),
        explanation: [
          '`atualizar` garante a sequência: alterar o estado, salvar, renderizar. Nenhuma ação esquece um desses passos.',
          'A lista filtrada não é guardada: é calculada a cada renderização. Assim nunca fica desatualizada.',
          'Os ouvintes só traduzem eventos em ações; a lógica fica nas ações, fáceis de testar sem DOM.',
          'Em aplicações maiores, cada parte vai para um arquivo próprio com módulos ES, tema do JavaScript Avançado.',
        ],
      },
      {
        type: 'callout',
        variant: 'importante',
        title: 'Uma direção só',
        text: 'Evento → ação → estado → renderização. Os dados fluem sempre nesse sentido. Quando um ouvinte altera o DOM diretamente "só desta vez", a tela deixa de ser um reflexo do estado, e os erros de dessincronização voltam.',
      },
      {
        type: 'comparison',
        title: 'Marcar uma tarefa como feita',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              lista.addEventListener('click', (e) => {
                const li = e.target.closest('li');
                li.classList.toggle('feita');
                const tarefas = JSON.parse(localStorage.getItem('tarefas'));
                const t = tarefas.find((t) => t.titulo === li.textContent);
                t.feita = !t.feita;
                localStorage.setItem('tarefas', JSON.stringify(tarefas));
                contador.textContent = document.querySelectorAll('li:not(.feita)').length;
              });
            `),
            comment:
              'O ouvinte faz tudo: altera o DOM, lê e grava o armazenamento, identifica a tarefa pelo texto e conta itens na tela. Qualquer mudança exige entender o bloco inteiro.',
          },
          {
            verdict: 'correta',
            sample: js(`
              lista.addEventListener('click', (e) => {
                const id = e.target.closest('[data-id]').dataset.id;
                const t = estado.tarefas.find((t) => t.id === id);
                t.feita = !t.feita;
                salvar(estado);
                render();
              });
            `),
            comment:
              'O estado é a fonte de verdade e a tela é derivada. Mas a lógica de alterar a tarefa está no ouvinte, e outro ponto da interface que quiser alternar precisará repeti-la.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              lista.addEventListener('click', (e) => {
                const item = e.target.closest('[data-id]');
                if (item && e.target.closest('[data-action="alternar"]')) acoes.alternar(item.dataset.id);
              });
            `),
            comment:
              'O ouvinte só traduz o clique em uma ação. `acoes.alternar` altera o estado, salva e renderiza, e pode ser usada por um atalho de teclado ou por um teste.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Reorganizando uma lista de estudos',
        steps: [
          'Leia o código do exemplo e marque, em comentários, o que é estado, ação, renderização, persistência e evento.',
          'Crie um objeto `estado` e uma função `render` que desenha tudo a partir dele.',
          'Crie as ações `adicionar`, `concluir` e `filtrar`, todas passando por uma função `atualizar`.',
          'Reduza os ouvintes a chamadas de ações.',
          'Confirme que a aplicação continua funcionando e que os dados persistem entre execuções.',
        ],
        sample: html(`
          <form id="form"><label>Assunto <input name="assunto" required></label> <button>Adicionar</button></form>
          <p><button type="button" data-filtro="todos">Todos</button> <button type="button" data-filtro="pendentes">Pendentes</button></p>
          <ul id="lista"></ul>
          <p id="contador"></p>
          <script>
            const lista = document.querySelector('#lista');
            document.querySelector('#form').addEventListener('submit', (e) => {
              e.preventDefault();
              const li = document.createElement('li');
              li.textContent = new FormData(e.currentTarget).get('assunto');
              li.addEventListener('click', () => {
                li.classList.toggle('feito');
                document.querySelector('#contador').textContent = lista.querySelectorAll('li:not(.feito)').length + ' pendente(s)';
              });
              lista.append(li);
              localStorage.setItem('estudos', lista.innerHTML);
              document.querySelector('#contador').textContent = lista.querySelectorAll('li:not(.feito)').length + ' pendente(s)';
              e.currentTarget.reset();
            });
            for (const b of document.querySelectorAll('[data-filtro]')) {
              b.addEventListener('click', () => {
                for (const li of lista.children) li.hidden = b.dataset.filtro === 'pendentes' && li.classList.contains('feito');
              });
            }
          </script>
          <style>.feito { text-decoration: line-through; }</style>
        `),
        expected:
          'O código final tem um objeto de estado, uma função `render`, ações que alteram o estado e chamam `salvar` e `render`, e ouvintes curtos. O comportamento é o mesmo, e os assuntos continuam salvos (agora como JSON, não como HTML).',
        hint: 'Guardar `innerHTML` no armazenamento também é um risco de XSS se o conteúdo vier de outra fonte. Guarde o estado como JSON.',
      },
    ],
    mistakes: [
      {
        title: 'Ouvintes que fazem tudo',
        description:
          'Misturar DOM, dados e armazenamento no mesmo ouvinte torna o código difícil de mudar. Separe em ações.',
      },
      {
        title: 'Guardar valores derivados',
        description:
          'Uma lista filtrada guardada no estado fica desatualizada. Calcule a partir dos dados.',
      },
      {
        title: 'Alterar o DOM fora da renderização',
        description: 'A tela deixa de refletir o estado. Toda mudança passa por uma ação.',
      },
    ],
    reflection: [
      {
        question: 'Que vantagem a separação traz na hora de corrigir um erro?',
        answer:
          'O tipo de erro indica onde procurar: dado errado, nas ações; dado certo mas tela errada, na renderização; nada acontece ao clicar, nos eventos. Em código misturado, é preciso ler tudo.',
      },
      {
        question: 'Por que frameworks de interface adotam essa organização?',
        answer:
          'Porque ela torna a interface previsível: dado o mesmo estado, a tela é sempre a mesma. O framework automatiza a renderização eficiente, mas a ideia de estado, ações e fluxo em uma direção é a mesma.',
      },
    ],
    summary: [
      'Estado, ações, valores derivados, renderização, persistência e eventos têm responsabilidades separadas.',
      'Ações alteram o estado; a renderização só lê.',
      'Valores derivados são calculados, não guardados.',
      'Os dados fluem em uma direção: evento, ação, estado, renderização.',
    ],
    glossary: [
      {
        term: 'Responsabilidade única',
        definition:
          'Princípio segundo o qual cada função ou módulo deve ter um só motivo para mudar.',
      },
      {
        term: 'Ação',
        definition: 'Função que representa uma intenção e altera o estado.',
      },
      {
        term: 'Fluxo de dados unidirecional',
        definition:
          'Organização em que os dados seguem sempre o mesmo sentido, do estado para a interface.',
      },
    ],
    nextStep:
      'Uma aplicação organizada ainda depende de dados que vêm de fora: o que a pessoa digita, o que estava salvo, o que a API devolve. A próxima aula trata de validar esses dados.',
    selfCheck: [
      {
        question: 'Uma função de renderização deve alterar o estado?',
        answer: 'Não; ela só lê o estado e atualiza o DOM.',
      },
      {
        question: 'A lista filtrada deve ficar no estado?',
        answer: 'Não; o filtro fica no estado e a lista filtrada é calculada a partir dele.',
      },
      {
        question: 'Qual a ordem do fluxo de dados?',
        answer: 'Evento, ação, estado, renderização.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'JavaScript Guide: Functions',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Guide/Functions`,
      },
      {
        title: 'JavaScript modules',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Guide/Modules`,
      },
      {
        title: 'Introduction to client-side frameworks',
        source: 'MDN Web Docs',
        url: `${MDN}/Learn_web_development/Core/Frameworks_libraries/Introduction`,
      },
    ],
  },

  'validando-dados-de-fontes-externas': {
    introduction: [
      'Seu código conhece os dados que ele mesmo cria. Os que vêm de fora, não: o texto digitado pode ter espaços sobrando, o número pode vir como texto, o `localStorage` pode ter um formato antigo, a API pode devolver `null` onde você esperava um array. Usar esses dados sem conferir é a origem de erros como `Cannot read properties of undefined` e de interfaces que mostram "NaN" ou "undefined".',
      'Nesta aula você vai validar e normalizar dados nas bordas da aplicação, no momento em que entram, para que o restante do código possa confiar neles.',
    ],
    objectives: [
      'Identificar as fronteiras por onde dados externos entram na aplicação',
      'Validar tipos com `typeof`, `Array.isArray` e `Number.isFinite`',
      'Tratar dados (aparar textos, converter números, aplicar valores padrão) antes de usá-los',
      'Projetar funções de validação que devolvem dados limpos ou uma lista de problemas',
    ],
    priorKnowledge: [
      'Persistência com versão e migração (aula 3.5).',
      '`fetch` e tratamento de erros (aulas 4.4 e 4.5).',
    ],
    body: [
      { type: 'heading', text: 'As fronteiras' },
      {
        type: 'list',
        items: [
          '**Pessoa**: campos de formulário, parâmetros de endereço (`location.search`).',
          '**Armazenamento**: `localStorage`, arquivos importados.',
          '**Rede**: respostas de APIs.',
          'Valide **na fronteira**, uma vez. Dentro da aplicação, os dados já são confiáveis, e o código não precisa se defender em cada função.',
        ],
      },
      { type: 'heading', text: 'Verificando tipos' },
      {
        type: 'code',
        sample: js(`
          typeof 'abc' === 'string';      // true
          typeof 42 === 'number';         // true, mas NaN também é 'number'!
          Number.isFinite(42);            // true
          Number.isFinite(NaN);           // false
          Number.isFinite('42');          // false: não converte
          Array.isArray([]);              // true
          typeof [] === 'object';         // true (não ajuda a diferenciar)
          typeof null === 'object';       // true (um erro histórico da linguagem)
          valor !== null && typeof valor === 'object' && !Array.isArray(valor); // objeto comum
        `),
        explanation: [
          '`typeof` resolve textos, números, booleanos e funções, mas não diferencia array, objeto e `null`.',
          '`Number.isFinite` rejeita `NaN` e `Infinity`, que passam em `typeof`.',
          'Combine as verificações em funções pequenas e reutilizáveis.',
        ],
      },
      { type: 'heading', text: 'Validar e normalizar juntos' },
      {
        type: 'code',
        sample: js(`
          function validarSessao(bruto) {
            const problemas = [];
            const assunto = typeof bruto?.assunto === 'string' ? bruto.assunto.trim() : '';
            if (!assunto) problemas.push('Informe o assunto.');

            const minutos = Number(bruto?.minutos);
            if (!Number.isInteger(minutos) || minutos < 5 || minutos > 240) {
              problemas.push('A duração deve ser um número inteiro entre 5 e 240 minutos.');
            }

            const data = new Date(bruto?.data);
            if (Number.isNaN(data.getTime())) problemas.push('Informe uma data válida.');

            return problemas.length
              ? { ok: false, problemas }
              : { ok: true, valor: { assunto, minutos, data: data.toISOString().slice(0, 10) } };
          }

          validarSessao({ assunto: '  Grid  ', minutos: '45', data: '2027-03-10' });
          // { ok: true, valor: { assunto: 'Grid', minutos: 45, data: '2027-03-10' } }
        `),
        explanation: [
          'A função recebe dados **brutos** de qualquer fonte e devolve dados **limpos** (texto aparado, número convertido, data padronizada) ou a lista de problemas.',
          'Ela não lança erro nem mexe no DOM: quem chama decide se mostra as mensagens no formulário, descarta um item do armazenamento ou registra um aviso.',
          'A mesma função valida o formulário, os dados importados e os dados lidos do `localStorage`.',
        ],
      },
      { type: 'heading', text: 'Listas de fontes externas' },
      {
        type: 'code',
        sample: js(`
          function validarLista(bruta) {
            if (!Array.isArray(bruta)) return { validos: [], descartados: 0 };
            const resultados = bruta.map(validarSessao);
            return {
              validos: resultados.filter((r) => r.ok).map((r) => r.valor),
              descartados: resultados.filter((r) => !r.ok).length,
            };
          }
        `),
        explanation: [
          'Um item inválido não derruba a lista inteira: os válidos são aproveitados.',
          'Informar quantos foram descartados ("2 itens com problemas foram ignorados") é mais honesto do que descartá-los em silêncio.',
        ],
      },
      {
        type: 'callout',
        variant: 'atencao',
        title: 'Validação no navegador não é segurança',
        text: 'Qualquer pessoa pode alterar o JavaScript da página ou enviar requisições diretamente ao servidor. A validação no navegador melhora a experiência e protege a interface de dados malformados; a proteção dos dados armazenados é responsabilidade do servidor, que precisa validar tudo de novo.',
      },
      {
        type: 'comparison',
        title: 'Exibindo cursos vindos de uma API',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              const cursos = await resposta.json();
              total.textContent = cursos.reduce((s, c) => s + c.cargaHoraria, 0) + ' horas';
            `),
            comment:
              'Se a API devolver `null`, um objeto ou um curso sem `cargaHoraria`, o resultado é um erro ou "NaN horas".',
          },
          {
            verdict: 'correta',
            sample: js(`
              const cursos = await resposta.json();
              if (!Array.isArray(cursos)) throw new Error('Formato inesperado.');
              total.textContent = cursos.reduce((s, c) => s + (c.cargaHoraria || 0), 0) + ' horas';
            `),
            comment:
              'Protege contra o formato errado da lista, mas trata a validação dos itens no meio do cálculo, e `"20"` (texto) seria concatenado em vez de somado.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              function validarCurso(c) {
                const horas = Number(c?.cargaHoraria);
                return typeof c?.titulo === 'string' && Number.isFinite(horas)
                  ? { id: c.id, titulo: c.titulo.trim(), cargaHoraria: horas }
                  : null;
              }
              const dados = await resposta.json();
              const cursos = Array.isArray(dados) ? dados.map(validarCurso).filter(Boolean) : [];
              total.textContent = \`\${cursos.reduce((s, c) => s + c.cargaHoraria, 0)} horas\`;
            `),
            comment:
              'Os dados são validados e normalizados na entrada; o cálculo trabalha com dados confiáveis e fica simples.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Importando um plano de estudos',
        steps: [
          'O exemplo importa sessões de estudo de um texto JSON. Execute e observe o "NaN" e o "undefined" na tela.',
          'Escreva `validarSessao` para validar e normalizar assunto, minutos e data.',
          'Escreva `validarLista` e mostre quantos itens foram descartados.',
          'Teste com JSON inválido, com um objeto no lugar do array e com uma lista vazia.',
        ],
        sample: html(`
          <label for="entrada">Cole o JSON do plano</label><br>
          <textarea id="entrada" rows="6" cols="60">[{"assunto": " Grid ", "minutos": "45", "data": "2027-03-10"}, {"assunto": "", "minutos": 30, "data": "2027-03-11"}, {"assunto": "Fetch", "minutos": "muito", "data": "amanhã"}, {"assunto": "Closures", "minutos": 60, "data": "2027-03-12"}]</textarea><br>
          <button type="button" id="importar">Importar</button>
          <p id="status" role="status"></p>
          <ul id="lista"></ul>
          <p id="total"></p>
          <script>
            document.querySelector('#importar').addEventListener('click', () => {
              const sessoes = JSON.parse(document.querySelector('#entrada').value);
              document.querySelector('#lista').replaceChildren(...sessoes.map((s) =>
                Object.assign(document.createElement('li'), { textContent: s.assunto + ' — ' + s.minutos + ' min' })));
              document.querySelector('#total').textContent = 'Total: ' + sessoes.reduce((t, s) => t + s.minutos, 0) + ' min';
            });
          </script>
        `),
        expected:
          'Com o texto de exemplo, 2 sessões são importadas ("Grid — 45 min" e "Closures — 60 min"), o total é 105 min e a mensagem informa que 2 itens foram ignorados. JSON inválido ou um objeto mostram uma mensagem, sem erro no console.',
        hint: 'Envolva o `JSON.parse` em `try...catch` antes de chamar `validarLista`.',
      },
    ],
    mistakes: [
      {
        title: 'Confiar em `typeof` para números',
        description: '`typeof NaN` é "number". Use `Number.isFinite` ou `Number.isInteger`.',
      },
      {
        title: 'Validar em todo lugar',
        description:
          'Verificações espalhadas pela aplicação são inconsistentes. Valide na fronteira, uma vez.',
      },
      {
        title: 'Descartar a lista inteira por um item',
        description: 'Aproveite os itens válidos e informe quantos foram ignorados.',
      },
    ],
    reflection: [
      {
        question: 'Por que validar na fronteira simplifica o restante do código?',
        answer:
          'Porque, depois da fronteira, todo dado tem o formato garantido. As funções internas não precisam verificar tipos nem tratar casos estranhos, e ficam menores e mais fáceis de entender.',
      },
      {
        question: 'Se o servidor também valida, por que validar no navegador?',
        answer:
          'Para dar retorno imediato à pessoa, sem esperar uma ida e volta à rede, e para proteger a interface de respostas inesperadas da própria API ou de dados antigos no armazenamento. As duas validações têm objetivos diferentes.',
      },
    ],
    summary: [
      'Dados externos entram por formulários, armazenamento e rede; valide nessas fronteiras.',
      'Use `typeof`, `Array.isArray`, `Number.isFinite` e `Number.isInteger`.',
      'Valide e normalize juntos, devolvendo dados limpos ou uma lista de problemas.',
      'A validação no navegador não substitui a do servidor.',
    ],
    glossary: [
      {
        term: 'Fronteira (da aplicação)',
        definition: 'Ponto por onde dados externos entram no código.',
      },
      {
        term: 'Normalização',
        definition:
          'Conversão de dados para um formato padrão, como aparar textos e converter números.',
      },
      {
        term: 'Dado bruto',
        definition: 'Dado recebido de fora, ainda sem validação.',
      },
    ],
    nextStep:
      'Mesmo com dados validados e código organizado, erros acontecem. A última aula do curso mostra como investigá-los com as ferramentas do navegador.',
    selfCheck: [
      {
        question: '`Number.isFinite("42")` devolve o quê?',
        answer: '`false`, porque não converte texto.',
      },
      {
        question: 'Como verificar se um valor é um array?',
        answer: 'Com `Array.isArray(valor)`.',
      },
      {
        question: 'Onde a validação deve acontecer?',
        answer: 'Nas fronteiras, quando os dados entram na aplicação.',
      },
    ],
    estimatedMinutes: 45,
    references: [
      {
        title: 'typeof',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Operators/typeof`,
      },
      {
        title: 'Number.isFinite()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Number/isFinite`,
      },
      {
        title: 'Array.isArray()',
        source: 'MDN Web Docs',
        url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/isArray`,
      },
    ],
  },

  'depurando-aplicacoes-rede-armazenamento-e-eventos': {
    introduction: [
      'No JavaScript Básico (aula 4.5) você depurou funções com `console.log` e pontos de interrupção. Em aplicações com rede, armazenamento e muitos eventos, as perguntas são outras: a requisição saiu? O que o servidor respondeu? O que está salvo? Quem está ouvindo este clique? O DevTools tem um painel para cada uma.',
      'Nesta aula você vai seguir um roteiro de investigação: reproduzir, formular hipóteses, observar com a ferramenta certa e confirmar a correção.',
    ],
    objectives: [
      'Investigar falhas seguindo um roteiro: reproduzir, formular hipóteses, observar e confirmar',
      'Inspecionar requisições, respostas e tempos no painel Rede',
      'Inspecionar e alterar dados salvos no painel Aplicação',
      'Diagnosticar ouvintes de eventos e exceções com pontos de interrupção específicos',
    ],
    priorKnowledge: [
      'Depuração com console e DevTools (JavaScript Básico, aula 4.5).',
      'Eventos, persistência e `fetch` (módulos 3 e 4).',
    ],
    body: [
      { type: 'heading', text: 'Um roteiro' },
      {
        type: 'list',
        items: [
          '**Reproduzir**: descubra os passos exatos que levam ao erro. Erro que não se reproduz não se corrige com confiança.',
          '**Ler a mensagem**: o console mostra o tipo do erro, a mensagem e a linha. Clique no nome do arquivo para ir até ela.',
          '**Formular hipóteses**: "a resposta veio vazia", "o ouvinte não foi registrado", "o dado salvo está no formato antigo".',
          '**Observar com a ferramenta certa**: uma hipótese por vez, confirmada ou descartada pelo que o DevTools mostra.',
          '**Corrigir e confirmar**: refaça os passos do início e confira que o erro não aparece mais.',
        ],
      },
      { type: 'heading', text: 'Painel Rede' },
      {
        type: 'list',
        items: [
          'Filtre por **Fetch/XHR** para ver só as requisições do seu código.',
          'Clique em uma requisição: **Headers** mostra método, endereço, status e cabeçalhos; **Payload**, o corpo enviado; **Preview** e **Response**, o que voltou.',
          '**Timing** mostra quanto tempo cada etapa levou.',
          'Use **Throttling** ("Slow 4G") para simular conexões lentas e **Offline** para simular falta de rede.',
          'Ative **Preserve log** para não perder as requisições ao recarregar a página.',
          'No laboratório do DevMaster, a API é simulada dentro da página e não aparece no painel Rede; use os parâmetros `atraso`, `status` e `falha` da própria API para reproduzir esses cenários.',
        ],
      },
      { type: 'heading', text: 'Painel Aplicação' },
      {
        type: 'paragraph',
        text: 'Em Aplicação (Application) > Armazenamento local (Local storage), você vê as chaves e os valores salvos pela origem atual, pode editá-los e apagá-los. É o jeito mais rápido de testar a leitura de dados antigos ou corrompidos (aula 3.5) sem escrever código.',
      },
      { type: 'heading', text: 'Eventos e exceções' },
      {
        type: 'list',
        items: [
          'No painel Elementos, a aba **Ouvintes de eventos** (Event Listeners) mostra quais ouvintes estão registrados no elemento selecionado e nos ancestrais, com o link para o código.',
          'Em Fontes (Sources), **Pontos de interrupção de ouvintes** (Event Listener Breakpoints) pausam a execução quando qualquer evento de um tipo acontece, como "click", mesmo sem saber onde está o ouvinte.',
          '**Pausar em exceções** (ícone de pausa com sinal) para a execução na linha que lançou o erro, com todas as variáveis visíveis, inclusive em promises rejeitadas.',
          'Pontos de interrupção **condicionais** (clique com o botão direito no número da linha) só pausam quando uma expressão é verdadeira, como `id === 7`.',
          '**Logpoints** registram uma mensagem no console sem alterar o código, como um `console.log` temporário.',
        ],
      },
      {
        type: 'code',
        sample: js(`
          async function carregarCursos() {
            const resposta = await fetch(\`${API}/curso\`);  // erro de digitação no endereço
            const cursos = await resposta.json();
            render(cursos.filter((c) => c.nivel === filtro));
          }
          // Console: TypeError: cursos.filter is not a function
        `),
        explanation: [
          'A mensagem aponta a linha do `filter`, mas a causa está antes. O painel Rede (ou um ponto de interrupção na linha do `json()`) mostra a resposta: status 404 e corpo `{ "erro": "Recurso não encontrado." }`, um objeto, não um array.',
          'A investigação leva a duas correções: o endereço e a falta de verificação de `resposta.ok` (aula 4.4).',
        ],
      },
      {
        type: 'comparison',
        title: 'Investigando "o botão não faz nada"',
        versions: [
          {
            verdict: 'inadequada',
            sample: js(`
              // acrescenta console.log em todas as funções, recarrega, clica...
              console.log('aqui 1');
              console.log('aqui 2', estado);
              console.log('aqui 3???');
            `),
            comment:
              'Tentativa e erro sem hipótese: o código se enche de registros, e a causa continua desconhecida.',
          },
          {
            verdict: 'correta',
            sample: js(`
              // hipótese: o ouvinte não está registrado
              console.log('ouvinte registrado em', botao);
              botao.addEventListener('click', salvar);
            `),
            comment:
              'Uma hipótese testada de forma direta. Mas exige alterar e recarregar o código a cada teste.',
          },
          {
            verdict: 'melhor',
            sample: js(`
              // 1. Elementos > Ouvintes de eventos: há ouvinte de "click" no botão? onde?
              // 2. Fontes > Pontos de interrupção de ouvintes > Mouse > click: o código pausa?
              // 3. Se pausa, avance linha a linha e observe o estado no painel Escopo.
            `),
            comment:
              'As ferramentas respondem às hipóteses sem alterar o código: se existe o ouvinte, se ele é chamado e o que acontece dentro dele.',
          },
        ],
      },
      {
        type: 'practice',
        title: 'Três defeitos em um planejador',
        steps: [
          'O planejador do exemplo tem três defeitos: a lista de cursos não aparece, o botão "Salvar plano" não faz nada e o plano salvo some ao executar de novo.',
          'Para cada defeito, escreva a hipótese antes de investigar.',
          'Copie o código para um arquivo no seu computador, abra no navegador e use os painéis Console, Elementos (Ouvintes de eventos) e Aplicação para confirmar cada hipótese; no laboratório, use o console e mensagens temporárias.',
          'Corrija os três defeitos e registre, para cada um, a hipótese, a ferramenta usada e a correção.',
        ],
        sample: html(`
          <button type="button" id="salvar">Salvar plano</button>
          <ul id="cursos"></ul>
          <p id="status" role="status"></p>
          <script>
            const API = '${API}';
            const CHAVE = 'planejador:plano';
            let plano = JSON.parse(localStorage.getItem('planejador:planos')) ?? [];

            async function carregar() {
              const resposta = await fetch(API + '/cursos?nivel=intermediário');
              const cursos = await resposta.json();
              document.querySelector('#cursos').replaceChildren(
                ...cursos.map((c) => Object.assign(document.createElement('li'), { textContent: c.titulo })));
              document.querySelector('#status').textContent = cursos.length + ' cursos';
            }

            document.querySelector('#salva')?.addEventListener('click', () => {
              plano.push({ data: new Date().toISOString() });
              localStorage.setItem(CHAVE, JSON.stringify(plano));
              document.querySelector('#status').textContent = 'Plano salvo.';
            });
            carregar();
          </script>
        `),
        expected:
          'Defeito 1: o filtro usa "intermediário" com acento, e a API espera "intermediario" (a resposta é uma lista vazia: "0 cursos"). Defeito 2: o seletor `#salva` não existe, e o `?.` esconde o erro. Defeito 3: a chave usada na leitura (`planejador:planos`) é diferente da usada na gravação (`planejador:plano`).',
        hint: 'No defeito 1, nenhum erro aparece: observe o que a API devolveu. No defeito 2, a aba Ouvintes de eventos mostraria que o botão não tem ouvinte de "click".',
      },
    ],
    mistakes: [
      {
        title: 'Corrigir sem reproduzir',
        description:
          'Sem os passos que levam ao erro, não há como confirmar a correção. Reproduza primeiro.',
      },
      {
        title: 'Parar na linha da mensagem',
        description:
          'A linha onde o erro aparece nem sempre é a causa. Volte até onde o dado ficou errado.',
      },
      {
        title: 'Esconder erros com `?.` e `catch` vazios',
        description:
          'O problema continua, só que silencioso. Trate o caso ou deixe o erro aparecer.',
      },
    ],
    reflection: [
      {
        question: 'Por que formular uma hipótese antes de abrir as ferramentas?',
        answer:
          'Porque ela diz o que observar e com qual ferramenta. Sem hipótese, a investigação vira uma busca aleatória; com ela, cada observação confirma ou descarta uma possibilidade, e o problema se estreita.',
      },
      {
        question:
          'Que defeito do exercício não gerava nenhuma mensagem de erro, e o que isso ensina?',
        answer:
          'Os três: a busca devolvia uma lista vazia, o `?.` escondia a falta do botão e a chave errada lia `null`. Muitos defeitos reais são silenciosos; é preciso observar os dados e o comportamento, não só o console.',
      },
    ],
    summary: [
      'Reproduza, formule hipóteses, observe com a ferramenta certa, corrija e confirme.',
      'O painel Rede mostra requisições, respostas, tempos e simula redes lentas.',
      'O painel Aplicação mostra e edita os dados salvos.',
      'Ouvintes de eventos, pontos de interrupção de ouvintes e pausa em exceções localizam erros de interação.',
    ],
    glossary: [
      {
        term: 'Ponto de interrupção (breakpoint)',
        definition: 'Marca que pausa a execução em uma linha ou evento para inspeção.',
      },
      {
        term: 'Logpoint',
        definition: 'Ponto que registra uma mensagem no console sem pausar nem alterar o código.',
      },
      {
        term: 'Defeito silencioso',
        definition: 'Erro de comportamento que não gera mensagem no console.',
      },
    ],
    nextStep:
      'Com o JavaScript Intermediário concluído, aplique tudo no projeto independente "Planejador de estudos com importação e exportação". Depois, o JavaScript Avançado aprofunda módulos, contexto de execução, padrões e testes.',
    selfCheck: [
      {
        question: 'Onde ver o corpo da resposta de uma requisição `fetch`?',
        answer: 'No painel Rede, na requisição, abas Preview ou Response.',
      },
      {
        question: 'Como pausar sempre que qualquer clique acontecer?',
        answer: 'Com o ponto de interrupção de ouvinte de eventos "click", no painel Fontes.',
      },
      {
        question: 'Onde editar um valor do `localStorage` sem escrever código?',
        answer: 'No painel Aplicação, em Armazenamento local.',
      },
    ],
    estimatedMinutes: 50,
    references: [
      {
        title: 'Inspect network activity',
        source: 'Chrome for Developers',
        url: 'https://developer.chrome.com/docs/devtools/network',
      },
      {
        title: 'View and edit local storage',
        source: 'Chrome for Developers',
        url: 'https://developer.chrome.com/docs/devtools/storage/localstorage',
      },
      {
        title: 'Pause your code with breakpoints',
        source: 'Chrome for Developers',
        url: 'https://developer.chrome.com/docs/devtools/javascript/breakpoints',
      },
    ],
  },
};
