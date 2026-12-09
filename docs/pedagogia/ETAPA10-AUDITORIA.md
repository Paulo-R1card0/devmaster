# Etapa 10: auditoria da formação intermediária

Auditoria feita no início da Etapa 10 sobre os dados do repositório: currículo (`src/app/core/data/courses/`), planos de ensino (`src/app/core/data/academic/`), conteúdo das aulas (`src/app/core/data/lessons/`) e exercícios (`src/app/core/data/exercises/`). Os números foram extraídos por script a partir desses arquivos, e não copiados de relatórios anteriores. A matriz aula por aula está em [MATRIZ-PRODUCAO-INTERMEDIARIO.md](MATRIZ-PRODUCAO-INTERMEDIARIO.md).

## 1. Estado verificado

- Branch `main`, sem alterações locais, último commit `70700bb`, igual ao remoto (`git ls-remote`).
- Plataforma: 194 aulas cadastradas, 104 publicadas. Os três cursos básicos estão completos (75 aulas).
- Cursos intermediários: 60 aulas cadastradas, **15 publicadas** (só o módulo 1 de cada curso, produzido na Etapa 8) e 45 em preparação.

| Curso                    | Módulos | Aulas  | Publicadas | Em preparação | Exercícios | Projetos com enunciado |
| ------------------------ | ------- | ------ | ---------- | ------------- | ---------- | ---------------------- |
| HTML Intermediário       | 4       | 21     | 5          | 16            | 4          | 0 de 2                 |
| CSS Intermediário        | 4       | 19     | 5          | 14            | 6          | 0 de 2                 |
| JavaScript Intermediário | 4       | 20     | 5          | 15            | 2          | 0 de 2                 |
| **Total**                | **12**  | **60** | **15**     | **45**        | **12**     | **0 de 6**             |

## 2. Auditoria curricular

### 2.1 HTML Intermediário

- **Módulos:** HTML semântico (publicado); Formulários e validação nativa; Áudio, vídeo e incorporações; Metadados e SEO básico.
- **Objetivos e competências:** coerentes com o nível nos módulos 3 e 4, que não têm correspondente no básico. As competências dos módulos 3 e 4 não têm nenhum exercício de evidência.
- **Pré-requisitos:** o curso exige o HTML Básico. Depois da Etapa 9, o módulo 5 do básico passou a ensinar formulários (5.1 a 5.3) e estrutura semântica (5.4).
- **Exercícios:** 4. Um deles (`html-intermediario-validacao-nativa`) está ligado à aula 2.6, que não está publicada: o aluno faz o exercício sem a aula correspondente. Os exercícios de interpretação e de completar não têm pistas.
- **Projetos:** Formulário de cadastro (fim do módulo 2) e Estrutura de um site institucional (fim do módulo 4), só planejados.
- **Referências:** as 15 referências das aulas publicadas foram verificadas na Etapa 9.

### 2.2 CSS Intermediário

- **Módulos:** Flexbox (publicado); CSS Grid; Design responsivo e media queries; Transições e transformações.
- **Objetivos:** os das aulas 1.1 e 1.2 ("Criar um contêiner flexível com `display: flex`", "Permitir a quebra de linha com `flex-wrap`") são os mesmos do CSS Básico 5.1. Os módulos 2 e 3 planejados repetem o CSS Básico 5.2 (fr, `repeat`, `auto-fit`, `minmax`, `span`), 5.3 (viewport, medidas fluidas, imagens flexíveis) e 5.4 (min-width, mobile-first, `prefers-reduced-motion`).
- **Competências sem evidência:** módulos 3 e 4.
- **Exercícios:** 6, dois deles ligados a aulas não publicadas (2.1 e 2.4). Três não têm pistas.
- **Projetos:** Interface com Grid e Flexbox (módulo 2) e Layout responsivo (módulo 3), só planejados.

### 2.3 JavaScript Intermediário

- **Módulos:** Arrays e objetos (publicado); Manipulação do DOM; Eventos e persistência local; Promises, async/await e fetch.
- **Sobreposição com o JavaScript Básico** (a maior dos três cursos). O módulo 5 do básico já ensina:
  - arrays com `push`, `pop`, `splice`, `for...of` e `includes` (5.1), que repetem a aula 1.1 e boa parte da 1.2;
  - objetos e listas de objetos (5.2), que repetem parte da 1.4;
  - DOM, `querySelector`, `textContent` x `innerHTML` e criação de elementos (5.3), que repetem os temas planejados para o módulo 2;
  - eventos, objeto do evento, `preventDefault` e **delegação** (5.4), temas planejados para as aulas 3.1 e 3.4;
  - validação com `checkValidity` e `setCustomValidity` (5.5), tema da aula 3.3;
  - JSON, `localStorage` e `try...catch` (5.6), tema da aula 3.5.
