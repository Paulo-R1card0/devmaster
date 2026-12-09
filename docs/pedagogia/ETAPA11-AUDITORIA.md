# Etapa 11: auditoria da formação avançada

Auditoria feita no início da Etapa 11 (super etapa 1, 09/12/2026) sobre os dados do repositório:

- currículo: `src/app/core/data/courses/`;
- planos de ensino: `src/app/core/data/academic/`;
- conteúdo das aulas: `src/app/core/data/lessons/`;
- exercícios: `src/app/core/data/exercises/`;
- laboratório: `src/app/core/sandbox/`.

Os números foram extraídos por script a partir desses arquivos, e não copiados de relatórios anteriores. As capacidades do laboratório foram testadas no laboratório real do build de produção. A matriz aula por aula e o plano das super etapas estão em [ETAPA11-MATRIZ-PRODUCAO.md](ETAPA11-MATRIZ-PRODUCAO.md).

Nesta super etapa não foram produzidas aulas, exercícios nem projetos, e o código não mudou.

## 1. Estado verificado

- Branch `main`, sem alterações locais, último commit `5fc91bd`, igual a `origin/main`.
- Plataforma: 206 aulas cadastradas e 161 publicadas. Os seis cursos básicos e intermediários estão completos.
- Cursos avançados: 59 aulas cadastradas, **14 publicadas** (o módulo 1 de cada curso, produzido na Etapa 8) e **45 em preparação**.

| Curso               | Módulos | Aulas  | Publicadas | Em preparação | Exercícios | Projetos com enunciado |
| ------------------- | ------- | ------ | ---------- | ------------- | ---------- | ---------------------- |
| HTML Avançado       | 4       | 20     | 5          | 15            | 2          | 0 de 2                 |
| CSS Avançado        | 4       | 19     | 4          | 15            | 1          | 0 de 2                 |
| JavaScript Avançado | 4       | 20     | 5          | 15            | 2          | 0 de 2                 |
| **Total**           | **12**  | **59** | **14**     | **45**        | **5**      | **0 de 6**             |

- Os 5 exercícios estão todos ligados a aulas publicadas do módulo 1.
- Nenhum dos 6 projetos tem enunciado: todos aparecem como "Projeto planejado", sem botão de início. Por isso nenhum aluno tem progresso salvo neles.

## 2. Diagnóstico por curso

### 2.1 HTML Avançado

| Item                      | Diagnóstico                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Ementa                 | WCAG, teclado e foco, leitores de tela, ARIA, auditoria; imagens responsivas, carregamento e medição; elementos interativos nativos e `inert`; templates, Custom Elements, Shadow DOM e slots. Coerente com o nível; não trata segurança do documento, internacionalização nem aprimoramento progressivo.                                                                                                                                                                          |
| 2. Objetivos              | Geral: "Avaliar e construir interfaces HTML acessíveis, eficientes e componentizadas…". Seis específicos, nos níveis analisar, aplicar, avaliar e criar.                                                                                                                                                                                                                                                                                                                           |
| 3. Competências           | 9 competências (m1.c1 a m4.c2). Só m1.c1 e m1.c2 têm exercício de evidência.                                                                                                                                                                                                                                                                                                                                                                                                       |
| 4. Pré-requisitos         | HTML Intermediário, CSS Básico e JavaScript Intermediário; JavaScript Avançado (classes) recomendado para o módulo 4. O módulo 4 depende do JavaScript Avançado 2.2: a ordem de produção precisa respeitar isso.                                                                                                                                                                                                                                                                   |
| 5. Módulos                | 1 Acessibilidade e ARIA (publicado); 2 Imagens responsivas e performance; 3 Elementos interativos nativos; 4 Templates e Web Components.                                                                                                                                                                                                                                                                                                                                           |
| 6. Aulas planejadas       | 20 (5 publicadas, 15 em preparação).                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 7. Lacunas                | <ul><li>Segurança do documento: CSP aparece uma vez no JavaScript Intermediário, e SRI em nenhum curso.</li><li>Internacionalização: `dir` e `bdi` em nenhum curso; `lang` só no básico.</li><li>Aprimoramento progressivo: só menções.</li><li>Controles personalizados associados a formulários (`ElementInternals`), passo natural depois do módulo 4.</li><li>Métricas de campo (LCP, CLS, INP): o CLS aparece no CSS Intermediário 3.4; LCP e INP, em nenhum curso.</li></ul> |
| 8. Repetições             | <ul><li>`loading="lazy"` já é ensinado para iframes no HTML Intermediário 3.4.</li><li>`preload` aparece como atributo de vídeo (HTML Intermediário 3.1), que é outro conceito com o mesmo nome.</li><li>O Lighthouse de acessibilidade aparece no HTML Básico 5.5.</li><li>`template` aparece no JavaScript Intermediário 2.5.</li><li>`aria-current`, `aria-pressed` e `role="status"` aparecem nos intermediários.</li></ul>Decisão: currículo em espiral (seção 4.2).          |
| 9. Dependências           | M1 → M3 (foco e `inert`); M2 independente; M3 → M4 (componentes); JavaScript Avançado M2 → HTML Avançado M4; M4 → M5 (`ElementInternals`).                                                                                                                                                                                                                                                                                                                                         |
| 10. Aplicações no mercado | Conformidade com a WCAG em serviços públicos e privados, auditorias de acessibilidade, otimização de Core Web Vitals, sistemas de design com Web Components, sites multilíngues e endurecimento de segurança do front-end.                                                                                                                                                                                                                                                         |

