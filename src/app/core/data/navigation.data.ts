import { NavLink } from '../models/nav-link.model';

/** Links principais, compartilhados entre cabeçalho e rodapé. */
export const MAIN_NAV_LINKS: readonly NavLink[] = [
  { label: 'Início', path: '/', fragment: 'inicio' },
  { label: 'Cursos', path: '/', fragment: 'cursos' },
  { label: 'Trilhas', path: '/', fragment: 'trilhas' },
  { label: 'Sobre', path: '/', fragment: 'sobre' },
];
