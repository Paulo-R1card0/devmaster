import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgressService } from '../../../../core/services/progress.service';
import { Icon } from '../../../../shared/components/icon/icon';
import {
  DIFFICULTY_LABELS,
  PROGRESS_LABELS,
  progressState,
  TYPE_LABELS,
} from '../../exercises/exercise-labels';
import { ProfileSwitcher } from '../../../../shared/components/profile-switcher/profile-switcher';
import { LessonContext } from '../../lesson-context';
import { PendingLessonNotice } from '../../components/pending-lesson-notice/pending-lesson-notice';
import { RichText } from '../../../../shared/components/rich-text/rich-text';

/** Aba "Exercícios": lista dos exercícios da aula com o progresso local. */
@Component({
  selector: 'app-exercise-list-panel',
  imports: [PendingLessonNotice, RouterLink, Icon, ProfileSwitcher, RichText],
  templateUrl: './exercise-list-panel.html',
  styleUrl: './exercise-list-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseListPanel {
  protected readonly context = inject(LessonContext);
  private readonly progress = inject(ProgressService);

  protected readonly typeLabels = TYPE_LABELS;
  protected readonly difficultyLabels = DIFFICULTY_LABELS;
  protected readonly progressLabels = PROGRESS_LABELS;

  protected readonly items = computed(() => {
    const records = this.progress.exercises();
    return (this.context.exercises.value() ?? []).map((exercise) => {
      const progress = records[exercise.id];
      return { exercise, progress, state: progressState(progress) };
    });
  });

  protected readonly completed = computed(
    () => this.items().filter((item) => item.state === 'completed').length,
  );
}
