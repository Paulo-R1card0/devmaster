import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/components/icon/icon';
import { LessonLocation } from '../../utils/lesson-navigation';

/**
 * Aula anterior / próxima aula. Nos limites do currículo o controle
 * aparece desabilitado (sem link), em vez de levar a lugar nenhum.
 */
@Component({
  selector: 'app-lesson-nav',
  imports: [RouterLink, Icon],
  templateUrl: './lesson-nav.html',
  styleUrl: './lesson-nav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-compact]': 'compact()' },
})
export class LessonNav {
  readonly location = input.required<LessonLocation>();
  /** Versão só com ícones, usada no cabeçalho. */
  readonly compact = input(false);
  readonly available = input<ReadonlySet<string>>();

  protected isPending(slug: string): boolean {
    const available = this.available();
    return !!available && !available.has(slug);
  }
}
