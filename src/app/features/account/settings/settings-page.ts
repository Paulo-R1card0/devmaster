import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../../core/identity/session.service';
import { MotionPreference } from '../../../core/preferences/preferences.model';
import { PreferencesService } from '../../../core/preferences/preferences.service';
import { ThemeDefinition } from '../../../core/theme/theme.model';
import { ThemeService } from '../../../core/theme/theme.service';
import { Avatar } from '../../../shared/components/avatar/avatar';
import { Icon } from '../../../shared/components/icon/icon';
import { ThemePicker } from './theme-picker/theme-picker';

/**
 * Central de configurações: aparência, experiência de aprendizagem,
 * acessibilidade e perfil. Cada alteração é aplicada na hora e salva nas
 * preferências do perfil local ativo.
 */
@Component({
  selector: 'app-settings-page',
  imports: [RouterLink, Icon, Avatar, ThemePicker],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPage {
  protected readonly preferences = inject(PreferencesService);
  protected readonly themes = inject(ThemeService);
  protected readonly session = inject(SessionService);
  protected readonly status = signal('');

  protected onThemeChanged(theme: ThemeDefinition): void {
    this.announce(`Tema ${theme.name} aplicado e salvo ${this.where()}.`);
  }

  protected setMotion(motion: MotionPreference): void {
    this.preferences.update({ motion });
    this.announce(
      motion === 'reduce'
        ? 'Animações reduzidas em toda a plataforma.'
        : 'Animações conforme a preferência do sistema.',
    );
  }

  protected toggleConfirm(): void {
    const next = !this.preferences.confirmDestructive();
    this.preferences.update({ confirmDestructive: next });
    this.announce(
      next
        ? 'Confirmação antes de limpar ou restaurar código ativada.'
        : 'Confirmação antes de limpar ou restaurar código desativada.',
    );
  }

  protected reset(): void {
    this.preferences.reset();
    this.announce('Preferências restauradas para o padrão (tema DevMaster Blue).');
  }

  private where(): string {
    const name = this.session.identity()?.displayName;
    return name ? `no perfil "${name}"` : 'no seu perfil';
  }

  private announce(message: string): void {
    this.status.set('');
    queueMicrotask(() => this.status.set(message));
  }
}
