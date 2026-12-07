import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { STUDENT_LINKS } from '../../core/data/student-links';
import { SessionService } from '../../core/identity/session.service';
import { Avatar } from '../../shared/components/avatar/avatar';
import { Icon } from '../../shared/components/icon/icon';

/**
 * Menu do aluno no cabeçalho (desktop): painel, perfil e configurações.
 * Botão de abertura com lista de links (padrão de navegação "disclosure"):
 * Tab percorre os links, Esc fecha e devolve o foco ao botão.
 */
@Component({
  selector: 'app-student-menu',
  imports: [RouterLink, Avatar, Icon],
  templateUrl: './student-menu.html',
  styleUrl: './student-menu.scss',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'close(true)',
    '(focusout)': 'onFocusOut($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentMenu {
  protected readonly session = inject(SessionService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Caminho atual, para marcar a página ativa. */
  readonly currentPath = input('');

  protected readonly links = STUDENT_LINKS;
  protected readonly open = signal(false);

  protected toggle(): void {
    this.open.update((value) => !value);
  }

  close(focusButton = false): void {
    if (!this.open()) return;
    this.open.set(false);
    if (focusButton) this.host.nativeElement.querySelector<HTMLElement>('.menu__button')?.focus();
  }

  protected onDocumentClick(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.close();
  }

  /** Fecha ao sair do menu com Tab. */
  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.host.nativeElement.contains(next)) this.close();
  }
}
