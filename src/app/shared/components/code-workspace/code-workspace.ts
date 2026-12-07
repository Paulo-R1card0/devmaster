import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  model,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { CodeFileKey, CodeFiles, ExecutionEnvironment } from '../../../core/models/exercise.model';
import { ConfirmService } from '../../../core/services/confirm.service';
import { CodeEditor, LANGUAGE_LABELS } from '../code-editor/code-editor';
import { Icon } from '../icon/icon';
import { SandboxPreview } from '../sandbox-preview/sandbox-preview';

const FILE_ORDER: readonly CodeFileKey[] = ['html', 'css', 'javascript'];
const AUTO_RUN_DELAY_MS = 700;
let nextId = 0;

/**
 * Área de trabalho de código: abas de arquivos, editor, resultado em tempo
 * real e ações (executar, atualizar automaticamente, limpar, restaurar,
 * expandir o resultado). No celular e no tablet, código e resultado viram
 * painéis alternáveis em vez de colunas estreitas.
 *
 * Os arquivos ficam no componente pai (two-way binding em `files`), que
 * decide como persistir rascunhos ou avaliar respostas.
 */
@Component({
  selector: 'app-code-workspace',
  imports: [CodeEditor, SandboxPreview, Icon],
  templateUrl: './code-workspace.html',
  styleUrl: './code-workspace.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeWorkspace {
  readonly files = model.required<CodeFiles>();
  /** Código inicial, usado por "Restaurar". */
  readonly initial = input.required<CodeFiles>();
  /** Arquivos exibidos em abas, na ordem HTML, CSS, JS. */
  readonly keys = input<readonly CodeFileKey[]>(FILE_ORDER);
  /** Arquivos que o aluno pode editar; os demais são somente leitura. */
  readonly editable = input<readonly CodeFileKey[]>(FILE_ORDER);
  readonly environment = input<ExecutionEnvironment>('dom');
  readonly label = input('Laboratório');

  private readonly confirmService = inject(ConfirmService);

  protected readonly id = `workspace-${++nextId}`;
  protected readonly labels = LANGUAGE_LABELS;
  protected readonly tabs = computed(() => FILE_ORDER.filter((key) => this.keys().includes(key)));
  protected readonly active = signal<CodeFileKey>('html');
  protected readonly activeKey = computed(() =>
    this.tabs().includes(this.active()) ? this.active() : (this.tabs()[0] ?? 'html'),
  );
  protected readonly activeReadonly = computed(() => !this.editable().includes(this.activeKey()));

  /** Painel visível no celular/tablet. */
  protected readonly view = signal<'code' | 'result'>('code');
  protected readonly expanded = signal(false);
  protected readonly autoRun = signal(true);
  protected readonly runId = signal(0);
  /** Arquivos efetivamente executados na última execução. */
  protected readonly ranFiles = signal<CodeFiles>({});
  protected readonly announcement = signal('');

  private readonly editor = viewChild(CodeEditor);
  private autoTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // Primeira execução imediata; depois, atualização automática com atraso.
    let first = true;
    effect(() => {
      const files = this.files();
      untracked(() => {
        if (first) {
          first = false;
          this.run();
        } else if (this.autoRun()) {
          clearTimeout(this.autoTimer);
          this.autoTimer = setTimeout(() => this.run(), AUTO_RUN_DELAY_MS);
        }
      });
      return files;
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.autoTimer));
  }

  protected value(key: CodeFileKey): string {
    return this.files()[key] ?? '';
  }

  protected onEdit(key: CodeFileKey, value: string): void {
    if (this.files()[key] === value) return;
    this.files.update((files) => ({ ...files, [key]: value }));
  }

  protected select(key: CodeFileKey): void {
    this.active.set(key);
  }

  /** Setas, Home e End movem entre as abas de arquivos. */
  protected onTabKeydown(event: KeyboardEvent): void {
    const tabs = this.tabs();
    const index = tabs.indexOf(this.activeKey());
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % tabs.length
        : event.key === 'ArrowLeft'
          ? (index - 1 + tabs.length) % tabs.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    this.active.set(tabs[next]);
    const target = (event.currentTarget as HTMLElement).querySelector<HTMLElement>(
      `#${this.id}-tab-${tabs[next]}`,
    );
    target?.focus();
  }

  run(): void {
    clearTimeout(this.autoTimer);
    this.ranFiles.set({ ...this.files() });
    this.runId.update((id) => id + 1);
  }

  protected runAndShow(): void {
    this.run();
    this.view.set('result');
  }

  protected toggleAutoRun(): void {
    this.autoRun.update((value) => !value);
    if (this.autoRun()) this.run();
  }

  protected toggleExpanded(): void {
    this.expanded.update((value) => !value);
  }

  protected async clear(): Promise<void> {
    const editable = this.editable().filter((key) => this.keys().includes(key));
    if (editable.every((key) => !this.value(key))) return;
    const confirmed = await this.confirmService.ask({
      title: 'Limpar código?',
      message: 'Todo o código dos arquivos editáveis será apagado.',
      confirmLabel: 'Limpar código',
      tone: 'danger',
    });
    if (!confirmed) return;
    this.files.update((files) => {
      const next = { ...files };
      for (const key of editable) next[key] = '';
      return next;
    });
    this.announce('Código apagado.');
    this.editor()?.focus();
  }

  protected async restore(): Promise<void> {
    const initial = this.initial();
    const changed = this.keys().some((key) => (initial[key] ?? '') !== this.value(key));
    if (!changed) {
      this.announce('O código já está igual ao inicial.');
      return;
    }
    const confirmed = await this.confirmService.ask({
      title: 'Restaurar o código inicial?',
      message: 'Suas alterações neste código serão descartadas.',
      confirmLabel: 'Restaurar',
      tone: 'danger',
    });
    if (!confirmed) return;
    this.files.set({ ...initial });
    this.run();
    this.announce('Código inicial restaurado.');
  }

  private announce(message: string): void {
    this.announcement.set('');
    queueMicrotask(() => this.announcement.set(message));
  }
}