### 2.2 CSS Avançado

| Item                      | Diagnóstico                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Ementa                 | Propriedades personalizadas, `calc()`, tokens e temas; problemas de escala, BEM, organização, `@layer`, reset; `@keyframes`, pipeline de renderização, propriedades seguras, animações acessíveis; container queries, `:has()`, `:is()`, `:where()` e aninhamento. A justificativa cita "limites de suporte", mas nenhuma aula trata compatibilidade.                                                                                                                                                                                     |
| 2. Objetivos              | Geral: "Projetar arquiteturas de estilo escaláveis…". Seis específicos, de compreender a criar.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 3. Competências           | 8 competências (m1.c1 a m4.c2). Só m1.c1 tem exercício de evidência.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 4. Pré-requisitos         | CSS Intermediário e organização de projetos com vários arquivos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 5. Módulos                | 1 Variáveis CSS e temas (publicado, 4 aulas); 2 Arquitetura e metodologias; 3 Animações e performance; 4 CSS moderno: container queries e novos seletores.                                                                                                                                                                                                                                                                                                                                                                                |
| 6. Aulas planejadas       | 19 (4 publicadas, 15 em preparação).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 7. Lacunas                | <ul><li>Compatibilidade e decisão de adoção (`@supports`, Baseline): em nenhum curso.</li><li>Modo de cores forçadas e `prefers-contrast`: em nenhum curso.</li><li>Desempenho de CSS além de animações (`contain`, `content-visibility`, CSS crítico): em nenhum curso.</li><li>Estilos de impressão: em nenhum curso.</li><li>`@property` (propriedades registradas): ausente.</li></ul>                                                                                                                                                |
| 8. Repetições             | <ul><li>CSS Intermediário 5.1 (custom properties em componentes) com a aula 1.1, já publicada.</li><li>CSS Intermediário 5.3 e 5.4 (convenção "inspirada no BEM", especificidade, `!important`) com as aulas 2.1 e 2.2.</li><li>CSS Intermediário 4.4 (`prefers-reduced-motion`) com a 3.5.</li><li>CSS Intermediário 5.2 (`:has()` em formulários) com a 4.3.</li><li>O CSS Intermediário 4.4 mostra um `@keyframes` como exemplo.</li><li>O CSS Básico 5.5 e o CSS Intermediário 3.2 citam `prefers-color-scheme` (aula 1.4).</li></ul> |
| 9. Dependências           | M1 → M2 (tokens em camadas); M2 → M4 (especificidade de `:is()` e `:where()`, reset); M3 independente após o CSS Intermediário 4; M3 e M4 → M5.                                                                                                                                                                                                                                                                                                                                                                                           |
| 10. Aplicações no mercado | Manutenção de sistemas de design, temas e white-label, refatoração de folhas legadas, componentes reutilizáveis em vários produtos, desempenho de renderização e acessibilidade visual (alto contraste).                                                                                                                                                                                                                                                                                                                                  |

### 2.3 JavaScript Avançado

