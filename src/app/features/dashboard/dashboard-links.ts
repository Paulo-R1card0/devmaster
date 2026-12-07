import { Course, CourseModule, Lesson } from '../../core/models/course.model';
import { Exercise } from '../../core/models/exercise.model';
import { lessonPath } from '../study/utils/lesson-navigation';

export interface LessonLookup {
  module: CourseModule;
  lesson: Lesson;
  path: string[];
}

/** Localiza uma aula pelo slug no currículo do curso. */
export function findLesson(course: Course | undefined, lessonSlug: string | undefined) {
  if (!course || !lessonSlug) return undefined;
  for (const module of course.modules) {
    const lesson = module.lessons.find((l) => l.slug === lessonSlug);
    if (lesson) {
      return {
        module,
        lesson,
        path: lessonPath(course.slug, module.number, lesson.number),
      } satisfies LessonLookup;
    }
  }
  return undefined;
}

/** Caminho de um exercício (/aprender/curso/modulo-N/aula-N/exercicios/id). */
export function exercisePath(course: Course | undefined, exercise: Exercise | undefined) {
  if (!exercise) return undefined;
  const found = findLesson(course, exercise.lessonSlug);
  return found ? [...found.path, 'exercicios', exercise.id] : undefined;
}
