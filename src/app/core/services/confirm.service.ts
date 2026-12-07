import { inject, Injectable, signal } from '@angular/core';
import { PreferencesService } from '../preferences/preferences.service';

export interface ConfirmRequest {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  /** 'danger' destaca a ação como irreversível. */
  tone?: 'danger' | 'default';
  /**
   * Sempre pede confirmação, mesmo com a preferência desligada (usado na
   * exclusão de perfis, que apaga dados sem possibilidade de recuperação).
   */
  always?: boolean;
}

interface PendingConfirm extends ConfirmRequest {
  resolve: (confirmed: boolean) => void;
}

/**
 * Confirmações de ações destrutivas, exibidas no diálogo do tema
 * (ConfirmDialog, presente no App). Respeita a preferência "pedir
 * confirmação antes de ações destrutivas" do perfil ativo.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly preferences = inject(PreferencesService);
  private readonly current = signal<PendingConfirm | null>(null);
  /** Pedido em exibição (lido pelo ConfirmDialog). */
  readonly pending = this.current.asReadonly();

  ask(request: ConfirmRequest): Promise<boolean> {
    if (!request.always && !this.preferences.confirmDestructive()) return Promise.resolve(true);
    // Um pedido por vez: um pedido anterior sem resposta é cancelado.
    this.current()?.resolve(false);
    return new Promise<boolean>((resolve) => this.current.set({ ...request, resolve }));
  }

  /** Resposta do diálogo. */
  answer(confirmed: boolean): void {
    const pending = this.current();
    if (!pending) return;
    this.current.set(null);
    pending.resolve(confirmed);
  }
}
