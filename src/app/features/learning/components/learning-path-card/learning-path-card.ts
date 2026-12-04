import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { getCourseById } from '../../../../core/data/courses.data';
import { Course } from '../../../../core/models/course.model';
import { LearningPath } from '../../../../core/models/learning-path.model';

@Component({
  selector: 'app-learning-path-card',
  templateUrl: './learning-path-card.html',
  styleUrl: './learning-path-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearningPathCard {
  readonly path = input.required<LearningPath>();
  /** Posição da trilha na lista, exibida como referência visual. */
  readonly position = input.required<number>();

  protected readonly courses = computed(() =>
    this.path()
      .courses.map((id) => getCourseById(id))
      .filter((course): course is Course => course !== undefined),
  );

  protected readonly levelLabel = computed(() => {
    const [start, end] = this.path().levelRange;
    return start === end ? start : `${start} → ${end}`;
  });
}
