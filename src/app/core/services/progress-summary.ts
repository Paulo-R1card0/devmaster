import { Course, CourseModule, Lesson } from '../models/course.model';
import { Exercise } from '../models/exercise.model';
import {
  ActivityEvent,
  CourseProgress,
  ExerciseProgress,
  ExerciseView,
  LessonProgress,
  lessonKey,
} from '../models/progress.model';

// =============================================================
// Regras de cálculo do progresso (funções puras, sem estado).
//
// - Progresso de um curso = aulas concluídas / aulas publicadas do curso.
//   Aulas em preparação não entram no denominador.
// - Progresso geral = soma das aulas concluídas / soma das aulas
//   publicadas, considerando os cursos iniciados pelo aluno.
// - Curso concluído = todas as aulas publicadas concluídas (e ao menos uma
//   publicada). Se novas aulas forem publicadas, volta a "em andamento".
// - Aproveitamento médio = média do melhor resultado nos exercícios
//   tentados, exibida só a partir de MIN_EXERCISES_FOR_AVERAGE exercícios.
// - Percentuais são arredondados para baixo: 100% só quando está completo.
// =============================================================

export type CourseStatus = 'not-started' | 'in-progress' | 'completed';
export type LessonState = 'not-started' | 'started' | 'completed';

/** Mínimo de exercícios tentados para exibir o aproveitamento médio. */
export const MIN_EXERCISES_FOR_AVERAGE = 3;
/** Mínimo de dias com tentativas para exibir a evolução do desempenho. */
export const MIN_DAYS_FOR_TREND = 3;
/** Dias (com tentativas) exibidos na evolução do desempenho. */
export const TREND_DAYS = 10;

export interface ProgressSnapshot {
  lessons: Readonly<Record<string, LessonProgress>>;
  courses: Readonly<Record<string, CourseProgress>>;
  exercises: Readonly<Record<string, ExerciseProgress>>;
  exerciseViews?: Readonly<Record<string, ExerciseView>>;
}

export type PublishedLookup = (courseSlug: string) => ReadonlySet<string>;

export interface LessonTarget {
  module: CourseModule;
  lesson: Lesson;
  path: readonly string[];
  available: boolean;
  state: LessonState;
  lastAccessAt?: string;
}

export interface CourseSummary {
  course: Course;
  status: CourseStatus;
  registeredLessons: number;
  availableLessons: number;
  completedLessons: number;
  /** 0 a 100, arredondado para baixo. */
  percent: number;
  startedAt?: string;
  lastActivityAt?: string;
  /** Data da conclusão, só quando o curso está concluído. */
  completedAt?: string;
  /** Última aula acessada no curso. */
  lastLesson?: LessonTarget;
  /** Onde continuar: última aula se ainda não concluída, senão a próxima publicada. */
  continueAt?: LessonTarget;
}

export interface OverallSummary {
  coursesStarted: number;
  coursesCompleted: number;
  lessonsCompleted: number;
  /** Aulas publicadas nos cursos iniciados (denominador do progresso geral). */
  lessonsAvailableInStarted: number;
  /** 0 a 100, ou null sem cursos iniciados. */
  percent: number | null;
  /** Totais da plataforma. */
  registeredLessons: number;
  availableLessons: number;
}

const lessonPath = (courseSlug: string, module: number, lesson: number) => [
  '/aprender',
  courseSlug,
  `modulo-${module}`,
  `aula-${lesson}`,
];

export function lessonState(record: LessonProgress | undefined): LessonState {
  if (!record) return 'not-started';
  return record.completedAt ? 'completed' : 'started';
}

function targetOf(
  course: Course,
  module: CourseModule,
  lesson: Lesson,
  snapshot: ProgressSnapshot,
  published: ReadonlySet<string>,
): LessonTarget {
  const record = snapshot.lessons[lessonKey(course.slug, lesson.slug)];
  return {
    module,
    lesson,
    path: lessonPath(course.slug, module.number, lesson.number),
    available: published.has(lesson.slug),
    state: lessonState(record),
    ...(record ? { lastAccessAt: record.lastAccessAt } : {}),
  };
}

const laterOf = (...dates: (string | undefined)[]) =>
  dates.reduce<string | undefined>((a, b) => (b && (!a || b > a) ? b : a), undefined);

