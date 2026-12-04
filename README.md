# DevMaster

> **Master the Code. Build Your Future.**

Plataforma gratuita de ensino de programação, com cursos do básico ao avançado, exercícios, projetos práticos e trilhas de aprendizagem.

## Status

**Etapa 1 — Fundação visual (concluída):** página inicial com cabeçalho e menu mobile, hero, cursos em destaque, trilhas de aprendizagem, diferenciais e rodapé.

Ainda não há backend, autenticação nem páginas próprias de cursos e trilhas.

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
    ├── core/          # Modelos e dados (cursos, trilhas, navegação)
    ├── shared/        # Componentes reutilizáveis (logo, ícones, cabeçalho de seção)
    ├── layout/        # Cabeçalho e rodapé
    └── features/
        ├── home/      # Página inicial, hero e diferenciais
        ├── courses/   # Cards e seção de cursos
        └── learning/  # Cards e seção de trilhas
```
