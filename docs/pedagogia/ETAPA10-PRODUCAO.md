# Etapa 10: produção da formação intermediária

Este é o documento de fechamento da Etapa 10. A auditoria inicial está em [ETAPA10-AUDITORIA.md](ETAPA10-AUDITORIA.md). A matriz aula por aula, com a situação do início da etapa, está em [MATRIZ-PRODUCAO-INTERMEDIARIO.md](MATRIZ-PRODUCAO-INTERMEDIARIO.md).

Este documento é preenchido a cada super etapa. Em 09/12/2026, só as seções 1 e 2 estão completas.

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

Pendente.

## 4. Projetos (super etapa 4)

Pendente.

## 5. Revisão, referências e testes (super etapa 5)

Pendente.
