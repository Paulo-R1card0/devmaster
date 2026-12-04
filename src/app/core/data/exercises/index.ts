import { Exercise } from '../../models/exercise.model';

type ExerciseLoader = () => Promise<readonly Exercise[]>;

/**
 * Exercícios por curso, carregados apenas quando o aluno abre o curso.
 * Cada arquivo exporta `EXERCISES`, ligados às aulas pelo slug.
 */
export const EXERCISE_LOADERS: Readonly<Record<string, ExerciseLoader>> = {
  'html-basico': () => import('./html-basico.exercises').then((m) => m.EXERCISES),
  'html-intermediario': () => import('./html-intermediario.exercises').then((m) => m.EXERCISES),
  'html-avancado': () => import('./html-avancado.exercises').then((m) => m.EXERCISES),
  'css-basico': () => import('./css-basico.exercises').then((m) => m.EXERCISES),
  'css-intermediario': () => import('./css-intermediario.exercises').then((m) => m.EXERCISES),
  'css-avancado': () => import('./css-avancado.exercises').then((m) => m.EXERCISES),
  'javascript-basico': () => import('./javascript-basico.exercises').then((m) => m.EXERCISES),
  'javascript-intermediario': () =>
    import('./javascript-intermediario.exercises').then((m) => m.EXERCISES),
  'javascript-avancado': () => import('./javascript-avancado.exercises').then((m) => m.EXERCISES),
};
