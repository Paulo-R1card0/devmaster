# Progresso do aluno: modelo de dados e integração futura com o backend

Este documento descreve como o DevMaster guarda e calcula o progresso, e o que muda quando houver um backend em Java, Spring Boot, MySQL, API REST e autenticação real.

Nada disso está implementado no servidor ainda. O frontend não chama nenhum endpoint e não simula sincronização: tudo fica no LocalStorage do navegador, separado por perfil local. As rotas e tabelas abaixo são uma **proposta de contrato**, escrita a partir dos modelos que o frontend já usa.

## 1. Arquitetura atual

```
Componentes (painel, aula, currículo, cards, exercícios, laboratório)
        │  leem sinais (signals) e chamam ações
        ▼
ProgressSummaryService  ── números calculados (computed): percentuais, estados, estatísticas
        │
        ▼
ProgressService  ── fonte única: registra acessos, conclusões, tentativas, histórico e rascunhos
        │  só conhece o contrato
        ▼
PROGRESS_STORE (token de injeção)  ── LocalStorageProgressStore hoje
        │
        ▼
progress-migration.ts  ── validação e migração de versões antigas
```

| Arquivo                                     | Papel                                                     |
| ------------------------------------------- | --------------------------------------------------------- |
| `core/models/progress.model.ts`             | Tipos salvos (formato JSON, datas em ISO 8601)            |
| `core/services/progress-store.ts`           | Contrato `ProgressStore` e implementação com LocalStorage |
| `core/services/progress-migration.ts`       | Validação item a item e migração v1 → v2                  |
| `core/services/progress.service.ts`         | Ações e sinais do progresso, por perfil                   |
| `core/services/progress-summary.ts`         | Regras de cálculo (funções puras, testáveis)              |
| `core/services/progress-summary.service.ts` | Junta progresso e catálogo em sinais derivados            |
| `core/data/lessons/published-lessons.ts`    | Índice das aulas publicadas (`PUBLISHED_LESSONS_SOURCE`)  |

Nenhum componente acessa o LocalStorage diretamente.

## 2. Estrutura de dados (versão 2)

Chaves no LocalStorage:

| Chave                                          | Conteúdo                                                       |
| ---------------------------------------------- | -------------------------------------------------------------- |
| `devmaster.perfis`                             | `ProfilesState`: perfil ativo e lista de perfis locais         |
| `devmaster.progresso.<perfil>`                 | `ProfileData` do perfil                                        |
| `devmaster.progresso.<perfil>.copia-seguranca` | Conteúdo original, guardado antes de migrar ou descartar dados |

`ProfileData`:

```ts
{
  version: 2,
  exercises:     { [exerciseId]: ExerciseProgress },  // tentativas, último e melhor resultado, conclusão
  exerciseViews: { [exerciseId]: ExerciseView },      // exercícios abertos (sem tentativa)
  lessons:       { ["curso/aula"]: LessonProgress },  // início, último acesso, conclusão
  courses:       { [courseSlug]: CourseProgress },    // início, última atividade, conclusão registrada
  activity:      ActivityEvent[],                     // histórico, mais recente primeiro (máx. 300)
  labDrafts:     { ["curso/aula"]: CodeFiles }        // rascunhos do laboratório
}
```

O que **não** é salvo, porque é calculado: percentual de cada curso, estado do curso (não iniciado, em andamento, concluído), progresso geral, totais de aulas, aproveitamento médio, pendências e evolução do desempenho. Assim, os números continuam corretos quando novas aulas são publicadas.

O tempo de estudo também **não** é medido. O navegador não informa com confiança se a pessoa está estudando ou só deixou a aba aberta, e um número estimado seria artificial.

## 3. Identificadores

| Entidade      | Identificador                                 | Exemplo                                                |
| ------------- | --------------------------------------------- | ------------------------------------------------------ |
| Perfil local  | 16 caracteres hexadecimais aleatórios         | `3f9c0a…`                                              |
| Curso         | slug                                          | `html-basico`                                          |
| Módulo        | número dentro do curso                        | `1`                                                    |
| Aula          | slug, único dentro do curso                   | `seu-primeiro-arquivo-html`                            |
| Chave de aula | `curso/aula`                                  | `html-basico/seu-primeiro-arquivo-html`                |
| Exercício     | id único na plataforma, prefixado pelo curso  | `html-basico-primeiro-documento`                       |
| Evento        | `tipo:referência` (estável, evita duplicação) | `lesson-started:html-basico/seu-primeiro-arquivo-html` |

As URLs usam posições (`/aprender/html-basico/modulo-1/aula-4`). O progresso usa slugs, então reordenar o currículo não perde o histórico.

