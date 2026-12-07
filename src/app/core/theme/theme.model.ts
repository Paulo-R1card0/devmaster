// =============================================================
// Temas visuais do DevMaster.
//
// Cada tema é um conjunto completo de tokens de cor. O ThemeService
// converte a paleta em variáveis CSS (--dm-<grupo>-<chave>) aplicadas
// no elemento <html>; os estilos SCSS só leem essas variáveis (ver
// src/styles/_tokens.scss). Assim, trocar de tema não exige alterar
// nenhum componente.
// =============================================================

/** Identificadores dos temas disponíveis (valor salvo nas preferências). */
export type ThemeId = 'devmaster-blue' | 'monochrome';

export interface ThemePalette {
  /** Fundos da página. */
  background: {
    base: string;
    alt: string;
    /** Fundo translúcido do cabeçalho fixo. */
    overlay: string;
    /** Camada escura atrás de painéis e modais. */
    scrim: string;
  };
  /** Superfícies (cards, painéis, editores). */
  surface: {
    base: string;
    hover: string;
    raised: string;
    alt: string;
    /** Fundo dos blocos de código. */
    sunken: string;
  };
  /** Cor principal: botões primários, seleção, barras de progresso. */
  primary: {
    base: string;
    hover: string;
    /** Texto sobre a cor principal. */
    contrast: string;
    soft: string;
  };
  /** Ações secundárias (botões secundários, chips). */
  secondary: {
    base: string;
    hover: string;
    text: string;
  };
  /** Destaques: ícones, rótulos, links, bordas em hover. */
  accent: {
    base: string;
    light: string;
  };
  text: {
    base: string;
    muted: string;
    /** Texto de apoio, com contraste mínimo de 4,5:1 sobre as superfícies. */
    subtle: string;
    /** Corpo de texto longo (conteúdo das aulas). */
    prose: string;
    code: string;
  };
  border: {
    base: string;
    soft: string;
    strong: string;
    /** Borda de elementos em destaque (dicas, item atual). */
    highlight: string;
  };
  /** Iluminação ambiente (marca-d'água luminosa). */
  glow: {
    primary: string;
    accent: string;
    light: string;
    /** Brilho sob o laboratório e o editor. */
    shadow: string;
  };
  /** Estados de interação. */
  interaction: {
    focus: string;
    hover: string;
    active: string;
    selection: string;
    /** Halo de foco em campos de formulário. */
    ring: string;
  };
  /** Estados semânticos (concluído, atenção, erro). */
  status: {
    success: string;
    successText: string;
    warning: string;
    warningText: string;
    danger: string;
    dangerText: string;
    dangerStrong: string;
  };
  /** Identificação das tecnologias (selos dos cursos). */
  tech: {
    html: string;
    css: string;
    javascript: string;
  };
  /** Realce de sintaxe dos blocos de código das aulas. */
  syntax: {
    comment: string;
    keyword: string;
    string: string;
    number: string;
    function: string;
    punctuation: string;
    tag: string;
    attribute: string;
    selector: string;
  };
  /** Editor (Monaco) e prévia de código da página inicial. */
  editor: {
    comment: string;
    keyword: string;
    string: string;
    function: string;
    property: string;
    punctuation: string;
    number: string;
    lineNumber: string;
  };
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  description: string;
  palette: ThemePalette;
  /** Estilo das palavras-chave e comentários no editor. */
  editorFontStyle: { keyword: '' | 'bold'; comment: 'italic' };
}

export const DEFAULT_THEME_ID: ThemeId = 'devmaster-blue';
