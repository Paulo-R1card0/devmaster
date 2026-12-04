import { highlight, highlightCss, highlightHtml, highlightJs, Token } from './highlight';

const join = (tokens: Token[]) => tokens.map((t) => t.text).join('');
const typeOf = (tokens: Token[], text: string) => tokens.find((t) => t.text === text)?.type;

describe('highlight', () => {
  it('should recognize JavaScript keywords, strings, numbers, comments and calls', () => {
    const code = "const total = somar(2, 'a'); // fim";
    const tokens = highlightJs(code);
    expect(join(tokens)).toBe(code);
    expect(typeOf(tokens, 'const')).toBe('keyword');
    expect(typeOf(tokens, 'somar')).toBe('function');
    expect(typeOf(tokens, '2')).toBe('number');
    expect(typeOf(tokens, "'a'")).toBe('string');
    expect(typeOf(tokens, '// fim')).toBe('comment');
  });

  it('should keep template literals as strings', () => {
    const code = 'const msg = `Olá, ${nome}`;';
    const tokens = highlightJs(code);
    expect(join(tokens)).toBe(code);
    expect(tokens.some((t) => t.type === 'string' && t.text.startsWith('`'))).toBe(true);
  });

  it('should recognize CSS selectors, properties and at-rules', () => {
    const code = '@media (min-width: 600px) {\n  .card { color: #fff; }\n}';
    const tokens = highlightCss(code);
    expect(join(tokens)).toBe(code);
    expect(typeOf(tokens, '@media')).toBe('at-rule');
    expect(typeOf(tokens, '.card')).toBe('selector');
    expect(typeOf(tokens, 'color')).toBe('property');
  });

  it('should recognize HTML tags, attributes and embedded CSS/JS', () => {
    const code =
      '<p class="nota">Oi</p>\n<style>p { color: red; }</style>\n<script>let x = 1;</script>';
    const tokens = highlightHtml(code);
    expect(join(tokens)).toBe(code);
    expect(tokens.some((t) => t.type === 'tag' && t.text.includes('p'))).toBe(true);
    expect(typeOf(tokens, 'class')).toBe('attribute');
    expect(typeOf(tokens, 'color')).toBe('property');
    expect(typeOf(tokens, 'let')).toBe('keyword');
  });

  it('should render plain text as a single token', () => {
    expect(highlight('GET /cursos HTTP/1.1', 'text')).toEqual([
      { type: 'plain', text: 'GET /cursos HTTP/1.1' },
    ]);
  });

  it('should be lossless for unusual input', () => {
    for (const lang of ['html', 'css', 'javascript'] as const) {
      for (const code of ['', '"sem fim', '/* aberto', '<div', '`${', 'a < b && c > d']) {
        expect(join(highlight(code, lang))).toBe(code);
      }
    }
  });
});
