import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { ThemeDefinition, ThemeId } from '../../../../core/theme/theme.model';
import { ThemeService } from '../../../../core/theme/theme.service';
import { Icon } from '../../../../shared/components/icon/icon';

/**
 * Seletor de temas em cartões de pré-visualização (grupo de rádios nativo:
 * setas do teclado alternam, o estado selecionado é anunciado). A escolha
 * é aplicada na hora e salva no perfil ativo.
 */
@Component({
  selector: 'app-theme-picker',
  imports: [Icon],
  templateUrl: './theme-picker.html',
  styleUrl: './theme-picker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemePicker {
  protected readonly themes = inject(ThemeService);
  readonly changed = output<ThemeDefinition>();

  /** Cores do próprio tema para a miniatura (independe do tema ativo). */
  protected preview(theme: ThemeDefinition): Record<string, string> {
    const p = theme.palette;
    return {
      '--pv-bg': p.background.base,
      '--pv-alt': p.background.alt,
      '--pv-surface': p.surface.raised,
      '--pv-border': p.border.base,
      '--pv-primary': p.primary.base,
      '--pv-on-primary': p.primary.contrast,
      '--pv-accent': p.accent.light,
      '--pv-text': p.text.base,
      '--pv-muted': p.text.muted,
      '--pv-glow': p.glow.primary,
      '--pv-glow-light': p.glow.light,
    };
  }

  protected swatches(theme: ThemeDefinition): { label: string; color: string }[] {
    const p = theme.palette;
    return [
      { label: 'Fundo', color: p.background.base },
      { label: 'Superfície', color: p.surface.raised },
      { label: 'Principal', color: p.primary.base },
      { label: 'Destaque', color: p.accent.light },
      { label: 'Texto', color: p.text.base },
    ];
  }

  protected select(id: ThemeId): void {
    if (this.themes.theme().id === id) return;
    this.themes.select(id);
    this.changed.emit(this.themes.theme());
  }
}
