import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { QuestionAndAnswer } from '../../../../core/models/lesson-content.model';
import { RichText } from '../../../../shared/components/rich-text/rich-text';

/**
 * Perguntas com resposta recolhida: questões de reflexão e avaliação de
 * compreensão. O aluno formula a resposta antes de abrir a da aula.
 */
@Component({
  selector: 'app-lesson-questions',
  imports: [RichText],
  templateUrl: './lesson-questions.html',
  styleUrl: './lesson-questions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonQuestions {
  readonly items = input.required<readonly QuestionAndAnswer[]>();
  readonly heading = input.required<string>();
  readonly headingId = input.required<string>();
  readonly lead = input<string>();
  readonly answerLabel = input('Ver resposta comentada');
}
