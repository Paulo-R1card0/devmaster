# Auditoria da Etapa 9: formação básica

Data da auditoria: 07/12/2026. Base: commit `6fda35f` (fim da Etapa 8).
Os números foram recalculados a partir dos dados do repositório, e não copiados do relatório anterior.

## 1. Estado encontrado

| Curso                    | Módulos | Aulas   | Publicadas | Exercícios | Exercícios em aulas não publicadas | Projetos |
| ------------------------ | ------- | ------- | ---------- | ---------- | ---------------------------------- | -------- |
| HTML Básico              | 4       | 19      | 4          | 9          | 6 (2.1, 2.1, 3.1, 3.3, 3.4, 4.1)   | 2        |
| HTML Intermediário       | 4       | 21      | 5          | 4          | 2 (2.2, 2.6)                       | 2        |
| HTML Avançado            | 4       | 20      | 5          | 2          | 0                                  | 2        |
| CSS Básico               | 4       | 20      | 4          | 7          | 5 (2.1, 2.4, 3.4, 4.1, 4.2)        | 2        |
| CSS Intermediário        | 4       | 19      | 5          | 6          | 2 (2.1, 2.4)                       | 2        |
| CSS Avançado             | 4       | 19      | 4          | 1          | 0                                  | 2        |
| JavaScript Básico        | 4       | 20      | 10         | 9          | 5 (3.1, 3.4, 3.5, 4.2, 4.4)        | 2        |
| JavaScript Intermediário | 4       | 20      | 5          | 2          | 1 (2.5)                            | 2        |
| JavaScript Avançado      | 4       | 20      | 5          | 2          | 0                                  | 2        |
| **Total**                | **36**  | **178** | **47**     | **42**     | **21**                             | **18**   |

Os números conferem com o relatório da Etapa 8.

- **Aulas sem conteúdo:** 131. Aparecem como "em preparação" e não podem ser concluídas.
- **Aulas incompletas:** nenhuma aula publicada está sem alguma das seções obrigatórias do teste da Etapa 8. Porém, **12 das 18 aulas publicadas dos cursos básicos não têm comparação de implementações**. A Etapa 8 exigia uma comparação por curso, e não por aula. Como a Etapa 9 torna as 14 seções obrigatórias, essas 12 aulas precisam ser complementadas.

| Curso             | Aulas publicadas sem comparação |
| ----------------- | ------------------------------- |
| HTML Básico       | 1.1, 1.2, 1.3                   |
| CSS Básico        | 1.1, 1.3, 1.4                   |
| JavaScript Básico | 1.1, 1.2, 1.4, 1.5, 2.2, 2.4    |

## 2. Cobertura dos temas exigidos para a formação básica

Cada tema exigido na Etapa 9 foi comparado com o currículo de cada curso.

### HTML Básico

| Tema exigido                              | Onde estava           | Situação                |
| ----------------------------------------- | --------------------- | ----------------------- |
| Estrutura do documento                    | 1.4, 2.2, 2.3         | Coberto (2.x sem texto) |
| Elementos, atributos e aninhamento        | 2.1                   | Coberto (sem texto)     |
| Títulos, parágrafos e textos              | 3.1, 3.2              | Coberto (sem texto)     |
| Links e navegação                         | 3.3                   | Coberto (sem texto)     |
| Imagens e caminhos de arquivos            | 3.3, 3.4, 3.5         | Coberto (sem texto)     |
| Listas e tabelas                          | Módulo 4              | Coberto (sem texto)     |
| Organização de arquivos, boas práticas    | 2.4, 2.5, 3.5         | Coberto (sem texto)     |
| **Formulários e tipos de campos**         | HTML Intermediário M2 | **Ausente do básico**   |
| **Validação nativa**                      | HTML Intermediário M2 | **Ausente do básico**   |
| **HTML semântico e estrutura de páginas** | HTML Intermediário M1 | **Ausente do básico**   |
| **Acessibilidade básica**                 | Espalhada, sem aula   | **Sem aula própria**    |

