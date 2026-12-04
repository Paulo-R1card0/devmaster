import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSE_LEVELS } from '../../../../core/data/catalog-taxonomy.data';
import { Course } from '../../../../core/models/course.model';
import { Icon } from '../../../../shared/components/icon/icon';
import { countLessons } from '../../utils/course-filters';

@Component({
  selector: 'app-course-card',
  imports: [RouterLink, Icon],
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
}
