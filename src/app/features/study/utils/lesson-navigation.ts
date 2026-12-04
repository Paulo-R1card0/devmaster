import { Course, CourseModule, Lesson } from '../../../core/models/course.model';

/** Aula localizada no currículo, com sua posição na sequência do curso. */
export interface LessonRef {
  module: CourseModule;
  lesson: Lesson;
  /** Posição na sequência completa do curso, a partir de 1. */
  position: number;
  path: readonly string[];
}

export interface LessonLocation {
  current: LessonRef;
  previous?: LessonRef;
  next?: LessonRef;
  total: number;
}

export const STUDY_BASE = '/aprender';

/** Caminho da aula: /aprender/html-basico/modulo-1/aula-2. */
export function lessonPath(
  courseSlug: string,
  moduleNumber: number,
  lessonNumber: number,
): string[] {
  return [STUDY_BASE, courseSlug, `modulo-${moduleNumber}`, `aula-${lessonNumber}`];
}

/** Lê "modulo-2" ou "aula-3". Retorna null para qualquer outro formato. */
export function parsePosition(segment: string, prefix: 'modulo' | 'aula'): number | null {
  const match = new RegExp(`^${prefix}-([1-9]\\d*)$`).exec(segment);
  return match ? Number(match[1]) : null;
}

/** Todas as aulas do curso na ordem curricular. */
export function flattenLessons(course: Course): LessonRef[] {
  let position = 0;
  return course.modules.flatMap((module) =>
    module.lessons.map((lesson) => ({
      module,
      lesson,
      position: ++position,
      path: lessonPath(course.slug, module.number, lesson.number),
    })),
  );
}

/** Localiza a aula pelos segmentos da URL. */
export function locateLesson(
  course: Course,
  moduleId: string,
  lessonId: string,
): LessonLocation | undefined {
  const moduleNumber = parsePosition(moduleId, 'modulo');
  const lessonNumber = parsePosition(lessonId, 'aula');
  if (moduleNumber === null || lessonNumber === null) return undefined;
  const lessons = flattenLessons(course);
  const index = lessons.findIndex(
    (ref) => ref.module.number === moduleNumber && ref.lesson.number === lessonNumber,
  );
  if (index === -1) return undefined;
  return {
    current: lessons[index],
    previous: lessons[index - 1],
    next: lessons[index + 1],
    total: lessons.length,
  };
}
