import { ExecutionEnvironment, SandboxCheck } from '../models/exercise.model';

/** Identifica as mensagens do sandbox entre outras que a janela possa receber. */
export const SANDBOX_SOURCE = 'devmaster-sandbox';

export type SandboxMode = 'preview' | 'evaluate';

/** Configuração enviada ao runtime, embutida no documento do iframe. */
export interface RuntimeConfig {
  token: string;
  /** Origem da aplicação: o iframe só envia mensagens para ela. */
  parentOrigin: string;
  mode: SandboxMode;
  environment: ExecutionEnvironment;
  css: string;
  /** JavaScript do aluno, já com a proteção contra laços infinitos. */
  js: string;
  /** Script com os testes do autor (`self.__dmTests = {...}`), quando houver. */
  tests: string;
  checks: readonly SandboxCheck[];
  /** Tempo máximo de um trecho síncrono em laço, em ms. */
  loopLimitMs: number;
  /** Tempo máximo do Worker (ambiente `js`), em ms. */
  workerTimeoutMs: number;
  /** Conteúdo inicial do localStorage simulado (ver sandbox-lab-storage.ts). */
  storage: Record<string, string>;
  /** Cota do localStorage simulado, em caracteres (STORAGE_QUOTA). */
  storageQuota: number;
}

export interface ConsoleEntry {
  level: 'log' | 'info' | 'warn' | 'error';
  text: string;
}

export interface RuntimeError {
  name: string;
  message: string;
  line?: number;
}

export interface RawCheckResult {
  id: string;
  passed: boolean;
  detail?: string;
}

export interface RuntimeResult {
  checks: RawCheckResult[];
  console: string[];
  errors: RuntimeError[];
  timedOut: boolean;
}

export type SandboxMessage =
  | { type: 'console'; payload: ConsoleEntry }
  | { type: 'error'; payload: RuntimeError }
  | { type: 'ready'; payload: null }
  | { type: 'result'; payload: RuntimeResult }
  | { type: 'storage'; payload: Record<string, string> };

/**
 * Limites do localStorage simulado. A cota vale dentro do sandbox; a
 * validação da mensagem descarta qualquer cópia que a ultrapasse.
 */
export const STORAGE_QUOTA = 100_000;
export const STORAGE_MAX_KEYS = 100;

/** Cópia do localStorage simulado, validada: só texto e dentro dos limites. */
export function sanitizeStorage(value: unknown): Record<string, string> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length > STORAGE_MAX_KEYS) return null;
  const result: Record<string, string> = {};
  let total = 0;
  for (const [key, item] of entries) {
    if (typeof item !== 'string') return null;
    total += key.length + item.length;
    if (total > STORAGE_QUOTA) return null;
    result[key] = item;
  }
  return result;
}

const MAX_TEXT = 2000;
const MAX_ITEMS = 200;
const LEVELS = new Set(['log', 'info', 'warn', 'error']);

const text = (value: unknown, max = MAX_TEXT): string | null =>
  typeof value === 'string' ? value.slice(0, max) : null;

function sanitizeError(value: unknown): RuntimeError | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  const name = text(v['name'], 100);
  const message = text(v['message']);
  if (name === null || message === null) return null;
  const line = typeof v['line'] === 'number' && Number.isFinite(v['line']) ? v['line'] : undefined;
  return { name, message, line };
}

/**
 * Valida a estrutura de uma mensagem vinda do iframe. A origem, a janela de
 * origem e o token são verificados antes, por quem recebe o evento.
 * Campos desconhecidos são descartados e textos são limitados em tamanho:
 * o conteúdo é tratado como dado não confiável e exibido apenas como texto.
 */
export function parseSandboxMessage(data: unknown, token: string): SandboxMessage | null {
  if (!data || typeof data !== 'object') return null;
  const d = data as Record<string, unknown>;
  if (d['source'] !== SANDBOX_SOURCE || d['token'] !== token) return null;
  const payload = d['payload'];

  switch (d['type']) {
    case 'ready':
      return { type: 'ready', payload: null };
    case 'console': {
      const p = payload as Record<string, unknown> | null;
      const level = p?.['level'];
      const t = text(p?.['text']);
      if (typeof level !== 'string' || !LEVELS.has(level) || t === null) return null;
      return { type: 'console', payload: { level: level as ConsoleEntry['level'], text: t } };
    }
    case 'error': {
      const error = sanitizeError(payload);
      return error ? { type: 'error', payload: error } : null;
    }
    case 'result': {
      const p = payload as Record<string, unknown> | null;
      if (!p || !Array.isArray(p['checks'])) return null;
      const checks: RawCheckResult[] = [];
      for (const c of p['checks'].slice(0, MAX_ITEMS)) {
        const id = text((c as Record<string, unknown>)?.['id'], 100);
        if (id === null) continue;
        const detail = text((c as Record<string, unknown>)['detail'], 300);
        checks.push({
          id,
          passed: (c as Record<string, unknown>)['passed'] === true,
          ...(detail !== null ? { detail } : {}),
        });
      }
      const consoleLines = Array.isArray(p['console'])
        ? p['console']
            .slice(0, MAX_ITEMS)
            .map((line) => text(line))
            .filter((line): line is string => line !== null)
        : [];
      const errors = Array.isArray(p['errors'])
        ? p['errors']
            .slice(0, 50)
            .map(sanitizeError)
            .filter((e): e is RuntimeError => e !== null)
        : [];
      return {
        type: 'result',
        payload: { checks, console: consoleLines, errors, timedOut: p['timedOut'] === true },
      };
    }
    case 'storage': {
      const storage = sanitizeStorage(payload);
      return storage ? { type: 'storage', payload: storage } : null;
    }
    default:
      return null;
  }
}