| Item                      | Diagnóstico                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Ementa                 | Contexto de execução, escopo, closures, `this`; protótipos e classes; módulos ES, pastas, npm, event loop, erros; código limpo, padrões Module, Factory e Observer, testes e refatoração.                                                                                                                                                                                                                                                                                                                                                                                       |
| 2. Objetivos              | Geral: "Explicar o modelo de execução do JavaScript e aplicá-lo para projetar código modular…". Seis específicos, de compreender a criar.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3. Competências           | 8 competências (m1.c1 a m4.c2). Só m1.c1 e m1.c2 têm exercício de evidência.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 4. Pré-requisitos         | JavaScript Intermediário e experiência com pequenas aplicações.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 5. Módulos                | 1 Escopo, closures e this (publicado); 2 Protótipos e classes; 3 Módulos, execução assíncrona e robustez; 4 Padrões de projeto e testes.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 6. Aulas planejadas       | 20 (5 publicadas, 15 em preparação).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 7. Lacunas                | <ul><li>**`Map` e `Set`**: em nenhuma aula dos nove cursos.</li><li>Protocolo de iteração e geradores: ausentes.</li><li>`EventTarget` e `CustomEvent`: ausentes, embora o padrão Observer e os Web Components dependam deles.</li><li>**Web Workers**: o JavaScript Intermediário 4.1 diz que são "assunto do JavaScript Avançado", mas a ementa não os inclui (promessa não cumprida).</li><li>Segurança além do XSS básico (`postMessage`, origem, CSP do ponto de vista do script): ausente.</li><li>Contratos de tipos (JSDoc, verificação no editor): ausentes.</li></ul> |
| 8. Repetições             | <ul><li>JavaScript Intermediário 5.1 (closures na interface) com a aula 1.3, já publicada.</li><li>JavaScript Intermediário 4.1 (pilha, tarefas e microtarefas) com a 3.4.</li><li>JavaScript Intermediário 4.3, 4.5 e 5.3 (try/catch, estados de erro, validação) com a 3.5.</li><li>JavaScript Intermediário 5.2 (organização em camadas) com a 3.2.</li><li>O XSS já aparece no JavaScript Básico 5.3 e no Intermediário 2.3.</li></ul>                                                                                                                                      |
| 9. Dependências           | M1 → M2 (`this` em métodos); M2 → M3 (classes de erro); M3 → M4 (módulos testáveis, npm para o Vitest); M3.4 → M5.2 (Workers); M2.2 → HTML Avançado M4.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 10. Aplicações no mercado | Bases de código modulares mantidas por equipes, bibliotecas internas com testes, revisão de código, depuração de concorrência e desempenho, interfaces responsivas com Workers e segurança de aplicações de página única.                                                                                                                                                                                                                                                                                                                                                       |

## 3. Controle de qualidade

### 3.1 Coerência entre básico, intermediário e avançado

- Os planos seguem os focos por nível de `METODOLOGIA.md`. O avançado concentra arquitetura, decisões justificadas, acessibilidade, desempenho e qualidade, com predomínio de analisar, avaliar e criar.
- Os cursos básicos e intermediários apontam para o avançado em sete pontos. Seis estão cobertos pelo currículo atual:
  - BEM: CSS 2.2;
  - `@keyframes`: CSS 3.1;
  - `:has()`: CSS 4.3;
  - módulos: JavaScript 3.1;
  - templates e Web Components: HTML M4;
  - a técnica de ocultar só visualmente (prometida no CSS Básico): aula 1.3 do HTML Avançado (`.sr-only`), já publicada.
- O sétimo **não está coberto**: Web Workers, prometido no JavaScript Intermediário 4.1. A proposta é a aula JavaScript 5.2.

### 3.2 Repetições desnecessárias

As sobreposições da seção 2 são de tema, não de conteúdo publicado: das aulas afetadas, só CSS 1.1 e JavaScript 1.3 estão publicadas, e ambas serão revisadas. Regra de produção: a aula avançada cita a aula anterior em "Conhecimentos prévios", revisa a sintaxe em no máximo um parágrafo e trata o que o nível anterior não tratou. A coluna "Critério específico de conclusão" da matriz indica o que muda em cada caso.

### 3.3 Progressão de dificuldade

- **Carga:** a aula avançada tem 75 min, contra 60 no intermediário e 50 no básico.
- **Objetivos:** os objetivos propostos usam principalmente prever, analisar, avaliar, decidir, projetar e construir. O teste que exige nível de Bloom crescente por tecnologia (`academic.data.spec.ts`) vai conferir isso na SE2.
- **Projetos:** os projetos avançados são dois por curso, nos níveis **parcialmente guiado** e **independente**. O nível guiado não entra no avançado.

### 3.4 Compatibilidade com a arquitetura

- O modelo de curso, de aula e de projeto atende sem mudança de tipos:
  - módulos variáveis por curso;
  - 14 seções de aula;
  - `ProjectBrief` com `level`.
- **Módulo 5 novo.** Exige acrescentar o módulo em `courses/*.data.ts` e `academic/*.academic.ts`, com competências e ementa, e publicar os slugs em `published-lessons.ts`.
- **Identificadores preservados.** As 59 aulas cadastradas mantêm o título, porque o slug é a chave do progresso. Os 6 projetos também mantêm o título, embora nunca tenham podido ser iniciados.
- **Testes que dependem de "curso em preparação".** Vários testes usam o HTML Avançado como exemplo de curso em preparação:
  - `lesson.service.spec.ts`, `lesson-page.spec.ts` e `lesson-progress.spec.ts`;
  - `project-page.spec.ts` (projeto planejado);
  - as E2E e2e4, e2e6, e2e8 e e2e9.

  Depois da Etapa 11, os nove cursos ficarão completos, e não haverá mais aula em preparação real. Esses testes precisarão de dados de teste próprios, preservando a intenção (risco R6).

