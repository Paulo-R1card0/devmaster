import {
  buildSandboxDocument,
  buildTestsScript,
  createToken,
  SANDBOX_CSP,
  SANDBOX_PERMISSIONS,
  scriptSafeJson,
} from './sandbox-document';
import { sandboxRuntime } from './sandbox-runtime';

const base = { token: 't0k3n', parentOrigin: 'http://localhost', mode: 'preview' as const };

describe('sandbox document', () => {
  it('should never grant same-origin, top navigation or popups', () => {
    expect(SANDBOX_PERMISSIONS.split(' ').sort()).toEqual(['allow-forms', 'allow-scripts']);
  });

  it('should declare a restrictive CSP', () => {
    for (const directive of [
      "default-src 'none'",
      "connect-src 'none'",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'none'",
    ]) {
      expect(SANDBOX_CSP).toContain(directive);
    }
    expect(SANDBOX_CSP).not.toMatch(/unsafe-eval/);
  });

  it('should put the CSP and the runtime before the student code', () => {
    const doc = buildSandboxDocument({ ...base, files: { html: '<h1>Oi</h1>' } });
    expect(doc.startsWith('<!DOCTYPE html><meta http-equiv="Content-Security-Policy"')).toBe(true);
    expect(doc.indexOf('<h1>Oi</h1>')).toBeGreaterThan(doc.indexOf('</script>'));
  });

  it('should keep the student doctype and not add another one', () => {
    const doc = buildSandboxDocument({
      ...base,
      files: { html: '<!doctype html>\n<html><body></body></html>' },
    });
    expect(doc.match(/<!doctype/gi)?.length).toBe(1);
  });

  it('should not let CSS or JS close the runtime script', () => {
    const doc = buildSandboxDocument({
      ...base,
      files: { css: '</style><script>alert(1)</script>', javascript: 'const s = "</script><b>";' },
    });
    const runtime = doc.slice(doc.indexOf('<script>'), doc.indexOf('</script>'));
    expect(runtime).not.toContain('</script');
    expect(runtime).not.toContain('<b>');
    expect(doc.match(/<\/script>/g)?.length).toBe(1);
  });

  it('should add loop guards to the student JavaScript', () => {
    const doc = buildSandboxDocument({ ...base, files: { javascript: 'while (true) {}' } });
    expect(doc).toContain('__dmLoop');
  });

  it('should include author tests only in evaluation mode', () => {
    const checks = [
      { id: 'a', kind: 'test' as const, code: 'assert(1)', description: '', hint: '' },
    ];
    expect(buildSandboxDocument({ ...base, files: {}, checks })).not.toContain('__dmTests = {"a"');
    expect(buildSandboxDocument({ ...base, mode: 'evaluate', files: {}, checks })).toContain(
      'assert(1)',
    );
    expect(buildTestsScript(checks)).toContain('"a": async function (assert, equal)');
  });

  it('should escape characters that could break out of a script element', () => {
    expect(scriptSafeJson({ a: '</script>&\u2028' })).not.toMatch(/[<>&\u2028]/);
  });

  it('should serialize a runtime that depends on no compiler helpers', () => {
    // A função roda isolada no iframe: referências a auxiliares do compilador quebrariam a execução.
    expect(sandboxRuntime.toString()).not.toMatch(
      /\b__(spread|rest|async|await|publicField|objRest)\w*/,
    );
  });

  it('should create unpredictable tokens', () => {
    const a = createToken();
    expect(a).toMatch(/^[0-9a-f]{32}$/);
    expect(createToken()).not.toBe(a);
  });
});
