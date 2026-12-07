import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
  signal,
} from '@angular/core';
import {
  PROFILE_NAME_MAX,
  validateProfileName,
} from '../../../../core/identity/profile-validation';
import { SessionService } from '../../../../core/identity/session.service';
import { LocalProfile } from '../../../../core/models/progress.model';
import { ConfirmService } from '../../../../core/services/confirm.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Icon } from '../../../../shared/components/icon/icon';
import { DateFormatPipe } from '../../../../shared/pipes/date-format';

/**
 * Perfis locais deste navegador: consultar, alternar, criar e excluir.
 * A exclusão sempre pede confirmação explícita e apaga apenas os dados
 * do perfil escolhido.
 */
@Component({
  selector: 'app-profile-manager',
  imports: [Avatar, Icon, DateFormatPipe],
  templateUrl: './profile-manager.html',
  styleUrl: './profile-manager.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileManager {
  protected readonly session = inject(SessionService);
  private readonly confirm = inject(ConfirmService);

  /** Mensagem para a região de status da página. */
  readonly announce = output<string>();

  protected readonly activeId = computed(() => this.session.identity()?.profileId ?? null);
  protected readonly maxLength = PROFILE_NAME_MAX;
  protected readonly creating = signal(false);
  protected readonly newName = signal('');
  protected readonly submitted = signal(false);
  protected readonly createError = computed(() =>
    this.submitted() ? validateProfileName(this.newName(), this.session.profiles()) : null,
  );

  protected use(profile: LocalProfile): void {
    this.session.switchProfile(profile.id);
    this.announce.emit(`Perfil "${profile.name}" ativado.`);
  }

  protected openCreate(): void {
    this.creating.set(true);
    this.submitted.set(false);
    this.newName.set('');
    queueMicrotask(() => document.getElementById('perfil-novo-nome')?.focus());
  }

  protected closeCreate(): void {
    this.creating.set(false);
    queueMicrotask(() => document.getElementById('perfil-novo')?.focus());
  }

  protected create(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
    if (this.createError()) {
      document.getElementById('perfil-novo-nome')?.focus();
      return;
    }
    const name = this.newName();
    const error = this.session.createProfile(name);
    if (error) return;
    this.creating.set(false);
    this.announce.emit(
      `Perfil "${this.session.identity()?.displayName ?? name}" criado e ativado.`,
    );
  }

  protected async remove(profile: LocalProfile): Promise<void> {
    const isActive = profile.id === this.activeId();
    const next = this.session.profiles().find((p) => p.id !== profile.id);
    const after = isActive
      ? next
        ? ` Este é o perfil ativo: depois da exclusão, "${next.name}" passa a ser o perfil ativo.`
        : ' Este é o único perfil: depois da exclusão, um novo perfil será criado na sua próxima atividade.'
      : '';
    const confirmed = await this.confirm.ask({
      title: `Excluir o perfil "${profile.name}"?`,
      message:
        'Todos os dados locais deste perfil serão perdidos: cursos, aulas concluídas, ' +
        'exercícios e tentativas, histórico, rascunhos do laboratório e preferências visuais. ' +
        `Essa ação não pode ser desfeita. Os outros perfis não são afetados.${after}`,
      confirmLabel: 'Excluir perfil',
      tone: 'danger',
      always: true,
    });
    if (!confirmed) return;
    this.session.deleteProfile(profile.id);
    this.announce.emit(`Perfil "${profile.name}" excluído.`);
    // O botão usado deixou de existir: o foco vai para o título da lista.
    setTimeout(() => document.getElementById('perfis-titulo')?.focus());
  }
}
