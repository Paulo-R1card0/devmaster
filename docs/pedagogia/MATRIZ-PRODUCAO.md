# Matriz de produção — formação básica (Etapa 9)

Registrada antes da produção, em 07/12/2026. A coluna "Situação" mostra o estado no início da etapa. O resultado final está em [ETAPA9-PRODUCAO.md](ETAPA9-PRODUCAO.md): todas as linhas foram executadas (75 aulas básicas publicadas, 9 projetos completos).

A matriz da formação intermediária (Etapa 10) está em [MATRIZ-PRODUCAO-INTERMEDIARIO.md](MATRIZ-PRODUCAO-INTERMEDIARIO.md).

Legendas:

- **Situação:** P = publicada; S = sem conteúdo (em preparação); N = aula nova, criada nesta etapa.
- **Trabalho:** Rev = revisar e complementar (comparação, profundidade); Prod = produzir com as 14 seções; Novo = criar a aula e seu plano.
- **Competências:** o código `mN.cK` se refere às competências do plano de ensino do curso.

## HTML Básico

| Mód | Aula                                         | Objetivo principal                                                      | Comp. | Pré-requisitos | Exercícios                                        | Projeto             | Sit. | Trabalho                     |
| --- | -------------------------------------------- | ----------------------------------------------------------------------- | ----- | -------------- | ------------------------------------------------- | ------------------- | ---- | ---------------------------- |
| 1   | 1.1 Como a web funciona                      | Descrever o caminho de uma requisição entre navegador e servidor        | m1.c1 | Nenhum         | —                                                 | —                   | P    | Rev (comparação)             |
| 1   | 1.2 Papel do HTML, CSS e JS                  | Classificar um problema como de estrutura, aparência ou comportamento   | m1.c1 | 1.1            | papel-de-cada-linguagem                           | —                   | P    | Rev (comparação)             |
| 1   | 1.3 Preparando o ambiente                    | Configurar editor e navegador para editar e visualizar páginas          | m1.c2 | 1.2            | —                                                 | —                   | P    | Rev (comparação)             |
| 1   | 1.4 Primeiro arquivo HTML                    | Criar e abrir no navegador um documento mínimo                          | m1.c2 | 1.3            | primeiro-documento, estrutura-verdadeiro-ou-falso | —                   | P    | Rev                          |
| 2   | 2.1 Tags, elementos e atributos              | Identificar as partes de um elemento e escrever atributos               | m2.c1 | 1.4            | completar-atributos, anatomia-do-elemento         | —                   | S    | Prod                         |
| 2   | 2.2 DOCTYPE, html, head e body               | Explicar a função de cada parte da estrutura obrigatória                | m2.c1 | 2.1            | (novo) estrutura corrigir                         | —                   | S    | Prod + exercício de correção |
| 2   | 2.3 Metadados essenciais                     | Configurar charset, title, viewport e lang                              | m2.c1 | 2.2            | —                                                 | —                   | S    | Prod                         |
| 2   | 2.4 Comentários, indentação e boas práticas  | Reorganizar um documento com indentação e comentários úteis             | m2.c1 | 2.3            | —                                                 | —                   | S    | Prod                         |
| 2   | 2.5 Validando o HTML                         | Interpretar mensagens do validador e corrigir os erros                  | m2.c2 | 2.4            | (novo) corrigir documento inválido                | —                   | S    | Prod + exercício             |
| 3   | 3.1 Títulos e hierarquia                     | Organizar títulos pela estrutura do conteúdo                            | m3.c1 | 2.x            | hierarquia-de-titulos                             | —                   | S    | Prod                         |
| 3   | 3.2 Parágrafos, quebras e ênfase             | Diferenciar ênfase semântica de aparência                               | m3.c1 | 3.1            | (novo) interpretação strong/em                    | —                   | S    | Prod + exercício             |
| 3   | 3.3 Links: caminhos absolutos e relativos    | Construir caminhos relativos corretos entre pastas                      | m3.c2 | 3.1            | links-relativos-e-absolutos                       | —                   | S    | Prod                         |
| 3   | 3.4 Imagens e texto alternativo              | Escrever alt adequado à função da imagem                                | m3.c2 | 3.3            | texto-alternativo                                 | —                   | S    | Prod                         |
| 3   | 3.5 Organizando arquivos e pastas            | Organizar um site em pastas e corrigir caminhos quebrados               | m3.c2 | 3.3, 3.4       | —                                                 | —                   | S    | Prod                         |
| 4   | 4.1 Listas ordenadas e não ordenadas         | Escolher o tipo de lista pela natureza dos itens                        | m4.c1 | 3.x            | listas-da-receita                                 | Página pessoal      | S    | Prod                         |
| 4   | 4.2 Listas aninhadas e de definição          | Construir listas aninhadas e de definição válidas                       | m4.c1 | 4.1            | (novo) corrigir aninhamento                       | Página pessoal      | S    | Prod + exercício             |
| 4   | 4.3 Estrutura de tabelas                     | Montar tabelas com linhas, células e cabeçalhos                         | m4.c2 | 4.1            | (novo) tabela                                     | Cronograma          | S    | Prod + exercício             |
| 4   | 4.4 Cabeçalhos, legendas e mesclagem         | Usar caption, thead, th com scope, colspan e rowspan                    | m4.c2 | 4.3            | —                                                 | Cronograma          | S    | Prod                         |
| 4   | 4.5 Listas ou tabelas                        | Justificar a escolha entre lista e tabela                               | m4.c2 | 4.1–4.4        | —                                                 | Cronograma          | S    | Prod                         |
| 5   | 5.1 Formulários: form, label, input e button | Construir um formulário com campos rotulados                            | m5.c1 | 2.x, 3.x       | (novo)                                            | Página de inscrição | N    | Novo                         |
| 5   | 5.2 Tipos de campos e controles de seleção   | Escolher o tipo de campo adequado a cada dado                           | m5.c1 | 5.1            | (novo)                                            | Página de inscrição | N    | Novo                         |
| 5   | 5.3 Validação nativa                         | Aplicar required, min, max, minlength e pattern                         | m5.c1 | 5.2            | (novo)                                            | Página de inscrição | N    | Novo                         |
| 5   | 5.4 Estrutura semântica de uma página        | Estruturar uma página com header, nav, main, section, article e footer  | m5.c2 | 3.x, 4.x       | (novo)                                            | Página de inscrição | N    | Novo                         |
| 5   | 5.5 Acessibilidade básica                    | Verificar uma página com uma lista de checagem de acessibilidade básica | m5.c2 | 5.1–5.4        | (novo)                                            | Página de inscrição | N    | Novo                         |

