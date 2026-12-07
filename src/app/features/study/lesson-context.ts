import { computed, inject, Injectable, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';
import { Course } from '../../core/models/course.model';
import { CourseService } from '../../core/services/course.service';
import { ExerciseService } from '../../core/services/exercise.service';
import { LessonService } from '../../core/services/lesson.service';
import { lessonState } from '../../core/services/progress-summary';
import { ProgressService } from '../../core/services/progress.service';
import { flattenLessons, locateLesson } from './utils/lesson-navigation';

type CoursesState = { status: 'loading' | 'ready' | 'error'; courses: readonly Course[] };

export interface LessonParams {
  courseSlug: string;
  moduleId: string;
  lessonId: string;
}

/**
 * Estado compartilhado da aula aberta: curso, posição no currículo,
 * conteúdo e exercícios. Fornecido pela LessonPage e lido pelos painéis
 * filhos (conteúdo, exercícios, laboratório), que assim trocam de aba sem
 * recarregar a aula nem perder a navegação.
 */
@Injectable()
export class LessonContext {
  private readonly lessons = inject(LessonService);
  private readonly exerciseService = inject(ExerciseService);

  readonly params = signal<LessonParams>({ courseSlug: '', moduleId: '', lessonId: '' });

  /** Painéis de código (laboratório, exercícios práticos) usam a largura total. */
  readonly wide = signal(false);

  readonly state = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(
        map((courses): CoursesState => ({ status: 'ready', courses })),
        catchError(() => of<CoursesState>({ status: 'error', courses: [] })),
      ),
    { initialValue: { status: 'loading', courses: [] } as CoursesState },
  );

  readonly course = computed(() =>
    this.state().courses.find((course) => course.slug === this.params().courseSlug),
  );

  readonly location = computed(() => {
    const course = this.course();
    const { moduleId, lessonId } = this.params();
    return course ? locateLesson(course, moduleId, lessonId) : undefined;
  });

  /** Caminho base da aula (/aprender/curso/modulo-N/aula-N). */
  readonly basePath = computed(() => this.location()?.current.path ?? []);
  readonly exercisesPath = computed(() => [...this.basePath(), 'exercicios']);
  readonly labPath = computed(() => [...this.basePath(), 'laboratorio']);
  exercisePath(exerciseId: string): string[] {
    return [...this.exercisesPath(), exerciseId];
  }

  readonly content = rxResource({
    params: () => {
      const course = this.course();
      const location = this.location();
      return course && location
        ? { course: course.slug, lesson: location.current.lesson.slug }
        : undefined;
    },
    stream: ({ params }) => this.lessons.getLessonContent(params.course, params.lesson),
  });

  /**
   * A aula ainda não tem texto publicado. Os exercícios ligados a ela
   * continuam acessíveis, mas o aluno é avisado de que a fundamentação
   * ainda não está disponível na plataforma.
   */
  readonly contentPending = computed(
    () => !this.content.isLoading() && !this.content.error() && !this.content.value(),
  );

  readonly available = rxResource({
    params: () => this.course()?.slug,
    stream: ({ params }) => this.lessons.getAvailableLessons(params),
  });

  readonly exercises = rxResource({
    params: () => {
      const course = this.course();
      const location = this.location();
      return course && location
        ? { course: course.slug, lesson: location.current.lesson.slug }
        : undefined;
    },
    stream: ({ params }) => this.exerciseService.getLessonExercises(params.course, params.lesson),
  });

  /** Quantidade de exercícios por aula do curso, para o currículo lateral. */
  readonly courseExerciseCounts = rxResource({
    params: () => this.course()?.slug,
    stream: ({ params }) =>
      this.exerciseService.getCourseExercises(params).pipe(
        map((list) => {
          const counts = new Map<string, number>();
          for (const e of list) counts.set(e.lessonSlug, (counts.get(e.lessonSlug) ?? 0) + 1);
          return counts as ReadonlyMap<string, number>;
        }),
      ),
  });

  private readonly progress = inject(ProgressService);

  /** Situação da aula aberta para o perfil ativo: não iniciada, iniciada ou concluída. */
  readonly lessonProgress = computed(() => {
    const course = this.course();
    const location = this.location();
    return course && location
      ? this.progress.lessonProgress(course.slug, location.current.lesson.slug)
      : undefined;
  });
  readonly lessonState = computed(() => lessonState(this.lessonProgress()));

  /** A aula tem conteúdo publicado e pode ser concluída. */
  readonly canComplete = computed(() => {
    const course = this.course();
    const location = this.location();
    return (
      !!course && !!location && this.progress.canComplete(course.slug, location.current.lesson.slug)
    );
  });

  completeLesson(): void {
    const course = this.course();
    const location = this.location();
    if (course && location) this.progress.completeLesson(course.slug, location.current.lesson.slug);
  }

  reopenLesson(): void {
    const course = this.course();
    const location = this.location();
    if (course && location) this.progress.reopenLesson(course.slug, location.current.lesson.slug);
  }

  readonly exerciseCount = computed(() => this.exercises.value()?.length ?? 0);

  /** Primeira aula com conteúdo, sugerida quando a aula atual está em preparação. */
  readonly firstAvailable = computed(() => {
    const course = this.course();
    const available = this.available.value();
    if (!course || !available) return undefined;
    return flattenLessons(course).find((ref) => available.has(ref.lesson.slug));
  });
}