### CSS Básico

| Tema exigido                                        | Onde estava                   | Situação                  |
| --------------------------------------------------- | ----------------------------- | ------------------------- |
| Sintaxe, seletores                                  | 1.2, 2.1, 2.2                 | Coberto (2.x sem texto)   |
| Cascata, especificidade, herança                    | 2.4, 2.5                      | Coberto (sem texto)       |
| Pseudoclasses e pseudoelementos                     | 2.3                           | Coberto (sem texto)       |
| Cores, unidades, tipografia, fundos                 | Módulo 3                      | Coberto (sem texto)       |
| Box model, margens, display, position               | Módulo 4                      | Coberto (sem texto)       |
| **Flexbox**                                         | CSS Intermediário M1          | **Ausente do básico**     |
| **Grid introdutório**                               | CSS Intermediário M2          | **Ausente do básico**     |
| **Responsividade e media queries**                  | CSS Intermediário M3          | **Ausente do básico**     |
| **Organização de folhas de estilo e boas práticas** | CSS Avançado M2 (arquitetura) | **Sem aula introdutória** |

### JavaScript Básico

| Tema exigido                                       | Onde estava                        | Situação              |
| -------------------------------------------------- | ---------------------------------- | --------------------- |
| Variáveis, tipos, operadores, conversão            | Módulo 2                           | Coberto e publicado   |
| Condicionais e repetição                           | Módulo 3                           | Coberto (sem texto)   |
| Funções, escopo, depuração                         | Módulo 4                           | Coberto (sem texto)   |
| Organização de código                              | 1.5                                | Coberto e publicado   |
| **Arrays, objetos e métodos básicos**              | JavaScript Intermediário M1        | **Ausente do básico** |
| **DOM e eventos**                                  | JavaScript Intermediário M2, M3    | **Ausente do básico** |
| **Validação de formulários**                       | JavaScript Intermediário 3.3       | **Ausente do básico** |
| **JSON introdutório e tratamento básico de erros** | JavaScript Intermediário 3.5 e 4.5 | **Ausente do básico** |

**Conclusão:** com o currículo atual, um aluno que conclui os três cursos básicos ainda não consegue criar um formulário, montar um layout responsivo ou reagir a um clique. Os objetivos da formação básica definidos para a Etapa 9 não seriam alcançados.

## 3. Dependências e sequência

| Problema                                                                                                               | Gravidade | Encaminhamento                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------- |
| Projeto "Página pessoal" (HTML Básico, módulo 3) pede uma lista de interesses, mas listas só são ensinadas no módulo 4 | Média     | O projeto troca a lista por parágrafos e links; a lista volta como desafio adicional, depois do módulo 4      |
| Projeto "Cartão de perfil" (CSS Básico, módulo 3) exige bordas e espaçamentos, ensinados só no módulo 4 (box model)    | Média     | O projeto passa para o fim do módulo 4                                                                        |
| Projeto "Jogo de adivinhação" (JavaScript Básico, módulo 3) precisa sortear um número, e `Math.random` não é ensinado  | Baixa     | O enunciado fornece e explica a linha de sorteio; o aluno não precisa deduzi-la                               |
| O projeto "Calculadora" fala em "valores informados", mas o básico não ensinava a ler campos de uma página             | Baixa     | Com o módulo 5 (DOM e eventos), a versão com página passa a ser desafio adicional; a base usa `prompt`        |
| CSS Básico não cita o HTML necessário para formulários e estrutura semântica usados em exemplos                        | Baixa     | Os exemplos usam apenas elementos do HTML Básico; formulários entram no CSS só depois do HTML Básico módulo 5 |

Nenhuma aula publicada usa um conceito antes de ele ser apresentado. Foram conferidos os conhecimentos prévios e os exemplos das 18 aulas publicadas dos cursos básicos.

## 4. Conteúdos repetidos

