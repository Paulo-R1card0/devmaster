# Modelos acadêmicos

Os modelos abaixo correspondem aos tipos de `src/app/core/models/academic.model.ts` e `lesson-content.model.ts`. Os dados de cada curso ficam em `src/app/core/data/academic/*.academic.ts`; o conteúdo das aulas, em `src/app/core/data/lessons/*.lessons.ts`.

## 1. Estrutura de uma disciplina (plano de ensino)

Exibido em `/cursos/:curso/plano-de-ensino`. Cada curso tem:

1. Identificação (título, tecnologia)
2. Área de conhecimento
3. Nível
4. Organização (módulos e aulas, com quantas estão publicadas)
5. Carga horária estimada (aulas, consolidação e projetos)
6. Pré-requisitos (com indicação de recomendados; não há bloqueio de acesso)
7. Ementa
8. Justificativa
9. Objetivo geral
10. Objetivos específicos, classificados por Bloom
11. Competências desenvolvidas
12. Habilidades técnicas
13. Conteúdo programático por módulo
14. Metodologia
15. Critérios de avaliação
16. Projetos previstos, com rubricas
17. Bibliografia básica e complementar, com classificação da fonte
18. Aviso sobre a natureza livre dos cursos

## 2. Plano de módulo (`ModuleAcademicRecord`)

| Campo           | Conteúdo esperado                                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `objective`     | O que o aluno será capaz de fazer ao fim do módulo (verbo observável).                                                                           |
| `justification` | Por que o módulo existe e por que está nessa posição.                                                                                            |
| `competencies`  | Competências com `evidence` (ids de exercícios que as comprovam) ou sem evidência (autoavaliação). Evidências devem pertencer ao próprio módulo. |
| `prerequisites` | Conhecimentos de outros módulos ou cursos.                                                                                                       |
| `consolidation` | Atividade final: título, descrição, formatos (objetivas, interpretação, correção, implementação, desafio, autoavaliação) e exercícios.           |
| `mastery`       | Critérios de domínio observáveis, usados na autoavaliação.                                                                                       |

## 3. Modelo de aula

Uma aula só é publicada quando segue este padrão (verificado por `lessons.data.spec.ts`).

| #   | Seção                       | Campo                                                    | Obrigatória      |
| --- | --------------------------- | -------------------------------------------------------- | ---------------- |
| 1   | Identificação               | código, título e módulo (currículo) + `estimatedMinutes` | sim              |
| 2   | Contextualização            | `introduction`                                           | sim              |
| 3   | Objetivos de aprendizagem   | `objectives` (≥ 3, verbos de Bloom)                      | sim              |
| 4   | Conhecimentos prévios       | `priorKnowledge` (≥ 1)                                   | sim              |
| 5   | Fundamentação teórica       | blocos `heading`/`paragraph` em `body`                   | sim              |
| 6   | Desenvolvimento conceitual  | blocos `list`, `code`, `callout`                         | sim              |
| 7   | Exemplos comentados         | `code` com `explanation`, `example`, `comparison`        | sim              |
| 8   | Aplicação prática orientada | bloco `practice` (≥ 1)                                   | sim no DevMaster |
| 9   | Análise de erros comuns     | `mistakes` (≥ 2)                                         | sim              |
| 10  | Atividade de aprendizagem   | exercícios e laboratório ligados à aula                  | quando houver    |
| 11  | Questões de reflexão        | `reflection` (≥ 2, com resposta comentada)               | sim              |
| 12  | Síntese                     | `summary` (≥ 3), `glossary` (≥ 3) e `nextStep`           | sim              |
| 13  | Avaliação de compreensão    | `selfCheck` (≥ 2)                                        | sim              |
| 14  | Referências                 | `references` (≥ 2)                                       | sim              |

Regras de escrita:

- teoria antes da aplicação: o conceito é explicado antes de ser exigido;
- exemplos progressivos e comentados; comparações seguem a ordem inadequada → correta → melhor e explicam por que cada versão difere;
- a prática orientada não entrega a solução: o resultado esperado e a dica ficam recolhidos;
- as perguntas de reflexão pedem o porquê, não a repetição da definição;
- linguagem acadêmica acessível, frases diretas, sem preenchimento; termos técnicos definidos no vocabulário.

## 4. Modelo de avaliação de unidade (consolidação)

```
Título: <nome da atividade>
Módulo: <número e título>
Objetivo avaliado: <objetivo do módulo>
Formatos: <questões objetivas | interpretação | correção | implementação | desafio | autoavaliação>
Exercícios com correção automática: <ids>
Critérios de domínio (autoavaliação): <lista observável>
Feedback: cada alternativa ou critério explica o raciocínio correto.
```

## 5. Modelo de projeto (`ProjectAcademicRecord`)

```
Título, objetivo (goal)
Requisitos: lista verificável
Entregas: arquivos e textos de justificativa
Horas estimadas
Rubrica: critérios com descrição dos três níveis (ver RUBRICAS.md)
```
