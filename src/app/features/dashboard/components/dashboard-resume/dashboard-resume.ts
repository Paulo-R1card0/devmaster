import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgressSummaryService } from '../../../../core/services/progress-summary.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { DateFormatPipe } from '../../../../shared/pipes/date-format';

/** "Continuar aprendendo": última aula acessada e outros cursos recentes. */
@Component({
  selector: 'app-dashboard-resume',
  imports: [RouterLink, Icon, DateFormatPipe],
  templateUrl: './dashboard-resume.html',
  styleUrl: './dashboard-resume.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardResume {
  private readonly summary = inject(ProgressSummaryService);

  protected readonly resume = computed(() => this.summary.resume()[0]);
  protected readonly otherResume = computed(() => this.summary.resume().slice(1, 4));
  protected readonly firstCourse = computed(() => this.summary.catalog()?.[0]);
}
