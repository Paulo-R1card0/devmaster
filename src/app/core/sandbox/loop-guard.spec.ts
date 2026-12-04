import { addLoopGuards, LOOP_GUARD } from './loop-guard';

const G = `${LOOP_GUARD}()`;

describe('addLoopGuards', () => {
  it('should guard while conditions', () => {
    expect(addLoopGuards('while (x < 3) { x++; }')).toBe(`while (${G} && (x < 3)) { x++; }`);
  });

  it('should guard the middle part of classic for loops', () => {
    expect(addLoopGuards('for (let i = 0; i < 3; i++) {}')).toBe(
      `for (let i = 0; ${G} && ( i < 3); i++) {}`,
    );
  });

  it('should guard for loops without a condition', () => {
    expect(addLoopGuards('for (;;) {}')).toBe(`for (; ${G};) {}`);
  });

  it('should guard do...while loops', () => {
    expect(addLoopGuards('do { x++; } while (x < 3);')).toBe(
      `do { x++; } while (${G} && (x < 3));`,
    );
  });

  it('should leave for...of and for...in untouched', () => {
    const code = 'for (const a of list) {}\nfor (const k in obj) {}';
    expect(addLoopGuards(code)).toBe(code);
  });

  it('should ignore loop keywords inside strings, comments, templates and regex', () => {
    const code = [
      "const a = 'while (true) {}';",
      '// for (;;) {}',
      '/* while (1) */',
      'const t = `for (;;) ${"while(1)"}`;',
      'const r = /while (x)/;',
      'obj.while(1);',
    ].join('\n');
    expect(addLoopGuards(code)).toBe(code);
  });

  it('should keep parentheses balanced in nested conditions', () => {
    const out = addLoopGuards('while (f(a, (b)) && g()) {}');
    expect(out).toBe(`while (${G} && (f(a, (b)) && g())) {}`);
  });

  it('should guard nested loops', () => {
    const out = addLoopGuards('for (let i = 0; i < 2; i++) { while (ok) {} }');
    expect(out.match(new RegExp(LOOP_GUARD, 'g'))?.length).toBe(2);
  });
});
