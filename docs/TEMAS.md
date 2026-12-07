# Temas visuais

O DevMaster tem um sistema central de temas. Trocar de tema atualiza a aplicação inteira, na hora e sem recarregar: páginas, editor Monaco, iluminação de fundo, modais e menus. Nenhum componente precisa ser alterado individualmente.

Temas disponíveis:

| Id               | Nome           | Identidade                                                                                     |
| ---------------- | -------------- | ---------------------------------------------------------------------------------------------- |
| `devmaster-blue` | DevMaster Blue | A original e o padrão: navy escuro, azul elétrico, iluminação azul difusa                      |
| `monochrome`     | Monochrome     | Escuro monocromático: preto, branco e cinzas, botões brancos, iluminação branca difusa e prata |

## 1. Arquitetura

```
themes.ts  ── paletas tipadas (ThemeDefinition), fonte única das cores
    │
    ▼
ThemeService  ── lê o tema do perfil ativo (PreferencesService) e aplica no <html>:
    │            variáveis CSS --dm-*, data-theme, data-motion, meta theme-color
    ├──────────────► _tokens.scss: $color-* = var(--dm-*)  →  todos os componentes
    ├──────────────► _ambient-layer.scss: marca-d'água com as cores --dm-glow-*
    └──────────────► CodeEditor: monaco.editor.setTheme(tema gerado da paleta)
```

