import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AVATARS, AvatarId, DEFAULT_AVATAR } from '../../../../core/identity/avatars';
import {
  PROFILE_NAME_MAX,
  validateProfileName,
} from '../../../../core/identity/profile-validation';
import { SessionService } from '../../../../core/identity/session.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Icon } from '../../../../shared/components/icon/icon';

/**
 * Edição do perfil ativo: nome de exibição e avatar. O identificador é
 * apenas exibido (nunca muda). Nada é salvo até o aluno confirmar.
 */
@Component({
  selector: 'app-profile-editor',
  imports: [Avatar, Icon],
  templateUrl: './profile-editor.html',
  styleUrl: './profile-editor.scss',
  host: { '(keydown.escape)': 'cancel()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileEditor {
  private readonly session = inject(SessionService);

  readonly profileId = input.required<string>();
  readonly name = input.required<string>();
  readonly avatar = input<AvatarId | undefined>();
  readonly saved = output<void>();
  readonly cancelled = output<void>();

  protected readonly avatars = AVATARS;
  protected readonly maxLength = PROFILE_NAME_MAX;
  protected readonly draftName = linkedSignal(() => this.name());
  protected readonly draftAvatar = linkedSignal<AvatarId>(() => this.avatar() ?? DEFAULT_AVATAR);
  /** Erros só aparecem depois da primeira tentativa de salvar. */
  protected readonly submitted = signal(false);
  protected readonly serverError = signal<string | null>(null);

  protected readonly error = computed(() =>
    validateProfileName(this.draftName(), this.session.profiles(), this.profileId()),
  );
  protected readonly visibleError = computed(() =>
    this.submitted() ? (this.error() ?? this.serverError()) : null,
  );
  protected readonly changed = computed(
    () =>
      this.draftName().trim() !== this.name() ||
      this.draftAvatar() !== (this.avatar() ?? DEFAULT_AVATAR),
  );

  protected onName(event: Event): void {
    this.serverError.set(null);
    this.draftName.set((event.target as HTMLInputElement).value);
  }

  protected save(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
    if (this.error()) {
      document.getElementById('perfil-nome-editar')?.focus();
      return;
    }
    const error = this.session.updateProfile(this.profileId(), {
      displayName: this.draftName(),
      avatar: this.draftAvatar(),
    });
    if (error) {
      this.serverError.set(error);
      return;
    }
    this.saved.emit();
  }

  protected cancel(): void {
    this.cancelled.emit();
  }
}
