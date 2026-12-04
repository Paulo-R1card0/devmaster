/** Tipos de token usados no destaque de sintaxe do exemplo de código. */
export type CodeTokenType =
  'keyword' | 'string' | 'function' | 'property' | 'comment' | 'punctuation' | 'plain';

export interface CodeToken {
  text: string;
  type: CodeTokenType;
}

const t = (text: string, type: CodeTokenType = 'plain'): CodeToken => ({ text, type });

/** Exemplo de código exibido na hero, organizado por linhas e tokens. */
export const HERO_CODE_SAMPLE: readonly (readonly CodeToken[])[] = [
  [t('// Sua jornada começa aqui', 'comment')],
  [t('const', 'keyword'), t(' trilha '), t('=', 'punctuation'), t(' {', 'punctuation')],
  [
    t('  nome', 'property'),
    t(': ', 'punctuation'),
    t("'Desenvolvedor Front-end'", 'string'),
    t(',', 'punctuation'),
  ],
  [t('  cursos', 'property'), t(': ', 'punctuation'), t('[', 'punctuation')],
  [
    t('    '),
    t("'HTML'", 'string'),
    t(', ', 'punctuation'),
    t("'CSS'", 'string'),
    t(', ', 'punctuation'),
    t("'JavaScript'", 'string'),
    t(',', 'punctuation'),
  ],
  [t('  ],', 'punctuation')],
  [t('};', 'punctuation')],
  [],
  [
    t('function', 'keyword'),
    t(' '),
    t('aprender', 'function'),
    t('(', 'punctuation'),
    t('conceito'),
    t(') {', 'punctuation'),
  ],
  [
    t('  return', 'keyword'),
    t(' '),
    t('praticar', 'function'),
    t('(', 'punctuation'),
    t('conceito'),
    t(')', 'punctuation'),
  ],
  [
    t('    .', 'punctuation'),
    t('construir', 'function'),
    t('(', 'punctuation'),
    t("'projetos reais'", 'string'),
    t(');', 'punctuation'),
  ],
  [t('}', 'punctuation')],
  [],
  [
    t('aprender', 'function'),
    t('(', 'punctuation'),
    t('trilha'),
    t('.', 'punctuation'),
    t('cursos', 'property'),
    t(');', 'punctuation'),
  ],
];
