import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CourseFilter,
  CourseSort,
  CourseSummary,
  filterAndSortCourses,
} from '../../../../core/services/progress-summary';
import { ProgressSummaryService } from '../../../../core/services/progress-summary.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { ProgressBar } from '../../../../shared/components/progress-bar/progress-bar';
import { DateFormatPipe } from '../../../../shared/pipes/date-format';

export const COURSE_FILTERS: readonly { id: CourseFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'in-progress', label: 'Em andamento' },
  { id: 'completed', label: 'Concluídos' },
];

export const COURSE_SORTS: readonly { id: CourseSort; label: string }[] = [
  { id: 'recent', label: 'Última atividade' },
  { id: 'progress-desc', label: 'Maior progresso' },
  { id: 'progress-asc', label: 'Menor progresso' },
];

const STATUS_LABELS: Record<CourseSummary['status'], string> = {
  'not-started': 'Não iniciado',
  'in-progress': 'Em andamento',
  completed: 'Concluído',
};

/** "Meus cursos": cursos iniciados, com filtros e ordenação. */
@Component({
  selector: 'app-dashboard-courses',
  imports: [RouterLink, Icon, ProgressBar, DateFormatPipe],
  templateUrl: './dashboard-courses.html',
  styleUrl: './dashboard-courses.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardCourses {
  private readonly summary = inject(ProgressSummaryService);

  protected readonly filters = COURSE_FILTERS;
  protected readonly sorts = COURSE_SORTS;
  protected readonly statusLabels = STATUS_LABELS;

  protected readonly filter = signal<CourseFilter>('all');
  protected readonly sort = signal<CourseSort>('recent');
  protected readonly myCourses = computed(() =>
    filterAndSortCourses(this.summary.courseSummaries(), this.filter(), this.sort()),
  );
  protected readonly counts = computed(() => {
    const started = this.summary.startedCourses();
    return {
      all: started.length,
      'in-progress': started.filter((s) => s.status === 'in-progress').length,
      completed: started.filter((s) => s.status === 'completed').length,
    } satisfies Record<CourseFilter, number>;
  });
  protected readonly notStarted = computed(
    () => this.summary.courseSummaries().filter((s) => s.status === 'not-started').length,
  );

  protected setSort(event: Event): void {
    this.sort.set((event.target as HTMLSelectElement).value as CourseSort);
  }
}