- **Competências sem evidência:** m1.c2 (objetos), m2.c1 e todos os módulos 3 e 4.
- **Exercícios:** apenas 2, um deles ligado a aula não publicada (2.5).
- **Projetos:** Lista de tarefas (módulo 3) e Aplicação com consumo de API (módulo 4), só planejados.

## 3. Lacunas

### 3.1 Conteúdos ausentes

Comparação entre os temas pedidos para a formação intermediária e o currículo:

| Tema                                            | Situação                                                                 | Decisão                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------- |
| Organização de documentos extensos (HTML)       | Ausente                                                                  | Nova aula HTML 5.1                                         |
| Integração do HTML com CSS e JavaScript         | Ausente (ganchos com classes e `data-*`, `defer`/`async`)                | Novas aulas HTML 5.2 e 5.3                                 |
| Manutenção de HTML                              | Ausente                                                                  | Nova aula HTML 5.4                                         |
| Custom properties aplicadas a componentes       | Básico 5.5 introduz; avançado 1 trata tokens e temas                     | Nova aula CSS 5.1 (variações de componentes)               |
| Pseudo-classes de formulário e pseudo-elementos | Básico 2.3 introduz estados e `::before`                                 | Nova aula CSS 5.2                                          |
| Reutilização e manutenção de estilos            | Básico 5.5 introduz; avançado 2 trata BEM e `@layer`                     | Novas aulas CSS 5.3 e 5.4                                  |
| Escopo e closures                               | Básico 4.3 (escopo); avançado 1 (contexto de execução, closures a fundo) | Nova aula JS 5.1, limitada ao uso de closures na interface |
| Organização de aplicações                       | Ausente                                                                  | Nova aula JS 5.2                                           |
| Validação de dados externos                     | Básico 5.5 valida formulários; dados de API e armazenamento não          | Nova aula JS 5.3                                           |
| Depuração de aplicações                         | Básico 4.5 (console e pontos de interrupção); rede e armazenamento não   | Nova aula JS 5.4                                           |
| HTTP: métodos, status e cabeçalhos              | Lacuna registrada na Etapa 8 (`CURRICULUM_GAPS`)                         | Incluído na aula JS 4.4                                    |

Cada curso ganha **um módulo 5** de quatro aulas. É o mínimo que cobre as lacunas sem diluir o conteúdo em aulas existentes, cujos títulos e identificadores já estão definidos.

Temas pedidos que **não** entram no intermediário, por pertencerem ao avançado já planejado:

- `@keyframes`, que é a aula 3.1 do CSS Avançado. O intermediário trata o movimento com transições.
- Módulos ES (`import`/`export`), que são a aula 3.1 do JavaScript Avançado. Além disso, o laboratório tem um único arquivo JavaScript. A aula JS 5.2 organiza a aplicação por responsabilidades e aponta o próximo passo.
- `details`, `dialog`, ARIA a fundo, `:has()`, `:is()`, `@layer` e BEM completo, todos tratados nos cursos avançados.

### 3.2 Conteúdos repetidos

Repetições entre o básico (produzido na Etapa 9) e o intermediário: CSS 1.1 e 1.2; JavaScript 1.1, 1.2 e 1.4 (publicadas); e os temas planejados para HTML 2.x, CSS 2.1, 2.4, 3.1, 3.2 e 4.4 e JavaScript 2.x e 3.x.

Decisão: **currículo em espiral**, como registrado na Etapa 9. Os títulos e identificadores das aulas são mantidos, porque o identificador é a chave do progresso salvo. O conteúdo intermediário:

- parte do que o básico ensinou, citando a aula correspondente em "Conhecimentos prévios";
- não reapresenta a sintaxe já vista, ou a revisa em no máximo um parágrafo;
- aprofunda o tema com decisões, casos difíceis, erros e investigação.

Exemplos:

- HTML 2.1 trata a codificação dos dados enviados e a aba Rede, e não o que é `method`.
- CSS 2.4 trata a diferença entre `auto-fit` e `auto-fill` e o transbordamento de `minmax`, e não o que é `repeat`.
- JavaScript 3.4 trata captura, borbulhamento, `closest` e `data-action`, e não o que é delegação.

### 3.3 Aulas que precisam de revisão

As 15 aulas publicadas do módulo 1, pelos seguintes motivos:

- Foram escritas antes do módulo 5 do básico e não citam as aulas básicas que agora as precedem.
- 12 delas não têm comparação de implementações; só HTML 1.1, CSS 1.3 e JavaScript 1.1 têm.
- CSS 1.1 e 1.2 e JavaScript 1.1 e 1.2 têm objetivos iguais aos do básico e precisam ser reorientados.

### 3.4 Exercícios sem correspondência pedagógica

