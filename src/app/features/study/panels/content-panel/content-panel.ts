import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/components/icon/icon';
import { DateFormatPipe } from '../../../../shared/pipes/date-format';
import { LessonContentView } from '../../components/lesson-content/lesson-content';
import { LessonContext } from '../../lesson-context';

/** Aba "Conteúdo": texto da aula e, ao final, o convite para praticar. */
@Component({
  selector: 'app-content-panel',
  imports: [DateFormatPipe, RouterLink, Icon, LessonContentView],
  templateUrl: './content-panel.html',
  styleUrl: './content-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentPanel {
  protected readonly context = inject(LessonContext);
}