/** Resumo do progresso em um curso. */
export function summarizeCourse(
  course: Course,
  snapshot: ProgressSnapshot,
  published: ReadonlySet<string>,
): CourseSummary {
  const targets = course.modules.flatMap((module) =>
    module.lessons.map((lesson) => targetOf(course, module, lesson, snapshot, published)),
  );
  const available = targets.filter((t) => t.available);
  const completed = available.filter((t) => t.state === 'completed').length;
  const record = snapshot.courses[course.slug];
  const touched = targets.filter((t) => t.lastAccessAt);
  const hasExercises = Object.values(snapshot.exercises).some((e) => e.courseSlug === course.slug);
  const started = !!record || touched.length > 0 || hasExercises;

  const status: CourseStatus = !started
    ? 'not-started'
    : available.length > 0 && completed === available.length
      ? 'completed'
      : 'in-progress';

  const lastLesson = touched.reduce<LessonTarget | undefined>(
    (best, t) => (!best || t.lastAccessAt! > best.lastAccessAt! ? t : best),
    undefined,
  );
  const nextAvailable = available.find((t) => t.state !== 'completed');
  const continueAt =
    lastLesson && lastLesson.available && lastLesson.state !== 'completed'
      ? lastLesson
      : (nextAvailable ?? available[0]);

  const lessonDates = touched.map((t) => t.lastAccessAt);
  const lastActivityAt = laterOf(record?.lastActivityAt, ...lessonDates);
  const firstLesson = touched.map((t) => snapshot.lessons[lessonKey(course.slug, t.lesson.slug)]);
  const startedAt =
    record?.startedAt ??
    firstLesson.map((l) => l.startedAt).sort()[0] ??
    (started ? lastActivityAt : undefined);

  return {
    course,
    status,
    registeredLessons: targets.length,
    availableLessons: available.length,
    completedLessons: completed,
    percent: available.length ? Math.floor((completed / available.length) * 100) : 0,
    ...(startedAt ? { startedAt } : {}),
    ...(lastActivityAt ? { lastActivityAt } : {}),
    ...(status === 'completed'
      ? {
          completedAt:
            (record?.completedWithLessons === available.length ? record.completedAt : undefined) ??
            laterOf(
              ...available.map(
                (t) => snapshot.lessons[lessonKey(course.slug, t.lesson.slug)]?.completedAt,
              ),
            ),
        }
      : {}),
    ...(lastLesson ? { lastLesson } : {}),
    ...(continueAt ? { continueAt } : {}),
  };
}

export function summarizeOverall(summaries: readonly CourseSummary[]): OverallSummary {
  const started = summaries.filter((s) => s.status !== 'not-started');
  const lessonsCompleted = started.reduce((n, s) => n + s.completedLessons, 0);
  const lessonsAvailableInStarted = started.reduce((n, s) => n + s.availableLessons, 0);
  return {
    coursesStarted: started.length,
    coursesCompleted: started.filter((s) => s.status === 'completed').length,
    lessonsCompleted,
    lessonsAvailableInStarted,
    percent: lessonsAvailableInStarted
      ? Math.floor((lessonsCompleted / lessonsAvailableInStarted) * 100)
      : null,
    registeredLessons: summaries.reduce((n, s) => n + s.registeredLessons, 0),
    availableLessons: summaries.reduce((n, s) => n + s.availableLessons, 0),
  };
}

// -------------------------------------------------------------
// Meus cursos: filtros e ordenação
// -------------------------------------------------------------

export type CourseFilter = 'all' | 'in-progress' | 'completed';
export type CourseSort = 'recent' | 'progress-desc' | 'progress-asc';

export function filterAndSortCourses(
  summaries: readonly CourseSummary[],
  filter: CourseFilter,
  sort: CourseSort,
): CourseSummary[] {
  const started = summaries.filter((s) => s.status !== 'not-started');
  const filtered = filter === 'all' ? started : started.filter((s) => s.status === filter);
  const byRecent = (a: CourseSummary, b: CourseSummary) =>
    (b.lastActivityAt ?? '').localeCompare(a.lastActivityAt ?? '');
  const compare: Record<CourseSort, (a: CourseSummary, b: CourseSummary) => number> = {
    recent: byRecent,
    'progress-desc': (a, b) => b.percent - a.percent || byRecent(a, b),
    'progress-asc': (a, b) => a.percent - b.percent || byRecent(a, b),
  };
  return [...filtered].sort(compare[sort]);
}

// -------------------------------------------------------------
// Retomada dos estudos
// -------------------------------------------------------------

export interface ResumeItem {
  summary: CourseSummary;
  /** Última aula acessada. */
  lesson: LessonTarget;
  /**
   * Destino do botão "Continuar": a própria aula, ou uma alternativa
   * publicada quando ela ainda está em preparação (null se não houver).
   */
  target: LessonTarget | null;
}

