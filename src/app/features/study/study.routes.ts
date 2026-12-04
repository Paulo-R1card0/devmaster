import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { map } from 'rxjs';
import { CourseService } from '../../core/services/course.service';
import { lessonPath, locateLesson } from './utils/lesson-navigation';

const lessonTitle: ResolveFn<string> = (route) =>
  inject(CourseService)
    .getCourseBySlug(route.paramMap.get('courseSlug') ?? '')
    .pipe(
      map((course) => {
        if (!course) return 'Curso não encontrado | DevMaster';
        const location = locateLesson(
          course,
          route.paramMap.get('moduleId') ?? '',
          route.paramMap.get('lessonId') ?? '',
        );
        if (!location) return `Aula não encontrada | ${course.title} | DevMaster`;
        const { lesson } = location.current;
        return `Aula ${lesson.code}: ${lesson.title} | ${course.title} | DevMaster`;
      }),
    );

/**
 * Ambiente de aprendizagem.
 * /aprender/:curso leva à primeira aula; /aprender/:curso/modulo-N/aula-N abre a aula.
 */
export const STUDY_ROUTES: Routes = [
  {
    path: ':courseSlug',
    pathMatch: 'full',
    redirectTo: ({ params }) => lessonPath(params['courseSlug'], 1, 1).join('/'),
  },
  {
    path: ':courseSlug/:moduleId/:lessonId',
    title: lessonTitle,
    loadComponent: () => import('./pages/lesson-page/lesson-page').then((m) => m.LessonPage),
  },
  { path: '**', redirectTo: '/cursos' },
];
