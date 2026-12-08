# Etapa 9: produção da formação básica

Documento de fechamento da Etapa 9. A auditoria inicial está em [ETAPA9-AUDITORIA.md](ETAPA9-AUDITORIA.md), e a matriz aula por aula está em [MATRIZ-PRODUCAO.md](MATRIZ-PRODUCAO.md). Os números abaixo foram recalculados a partir dos dados do repositório em 08/12/2026.

## 1. Aulas

| Curso                      | Aulas antes        | Aulas agora | Produzidas | Revisadas | Publicadas | Pendentes |
| -------------------------- | ------------------ | ----------- | ---------- | --------- | ---------- | --------- |
| HTML Básico                | 19 (4 publicadas)  | 24          | 20         | 4         | 24         | 0         |
| CSS Básico                 | 20 (4 publicadas)  | 25          | 21         | 4         | 25         | 0         |
| JavaScript Básico          | 20 (10 publicadas) | 26          | 16         | 10        | 26         | 0         |
| **Básicos**                | **59 (18)**        | **75**      | **57**     | **18**    | **75**     | **0**     |
| Intermediários e avançados | 119 (29)           | 119         | 0          | 0         | 29         | 90        |
| **Plataforma**             | **178 (47)**       | **194**     | **57**     | **18**    | **104**    | **90**    |

- **Produzidas:** 41 aulas que estavam "em preparação" e 16 aulas novas do módulo 5 de cada curso básico (5 + 5 + 6). Todas seguem as 14 seções e têm comparação de implementações, objetivos com verbos da Taxonomia de Bloom e pelo menos duas referências.
- **Revisadas:** as 18 aulas básicas já publicadas. 12 não tinham comparação de implementações e foram complementadas (HTML 1.1, 1.2 e 1.3; CSS 1.1, 1.3 e 1.4; JavaScript 1.1, 1.2, 1.4, 1.5, 2.2 e 2.4). As 6 demais foram conferidas e não precisaram de mudança de conteúdo.
- Nenhuma aula foi removida, renomeada ou movida: o identificador da aula é a chave do progresso salvo.
- Os testes `lessons.data.spec.ts` garantem que todas as aulas dos cursos básicos estão publicadas e têm comparação.

### Módulos 5 criados

| Curso             | Módulo 5                           | Aulas                                                                                       |
| ----------------- | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| HTML Básico       | Formulários e páginas semânticas   | Formulários; tipos de campos; validação nativa; estrutura semântica; acessibilidade básica  |
| CSS Básico        | Layout e responsividade essenciais | Flexbox; Grid; design responsivo; media queries e mobile-first; organização e boas práticas |
| JavaScript Básico | Dados e interação com a página     | Arrays; objetos; DOM; eventos; validação de formulários; JSON e tratamento de erros         |

O currículo é **em espiral**: o básico apresenta o uso essencial, e o intermediário aprofunda (decisão registrada na auditoria, seção 4).

## 2. Exercícios e laboratório

|                                              | Antes | Agora |
| -------------------------------------------- | ----- | ----- |
| Exercícios na plataforma                     | 42    | 57    |
| Exercícios dos cursos básicos                | 25    | 40    |
| Exercícios de código (executados no sandbox) | 27    | 39    |

**Modalidades** (campo `modality` de cada exercício):

| Modalidade               | Plataforma | Cursos básicos |
| ------------------------ | ---------- | -------------- |
| Interpretação            | 18         | 13             |
| Completar                | 6          | 4              |
| Correção                 | 3          | 2              |
| Construção               | 21         | 16             |
| Problema contextualizado | 2          | 2              |
| Modificação              | 3          | 2              |
| Desafio integrador       | 4          | 1              |

As sete modalidades aparecem nos cursos básicos (verificado em teste).

**Feedback e pistas:**

- Cada critério não atendido mostra o que falhou, a dica e "Como investigar" (texto específico do critério ou, na falta dele, uma orientação por tipo de verificação).
- Quando a resposta não está correta, o retorno indica a aula a revisar, com link.
- As pistas ficam ocultas e são reveladas uma de cada vez, da mais geral para a mais específica. Todos os exercícios básicos têm pelo menos duas pistas (verificado em teste).
- A solução comentada passou a ser liberada após 3 tentativas (antes, 2) ou na conclusão.
- Não há correção por IA nem avaliação humana simulada.

**Segurança do laboratório (revisão):**

