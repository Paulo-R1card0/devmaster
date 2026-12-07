# Metodologia do DevMaster

> A metodologia do DevMaster é inspirada em práticas de ensino universitário de computação. O DevMaster **não é uma instituição de ensino superior**: os cursos são livres e gratuitos, não têm reconhecimento oficial, não equivalem a créditos acadêmicos e não emitem diplomas ou certificados.

Este documento descreve a metodologia institucional. A versão para os alunos está em `/metodologia`, e os dados vêm de `src/app/core/academic/methodology.ts`. Quando um dos dois mudar, atualize o outro.

## 1. Princípios

| Princípio                           | Como aparece na plataforma                                                                                       |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Aprendizagem baseada em fundamentos | Toda aula publicada tem fundamentação teórica e lista os conhecimentos prévios.                                  |
| Ensino progressivo                  | Objetivos classificados pela Taxonomia de Bloom revisada; pré-requisitos explícitos entre cursos e módulos.      |
| Aprendizagem ativa                  | Prática orientada em cada aula e laboratório HTML/CSS/JS.                                                        |
| Resolução de problemas              | Exercícios de implementação, correção de código e desafios práticos.                                             |
| Prática orientada                   | Exemplos comentados e comparações entre implementação inadequada, correta e melhor estruturada.                  |
| Projetos aplicados                  | Projetos com requisitos, entregas e rubrica de três níveis.                                                      |
| Avaliação formativa                 | Feedback que explica o raciocínio; correção automática apenas para critérios objetivos.                          |
| Revisão e consolidação              | Síntese, vocabulário, reflexão e autoavaliação em cada aula; consolidação e critérios de domínio em cada módulo. |

## 2. Objetivos de aprendizagem (Taxonomia de Bloom revisada)

Cada objetivo começa com **um verbo observável**, que o classifica em um dos seis níveis: lembrar, compreender, aplicar, analisar, avaliar e criar. A lista de verbos aceitos fica em `src/app/core/academic/bloom.ts`.

- Verbos vagos (**entender, conhecer, saber, aprender, compreender, ver, estudar**) não são aceitos, porque não permitem verificar se o objetivo foi atingido. Os testes recusam objetivos sem verbo classificável.
- Um objetivo descreve o que o aluno será capaz de **fazer**, com o objeto e, quando útil, a condição. Exemplo: "Prever o resultado de expressões pela precedência dos operadores".

## 3. Critérios por nível

| Nível         | Foco                                                                                                     | Níveis de Bloom predominantes |
| ------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Básico        | Fundamentos, vocabulário técnico, sintaxe, aplicações pequenas e prática guiada                          | Lembrar, compreender, aplicar |
| Intermediário | Integração de conceitos, resolução de problemas, organização, depuração e aplicações maiores             | Aplicar, analisar             |
| Avançado      | Arquitetura, decisões técnicas justificadas, acessibilidade, performance, qualidade e projetos complexos | Analisar, avaliar, criar      |

O teste `academic.data.spec.ts` confere que o nível médio de Bloom dos objetivos sobe do básico ao avançado em cada tecnologia.

## 4. Carga horária estimada

A carga horária é uma **estimativa pedagógica**, não uma carga oficial:

- aulas: 50 min (básico), 60 min (intermediário) ou 75 min (avançado), incluindo leitura e prática orientada;
- consolidação: 60 min por módulo;
- projetos: horas estimadas em cada projeto.

A fórmula está em `estimateWorkload()`. Cada aula publicada também informa o próprio tempo estimado (`estimatedMinutes`).

## 5. Avaliação

Veja [RUBRICAS.md](RUBRICAS.md). Em resumo:

- correção automática apenas quando o critério é objetivamente verificável (estrutura do HTML, estilos calculados, resultado de testes);
- nos demais casos, autoavaliação com critérios explícitos e rubricas;
- a plataforma distingue atividade **acessada**, **tentada** e **concluída**, e competência **demonstrada** (todos os exercícios de evidência concluídos). Competências sem verificação automática nunca são declaradas demonstradas.

## 6. Documentos relacionados

- [MODELOS.md](MODELOS.md): estrutura de disciplina e modelos de plano de ensino, módulo, aula, avaliação e projeto.
- [RUBRICAS.md](RUBRICAS.md): níveis, critérios e uso das rubricas.
- [REFERENCIAS.md](REFERENCIAS.md): política de referências e situação da verificação.
- [PUBLICACAO.md](PUBLICACAO.md): critérios de publicação e checklist de qualidade.
- [AUDITORIA-CURRICULAR.md](AUDITORIA-CURRICULAR.md): diagnóstico, matriz curricular, lacunas e plano de produção.
