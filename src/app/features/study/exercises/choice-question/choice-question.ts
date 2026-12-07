import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { CodeSample } from '../../../../core/models/lesson-content.model';
import { MultipleChoiceExercise } from '../../../../core/models/exercise.model';
import { CodeBlock } from '../../../../shared/components/code-block/code-block';
import { RichText } from '../../../../shared/components/rich-text/rich-text';

/** Pergunta de múltipla escolha: um grupo de opções nativas (radio). */
@Component({
  selector: 'app-choice-question',
  imports: [CodeBlock, RichText],
  templateUrl: './choice-question.html',
  styleUrl: '../question.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChoiceQuestion {
  readonly exercise = input.required<MultipleChoiceExercise>();
  readonly selected = model<string | null>(null);
  readonly disabled = input(false);
  /** Opção conferida na última avaliação e se estava certa. */
  readonly checked = input<{ optionId: string; correct: boolean } | null>(null);

  protected readonly sample = computed<CodeSample | null>(() => {
    const code = this.exercise().code;
    return code ? { language: code.language, code: code.code } : null;
  });
}
