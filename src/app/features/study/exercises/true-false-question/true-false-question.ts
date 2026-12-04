import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { TrueFalseExercise } from '../../../../core/models/exercise.model';

/** Afirmações para marcar como verdadeiras ou falsas. */
@Component({
  selector: 'app-true-false-question',
  templateUrl: './true-false-question.html',
  styleUrl: '../question.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrueFalseQuestion {
  readonly exercise = input.required<TrueFalseExercise>();
  readonly answers = model<Readonly<Record<string, boolean>>>({});
  readonly disabled = input(false);
  /** Resultado por afirmação na última avaliação. */
  readonly checked = input<Readonly<Record<string, boolean>> | null>(null);

  protected set(id: string, value: boolean): void {
    this.answers.update((answers) => ({ ...answers, [id]: value }));
  }
}
