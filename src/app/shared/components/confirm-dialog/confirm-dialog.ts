import { DOCUMENT } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  untracked,
  viewChild,
} from '@angular/core';
import { ConfirmService } from '../../../core/services/confirm.service';
import { Icon } from '../icon/icon';

/**
 * Diálogo modal de confirmação (elemento <dialog> nativo: prende o foco,
 * fecha com Esc e devolve o foco ao elemento que o abriu).
 */
@Component({
  selector: 'app-confirm-dialog',
  imports: [Icon],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialog {
  protected readonly confirm = inject(ConfirmService);
  private readonly document = inject(DOCUMENT);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private returnFocus: HTMLElement | null = null;

  constructor() {
    // Depois da renderização: o conteúdo do pedido já está no diálogo.
    afterRenderEffect(() => {
      const pending = this.confirm.pending();
      const dialog = this.dialog()?.nativeElement;
      if (!dialog) return;
      untracked(() => (pending ? this.open(dialog) : this.close(dialog)));
    });
  }

  private open(dialog: HTMLDialogElement): void {
    if (dialog.open) return;
    this.returnFocus = this.document.activeElement as HTMLElement | null;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    // A ação segura (cancelar) recebe o foco inicial.
    dialog.querySelector<HTMLButtonElement>('.confirm__cancel')?.focus();
  }

  private close(dialog: HTMLDialogElement): void {
    if (!dialog.open) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    this.returnFocus?.focus?.();
    this.returnFocus = null;
  }

  /** Esc ou fechamento pelo navegador conta como "cancelar". */
  protected onCancel(event: Event): void {
    event.preventDefault();
    this.confirm.answer(false);
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.confirm.answer(false);
  }
}
