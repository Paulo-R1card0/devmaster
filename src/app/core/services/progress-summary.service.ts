import { computed, inject, Injectable } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { catchError, forkJoin, map, of } from 'rxjs';
import { PUBLISHED_LESSONS_SOURCE } from '../data/lessons/published-lessons';
import { Course } from '../models/course.model';
import { Exercise } from '../models/exercise.model';
import { CourseService } from './course.service';
import { ExerciseService } from './exercise.service';
import {
  CourseSummary,
  exerciseStats,
  ProgressSnapshot,
  resumeList,
  summarizeCourse,
  summarizeOverall,
} from './progress-summary';
import { ProgressService } from './progress.service';

/**
 * Números do progresso, calculados a partir do ProgressService (fonte
 * única) e do catálogo. Tudo é `computed`: qualquer atividade registrada
 * atualiza o painel, os cards de cursos e o currículo sem recarregar.
 */
@Injectable({ providedIn: 'root' })
export class ProgressSummaryService {
  private readonly progress = inject(ProgressService);
  private readonly published = inject(PUBLISHED_LESSONS_SOURCE);
  private readonly exerciseService = inject(ExerciseService);

  /** Cursos do catálogo (null enquanto carrega). */
  readonly catalog = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(catchError(() => of<readonly Course[]>([]))),
    { initialValue: null },
  );

  private readonly snapshot = computed<ProgressSnapshot>(() => ({
    lessons: this.progress.lessons(),
    courses: this.progress.courses(),
    exercises: this.progress.exercises(),
    exerciseViews: this.progress.exerciseViews(),
  }));

  readonly courseSummaries = computed<readonly CourseSummary[]>(() => {
    const snapshot = this.snapshot();
    return (this.catalog() ?? []).map((course) =>
      summarizeCourse(course, snapshot, this.published(course.slug)),
    );
  });

  private readonly bySlug = computed(
    () => new Map(this.courseSummaries().map((s) => [s.course.slug, s])),
  );

  readonly overall = computed(() => summarizeOverall(this.courseSummaries()));

  readonly startedCourses = computed(() =>
    this.courseSummaries().filter((s) => s.status !== 'not-started'),
  );

  readonly resume = computed(() => resumeList(this.courseSummaries()));

  /** Cursos com atividade; só muda quando a lista muda (evita recarregar). */
  private readonly startedSlugs = computed(() => this.startedCourses().map((s) => s.course.slug), {
    equal: (a, b) => a.join() === b.join(),
  });

  /** Exercícios dos cursos com atividade (carregados sob demanda). */
  readonly exerciseCatalog = rxResource({
    params: () => this.startedSlugs(),
    stream: ({ params }) =>
      params.length
        ? forkJoin(params.map((slug) => this.exerciseService.getCourseExercises(slug))).pipe(
            map((lists): readonly Exercise[] => lists.flat()),
          )
        : of<readonly Exercise[]>([]),
  });

  readonly exerciseTitles = computed(
    () => new Map((this.exerciseCatalog.value() ?? []).map((e) => [e.id, e] as const)),
  );

  readonly exercises = computed(() =>
    exerciseStats(
      this.snapshot(),
      this.progress.activity(),
      this.startedSlugs(),
      this.exerciseCatalog.hasValue() ? this.exerciseCatalog.value() : null,
    ),
  );

  summaryOf(courseSlug: string): CourseSummary | undefined {
    return this.bySlug().get(courseSlug);
  }
}
