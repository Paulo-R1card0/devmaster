import { CourseLevelId } from './course.model';
import { TechnologyId } from './technology.model';

export interface LearningPath {
  id: string;
  title: string;
  /** Objetivo da trilha, em uma frase. */
  objective: string;
  description: string;
  /** Nível em que a trilha começa e onde termina. */
  levelRange: readonly [CourseLevelId, CourseLevelId];
  /** Tecnologias estudadas na trilha, em ordem. */
  technologies: readonly TechnologyId[];
  /** Etapas de estudo da trilha, em ordem. */
  steps: readonly string[];
}