### 3.5 Compatibilidade com o laboratório (testada em 09/12/2026)

Recursos testados no laboratório do build de produção, com o código no editor e a saída lida do console do preview:

| Recurso                                                                                                        | Resultado                                                                                                |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `@layer`, container queries, `:has()`, aninhamento, `@supports`, `@media print`, `@page`, `content-visibility` | Funcionam (estilos calculados conferidos)                                                                |
| `@keyframes` e `document.getAnimations()`                                                                      | Funcionam                                                                                                |
| `dialog.showModal()`, `popover`, `inert`, `details`, `template`                                                | Funcionam (o sandbox sem `allow-modals` não impede `showModal`)                                          |
| Custom Elements, Shadow DOM, slots, `ElementInternals` com `FormData`                                          | Funcionam                                                                                                |
| Classes com campos privados e estáticos, `Error.cause`, `AggregateError`, `Map`, `Set`, geradores              | Funcionam                                                                                                |
| Ordem síncrono → microtarefa → tarefa; `requestAnimationFrame`                                                 | Funciona e é observável                                                                                  |
| `<script type="module">` embutido; `import()` de URL `blob:`; Worker de `blob:`                                | Funcionam                                                                                                |
| `import` relativo (`./util.js`) ou de `data:`                                                                  | **Bloqueados** pela CSP (correto: o laboratório tem um único arquivo JS)                                 |
| `console.assert`, `console.table`, `console.group`                                                             | Executam, mas **não aparecem** no console do laboratório (o runtime só repassa log, info, warn e error)  |
| `matchMedia('(prefers-reduced-motion)')`, `(forced-colors: active)`                                            | Sem emulação no laboratório; os exercícios conferem as regras, como na Etapa 10                          |
| Imagens externas (`srcset`, `currentSrc`)                                                                      | A escolha da fonte funciona; o download depende da rede do aluno, então os exercícios conferem atributos |

Consequências:

- **Módulos ES com vários arquivos, npm, Vitest, Lighthouse e o painel Performance não cabem no laboratório.**
  - As aulas JavaScript 3.1 a 3.3 e 4.4, HTML 2.5 e CSS 3.3 terão a prática orientada em ambiente local (VS Code, servidor local e Node.js LTS) ou no DevTools.
  - No laboratório, os exercícios dessas aulas são de interpretação, completar ou executor de testes mínimo.
  - Nenhuma mudança na CSP é necessária ou proposta.
- **Ajuste pequeno proposto no laboratório para a SE2:** repassar `console.assert`, `console.table` e `console.group` ao console do preview, com testes no `sandbox-*.spec.ts`. Isso não altera o isolamento.

### 3.6 Viabilidade dos exercícios e projetos

- **Exercícios:** os 67 exercícios novos previstos usam recursos testados acima. Os de temas fora do laboratório são de interpretação ou de completar, com resposta verificável.
- **Projetos:** todos são entregues fora da plataforma, como nos níveis anteriores, sem avaliação automática.
  - Os dois projetos de JavaScript exigem ambiente local (vários arquivos, npm e testes).
  - O projeto 1 de HTML exige uma página com defeitos planejados, que será produzida na SE4 como material do enunciado.

### 3.7 Qualidade das referências técnicas

As referências candidatas de cada aula foram conferidas por requisição HTTP real em 09/12/2026, e o resultado está na matriz.

- **Verificadas:** 128 endereços únicos responderam 200 com o assunto conferido pelo título da página. São fontes primárias (WHATWG, W3C, TC39), documentação (MDN, web.dev, Chrome for Developers, Node.js, Vitest, VS Code) e uma complementar (javascript.info).
- **Recusadas pelo proxy do ambiente** (14 endereços em 11 domínios), sem verificação, marcadas como pendentes e **não** usadas como referência principal:
  - docs.npmjs.com, typescriptlang.org, patterns.dev, refactoring.com, martinfowler.com e addyosmani.com;
  - google.github.io/styleguide, en.bem.info, necolas.github.io/normalize.css;
  - gov.uk e emag.governoeletronico.gov.br.

  Para npm e tipos, foram encontradas e verificadas alternativas: MDN "Package management basics", Node.js "An introduction to the npm package manager" e VS Code "JavaScript in Visual Studio Code".

- Endereços redirecionados para a versão atual: SRI da MDN (para `/Web/Security/Defenses/Subresource_Integrity`), SRI do W3C (para `/TR/sri/`) e API do Vitest (para `/api/test`). A matriz usa o endereço final.

