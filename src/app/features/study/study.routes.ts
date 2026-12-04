import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { map } from 'rxjs';
import { CourseService } from '../../core/services/course.service';
import { lessonPath, locateLesson } from './utils/lesson-navigation';

const lessonTitle =
  (section?: string): ResolveFn<string> =>
  (route) => {
    // Rotas filhas não herdam os parâmetros da aula: reúne os de todo o caminho.
    const params: Record<string, string> = Object.assign(
      {},
      ...route.pathFromRoot.map((r) => r.params),
    );
    return inject(CourseService)
      .getCourseBySlug(params['courseSlug'] ?? '')
      .pipe(
        map((course) => {
          if (!course) return 'Curso não encontrado | DevMaster';
          const location = locateLesson(course, params['moduleId'] ?? '', params['lessonId'] ?? '');
          if (!location) return `Aula não encontrada | ${course.title} | DevMaster`;
          const { lesson } = location.current;
          const prefix = section ? `${section} · ` : '';
          return `${prefix}Aula ${lesson.code}: ${lesson.title} | ${course.title} | DevMaster`;
        }),
      );
  };

/**
 * Ambiente de aprendizagem.
 * /aprender/:curso leva à primeira aula; /aprender/:curso/modulo-N/aula-N abre a aula,
 * com as abas /exercicios, /exercicios/:id e /laboratorio.
 */
export const STUDY_ROUTES: Routes = [
  {
    path: ':courseSlug',
    pathMatch: 'full',
    redirectTo: ({ params }) => lessonPath(params['courseSlug'], 1, 1).join('/'),
  },
  {
    path: ':courseSlug/:moduleId/:lessonId',
    loadComponent: () => import('./pages/lesson-page/lesson-page').then((m) => m.LessonPage),
    children: [
      {
        path: '',
        title: lessonTitle(),
        loadComponent: () =>
          import('./panels/content-panel/content-panel').then((m) => m.ContentPanel),
      },
      {
        path: 'exercicios',
        title: lessonTitle('Exercícios'),
        loadComponent: () =>
          import('./panels/exercise-list-panel/exercise-list-panel').then(
            (m) => m.ExerciseListPanel,
          ),
      },
      {
        path: 'exercicios/:exerciseId',
        title: lessonTitle('Exercício'),
        loadComponent: () =>
          import('./panels/exercise-panel/exercise-panel').then((m) => m.ExercisePanel),
      },
      {
        path: 'laboratorio',
        title: lessonTitle('Laboratório'),
        loadComponent: () => import('./panels/lab-panel/lab-panel').then((m) => m.LabPanel),
      },
      { path: '**', redirectTo: '/cursos' },
    ],
  },
  { path: '**', redirectTo: '/cursos' },
];
