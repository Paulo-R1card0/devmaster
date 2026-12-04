/**
 * Proteção contra laços infinitos no código do aluno.
 *
 * O iframe isolado roda na mesma thread da aplicação na maioria dos
 * navegadores: um `while (true) {}` travaria a página inteira. Antes da
 * execução, a condição de cada `while`, `do...while` e `for` clássico recebe
 * uma chamada de verificação:
 *
 *   while (x < 10)        →  while (__dmLoop() && (x < 10))
 *   for (i = 0; i < n; i++) →  for (i = 0; __dmLoop() && (i < n); i++)
 *
 * `__dmLoop` (definida no runtime do sandbox) interrompe a execução com um
 * erro claro quando um trecho síncrono passa do tempo limite. A análise é
 * léxica: ignora strings, template literals, comentários e expressões
 * regulares. Se algo não for reconhecido, o laço fica sem proteção, mas o
 * código nunca é alterado de outra forma.
 */
export const LOOP_GUARD = '__dmLoop';

interface Token {
  start: number;
  end: number;
  type: 'word' | 'punct' | 'other';
  text: string;
}

/** Tokens após os quais uma `/` inicia uma expressão regular. */
const REGEX_AFTER_WORDS = new Set([
  'return',
  'typeof',
  'instanceof',
  'in',
  'of',
  'new',
  'delete',
  'void',
  'throw',
  'case',
  'do',
  'else',
  'yield',
  'await',
]);

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const lastSignificant = () => tokens[tokens.length - 1];

  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    // Comentários
    if (ch === '/' && next === '/') {
      const end = code.indexOf('\n', i);
      i = end === -1 ? code.length : end;
      continue;
    }
    if (ch === '/' && next === '*') {
      const end = code.indexOf('*/', i + 2);
      i = end === -1 ? code.length : end + 2;
      continue;
    }
    // Strings
    if (ch === '"' || ch === "'") {
      const start = i++;
      while (i < code.length && code[i] !== ch && code[i] !== '\n') i += code[i] === '\\' ? 2 : 1;
      i++;
      tokens.push({ start, end: i, type: 'other', text: code.slice(start, i) });
      continue;
    }
    // Template literals (com expressões ${...} aninhadas)
    if (ch === '`') {
      const start = i;
      i = skipTemplate(code, i);
      tokens.push({ start, end: i, type: 'other', text: code.slice(start, i) });
      continue;
    }
    // Expressões regulares
    if (ch === '/') {
      const prev = lastSignificant();
      const regexAllowed =
        !prev ||
        (prev.type === 'punct' && !/^[)\]}]$/.test(prev.text)) ||
        (prev.type === 'word' && REGEX_AFTER_WORDS.has(prev.text));
      if (regexAllowed) {
        const start = i++;
        let inClass = false;
        while (i < code.length && code[i] !== '\n') {
          if (code[i] === '\\') i += 2;
          else if (code[i] === '[') ((inClass = true), i++);
          else if (code[i] === ']') ((inClass = false), i++);
          else if (code[i] === '/' && !inClass) break;
          else i++;
        }
        i++;
        while (/[a-z]/i.test(code[i] ?? '')) i++;
        tokens.push({ start, end: i, type: 'other', text: code.slice(start, i) });
        continue;
      }
    }
    // Palavras
    const word = /^[A-Za-z_$][\w$]*/.exec(code.slice(i, i + 64));
    if (word) {
      tokens.push({ start: i, end: i + word[0].length, type: 'word', text: word[0] });
      i += word[0].length;
      continue;
    }
    // Números
    const num = /^\d[\w.]*/.exec(code.slice(i, i + 64));
    if (num) {
      tokens.push({ start: i, end: i + num[0].length, type: 'other', text: num[0] });
      i += num[0].length;
      continue;
    }
    tokens.push({ start: i, end: i + 1, type: 'punct', text: ch });
    i++;
  }
  return tokens;
}

function skipTemplate(code: string, start: number): number {
  let i = start + 1;
  while (i < code.length) {
    if (code[i] === '\\') {
      i += 2;
    } else if (code[i] === '`') {
      return i + 1;
    } else if (code[i] === '$' && code[i + 1] === '{') {
      // Pula a expressão interna contando chaves (strings internas simples).
      let depth = 1;
      i += 2;
      while (i < code.length && depth > 0) {
        if (code[i] === '`') i = skipTemplate(code, i) - 1;
        else if (code[i] === '{') depth++;
        else if (code[i] === '}') depth--;
        i++;
      }
    } else {
      i++;
    }
  }
  return code.length;
}

/** Índice do token que fecha o parêntese aberto em `openIndex`, ou -1. */
function matchParen(tokens: Token[], openIndex: number): number {
  let depth = 0;
  for (let k = openIndex; k < tokens.length; k++) {
    const t = tokens[k];
    if (t.type !== 'punct') continue;
    if ('([{'.includes(t.text)) depth++;
    else if (')]}'.includes(t.text)) {
      depth--;
      if (depth === 0) return t.text === ')' ? k : -1;
    }
  }
  return -1;
}

interface Insertion {
  at: number;
  text: string;
}

export function addLoopGuards(code: string): string {
  const tokens = tokenize(code);
  const insertions: Insertion[] = [];

  for (let k = 0; k < tokens.length; k++) {
    const t = tokens[k];
    if (t.type !== 'word' || (t.text !== 'while' && t.text !== 'for')) continue;
    // Ignora acesso a propriedades, como objeto.for
    const prev = tokens[k - 1];
    if (prev && prev.type === 'punct' && prev.text === '.') continue;

    let open = k + 1;
    // for await (...)
    if (t.text === 'for' && tokens[open]?.text === 'await') open++;
    if (tokens[open]?.text !== '(') continue;
    const close = matchParen(tokens, open);
    if (close === -1) continue;

    if (t.text === 'while') {
      const inner = code.slice(tokens[open].end, tokens[close].start);
      if (!inner.trim()) continue;
      insertions.push({ at: tokens[open].end, text: `${LOOP_GUARD}() && (` });
      insertions.push({ at: tokens[close].start, text: ')' });
      continue;
    }

    // for clássico: localizar os dois ";" no nível superior
    const semicolons: number[] = [];
    let depth = 0;
    for (let j = open + 1; j < close; j++) {
      const tj = tokens[j];
      if (tj.type !== 'punct') continue;
      if ('([{'.includes(tj.text)) depth++;
      else if (')]}'.includes(tj.text)) depth--;
      else if (tj.text === ';' && depth === 0) semicolons.push(j);
    }
    if (semicolons.length !== 2) continue; // for...of / for...in percorrem coleções finitas
    const first = tokens[semicolons[0]];
    const second = tokens[semicolons[1]];
    const condition = code.slice(first.end, second.start);
    if (condition.trim()) {
      insertions.push({ at: first.end, text: ` ${LOOP_GUARD}() && (` });
      insertions.push({ at: second.start, text: ')' });
    } else {
      insertions.push({ at: first.end, text: ` ${LOOP_GUARD}()` });
    }
  }

  if (!insertions.length) return code;
  insertions.sort((a, b) => a.at - b.at);
  let result = '';
  let cursor = 0;
  for (const { at, text } of insertions) {
    result += code.slice(cursor, at) + text;
    cursor = at;
  }
  return result + code.slice(cursor);
}
