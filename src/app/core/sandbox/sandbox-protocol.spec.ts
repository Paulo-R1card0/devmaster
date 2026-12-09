import {
  parseSandboxMessage,
  SANDBOX_SOURCE,
  sanitizeStorage,
  STORAGE_MAX_KEYS,
  STORAGE_QUOTA,
} from './sandbox-protocol';

const TOKEN = 'abc123';
const msg = (type: string, payload: unknown, extra: Record<string, unknown> = {}) => ({
  source: SANDBOX_SOURCE,
  token: TOKEN,
  type,
  payload,
  ...extra,
});

describe('parseSandboxMessage', () => {
  it('should reject messages without the protocol id or with another token', () => {
    expect(parseSandboxMessage({ ...msg('ready', null), source: 'outro' }, TOKEN)).toBeNull();
    expect(parseSandboxMessage({ ...msg('ready', null), token: 'forjado' }, TOKEN)).toBeNull();
    expect(parseSandboxMessage('texto', TOKEN)).toBeNull();
    expect(parseSandboxMessage(null, TOKEN)).toBeNull();
  });

  it('should reject unknown types and invalid console levels', () => {
    expect(parseSandboxMessage(msg('navigate', { url: '/' }), TOKEN)).toBeNull();
    expect(parseSandboxMessage(msg('console', { level: 'eval', text: 'x' }), TOKEN)).toBeNull();
    expect(parseSandboxMessage(msg('console', { level: 'log', text: 42 }), TOKEN)).toBeNull();
  });

  it('should accept valid console and error messages, dropping unknown fields', () => {
    expect(
      parseSandboxMessage(msg('console', { level: 'warn', text: 'oi', html: '<b>' }), TOKEN),
    ).toEqual({ type: 'console', payload: { level: 'warn', text: 'oi' } });
    expect(
      parseSandboxMessage(
        msg('error', { name: 'TypeError', message: 'x', line: 3, extra: 1 }),
        TOKEN,
      ),
    ).toEqual({ type: 'error', payload: { name: 'TypeError', message: 'x', line: 3 } });
  });

  it('should limit text sizes and list lengths in results', () => {
    const long = 'a'.repeat(5000);
    const parsed = parseSandboxMessage(
      msg('result', {
        checks: Array.from({ length: 500 }, (_, i) => ({
          id: `c${i}`,
          passed: 'yes',
          detail: long,
        })),
        console: [long, 3, 'ok'],
        errors: [{ name: 'Error', message: long }, { bad: true }],
        timedOut: 'sim',
      }),
      TOKEN,
    );
    expect(parsed?.type).toBe('result');
    if (parsed?.type !== 'result') return;
    expect(parsed.payload.checks.length).toBe(200);
    expect(parsed.payload.checks[0].passed).toBe(false);
    expect(parsed.payload.checks[0].detail?.length).toBe(300);
    expect(parsed.payload.console).toEqual(['a'.repeat(2000), 'ok']);
    expect(parsed.payload.errors.length).toBe(1);
    expect(parsed.payload.timedOut).toBe(false);
  });
});

describe('localStorage simulado: mensagem de armazenamento', () => {
  it('should accept only string values within the limits', () => {
    expect(parseSandboxMessage(msg('storage', { tarefas: '[]', tema: 'escuro' }), TOKEN)).toEqual({
      type: 'storage',
      payload: { tarefas: '[]', tema: 'escuro' },
    });
    expect(parseSandboxMessage(msg('storage', { n: 1 }), TOKEN)).toBeNull();
    expect(parseSandboxMessage(msg('storage', ['a']), TOKEN)).toBeNull();
    expect(
      parseSandboxMessage(msg('storage', { grande: 'x'.repeat(STORAGE_QUOTA + 1) }), TOKEN),
    ).toBeNull();
    const many = Object.fromEntries(
      Array.from({ length: STORAGE_MAX_KEYS + 1 }, (_, i) => [`k${i}`, '']),
    );
    expect(sanitizeStorage(many)).toBeNull();
  });
});
