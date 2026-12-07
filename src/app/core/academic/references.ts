/**
 * Política de referências (docs/pedagogia/REFERENCIAS.md).
 *
 * As referências são classificadas pela origem, e não por declaração
 * manual, para que a classificação não dependa de quem escreveu a aula:
 * - especificação: o padrão técnico normativo (WHATWG, W3C, Ecma/TC39);
 * - documentação: documentação técnica mantida pelo responsável pela
 *   tecnologia ou pela organização de referência (MDN, web.dev, Chrome,
 *   VS Code, Node.js, npm);
 * - complementar: material didático identificável de terceiros.
 */
export type ReferenceKind = 'especificacao' | 'documentacao' | 'complementar';

export const REFERENCE_KIND_LABELS: Readonly<Record<ReferenceKind, string>> = {
  especificacao: 'Especificação oficial',
  documentacao: 'Documentação técnica',
  complementar: 'Material complementar',
};

const SPECIFICATION_HOSTS = [
  'html.spec.whatwg.org',
  'dom.spec.whatwg.org',
  'fetch.spec.whatwg.org',
  'tc39.es',
  'www.w3.org',
];

const DOCUMENTATION_HOSTS = [
  'developer.mozilla.org',
  'web.dev',
  'developer.chrome.com',
  'code.visualstudio.com',
  'nodejs.org',
  'docs.npmjs.com',
  'validator.w3.org',
  'vitest.dev',
  'developers.google.com',
];

export function referenceKind(url: string): ReferenceKind {
  let host = '';
  try {
    host = new URL(url).hostname;
  } catch {
    return 'complementar';
  }
  if (SPECIFICATION_HOSTS.includes(host)) {
    // Páginas de apresentação da W3C (WAI) não são normativas.
    return host === 'www.w3.org' && !new URL(url).pathname.startsWith('/TR/')
      ? 'documentacao'
      : 'especificacao';
  }
  return DOCUMENTATION_HOSTS.includes(host) ? 'documentacao' : 'complementar';
}

/**
 * Data (AAAA-MM-DD) da última verificação completa dos endereços de
 * referência (aulas e bibliografias): a página existe e trata do assunto
 * citado. `null` enquanto a verificação não tiver sido feita; o registro e a
 * lista de pendências ficam em docs/pedagogia/REFERENCIAS.md. Não preencha
 * sem ter conferido cada endereço.
 */
export const REFERENCES_CHECKED_AT: string | null = null;

/** Frase exibida junto às referências, conforme a situação da verificação. */
export function referencesCheckNote(checkedAt: string | null = REFERENCES_CHECKED_AT): string {
  return checkedAt
    ? `Endereços verificados em ${checkedAt.split('-').reverse().join('/')}.`
    : 'Referências de fontes reais, escolhidas na produção do conteúdo. A conferência periódica dos endereços está pendente; se algum link não abrir, procure o título na fonte indicada.';
}
