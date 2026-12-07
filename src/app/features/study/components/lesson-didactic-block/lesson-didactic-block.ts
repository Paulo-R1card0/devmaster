import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ComparisonBlock, PracticeBlock } from '../../../../core/models/lesson-content.model';
import { CodeBlock } from '../../../../shared/components/code-block/code-block';
import { RichText } from '../../../../shared/components/rich-text/rich-text';

const VERDICTS: Record<ComparisonBlock['versions'][number]['verdict'], string> = {
  inadequada: 'Inadequada',
  correta: 'Correta',
  melhor: 'Melhor estruturada',
};

/**
 * Blocos do padrão didático da Etapa 8: comparação de implementações e
 * prática orientada. O resultado esperado e a dica da prática ficam
 * recolhidos para que o aluno tente antes de conferir.
 */
@Component({
  selector: 'app-lesson-didactic-block',
  imports: [CodeBlock, RichText],
  templateUrl: './lesson-didactic-block.html',
  styleUrl: './lesson-didactic-block.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonDidacticBlock {
  readonly block = input.required<ComparisonBlock | PracticeBlock>();
  protected readonly verdicts = VERDICTS;
}