## 4. Decisões pedagógicas

### 4.1 Um módulo 5 profissional em cada curso (proposto)

Para cobrir as lacunas da seção 2 sem diluir aulas cujos títulos e identificadores já estão definidos, cada curso ganha um módulo 5 de quatro aulas, como na Etapa 10:

| Curso      | Módulo 5                                    | Aulas                                                                                                             |
| ---------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| HTML       | Robustez, segurança e internacionalização   | CSP e SRI; idioma, direção e bidirecionalidade; aprimoramento progressivo; controles com `ElementInternals`       |
| CSS        | Compatibilidade, robustez e desempenho      | `@supports` e Baseline; cores forçadas e alto contraste; `contain`, `content-visibility` e CSS crítico; impressão |
| JavaScript | Estruturas de dados, desempenho e segurança | `Map`, `Set` e iteração; Web Workers e tarefas longas; dados não confiáveis e `postMessage`; JSDoc e `@ts-check`  |

Total: 12 aulas novas e 6 competências novas (`m5.c1` e `m5.c2` em cada curso). A ementa e os objetivos específicos de cada plano de ensino serão atualizados na SE2. Temas que ficam fora, por excederem o escopo de HTML, CSS e JavaScript no navegador:

- frameworks;
- TypeScript completo;
- testes ponta a ponta;
- Git, já registrado como curso futuro em `CURRICULUM_GAPS`.

### 4.2 Currículo em espiral

Mantida a decisão das Etapas 9 e 10. Exemplos do que muda no avançado:

- **HTML 2.3** não explica `loading="lazy"`, mas sim quando ele piora o LCP.
- **CSS 3.5** não repete `prefers-reduced-motion`, mas trata o controle de pausa e as animações longas (WCAG 2.2.2).
- **JavaScript 3.4** não repete as filas, mas trata a renderização, `requestAnimationFrame` e as microtarefas que bloqueiam a página.
- **JavaScript 5.3** não reapresenta o XSS, mas trata `postMessage`, a validação de origem e a CSP, usando o sandbox do próprio DevMaster como estudo de caso.

### 4.3 Revisão das 14 aulas publicadas

As aulas publicadas foram escritas na Etapa 8 e têm **uma comparação de implementações por curso**, enquanto o padrão atual exige uma por aula. A revisão:

- acrescenta a comparação nas 11 aulas que não a têm;
- cita as aulas básicas e intermediárias que agora as precedem;
- reorienta CSS 1.1 e JavaScript 1.3 para não repetir CSS Intermediário 5.1 e JavaScript Intermediário 5.1;
- os identificadores não mudam.

### 4.4 Prática fora do laboratório

Quando o tema exige ferramentas que o laboratório não oferece (seção 3.5), a prática orientada indica o ambiente local ou o DevTools, com o resultado esperado descrito. O exercício da aula continua sendo feito na plataforma, com correção automática.

## 5. Projetos avançados

Dois projetos por curso, nos níveis **parcialmente guiado** (no meio do curso) e **independente** (no fim). Os títulos são mantidos. Mudam os módulos de referência e parte dos requisitos, para não exigir conteúdo ainda não ensinado e para não repetir os projetos anteriores:

- nenhum projeto pode ser iniciado hoje;
- nenhum aluno tem progresso nesses projetos.

Os enunciados completos (`ProjectBrief`) serão escritos na SE4.

| Curso      | Projeto                                   | Nível               | Módulo (antes → proposto) | Motivo da mudança                                                                                                         |
| ---------- | ----------------------------------------- | ------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| HTML       | Auditoria e correção de acessibilidade    | Parcialmente guiado | 1 → 3                     | As correções passam a incluir a troca de modal e acordeão improvisados por `dialog`, `details` e `inert` (módulo 3)       |
| HTML       | Biblioteca de componentes nativos         | Independente        | 4 → 5                     | Inclui um controle de formulário com `ElementInternals`, CSP sem scripts embutidos e aprimoramento progressivo (módulo 5) |
| CSS        | Sistema de temas                          | Parcialmente guiado | 1 → 2                     | Os tokens passam a ser organizados em camadas (`@layer`) com nomes BEM; sem isso, repetiria o catálogo do intermediário   |
| CSS        | Biblioteca de componentes                 | Independente        | 4 → 5                     | Inclui recuos com `@supports`, cores forçadas e desempenho (módulo 5)                                                     |
| JavaScript | Aplicação modular de controle de despesas | Parcialmente guiado | 3 → 3                     | O padrão Observer era exigido no fim do módulo 3, mas só é ensinado na aula 4.2: o requisito sai deste projeto            |
| JavaScript | Biblioteca de utilitários testada         | Independente        | 4 → 5                     | Passa a incluir Observer com `EventTarget`, `Map` como cache, JSDoc e um Worker opcional                                  |

