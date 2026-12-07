import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CourseSummary } from '../../../core/services/progress-summary';
import { Icon } from '../icon/icon';
import { ProgressBar } from '../progress-bar/progress-bar';

/** Situação e progresso do aluno em um curso (cards e página do curso). */
@Component({
  selector: 'app-course-progress',
  imports: [Icon, ProgressBar],
  template: `
    @let s = summary();
    <p class="text">
      @if (s.status === 'completed') {
        <strong class="done"><app-icon name="check" [size]="14" /> Concluído</strong>
      } @else {
        <strong>Em andamento · {{ s.percent }}%</strong>
      }
      <span class="count"
        >{{ s.completedLessons }} de {{ s.availableLessons }}
        {{
          s.availableLessons === 1 ? 'aula disponível concluída' : 'aulas disponíveis concluídas'
        }}</span
      >
    </p>
    <app-progress-bar
      [value]="s.percent"
      [label]="'Seu progresso em ' + s.course.title + ': ' + s.percent + '%'"
    />
  `,
  styles: `
    @use 'tokens' as *;

    :host {
      display: grid;
      gap: $space-2;
    }

    .text {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: $space-1 $space-3;
      font-size: $font-size-xs;
      color: $color-text-muted;
    }

    strong {
      color: $color-text;
    }

    .done {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: $color-success-text;
    }

    :host(.is-large) .text {
      font-size: $font-size-sm;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseProgress {
  readonly summary = input.required<CourseSummary>();
}