## CSS Básico

| Mód | Aula                                             | Objetivo principal                                                | Comp. | Pré-requisitos    | Exercícios                         | Projeto           | Sit. | Trabalho         |
| --- | ------------------------------------------------ | ----------------------------------------------------------------- | ----- | ----------------- | ---------------------------------- | ----------------- | ---- | ---------------- |
| 1   | 1.1 O que é CSS                                  | Explicar como o navegador combina HTML e CSS                      | m1.c1 | HTML Básico M1–M2 | —                                  | —                 | P    | Rev (comparação) |
| 1   | 1.2 Sintaxe                                      | Escrever regras com seletor, propriedade e valor                  | m1.c1 | 1.1               | completar-regra                    | —                 | P    | Rev              |
| 1   | 1.3 Inline, interno e externo                    | Justificar o uso de folha externa                                 | m1.c2 | 1.2               | onde-escrever-o-css                | —                 | P    | Rev (comparação) |
| 1   | 1.4 DevTools                                     | Inspecionar e alterar estilos no navegador                        | m1.c3 | 1.3               | —                                  | —                 | P    | Rev (comparação) |
| 2   | 2.1 Tipo, classe e id                            | Selecionar elementos com o seletor adequado                       | m2.c1 | 1.x               | seletores-tipo-classe-id           | —                 | S    | Prod             |
| 2   | 2.2 Combinadores e atributos                     | Combinar seletores para atingir elementos específicos             | m2.c1 | 2.1               | (novo)                             | —                 | S    | Prod + exercício |
| 2   | 2.3 Pseudoclasses e pseudoelementos              | Estilizar estados e partes de elementos                           | m2.c1 | 2.2               | (novo)                             | —                 | S    | Prod + exercício |
| 2   | 2.4 Cascata e especificidade                     | Prever a regra vencedora em um conflito                           | m2.c2 | 2.1–2.3           | especificidade-verdadeiro-ou-falso | —                 | S    | Prod             |
| 2   | 2.5 Herança e valores iniciais                   | Prever valores herdados e usar inherit/initial                    | m2.c2 | 2.4               | —                                  | —                 | S    | Prod             |
| 3   | 3.1 Formatos de cor                              | Converter e escolher formatos de cor com contraste                | m3.c1 | 2.x               | —                                  | Página estilizada | S    | Prod             |
| 3   | 3.2 Unidades                                     | Escolher entre px, em, rem e %                                    | m3.c2 | 3.1               | (novo)                             | Página estilizada | S    | Prod + exercício |
| 3   | 3.3 Fontes                                       | Declarar pilhas de fontes e carregar fontes da web                | m3.c1 | 3.2               | —                                  | Página estilizada | S    | Prod             |
| 3   | 3.4 Tamanho, peso, altura de linha e alinhamento | Ajustar a legibilidade de um texto                                | m3.c1 | 3.3               | cores-e-tipografia                 | Página estilizada | S    | Prod             |
| 3   | 3.5 Cores e imagens de fundo                     | Aplicar fundos sem prejudicar a legibilidade                      | m3.c1 | 3.1               | —                                  | Página estilizada | S    | Prod             |
| 4   | 4.1 Conteúdo, padding, border e margin           | Controlar os espaçamentos de um componente                        | m4.c2 | 3.x               | box-model-cartao                   | Cartão de perfil  | S    | Prod             |
| 4   | 4.2 box-sizing                                   | Calcular o tamanho final de um elemento                           | m4.c1 | 4.1               | calculo-da-largura                 | Cartão de perfil  | S    | Prod             |
| 4   | 4.3 Bloco, inline e inline-block                 | Prever o fluxo de elementos conforme o display                    | m4.c1 | 4.1               | (novo)                             | Cartão de perfil  | S    | Prod + exercício |
| 4   | 4.4 Largura, altura e overflow                   | Tratar conteúdo maior que a caixa                                 | m4.c1 | 4.2               | —                                  | Cartão de perfil  | S    | Prod             |
| 4   | 4.5 Colapso de margens                           | Explicar e evitar o colapso de margens                            | m4.c2 | 4.1               | —                                  | —                 | S    | Prod             |
| 4   | 4.6 Posicionamento                               | Posicionar elementos com position e z-index                       | m4.c3 | 4.1–4.5           | (novo)                             | Cartão de perfil  | S    | Prod + exercício |
| 5   | 5.1 Introdução ao Flexbox                        | Alinhar itens em linha ou coluna com Flexbox                      | m5.c1 | 4.x               | (novo)                             | Página responsiva | N    | Novo             |
| 5   | 5.2 Introdução ao Grid                           | Criar grades de colunas com fr e gap                              | m5.c1 | 5.1               | (novo)                             | Página responsiva | N    | Novo             |
| 5   | 5.3 Design responsivo                            | Adaptar medidas e imagens ao tamanho da tela                      | m5.c2 | 5.1, 5.2          | —                                  | Página responsiva | N    | Novo             |
| 5   | 5.4 Media queries e mobile-first                 | Reorganizar o layout com media queries                            | m5.c2 | 5.3               | (novo)                             | Página responsiva | N    | Novo             |
| 5   | 5.5 Organização e boas práticas                  | Organizar uma folha de estilos em seções e com convenção de nomes | m5.c3 | 5.1–5.4           | (novo, correção)                   | Página responsiva | N    | Novo             |

