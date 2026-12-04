import { CodeLanguage, CodeSample } from '../../models/lesson-content.model';

/** Remove a quebra de linha inicial e a indentação comum de um trecho. */
export function dedent(code: string): string {
  const lines = code.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)![0].length),
  );
  return lines.map((line) => line.slice(indent)).join('\n');
}

const sample =
  (language: CodeLanguage) =>
  (code: string, title?: string): CodeSample => ({ language, code: dedent(code), title });

export const html = sample('html');
export const css = sample('css');
export const js = sample('javascript');
export const text = sample('text');

/** Endereços de referência usados com frequência (MDN Web Docs). */
export const MDN = 'https://developer.mozilla.org/en-US/docs';
