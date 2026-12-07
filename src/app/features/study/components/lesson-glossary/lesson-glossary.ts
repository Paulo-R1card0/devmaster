import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GlossaryEntry } from '../../../../core/models/lesson-content.model';
import { RichText } from '../../../../shared/components/rich-text/rich-text';

/** Vocabulário técnico da aula e a relação com a próxima. */
@Component({
  selector: 'app-lesson-glossary',
  imports: [RichText],
  templateUrl: './lesson-glossary.html',
  styleUrl: './lesson-glossary.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonGlossary {
  readonly glossary = input<readonly GlossaryEntry[]>([]);
  readonly nextStep = input<string>();
}
