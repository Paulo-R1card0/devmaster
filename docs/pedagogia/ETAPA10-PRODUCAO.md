# Etapa 10: produção da formação intermediária

Este é o documento de fechamento da Etapa 10. A auditoria inicial está em [ETAPA10-AUDITORIA.md](ETAPA10-AUDITORIA.md). A matriz aula por aula, com a situação do início da etapa, está em [MATRIZ-PRODUCAO-INTERMEDIARIO.md](MATRIZ-PRODUCAO-INTERMEDIARIO.md).

Este documento é preenchido a cada super etapa. Em 09/12/2026, as seções 1 a 5 estão completas.

## 1. Aulas (super etapa 2)

| Curso                    | Aulas antes       | Aulas agora | Produzidas | Revisadas | Publicadas | Pendentes |
| ------------------------ | ----------------- | ----------- | ---------- | --------- | ---------- | --------- |
| HTML Intermediário       | 21 (5 publicadas) | 25          | 20         | 5         | 25         | 0         |
| CSS Intermediário        | 19 (5 publicadas) | 23          | 18         | 5         | 23         | 0         |
| JavaScript Intermediário | 20 (5 publicadas) | 24          | 19         | 5         | 24         | 0         |
| **Intermediários**       | **60 (15)**       | **72**      | **57**     | **15**    | **72**     | **0**     |
| Básicos (Etapa 9)        | 75 (75)           | 75          | 0          | 0         | 75         | 0         |
| Avançados                | 59 (14)           | 59          | 0          | 0         | 14         | 45        |
| **Plataforma**           | **194 (104)**     | **206**     | **57**     | **15**    | **161**    | **45**    |

- **Produzidas:** foram 57 aulas.
  - 45 estavam "em preparação", nos módulos 2 a 4 de cada curso.
  - 12 são novas, do módulo 5 de cada curso: 4 em cada um.
  - Todas seguem as 14 seções e têm comparação de implementações, objetivos com verbos da Taxonomia de Bloom e pelo menos duas referências.
- **Revisadas:** as 15 aulas intermediárias que já estavam publicadas (módulo 1 de cada curso).
  - HTML:
    - 1.1 e 1.2 passaram a partir do HTML Básico 5.4 e 5.5.
    - 1.2, 1.3, 1.4 e 1.5 ganharam comparação de implementações.
  - CSS:
    - 1.1 foi reorientada, porque repetia o CSS Básico 5.1. Agora trata do comportamento padrão dos itens flexíveis e da largura mínima automática.
    - 1.2, 1.4 e 1.5 ganharam comparação.
  - JavaScript:
    - 1.1 e 1.4 passaram a partir do JavaScript Básico 5.1 e 5.2. O foco agora é mutação, cópia e referências.
    - 1.2, 1.3, 1.4 e 1.5 ganharam comparação. A 1.1 já tinha a comparação `sort` × `toSorted`.
- Nenhuma aula foi removida, renomeada ou movida, porque o identificador da aula é a chave do progresso salvo.
  - Os módulos 2 a 4 mantiveram as aulas da ementa. Os módulos novos ocupam a posição 5, depois dos existentes.
- Os testes de `lessons.data.spec.ts` garantem que os três cursos intermediários estão completos e que cada aula tem comparação.

### Módulos 5 criados

| Curso                    | Módulo 5                                              | Aulas                                                                                                                     |
| ------------------------ | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| HTML Intermediário       | Documentos extensos e integração com CSS e JavaScript | Sumário, âncoras e links de pular; classes, ids e `data-*`; `link`, `script`, `defer` e `async`; manutenção e validação   |
| CSS Intermediário        | Estilos reutilizáveis e manutenção                    | Custom properties em componentes; pseudo-classes de formulário e pseudo-elementos; componentes reutilizáveis; refatoração |
| JavaScript Intermediário | Organização e qualidade de aplicações                 | Closures na interface; estado, renderização e eventos; validação de dados externos; depuração                             |

### Planos de ensino

- Cada curso (`*.data.ts`) ganhou o módulo 5, com descrição e objetivos.
- Os registros acadêmicos (`*.academic.ts`) também receberam o módulo 5.
- Os pré-requisitos de cada aula citam a aula do curso básico que ela aprofunda. É o currículo em espiral, decidido na auditoria.

