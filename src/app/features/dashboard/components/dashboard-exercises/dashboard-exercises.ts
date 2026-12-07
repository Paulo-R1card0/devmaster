import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExerciseProgress } from '../../../../core/models/progress.model';
import { MIN_DAYS_FOR_TREND } from '../../../../core/services/progress-summary';
import { ProgressSummaryService } from '../../../../core/services/progress-summary.service';
import { DateFormatPipe, formatDate } from '../../../../shared/pipes/date-format';
import { exercisePath } from '../../dashboard-links';

/** "Desempenho em exercícios": números, tentativas, cursos e evolução. */
@Component({
  selector: 'app-dashboard-exercises',
  imports: [RouterLink, DateFormatPipe],
  templateUrl: './dashboard-exercises.html',
  styleUrl: './dashboard-exercises.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardExercises {
  private readonly summary = inject(ProgressSummaryService);

  protected readonly minDaysForTrend = MIN_DAYS_FOR_TREND;
  protected readonly exercises = this.summary.exercises;
  protected readonly resume = computed(() => this.summary.resume()[0]);
  protected readonly firstCourse = computed(() => this.summary.catalog()?.[0]);

  private readonly coursesBySlug = computed(
    () => new Map((this.summary.catalog() ?? []).map((c) => [c.slug, c] as const)),
  );

  protected readonly attemptStatus: Record<string, string> = {
    passed: 'Aprovado',
    partial: 'Parcial',
    failed: 'Não aprovado',
    error: 'Erro de execução',
  };

  protected readonly maxCourseAttempts = computed(() =>
    Math.max(1, ...this.exercises().byCourse.map((c) => c.attempts)),
  );

  protected exercisesOf(path: readonly string[]): string[] {
    return [...path, 'exercicios'];
  }

  protected exerciseTitle(record: ExerciseProgress): string {
    return this.summary.exerciseTitles().get(record.exerciseId)?.title ?? 'Exercício';
  }

  protected exerciseLink(record: ExerciseProgress): string[] | undefined {
    const exercise = this.summary.exerciseTitles().get(record.exerciseId);
    return exercisePath(this.coursesBySlug().get(record.courseSlug), exercise);
  }

  protected courseTitle(slug: string): string {
    return this.coursesBySlug().get(slug)?.title ?? 'Curso removido do catálogo';
  }

  /** Dia do gráfico: "04/12". */
  protected shortDay(day: string): string {
    return formatDate(`${day}T12:00:00`, 'short');
  }
}
