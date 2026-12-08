import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { bloomInfo, bloomLevelOf } from '../../../../core/academic/bloom';
import {
  REFERENCE_KIND_LABELS,
  isReferencePending,
  referencesCheckNote,
  referenceKind,
} from '../../../../core/academic/references';
import { CalloutVariant, LessonContent } from '../../../../core/models/lesson-content.model';
import { CodeBlock } from '../../../../shared/components/code-block/code-block';
import { Icon } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';
import { RichText } from '../../../../shared/components/rich-text/rich-text';
import { LessonDidacticBlock } from '../lesson-didactic-block/lesson-didactic-block';
import { LessonGlossary } from '../lesson-glossary/lesson-glossary';
import { LessonQuestions } from '../lesson-questions/lesson-questions';

const CALLOUTS: Record<CalloutVariant, { label: string; icon: IconName }> = {
  importante: { label: 'Importante', icon: 'info' },
  atencao: { label: 'Atenção', icon: 'alert' },
  dica: { label: 'Dica', icon: 'bulb' },
};

/** Apresenta o conteúdo didático de uma aula a partir dos blocos tipados. */
@Component({
  selector: 'app-lesson-content',
  imports: [CodeBlock, Icon, RichText, LessonDidacticBlock, LessonQuestions, LessonGlossary],
  templateUrl: './lesson-content.html',
  styleUrl: './lesson-content.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonContentView {
  readonly content = input.required<LessonContent>();
  protected readonly callouts = CALLOUTS;
  protected readonly checkNote = referencesCheckNote();
  protected readonly pending = isReferencePending;

  /** Nível de Bloom do objetivo, pelo verbo inicial; vazio se não classificável. */
  protected bloom(objective: string): string {
    const level = bloomLevelOf(objective);
    return level ? bloomInfo(level).label : '';
  }

  protected kind(url: string): string {
    return REFERENCE_KIND_LABELS[referenceKind(url)];
  }
}
