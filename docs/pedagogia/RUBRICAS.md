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
