import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { CodeLanguage, CodeSample } from '../../../core/models/lesson-content.model';
import { Icon } from '../icon/icon';
import { highlight } from './highlight';

const LANGUAGE_LABELS: Record<CodeLanguage, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  text: 'Texto',
};

type CopyStatus = 'idle' | 'copied' | 'error';

/** Exibe um trecho de código com destaque de sintaxe e botão de copiar. */
@Component({
  selector: 'app-code-block',
  imports: [Icon],
  templateUrl: './code-block.html',
  styleUrl: './code-block.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeBlock {
  readonly sample = input.required<CodeSample>();

  protected readonly label = computed(() => LANGUAGE_LABELS[this.sample().language]);
  protected readonly tokens = computed(() => highlight(this.sample().code, this.sample().language));
  protected readonly status = signal<CopyStatus>('idle');

  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.sample().code);
      this.status.set('copied');
    } catch {
      this.status.set('error');
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.status.set('idle'), 2500);
  }
}
