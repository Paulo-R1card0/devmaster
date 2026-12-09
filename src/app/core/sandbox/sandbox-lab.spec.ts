import { installSimulatedApi } from './sandbox-lab-api';
import { installSimulatedStorage } from './sandbox-lab-storage';

const API = 'https://api.devmaster.example';

/** Escopo isolado: fetch, Response e Headers do ambiente de teste, sem tocar no global. */
function apiScope() {
  const scope = { fetch: globalThis.fetch, Response, Headers } as unknown as typeof globalThis;
  installSimulatedApi(scope);
  return scope.fetch;
}

describe('API simulada do laboratório', () => {
  it('should answer the reserved host with real responses, status and headers', async () => {
    const fetch = apiScope();
    const response = await fetch(`${API}/cursos?nivel=intermediario&atraso=0`);
    expect(response.ok).toBe(true);
    expect(response.headers.get('Content-Type')).toContain('application/json');
    const cursos = await response.json();
    expect(cursos.length).toBeGreaterThan(0);
    expect(cursos.every((c: { nivel: string }) => c.nivel === 'intermediario')).toBe(true);
    expect(response.headers.get('X-Total-Count')).toBe(String(cursos.length));

    const one = await fetch(`${API}/cursos/1?atraso=0`);
    expect((await one.json()).id).toBe(1);
    const missing = await fetch(`${API}/cursos/999?atraso=0`);
    expect(missing.status).toBe(404);
    expect(missing.ok).toBe(false);
    expect((await missing.json()).erro).toContain('999');
  });

  it('should wait 300 ms by default, so loading states can be seen', async () => {
    const fetch = apiScope();
    const settled = (p: Promise<unknown>, ms: number) =>
      Promise.race([p.then(() => true), new Promise((r) => setTimeout(() => r(false), ms))]);
    expect(await settled(fetch(`${API}/cursos`), 150)).toBe(false);
    expect(await settled(fetch(`${API}/cursos?atraso=0`), 150)).toBe(true);
  });

  it('should simulate HTTP errors, network failures, invalid JSON and cancellation', async () => {
    const fetch = apiScope();
    expect((await fetch(`${API}/cursos?status=503&atraso=0`)).status).toBe(503);
    await expect(fetch(`${API}/cursos?falha=rede&atraso=0`)).rejects.toThrow(TypeError);
    const invalid = await fetch(`${API}/json-invalido?atraso=0`);
    await expect(invalid.json()).rejects.toThrow(SyntaxError);

    const controller = new AbortController();
    const pending = fetch(`${API}/cursos?atraso=2000`, { signal: controller.signal });
    controller.abort();
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('should create resources with POST and validate the body', async () => {
    const fetch = apiScope();
    const post = (body: string) =>
      fetch(`${API}/tarefas?atraso=0`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
    const created = await post(JSON.stringify({ titulo: 'Estudar async' }));
    expect(created.status).toBe(201);
    expect((await created.json()).titulo).toBe('Estudar async');
    expect((await post('{titulo')).status).toBe(400);
    expect((await post(JSON.stringify({ titulo: '  ' }))).status).toBe(422);
    expect((await fetch(`${API}/cursos?atraso=0`, { method: 'DELETE' })).status).toBe(405);
  });

  it('should never reach the network: other hosts fail like a connection error', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const native = vi.fn();
    const scope = { fetch: native, Response, Headers } as unknown as typeof globalThis;
    installSimulatedApi(scope);
    await expect(scope.fetch('https://exemplo.com/dados')).rejects.toThrow('Failed to fetch');
    await expect(scope.fetch('/cursos')).rejects.toThrow(/endereço completo/);
    expect(native).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('não acessa a internet'));
    warn.mockRestore();
  });
});

describe('Armazenamento simulado do laboratório', () => {
  function storageScope(initial: Record<string, string> = {}, quota = 1000) {
    const changes: Record<string, string>[] = [];
    const scope = {} as typeof globalThis;
    installSimulatedStorage(scope, initial, quota, (s) => changes.push(s));
    return { local: scope.localStorage, session: scope.sessionStorage, changes };
  }

  it('should behave like Storage: text values, keys, length, remove and clear', () => {
    const { local, changes } = storageScope({ tema: 'escuro' });
    expect(local.getItem('tema')).toBe('escuro');
    expect(local.getItem('nada')).toBeNull();
    local.setItem('n', 5 as unknown as string);
    expect(local.getItem('n')).toBe('5');
    local.setItem('obj', {} as unknown as string);
    expect(local.getItem('obj')).toBe('[object Object]');
    expect(local.length).toBe(3);
    expect(local.key(0)).toBe('tema');
    local.removeItem('obj');
    local.clear();
    expect(local.length).toBe(0);
    expect(changes.at(-1)).toEqual({});
    expect(changes.length).toBe(4);
  });

  it('should enforce the quota with QuotaExceededError', () => {
    const { local } = storageScope({}, 20);
    local.setItem('a', '1234567890');
    expect(() => local.setItem('b', '1234567890')).toThrow(
      expect.objectContaining({ name: 'QuotaExceededError' }),
    );
    expect(local.getItem('b')).toBeNull();
  });

  it('should keep sessionStorage apart and never report its changes', () => {
    const { local, session, changes } = storageScope();
    session.setItem('aba', '1');
    expect(local.getItem('aba')).toBeNull();
    expect(changes).toEqual([]);
  });
});
