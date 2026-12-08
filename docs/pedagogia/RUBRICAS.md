# Rubricas e avaliação

## Níveis

| Nível              | Significado                                                                                   |
| ------------------ | --------------------------------------------------------------------------------------------- |
| Em desenvolvimento | O critério ainda não é atendido de forma consistente; revise o conteúdo indicado.             |
| Adequado           | O critério é atendido nos casos previstos pelos requisitos.                                   |
| Avançado           | Além do adequado, há decisões justificadas, casos-limite tratados ou verificação documentada. |

Cada nível descreve **comportamentos observáveis no código entregue**, e não impressões. As rubricas são usadas para **autoavaliação**: a plataforma não atribui nota a projetos.

## Critérios compartilhados

Definidos em `src/app/core/data/academic/rubric-criteria.ts` e combinados com critérios próprios de cada projeto:

- Estrutura do documento
- Semântica
- Acessibilidade
- Organização de arquivos
- Legibilidade do CSS
- Responsividade
- Legibilidade do JavaScript
- Tratamento de erros
- Aplicação dos conceitos do curso

As descrições completas de cada nível aparecem nos planos de ensino (`/cursos/:curso/plano-de-ensino`) e nos projetos integradores (`/curriculo`).

## Correção automática e autoavaliação

| Situação                                                                                                               | Tratamento                                                                 |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Critério objetivo (estrutura do HTML, valor calculado de um estilo, resultado de um teste)                             | Correção automática nos exercícios, com feedback que explica o raciocínio. |
| Critério que depende de julgamento (qualidade de um texto alternativo, clareza de nomes, justificativa de uma decisão) | Autoavaliação com critérios explícitos e rubricas.                         |

## Situação das atividades e competências

`src/app/core/academic/competency-status.ts`:

| Situação                | Quando                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------- |
| Não iniciada            | O exercício nunca foi aberto.                                                           |
| Acessada                | Foi aberto, sem resposta enviada.                                                       |
| Tentada                 | Há pelo menos uma tentativa, sem conclusão.                                             |
| Concluída               | Os critérios da correção automática foram atendidos.                                    |
| Competência demonstrada | **Todos** os exercícios de evidência da competência estão concluídos.                   |
| Por autoavaliação       | A competência não tem verificação automática; a plataforma nunca a declara demonstrada. |

O painel (`/dashboard`) e os planos de ensino usam essas definições a partir do progresso local já existente; não há um segundo sistema de progresso.

## Projetos (Etapa 9)

Cada projeto com enunciado completo tem **critérios de avaliação** observáveis, classificados por aspecto, além da rubrica de três níveis. Os aspectos (`ProjectAspect`, `src/app/core/models/academic.model.ts`) são:

| Aspecto                    | O que observa                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| Correção técnica           | O resultado funciona e passa nas ferramentas de verificação (validador, DevTools, console).       |
| Organização                | Arquivos, seções do código e responsabilidades separadas.                                         |
| Legibilidade               | Nomes, indentação e clareza do código.                                                            |
| Aplicação dos conceitos    | Uso adequado do que foi ensinado (por exemplo, Grid na grade, textContent para texto do usuário). |
| Resolução de problemas     | Tratamento de entradas inválidas, casos-limite e testes registrados.                              |
| Responsividade             | Funcionamento nas larguras indicadas, quando aplicável.                                           |
| Acessibilidade             | Rótulos, teclado, contraste e textos alternativos, quando aplicável.                              |
| Justificativa das decisões | Texto curto do aluno explicando as escolhas técnicas.                                             |

Todo projeto básico avalia ao menos correção, organização ou legibilidade, aplicação dos conceitos e justificativa (verificado em `academic.data.spec.ts`).

**Nenhum critério de projeto recebe nota automática.** O aluno confere a própria entrega com cada critério e usa a rubrica para se situar. A plataforma registra apenas fatos:

| Situação           | Quando                                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Não iniciado       | O aluno nunca clicou em "Começar projeto".                                                                                                               |
| Iniciado           | O projeto foi começado.                                                                                                                                  |
| Entrega registrada | O aluno informou onde está a entrega (endereço de repositório, pasta ou descrição). Nada é enviado a servidor.                                           |
| Concluído          | Com a entrega registrada, o aluno marcou todos os critérios como conferidos e declarou a conclusão. Desmarcar um critério ou reabrir desfaz a conclusão. |

Esses estados ficam no mesmo progresso local de aulas e exercícios (`ProfileData.projects`), aparecem na página do curso, no plano de ensino, no painel e no histórico. Dados salvos antes da Etapa 9 continuam válidos: o campo é opcional e começa vazio.
