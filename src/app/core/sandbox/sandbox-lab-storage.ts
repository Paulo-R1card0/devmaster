/**
 * Armazenamento simulado do laboratório (Etapa 10).
 *
 * O iframe do sandbox não tem `allow-same-origin`, e por isso o navegador
 * lança `SecurityError` ao acessar `localStorage` ou `sessionStorage`. O
 * isolamento é mantido; em seu lugar, esta função instala objetos com a
 * mesma interface de `Storage` (getItem, setItem, removeItem, clear, key e
 * length), que guardam os dados apenas dentro do documento.
 *
 * - `initial` é o conteúdo inicial do `localStorage` (da execução anterior na
 *   pré-visualização, ou definido pelo exercício na avaliação).
 * - `onChange` recebe uma cópia do `localStorage` após cada alteração; a
 *   pré-visualização a usa para manter os dados entre execuções, como se a
 *   página tivesse sido recarregada. Nunca chegam ao armazenamento da aplicação.
 * - Como no navegador, os valores viram texto e há uma cota: ao ultrapassá-la,
 *   `setItem` lança `QuotaExceededError`.
 *
 * Esta função é serializada com `toString()` e executada dentro do sandbox:
 * não pode depender de nada fora dela.
 */
export function installSimulatedStorage(
  scope: typeof globalThis,
  initial: Record<string, string>,
  quota: number,
  onChange: (snapshot: Record<string, string>) => void,
): void {
  const createStorage = (seed: Record<string, string>, notify: boolean): Storage => {
    const data = new Map<string, string>();
    for (const key of Object.keys(seed)) data.set(key, String(seed[key]));
    const size = () => {
      let total = 0;
      data.forEach((value, key) => (total += key.length + value.length));
      return total;
    };
    const changed = () => {
      if (!notify) return;
      const snapshot: Record<string, string> = {};
      data.forEach((value, key) => (snapshot[key] = value));
      onChange(snapshot);
    };
    const quotaError = () => {
      const message = `A cota do armazenamento simulado (${quota} caracteres) foi excedida.`;
      try {
        return new DOMException(message, 'QuotaExceededError');
      } catch {
        const e = new Error(message);
        e.name = 'QuotaExceededError';
        return e;
      }
    };
    const storage = {
      get length() {
        return data.size;
      },
      key(index: number) {
        return Array.from(data.keys())[index] ?? null;
      },
      getItem(key: string) {
        const value = data.get(String(key));
        return value === undefined ? null : value;
      },
      setItem(key: string, value: unknown) {
        const k = String(key);
        const v = String(value);
        const previous = data.get(k);
        const next = size() - (previous === undefined ? 0 : k.length + previous.length);
        if (next + k.length + v.length > quota) throw quotaError();
        data.set(k, v);
        changed();
      },
      removeItem(key: string) {
        if (data.delete(String(key))) changed();
      },
      clear() {
        if (data.size === 0) return;
        data.clear();
        changed();
      },
    };
    return storage as unknown as Storage;
  };

  const define = (name: 'localStorage' | 'sessionStorage', value: Storage) => {
    try {
      Object.defineProperty(scope, name, { value, configurable: true, enumerable: true });
    } catch {
      /* propriedade não configurável: o acesso continua lançando SecurityError */
    }
  };
  define('localStorage', createStorage(initial, true));
  define('sessionStorage', createStorage({}, false));
}