- O isolamento foi mantido: iframe com `sandbox="allow-scripts allow-forms"`, sem `allow-same-origin`.
- A proteção contra laços infinitos continua: 1000 ms por laço, Web Worker com tempo limite no ambiente `js` e tempo limite de 8 s por execução.
- Novidade: a pré-visualização passou a limitar as mensagens enviadas à página a 500, com um aviso único. Antes, um `setInterval` com `console.log` produzia mensagens sem fim, e a página principal continuava recebendo e processando cada uma. O laço infinito síncrono já era interrompido; o problema era a saída assíncrona sem limite.

O harness de validação executa a solução de cada exercício de código no sandbox real (deve passar) e o código inicial (deve falhar): 39 exercícios, 0 problemas.

## 3. Competências

Todas as competências dos cursos básicos com verificação automática têm exercício de evidência no mesmo módulo. A competência CSS m5.c3 ("organizar uma folha de estilos") ganhou o exercício "Organize o CSS sem mudar o resultado" (modificação), com critérios objetivos: variável declarada uma vez, sem id e sem `!important`, seções comentadas e resultado visual idêntico.

## 4. Projetos

Ver [PROJETOS.md](PROJETOS.md).

## 5. Referências

Ver [REFERENCIAS.md](REFERENCIAS.md) e o registro completo em [REFERENCIAS-VERIFICACAO.md](REFERENCIAS-VERIFICACAO.md). Verificação real em 08/12/2026: 292 de 297 endereços verificados e 5 pendentes por bloqueio de rede. Uma referência com domínio desviado (`getbem.com`) foi substituída, e 60 endereços antigos da MDN foram atualizados.

## 6. Revisão pedagógica

| Verificação                           | Como foi feita                                                                                                                                                                       | Resultado              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| Sequência dos conteúdos               | Matriz de produção; prática orientada e conhecimentos prévios de cada aula citam só aulas anteriores                                                                                 | Coerente               |
| Pré-requisitos respeitados            | Projeto "Página pessoal" passou do módulo 3 para o 4 (usava listas); "Cartão de perfil" do 3 para o 4 (usava box model); teste que impede projeto de exigir aula de módulo posterior | Corrigido e verificado |
| Objetivos mensuráveis                 | Teste de verbos de Bloom em todos os objetivos                                                                                                                                       | Aprovado               |
| Exercícios vinculados às aulas certas | Teste de aula e módulo de cada exercício; nenhum exercício básico em aula não publicada                                                                                              | Aprovado               |
| Exercícios avaliam o que foi ensinado | Revisão de cada exercício novo contra a aula de origem; critérios subjetivos retirados da correção automática                                                                        | Aprovado               |
| Progressão de dificuldade             | Projetos guiado → parcialmente guiado → independente; modalidades da interpretação ao desafio integrador                                                                             | Aprovado               |
| Metodologia da Etapa 8                | 14 seções, rubricas de três níveis, competências por evidência, autoavaliação para critérios subjetivos                                                                              | Preservada             |

### Acessibilidade

Auditoria automatizada com axe-core 4 (regras WCAG 2.0 A/AA e 2.1 AA) no build de produção, em 15 rotas (início, catálogo, página de curso, planos de ensino, aulas do módulo 5, projeto completo, projeto planejado, painel, metodologia, mapa curricular, perfil e configurações) e nos dois temas. A primeira execução encontrou 2 problemas no tema Monochrome: links dentro de texto (trilha de navegação do plano de ensino e da página de projeto, pré-requisitos no mapa curricular) que se distinguiam do texto só pela cor. Esses links passaram a ser sublinhados. Resultado final: 0 violações. A auditoria automatizada não substitui teste com leitor de tela, que não foi feito nesta etapa.

## 7. Pendências

1. **90 aulas dos cursos intermediários e avançados** continuam em preparação. Não fazem parte do escopo da Etapa 9, que priorizou a formação básica.
2. **Aulas do intermediário que retomam temas do básico** (Flexbox, Grid, formulários, DOM): quando produzidas, devem partir do que o módulo 5 do básico já ensinou, sem repetir.
3. **12 projetos dos cursos intermediários e avançados** continuam apenas planejados (objetivo, requisitos, entregas e rubrica). A página de cada um informa "Enunciado em preparação".
4. **5 referências pendentes de verificação** (lista em REFERENCIAS.md), inacessíveis a partir do ambiente.
5. **Avaliação de projetos por outra pessoa** (professor ou colega) não existe: depende de backend e contas, fora do escopo. Hoje o andamento é autodeclarado e registrado apenas no navegador.
6. **Exercícios dos cursos intermediários e avançados** receberam modalidade, mas não pistas progressivas adicionais (vários têm só uma pista).