### 5.1 HTML: Auditoria e correção de acessibilidade (parcialmente guiado, fim do módulo 3)

- **Contexto profissional.** Uma prefeitura recebeu reclamações de cidadãos que usam leitor de tela e teclado no portal de agendamento de serviços. Uma consultoria precisa entregar o diagnóstico e as correções antes de uma nova licitação.
- **Problema.** Avaliar a página fornecida com o método WCAG-EM e os critérios da WCAG 2.2 nível AA, registrar as evidências e corrigir os problemas em ordem de impacto.
- **Competências.** `html-avancado.m1.c1`, `m1.c2`, `m1.c3`, `m3.c1`, `m3.c2`.
- **Requisitos funcionais.**
  - Relatório com escopo, amostra de páginas e estados, e cada problema com critério, evidência reproduzível, impacto e prioridade.
  - Correção de todos os problemas de prioridade alta.
  - Troca do modal e do acordeão improvisados por `dialog` e `details`, com foco gerenciado e `inert` onde couber.
  - Nova verificação de cada correção.
- **Requisitos não funcionais.**
  - Semântica nativa antes de ARIA.
  - Nenhuma regressão visual.
  - Operação completa por teclado.
  - Relatório legível por pessoas sem formação técnica (resumo executivo).
- **Tecnologias.** HTML, ARIA quando necessário, DevTools (painel Accessibility), um leitor de tela (NVDA ou VoiceOver) e o WCAG-EM Report Tool (opcional).
- **Etapas.**
  1. Definir escopo e amostra.
  2. Testar com teclado, leitor de tela e ferramenta automática.
  3. Registrar e priorizar.
  4. Corrigir.
  5. Verificar de novo e escrever o resumo executivo.
- **Critérios de aceitação.**
  - Cada problema tem critério da WCAG e evidência.
  - Nenhum problema de prioridade alta permanece.
  - O modal devolve o foco ao fechar.
  - O acordeão funciona sem JavaScript.
  - Nenhum ARIA redundante.
- **Critérios de avaliação.** Rubrica existente: identificação dos problemas, qualidade das correções e acessibilidade, mais a justificativa das prioridades.

### 5.2 HTML: Biblioteca de componentes nativos (independente, fim do módulo 5)

- **Contexto profissional.** Uma empresa com três produtos web quer componentes de interface comuns sem depender de um framework específico.
- **Problema.** Projetar uma biblioteca pequena com elementos nativos e Web Components, acessível, segura e utilizável mesmo antes de o JavaScript carregar.
- **Competências.** `m3.c1`, `m4.c1`, `m4.c2`, `m5.c1`, `m5.c2`.
- **Requisitos funcionais.**
  - Modal com `dialog`.
  - Acordeão com `details`.
  - Dica ou menu com `popover`.
  - Cartão como Custom Element com slots.
  - Imagem responsiva no cartão.
  - Um campo personalizado associado a formulários com `ElementInternals`.
  - Página de demonstração em dois idiomas, um deles com outra direção de texto.
- **Requisitos não funcionais.**
  - Funciona com uma CSP sem scripts embutidos.
  - Conteúdo visível sem JavaScript.
  - Operação por teclado segundo o APG.
  - API de cada componente documentada (atributos, eventos e slots).
- **Tecnologias.** HTML, Custom Elements, Shadow DOM, `ElementInternals`, um pouco de JavaScript (classes) e um servidor local para testar a CSP.
- **Etapas.**
  1. Planejar a API dos componentes.
  2. Construir com aprimoramento progressivo.
  3. Testar com teclado, leitor de tela e CSP.
  4. Documentar.
- **Critérios de aceitação.**
  - Cada componente funciona isolado em outra página.
  - O campo personalizado aparece no `FormData` e participa da validação.
  - Nenhum erro de CSP no console.
- **Critérios de avaliação.** Rubrica existente (acessibilidade, encapsulamento e reutilização, justificativa técnica), mais segurança e robustez.

### 5.3 CSS: Sistema de temas (parcialmente guiado, fim do módulo 2)

- **Contexto profissional.** Uma empresa de software vende o mesmo produto para várias redes de farmácias, cada uma com a própria marca (white-label).
- **Problema.** Criar um sistema de tokens que permita criar a marca de um novo cliente e os temas claro e escuro alterando apenas variáveis.
- **Competências.** `css-avancado.m1.c1`, `m1.c2`, `m2.c1`, `m2.c2`.
- **Requisitos funcionais.**
  - Tokens primitivos, semânticos e de componente.
  - Duas marcas.
  - Tema claro e escuro automáticos (`prefers-color-scheme`) e escolhidos manualmente (atributo no `html`).
  - Componentes que usam só tokens semânticos ou de componente.
