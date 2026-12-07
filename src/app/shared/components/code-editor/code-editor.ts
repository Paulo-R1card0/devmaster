import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  model,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { CodeFileKey } from '../../../core/models/exercise.model';
import { monacoThemeData, monacoThemeName } from '../../../core/theme/monaco-theme';
import { ThemeDefinition } from '../../../core/theme/theme.model';
import { ThemeService } from '../../../core/theme/theme.service';

type Monaco = typeof import('./monaco').monaco;
type Editor = ReturnType<Monaco['editor']['create']>;
type TextModel = ReturnType<Monaco['editor']['createModel']>;
type ViewState = ReturnType<Editor['saveViewState']>;

/**
 * Carrega o Monaco Editor sob demanda (chunk separado, ~575 kB gzip).
 * Nos testes, é substituído para usar o editor simples.
 */
export const CODE_EDITOR_LOADER = new InjectionToken<() => Promise<Monaco>>('CODE_EDITOR_LOADER', {
  providedIn: 'root',
  factory: () => () =>
    Promise.all([loadMonacoStyles(), import('./monaco')]).then(([, m]) => m.monaco),
});

/** Folha de estilos do Monaco (bundle "monaco-editor" em angular.json, carregado sob demanda). */
const MONACO_STYLES = 'monaco-editor.css';
let stylesLoading: Promise<void> | undefined;

/**
 * Liga o CSS do Monaco antes de criar o editor. Sem ele, o editor perde
 * a margem com os números de linha e mostra o campo de entrada interno.
 * Uma falha no CSS não impede o editor de abrir.
 */
function loadMonacoStyles(): Promise<void> {
  if (stylesLoading) return stylesLoading;
  stylesLoading = new Promise<void>((resolve) => {
    if (typeof document === 'undefined') return resolve();
    const existing = document.querySelector(`link[data-monaco-styles]`);
    if (existing) return resolve();
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = MONACO_STYLES;
    link.dataset['monacoStyles'] = '';
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.append(link);
  });
  return stylesLoading;
}

export const LANGUAGE_LABELS: Record<CodeFileKey, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
};

const definedThemes = new WeakMap<object, Set<string>>();

/** Registra no Monaco o tema gerado a partir da paleta (uma vez por tema). */
function useTheme(monaco: Monaco, theme: ThemeDefinition): string {
  const name = monacoThemeName(theme);
  const defined = definedThemes.get(monaco) ?? new Set<string>();
  definedThemes.set(monaco, defined);
  if (!defined.has(name)) {
    monaco.editor.defineTheme(name, monacoThemeData(theme));
    defined.add(name);
  }
  return name;
}

/**
 * Editor de código. Usa o Monaco (realce de sintaxe, numeração de linhas,
 * indentação automática, atalhos de edição) e cai para um campo de texto
 * simples se o Monaco não puder ser carregado. Um modelo por linguagem
 * preserva o histórico de desfazer ao alternar entre as abas.
 */