Os títulos de aula não se repetem entre os cursos. Mas, ao levar para o básico os temas que faltam, parte deles passa a aparecer também no intermediário:

| Tema                           | Básico (novo)  | Intermediário                     |
| ------------------------------ | -------------- | --------------------------------- |
| Formulários e validação nativa | HTML Básico M5 | HTML Intermediário M2             |
| Estrutura semântica            | HTML Básico M5 | HTML Intermediário M1 (publicado) |
| Flexbox, Grid e media queries  | CSS Básico M5  | CSS Intermediário M1, M2, M3      |
| Arrays, objetos, DOM e eventos | JS Básico M5   | JS Intermediário M1, M2, M3       |

**Decisão:** o currículo passa a ser **em espiral**. O básico apresenta o essencial para construir; o intermediário retoma o tema com profundidade, casos-limite e decisões de projeto. Para evitar repetição real:

- as aulas novas do básico tratam apenas do uso essencial;
- os planos de ensino do intermediário passam a declarar o que aprofundam;
- as aulas do intermediário, quando produzidas, devem partir do que o básico já ensinou (pendência registrada).

Nenhuma aula foi movida entre cursos nem renomeada. O identificador da aula é a chave do progresso salvo, e movê-la apagaria o histórico de quem já a estudou.

## 5. Sistema de progresso, avaliação e referências

- O progresso local (aulas abertas e concluídas, exercícios acessados, tentados e concluídos, atividade) usa o curso e o identificador da aula ou do exercício. Por isso, acrescentar aulas e módulos não altera dados existentes. Só remover ou renomear aulas ou exercícios causaria perda.
- Competências: as dos cursos básicos têm evidência automática em pelo menos um exercício por módulo. Os módulos novos precisam de exercícios para que as competências possam ser demonstradas.
- Projetos: existiam apenas como plano (objetivo, requisitos, entregáveis, rubrica). Não havia página de projeto, etapas de desenvolvimento nem registro de andamento.
- Exercícios: os 5 tipos técnicos existentes (escolha, verdadeiro ou falso, completar, escrever código, desafio) não identificavam a modalidade pedagógica (interpretar, corrigir, modificar etc.). As dicas eram exibidas todas de uma vez.
- Laboratório: o código roda em um iframe isolado (`sandbox` sem `allow-same-origin`), e os laços ganham uma proteção contra execução infinita (`loop-guard`). A Super Etapa 3 revisa esse ponto.
- Referências: 171 endereços, nenhum verificado na Etapa 8 por bloqueio de rede. O acesso foi liberado nesta etapa (ambiente "devmaster") e a verificação é feita na Super Etapa 5.

## 6. Plano de produção

Ordem: HTML Básico, CSS Básico e JavaScript Básico. Os níveis intermediário e avançado não são produzidos nesta etapa.

1. Acrescentar a cada curso básico um **módulo 5** com os temas ausentes, sem mover aulas existentes:
   - **HTML Básico, módulo 5 — Formulários e páginas semânticas:** formulários; tipos de campos; validação nativa; estrutura semântica; acessibilidade básica.
   - **CSS Básico, módulo 5 — Layout e responsividade essenciais:** Flexbox; Grid; design responsivo; media queries e mobile-first; organização e boas práticas.
   - **JavaScript Básico, módulo 5 — Dados e interação com a página:** arrays; objetos; DOM; eventos; validação de formulários; JSON e tratamento de erros.
2. Produzir todas as aulas em preparação dos três cursos básicos, mais as aulas do módulo 5, com as 14 seções.
3. Revisar as 18 aulas publicadas e acrescentar a comparação nas 12 que não a têm.
4. Criar exercícios nas modalidades pedagógicas para os módulos sem evidência suficiente, especialmente o módulo 5.
5. Três projetos por curso básico, em progressão: guiado, parcialmente guiado e independente (o novo projeto final do módulo 5).

A matriz completa, aula por aula, está em [MATRIZ-PRODUCAO.md](MATRIZ-PRODUCAO.md).
