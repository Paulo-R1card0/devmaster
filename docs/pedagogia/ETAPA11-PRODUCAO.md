# Etapa 11: produção da formação avançada

Este é o documento de fechamento da Etapa 11. A auditoria inicial está em [ETAPA11-AUDITORIA.md](ETAPA11-AUDITORIA.md). A matriz aula por aula, com a situação de produção, está em [ETAPA11-MATRIZ-PRODUCAO.md](ETAPA11-MATRIZ-PRODUCAO.md).

Este documento é preenchido a cada super etapa. Em 09/12/2026, as seções das super etapas 2 (produção acadêmica avançada) e 3 (exercícios) estão completas. As super etapas 4 e 5 (projetos e revisão final) ainda não começaram e dependem de autorização explícita.

## 1. Aulas (super etapa 2)

| Curso               | Aulas antes       | Aulas agora | Produzidas | Revisadas | Publicadas | Pendentes |
| ------------------- | ----------------- | ----------- | ---------- | --------- | ---------- | --------- |
| JavaScript Avançado | 20 (5 publicadas) | 24          | 19         | 5         | 24         | 0         |
| HTML Avançado       | 20 (5 publicadas) | 24          | 19         | 5         | 24         | 0         |
| CSS Avançado        | 19 (4 publicadas) | 23          | 19         | 4         | 23         | 0         |
| **Avançados**       | **59 (14)**       | **71**      | **57**     | **14**    | **71**     | **0**     |
| Básicos (Etapa 9)   | 75 (75)           | 75          | 0          | 0         | 75         | 0         |
| Intermediários (10) | 72 (72)           | 72          | 0          | 0         | 72         | 0         |
| **Plataforma**      | **206 (161)**     | **218**     | **57**     | **14**    | **218**    | **0**     |

- **Produzidas:** foram 57 aulas.
  - 45 estavam "em preparação", nos módulos 2 a 4 de cada curso.
  - 12 são novas, do módulo 5 de cada curso: 4 em cada um.
- **Revisadas:** as 14 aulas avançadas que já estavam publicadas (módulo 1 de cada curso). Detalhes na seção 2.
- **Padrão:** todas as 71 aulas seguem as 14 seções do modelo (`MODELOS.md`):
  - têm comparação de implementações na ordem inadequada → correta → melhor;
  - têm objetivos com verbos de Bloom aceitos, com pelo menos um objetivo em analisar, avaliar ou criar;
  - têm tempo estimado de 75 minutos;
  - citam em "Conhecimentos prévios" as aulas ou módulos de que partem;
  - têm pelo menos duas referências conferidas por acesso real.
- **Volume:** cerca de 103 mil palavras de conteúdo nas 71 aulas: JavaScript cerca de 35,6 mil, HTML cerca de 34,8 mil e CSS cerca de 32,6 mil. A média é de 1.450 palavras por aula, sem contar o código.
- **Identificadores:** nenhuma aula, curso ou exercício existente foi removido, renomeado ou movido, porque o identificador da aula (o `slugify` do título) é a chave do progresso salvo. Os módulos 5 ocupam a posição seguinte aos existentes.
- **Testes de dados:** os três cursos avançados entraram em `COMPLETE_COURSES` (`lessons.data.spec.ts`). Os testes passaram a exigir:
  - todas as aulas publicadas;
  - as 14 seções;
  - uma comparação em cada aula.

### Módulos 5 criados

| Curso               | Módulo 5                                    | Aulas                                                                                                                                      |
| ------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| JavaScript Avançado | Estruturas de dados, desempenho e segurança | `Map`, `Set` e o protocolo de iteração; Web Workers e tarefas longas; segurança no front-end (dados não confiáveis e `postMessage`); JSDoc |
| HTML Avançado       | Robustez, segurança e internacionalização   | CSP e SRI; idioma, direção e conteúdo bidirecional; aprimoramento progressivo; controles de formulário com `ElementInternals`              |
| CSS Avançado        | Compatibilidade, robustez e desempenho      | `@supports` e Baseline; cores forçadas e alto contraste; `contain`, `content-visibility` e CSS crítico; estilos para impressão             |

Para cada módulo 5 foram atualizados:

- o catálogo (`*.data.ts`), com o módulo, a descrição, os objetivos e um objetivo de curso;
- o registro acadêmico (`*.academic.ts`), com:
  - ementa estendida;
  - um objetivo específico no nível avaliar;
  - habilidades;
  - o registro do módulo, com as competências `<curso>.m5.c1` e `<curso>.m5.c2`, os pré-requisitos, a consolidação e os critérios de domínio;
