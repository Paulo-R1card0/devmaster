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
  {
    path: 'aprender',
    loadChildren: () => import('./features/study/study.routes').then((m) => m.STUDY_ROUTES),
  },
  {
    path: 'dashboard',
    title: 'Meu painel | DevMaster',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'perfil',
    title: 'Meu perfil | DevMaster',
    loadComponent: () =>
      import('./features/account/profile/profile-page').then((m) => m.ProfilePage),
  },
  {
    path: 'configuracoes',
    title: 'Configurações | DevMaster',
    loadComponent: () =>
      import('./features/account/settings/settings-page').then((m) => m.SettingsPage),
  },
  {
    path: 'metodologia',
    title: 'Metodologia | DevMaster',
    loadComponent: () =>
      import('./features/academic/methodology-page/methodology-page').then(
        (m) => m.MethodologyPage,
      ),
  },
  {
    path: 'curriculo',
    title: 'Mapa curricular | DevMaster',
    loadComponent: () =>
      import('./features/academic/curriculum-page/curriculum-page').then((m) => m.CurriculumPage),
  },
  // Endereço usado na Etapa 3, mantido para links antigos.
  { path: 'estudar/:courseSlug', redirectTo: '/aprender/:courseSlug' },
  { path: '**', redirectTo: '' },
];
