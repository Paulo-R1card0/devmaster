import { CodeFiles, ExecutionEnvironment, SandboxCheck } from '../models/exercise.model';
import { addLoopGuards } from './loop-guard';
import { RuntimeConfig, sanitizeStorage, SandboxMode, STORAGE_QUOTA } from './sandbox-protocol';
import { installSimulatedApi } from './sandbox-lab-api';
import { installSimulatedStorage } from './sandbox-lab-storage';
import { sandboxRuntime } from './sandbox-runtime';

/**
 * Content Security Policy do documento do aluno.
 * - Sem rede: fetch, XHR, WebSocket e beacons bloqueados (connect-src 'none').
 * - Scripts e estilos apenas embutidos; Workers apenas de blob (criados pelo runtime).
 * - Imagens e mídias podem vir de https, data e blob, para as aulas de imagens.
 *   Não carregam código e não têm acesso a dados da aplicação.
 * - Sem plugins, frames internos, base ou envio de formulários.
 */
export const SANDBOX_CSP = [
  "default-src 'none'",
  "script-src 'unsafe-inline' blob:",
  'worker-src blob:',
  "style-src 'unsafe-inline'",
  'img-src https: data: blob:',
  'media-src https: data: blob:',
  'font-src data:',
  "connect-src 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "manifest-src 'none'",
].join('; ');

/**
 * Permissões do iframe:
 * - allow-scripts: executa o código do aluno;
 * - allow-forms: dispara o evento submit (o envio real é bloqueado pela CSP);
 * - SEM allow-same-origin: o documento tem origem opaca ("null"), então não
 *   acessa localStorage, cookies, IndexedDB nem o DOM da aplicação (o
 *   localStorage visto pelo aluno é simulado: ver sandbox-lab-storage.ts);
 * - SEM allow-top-navigation, allow-popups e allow-modals.
 */
export const SANDBOX_PERMISSIONS = 'allow-scripts allow-forms';

/** Recursos do navegador negados ao iframe (Permissions Policy). */
export const SANDBOX_ALLOW = "camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'";

export interface SandboxDocumentOptions {
  files: CodeFiles;
  mode: SandboxMode;
  token: string;
  parentOrigin: string;
  environment?: ExecutionEnvironment;
  checks?: readonly SandboxCheck[];
  loopLimitMs?: number;
  workerTimeoutMs?: number;
  /** Conteúdo inicial do localStorage simulado. */
  storage?: Record<string, string>;
}

/** JSON seguro para ficar dentro de <script>: nada pode fechar a tag. */
export function scriptSafeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Script com os testes escritos pelo autor dos exercícios (conteúdo da
 * plataforma, não do aluno). Cada teste vira uma função executada no sandbox.
 */
export function buildTestsScript(checks: readonly SandboxCheck[]): string {
  const entries = checks
    .filter((c) => c.kind === 'test')
    .map((c) => `${JSON.stringify(c.id)}: async function (assert, equal) {\n${c.code}\n}`);
  return entries.length ? `self.__dmTests = {\n${entries.join(',\n')}\n};` : '';
}

/**
 * Monta o documento executado no iframe (atributo srcdoc).
 *
 * O HTML do aluno é mantido como ele escreveu, para que a estrutura
 * (DOCTYPE, html, head e body) possa ser avaliada. A política de segurança e
 * o runtime entram antes dele; CSS e JavaScript não são concatenados ao HTML:
 * vão como texto dentro da configuração e são injetados pelo runtime.
 */
export function buildSandboxDocument(options: SandboxDocumentOptions): string {
  const html = options.files.html ?? '';
  const doctypeMatch = /^\s*(<!doctype[^>]*>)/i.exec(html);
  // Fragmentos (sem <html>) recebem um DOCTYPE para renderizar no modo padrão.
  const doctype = doctypeMatch
    ? doctypeMatch[1]
    : /<html[\s>]/i.test(html)
      ? ''
      : '<!DOCTYPE html>';
  const body = doctypeMatch ? html.slice(doctypeMatch[0].length) : html;
  const checks = options.checks ?? [];

  const config: RuntimeConfig = {
    token: options.token,
    parentOrigin: options.parentOrigin,
    mode: options.mode,
    environment: options.environment ?? 'dom',
    css: options.files.css ?? '',
    js: addLoopGuards(options.files.javascript ?? ''),
    tests: options.mode === 'evaluate' ? buildTestsScript(checks) : '',
    checks,
    loopLimitMs: options.loopLimitMs ?? 1000,
    workerTimeoutMs: options.workerTimeoutMs ?? 3000,
    storage: sanitizeStorage(options.storage ?? {}) ?? {},
    storageQuota: STORAGE_QUOTA,
  };

  const csp = SANDBOX_CSP.replace(/"/g, '&quot;');
  // Código da plataforma serializado para dentro do iframe.
  const fn = (f: (...args: never[]) => unknown) => f.toString().replace(/<\//g, '<\\/');
  // Os elementos do runtime se removem ao iniciar, para não interferir nas
  // verificações de estrutura. A CSP continua valendo depois da remoção.
  const runtime =
    `<script>(${fn(sandboxRuntime)})(${scriptSafeJson(config)}, ${fn(installSimulatedApi)}, ${fn(installSimulatedStorage)});` +
    `document.currentScript.previousElementSibling.remove();document.currentScript.remove();</script>`;

  return `${doctype}<meta http-equiv="Content-Security-Policy" content="${csp}">${runtime}${body}`;
}

export function createToken(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}
