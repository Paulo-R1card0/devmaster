import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { map } from 'rxjs';
import { CourseService } from '../../core/services/course.service';

const studyTitle: ResolveFn<string> = (route) =>
  inject(CourseService)
    .getCourseBySlug(route.paramMap.get('slug') ?? '')
    .pipe(
      map((course) =>
        course
          ? `Área de aprendizagem: ${course.title} | DevMaster`
          : 'Curso não encontrado | DevMaster',
      ),
    );

/**
 * Área de aprendizagem. Enquanto as aulas não existem, a rota leva a uma
 * página provisória que informa o aluno sem simular o início de uma aula.
 */
export const STUDY_ROUTES: Routes = [
  {
    path: ':slug',
    title: studyTitle,
    loadComponent: () =>
      import('./pages/study-placeholder/study-placeholder').then((m) => m.StudyPlaceholder),
  },
  { path: '', redirectTo: '/cursos', pathMatch: 'full' },
];
