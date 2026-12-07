import { ThemeDefinition } from './theme.model';

/** Formato de tema aceito por monaco.editor.defineTheme. */
export interface MonacoThemeData {
  base: 'vs-dark';
  inherit: boolean;
  rules: { token: string; foreground?: string; fontStyle?: string }[];
  colors: Record<string, string>;
}

/** Nome do tema do Monaco correspondente a um tema do DevMaster. */
export const monacoThemeName = (theme: ThemeDefinition) => `devmaster-${theme.id}`;

const hex = (color: string) => color.replace('#', '');

/** rgba(r, g, b, a) ou #rrggbb → #rrggbbaa (o Monaco só aceita hexadecimal). */
export function toHex(color: string): string {
  const rgba = color.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/);
  if (!rgba) return color;
  const [r, g, b] = rgba.slice(1, 4).map(Number);
  const a = rgba[4] === undefined ? 1 : Number(rgba[4]);
  const two = (n: number) => Math.round(n).toString(16).padStart(2, '0');
  return `#${two(r)}${two(g)}${two(b)}${a < 1 ? two(a * 255) : ''}`;
}

/**
 * Tema do Monaco gerado a partir da paleta: o editor acompanha o tema
 * ativo sem uma segunda definição de cores.
 */
export function monacoThemeData(theme: ThemeDefinition): MonacoThemeData {
  const p = theme.palette;
  const e = p.editor;
  return {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: hex(e.comment), fontStyle: theme.editorFontStyle.comment },
      { token: 'keyword', foreground: hex(e.keyword), fontStyle: theme.editorFontStyle.keyword },
      { token: 'string', foreground: hex(e.string) },
      { token: 'number', foreground: hex(e.number) },
      { token: 'tag', foreground: hex(e.function) },
      { token: 'attribute.name', foreground: hex(e.property) },
      { token: 'attribute.value', foreground: hex(e.string) },
      { token: 'delimiter', foreground: hex(e.punctuation) },
    ],
    colors: {
      'editor.background': toHex(p.surface.base),
      'editor.foreground': toHex(p.text.base),
      'editorLineNumber.foreground': toHex(e.lineNumber),
      'editorLineNumber.activeForeground': toHex(p.text.muted),
      'editor.lineHighlightBackground': toHex(p.surface.hover),
      'editor.selectionBackground': `${toHex(p.primary.base)}55`,
      'editorCursor.foreground': toHex(p.accent.light),
      'editorIndentGuide.background1': toHex(p.border.soft),
      'editorWidget.background': toHex(p.background.alt),
      'editorWidget.border': toHex(p.border.base),
      focusBorder: toHex(p.accent.base),
    },
  };
}