## 4. Regras de cálculo

- **Aula:** não iniciada (sem registro), iniciada (aberta) ou concluída (o aluno clicou em "Marcar aula como concluída"). Abrir a aula nunca a conclui. Só aulas publicadas podem ser concluídas.
- **Progresso do curso:** aulas concluídas ÷ aulas publicadas do curso, arredondado para baixo (100% só quando está completo). Aulas em preparação não entram no denominador.
- **Curso iniciado:** tem aula acessada, exercício tentado ou registro de curso.
- **Curso concluído:** todas as aulas publicadas concluídas (com ao menos uma publicada). Se novas aulas forem publicadas, o curso volta a "em andamento", e a nova conclusão é registrada no histórico quando acontecer (`completedWithLessons` guarda quantas aulas havia).
- **Progresso geral:** soma das aulas concluídas ÷ soma das aulas publicadas, considerando os cursos que o aluno iniciou. Sem cursos iniciados, o painel não mostra percentual.
- **Exercício:** visualizado (aberto), tentado (ao menos uma avaliação) ou concluído (alguma tentativa aprovada). As regras de avaliação e de liberação da solução são as da Etapa 5.
- **Aproveitamento médio:** média do melhor resultado de cada exercício tentado, exibida só a partir de 3 exercícios.
- **Evolução do desempenho:** média diária dos resultados das tentativas registradas no histórico, exibida só com tentativas em pelo menos 3 dias diferentes.
- **Histórico sem duplicação:** acesso a uma aula gera no máximo um evento por dia; uso do laboratório, no máximo um por aula por dia (registrado ao salvar o rascunho, não a cada tecla); início de curso e conclusão de exercício, uma vez. A migração não cria eventos retroativos.

## 5. Persistência e migração

Ao abrir o site, o progresso do perfil ativo é lido e validado:

| Situação                                   | O que acontece                                                                                                                                                                                                                    |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Versão 2 válida                            | Usada como está                                                                                                                                                                                                                   |
| Versão 1 (Etapa 5)                         | Original copiado para `.copia-seguranca`, convertido para a versão 2 e salvo. Exercícios e rascunhos são preservados; cada curso com exercícios recebe como início a data mais antiga conhecida; aulas e histórico começam vazios |
| Alguns itens inválidos                     | Itens inválidos descartados, o restante aproveitado; original copiado; aviso no painel                                                                                                                                            |
| Conteúdo ilegível                          | Original copiado; o perfil recomeça vazio; aviso no painel                                                                                                                                                                        |
| Versão mais nova que a aplicação           | Nada é gravado por cima; o progresso da sessão fica só na memória; aviso no painel                                                                                                                                                |
| Cópia de segurança impossível (cota cheia) | Nada é gravado por cima; aviso no painel                                                                                                                                                                                          |

Mudanças feitas em outra aba são recebidas pelo evento `storage` e recarregadas.

## 6. Contrato para a API REST (proposta)

Com autenticação real, o "perfil local" passa a ser o usuário autenticado (`/api/me/...`). Operações que o frontend já usa:

| Operação no frontend                            | Proposta de endpoint                              |
| ----------------------------------------------- | ------------------------------------------------- |
| `loadProfileData`                               | `GET /api/me/progresso` → `ProfileData`           |
| `recordLessonAccess(curso, aula)`               | `POST /api/me/aulas/{curso}/{aula}/acessos`       |
| `completeLesson(curso, aula)`                   | `PUT /api/me/aulas/{curso}/{aula}/conclusao`      |
| `reopenLesson(curso, aula)`                     | `DELETE /api/me/aulas/{curso}/{aula}/conclusao`   |
| `recordExerciseView(exercício)`                 | `POST /api/me/exercicios/{id}/visualizacoes`      |
| `recordAttempt(exercício, resposta, resultado)` | `POST /api/me/exercicios/{id}/tentativas`         |
| `saveLabDraft` / `clearLabDraft`                | `PUT` / `DELETE /api/me/rascunhos/{curso}/{aula}` |
| `recordLabUse`                                  | `POST /api/me/aulas/{curso}/{aula}/laboratorio`   |
| histórico                                       | `GET /api/me/atividades?antes=<data>&limite=50`   |
| aulas publicadas                                | `GET /api/cursos/{curso}/aulas-publicadas`        |

Recomendações para o servidor:

- **A avaliação deve ser refeita no servidor** antes de valer como progresso oficial. Hoje ela roda no navegador, e o aluno pode alterá-la (ver README, "Limitações conhecidas").
- O servidor gera os ids de eventos com as mesmas regras (`tipo:referência`) e usa uma restrição única para ignorar repetições. Assim, reenviar uma requisição não duplica o histórico.
- As regras de cálculo da seção 4 podem ser portadas de `progress-summary.ts`, que não depende do Angular.

