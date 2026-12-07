# Auditoria curricular (Etapa 8)

Data: 07/12/2026. Os números abaixo são calculados a partir dos dados do repositório.

## 1. Diagnóstico inicial

| Item                       | Situação encontrada                                                                                                                                                                          |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cursos, módulos, aulas     | 9 cursos, 36 módulos, 177 aulas                                                                                                                                                              |
| Aulas publicadas           | 42 (somente o módulo 1 de cada curso)                                                                                                                                                        |
| Exercícios                 | 42, dos quais 24 ligados a aulas em preparação                                                                                                                                               |
| Objetivos com verbos vagos | 8 ("Entender" ×6, "Conhecer", "Saber")                                                                                                                                                       |
| Padrão das aulas           | Introdução, objetivos, corpo, erros, resumo e referências; sem conhecimentos prévios, reflexão, vocabulário, autoavaliação, prática orientada estruturada e tempo estimado                   |
| Problemas de sequência     | Formulários (HTML Intermediário, módulo 2) com rótulos depois dos campos; JavaScript Avançado módulo 3 misturando temas; HTML Avançado exigindo apenas JavaScript Básico para Web Components |
| Lacuna de conteúdo         | `position` e `z-index` não eram ensinados em nenhum curso                                                                                                                                    |

## 2. Mudanças feitas no currículo

- **HTML Intermediário, módulo 2**: "Rótulos, fieldset e legend" passa a vir logo depois da anatomia do formulário, antes dos tipos de campo.
- **HTML Avançado**: pré-requisito de JavaScript passa a ser JavaScript Intermediário (DOM e eventos), com JavaScript Avançado recomendado para Web Components.
- **JavaScript Intermediário, módulo 3**: renomeado "Eventos e persistência local".
- **JavaScript Avançado, módulo 3**: renomeado "Módulos, execução assíncrona e robustez", com as aulas reordenadas (módulos → organização → npm → event loop → erros).
- **CSS Básico, módulo 4**: renomeado "Box model e posicionamento", com a nova aula 4.6 "Posicionamento: relative, absolute, fixed e sticky" (em preparação). Total: 178 aulas.

Nenhuma aula publicada foi removida ou renomeada; o progresso usa o identificador da aula, que não mudou.

## 3. Estrutura acadêmica criada

- Plano de ensino completo para os 9 cursos (`src/app/core/data/academic/`), exibido em `/cursos/:curso/plano-de-ensino`.
- Plano de cada um dos 36 módulos: objetivo, justificativa, competências com evidências, consolidação e critérios de domínio.
- 18 projetos de curso com rubricas e 3 projetos integradores, exibidos em `/curriculo`.
- Mapa curricular em `/curriculo` e metodologia em `/metodologia`.

## 4. Situação atual da produção

| Curso                    | Módulos | Aulas   | Publicadas | Exercícios | Exercícios de aulas em preparação | Aulas desses exercícios      |
| ------------------------ | ------- | ------- | ---------- | ---------- | --------------------------------- | ---------------------------- |
| HTML Básico              | 4       | 19      | 4          | 9          | 6                                 | 2.1, 2.1, 3.1, 3.3, 3.4, 4.1 |
| HTML Intermediário       | 4       | 21      | 5          | 4          | 2                                 | 2.2, 2.6                     |
| HTML Avançado            | 4       | 20      | 5          | 2          | 0                                 |                              |
| CSS Básico               | 4       | 20      | 4          | 7          | 5                                 | 2.1, 2.4, 3.4, 4.1, 4.2      |
| CSS Intermediário        | 4       | 19      | 5          | 6          | 2                                 | 2.1, 2.4                     |
| CSS Avançado             | 4       | 19      | 4          | 1          | 0                                 |                              |
| JavaScript Básico        | 4       | 20      | 10         | 9          | 5                                 | 3.1, 3.4, 3.5, 4.2, 4.4      |
| JavaScript Intermediário | 4       | 20      | 5          | 2          | 1                                 | 2.5                          |
| JavaScript Avançado      | 4       | 20      | 5          | 2          | 0                                 |                              |
| **Total**                | **36**  | **178** | **47**     | **42**     | **21**                            |                              |

Na Etapa 8:

- **revisadas** para o novo padrão: as 42 aulas que já estavam publicadas (módulo 1 dos 9 cursos);
- **criadas**: as 5 aulas do módulo 2 de JavaScript Básico (Variáveis e tipos de dados), que resolvem 3 exercícios antes ligados a aulas em preparação;
- **em preparação**: 131 aulas, exibidas como tal no currículo.

## 5. Lacunas documentadas

| Tema                        | Situação                           | Encaminhamento                                      |
| --------------------------- | ---------------------------------- | --------------------------------------------------- |
| Posicionamento em CSS       | Não era ensinado                   | Aula 4.6 acrescentada ao CSS Básico (em preparação) |
| Versionamento (Git)         | Fora dos nove cursos               | Curso futuro de ferramentas                         |
| Funcionamento do HTTP       | Só introdutório                    | Ampliar a aula 4.4 de JavaScript Intermediário      |
| Testes antes do avançado    | Só no último módulo de JS Avançado | Leitura de testes nas aulas de funções de JS Básico |
| Conteúdo das aulas          | Maioria em preparação              | Plano de produção abaixo                            |
| Verificação das referências | Bloqueada pela rede do ambiente    | Ver [REFERENCIAS.md](REFERENCIAS.md)                |

## 6. Plano de produção

Ordem de prioridade, sempre seguindo [PUBLICACAO.md](PUBLICACAO.md):

1. **Verificar as referências** de todas as aulas publicadas e das bibliografias.
2. **Módulos 2 de HTML Básico e CSS Básico** (base de toda a trilha): resolvem 4 exercícios (HTML 2.1 ×2; CSS 2.1 e 2.4).
3. **Módulo 3 de JavaScript Básico** (condicionais e laços): resolve 3 exercícios e dá continuidade ao módulo 2 publicado.
4. **Módulos 2 de HTML Intermediário e CSS Intermediário** (formulários e Grid): resolvem 4 exercícios.
5. **Demais aulas com exercícios**: HTML Básico 3.1, 3.3, 3.4 e 4.1; CSS Básico 3.4, 4.1 e 4.2; JavaScript Básico 4.2 e 4.4; JavaScript Intermediário 2.5.
6. **Restante dos módulos**, na ordem do currículo de cada curso, completando um módulo por vez para não deixar lacunas no meio da sequência.

Cada módulo concluído deve ter: todas as aulas no padrão, a atividade de consolidação revisada e os exercícios de evidência das competências.