- o índice de publicação (`published-lessons.ts`).

## 2. Revisão das 14 aulas publicadas

| Curso      | Aulas   | Principais mudanças                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JavaScript | 1.1–1.5 | <ul><li>Comparação nas cinco aulas.</li><li>Conhecimentos prévios ligados às aulas básicas e intermediárias.</li><li>Closures reorientada para o mecanismo, sem repetir o JavaScript Intermediário 5.1.</li><li>Corrigidos dois resultados de ponto flutuante (`bind` com taxa decimal) que não batiam com a execução real.</li></ul>                                                                                                                                        |
| HTML       | 1.1–1.5 | <ul><li>Atualização para a WCAG 2.2, com técnicas e falhas documentadas.</li><li>Comparação em todas as aulas.</li><li>Auditoria organizada pela metodologia WCAG-EM.</li></ul>                                                                                                                                                                                                                                                                                              |
| CSS        | 1.1–1.4 | <ul><li>1.1 ganhou `@property`, com exemplo no laboratório (propriedade registrada interpolando e propriedade comum saltando).</li><li>1.2 ganhou a comparação do título fluido (falha F94 → `rem` com media query → `clamp` com `rem` e `vw`).</li><li>1.3 corrigiu a descrição dos tokens do próprio DevMaster (nomes Sass que apontam para `var(--dm-*)`).</li><li>1.4 ganhou `light-dark()` e `color-scheme`.</li><li>Objetivos em níveis superiores de Bloom.</li></ul> |

## 3. Laboratório e ambiente de estudo

Nenhuma proteção do laboratório foi afrouxada. Continuam iguais:

- a CSP do documento (`default-src 'none'`, `connect-src 'none'`, `frame-src 'none'`, `form-action 'none'`, sem `unsafe-eval`);
- os atributos `sandbox="allow-scripts allow-forms"`;
- a origem opaca;
- o bloqueio de `parent`, `top`, cookies e armazenamento real.

As mudanças foram:

- **Formulários `method="dialog"`** (commit `f2c1549`):
  - O interceptador de envio cancelava também esses formulários, que não fazem requisição: apenas fecham o `<dialog>` e gravam o `returnValue`. Agora eles seguem o comportamento nativo. Isso é necessário para a aula de `dialog` do HTML Avançado.
  - Envios comuns continuam simulados.
  - Conferido no laboratório real: o diálogo fecha com `returnValue=ok`, e um formulário comum continua gerando o aviso de envio simulado.
- **Console do laboratório** (commit `ab014ad`): `console.assert`, `console.table`, `console.group` e `console.groupCollapsed` iam só para o console nativo do iframe. Agora aparecem no painel:
  - asserção falsa vira erro: "Falha na asserção: …";
  - grupos recuam as linhas até `groupEnd`;
  - `console.table` gera uma tabela de texto.

  Isso corrige também duas aulas do JavaScript Básico (4.5, depuração, e 5.2, objetos), que já ensinavam `console.table`. Arrays e objetos continuam em JSON, porque aulas e exercícios citam esse formato. Conferido no laboratório real e no painel do build de produção.

- **Índice de publicação como referência** (commit `7402784`):
  - `LessonService.getLessonContent` consulta o índice de aulas publicadas antes do conteúdo.
  - Com as 218 aulas publicadas, não existe mais aula real "em preparação". Os testes desse estado usam `PARTIAL_PUBLICATION` (`partial-publication.testing.ts`), que simula o HTML Avançado só com o módulo 1 publicado, pela mesma fonte injetável que o progresso consulta.
- **Aviso de disponibilidade na página do curso** (commit `3c2178c`): o aviso dizia "24 de 24 aulas … As demais aulas … estão em preparação" em cursos completos. Agora informa que todas as aulas estão disponíveis, e o texto de publicação parcial foi mantido e testado.

### Práticas feitas fora do laboratório

Quando a proteção do laboratório impede a prática, a aula diz isso e oferece uma alternativa no computador do estudante, sem mudar o laboratório:

