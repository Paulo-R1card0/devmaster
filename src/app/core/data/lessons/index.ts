import { CourseLessonContent } from '../../models/lesson-content.model';

type ContentLoader = () => Promise<CourseLessonContent>;

/**
 * Conteúdo das aulas por curso. Cada arquivo é carregado somente quando o
 * aluno abre aquele curso, mantendo o restante do site leve.
 */
export const LESSON_CONTENT_LOADERS: Readonly<Record<string, ContentLoader>> = {
  'html-basico': () => import('./html-basico.lessons').then((m) => m.CONTENT),
  'html-intermediario': () => import('./html-intermediario.lessons').then((m) => m.CONTENT),
  'html-avancado': () => import('./html-avancado.lessons').then((m) => m.CONTENT),
  'css-basico': () => import('./css-basico.lessons').then((m) => m.CONTENT),
  'css-intermediario': () => import('./css-intermediario.lessons').then((m) => m.CONTENT),
  'css-avancado': () => import('./css-avancado.lessons').then((m) => m.CONTENT),
  'javascript-basico': () => import('./javascript-basico.lessons').then((m) => m.CONTENT),
  'javascript-intermediario': () =>
    import('./javascript-intermediario.lessons').then((m) => m.CONTENT),
  'javascript-avancado': () => import('./javascript-avancado.lessons').then((m) => m.CONTENT),
};
