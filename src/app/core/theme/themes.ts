import { DEFAULT_THEME_ID, ThemeDefinition, ThemeId, ThemePalette } from './theme.model';

/** Identidade original: navy escuro, azul elétrico e luz azul difusa. */
export const DEVMASTER_BLUE: ThemeDefinition = {
  id: 'devmaster-blue',
  name: 'DevMaster Blue',
  description: 'A identidade original: fundo navy escuro, azul elétrico e iluminação azul difusa.',
  editorFontStyle: { keyword: '', comment: 'italic' },
  palette: {
    background: {
      base: '#080d18',
      alt: '#101a2c',
      overlay: 'rgba(8, 13, 24, 0.85)',
      scrim: 'rgba(2, 6, 15, 0.7)',
    },
    surface: {
      base: '#0c1424',
      hover: '#132036',
      raised: '#16233a',
      alt: '#1a2638',
      sunken: '#0b1220',
    },
    primary: {
      base: '#2563eb',
      hover: '#1d4ed8',
      contrast: '#f8fafc',
      soft: 'rgba(37, 99, 235, 0.12)',
    },
    secondary: {
      base: 'rgba(37, 99, 235, 0.12)',
      hover: 'rgba(37, 99, 235, 0.24)',
      text: '#bfdbfe',
    },
    accent: { base: '#3b82f6', light: '#60a5fa' },
    text: {
      base: '#f8fafc',
      muted: '#94a3b8',
      subtle: '#8091a7',
      prose: '#cbd5e1',
      code: '#e2e8f0',
    },
    border: {
      base: '#263449',
      soft: '#1a2638',
      strong: '#33445e',
      highlight: 'rgba(59, 130, 246, 0.35)',
    },
    glow: {
      primary: '#2563eb',
      accent: '#3b82f6',
      light: '#60a5fa',
      shadow: 'rgba(37, 99, 235, 0.45)',
    },
    interaction: {
      focus: '#60a5fa',
      hover: 'rgba(255, 255, 255, 0.04)',
      active: 'rgba(255, 255, 255, 0.06)',
      selection: 'rgba(59, 130, 246, 0.35)',
      ring: 'rgba(59, 130, 246, 0.25)',
    },
    status: {
      success: '#4ade80',
      successText: '#86efac',
      warning: '#fbbf24',
      warningText: '#fcd34d',
      danger: '#f87171',
      dangerText: '#fca5a5',
      dangerStrong: '#fecaca',
    },
    tech: { html: '#fb923c', css: '#60a5fa', javascript: '#facc15' },
    syntax: {
      comment: '#8b9bb4',
      keyword: '#c4a5fd',
      string: '#86efac',
      number: '#fdba74',
      function: '#7dd3fc',
      punctuation: '#94a3b8',
      tag: '#93c5fd',
      attribute: '#fcd34d',
      selector: '#93c5fd',
    },
    editor: {
      comment: '#7a8ba3',
      keyword: '#60a5fa',
      string: '#a5d6a7',
      function: '#93c5fd',
      property: '#cbd5e1',
      punctuation: '#94a3b8',
      number: '#fdba74',
      lineNumber: '#4b5b73',
    },
  },
};

/**
 * Estética escura monocromática: preto, branco e cinzas. O branco é usado
 * nos elementos de ação e destaque; cores aparecem apenas, dessaturadas,
 * nos estados semânticos (acerto, atenção, erro), onde comunicam algo.
 */
export const MONOCHROME: ThemeDefinition = {
  id: 'monochrome',
  name: 'Monochrome',
  description:
    'Minimalismo escuro em preto, branco e cinzas, com iluminação branca difusa e prata.',
  editorFontStyle: { keyword: 'bold', comment: 'italic' },
  palette: {
    background: {
      base: '#080808',
      alt: '#111111',
      overlay: 'rgba(8, 8, 8, 0.86)',
      scrim: 'rgba(0, 0, 0, 0.72)',
    },
    surface: {
      base: '#0e0e0e',
      hover: '#191919',
      raised: '#191919',
      alt: '#222222',
      sunken: '#0b0b0b',
    },
    primary: {
      base: '#ffffff',
      hover: '#e5e5e5',
      contrast: '#080808',
      soft: 'rgba(255, 255, 255, 0.08)',
    },
    secondary: {
      base: 'rgba(255, 255, 255, 0.07)',
      hover: 'rgba(255, 255, 255, 0.14)',
      text: '#e5e5e5',
    },
    accent: { base: '#b8b8b8', light: '#e5e5e5' },
    text: {
      base: '#ffffff',
      muted: '#b8b8b8',
      subtle: '#8f8f8f',
      prose: '#d4d4d4',
      code: '#e5e5e5',
    },
    border: {
      base: '#303030',
      soft: '#1f1f1f',
      strong: '#444444',
      highlight: 'rgba(255, 255, 255, 0.26)',
    },
    glow: {
      primary: '#bdbdbd',
      accent: '#8a8a8a',
      light: '#ffffff',
      shadow: 'rgba(255, 255, 255, 0.12)',
    },
    interaction: {
      focus: '#ffffff',
      hover: 'rgba(255, 255, 255, 0.05)',
      active: 'rgba(255, 255, 255, 0.09)',
      selection: 'rgba(255, 255, 255, 0.24)',
      ring: 'rgba(255, 255, 255, 0.2)',
    },
    status: {
      success: '#8fc9a3',
      successText: '#b9dfc5',
      warning: '#d8c48e',
      warningText: '#e8dbb4',
      danger: '#de9e9e',
      dangerText: '#ecc0c0',
      dangerStrong: '#f3dada',
    },
    tech: { html: '#ffffff', css: '#cfcfcf', javascript: '#a8a8a8' },
    syntax: {
      comment: '#8c8c8c',
      keyword: '#ffffff',
      string: '#c4c4c4',
      number: '#dcdcdc',
      function: '#f0f0f0',
      punctuation: '#9e9e9e',
      tag: '#ffffff',
      attribute: '#b4b4b4',
      selector: '#ededed',
    },
    editor: {
      comment: '#7c7c7c',
      keyword: '#ffffff',
      string: '#bdbdbd',
      function: '#ededed',
      property: '#d0d0d0',
      punctuation: '#9a9a9a',
      number: '#dcdcdc',
      lineNumber: '#555555',
    },
  },
};

export const THEMES: readonly ThemeDefinition[] = [DEVMASTER_BLUE, MONOCHROME];

export function isThemeId(value: unknown): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

export function themeById(id: ThemeId | string | null | undefined): ThemeDefinition {
  return THEMES.find((t) => t.id === id) ?? THEMES.find((t) => t.id === DEFAULT_THEME_ID)!;
}

const kebab = (value: string) => value.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Nome da variável CSS de um token: cssVar('text', 'muted') → --dm-text-muted. */
export const cssVar = (group: string, key: string) => `--dm-${kebab(group)}-${kebab(key)}`;

/** Converte a paleta em variáveis CSS (aplicadas no <html> pelo ThemeService). */
export function themeCssVariables(palette: ThemePalette): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [group, values] of Object.entries(palette)) {
    for (const [key, value] of Object.entries(values as Record<string, string>)) {
      vars[cssVar(group, key)] = value;
    }
  }
  return vars;
}