- 4 exercícios ligados a aulas não publicadas: HTML `validacao-nativa` (2.6), CSS `galeria-grid` (2.1) e `grid-automatico-verdadeiro-ou-falso` (2.4) e JavaScript `renderizar-tarefas` (2.5). Eles se resolvem com a publicação dessas aulas.
- 7 dos 12 exercícios intermediários têm menos de duas pistas, enquanto todos os 40 exercícios básicos têm pelo menos duas: a experiência intermediária é inferior à básica.

### 3.5 Competências sem evidência prática

| Curso      | Competências sem exercício de evidência  |
| ---------- | ---------------------------------------- |
| HTML       | m3.c1, m3.c2, m4.c1, m4.c2               |
| CSS        | m3.c1, m3.c2, m4.c1, m4.c2               |
| JavaScript | m1.c2, m2.c1, m3.c1, m3.c2, m4.c1, m4.c2 |

### 3.6 Projetos

- Nenhum dos 6 projetos tem enunciado. São dois por curso, sem os três níveis de autonomia adotados nos básicos.
- **Duplicidade:** "Lista de tarefas" (JavaScript Intermediário) tem os mesmos requisitos da "Lista de compras interativa" (JavaScript Básico, Etapa 9): adicionar, marcar, remover, salvar no `localStorage` e tratar dados corrompidos.
- **Dependência de conteúdo não ensinado:** o requisito "transições que respeitam `prefers-reduced-motion`" do "Layout responsivo" (fim do módulo 3) depende do módulo 4.

### 3.7 Referências

As referências das 15 aulas publicadas foram verificadas na Etapa 9 (08/12/2026). As aulas novas terão referências verificadas por acesso real durante a produção (Super Etapa 5).

### 3.8 Laboratório

Dois limites do laboratório afetam diretamente os conteúdos intermediários. Ambos foram verificados no navegador:

1. **Sem rede.** A política de segurança do sandbox bloqueia `fetch` (`connect-src 'none'`). As aulas de fetch não podem ser praticadas no laboratório.
2. **Sem armazenamento.** Em um iframe sem `allow-same-origin`, `localStorage` lança `SecurityError: ... The document is sandboxed and lacks the 'allow-same-origin' flag`. É um problema **preexistente**: a prática da aula 5.6 do JavaScript Básico já pede persistência e não funciona no laboratório.

Decisão: não relaxar o isolamento. O runtime do sandbox vai oferecer:

- uma **API simulada** em um domínio reservado (`api.devmaster.example`, reservado pela RFC 2606), com dados fixos, atrasos e erros controláveis;
- um **armazenamento local simulado**, que só existe dentro do sandbox.

Nenhum dos dois acessa a rede ou os dados da aplicação.

## 4. Sequência curricular definida

| Curso                    | Módulo 1 (revisão) | Módulo 2                | Módulo 3                     | Módulo 4                      | Módulo 5 (novo)                                       |
| ------------------------ | ------------------ | ----------------------- | ---------------------------- | ----------------------------- | ----------------------------------------------------- |
| HTML Intermediário       | HTML semântico     | Formulários e validação | Áudio, vídeo e incorporações | Metadados e SEO               | Documentos extensos e integração com CSS e JavaScript |
| CSS Intermediário        | Flexbox            | CSS Grid                | Design responsivo            | Transições e transformações   | Estilos reutilizáveis e manutenção                    |
| JavaScript Intermediário | Arrays e objetos   | DOM                     | Eventos e persistência       | Promises, async/await e fetch | Organização e qualidade de aplicações                 |

Totais planejados: 72 aulas. São 15 a revisar, 45 a produzir e 12 novas (4 por curso). Não há outro acréscimo de aulas.

Pré-requisitos entre cursos (mantidos):

- O CSS Intermediário exige o CSS Básico e o HTML Intermediário módulo 1.
- O JavaScript Intermediário exige o JavaScript Básico e o CSS Básico.

## 5. Projetos planejados

Três projetos por curso, nos três níveis de autonomia.

| Curso      | Guiado                                                             | Parcialmente guiado                     | Independente (módulo 5)                                   |
| ---------- | ------------------------------------------------------------------ | --------------------------------------- | --------------------------------------------------------- |
| HTML       | Formulário de cadastro (m2)                                        | Estrutura de um site institucional (m4) | Portal informativo acessível (novo)                       |
| CSS        | Interface com Grid e Flexbox (m2)                                  | Layout responsivo (m4, antes m3)        | Catálogo de produtos com componentes reutilizáveis (novo) |
| JavaScript | Catálogo interativo com filtros (m3), substitui "Lista de tarefas" | Aplicação com consumo de API (m4)       | Planejador de estudos com importação e exportação (novo)  |

- **"Lista de tarefas" → "Catálogo interativo com filtros".** A troca elimina a duplicidade com o básico. O identificador muda porque o projeto nunca teve enunciado nem página que permitisse iniciá-lo, então não há progresso salvo a preservar.
- **"Layout responsivo" passa para o fim do módulo 4**, onde as transições e `prefers-reduced-motion` já foram ensinados.