- **Requisitos não funcionais.**
  - Cascata organizada em camadas declaradas (`tokens`, `reset`, `base`, `componentes`).
  - Nomes BEM.
  - Nenhuma cor fora da camada de tokens.
  - Contraste conferido para texto (1.4.3) e para componentes (1.4.11).
- **Tecnologias.** CSS (custom properties, `@layer`, `color-scheme`), HTML e um verificador de contraste.
- **Etapas.**
  1. Inventariar as cores e os espaçamentos.
  2. Definir os três níveis de tokens.
  3. Organizar as camadas.
  4. Criar a segunda marca e o tema escuro.
  5. Conferir o contraste.
- **Critérios de aceitação.**
  - Trocar de marca ou de tema não altera nenhuma regra de componente.
  - A tabela de tokens está completa.
  - Contraste AA nos quatro temas (duas marcas × claro e escuro).
- **Critérios de avaliação.** Rubrica existente (arquitetura dos tokens, acessibilidade, legibilidade do CSS), mais organização da cascata.

### 5.4 CSS: Biblioteca de componentes (independente, fim do módulo 5)

- **Contexto profissional.** A equipe de design de um portal de notícias precisa de componentes que funcionem na coluna principal, na lateral e em widgets de parceiros, em navegadores de versões diferentes.
- **Problema.** Projetar componentes que se adaptam ao contêiner, com cascata previsível, animações seguras, suporte a cores forçadas e recuos para recursos novos.
- **Competências.** `m2.c1`, `m2.c2`, `m3.c1`, `m3.c2`, `m4.c1`, `m4.c2`, `m5.c1`, `m5.c2`.
- **Requisitos funcionais.**
  - Botões, cartão de notícia, formulário de busca e lista de destaques, com variações.
  - Cartão que muda de layout com container query.
  - Estados com `:has()`.
  - Animação de entrada pausável.
  - Versão para impressão do cartão.
- **Requisitos não funcionais.**
  - Camadas declaradas.
  - Especificidade baixa (`:where()` no reset).
  - Recuo com `@supports` para container queries.
  - Uso em modo de cores forçadas.
  - Animações só com `transform` e `opacity`, respeitando `prefers-reduced-motion`.
  - Medição de desempenho registrada.
- **Tecnologias.** CSS moderno, DevTools (Performance, Rendering e emulação de mídia) e um servidor local.
- **Etapas.**
  1. Planejar componentes e camadas.
  2. Construir e testar em contêineres de larguras diferentes.
  3. Testar recuos e cores forçadas.
  4. Medir e documentar.
- **Critérios de aceitação.**
  - Os componentes funcionam em contêineres de 200 px a 1000 px.
  - Nenhum `!important` fora da camada de utilitários.
  - A página de demonstração mostra os componentes com e sem suporte a container queries.
- **Critérios de avaliação.** Rubrica existente (organização da cascata, independência dos componentes, legibilidade do CSS), mais robustez e desempenho.

### 5.5 JavaScript: Aplicação modular de controle de despesas (parcialmente guiado, fim do módulo 3)

- **Contexto profissional.** Uma cooperativa de crédito quer oferecer aos associados uma ferramenta de controle de despesas mantida por uma equipe pequena, que vai trocar o armazenamento local por uma API no futuro.
- **Problema.** Projetar a aplicação em módulos, com classes de domínio, erros de domínio e uma camada de persistência assíncrona substituível.
- **Competências.** `javascript-avancado.m1.c1`, `m1.c2`, `m2.c1`, `m2.c2`, `m3.c1`, `m3.c2`.
- **Requisitos funcionais.**
  - Cadastrar, editar, remover e filtrar despesas por categoria e mês.
  - Totais por categoria.
  - Valores em reais com `Intl.NumberFormat`.
  - Persistência local por um repositório assíncrono que simula atraso e falha.
- **Requisitos não funcionais.**
  - Módulos ES separados (domínio, regras, persistência, interface), sem dependências circulares.
  - Classe `Despesa` com campos privados e validação no construtor.
  - Erros de domínio próprios, com `cause`.
  - A interface nunca fica sem resposta durante uma falha da persistência.
- **Tecnologias.** JavaScript (módulos, classes, promises) e um servidor local para os módulos. Não usa npm.
- **Etapas.**
  1. Desenhar o diagrama de módulos.
  2. Implementar e testar no console o domínio e as regras.
  3. Escrever o repositório assíncrono.
  4. Construir a interface.
  5. Provocar e tratar falhas.
