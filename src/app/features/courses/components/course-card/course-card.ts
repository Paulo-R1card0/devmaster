import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { COURSE_LEVELS } from '../../../../core/data/courses.data';
import { Course } from '../../../../core/models/course.model';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-course-card',
  imports: [Icon],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseCard {
  readonly course = input.required<Course>();

  protected readonly expanded = signal(false);
  protected readonly levels = COURSE_LEVELS;

  /** Posição do nível (1 a 3), usada no indicador visual. */
  protected readonly levelIndex = computed(() => COURSE_LEVELS.indexOf(this.course().level) + 1);
  protected readonly detailsId = computed(() => `curso-${this.course().id}-detalhes`);

  protected toggleDetails(): void {
    this.expanded.update((value) => !value);
  }
}
