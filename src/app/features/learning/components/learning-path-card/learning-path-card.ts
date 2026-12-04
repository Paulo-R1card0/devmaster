import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getCourseLevel, getTechnology } from '../../../../core/data/catalog-taxonomy.data';
import { LearningPath } from '../../../../core/models/learning-path.model';

@Component({
  selector: 'app-learning-path-card',
  imports: [RouterLink],
  templateUrl: './learning-path-card.html',
  styleUrl: './learning-path-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearningPathCard {
  readonly path = input.required<LearningPath>();
  /** Posição da trilha na lista, exibida como referência visual. */
  readonly position = input.required<number>();

  protected readonly technologies = computed(() => this.path().technologies.map(getTechnology));

  protected readonly levelLabel = computed(() => {
    const [start, end] = this.path().levelRange.map((id) => getCourseLevel(id).label);
    return start === end ? start : `${start} → ${end}`;
  });
}