| Aula                                          | Motivo                                                   | Alternativa oferecida                                                                             |
| --------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| JavaScript 3.1 e 3.3 (módulos ES, npm)        | O laboratório não carrega arquivos relativos nem pacotes | VS Code e servidor local; projeto da biblioteca com npm                                           |
| JavaScript 4.3 e 4.4 (testes automatizados)   | Vitest precisa de Node e npm                             | Executor mínimo de testes construído no laboratório (4.3) e Vitest no ambiente local (4.4)        |
| JavaScript 5.4 (JSDoc)                        | A verificação de tipos acontece no editor                | Contratos verificados no VS Code com `// @ts-check`                                               |
| HTML 2.4 e 2.5 (dicas de recurso, Lighthouse) | O laboratório não acessa a rede                          | DevTools com uma página real ou um projeto servido localmente                                     |
| HTML 5.1 (CSP)                                | A política vem do próprio laboratório                    | A política do laboratório é o estudo de caso: `eval` lança `EvalError` e gera violação conferível |
| CSS 2.3 (organização de arquivos)             | Um único arquivo de CSS; folhas externas são bloqueadas  | Reorganização de um projeto no computador                                                         |
| CSS 3.3 e 3.4 (painel Performance)            | O painel de desempenho é do DevTools                     | Exemplo medido no laboratório e confirmação no painel Performance                                 |
| CSS 5.2 (cores forçadas)                      | O modo é configuração do sistema ou do DevTools          | Emulação de `forced-colors` no painel Rendering; leitura das cores do sistema no laboratório      |
| CSS 5.4 (impressão)                           | O laboratório não abre a caixa de impressão              | Prévia trocando `media` no laboratório, depois visualização de impressão e emulação no DevTools   |

## 4. Validação dos exemplos

- Os exemplos executáveis das 71 aulas rodaram no laboratório real, com o mesmo documento, a mesma CSP e o mesmo iframe da plataforma, montados a partir de `buildSandboxDocument`. As interações foram simuladas quando a aula pede clique ou tecla.
- Os resultados citados no texto das aulas foram comparados com a saída real. Quando não batiam, o texto foi corrigido. Exemplos:
  - na aula 3.3 de CSS, a medição passou a dizer "entre 4 e 5 ms";
  - na aula 5.3 de CSS, `content-visibility` passou a ser descrito como "entre 5 e 15 ms" contra 95 a 150 ms;
  - na aula 2.1 de CSS, `!important` passou a ser contado no texto da regra, porque as propriedades abreviadas se expandem;
  - na aula 4.1 de CSS, os valores de coluna foram corrigidos para `192px 416px`.
- Algumas afirmações não puderam ser confirmadas por execução nem por documentação. Elas foram reescritas para o que foi verificado:
  - o efeito de `will-change` sobre camadas;
  - o anúncio de `aria-valuetext` em `ElementInternals`. A árvore de acessibilidade confirmou o papel, o nome e os limites; o restante cita a MDN.
- Os trechos que não são exemplos completos não rodam isolados: são partes de comparações ou de código que dependem de elementos da própria aula. Eles foram conferidos por leitura e pelo Prettier.

## 5. Referências

Todas as referências das aulas avançadas foram conferidas por requisição HTTP real em **09/12/2026**:

| Curso               | Endereços | Com problema |
| ------------------- | --------- | ------------ |
| JavaScript Avançado | 64        | 0            |
| HTML Avançado       | 88        | 0            |
| CSS Avançado        | 73        | 0            |
| **Total**           | **225**   | **0**        |

Alguns endereços não foram usados. Nenhum deles é citado como fonte nas aulas:

- **Bloqueados pelo proxy do ambiente** (não verificáveis): en.bem.info, blogs.windows.com, webstatus.dev, páginas do repositório web-features no GitHub e www.gov.uk.
  - Para a GOV.UK, a aula de aprimoramento progressivo usa a página da MDN sobre `<noscript>`.
  - O Baseline foi consultado no pacote `web-features` 3.49.0 publicado no npm, o mesmo que alimenta o Baseline (seção 6).
- **Endereços que responderam 404:**
  - web.dev/learn/css/cascade;
  - web.dev/articles/css-has;
  - um artigo do web.dev sobre container queries estáveis;
  - o artigo "avoid-chaining-critical-requests".

  Foram substituídos pelas páginas da MDN e da especificação correspondentes.

- **Pendências herdadas** (Etapa 10, item H2 da matriz): planalto.gov.br, csszengarden.com, css-tricks.com, owasp.org e inclusive-components.design continuam com "verificação pendente". Elas não são usadas nas aulas avançadas e serão tentadas de novo na SE5.

## 6. Suporte de navegadores (Baseline)

As afirmações de suporte das aulas de CSS foram feitas com o pacote `web-features` 3.49.0 (dados do Baseline), consultado em 09/12/2026. As definições foram conferidas em web.dev/baseline:

- **recentemente disponível:** o recurso funciona nas versões atuais dos navegadores principais;
- **amplamente disponível:** isso vale há 30 meses.