## 2. Laboratório (super etapa 2)

As aulas dos módulos 3 a 5 de JavaScript pedem `localStorage` e `fetch`. Nenhum dos dois funcionava no sandbox (auditoria, seção 6).

Para que funcionem, o laboratório ganhou dois recursos simulados que existem **apenas dentro do iframe**. Nada foi afrouxado na segurança:

- **Armazenamento local simulado** (`sandbox-lab-storage.ts`):
  - substitui `localStorage` e `sessionStorage` por objetos em memória com a mesma interface;
  - o conteúdo do `localStorage` é devolvido à página e restaurado na execução seguinte do mesmo laboratório;
  - o `sessionStorage` começa vazio a cada execução;
  - o botão "Apagar dados salvos" limpa tudo;
  - o problema preexistente da prática do JavaScript Básico 5.6 ficou resolvido, e o texto da prática foi ajustado.
- **API simulada** em `https://api.devmaster.example` (`sandbox-lab-api.ts`):
  - responde a `fetch` dentro do iframe sem acesso à rede;
  - recursos: `cursos`, `usuarios` e `tarefas`;
  - aceita filtros, `POST`, `DELETE`, erros 400, 404 e 422, JSON inválido, atraso, falha de rede e `AbortSignal`.

A CSP, os atributos `sandbox` e a origem opaca do iframe não mudaram, e qualquer outro endereço continua bloqueado. Os testes `sandbox-lab.spec.ts` e `sandbox-protocol.spec.ts` cobrem o comportamento.

## 3. Exercícios (super etapa 3)

|                                       | Antes     | Agora        |
| ------------------------------------- | --------- | ------------ |
| Exercícios na plataforma              | 57        | 113          |
| Exercícios dos cursos intermediários  | 12        | 68           |
| HTML / CSS / JavaScript Intermediário | 4 / 6 / 2 | 21 / 24 / 23 |
| Exercícios intermediários com código  | 9         | 51           |
| Aulas intermediárias com exercício    | 12 de 60  | 66 de 72     |

Os 56 exercícios novos são os que a matriz de produção previu, aula por aula. Seis aulas não têm exercício próprio: HTML 1.5, 3.2, 4.2 e 4.4 e JavaScript 1.2 e 2.3. Com exceção da HTML 1.5, a matriz não previa exercício para elas. A HTML 1.5 indicava o integrador `pagina-semantica`, que está ligado à aula 1.2. O conteúdo dessas aulas é cobrado pelos exercícios das aulas vizinhas e pelos projetos. Todas as aulas de CSS Intermediário têm exercício.

**Modalidades nos cursos intermediários:**

| Modalidade               | Intermediários | Plataforma |
| ------------------------ | -------------- | ---------- |
| Interpretação            | 17             | 32         |
| Completar                | 8              | 12         |
| Correção                 | 9              | 12         |
| Construção               | 14             | 31         |
| Problema contextualizado | 6              | 8          |
| Modificação              | 8              | 11         |
| Desafio integrador       | 6              | 7          |

As sete modalidades aparecem em **cada** curso intermediário, e não só no conjunto (verificado em teste).

**Progressão:**

- Cada módulo começa por interpretação (prever, explicar ou escolher).
- Em seguida vêm completar, corrigir e modificar código.
- Depois, construir e resolver problemas contextualizados.
- O desafio integrador fica na última aula do curso: HTML 5.4, CSS 5.4 e JavaScript 5.4.
- O integrador de JavaScript é um exercício de depuração. São cinco sintomas, um em cada camada: evento, dados, armazenamento e rede.

**Pistas e feedback:**

- Todos os 68 exercícios intermediários têm pelo menos duas pistas, da mais geral para a mais específica (verificado em teste).
- 7 dos 12 exercícios antigos tinham menos de duas pistas e foram completados.
- Cada critério tem dica própria. As alternativas e as afirmações têm justificativa.

**Soluções verificadas:**

- O script de verificação executa cada exercício de código no sandbox real (`evaluateInSandbox`, no Chromium).
  - Com a solução comentada, todos os critérios passam e não há erros.
  - Com o código inicial, pelo menos um critério falha.
- Resultado em 09/12/2026: **81 de 81** exercícios de código da plataforma aprovados, nenhum problema.
- Os exercícios de rede usam a API simulada; os de persistência usam o `localStorage` simulado.