## JavaScript Básico

| Mód | Aula                                 | Objetivo principal                                       | Comp. | Pré-requisitos      | Exercícios                      | Projeto             | Sit. | Trabalho         |
| --- | ------------------------------------ | -------------------------------------------------------- | ----- | ------------------- | ------------------------------- | ------------------- | ---- | ---------------- |
| 1   | 1.1 Programação e algoritmos         | Decompor problemas em passos                             | m1.c1 | Nenhum              | —                               | —                   | P    | Rev (comparação) |
| 1   | 1.2 Navegador e console              | Executar código no console e ler erros                   | m1.c2 | 1.1                 | —                               | —                   | P    | Rev (comparação) |
| 1   | 1.3 Conectando JS a uma página       | Ligar um script a uma página                             | m1.c2 | HTML Básico M2      | —                               | —                   | P    | Rev              |
| 1   | 1.4 Entrada e saída                  | Ler e exibir dados                                       | m1.c2 | 1.3                 | saida-no-console                | Jogo de adivinhação | P    | Rev (comparação) |
| 1   | 1.5 Comentários e organização        | Organizar um script legível                              | m1.c2 | 1.4                 | —                               | —                   | P    | Rev (comparação) |
| 2   | 2.1 let e const                      | Declarar variáveis com a palavra-chave adequada          | m2.c1 | 1.x                 | let-e-const                     | —                   | P    | Rev              |
| 2   | 2.2 Números                          | Calcular com operadores e precedência                    | m2.c2 | 2.1                 | —                               | Calculadora         | P    | Rev (comparação) |
| 2   | 2.3 Textos                           | Montar textos com template strings                       | m2.c2 | 2.1                 | —                               | —                   | P    | Rev              |
| 2   | 2.4 Booleanos e comparação           | Comparar valores com ===                                 | m2.c2 | 2.2                 | comparacoes-verdadeiro-ou-falso | Jogo de adivinhação | P    | Rev (comparação) |
| 2   | 2.5 Conversão de tipos               | Converter entradas de texto em número                    | m2.c2 | 2.2–2.4             | concatenacao-ou-soma            | Jogo de adivinhação | P    | Rev              |
| 3   | 3.1 if, else if, else                | Escolher caminhos com condições                          | m3.c1 | 2.4                 | classificar-nota                | Jogo de adivinhação | S    | Prod             |
| 3   | 3.2 Operadores lógicos               | Combinar condições com &&, \|\| e !                      | m3.c1 | 3.1                 | (novo)                          | Jogo de adivinhação | S    | Prod + exercício |
| 3   | 3.3 switch e ternário                | Escolher a estrutura condicional adequada                | m3.c1 | 3.1                 | (novo)                          | —                   | S    | Prod + exercício |
| 3   | 3.4 while e do...while               | Repetir até uma condição mudar                           | m3.c2 | 3.1                 | quantas-voltas                  | Jogo de adivinhação | S    | Prod             |
| 3   | 3.5 for e contadores                 | Repetir um número conhecido de vezes                     | m3.c2 | 3.4                 | somar-pares                     | —                   | S    | Prod             |
| 4   | 4.1 Declarando e chamando funções    | Encapsular passos em funções                             | m4.c1 | 3.x                 | (novo)                          | Calculadora         | S    | Prod + exercício |
| 4   | 4.2 Parâmetros, argumentos e retorno | Criar funções com entrada e saída                        | m4.c1 | 4.1                 | preco-final                     | Calculadora         | S    | Prod             |
| 4   | 4.3 Escopo                           | Prever a visibilidade de variáveis                       | m4.c1 | 4.2                 | (novo)                          | —                   | S    | Prod + exercício |
| 4   | 4.4 Arrow functions                  | Reescrever funções como arrow functions                  | m4.c1 | 4.2                 | arrow-function                  | —                   | S    | Prod             |
| 4   | 4.5 Depuração                        | Localizar erros com console e DevTools                   | m4.c2 | 4.1–4.4             | (novo, correção)                | Calculadora         | S    | Prod + exercício |
| 5   | 5.1 Arrays                           | Guardar e percorrer listas de valores                    | m5.c1 | 3.5, 4.x            | (novo)                          | Lista de compras    | N    | Novo             |
| 5   | 5.2 Objetos                          | Representar entidades com propriedades                   | m5.c1 | 5.1                 | (novo)                          | Lista de compras    | N    | Novo             |
| 5   | 5.3 DOM                              | Selecionar e alterar elementos da página                 | m5.c2 | 5.2, 1.3            | (novo)                          | Lista de compras    | N    | Novo             |
| 5   | 5.4 Eventos                          | Reagir a cliques e digitação                             | m5.c2 | 5.3                 | (novo)                          | Lista de compras    | N    | Novo             |
| 5   | 5.5 Validação de formulários         | Validar campos e exibir mensagens acessíveis             | m5.c2 | 5.4, HTML Básico M5 | (novo)                          | Lista de compras    | N    | Novo             |
| 5   | 5.6 JSON e tratamento de erros       | Converter dados com JSON e tratar falhas com try...catch | m5.c3 | 5.1, 5.2            | (novo)                          | Lista de compras    | N    | Novo             |

