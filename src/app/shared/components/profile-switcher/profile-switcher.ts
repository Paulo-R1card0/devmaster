import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ProgressService } from '../../../core/services/progress.service';
import { Icon } from '../icon/icon';

/**
 * Perfil local de progresso. Não é uma conta: os dados ficam apenas neste
 * navegador e servem para separar o progresso de quem divide o computador.
 */
@Component({
  selector: 'app-profile-switcher',
  imports: [Icon],
  templateUrl: './profile-switcher.html',
  styleUrl: './profile-switcher.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSwitcher {
  protected readonly progress = inject(ProgressService);
  protected readonly creating = signal(false);
  protected readonly name = signal('');
  protected readonly error = signal<string | null>(null);

  protected select(event: Event): void {
    this.progress.selectProfile((event.target as HTMLSelectElement).value);
  }

  protected create(event: Event): void {
    event.preventDefault();
    const error = this.progress.validateNewProfileName(this.name());
    this.error.set(error);
    if (error) return;
    this.progress.createProfile(this.name());
    this.name.set('');
    this.creating.set(false);
  }
}
