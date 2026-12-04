# DevMaster

> **Master the Code. Build Your Future.**

Plataforma gratuita de ensino de programação, com cursos do básico ao avançado, exercícios, projetos práticos e trilhas de aprendizagem.

## Status

- **Etapa 1 — Fundação visual (concluída):** página inicial com cabeçalho e menu mobile, hero, cursos em destaque, trilhas de aprendizagem, diferenciais e rodapé.
- **Etapa 2 — Catálogo de cursos (concluída):** página `/cursos` com pesquisa, filtros por tecnologia e dificuldade, ordenação e 9 cursos de Front-end; página de visão geral de cada curso em `/cursos/:slug`.
- **Etapa 3 — Páginas dos cursos (concluída):** página completa de cada curso com objetivos, pré-requisitos, público-alvo, metodologia, conteúdo programático em módulos expansíveis e projetos práticos. São 9 cursos, 36 módulos, 177 aulas e 18 projetos.
- **Etapa 4 — Ambiente de aprendizagem (concluída):** área de estudo em `/aprender` com cabeçalho do curso, currículo lateral recolhível (painel deslizante no celular), aula com conteúdo didático, blocos de código com destaque de sintaxe e botão copiar, e navegação entre aulas. O módulo 1 de cada curso está completo (42 aulas); as demais aulas aparecem como "em preparação".

Ainda não há backend, autenticação, exercícios interativos nem acompanhamento de progresso.

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Página inicial |
| `/cursos` | Catálogo (aceita `?tecnologia=html` e `?nivel=basico`) |
| `/cursos/:slug` | Página do curso, ex.: `/cursos/css-intermediario` |
| `/aprender/:slug` | Abre a primeira aula do curso |
| `/aprender/:slug/modulo-N/aula-N` | Aula, ex.: `/aprender/html-basico/modulo-1/aula-2` |
| `/estudar/:slug` | Endereço antigo, redireciona para `/aprender/:slug` |

## Tecnologias

- Angular 22 (componentes standalone, Signals, Router)
- TypeScript
- SCSS (sistema de design com variáveis em `src/styles/_tokens.scss`)
- Vitest para testes unitários

## Como executar

Requisito: [Node.js](https://nodejs.org) 22 ou superior.

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Outros comandos

| Comando | O que faz |
| --- | --- |
| `npx ng test --watch=false` | Executa os testes unitários |
| `npm run build` | Gera o build de produção em `dist/` |

## Estrutura

```
src/
├── styles/            # Tokens, mixins e estilos globais (SCSS)
└── app/
    ├── core/
    │   ├── models/    # Tipos de cursos, aulas (conteúdo), tecnologias, trilhas e navegação
    │   ├── data/      # Dados locais (formato de uma futura API)
    │   │   ├── courses/  # Currículo dos cursos, um arquivo por tecnologia
    │   │   └── lessons/  # Conteúdo das aulas, um arquivo por curso (carregado sob demanda)
    │   └── services/  # CourseService e LessonService: acesso a cursos e aulas
    ├── shared/        # Componentes reutilizáveis (logo, ícones, bloco de código, texto formatado)
    ├── layout/        # Cabeçalho e rodapé
    └── features/
        ├── home/      # Página inicial, hero e diferenciais
        ├── courses/   # Catálogo, página do curso, módulos, card e regras de busca
        ├── learning/  # Cards e seção de trilhas
        └── study/     # Ambiente de aprendizagem: página da aula, cabeçalho, currículo, navegação
```

## Adicionando cursos e áreas

Os cursos ficam em `src/app/core/data/courses/`, um arquivo por tecnologia, reunidos em `courses.data.ts`. Cada curso (`CourseRecord`) traz descrição, textos "Sobre", objetivos, pré-requisitos, público-alvo, módulos (com objetivos e títulos das aulas) e projetos. A numeração de módulos e aulas (ex.: aula `2.3`) e os identificadores das aulas são gerados pelo `CourseService`, então basta escrever os títulos na ordem de estudo. Para uma nova área (ex.: Back-end), acrescente-a em `AreaId` e `AREAS`, cadastre suas tecnologias em `TechnologyId` e `TECHNOLOGIES` e depois os cursos. Os filtros do catálogo são gerados a partir dos dados.

Para usar uma API REST, troque a origem dos dados em `CourseService` (`src/app/core/services/course.service.ts`) por uma chamada HTTP. Os componentes não precisam mudar.

## Adicionando conteúdo às aulas

O conteúdo fica em `src/app/core/data/lessons/<curso>.lessons.ts`, separado da interface. Cada arquivo exporta `CONTENT`, um objeto indexado pelo identificador (slug) da aula, gerado a partir do título no currículo. Uma aula (`LessonContent`, em `src/app/core/models/lesson-content.model.ts`) tem introdução, objetivos, corpo, erros comuns, resumo e referências. O corpo é uma lista de blocos: `heading`, `paragraph`, `list`, `code` (com explicação opcional), `callout` (`importante`, `atencao` ou `dica`) e `example`. Nos textos, use `` `código` `` e `**destaque**`. Os trechos de código são criados com `html()`, `css()`, `js()` ou `text()` de `helpers.ts`.

Basta acrescentar a aula ao objeto: ela passa a aparecer como disponível no currículo e na página do curso. O teste `lessons.data.spec.ts` verifica se cada aula pertence ao currículo e segue a estrutura mínima. Com o backend, o `LessonService` pode passar a buscar o conteúdo por HTTP sem mudanças nos componentes.