**Evidências de competência:**

- Todas as 30 competências dos cursos intermediários têm pelo menos um exercício de evidência, e todos os módulos têm exercícios de consolidação.
  - Antes, 20 delas não tinham nenhum: todas as dos módulos 3 a 5 e, em JavaScript, a competência 2 do módulo 1 e a competência 1 do módulo 2.
- Todo exercício está ligado a uma competência ou a uma consolidação (verificado em teste).

**Revisão do laboratório:**

- **Testes assíncronos:** os testes de critério escritos pela plataforma passaram a ser funções `async`, para poder esperar respostas da API simulada.
  - O runtime já esperava o resultado de cada teste, com limite de 2 s por teste no DOM e o tempo máximo do worker.
  - O código do aluno continua no mesmo sandbox, com a mesma CSP.
- **Atraso padrão da API simulada (defeito corrigido):** sem o parâmetro `atraso`, a resposta saía imediatamente, em vez de após os 300 ms documentados.
  - `Number(null)` vale 0, e por isso o valor padrão nunca era usado.
  - Com a correção, o estado "Carregando..." das práticas fica visível. Um teste cobre o caso.

## 4. Projetos (super etapa 4)

Os três cursos intermediários têm agora três projetos completos cada (guiado, parcialmente guiado e independente), com a mesma estrutura dos básicos: contexto, problema, competências, aulas de pré-requisito, requisitos funcionais e técnicos, etapas, entregáveis, critérios, rubrica e desafios adicionais. A tabela e as decisões estão em [PROJETOS.md](PROJETOS.md#projetos-dos-cursos-intermediários-etapa-10).

- **Dados:** `src/app/core/data/academic/intermediate-projects.ts` (`INTERMEDIATE_PROJECT_BRIEFS` e `NEW_INTERMEDIATE_PROJECTS`), ligado aos planos em `html`, `css` e `javascript.academic.ts`. Os títulos e módulos em `courses/*.data.ts` foram atualizados.
- **Página e progresso reutilizados:** nenhuma mudança de componente. A página `/cursos/:slug/projetos/:projeto` e o `ProgressService` já atendiam; os projetos passaram de "Projeto planejado" para iniciáveis.
- **Sem avaliação automática:** os critérios são conferidos pelo aluno, como nos básicos. Não há backend.
- **Pré-requisitos:** cada projeto cita só aulas do próprio curso, até o módulo em que fica. O teste antes restrito aos básicos agora cobre também os intermediários.
- **Progresso preservado:** dos projetos antigos, só "Lista de tarefas" mudou de identificador. Ele nunca pôde ser iniciado (não tinha enunciado), então não havia progresso salvo.

Testes:

- `academic.data.spec.ts`: o grupo de projetos cobre os seis cursos (básicos e intermediários) e confere também que os títulos do plano acadêmico batem com os do curso, na mesma ordem.
- `project-page.spec.ts`: o teste de "Projeto planejado" passou a usar um projeto do HTML Avançado, porque o projeto que ele usava (Formulário de cadastro) ficou completo. A intenção do teste foi preservada.
- Verificação no build de produção: as 9 páginas abrem com o nível certo e o botão de início, cada página de curso lista 3 projetos, e iniciar um projeto persiste o andamento após recarregar. Nenhum erro no console.

## 5. Revisão, referências e testes (super etapa 5)

### Revisão pedagógica

- Os 9 enunciados de projeto foram conferidos contra o conteúdo das aulas: cada conceito exigido nos requisitos e nas etapas tem de aparecer em uma aula de pré-requisito.
- Duas lacunas foram encontradas e corrigidas no enunciado, sem alterar aulas:
  - **Catálogo interativo com filtros:** `aria-pressed` só é ensinado no HTML Intermediário e no HTML Avançado, que não são pré-requisito do JavaScript Intermediário. A etapa agora explica o atributo e por que a cor sozinha não basta.
  - **Interface com Grid e Flexbox:** `margin-top: auto` em contêiner flexível não é ensinado. A etapa passou a usar `justify-content: space-between`, da aula 1.3.
- Conceitos que aparecem só em desafios adicionais (`toSorted`, `history.replaceState`, `subgrid`, `Blob`) são extensão declarada, não requisito.
- A estrutura de aulas e exercícios (objetivos com verbos de Bloom, 14 seções, referências, evidência de cada competência) continua coberta pelos testes de dados.

### Referências

Todas as referências foram conferidas de novo em **09/12/2026**, por requisição HTTP real (registro em [REFERENCIAS-VERIFICACAO.md](REFERENCIAS-VERIFICACAO.md)):

| Situação                                      | Endereços |
| --------------------------------------------- | --------- |
| Verificados por requisição direta (HTTP 200)  | 423       |
| Verificado por outra via (GitHub)             | 1         |
| Pendentes (bloqueio de rede, não verificados) | 5         |
| Total (132 novos desde a Etapa 9)             | 429       |

- Nenhum endereço novo falhou. Os 5 pendentes são os mesmos da Etapa 9 (planalto.gov.br, csszengarden.com, css-tricks.com, owasp.org e inclusive-components.design): o proxy recusou a conexão, e a leitura alternativa falhou por DNS. Eles continuam com o aviso "verificação pendente".
- Os títulos que não coincidiam palavra por palavra foram conferidos um a um: são traduções automáticas (web.dev, Google Search Central, Chrome for Developers) ou o título genérico "HTML Standard" da especificação.
- `REFERENCES_CHECKED_AT` passou para `2026-12-09`.

### Testes

| Verificação                                     | Resultado                                                                    |
| ----------------------------------------------- | ---------------------------------------------------------------------------- |
| Testes unitários (`ng test`)                    | 467 de 467, em 44 arquivos                                                   |
| Tipos (`tsc`) e formatação (Prettier)           | Sem erros                                                                    |
| Build de produção                               | Sem erros; pacote inicial de 385,28 kB                                       |
| Smoke das 72 aulas intermediárias               | Todas com conteúdo, sem erros no console                                     |
| Exercícios de código no sandbox real            | 81 de 81: a solução passa e o código inicial falha                           |
| E2E no build de produção (e2e3 a e2e9)          | Todas passando (por exemplo: e2e5 53/53, e2e6 57/57, e2e8 52/52, e2e9 33/33) |
| Páginas dos 9 projetos e persistência do início | Ok, sem erros no console                                                     |

Atualizações das suítes E2E, preservando a intenção de cada verificação:

- **Contagens:** 206 aulas cadastradas e 161 publicadas (antes 194 e 104); planos de ensino com 5 módulos nos básicos e intermediários.
- **Aula em preparação:** os casos passaram do HTML Intermediário (agora publicado) para o HTML Avançado (módulo 2).
- **Data das referências:** 09/12/2026.
- **Segurança do sandbox (e2e5):** três verificações foram escritas antes do armazenamento e da API simulados.
  - `localStorage` e `sessionStorage` agora existem no iframe, mas são os simulados: o teste confere que o dado do aplicativo continua invisível (`null`, sem o token), em vez de esperar erro.
  - O `fetch` é recusado pela API simulada antes de chegar à rede. O teste confere o bloqueio e a mensagem do laboratório. A CSP `connect-src 'none'` continua no documento.
  - O Chromium informa a violação de script externo como `script-src-elem`; a verificação aceita essa diretiva.
  - Não houve nenhuma mudança na segurança: cookies, `parent`, `top`, origem opaca, popups e IndexedDB continuam bloqueados.

### Acessibilidade

axe-core (WCAG 2.0 A e AA, 2.1 AA e 2.2 AA) em 40 páginas: as páginas dos 3 cursos, os planos de ensino, uma aula de cada módulo, listas e páginas de exercício, os 9 projetos, o painel, o currículo e a metodologia.

- Nos dois temas (DevMaster Blue e Monochrome) e em 375, 768 e 1280 px: 240 execuções, **0 violações** e nenhuma rolagem horizontal.

### Pendências

- 5 referências com verificação pendente (bloqueio de rede do ambiente).
- 6 aulas intermediárias sem exercício: HTML 1.5, 3.2, 4.2 e 4.4 e JavaScript 1.2 e 2.3.
- 6 projetos dos cursos avançados continuam só planejados.
- A suíte E2E mais antiga (`e2e.js`, da Etapa 4) foi substituída pela e2e3 e não foi executada.
