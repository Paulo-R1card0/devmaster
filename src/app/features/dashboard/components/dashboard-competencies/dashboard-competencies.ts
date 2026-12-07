import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { competencyStatus, ExerciseFacts } from '../../../../core/academic/competency-status';
import { ACADEMIC_RECORDS } from '../../../../core/data/academic';
import { COURSE_RECORDS } from '../../../../core/data/courses.data';
import { ProgressService } from '../../../../core/services/progress.service';

interface CourseCompetencies {
  slug: string;
  title: string;
  verifiable: number;
  demonstrated: number;
  inProgress: number;
  selfAssessed: number;
}

/**
 * "Competências": quantas competências com verificação automática foram
 * demonstradas (todos os exercícios de evidência concluídos) em cada curso
 * com atividade. Competências avaliadas por autoavaliação são apenas
 * contadas; a plataforma não as declara demonstradas.
 */
@Component({
  selector: 'app-dashboard-competencies',
  imports: [RouterLink],
  templateUrl: './dashboard-competencies.html',
  styleUrl: './dashboard-competencies.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardCompetencies {
  private readonly progress = inject(ProgressService);

  private readonly facts = computed<ExerciseFacts>(() => ({
    exercises: this.progress.exercises(),
    exerciseViews: this.progress.exerciseViews(),
  }));

  /** Cursos em que alguma competência está em andamento ou demonstrada. */
  protected readonly courses = computed<CourseCompetencies[]>(() => {
    const facts = this.facts();
    const titles = new Map(COURSE_RECORDS.map((c) => [c.slug, c.title] as const));
    return ACADEMIC_RECORDS.map((record) => {
      const row: CourseCompetencies = {
        slug: record.slug,
        title: titles.get(record.slug) ?? record.slug,
        verifiable: 0,
        demonstrated: 0,
        inProgress: 0,
        selfAssessed: 0,
      };
      for (const c of record.modules.flatMap((m) => m.competencies)) {
        const { state } = competencyStatus(c, facts);
        if (state === 'autoavaliacao') row.selfAssessed++;
        else {
          row.verifiable++;
          if (state === 'demonstrada') row.demonstrated++;
          if (state === 'em-andamento') row.inProgress++;
        }
      }
      return row;
    }).filter((row) => row.demonstrated || row.inProgress);
  });

  protected readonly totals = computed(() =>
    this.courses().reduce(
      (t, c) => ({
        demonstrated: t.demonstrated + c.demonstrated,
        inProgress: t.inProgress + c.inProgress,
      }),
      { demonstrated: 0, inProgress: 0 },
    ),
  );
}