## Projetos dos cursos básicos

| Curso             | Projeto                           | Nível               | Módulo         | Situação no início | Trabalho                                             |
| ----------------- | --------------------------------- | ------------------- | -------------- | ------------------ | ---------------------------------------------------- |
| HTML Básico       | Página pessoal                    | Guiado              | 4 (antes no 3) | Planejado          | Completar estrutura e etapas; corrigir pré-requisito |
| HTML Básico       | Cronograma de estudos             | Parcialmente guiado | 4              | Planejado          | Completar estrutura e etapas                         |
| HTML Básico       | Página de inscrição em evento     | Independente        | 5              | Não existia        | Criar                                                |
| CSS Básico        | Cartão de perfil                  | Guiado              | 4 (antes no 3) | Planejado          | Completar; corrigir pré-requisito                    |
| CSS Básico        | Página estilizada                 | Parcialmente guiado | 4              | Planejado          | Completar                                            |
| CSS Básico        | Página responsiva de apresentação | Independente        | 5              | Não existia        | Criar                                                |
| JavaScript Básico | Jogo de adivinhação               | Guiado              | 3              | Planejado          | Completar; fornecer o sorteio                        |
| JavaScript Básico | Calculadora                       | Parcialmente guiado | 4              | Planejado          | Completar                                            |
| JavaScript Básico | Lista de compras interativa       | Independente        | 5              | Não existia        | Criar                                                |