- **Critérios de aceitação.**
  - Trocar o repositório (local ou em memória) não altera nenhum outro módulo.
  - Dados inválidos geram erro de domínio com mensagem clara.
  - A falha de leitura é exibida e permite tentar de novo.
- **Critérios de avaliação.** Rubrica existente (arquitetura de módulos, aplicação dos conceitos, tratamento de erros, legibilidade).

### 5.6 JavaScript: Biblioteca de utilitários testada (independente, fim do módulo 5)

- **Contexto profissional.** Três equipes de uma empresa reescrevem as mesmas funções de formatação, validação e eventos. A empresa quer uma biblioteca interna com testes e contratos documentados.
- **Problema.** Desenvolver uma biblioteca modular, testada e documentada, e refatorá-la com segurança.
- **Competências.** `m1.c1`, `m3.c1`, `m4.c1`, `m4.c2`, `m5.c1`, `m5.c2`.
- **Requisitos funcionais.**
  - Formatação de moeda e datas (`Intl`).
  - Validação de objetos por esquema simples.
  - `debounce` e memoização com cache em `Map`.
  - Emissor de eventos (Observer) sobre `EventTarget`.
  - Opcional: cálculo pesado em Worker.
- **Requisitos não funcionais.**
  - `package.json` com `exports` e scripts de teste.
  - Testes unitários para casos comuns, limites e entradas inválidas.
  - JSDoc em todas as funções públicas, com `// @ts-check` sem erros no editor.
  - Uma refatoração registrada, com os testes aprovados antes e depois.
  - Nenhum dado externo inserido com `innerHTML`.
- **Tecnologias.** Node.js LTS, npm, Vitest ou o executor de testes do Node.js, e VS Code.
- **Etapas.**
  1. Definir a API pública.
  2. Escrever os testes de um utilitário e depois implementá-lo, repetindo para os demais.
  3. Documentar com JSDoc.
  4. Refatorar com os testes aprovados.
  5. Escrever o guia de uso.
- **Critérios de aceitação.**
  - `npm test` passa.
  - Cada função pública tem teste de entrada inválida.
  - `@ts-check` não aponta erros.
  - O registro da refatoração mostra os testes aprovados antes e depois.
- **Critérios de avaliação.** Rubrica existente (qualidade dos testes, refatoração segura, legibilidade), mais documentação de contratos.

O projeto integrador "Sistema de design com componentes testados" (três cursos avançados), em `INTEGRATIVE_PROJECTS`, continua como está: reúne os projetos 5.2, 5.4 e 5.6.

## 6. Riscos e dependências

| #   | Risco ou dependência                                                                                                    | Mitigação                                                                                                                                                 |
| --- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | Volume da SE2: 57 aulas avançadas (75 min cada) e 14 revisões                                                           | Produzir por curso e por módulo, com testes a cada módulo e commits intermediários; registrar o ponto exato se o contexto acabar                          |
| R2  | Temas fora do laboratório (módulos com vários arquivos, npm, Vitest, Lighthouse, painel Performance, emulação de mídia) | Prática local ou no DevTools; exercícios de interpretação ou de completar; sem mudar a CSP                                                                |
| R3  | Suporte dos navegadores muda com o tempo (popover, `details name`, aninhamento, `:has()`, `@property`)                  | Afirmar o suporte só depois de consultar o Baseline ou a MDN na data da produção, sem datas inventadas                                                    |
| R4  | 11 domínios de referência recusados pelo proxy                                                                          | Usar fontes verificadas como principais; manter as recusadas como pendentes, nunca como verificadas                                                       |
| R5  | Imagens externas dependem da rede do aluno                                                                              | Exercícios conferem atributos e regras, não o download                                                                                                    |
| R6  | Testes unitários e E2E usam o HTML Avançado como curso "em preparação" e o projeto "Auditoria…" como "planejado"        | Na SE2 e na SE4, substituir por dados de teste próprios, preservando a intenção de cada teste                                                             |
| R7  | HTML Avançado M4 depende de JavaScript Avançado M2 (classes)                                                            | Produzir o JavaScript M2 antes do HTML M4; indicar o pré-requisito na aula e no mapa curricular                                                           |
| R8  | Segurança do sandbox                                                                                                    | Nenhuma flag ou diretiva nova; o único ajuste proposto (`console.assert`, `table`, `group`) é de saída; a e2e5 (53 verificações) roda em cada super etapa |
| R9  | Projetos de JavaScript exigem Node.js instalado                                                                         | Indicar a instalação na aula 3.3 e oferecer, nos exercícios, o executor de testes mínimo do laboratório                                                   |
| R10 | Mudança de ementa e de objetivos específicos ao acrescentar o módulo 5                                                  | Atualizar plano de ensino, mapa curricular e testes acadêmicos na mesma super etapa                                                                       |
