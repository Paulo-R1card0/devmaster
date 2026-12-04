import { CourseId, CourseLevel } from './course.model';

export interface LearningPath {
  id: string;
  title: string;
  /** Objetivo da trilha, em uma frase. */
  objective: string;
  description: string;
  /** Nível em que a trilha começa e onde termina. */
  levelRange: readonly [CourseLevel, CourseLevel];
  /** Cursos da plataforma que compõem a trilha, em ordem. */
  courses: readonly CourseId[];
  /** Etapas de estudo da trilha, em ordem. */
  steps: readonly string[];
}