/** Últimas aulas acessadas, uma por curso, da mais recente para a mais antiga. */
export function resumeList(summaries: readonly CourseSummary[]): ResumeItem[] {
  return summaries
    .filter((s) => s.lastLesson)
    .map((summary) => {
      const lesson = summary.lastLesson!;
      const target = lesson.available ? lesson : (summary.continueAt ?? null);
      return { summary, lesson, target: target?.available ? target : null };
    })
    .sort((a, b) => b.lesson.lastAccessAt!.localeCompare(a.lesson.lastAccessAt!));
}

// -------------------------------------------------------------
// Exercícios
// -------------------------------------------------------------

export interface TrendPoint {
  /** Dia (AAAA-MM-DD, horário local). */
  day: string;
  /** Média dos resultados das tentativas do dia (0 a 100). */
  average: number;
  attempts: number;
}

export interface CourseActivityCount {
  courseSlug: string;
  attempts: number;
  completed: number;
}

export interface ExerciseStats {
  completed: number;
  /** Tentados e ainda não concluídos. */
  inProgress: number;
  /** Abertos, sem nenhuma tentativa. */
  viewedOnly: number;
  attempted: number;
  totalAttempts: number;
  /** Exercícios dos cursos iniciados ainda não concluídos (null se o catálogo não carregou). */
  pending: number | null;
  /** Total de exercícios nos cursos iniciados (null se o catálogo não carregou). */
  availableInStarted: number | null;
  /** Média do melhor resultado (0 a 100), ou null com poucos dados. */
  averageBest: number | null;
  /** Exercícios com melhor resultado mais alto. */
  best: ExerciseProgress[];
  /** Últimas tentativas (uma por exercício), mais recentes primeiro. */
  recent: ExerciseProgress[];
  byCourse: CourseActivityCount[];
  /** Evolução diária, ou null sem histórico suficiente. */
  trend: TrendPoint[] | null;
}

function localDay(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Média diária dos resultados das tentativas registradas no histórico. */
export function performanceTrend(activity: readonly ActivityEvent[]): TrendPoint[] | null {
  const days = new Map<string, { sum: number; count: number }>();
  for (const e of activity) {
    if (e.type !== 'exercise-attempted' || e.score === undefined) continue;
    const day = localDay(e.at);
    const entry = days.get(day) ?? { sum: 0, count: 0 };
    entry.sum += e.score;
    entry.count++;
    days.set(day, entry);
  }
  if (days.size < MIN_DAYS_FOR_TREND) return null;
  return [...days.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-TREND_DAYS)
    .map(([day, { sum, count }]) => ({ day, average: Math.round(sum / count), attempts: count }));
}

export function exerciseStats(
  snapshot: ProgressSnapshot,
  activity: readonly ActivityEvent[],
  startedCourses: readonly string[],
  catalog: readonly Exercise[] | null,
): ExerciseStats {
  const records = Object.values(snapshot.exercises);
  const completed = records.filter((e) => e.completed);
  const attemptedIds = new Set(records.map((e) => e.exerciseId));
  const viewedOnly = Object.keys(snapshot.exerciseViews ?? {}).filter(
    (id) => !attemptedIds.has(id),
  ).length;

  let pending: number | null = null;
  let availableInStarted: number | null = null;
  if (catalog) {
    const started = new Set(startedCourses);
    const inStarted = catalog.filter((e) => started.has(e.courseSlug));
    availableInStarted = inStarted.length;
    pending = inStarted.filter((e) => !snapshot.exercises[e.id]?.completed).length;
  }

  const byCourseMap = new Map<string, CourseActivityCount>();
  for (const e of records) {
    if (!e.courseSlug) continue;
    const entry = byCourseMap.get(e.courseSlug) ?? {
      courseSlug: e.courseSlug,
      attempts: 0,
      completed: 0,
    };
    entry.attempts += e.attempts;
    if (e.completed) entry.completed++;
    byCourseMap.set(e.courseSlug, entry);
  }

  return {
    completed: completed.length,
    inProgress: records.length - completed.length,
    viewedOnly,
    attempted: records.length,
    totalAttempts: records.reduce((n, e) => n + e.attempts, 0),
    pending,
    availableInStarted,
    averageBest:
      records.length >= MIN_EXERCISES_FOR_AVERAGE
        ? Math.round(records.reduce((n, e) => n + e.bestScore, 0) / records.length)
        : null,
    best: [...records]
      .sort((a, b) => b.bestScore - a.bestScore || b.lastAttempt.at.localeCompare(a.lastAttempt.at))
      .slice(0, 5),
    recent: [...records]
      .sort((a, b) => b.lastAttempt.at.localeCompare(a.lastAttempt.at))
      .slice(0, 5),
    byCourse: [...byCourseMap.values()].sort((a, b) => b.attempts - a.attempts).slice(0, 3),
    trend: performanceTrend(activity),
  };
}