@Component({
  selector: 'app-code-editor',
  templateUrl: './code-editor.html',
  styleUrl: './code-editor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeEditor {
  readonly value = model('');
  readonly language = input<CodeFileKey>('html');
  readonly label = input('Editor de código');
  readonly readonly = input(false);
  /** Identificador do painel, usado para ligar abas ao editor. */
  readonly editorId = input<string>();

  protected readonly mode = signal<'loading' | 'monaco' | 'fallback'>('loading');
  protected readonly labels = LANGUAGE_LABELS;

  private readonly host = viewChild<ElementRef<HTMLElement>>('host');
  private readonly loader = inject(CODE_EDITOR_LOADER);
  private readonly themeService = inject(ThemeService);

  private monaco?: Monaco;
  private editor?: Editor;
  private readonly models = new Map<CodeFileKey, TextModel>();
  private readonly viewStates = new Map<CodeFileKey, ViewState>();
  private currentLanguage?: CodeFileKey;
  private applyingExternal = false;
  private destroyed = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.editor?.dispose();
      this.models.forEach((m) => m.dispose());
      this.models.clear();
    });

    afterNextRender(() => {
      if (typeof Worker === 'undefined') {
        this.mode.set('fallback');
        return;
      }
      this.loader()
        .then((monaco) => {
          if (!this.destroyed) this.create(monaco);
        })
        .catch(() => this.mode.set('fallback'));
    });

    // O editor acompanha o tema ativo (troca imediata, sem recriar o editor).
    effect(() => {
      const theme = this.themeService.theme();
      untracked(() => {
        if (this.monaco && this.editor) this.monaco.editor.setTheme(useTheme(this.monaco, theme));
      });
    });

    // Troca de linguagem (aba) ou valor alterado por fora (restaurar, limpar).
    effect(() => {
      const language = this.language();
      const value = this.value();
      const readonly = this.readonly();
      untracked(() => this.sync(language, value, readonly));
    });
  }

  /** Leva o foco ao editor. */
  focus(): void {
    if (this.editor) this.editor.focus();
    else this.host()?.nativeElement.querySelector('textarea')?.focus();
  }

  protected onInput(event: Event): void {
    this.value.set((event.target as HTMLTextAreaElement).value);
  }

  /** No editor simples, Tab insere espaços; Esc seguido de Tab sai do campo. */
  private escapePressed = false;
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.escapePressed = true;
      return;
    }
    if (event.key === 'Tab' && !event.shiftKey && !this.escapePressed && !this.readonly()) {
      event.preventDefault();
      const area = event.target as HTMLTextAreaElement;
      area.setRangeText('  ', area.selectionStart, area.selectionEnd, 'end');
      this.value.set(area.value);
    }
    this.escapePressed = false;
  }

  private create(monaco: Monaco): void {
    const element = this.host()?.nativeElement.querySelector<HTMLElement>('.code-editor__monaco');
    if (!element) return;
    this.monaco = monaco;
    this.editor = monaco.editor.create(element, {
      theme: useTheme(monaco, this.themeService.theme()),
      automaticLayout: true,
      minimap: { enabled: false },
      wordWrap: 'on',
      fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
      fontSize: 14,
      lineHeight: 22,
      tabSize: 2,
      insertSpaces: true,
      autoIndent: 'full',
      formatOnPaste: false,
      scrollBeyondLastLine: false,
      lineNumbersMinChars: 3,
      padding: { top: 12, bottom: 12 },
      renderLineHighlight: 'line',
      fixedOverflowWidgets: true,
      ariaLabel: this.label(),
      readOnly: this.readonly(),
      // Sugestões automáticas atrapalham quem está aprendendo a escrever o código.
      quickSuggestions: false,
      suggestOnTriggerCharacters: false,
      parameterHints: { enabled: false },
      tabFocusMode: false,
      accessibilitySupport: 'auto',
    });
    this.editor.onDidChangeModelContent(() => {
      if (this.applyingExternal) return;
      this.value.set(this.editor!.getValue());
    });
    this.mode.set('monaco');
    this.currentLanguage = undefined;
    this.sync(this.language(), this.value(), this.readonly());
  }

  private sync(language: CodeFileKey, value: string, readonly: boolean): void {
    const monaco = this.monaco;
    const editor = this.editor;
    if (!monaco || !editor) return;

    if (this.currentLanguage !== language) {
      if (this.currentLanguage) {
        this.viewStates.set(this.currentLanguage, editor.saveViewState());
      }
      let textModel = this.models.get(language);
      if (!textModel) {
        textModel = monaco.editor.createModel(value, language);
        textModel.updateOptions({ tabSize: 2, insertSpaces: true });
        this.models.set(language, textModel);
      }
      editor.setModel(textModel);
      const state = this.viewStates.get(language);
      if (state) editor.restoreViewState(state);
      this.currentLanguage = language;
    }

    const textModel = editor.getModel();
    if (textModel && textModel.getValue() !== value) {
      this.applyingExternal = true;
      // Mantém a alteração no histórico (Ctrl+Z desfaz restaurar/limpar).
      editor.pushUndoStop();
      editor.executeEdits('devmaster', [{ range: textModel.getFullModelRange(), text: value }]);
      editor.pushUndoStop();
      this.applyingExternal = false;
    }
    editor.updateOptions({ readOnly: readonly, ariaLabel: this.label() });
  }
}
