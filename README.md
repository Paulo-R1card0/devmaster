# DevMaster

> **Master the Code. Build Your Future.**

Plataforma gratuita de ensino de programação, com cursos do básico ao avançado, exercícios, projetos práticos e trilhas de aprendizagem.

## Status

- **Etapa 1 — Fundação visual (concluída):** página inicial com cabeçalho e menu mobile, hero, cursos em destaque, trilhas de aprendizagem, diferenciais e rodapé.
- **Etapa 2 — Catálogo de cursos (concluída):** página `/cursos` com pesquisa, filtros por tecnologia e dificuldade, ordenação e 9 cursos de Front-end; página de visão geral de cada curso em `/cursos/:slug`.
- **Etapa 3 — Páginas dos cursos (concluída):** página completa de cada curso com objetivos, pré-requisitos, público-alvo, metodologia, conteúdo programático em módulos expansíveis e projetos práticos. São 9 cursos, 36 módulos, 177 aulas e 18 projetos (178 aulas a partir da Etapa 8).
- **Etapa 4 — Ambiente de aprendizagem (concluída):** área de estudo em `/aprender` com cabeçalho do curso, currículo lateral recolhível (painel deslizante no celular), aula com conteúdo didático, blocos de código com destaque de sintaxe e botão copiar, e navegação entre aulas. O módulo 1 de cada curso está completo (42 aulas); as demais aulas aparecem como "em preparação".

- **Etapa 5 — Exercícios e laboratório (concluída):** cada aula ganhou as abas Conteúdo, Exercícios e Laboratório. O laboratório tem editor Monaco (HTML, CSS e JavaScript) e resultado em tempo real em um iframe isolado. São 42 exercícios de cinco tipos, com correção automática, retorno detalhado, dicas, novas tentativas, solução comentada e progresso salvo no navegador por perfil local.

- **Etapa 6 — Painel do aluno e progresso (concluída):** painel em `/dashboard` com visão geral, retomada dos estudos, meus cursos (filtros e ordenação), histórico de atividades, desempenho em exercícios e perfil local. As aulas podem ser marcadas como concluídas, e o progresso aparece no currículo, nos cards do catálogo e na página de cada curso. Os dados da Etapa 5 são migrados automaticamente.

- **Etapa 7 — Perfil, personalização e temas (concluída):** sistema central de temas com DevMaster Blue (original) e Monochrome (preto, branco e cinzas), aplicado em toda a plataforma, no editor Monaco e na iluminação de fundo, sem recarregar. Página de perfil em `/perfil` (nome, avatar, resumo e gerenciamento dos perfis locais, com exclusão confirmada) e central de configurações em `/configuracoes` (tema, confirmações, movimento). As preferências são salvas por perfil. Contratos de identidade, sessão e preferências preparados para a futura autenticação.

- **Etapa 8 — Estrutura acadêmica e qualidade didática (concluída):** metodologia institucional em `/metodologia`, mapa curricular em `/curriculo` e plano de ensino de cada curso em `/cursos/:slug/plano-de-ensino` (ementa, objetivos classificados pela Taxonomia de Bloom, competências, conteúdo programático por módulo, critérios de domínio, projetos com rubricas e bibliografia). Novo padrão de aula (conhecimentos prévios, comparação de implementações, prática orientada, reflexão, vocabulário, autoavaliação e tempo estimado), aplicado às 42 aulas já publicadas, e 5 novas aulas no módulo 2 de JavaScript Básico (47 publicadas de 178). O painel mostra as competências demonstradas. Documentação em [docs/pedagogia](docs/pedagogia/METODOLOGIA.md). O DevMaster não é uma instituição de ensino superior: os cursos são livres, sem reconhecimento oficial, créditos ou certificados.

- **Etapa 9 — Formação básica completa e prática (concluída):** HTML Básico, CSS Básico e JavaScript Básico com todas as aulas publicadas no padrão de 14 seções (75 aulas, incluindo um novo módulo 5 em cada curso; 104 publicadas de 194 na plataforma). Exercícios classificados em sete modalidades (interpretação, completar, correção, construção, problema contextualizado, modificação e desafio integrador), com pistas progressivas, orientação "como investigar" e aula sugerida para revisão. Nove projetos básicos com enunciado completo (guiado, parcialmente guiado e independente), página própria em `/cursos/:slug/projetos/:projeto` e acompanhamento iniciado / entrega registrada / concluído no progresso local, sem nota automática. Referências verificadas em 08/12/2026 (292 de 297; 5 pendentes por bloqueio de rede). Documentação em [docs/pedagogia/ETAPA9-PRODUCAO.md](docs/pedagogia/ETAPA9-PRODUCAO.md).

