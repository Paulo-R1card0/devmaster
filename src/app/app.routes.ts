import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'DevMaster — Master the Code. Build Your Future.',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'cursos',
    loadChildren: () => import('./features/courses/courses.routes').then((m) => m.COURSES_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
