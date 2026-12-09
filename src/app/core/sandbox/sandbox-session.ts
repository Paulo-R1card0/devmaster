import { CodeFiles, ExecutionEnvironment, SandboxCheck } from '../models/exercise.model';
import {
  buildSandboxDocument,
  createToken,
  SANDBOX_ALLOW,
  SANDBOX_PERMISSIONS,
} from './sandbox-document';
import {
  parseSandboxMessage,
  RuntimeResult,
  SandboxMessage,
  SandboxMode,
} from './sandbox-protocol';

export interface SandboxRunOptions {
  files: CodeFiles;
  mode: SandboxMode;
  environment?: ExecutionEnvironment;
  checks?: readonly SandboxCheck[];
  /** Conteúdo inicial do localStorage simulado. */
  storage?: Record<string, string>;
}

/**
 * Uma execução no iframe isolado. Cada execução recebe um iframe novo e um
 * token novo; mensagens de execuções anteriores são ignoradas.
 *
 * Uma mensagem só é aceita quando:
 * 1. vem da janela deste iframe (`event.source`);
 * 2. tem origem opaca ("null"), como todo documento em sandbox sem allow-same-origin;
 * 3. traz o identificador do protocolo e o token desta execução;
 * 4. tem estrutura válida (ver parseSandboxMessage).
 *
 * A aplicação nunca envia mensagens ao iframe: não há canal de comando.
 */
export class SandboxSession {
  readonly frame: HTMLIFrameElement;
  private readonly token = createToken();
  private readonly listener = (event: MessageEvent) => this.receive(event);
  private disposed = false;

  constructor(
    private readonly host: HTMLElement,
    private readonly options: SandboxRunOptions,
    private readonly onMessage: (message: SandboxMessage) => void,
    title = 'Resultado do código',
  ) {
    const doc = host.ownerDocument;
    this.frame = doc.createElement('iframe');
    this.frame.setAttribute('sandbox', SANDBOX_PERMISSIONS);
    this.frame.setAttribute('allow', SANDBOX_ALLOW);
    this.frame.setAttribute('referrerpolicy', 'no-referrer');
    this.frame.setAttribute('title', title);
    this.frame.className = 'sandbox-frame';
    doc.defaultView?.addEventListener('message', this.listener);
    this.frame.srcdoc = buildSandboxDocument({
      files: options.files,
      mode: options.mode,
      environment: options.environment,
      checks: options.checks,
      storage: options.storage,
      token: this.token,
      parentOrigin: doc.defaultView?.location.origin ?? '',
    });
    host.appendChild(this.frame);
  }

  private receive(event: MessageEvent): void {
    if (this.disposed || event.source !== this.frame.contentWindow) return;
    if (event.origin !== 'null') return;
    const message = parseSandboxMessage(event.data, this.token);
    if (message) this.onMessage(message);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.host.ownerDocument.defaultView?.removeEventListener('message', this.listener);
    this.frame.remove();
  }
}

/**
 * Avalia código em um iframe invisível e devolve o resultado dos critérios.
 * Se o runtime não responder dentro do prazo, a execução é descartada.
 */
export function evaluateInSandbox(
  doc: Document,
  options: Omit<SandboxRunOptions, 'mode'>,
  timeoutMs = 8000,
): Promise<RuntimeResult> {
  return new Promise((resolve) => {
    const host = doc.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    // Fora da tela, mas com tamanho real: critérios de layout medem os elementos.
    host.style.cssText =
      'position:fixed;left:-12000px;top:0;width:1024px;height:768px;overflow:hidden;visibility:hidden;pointer-events:none;';
    doc.body.appendChild(host);

    let session: SandboxSession | undefined = undefined;
    const done = (result: RuntimeResult) => {
      clearTimeout(timer);
      session?.dispose();
      host.remove();
      resolve(result);
    };
    const timer = setTimeout(
      () =>
        done({
          checks: [],
          console: [],
          errors: [{ name: 'TimeoutError', message: 'A avaliação não terminou a tempo.' }],
          timedOut: true,
        }),
      timeoutMs,
    );
    session = new SandboxSession(
      host,
      { ...options, mode: 'evaluate' },
      (message) => {
        if (message.type === 'result') done(message.payload);
      },
      'Avaliação automática',
    );
    session.frame.setAttribute('tabindex', '-1');
    session.frame.style.cssText = 'width:1024px;height:768px;border:0;';
  });
}