- **Etapa 10 — Formação intermediária e aplicações web (concluída, aguardando revisão):** HTML, CSS e JavaScript Intermediário com todas as aulas publicadas no padrão de 14 seções (72 aulas, com um módulo 5 em cada curso; 161 publicadas de 206 na plataforma). 68 exercícios intermediários nas sete modalidades, com pistas progressivas e testes assíncronos no laboratório, que ganhou uma API simulada (`https://api.devmaster.example`) para praticar `fetch` sem rede real. Nove projetos intermediários com enunciado completo (guiado, parcialmente guiado e independente), na mesma página e no mesmo progresso local dos básicos. Referências conferidas de novo em 09/12/2026 (424 de 429; 5 pendentes por bloqueio de rede). Documentação em [docs/pedagogia/ETAPA10-PRODUCAO.md](docs/pedagogia/ETAPA10-PRODUCAO.md).
- **Etapa 11 — Formação avançada (em andamento: SE1, SE2 e SE3 concluídas):** auditoria dos cursos HTML, CSS e JavaScript Avançado e produção acadêmica: as 71 aulas avançadas estão publicadas no padrão de 14 seções (14 revisadas, 45 produzidas e 12 novas, em um módulo 5 por curso), e a plataforma tem 218 aulas publicadas de 218. Exemplos validados no laboratório real; 225 referências conferidas por requisição HTTP em 09/12/2026; suporte de navegadores conferido nos dados do Baseline. O laboratório passou a aceitar formulários `method="dialog"` e a mostrar `console.table`, `console.group` e `console.assert`, sem mudança na segurança. Na SE3, cada aula avançada ganhou exercício: 67 novos, nas sete modalidades, com pistas progressivas e evidência de todas as competências, todos executados no sandbox real (a solução é aprovada e o código inicial, reprovado); as 6 aulas intermediárias que não tinham exercício também ganharam um. Os projetos avançados (SE4) ainda não foram produzidos. Documentação em [docs/pedagogia/ETAPA11-AUDITORIA.md](docs/pedagogia/ETAPA11-AUDITORIA.md), [docs/pedagogia/ETAPA11-MATRIZ-PRODUCAO.md](docs/pedagogia/ETAPA11-MATRIZ-PRODUCAO.md) e [docs/pedagogia/ETAPA11-PRODUCAO.md](docs/pedagogia/ETAPA11-PRODUCAO.md).

Ainda não há backend nem autenticação. O progresso fica apenas no navegador (LocalStorage) e não é uma conta. A preparação para a API REST está em [docs/BACKEND.md](docs/BACKEND.md).

## Páginas

| Rota                              | Conteúdo                                                                           |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| `/`                               | Página inicial                                                                     |
| `/cursos`                         | Catálogo (aceita `?tecnologia=html` e `?nivel=basico`)                             |
| `/cursos/:slug`                   | Página do curso, ex.: `/cursos/css-intermediario`                                  |
| `/cursos/:slug/plano-de-ensino`   | Plano de ensino do curso (ementa, objetivos, competências, rubricas, bibliografia) |
| `/cursos/:slug/projetos/:projeto` | Projeto: enunciado, etapas, critérios, rubrica e andamento do aluno                |
| `/metodologia`                    | Metodologia de ensino, níveis, padrão das aulas e avaliação                        |
| `/curriculo`                      | Mapa curricular, projetos integradores e lacunas                                   |
| `/aprender/:slug`                 | Abre a primeira aula do curso                                                      |
| `/aprender/:slug/modulo-N/aula-N` | Aula, ex.: `/aprender/html-basico/modulo-1/aula-2`                                 |
| `.../aula-N/exercicios`           | Exercícios da aula, com o progresso local                                          |
| `.../aula-N/exercicios/:id`       | Um exercício, ex.: `.../modulo-1/aula-4/exercicios/html-basico-primeiro-documento` |
| `.../aula-N/laboratorio`          | Laboratório da aula (rascunho salvo por aula)                                      |
| `/dashboard`                      | Painel do aluno (progresso do perfil local ativo)                                  |
| `/perfil`                         | Perfil local: dados, resumo, edição e gerenciamento de perfis                      |
| `/configuracoes`                  | Configurações: tema, experiência de aprendizagem, acessibilidade e perfil          |
| `/estudar/:slug`                  | Endereço antigo, redireciona para `/aprender/:slug`                                |