### Tabelas MySQL sugeridas

```sql
CREATE TABLE usuario_aula (
  usuario_id   BIGINT       NOT NULL,
  curso_slug   VARCHAR(80)  NOT NULL,
  aula_slug    VARCHAR(160) NOT NULL,
  iniciada_em  DATETIME(3)  NOT NULL,
  ultimo_acesso DATETIME(3) NOT NULL,
  concluida_em DATETIME(3)  NULL,
  PRIMARY KEY (usuario_id, curso_slug, aula_slug)
);

CREATE TABLE usuario_curso (
  usuario_id      BIGINT      NOT NULL,
  curso_slug      VARCHAR(80) NOT NULL,
  iniciado_em     DATETIME(3) NOT NULL,
  ultima_atividade DATETIME(3) NOT NULL,
  concluido_em    DATETIME(3) NULL,
  concluido_com_aulas INT     NULL,
  PRIMARY KEY (usuario_id, curso_slug)
);

CREATE TABLE usuario_exercicio (
  usuario_id    BIGINT       NOT NULL,
  exercicio_id  VARCHAR(160) NOT NULL,
  curso_slug    VARCHAR(80)  NOT NULL,
  tentativas    INT          NOT NULL,
  melhor_resultado TINYINT   NOT NULL,
  concluido_em  DATETIME(3)  NULL,
  ultima_resposta JSON       NOT NULL,
  visualizado_em DATETIME(3) NULL,
  PRIMARY KEY (usuario_id, exercicio_id)
);

CREATE TABLE tentativa (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  usuario_id   BIGINT       NOT NULL,
  exercicio_id VARCHAR(160) NOT NULL,
  realizada_em DATETIME(3)  NOT NULL,
  situacao     ENUM('passed','partial','failed','error') NOT NULL,
  resultado    TINYINT      NOT NULL,
  criterios_atendidos INT   NOT NULL,
  criterios_total INT       NOT NULL,
  INDEX (usuario_id, realizada_em)
);

CREATE TABLE atividade (
  usuario_id   BIGINT       NOT NULL,
  evento_id    VARCHAR(255) NOT NULL,
  tipo         VARCHAR(40)  NOT NULL,
  ocorrida_em  DATETIME(3)  NOT NULL,
  curso_slug   VARCHAR(80)  NOT NULL,
  aula_slug    VARCHAR(160) NULL,
  exercicio_id VARCHAR(160) NULL,
  resultado    TINYINT      NULL,
  PRIMARY KEY (usuario_id, evento_id),
  INDEX (usuario_id, ocorrida_em)
);

CREATE TABLE rascunho_laboratorio (
  usuario_id BIGINT       NOT NULL,
  curso_slug VARCHAR(80)  NOT NULL,
  aula_slug  VARCHAR(160) NOT NULL,
  html MEDIUMTEXT, css MEDIUMTEXT, javascript MEDIUMTEXT,
  atualizado_em DATETIME(3) NOT NULL,
  PRIMARY KEY (usuario_id, curso_slug, aula_slug)
);
```

No Spring Boot, cada tabela vira uma entidade JPA com chave composta (`@EmbeddedId`), e os DTOs têm os mesmos campos das interfaces TypeScript.

## 7. Como trocar o LocalStorage pela API

1. Criar `HttpProgressStore implements ProgressStore` e fornecê-la no `app.config.ts`: `{ provide: PROGRESS_STORE, useClass: HttpProgressStore }`.
2. O contrato atual é síncrono: o serviço lê o progresso ao iniciar e grava a cada ação. Com HTTP, o caminho previsto é carregar `GET /api/me/progresso` antes da primeira tela (`provideAppInitializer`), manter a cópia em memória para as leituras, e enviar cada ação ao endpoint correspondente da seção 6, mostrando um erro se a gravação falhar.
3. Fazer a importação única do LocalStorage: no primeiro login, enviar o `ProfileData` do perfil local escolhido (`POST /api/me/progresso/importacao`). O servidor valida com as mesmas regras de `progress-migration.ts` e só então os dados locais podem ser apagados.
4. Trocar `PUBLISHED_LESSONS_SOURCE` por uma fonte que leia as aulas publicadas do servidor.
5. Remover o seletor de perfis locais, ou mantê-lo apenas para uso sem conta.

Os componentes não mudam: eles dependem só do `ProgressService` e do `ProgressSummaryService`.
