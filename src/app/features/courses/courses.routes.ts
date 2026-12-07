import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { map } from 'rxjs';
import { CourseService } from '../../core/services/course.service';

/** Título da aba do navegador na página de um curso. */
const courseTitle: ResolveFn<string> = (route) =>
  inject(CourseService)
    .getCourseBySlug(route.paramMap.get('slug') ?? '')
    .pipe(map((course) => `${course?.title ?? 'Curso não encontrado'} | DevMaster`));

/** Título da aba no plano de ensino de um curso. */
const syllabusTitle: ResolveFn<string> = (route) =>
  inject(CourseService)
    .getCourseBySlug(route.paramMap.get('slug') ?? '')
    .pipe(
      map((course) =>
        course
          ? `Plano de ensino: ${course.title} | DevMaster`
          : 'Plano não encontrado | DevMaster',
      ),
    );

export const COURSES_ROUTES: Routes = [
  {
    path: '',
    title: 'Cursos | DevMaster',
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: ':slug',
    title: courseTitle,
    loadComponent: () => import('./pages/course-detail/course-detail').then((m) => m.CourseDetail),
  },
  {
    path: ':slug/plano-de-ensino',
    title: syllabusTitle,
    loadComponent: () =>
      import('../academic/syllabus-page/syllabus-page').then((m) => m.SyllabusPage),
  },
];
