import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgressSummaryService } from '../../../../core/services/progress-summary.service';
import { ProgressService } from '../../../../core/services/progress.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { DateFormatPipe } from '../../../../shared/pipes/date-format';
import { describeActivity } from '../../activity-text';

/** Eventos exibidos antes de "Ver histórico completo". */
export const RECENT_ACTIVITY_LIMIT = 8;
/** Eventos acrescentados a cada "Mostrar mais" no histórico completo. */
export const ACTIVITY_PAGE = 25;

/** Atividade recente e histórico completo, do mais recente para o mais antigo. */
@Component({
  selector: 'app-dashboard-activity',
  imports: [RouterLink, Icon, DateFormatPipe],
  templateUrl: './dashboard-activity.html',
  styleUrl: './dashboard-activity.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardActivity {
  private readonly progress = inject(ProgressService);
  private readonly summary = inject(ProgressSummaryService);

  private readonly coursesBySlug = computed(
    () => new Map((this.summary.catalog() ?? []).map((c) => [c.slug, c] as const)),
  );
  protected readonly showAllActivity = signal(false);
  protected readonly activityLimit = signal(ACTIVITY_PAGE);
  protected readonly activity = computed(() => {
    const limit = this.showAllActivity() ? this.activityLimit() : RECENT_ACTIVITY_LIMIT;
    return this.progress
      .activity()
      .slice(0, limit)
      .map((e) => describeActivity(e, this.coursesBySlug(), this.summary.exerciseTitles()));
  });
  protected readonly activityTotal = computed(() => this.progress.activity().length);

  protected toggleActivity(): void {
    this.showAllActivity.update((v) => !v);
    this.activityLimit.set(ACTIVITY_PAGE);
  }

  protected moreActivity(): void {
    this.activityLimit.update((n) => n + ACTIVITY_PAGE);
  }
}
