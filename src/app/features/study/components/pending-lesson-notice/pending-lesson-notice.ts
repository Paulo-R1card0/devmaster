import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/components/icon/icon';
import { LessonContext } from '../../lesson-context';

/**
 * Aviso exibido nos exercícios de uma aula cujo texto ainda está em
 * preparação: o exercício pode ser feito, mas a teoria correspondente
 * ainda não está publicada na plataforma.
 */
@Component({
  selector: 'app-pending-lesson-notice',
  imports: [RouterLink, Icon],
  template: `
    @if (context.contentPending()) {
      <p class="notice" role="note">
        <app-icon name="clock" [size]="16" />
        <span>
          O texto desta aula ainda está em preparação. Os exercícios já podem ser feitos, mas a
          fundamentação correspondente ainda não foi publicada; consulte as referências do
          <a [routerLink]="planPath()">plano de ensino</a> ou estude antes as aulas disponíveis.
        </span>
      </p>
    }
  `,
  styles: `
    @use 'tokens' as *;

    .notice {
      display: flex;
      gap: $space-2;
      padding: $space-3 $space-4;
      border: $border-width solid $color-border;
      border-left: 3px solid $color-warning;
      border-radius: $radius-md;
      background: $color-bg-alt;
      font-size: $font-size-sm;
      color: $color-text-muted;

      app-icon {
        flex: none;
        margin-top: 0.2em;
        color: $color-warning-text;
      }

      a {
        color: $color-accent-light;
        text-decoration: underline;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingLessonNotice {
  protected readonly context = inject(LessonContext);

  protected planPath(): string[] {
    return ['/cursos', this.context.params().courseSlug, 'plano-de-ensino'];
  }
}