| Arquivo                         | Papel                                                                    |
| ------------------------------- | ------------------------------------------------------------------------ |
| `core/theme/theme.model.ts`     | Interfaces `ThemeDefinition` e `ThemePalette`, `ThemeId`, tema padrão    |
| `core/theme/themes.ts`          | As duas paletas, `themeCssVariables()` e utilitários                     |
| `core/theme/theme.service.ts`   | Aplica tema e movimento; expõe `theme()`, `select()` e `reducedMotion()` |
| `core/theme/monaco-theme.ts`    | Gera o tema do Monaco a partir da paleta                                 |
| `src/styles/_tokens.scss`       | Tokens SCSS apontando para as variáveis CSS; função `fade()`             |
| `src/styles/_ambient*.scss`     | Iluminação ambiente (marca-d'água)                                       |
| `features/account/settings/...` | Central de configurações e seletor de temas                              |

O tema é aplicado antes da primeira renderização (`provideAppInitializer` em `app.config.ts`). Sem perfil, vale o DevMaster Blue, e nenhum perfil é criado só por abrir o site.

## 2. Tokens

Cada grupo da paleta vira variáveis `--dm-<grupo>-<chave>` (camelCase em kebab-case):

| Grupo         | Chaves                                                                            | Uso                                      |
| ------------- | --------------------------------------------------------------------------------- | ---------------------------------------- |
| `background`  | base, alt, overlay, scrim                                                         | Fundos, cabeçalho translúcido, modais    |
| `surface`     | base, hover, raised, alt, sunken                                                  | Cards, painéis, editor, blocos de código |
| `primary`     | base, hover, contrast, soft                                                       | Botões primários, seleção, progresso     |
| `secondary`   | base, hover, text                                                                 | Ações secundárias e chips                |
| `accent`      | base, light                                                                       | Ícones, rótulos, links, bordas em hover  |
| `text`        | base, muted, subtle, prose, code                                                  | Textos                                   |
| `border`      | base, soft, strong, highlight                                                     | Bordas                                   |
| `glow`        | primary, accent, light, shadow                                                    | Iluminação da marca-d'água               |
| `interaction` | focus, hover, active, selection, ring                                             | Foco, hover, seleção de texto            |
| `status`      | success, successText, warning, warningText, danger, dangerText, dangerStrong      | Acerto, atenção, erro                    |
| `tech`        | html, css, javascript                                                             | Selos das tecnologias                    |
| `syntax`      | comment, keyword, string, number, function, punctuation, tag, attribute, selector | Blocos de código das aulas               |
| `editor`      | comment, keyword, string, function, property, punctuation, number, lineNumber     | Monaco e prévia da página inicial        |

Nos estilos, use sempre os tokens SCSS (`$color-surface`, `$color-on-primary`...). Para transparências, `fade($color-primary, 0.12)` gera `color-mix(...)` com a variável. Cores fixas só são usadas onde não dependem do tema: máscaras (`#000` em `mask-image`), sombras neutras e o fundo branco do resultado do laboratório (é a página do aluno, exibida como num navegador).

Os testes (`theme.spec.ts`) conferem que os dois temas têm exatamente os mesmos tokens, que o Monochrome não usa matiz fora dos estados semânticos e que os textos têm contraste WCAG AA. O e2e confere, no navegador, que toda variável `--dm-*` usada pelas folhas de estilo está definida.

### Monochrome: decisões

- Fundo `#080808`, superfícies `#111111`, `#191919` e `#222222`, bordas `#303030`: continua escuro.
- Ação principal em branco com texto `#080808`; destaques em `#E5E5E5` e `#B8B8B8`.
- Acerto, atenção e erro continuam verde, âmbar e vermelho, mas dessaturados: comunicam estado, não são elementos de marca.
- Selos de tecnologia viram tons de cinza (o nome da tecnologia está sempre escrito).
- No editor, a distinção entre tokens vem de níveis de cinza e de estilo (palavras-chave em negrito, comentários em itálico).

## 3. Marca-d'água luminosa

A iluminação é feita só com gradientes CSS em `body::before` e `body::after` (camadas fixas, `pointer-events: none`, `z-index: -1`), sem imagens, letras ou logotipos. As cores vêm de `--dm-glow-*`; a intensidade de cada camada fica no SCSS.

- **DevMaster Blue:** focos azuis no canto superior direito e à esquerda, anéis concêntricos e feixes diagonais discretos.
- **Monochrome:** outra composição (`:root[data-theme='monochrome']`): foco de luz branca difusa no alto, como iluminação de estúdio, reflexos prateados nas laterais, um anel elíptico fino e um brilho suave em "folha de prata".

Em telas pequenas a luz se concentra no topo. As camadas não são animadas, e somem em `forced-colors`. Seções com fundo próprio (hero, catálogo, página do curso, painel, perfil, configurações) usam `ambient.surface-glow()`, que lê os mesmos tokens.

## 4. Monaco Editor

`monacoThemeData(theme)` gera o tema do editor a partir da paleta (fundo, linha atual, seleção, cursor, guias, widgets e regras de sintaxe). O `CodeEditor` registra um tema do Monaco por tema do DevMaster (`devmaster-devmaster-blue`, `devmaster-monochrome`) e chama `monaco.editor.setTheme()` quando o tema ativo muda: o editor aberto troca de cores sem ser recriado e sem perder o código ou o histórico de desfazer.

O CSS do Monaco é publicado como o bundle `monaco-editor.css` (ver `angular.json`) e ligado pelo carregador do editor antes de criá-lo. Ele só é baixado nas telas com editor.

## 5. Movimento

A preferência "Reduzir animações" põe `data-motion="reduce"` no `<html>`, e o CSS zera transições e animações (o mesmo bloco usado para `prefers-reduced-motion: reduce`, que é sempre respeitado). A troca de tema tem uma transição de cor de 250 ms, desligada quando o movimento é reduzido.

## 6. Como adicionar um tema

1. Acrescente o id em `ThemeId` (`theme.model.ts`).
2. Crie a `ThemeDefinition` em `themes.ts`, com todos os tokens (o TypeScript exige todos), e inclua-a em `THEMES`.
3. Se quiser outra composição de luz, acrescente um bloco `:root[data-theme='<id>']` em `_ambient-layer.scss`.
4. Rode os testes: estrutura, contraste e geração do tema do Monaco são verificados automaticamente.

O seletor de Configurações mostra o novo tema sem outras mudanças.
