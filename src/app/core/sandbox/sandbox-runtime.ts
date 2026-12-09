import type { RuntimeConfig } from './sandbox-protocol';
import type { SandboxCheck } from '../models/exercise.model';
import type { installSimulatedApi } from './sandbox-lab-api';
import type { installSimulatedStorage } from './sandbox-lab-storage';

/**
 * Runtime executado DENTRO do iframe isolado (origem opaca, sem acesso à
 * aplicação). Esta função é serializada com `toString()` e embutida no
 * documento do sandbox; por isso não pode depender de nada fora dela.
 *
 * Responsabilidades:
 * - capturar console, erros e diálogos (alert/prompt/confirm);
 * - injetar o CSS e o JavaScript do aluno como texto (nunca como HTML);
 * - definir a proteção contra laços infinitos;
 * - no modo de avaliação, executar os critérios e devolver o resultado;
 * - no ambiente `js`, rodar o código em um Web Worker com tempo limite;
 * - instalar a API e o armazenamento simulados (as funções chegam como
 *   parâmetros porque também são serializadas para dentro do iframe).
 *
 * A única saída é `parent.postMessage`, sempre para a origem da aplicação.
 */
export function sandboxRuntime(
  config: RuntimeConfig,
  installApi: typeof installSimulatedApi,
  installStorage: typeof installSimulatedStorage,
): void {
  // Atenção: esta função é serializada com toString() e executada no iframe.
  // Não use espalhamento de objetos ({ ...x }) nem recursos que o compilador
  // converta em funções auxiliares externas: elas não existem lá dentro.
  const SOURCE = 'devmaster-sandbox';
  const MAX_LINES = 200;
  const consoleLines: string[] = [];
  const errors: { name: string; message: string; line?: number }[] = [];
  const nativeConsole = {
    log: console.log.bind(console),
    info: console.info.bind(console),
    warn: console.warn.bind(console),
    error: console.error.bind(console),
  };

  const send = (type: string, payload: unknown) => {
    try {
      parent.postMessage(
        { source: SOURCE, token: config.token, type, payload },
        config.parentOrigin,
      );
    } catch {
      /* janela principal indisponível */
    }
  };

  const format = (value: unknown): string => {
    if (typeof value === 'string') return value;
    if (value === undefined) return 'undefined';
    if (typeof value === 'function') return `ƒ ${value.name || 'anônima'}()`;
    if (typeof value === 'symbol' || typeof value === 'bigint') return String(value);
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    if (typeof Element !== 'undefined' && value instanceof Element) {
      return `<${value.tagName.toLowerCase()}>`;
    }
    if (value && typeof value === 'object') {
      try {
        return JSON.stringify(value, (_k, v) => (v === undefined ? 'undefined' : v));
      } catch {
        return Object.prototype.toString.call(value);
      }
    }
    return String(value);
  };

  // Na pré-visualização, cada linha vira uma mensagem para a janela principal.
  // Um console.log dentro de setInterval geraria mensagens sem fim: depois do
  // limite, o sandbox para de enviar e avisa uma única vez.
  const MAX_SENT = 500;
  let sent = 0;
  const sendLimited = (type: string, payload: unknown) => {
    if (sent < MAX_SENT) {
      sent++;
      send(type, payload);
    } else if (sent === MAX_SENT) {
      sent++;
      send('console', {
        level: 'warn',
        text: `Saída interrompida: mais de ${MAX_SENT} mensagens. Verifique laços e temporizadores (setInterval).`,
      });
    }
  };

  const record = (level: 'log' | 'info' | 'warn' | 'error', text: string) => {
    const line = text.slice(0, 2000);
    if (consoleLines.length < MAX_LINES) consoleLines.push(line);
    if (config.mode === 'preview') sendLimited('console', { level, text: line });
  };

  const recordError = (name: string, message: string, line?: number) => {
    const clean = String(message)
      .replace(/^Uncaught\s+/, '')
      .replace(/^[A-Za-z]*Error:\s*/, '')
      .replace(/^Failed to execute '[^']+' on '[^']+':\s*/, '');
    const error = { name, message: clean, line };
    if (errors.length < 50) errors.push(error);
    if (config.mode === 'preview') sendLimited('error', error);
  };

  // Console e diálogos. console.group recua as linhas seguintes até groupEnd.
  let depth = 0;
  const indented = (text: string) => '  '.repeat(depth) + text;
  for (const level of ['log', 'info', 'warn', 'error'] as const) {
    console[level] = (...args: unknown[]) => {
      record(level, indented(args.map(format).join(' ')));
      nativeConsole[level](...args);
    };
  }
  console.debug = console.log;
  console.assert = (condition?: boolean, ...args: unknown[]) => {
    if (condition) return;
    const detail = args.length ? `: ${args.map(format).join(' ')}` : '';
    record('error', indented(`Falha na asserção${detail}`));
  };
  const openGroup = (...args: unknown[]) => {
    record('log', indented(`▾ ${args.length ? args.map(format).join(' ') : 'grupo'}`));
    depth = Math.min(depth + 1, 10);
  };
  console.group = openGroup;
  console.groupCollapsed = openGroup;
  console.groupEnd = () => {
    depth = Math.max(depth - 1, 0);
  };
  // console.table vira uma tabela de texto: uma linha por item (até 50) e uma
  // coluna por propriedade; valores primitivos ficam na coluna "Valor".
  console.table = (data?: unknown, columns?: readonly string[]) => {
    if (!data || typeof data !== 'object') {
      console.log(data);
      return;
    }
    const keys = Object.keys(data).slice(0, 50);
    const rows = keys.map((key) => (data as Record<string, unknown>)[key]);
    const cols: string[] = [];
    let hasValue = false;
    for (const row of rows) {
      if (row && typeof row === 'object') {
        for (const col of Object.keys(row)) if (cols.indexOf(col) < 0) cols.push(col);
      } else hasValue = true;
    }
    const shown = columns ? columns.slice() : cols;
    const header = ['(índice)'].concat(shown, hasValue ? ['Valor'] : []);
    const cells = keys.map((key, i) => {
      const row = rows[i];
      const isObject = !!row && typeof row === 'object';
      const values = shown.map((col) =>
        isObject && col in (row as object) ? format((row as Record<string, unknown>)[col]) : '',
      );
      return [key].concat(values, hasValue ? [isObject ? '' : format(row)] : []);
    });
    const widths = header.map((h, c) =>
      Math.min(30, Math.max(h.length, ...cells.map((r) => r[c].length))),
    );
    const line = (r: string[]) =>
      r.map((v, c) => v.slice(0, widths[c]).padEnd(widths[c])).join(' │ ');
    const text = [line(header), widths.map((w) => '─'.repeat(w)).join('─┼─')]
      .concat(cells.map(line))
      .map(indented)
      .join('\n');
    record('log', text);
    nativeConsole.log(data);
  };
  window.alert = (message?: unknown) => record('info', `[alert] ${format(message ?? '')}`);
  window.confirm = (message?: unknown) => {
    record('info', `[confirm] ${format(message ?? '')} → false (diálogos ficam desativados)`);
    return false;
  };
  window.prompt = (message?: unknown) => {
    record('info', `[prompt] ${format(message ?? '')} → null (diálogos ficam desativados)`);
    return null;
  };

  window.addEventListener('error', (event) => {
    const error = event.error as Error | undefined;
    recordError(error?.name ?? 'Error', event.message || String(error), event.lineno || undefined);
  });
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason as Error | undefined;
    recordError(reason?.name ?? 'Error', reason?.message ?? String(event.reason));
  });

  // API e armazenamento simulados (sem rede e sem acesso ao armazenamento real).
  installApi(window);
  let storagePending = false;
  let storageSnapshot: Record<string, string> = {};
  installStorage(window, config.storage, config.storageQuota, (snapshot) => {
    if (config.mode !== 'preview') return;
    // Agrupa várias alterações seguidas em uma única mensagem.
    storageSnapshot = snapshot;
    if (storagePending) return;
    storagePending = true;
    setTimeout(() => {
      storagePending = false;
      send('storage', storageSnapshot);
    });
  });

  // Proteção contra laços infinitos (ver loop-guard.ts)
  const loopGuardSource = `(function(){var active=false,start=0,count=0;self.__dmLoop=function(){if(!active){active=true;start=performance.now();count=0;queueMicrotask(function(){active=false;});}if((++count&1023)===0&&performance.now()-start>${Number(config.loopLimitMs) || 1000}){var e=new Error('Laço interrompido: a execução passou de ${Number(config.loopLimitMs) || 1000} ms. Verifique se a condição de parada do laço chega a ser falsa.');e.name='InfiniteLoopError';throw e;}return true;};})();`;
  const addScript = (code: string) => {
    const script = document.createElement('script');
    script.textContent = code;
    document.body.appendChild(script);
    script.remove();
  };

  // Navegação e envio de formulários ficam desativados no preview.
  document.addEventListener(
    'click',
    (event) => {
      const link = (event.target as Element | null)?.closest?.('a[href]');
      const href = link?.getAttribute('href') ?? '';
      if (link && !href.startsWith('#')) {
        event.preventDefault();
        record('info', `[navegação] Links não abrem no preview: ${href}`);
      }
    },
    true,
  );
  document.addEventListener(
    'submit',
    (event) => {
      // method="dialog" não envia nada: apenas fecha o <dialog> e grava o
      // returnValue. Esse comportamento é mantido (a CSP form-action 'none'
      // continua bloqueando qualquer envio real).
      const form = event.target as HTMLFormElement | null;
      const submitter = (event as SubmitEvent).submitter as HTMLButtonElement | null;
      const method =
        submitter && submitter.hasAttribute('formmethod') ? submitter.formMethod : form?.method;
      if (method === 'dialog') return;
      event.preventDefault();
      record('info', '[formulário] O envio foi simulado: no preview os dados não saem da página.');
    },
    true,
  );

  // -------------------------------------------------------------
  // Critérios executados no documento
  // -------------------------------------------------------------
  type Result = { id: string; passed: boolean; detail?: string };
  type Tests = Record<string, (assert: unknown, equal: unknown) => unknown>;

  const qsa = (selector: string): Element[] => {
    try {
      return Array.from(document.querySelectorAll(selector));
    } catch {
      return [];
    }
  };
  const regex = (pattern: string, flags?: string) => new RegExp(pattern, flags);
  const plural = (n: number) => `${n} elemento${n === 1 ? '' : 's'}`;

  const assert = (condition: unknown, message?: string) => {
    if (!condition) throw new Error(message || 'Condição não atendida.');
  };
  const equal = (actual: unknown, expected: unknown, message?: string) => {
    const a = JSON.stringify(actual);
    const e = JSON.stringify(expected);
    if (a !== e && actual !== expected) {
      throw new Error(`${message ? message + ' ' : ''}Esperado: ${e}. Recebido: ${a}.`);
    }
  };

  const cssRules = (): CSSStyleRule[] => {
    const rules: CSSStyleRule[] = [];
    const walk = (list: CSSRuleList) => {
      for (const rule of Array.from(list)) {
        if (rule instanceof CSSStyleRule) rules.push(rule);
        const nested = (rule as CSSGroupingRule).cssRules;
        if (nested) walk(nested);
      }
    };
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        walk(sheet.cssRules);
      } catch {
        /* folha inacessível */
      }
    }
    return rules;
  };

  const runDomCheck = async (
    check: RuntimeConfig['checks'][number],
    tests: Tests,
  ): Promise<Result> => {
    const id = check.id;
    switch (check.kind) {
      case 'element': {
        const n = qsa(check.selector).length;
        const min = check.min ?? 1;
        const passed = n >= min && (check.max === undefined || n <= check.max);
        return { id, passed, detail: `Encontrado${n === 1 ? '' : 's'}: ${plural(n)}.` };
      }
      case 'attribute': {
        const els = qsa(check.selector);
        if (!els.length)
          return { id, passed: false, detail: 'Nenhum elemento correspondente foi encontrado.' };
        const ok = (el: Element) =>
          el.hasAttribute(check.attribute) &&
          (!check.pattern ||
            regex(check.pattern, check.flags).test(el.getAttribute(check.attribute) ?? ''));
        const passed = check.all ? els.every(ok) : els.some(ok);
        const values = els
          .slice(0, 3)
          .map((el) =>
            el.hasAttribute(check.attribute) ? `"${el.getAttribute(check.attribute)}"` : 'ausente',
          );
        return {
          id,
          passed,
          detail: `Valor${values.length > 1 ? 'es' : ''} encontrado${values.length > 1 ? 's' : ''}: ${values.join(', ')}.`,
        };
      }
      case 'text': {
        const els = qsa(check.selector);
        if (!els.length)
          return { id, passed: false, detail: 'Nenhum elemento correspondente foi encontrado.' };
        const re = regex(check.pattern, check.flags);
        const passed = els.some((el) => re.test((el.textContent ?? '').trim()));
        return {
          id,
          passed,
          detail: `Texto encontrado: "${(els[0].textContent ?? '').trim().slice(0, 80)}".`,
        };
      }
      case 'style': {
        const els = qsa(check.selector);
        if (!els.length)
          return { id, passed: false, detail: 'Nenhum elemento correspondente foi encontrado.' };
        const value = (el: Element) => getComputedStyle(el).getPropertyValue(check.property).trim();
        const ok = (el: Element) =>
          (check.equals ? check.equals.includes(value(el)) : true) &&
          (check.pattern ? regex(check.pattern).test(value(el)) : true);
        const passed = check.all ? els.every(ok) : ok(els[0]);
        return {
          id,
          passed,
          detail: `Valor calculado de ${check.property}: ${value(els[0]) || '(vazio)'}.`,
        };
      }
      case 'css-rule': {
        const re = regex(check.selectorPattern);
        const passed = cssRules().some(
          (rule) =>
            re.test(rule.selectorText) &&
            (!check.property || rule.style.getPropertyValue(check.property) !== ''),
        );
        return { id, passed };
      }
      case 'layout': {
        const els = qsa(check.selector).filter((el) => el.getClientRects().length > 0);
        const min = check.min ?? 2;
        if (els.length < min)
          return { id, passed: false, detail: `Encontrados: ${plural(els.length)} visíveis.` };
        const rects = els.map((el) => el.getBoundingClientRect());
        const passed = rects.every((r, i) => {
          if (i === 0) return true;
          const p = rects[i - 1];
          return check.arrangement === 'row'
            ? r.left >= p.right - 1 && r.top < p.bottom && r.bottom > p.top
            : r.top >= p.bottom - 1;
        });
        return {
          id,
          passed,
          detail: passed
            ? undefined
            : check.arrangement === 'row'
              ? 'Os elementos não estão lado a lado.'
              : 'Os elementos não estão um abaixo do outro.',
        };
      }
      case 'test': {
        const test = tests[id];
        if (!test) return { id, passed: false, detail: 'Teste indisponível.' };
        try {
          await Promise.race([
            Promise.resolve(test(assert, equal)),
            new Promise((_, reject) =>
              setTimeout(() => reject(new Error('O teste passou do tempo limite.')), 2000),
            ),
          ]);
          return { id, passed: true };
        } catch (error) {
          return {
            id,
            passed: false,
            detail: error instanceof Error ? error.message : String(error),
          };
        }
      }
      case 'console': {
        let index = 0;
        const passed = check.patterns.every((pattern) => {
          const re = regex(pattern);
          while (index < consoleLines.length) if (re.test(consoleLines[index++])) return true;
          return false;
        });
        return {
          id,
          passed,
          detail: consoleLines.length
            ? `Saída: ${consoleLines.slice(0, 5).join(' | ').slice(0, 200)}`
            : 'Nada foi exibido no console.',
        };
      }
      case 'no-errors':
        return { id, passed: errors.length === 0 };
      default:
        return {
          id: (check as { id: string }).id,
          passed: false,
          detail: 'Critério desconhecido.',
        };
    }
  };

  // -------------------------------------------------------------
  // Ambiente `js`: Web Worker com tempo limite
  // -------------------------------------------------------------
  const runInWorker = () => {
    const blobUrl = (code: string) =>
      URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    const checks: SandboxCheck[] = config.checks.filter(
      (c) => c.kind === 'test' || c.kind === 'console' || c.kind === 'no-errors',
    );
    const prelude = `
      var __lines = [];
      var __format = ${format.toString()};
      ['log','info','warn','error'].forEach(function (level) {
        console[level] = function () {
          var text = Array.prototype.map.call(arguments, __format).join(' ').slice(0, 2000);
          if (__lines.length < ${MAX_LINES}) __lines.push(text);
        };
      });
      ${loopGuardSource}
      (${installApi.toString()})(self);
      var __errors = [];
      var __err = function (e) { __errors.push({ name: (e && e.name) || 'Error', message: String((e && e.message) || e) }); };
      try { importScripts(${JSON.stringify(blobUrl(config.js))}); } catch (e) { __err(e); }
      var __results = [];
      var assert = ${assert.toString()};
      var equal = ${equal.toString()};
      try { importScripts(${JSON.stringify(blobUrl(config.tests || 'self.__dmTests = {};'))}); } catch (e) { __err(e); }
      var __checks = ${JSON.stringify(checks)};
      (async function () {
        // Como no modo DOM, espera o código terminar o que deixou agendado
        // (por exemplo, console.log depois de um await) antes de avaliar.
        await new Promise(function (resolve) { setTimeout(resolve, 80); });
        for (var i = 0; i < __checks.length; i++) {
          var c = __checks[i];
          if (c.kind === 'test') {
            var fn = self.__dmTests && self.__dmTests[c.id];
            try { await fn(assert, equal); __results.push({ id: c.id, passed: true }); }
            catch (e) { __results.push({ id: c.id, passed: false, detail: (e && e.message) || String(e) }); }
          } else if (c.kind === 'console') {
            var index = 0;
            var passed = c.patterns.every(function (p) { var re = new RegExp(p); while (index < __lines.length) { if (re.test(__lines[index++])) return true; } return false; });
            __results.push({ id: c.id, passed: passed, detail: __lines.length ? 'Saída: ' + __lines.slice(0, 5).join(' | ').slice(0, 200) : 'Nada foi exibido no console.' });
          } else {
            __results.push({ id: c.id, passed: __errors.length === 0 });
          }
        }
        postMessage({ checks: __results, console: __lines, errors: __errors });
      })();
    `;
    const worker = new Worker(blobUrl(prelude));
    const timer = setTimeout(() => {
      worker.terminate();
      send('result', {
        checks: checks.map((c) => ({
          id: c.id,
          passed: false,
          detail: 'A execução não terminou a tempo.',
        })),
        console: [],
        errors: [
          {
            name: 'TimeoutError',
            message: `A execução passou de ${config.workerTimeoutMs} ms e foi interrompida.`,
          },
        ],
        timedOut: true,
      });
    }, config.workerTimeoutMs);
    worker.onmessage = (event) => {
      clearTimeout(timer);
      worker.terminate();
      const data = event.data as { checks: Result[]; console: string[]; errors: typeof errors };
      const domChecks = config.checks
        .filter((c) => !checks.includes(c))
        .map((c) => ({
          id: c.id,
          passed: false,
          detail: 'Este critério precisa de uma página (ambiente dom).',
        }));
      send('result', {
        checks: [...data.checks, ...domChecks],
        console: data.console,
        errors: data.errors,
        timedOut: false,
      });
    };
    worker.onerror = (event) => {
      event.preventDefault();
      recordError('Error', event.message);
    };
  };

  // -------------------------------------------------------------
  // Execução
  // -------------------------------------------------------------
  const start = () => {
    if (config.mode === 'evaluate' && config.environment === 'js') {
      runInWorker();
      return;
    }
    if (config.css) {
      const style = document.createElement('style');
      style.textContent = config.css;
      document.head.appendChild(style);
    }
    addScript(loopGuardSource);
    if (config.js) addScript(config.js);
    if (config.mode === 'evaluate' && config.tests) addScript(config.tests);
  };

  const finish = async () => {
    if (config.mode === 'preview') {
      send('ready', null);
      return;
    }
    if (config.environment === 'js') return;
    // Espera timers curtos e uma renderização antes de medir.
    // (requestAnimationFrame não dispara em iframes fora da tela.)
    await new Promise((resolve) => setTimeout(resolve, 80));
    document.body.getBoundingClientRect();
    const tests = ((window as unknown as { __dmTests?: Tests }).__dmTests ?? {}) as Tests;
    const checks: Result[] = [];
    for (const check of config.checks) checks.push(await runDomCheck(check, tests));
    send('result', { checks, console: consoleLines, errors, timedOut: false });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
  if (document.readyState === 'complete') {
    void finish();
  } else {
    window.addEventListener('load', () => void finish());
  }
}
