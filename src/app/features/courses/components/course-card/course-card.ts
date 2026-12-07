import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSE_LEVELS } from '../../../../core/data/catalog-taxonomy.data';
import { Course } from '../../../../core/models/course.model';
import { ProgressSummaryService } from '../../../../core/services/progress-summary.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { CourseProgress } from '../../../../shared/components/course-progress/course-progress';
import { countLessons } from '../../utils/course-filters';

@Component({
  selector: 'app-course-card',
  imports: [RouterLink, Icon, CourseProgress],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseCard {
  readonly course = input.required<Course>();
  /** Nível do título do card, conforme a hierarquia da página. */
  readonly headingLevel = input<2 | 3>(3);

  protected readonly levels = COURSE_LEVELS;
  protected readonly titleId = computed(() => `curso-${this.course().slug}`);
  protected readonly moduleCount = computed(() => this.course().modules.length);
  protected readonly lessonCount = computed(() => countLessons(this.course()));

  /** Progresso do perfil ativo, só quando o curso foi iniciado. */
  private readonly summaries = inject(ProgressSummaryService);
  protected readonly progress = computed(() => {
    const summary = this.summaries.summaryOf(this.course().slug);
    return summary && summary.status !== 'not-started' ? summary : undefined;
  });
}
