import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { map } from 'rxjs';
import { CourseService } from '../../core/services/course.service';

/** Título da aba do navegador na página de um curso. */
const courseTitle: ResolveFn<string> = (route) =>
  inject(CourseService)
    .getCourseBySlug(route.paramMap.get('slug') ?? '')
    .pipe(map((course) => `${course?.title ?? 'Curso não encontrado'} | DevMaster`));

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
];