| Situação                    | Recursos (data em que alcançaram a situação)                                                                                                                                                                                                                                                                                                   |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Amplamente disponível       | `@supports`; `:is()`/`:where()` (07/2023); camadas de cascata (09/2024); `contain` (09/2024); `prefers-contrast` (11/2024); `forced-colors` e `forced-color-adjust` (03/2025); container queries e unidades `cq*` (08/2025); `:has()` (06/2026); aninhamento (06/2026); `linear()` (06/2026); `light-dark()` (11/2026); `break-*` de paginação |
| Recentemente disponível     | `@property` (07/2024); `@page` com `size` (12/2024); `print-color-adjust` (05/2025); `content-visibility` (09/2025)                                                                                                                                                                                                                            |
| Fora do Baseline (limitado) | `widows`/`orphans`; `interpolate-size`. As aulas os apresentam como aprimoramento opcional, com recuo                                                                                                                                                                                                                                          |

Nas aulas de HTML, as datas citadas (por exemplo, `name` em `<details>`, de setembro de 2024) vieram da mesma consulta.

## 7. Verificação final da SE2

| Verificação                                                      | Resultado                                                                  |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Testes unitários (`ng test`)                                     | 475 de 475, em 44 arquivos                                                 |
| Tipos (`tsc`) e formatação (Prettier)                            | Sem erros                                                                  |
| Build de produção                                                | Sem erros; pacote inicial de 389,41 kB (104,71 kB transferidos)            |
| Smoke das 71 aulas avançadas no build                            | Todas com conteúdo, nenhuma "em preparação", sem erros no console          |
| Padrão das aulas (14 seções, comparação, Bloom, 75 min, prévios) | 71 de 71                                                                   |
| Referências                                                      | 225 de 225 com HTTP 200                                                    |
| E2E no build de produção                                         | e2e3 62, e2e4 64, e2e5 53, e2e6 57, e2e7 47, e2e8 52 e e2e9 33, sem falhas |

Atualizações das suítes E2E, que ficam fora do repositório (pendência H3), preservando a intenção de cada verificação:

- **Contagens:** 218 aulas cadastradas e 218 publicadas (antes 206 e 161). Os planos de ensino dos avançados agora têm 5 módulos.
- **Aula em preparação:** não existe mais nos dados reais.
  - A passagem entre módulos continua verificada no HTML Avançado (1.5 → 2.1), agora com conteúdo.
  - A página de exercícios dessa aula deixou de mostrar o aviso.
  - A aula oferece conclusão.
  - O estado "em preparação" em si fica coberto pelos testes unitários com `PARTIAL_PUBLICATION`.
- **Segurança do sandbox (e2e5):** 53 de 53, sem nenhuma verificação alterada.

## 8. Exercícios (super etapa 3)

### Quantidades

67 exercícios avançados novos, um por aula que ainda não tinha exercício, mais os 6 intermediários da pendência H1.

| Curso               | Existentes | Novos  | Total  | Aulas cobertas |
| ------------------- | ---------- | ------ | ------ | -------------- |
| HTML Avançado       | 2          | 22     | 24     | 24 de 24       |
| CSS Avançado        | 1          | 23     | 24     | 23 de 23       |
| JavaScript Avançado | 2          | 22     | 24     | 24 de 24       |
| **Total**           | **5**      | **67** | **72** | **71 de 71**   |

Modalidades dos 67 novos: interpretação 17, construção 11, correção 11, problema 11, modificação 8, completar 6 e integrador 3. Cada curso avançado cobre as sete modalidades, e cada um tem um desafio integrador no módulo 5.

- **Pistas progressivas:** todo exercício avançado tem pelo menos duas pistas distintas, além da pista de cada critério. Quatro exercícios antigos ganharam pistas para atender à regra: `html-avancado-botao-acessivel` e `html-avancado-primeira-regra-aria` (HTML), `css-avancado-variaveis-e-escopo` (CSS) e `javascript-avancado-valor-do-this` (JavaScript).
- **Evidência:** todas as 31 competências avançadas (11 de HTML, 10 de CSS e 10 de JavaScript, incluindo as do módulo 5) têm exercícios como evidência, e cada módulo tem exercícios de consolidação.
- **Testes de dados:** os avançados entraram nas exigências já aplicadas aos básicos e intermediários: sete modalidades por curso e duas pistas por exercício. Dois testes novos:
  - evidência para toda competência intermediária e avançada;
  - pelo menos um exercício por aula intermediária e avançada.

### H1: aulas intermediárias sem exercício

Commit separado (`6efb9cb`), com evidência nas competências correspondentes:

| Aula                         | Exercício                                    | Modalidade    |
| ---------------------------- | -------------------------------------------- | ------------- |
| HTML Intermediário 1.5       | `html-intermediario-planejar-estrutura`      | Problema      |
| HTML Intermediário 3.2       | `html-intermediario-audio-com-fontes`        | Correção      |
| HTML Intermediário 4.2       | `html-intermediario-titulo-e-descricao`      | Interpretação |
| HTML Intermediário 4.4       | `html-intermediario-icones-do-site`          | Completar     |
| JavaScript Intermediário 1.2 | `javascript-intermediario-parar-no-primeiro` | Modificação   |
| JavaScript Intermediário 2.3 | `javascript-intermediario-texto-seguro`      | Correção      |

### Validação no sandbox real

Cada exercício de código foi executado no runtime do laboratório, compilado a partir do código-fonte do sandbox e rodando no Chromium, com duas condições: a solução é aprovada em todos os critérios, sem erros; o código inicial é reprovado. Na rodada final, foram 131 exercícios de código da plataforma, sem nenhum problema.

As respostas dos exercícios de interpretação que dependem do comportamento do navegador ou do JavaScript foram conferidas antes de escritas:

- No Chromium: precedência do nome acessível; `var()` com valor inválido no momento do cálculo; `!important` entre camadas; especificidade de `:is()` e `:where()`; `@import` depois de uma regra.
- No Node.js: zona morta temporal; busca na cadeia de protótipos; erros de importação e de dependência circular; o cálculo do frete.

### Correções feitas durante a SE3

- **Runtime do laboratório (`14e9be7`):** a avaliação em um Worker passou a esperar 80 ms antes de conferir o console, como já acontecia no modo DOM. Sem isso, mensagens escritas depois de um `await` não eram vistas. Os 97 exercícios de código existentes foram verificados de novo, sem regressão.
- **Aula HTML Avançado 2.5:** o CLS de 0,24 estava classificado como "ruim". Pela referência do web.dev, consultada no site, ruim é acima de 0,25. O texto passou a dizer "a melhorar".
- **Aula CSS Avançado 2.5 (reset):** o exemplo `:where(*, *::before, *::after)` não funciona, porque pseudoelementos não são aceitos dentro de `:where()`. Confirmado no Chromium: o seletor vira só `:where(*)`, e os pseudoelementos ficam com `content-box`. A aula passou a usar `:where(*), :where(*)::before, :where(*)::after` e explica a especificidade (0,0,1) dessa parte.

### Limitações do avaliador e alternativas

- **Foco:** o iframe de avaliação fica oculto, e nele `focus()` não move o foco. Os critérios de foco conferem o elemento que recebe `focus()` ou o foco inicial declarado (`autofocus` ou primeiro controle do diálogo). Na prévia visível, o foco funciona normalmente.
- **Fechamento do `<dialog>`:** no iframe oculto, o Chromium fecha o diálogo e grava o `returnValue` com `form method="dialog"`, mas não entrega o evento `close`. Com `dialog.close()` o evento chega. Se o evento não vier em 100 ms, a verificação o reproduz. O isolamento do sandbox não foi alterado.
- **Media features (`forced-colors`, `prefers-color-scheme`, `prefers-reduced-motion`, `print`):** o laboratório não as emula. Os critérios conferem as regras pelo CSSOM, e os enunciados indicam o painel Rendering do DevTools para ver o resultado.

### Verificação final da SE3

| Verificação                               | Resultado                                                                  |
| ----------------------------------------- | -------------------------------------------------------------------------- |
| Testes unitários (`ng test`)              | 478 de 478, em 44 arquivos                                                 |
| Tipos (`tsc`) e formatação (Prettier)     | Sem erros                                                                  |
| Exercícios de código no sandbox (`exrun`) | 131 de 131: a solução é aprovada e o código inicial é reprovado            |
| Build de produção                         | Sem erros; pacote inicial de 389,41 kB (104,72 kB transferidos)            |
| Smoke das 71 aulas avançadas no build     | Sem problemas nem erros                                                    |
| E2E no build de produção                  | e2e3 62, e2e4 64, e2e5 53, e2e6 57, e2e7 47, e2e8 52 e e2e9 33, sem falhas |

Os exercícios ficam no carregamento sob demanda de cada curso; por isso o pacote inicial ficou igual (389,41 kB), com 0,01 kB a mais transferido.

## 9. Pendências e próximos passos

- **SE4 (projetos):** enunciados completos dos 6 projetos avançados. Não foi iniciada e aguarda autorização explícita.
- **SE5 (revisão final):**
  - nova tentativa nas referências pendentes;
  - acessibilidade com axe nas páginas das aulas e dos exercícios avançados;
  - migração das suítes E2E e do `exrun` para o repositório (H3);
  - relatório final da etapa.
