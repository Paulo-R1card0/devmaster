import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { avatarIcon, AvatarId, initialsOf } from '../../../core/identity/avatars';
import { Icon } from '../icon/icon';

/** Avatar do perfil local: símbolo escolhido ou iniciais do nome. Decorativo. */
@Component({
  selector: 'app-avatar',
  imports: [Icon],
  template: `
    @if (icon(); as name) {
      <app-icon [name]="name" [size]="iconSize()" />
    } @else {
      <span class="avatar__initials">{{ initials() }}</span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: var(--avatar-size, 40px);
      height: var(--avatar-size, 40px);
      border: 1px solid var(--dm-border-highlight);
      border-radius: 999px;
      background: var(--dm-primary-soft);
      color: var(--dm-accent-light);
      font-weight: 700;
      line-height: 1;
      user-select: none;
    }
    .avatar__initials {
      font-size: calc(var(--avatar-size, 40px) * 0.38);
      letter-spacing: 0.02em;
    }
  `,
  host: { 'aria-hidden': 'true', '[style.--avatar-size.px]': 'size()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Avatar {
  readonly name = input('');
  readonly avatar = input<AvatarId | undefined>();
  readonly size = input(40);

  protected readonly icon = computed(() => avatarIcon(this.avatar()));
  protected readonly initials = computed(() => initialsOf(this.name()));
  protected readonly iconSize = computed(() => Math.round(this.size() * 0.5));
}