## Tecnologias

- Angular 22 (componentes standalone, Signals, Router)
- TypeScript
- SCSS (tokens em `src/styles/_tokens.scss`, ligados às variáveis CSS do tema ativo)
- Monaco Editor 0.58 (carregado sob demanda, só no laboratório e nos exercícios de código)
- Vitest para testes unitários

## Como executar

Requisito: [Node.js](https://nodejs.org) 22 ou superior.

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Outros comandos

| Comando                     | O que faz                                            |
| --------------------------- | ---------------------------------------------------- |
| `npx ng test --watch=false` | Executa os testes unitários                          |
| `npm run build`             | Gera o build de produção em `dist/devmaster/browser` |

Ao publicar o build, configure o servidor para responder com `index.html` em qualquer endereço que não seja um arquivo (ex.: `/dashboard`, `/aprender/...`). Assim, o acesso direto e a atualização da página funcionam em todas as rotas.

## Estrutura

```
src/
├── styles/            # Tokens, mixins e estilos globais (SCSS)
└── app/
    ├── core/
    │   ├── models/    # Tipos de cursos, aulas, exercícios, progresso, tecnologias e navegação
    │   ├── data/      # Dados locais (formato de uma futura API)
    │   │   ├── courses/    # Currículo dos cursos, um arquivo por tecnologia
    │   │   ├── lessons/    # Conteúdo das aulas, um arquivo por curso (carregado sob demanda)
    │   │   └── exercises/  # Exercícios, um arquivo por curso (carregado sob demanda)
    │   ├── theme/     # Temas: paletas tipadas, ThemeService, tema do Monaco
    │   ├── preferences/ # Preferências por perfil: modelo, armazenamento, serviço
    │   ├── identity/  # Sessão, identidade local, avatares, validação de nome
    │   ├── sandbox/   # Execução isolada: documento do iframe, runtime, protocolo de mensagens
    │   └── services/  # Cursos, aulas, exercícios, avaliação automática, progresso local,
    │                  # migração e regras de cálculo do progresso
    ├── shared/        # Componentes reutilizáveis (logo, ícones, bloco de código, editor,
    │                  # resultado em iframe, área de trabalho de código, barra de progresso,
    │                  # seletor de perfil, avatar, diálogo de confirmação)
    ├── layout/        # Cabeçalho, menu do aluno e rodapé
    └── features/
        ├── home/      # Página inicial, hero e diferenciais
        ├── courses/   # Catálogo, página do curso, módulos, card e regras de busca
        ├── account/   # Páginas de perfil e configurações (seletor de temas)
        ├── dashboard/ # Painel do aluno e suas seções
        ├── learning/  # Cards e seção de trilhas
        └── study/     # Ambiente de aprendizagem: página da aula, currículo, navegação,
                       # abas (conteúdo, exercícios, laboratório) e componentes de exercício
```

## Adicionando cursos e áreas

Os cursos ficam em `src/app/core/data/courses/`, um arquivo por tecnologia, reunidos em `courses.data.ts`. Cada curso (`CourseRecord`) traz descrição, textos "Sobre", objetivos, pré-requisitos, público-alvo, módulos (com objetivos e títulos das aulas) e projetos. A numeração de módulos e aulas (ex.: aula `2.3`) e os identificadores das aulas são gerados pelo `CourseService`, então basta escrever os títulos na ordem de estudo. Para uma nova área (ex.: Back-end), acrescente-a em `AreaId` e `AREAS`, cadastre suas tecnologias em `TechnologyId` e `TECHNOLOGIES` e depois os cursos. Os filtros do catálogo são gerados a partir dos dados.

Para usar uma API REST, troque a origem dos dados em `CourseService` (`src/app/core/services/course.service.ts`) por uma chamada HTTP. Os componentes não precisam mudar.

## Adicionando conteúdo às aulas

O conteúdo fica em `src/app/core/data/lessons/<curso>.lessons.ts`, separado da interface. Cada arquivo exporta `CONTENT`, um objeto indexado pelo identificador (slug) da aula, gerado a partir do título no currículo. Uma aula (`LessonContent`, em `src/app/core/models/lesson-content.model.ts`) tem introdução, objetivos, conhecimentos prévios, corpo, erros comuns, reflexão, síntese, vocabulário, relação com a próxima aula, autoavaliação, tempo estimado e referências. O corpo é uma lista de blocos: `heading`, `paragraph`, `list`, `code` (com explicação opcional), `callout` (`importante`, `atencao` ou `dica`), `example`, `comparison` (inadequada, correta e melhor) e `practice` (prática orientada). O padrão completo e os critérios de publicação estão em [docs/pedagogia/MODELOS.md](docs/pedagogia/MODELOS.md) e [docs/pedagogia/PUBLICACAO.md](docs/pedagogia/PUBLICACAO.md). Nos textos, use `` `código` `` e `**destaque**`. Os trechos de código são criados com `html()`, `css()`, `js()` ou `text()` de `helpers.ts`.

Acrescente a aula ao objeto e o slug a `PUBLISHED_LESSONS`: ela passa a aparecer como disponível no currículo e na página do curso. O teste `lessons.data.spec.ts` verifica se cada aula pertence ao currículo e segue o padrão acadêmico; uma aula incompleta não passa nos testes. Os dados acadêmicos de cada curso (plano de ensino) ficam em `src/app/core/data/academic/`. Com o backend, o `LessonService` pode passar a buscar o conteúdo por HTTP sem mudanças nos componentes.

## Laboratório e segurança

O código do aluno nunca roda no contexto da aplicação Angular: não há `eval`, `new Function` nem inserção do código na página principal. Cada execução cria um iframe novo:

- **Sandbox sem `allow-same-origin`:** o iframe usa só `sandbox="allow-scripts allow-forms"` e tem origem opaca (`null`). O código não acessa o LocalStorage, o sessionStorage, o IndexedDB, os cookies nem o DOM da aplicação, não lê a URL da janela principal, não abre popups e não navega a página principal (sem `allow-top-navigation` e `allow-popups`).
- **Content Security Policy** no documento do iframe: `default-src 'none'`, sem `connect-src` (bloqueia `fetch`, XHR e WebSocket), sem `frame-src`, `object-src`, `base-uri` e `form-action`. Scripts são aceitos apenas inline ou `blob:` (sem scripts externos e sem `unsafe-eval`). Imagens e mídia são aceitas somente via `https:`, `data:` e `blob:`. Câmera, microfone, geolocalização e pagamento são desativados pelo atributo `allow`, e o iframe tem `referrerpolicy="no-referrer"`.
- **Mensagens:** só o iframe fala com a aplicação, nunca o contrário. Cada mensagem é aceita apenas se vier da janela daquele iframe (`event.source`) com origem `null` e trouxer o identificador do protocolo e o token aleatório da execução. Depois disso, a estrutura passa por um validador que descarta campos desconhecidos e limita tamanhos e quantidades. O conteúdo é exibido apenas como texto.
- **Laços infinitos:** laços `for`, `while` e `do...while` recebem uma proteção que interrompe a execução depois de 1 segundo (`InfiniteLoopError`). Nos exercícios só de JavaScript, o código roda em um Web Worker dentro do iframe, encerrado depois de 3 segundos.
- **Avaliação:** os critérios automáticos rodam em outro iframe isolado e invisível. Os critérios `source` (expressões regulares sobre o texto do código) rodam na aplicação, sem executar nada.

**Limitações conhecidas:**

- O iframe compartilha o processo e a thread da página. A proteção cobre laços, mas código pesado sem laços (ex.: recursão longa) ainda pode deixar a aba lenta por alguns instantes.
- A avaliação roda no mesmo ambiente que o código do aluno. Quem conhece o funcionamento interno pode enganar os critérios, por exemplo sobrescrevendo funções do DOM. Isso não afeta a segurança da aplicação: o progresso é só local e não vale como certificação.
- Links externos não navegam a partir do resultado (o clique é registrado no console), e formulários não são enviados.
- Não há execução de Java, Python nem código em servidor.

## Exercícios

Tipos: múltipla escolha, verdadeiro ou falso, completar código, escrever código e desafio prático. Cada exercício (`src/app/core/models/exercise.model.ts`) traz curso, módulo, aula, título, descrição, instruções, dificuldade, dicas, critérios e solução comentada.

A avaliação (`EvaluationService`) nunca compara com uma resposta fixa. Exercícios de código usam critérios declarativos executados no iframe:

| Critério                       | Verifica                                                                    |
| ------------------------------ | --------------------------------------------------------------------------- |
| `element`, `attribute`, `text` | DOM resultante: elementos, quantidade, atributos e textos                   |
| `style`                        | Estilo calculado (`getComputedStyle`), ex.: cor final em `rgb(...)`         |
| `css-rule`                     | Regras escritas (CSSOM), ex.: se o negrito veio de um seletor de classe     |
| `layout`                       | Posição real dos elementos (lado a lado ou empilhados)                      |
| `test`                         | Teste em JavaScript com `assert` e `equal`, para comportamento e resultados |
| `console`, `no-errors`         | Saída no console e ausência de erros de execução                            |
| `source`                       | Padrão no texto do código, sem executá-lo (ex.: uso de `for` ou de `rem`)   |

O retorno mostra os critérios atendidos e os pendentes, com uma dica para cada pendente. Os erros de execução aparecem explicados em português, com sugestões para a próxima tentativa. Cada critério pendente traz também "Como investigar" (por onde procurar o problema) e, quando a resposta não está correta, a aula indicada para revisar o conceito. As tentativas são ilimitadas. As pistas são reveladas uma de cada vez, da mais geral para a mais específica, a pedido do aluno. A solução comentada é liberada depois que o exercício é concluído ou depois de 3 tentativas (`ATTEMPTS_TO_UNLOCK_SOLUTION`). Cada exercício tem uma modalidade pedagógica (`modality`): interpretação, completar, correção, construção, problema contextualizado, modificação ou desafio integrador.

**Adicionando exercícios:** acrescente o objeto ao arquivo `src/app/core/data/exercises/<curso>.exercises.ts`, com `lessonSlug` e `moduleNumber` da aula. A aba "Exercícios" aparece sozinha nas aulas que têm exercícios. O teste `exercises.data.spec.ts` confere a aula, os identificadores, as alternativas, as lacunas e as dicas de cada critério.

## Progresso local

O progresso fica no LocalStorage, separado por perfil local (`devmaster.perfis` e `devmaster.progresso.<perfil>`). Não é autenticação: o perfil "Meu perfil" é criado na primeira atividade, e é possível criar outros para quem divide o computador. Cada perfil tem as próprias aulas, cursos, exercícios, histórico e rascunhos.

O que é registrado:

- **Aulas:** início, último acesso e conclusão. Abrir uma aula não a conclui: o aluno usa o botão "Marcar aula como concluída" no fim do conteúdo, e pode desmarcar depois. Só aulas publicadas podem ser concluídas.
- **Cursos:** início (primeira aula aberta ou primeiro exercício tentado), última atividade e conclusão.
- **Exercícios:** visualização, tentativas, último e melhor resultado e conclusão.
- **Laboratório:** rascunho por aula e um registro de uso por aula por dia.
- **Histórico:** os últimos 300 eventos, sem duplicações.

Percentuais e estados são calculados, nunca salvos: o progresso de um curso é aulas concluídas ÷ aulas publicadas, então aulas em preparação não reduzem o percentual. As regras completas, a migração dos dados da Etapa 5 (com cópia de segurança do original) e o tratamento de dados corrompidos estão em [docs/BACKEND.md](docs/BACKEND.md).

Ao publicar novas aulas, acrescente o slug em `src/app/core/data/lessons/published-lessons.ts`. O teste `lessons.data.spec.ts` confere se essa lista corresponde ao conteúdo, e os indicadores são recalculados.

A persistência fica atrás do token `PROGRESS_STORE` (`progress-store.ts`): para usar uma API REST, basta fornecer outra implementação, sem mudar serviços nem componentes.

## Temas e personalização

Em `/configuracoes`, o aluno escolhe entre **DevMaster Blue** (padrão) e **Monochrome**. A troca vale na hora em todas as páginas, no editor de código e na iluminação de fundo. Também é possível reduzir animações (a preferência do sistema operacional é sempre respeitada) e desligar a confirmação antes de limpar ou restaurar código.

As preferências ficam em `devmaster.preferencias.<perfil>`: cada perfil tem as suas, e trocar de perfil aplica o tema daquele perfil. Os componentes nunca leem o LocalStorage: usam o `PreferencesService` e o `ThemeService`. Arquitetura, tokens, marca-d'água e como adicionar um tema: [docs/TEMAS.md](docs/TEMAS.md). Contratos de identidade, sessão e preferências para a futura API: [docs/BACKEND.md](docs/BACKEND.md), seção 8.

## Perfis locais

Em `/perfil`, o aluno vê o nome, o identificador, a data de criação, o último acesso e o resumo da aprendizagem; edita o nome e o avatar (o identificador nunca muda); cria, troca e exclui perfis. A exclusão sempre pede confirmação, explica que os dados locais daquele perfil serão perdidos e não afeta os outros perfis. O menu "Minha área" do cabeçalho (e o menu mobile) leva ao painel, ao perfil e às configurações.
