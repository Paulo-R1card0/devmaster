import { NavLink } from '../models/nav-link.model';

/** Links principais, compartilhados entre cabeçalho e rodapé. */
export const MAIN_NAV_LINKS: readonly NavLink[] = [
  { label: 'Início', path: '/', fragment: 'inicio' },
  { label: 'Cursos', path: '/cursos' },
  { label: 'Trilhas', path: '/', fragment: 'trilhas' },
  { label: 'Sobre', path: '/', fragment: 'sobre' },
];

/** Páginas da proposta pedagógica (rodapé e páginas de curso). */
export const ACADEMIC_NAV_LINKS: readonly NavLink[] = [
  { label: 'Metodologia', path: '/metodologia' },
  { label: 'Mapa curricular', path: '/curriculo' },
];
