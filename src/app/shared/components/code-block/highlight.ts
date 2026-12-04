import { CodeLanguage } from '../../../core/models/lesson-content.model';

// Destaque de sintaxe leve para HTML, CSS e JavaScript.
// Produz tokens de texto (nunca HTML), então o resultado é exibido com
// interpolação segura. Unir os textos dos tokens devolve o código original.

export type TokenType =
  | 'plain'
  | 'comment'
  | 'keyword'
  | 'string'
  | 'number'
  | 'function'
  | 'operator'
  | 'punctuation'
  | 'tag'
  | 'attribute'
  | 'selector'
  | 'property'
  | 'at-rule';

export interface Token {
  type: TokenType;
  text: string;
}

type Rule = [TokenType | ((match: string, rest: string) => TokenType), RegExp];

const JS_KEYWORDS = new Set(
  (
    'async await break case catch class const continue debugger default delete do else export ' +
    'extends finally for from function if import in instanceof let new of return static super ' +
    'switch this throw try typeof var void while yield true false null undefined'
  ).split(' '),
);

function scan(code: string, rules: readonly Rule[], tokens: Token[] = []): Token[] {
  let index = 0;
  outer: while (index < code.length) {
    for (const [type, pattern] of rules) {
      pattern.lastIndex = index;
      const match = pattern.exec(code);
      if (match && match[0].length) {
        const text = match[0];
        push(
          tokens,
          typeof type === 'function' ? type(text, code.slice(index + text.length)) : type,
          text,
        );
        index += text.length;
        continue outer;
      }
    }
    push(tokens, 'plain', code[index]);
    index++;
  }
  return tokens;
}

/** Junta tokens vizinhos do mesmo tipo para gerar menos elementos. */
function push(tokens: Token[], type: TokenType, text: string): void {
  const last = tokens[tokens.length - 1];
  if (last && last.type === type) last.text += text;
  else tokens.push({ type, text });
}

const JS_RULES: readonly Rule[] = [
  ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
  ['string', /`(?:\\[\s\S]|[^\\`])*`|'(?:\\.|[^\\'\n])*'|"(?:\\.|[^\\"\n])*"/y],
  ['number', /\b\d[\d_]*(?:\.\d+)?\b/y],
  [
    (word, rest) =>
      JS_KEYWORDS.has(word) ? 'keyword' : /^\s*\(/.test(rest) ? 'function' : 'plain',
    /[A-Za-z_$][\w$]*/y,
  ],
  ['operator', /=>|[=+\-*/%<>!&|?:]+/y],
  ['punctuation', /[{}()[\];,.]/y],
];

export function highlightJs(code: string): Token[] {
  return scan(code, JS_RULES);
}

const CSS_VALUE_RULES: readonly Rule[] = [
  ['comment', /\/\*[\s\S]*?\*\//y],
  ['string', /'[^'\n]*'|"[^"\n]*"/y],
  ['number', /#[0-9a-fA-F]{3,8}\b|-?(?:\d*\.)?\d+(?:%|[a-zA-Z]+)?/y],
  ['property', /--[\w-]+/y],
  ['keyword', /!important/y],
  [(_, rest) => (rest.startsWith('(') ? 'function' : 'plain'), /[a-zA-Z][\w-]*/y],
  ['punctuation', /[(),:]/y],
];

export function highlightCss(code: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  while (index < code.length) {
    const char = code[index];
    if (code.startsWith('/*', index)) {
      const end = code.indexOf('*/', index + 2);
      const stop = end === -1 ? code.length : end + 2;
      push(tokens, 'comment', code.slice(index, stop));
      index = stop;
    } else if (/\s/.test(char)) {
      push(tokens, 'plain', char);
      index++;
    } else if ('{};'.includes(char)) {
      push(tokens, 'punctuation', char);
      index++;
    } else {
      // Trecho até o próximo `{`, `}` ou `;`: seletor, regra @ ou declaração.
      let end = index;
      let depth = 0;
      while (end < code.length) {
        const c = code[end];
        if (c === '(') depth++;
        else if (c === ')') depth--;
        else if (depth <= 0 && '{};'.includes(c)) break;
        else if (code.startsWith('/*', end) && depth <= 0) break;
        end++;
      }
      const chunk = code.slice(index, end);
      const terminator = code[end];
      if (chunk.startsWith('@')) {
        const name = chunk.match(/^@[\w-]+/)![0];
        push(tokens, 'at-rule', name);
        scan(chunk.slice(name.length), CSS_VALUE_RULES, tokens);
      } else if (terminator === '{' || !chunk.includes(':')) {
        const trimmed = chunk.trimEnd();
        push(tokens, 'selector', trimmed);
        push(tokens, 'plain', chunk.slice(trimmed.length));
      } else {
        const colon = chunk.indexOf(':');
        push(tokens, 'property', chunk.slice(0, colon));
        push(tokens, 'punctuation', ':');
        scan(chunk.slice(colon + 1), CSS_VALUE_RULES, tokens);
      }
      index = end;
    }
  }
  return tokens;
}

export function highlightHtml(code: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  while (index < code.length) {
    if (code.startsWith('<!--', index)) {
      const end = code.indexOf('-->', index);
      const stop = end === -1 ? code.length : end + 3;
      push(tokens, 'comment', code.slice(index, stop));
      index = stop;
      continue;
    }
    const tag = /<(\/?)([a-zA-Z!][\w-]*)/y;
    tag.lastIndex = index;
    const open = tag.exec(code);
    if (!open) {
      const next = code.indexOf('<', index + 1);
      const stop = next === -1 ? code.length : next;
      push(tokens, 'plain', code.slice(index, stop));
      index = stop;
      continue;
    }
    push(tokens, 'punctuation', `<${open[1]}`);
    push(tokens, 'tag', open[2]);
    index += open[0].length;
    // Atributos até o fechamento da tag.
    const attr = /\s+|[^\s=>/"']+|=|"[^"]*"|'[^']*'|\/?>|\//y;
    while (index < code.length) {
      attr.lastIndex = index;
      const part = attr.exec(code);
      if (!part) break;
      const text = part[0];
      index += text.length;
      if (text.endsWith('>')) {
        push(tokens, 'punctuation', text);
        break;
      }
      const type: TokenType = /^\s/.test(text)
        ? 'plain'
        : text === '=' || text === '/'
          ? 'punctuation'
          : /^["']/.test(text)
            ? 'string'
            : 'attribute';
      push(tokens, type, text);
    }
    // Conteúdo de <style> e <script> recebe o destaque da própria linguagem.
    const name = open[2].toLowerCase();
    if (!open[1] && (name === 'style' || name === 'script')) {
      const close = code.toLowerCase().indexOf(`</${name}`, index);
      const stop = close === -1 ? code.length : close;
      const inner = code.slice(index, stop);
      for (const token of name === 'style' ? highlightCss(inner) : highlightJs(inner)) {
        push(tokens, token.type, token.text);
      }
      index = stop;
    }
  }
  return tokens;
}

export function highlight(code: string, language: CodeLanguage): Token[] {
  switch (language) {
    case 'html':
      return highlightHtml(code);
    case 'css':
      return highlightCss(code);
    case 'javascript':
      return highlightJs(code);
    case 'text':
      return code ? [{ type: 'plain', text: code }] : [];
  }
}
