import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import {
  CodeFiles,
  ExecutionError,
  ExecutionEnvironment,
} from '../../../core/models/exercise.model';
import { ConsoleEntry } from '../../../core/sandbox/sandbox-protocol';
import { SandboxSession } from '../../../core/sandbox/sandbox-session';
import { explainError } from '../../../core/services/evaluation.service';
import { Icon } from '../icon/icon';

const MAX_ENTRIES = 200;
let nextId = 0;
/** Sem sinal do iframe neste prazo, a execução provavelmente travou. */
const READY_TIMEOUT_MS = 6000;

export type PreviewStatus = 'idle' | 'running' | 'ready' | 'stalled';

/**
 * Resultado do código em tempo real. Cada execução cria um iframe novo,
 * isolado (sandbox sem allow-same-origin, CSP restritiva), e exibe o
 * console e os erros capturados lá dentro. As mensagens recebidas são
 * validadas pela SandboxSession e exibidas só como texto.
 */
@Component({
  selector: 'app-sandbox-preview',
  imports: [Icon],
  templateUrl: './sandbox-preview.html',
  styleUrl: './sandbox-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SandboxPreview {
  readonly files = input.required<CodeFiles>();
  /** Muda a cada pedido de execução; a mesma execução não é repetida sem pedido. */
  readonly runId = input.required<number>();
  readonly environment = input<ExecutionEnvironment>('dom');
  readonly frameTitle = input('Resultado do código');

  readonly statusChange = output<PreviewStatus>();

  protected readonly consoleId = `preview-console-${++nextId}`;
  protected readonly status = signal<PreviewStatus>('idle');
  protected readonly entries = signal<readonly ConsoleEntry[]>([]);
  protected readonly errors = signal<readonly ExecutionError[]>([]);
  protected readonly consoleOpen = signal(true);
  protected readonly truncated = signal(false);
  /**
   * localStorage simulado da execução anterior. Fica só na memória deste
   * componente: executar de novo equivale a recarregar a página, e os dados
   * permanecem; nada é gravado no armazenamento da aplicação.
   */
  protected readonly storage = signal<Record<string, string>>({});
  protected readonly storageKeys = computed(() => Object.keys(this.storage()).length);

  protected readonly summary = computed(() => {
    const status = this.status();
    if (status === 'idle') return '';
    if (status === 'running') return 'Executando…';
    if (status === 'stalled')
      return 'A página não terminou de carregar. Verifique se há laços que nunca terminam.';
    const errors = this.errors().length;
    const logs = this.entries().length;
    const parts = [errors ? `${errors} erro${errors > 1 ? 's' : ''}` : 'sem erros'];
    if (logs) parts.push(`${logs} mensage${logs > 1 ? 'ns' : 'm'} no console`);
    return `Código executado: ${parts.join(', ')}.`;
  });

  private readonly frameHost = viewChild.required<ElementRef<HTMLElement>>('frameHost');
  private session?: SandboxSession;
  private readyTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      this.runId();
      untracked(() => this.run());
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  protected clearConsole(): void {
    this.entries.set([]);
    this.truncated.set(false);
  }

  /** Apaga o localStorage simulado; vale a partir da próxima execução. */
  protected clearStorage(): void {
    this.storage.set({});
  }

  protected toggleConsole(): void {
    this.consoleOpen.update((open) => !open);
  }

  private run(): void {
    this.stop();
    this.entries.set([]);
    this.errors.set([]);
    this.truncated.set(false);
    this.setStatus('running');
    this.readyTimer = setTimeout(() => {
      if (this.status() === 'running') this.setStatus('stalled');
    }, READY_TIMEOUT_MS);

    this.session = new SandboxSession(
      this.frameHost().nativeElement,
      {
        files: this.files(),
        mode: 'preview',
        environment: this.environment(),
        storage: this.storage(),
      },
      (message) => {
        switch (message.type) {
          case 'console':
            this.push(message.payload);
            break;
          case 'error':
            if (this.errors().length < 50) {
              this.errors.update((list) => [...list, explainError(message.payload)]);
            }
            break;
          case 'storage':
            this.storage.set(message.payload);
            break;
          case 'ready':
            clearTimeout(this.readyTimer);
            this.setStatus('ready');
            break;
        }
      },
      this.frameTitle(),
    );
  }

  private push(entry: ConsoleEntry): void {
    if (this.entries().length >= MAX_ENTRIES) {
      this.truncated.set(true);
      return;
    }
    this.entries.update((list) => [...list, entry]);
  }

  private setStatus(status: PreviewStatus): void {
    this.status.set(status);
    this.statusChange.emit(status);
  }

  private stop(): void {
    clearTimeout(this.readyTimer);
    this.session?.dispose();
    this.session = undefined;
  }
}
