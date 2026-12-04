import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CalloutVariant, LessonContent } from '../../../../core/models/lesson-content.model';
import { CodeBlock } from '../../../../shared/components/code-block/code-block';
import { Icon } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';
import { RichText } from '../../../../shared/components/rich-text/rich-text';

const CALLOUTS: Record<CalloutVariant, { label: string; icon: IconName }> = {
  importante: { label: 'Importante', icon: 'info' },
  atencao: { label: 'Atenção', icon: 'alert' },
  dica: { label: 'Dica', icon: 'bulb' },
};

/** Apresenta o conteúdo didático de uma aula a partir dos blocos tipados. */
@Component({
  selector: 'app-lesson-content',
  imports: [CodeBlock, Icon, RichText],
  templateUrl: './lesson-content.html',
  styleUrl: './lesson-content.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonContentView {
  readonly content = input.required<LessonContent>();
  protected readonly callouts = CALLOUTS;
}
