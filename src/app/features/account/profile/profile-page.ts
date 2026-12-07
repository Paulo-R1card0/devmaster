import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../../core/identity/session.service';
import { ProgressSummaryService } from '../../../core/services/progress-summary.service';
import { ProgressService } from '../../../core/services/progress.service';
import { Avatar } from '../../../shared/components/avatar/avatar';
import { Icon } from '../../../shared/components/icon/icon';
import { DateFormatPipe } from '../../../shared/pipes/date-format';
import { ProfileEditor } from './profile-editor/profile-editor';
import { ProfileManager } from './profile-manager/profile-manager';

/**
 * Página do perfil local: identificação, resumo real da aprendizagem,
 * edição (nome e avatar) e gerenciamento dos perfis deste navegador.
 */
@Component({
  selector: 'app-profile-page',
  imports: [RouterLink, Icon, Avatar, DateFormatPipe, ProfileEditor, ProfileManager],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePage {
  protected readonly session = inject(SessionService);
  protected readonly progress = inject(ProgressService);
  private readonly summary = inject(ProgressSummaryService);

  protected readonly identity = this.session.identity;
  protected readonly overall = this.summary.overall;
  protected readonly exercises = this.summary.exercises;
  protected readonly editing = signal(false);
  protected readonly status = signal('');

  protected readonly stats = computed(() => {
    const overall = this.overall();
    return [
      { label: 'Cursos iniciados', value: overall.coursesStarted },
      { label: 'Cursos concluídos', value: overall.coursesCompleted },
      { label: 'Aulas concluídas', value: overall.lessonsCompleted },
      { label: 'Exercícios concluídos', value: this.exercises().completed },
    ];
  });

  protected startEditing(): void {
    this.status.set('');
    this.editing.set(true);
  }

  protected onSaved(): void {
    this.editing.set(false);
    this.announce('Perfil atualizado.');
    queueMicrotask(() => document.getElementById('perfil-editar')?.focus());
  }

  protected onCancelled(): void {
    this.editing.set(false);
    queueMicrotask(() => document.getElementById('perfil-editar')?.focus());
  }

  protected announce(message: string): void {
    this.status.set('');
    queueMicrotask(() => this.status.set(message));
  }

  /** Cria o perfil padrão para quem ainda não tem nenhum. */
  protected createFirst(): void {
    this.progress.ensureActiveProfile();
    this.startEditing();
  }
}
