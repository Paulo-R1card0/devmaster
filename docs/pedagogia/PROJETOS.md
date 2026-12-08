# Projetos

## Auditoria dos 18 projetos planejados (Etapa 9)

Ao fim da Etapa 8 existiam 18 projetos, dois por curso, apenas como **plano**: objetivo, requisitos, entregas, horas estimadas e rubrica. Não havia contextualização, etapas, critérios de avaliação nem página própria, e nenhum registro de andamento.

Decisão: completar primeiro os projetos dos três cursos básicos, com experiência completa, em vez de detalhar os 18 superficialmente. Cada curso básico ficou com três projetos, em progressão de autonomia, e os 12 projetos dos níveis intermediário e avançado continuam planejados.

| Curso                      | Projeto                           | Nível               | Fim do módulo | Situação                                               |
| -------------------------- | --------------------------------- | ------------------- | ------------- | ------------------------------------------------------ |
| HTML Básico                | Página pessoal                    | Guiado              | 4 (antes 3)   | Completo                                               |
| HTML Básico                | Cronograma de estudos             | Parcialmente guiado | 4             | Completo                                               |
| HTML Básico                | Página de inscrição em evento     | Independente        | 5             | Completo (novo)                                        |
| CSS Básico                 | Cartão de perfil                  | Guiado              | 4 (antes 3)   | Completo                                               |
| CSS Básico                 | Página estilizada                 | Parcialmente guiado | 4             | Completo                                               |
| CSS Básico                 | Página responsiva de apresentação | Independente        | 5             | Completo (novo)                                        |
| JavaScript Básico          | Jogo de adivinhação               | Guiado              | 3             | Completo                                               |
| JavaScript Básico          | Calculadora                       | Parcialmente guiado | 4             | Completo                                               |
| JavaScript Básico          | Lista de compras interativa       | Independente        | 5             | Completo (novo)                                        |
| Intermediários e avançados | 12 projetos (2 por curso)         | —                   | —             | Planejado: só objetivo, requisitos, entregas e rubrica |

Correções de pré-requisito:

- **Página pessoal** pedia uma lista de interesses, mas listas só são ensinadas no módulo 4. Por isso o projeto passou para o fim do módulo 4.
- **Cartão de perfil** exige bordas, espaçamentos e `box-sizing`, ensinados no módulo 4. Também passou para o módulo 4.
- **Jogo de adivinhação:** a linha de sorteio com `Math.random` é fornecida e explicada no enunciado. `Math.random` também é apresentado na aula 3.4.
- **Calculadora:** a versão base usa `prompt` e `alert` (módulo 1). A versão com campos na página é desafio adicional, para depois do módulo 5.

## Estrutura de um projeto completo

Definida em `ProjectBrief` (`src/app/core/models/academic.model.ts`). Os dados ficam em `src/app/core/data/academic/basic-projects.ts`.

| Item                      | Campo                                                                     |
| ------------------------- | ------------------------------------------------------------------------- |
| Nome e curso              | `CourseRecord.projects` (título, descrição, habilidades, módulo)          |
| Objetivo                  | `goal`                                                                    |
| Contextualização          | `brief.context`                                                           |
| Problema a resolver       | `brief.problem`                                                           |
| Competências necessárias  | `brief.competencies`                                                      |
| Pré-requisitos            | `brief.prerequisiteLessons` (aulas "módulo.aula" do mesmo curso)          |
| Requisitos funcionais     | `brief.functionalRequirements`                                            |
| Requisitos técnicos       | `requirements`                                                            |
| Etapas de desenvolvimento | `brief.steps` (detalhadas no guiado, abertas no independente)             |
| Entregáveis               | `deliverables`                                                            |
| Critérios de avaliação    | `brief.criteria` (cada um com um aspecto, ver [RUBRICAS.md](RUBRICAS.md)) |
| Rubrica                   | `rubric` (três níveis, sistema da Etapa 8 preservado)                     |
| Desafios adicionais       | `brief.extraChallenges`                                                   |

### Níveis

| Nível               | Orientação                                                                                                         |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Guiado              | Etapas detalhadas: o que fazer, em que ordem e como conferir cada parte (pelo menos 4 etapas).                     |
| Parcialmente guiado | As etapas indicam o caminho; nomes, estrutura e implementação ficam com o aluno.                                   |
| Independente        | Requisitos e critérios; o aluno planeja a solução (as etapas só lembram planejar, construir, testar e justificar). |

### Garantias verificadas em teste (`academic.data.spec.ts`)

- Cada curso básico tem os três níveis, nessa ordem; o independente fica no módulo 5.
- Todos os itens da estrutura estão preenchidos (mínimos de competências, requisitos, etapas, critérios, rubrica e desafios).
- As aulas de pré-requisito existem e não são de módulo posterior ao do projeto: **o projeto não exige o que ainda não foi ensinado**.
- Cada projeto avalia correção, organização ou legibilidade, aplicação dos conceitos e justificativa das decisões.
- O identificador (`slug`) é gerado do título e é único no curso.

## Página e acompanhamento

- Rota: `/cursos/:slug/projetos/:projeto`, por exemplo `/cursos/javascript-basico/projetos/calculadora`.
- Projetos sem enunciado completo mostram "Enunciado em preparação" e um link para o plano de ensino. Nunca aparecem como prontos.
- O andamento usa o **mesmo progresso local** de aulas e exercícios (`ProgressService`, `ProfileData.projects`): começar, registrar a entrega (onde ela está), conferir os critérios e declarar a conclusão. Os estados possíveis estão em [RUBRICAS.md](RUBRICAS.md#projetos-etapa-9).
- Os projetos aparecem na página do curso (nível, situação e link), no plano de ensino, no painel ("Projetos") e no histórico (começou, registrou a entrega, concluiu).
- Não há nota nem correção automática: os critérios são conferidos pelo aluno, e a página diz isso explicitamente.
