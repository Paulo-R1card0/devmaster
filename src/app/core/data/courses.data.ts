import { Course, CourseId, CourseLevel } from '../models/course.model';

export const COURSE_LEVELS: readonly CourseLevel[] = ['Iniciante', 'Intermediário', 'Avançado'];

export const FEATURED_COURSES: readonly Course[] = [
  {
    id: 'html',
    name: 'HTML',
    category: 'Estrutura Web',
    badge: '</>',
    description:
      'Aprenda a estruturar páginas com HTML semântico, formulários e boas práticas de acessibilidade.',
    level: 'Iniciante',
    topics: ['Estrutura de documentos', 'Tags semânticas', 'Formulários', 'Acessibilidade básica'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Estilização Web',
    badge: '{ }',
    description:
      'Domine seletores, Flexbox, Grid e técnicas de layout responsivo para criar interfaces modernas.',
    level: 'Iniciante',
    topics: ['Seletores e cascata', 'Box model', 'Flexbox e Grid', 'Design responsivo'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programação Web',
    badge: 'JS',
    description:
      'Desenvolva a lógica de programação e torne suas páginas interativas com JavaScript moderno.',
    level: 'Intermediário',
    topics: [
      'Lógica e tipos de dados',
      'Funções e objetos',
      'Manipulação do DOM',
      'Programação assíncrona',
    ],
  },
];

const COURSES_BY_ID = new Map<CourseId, Course>(
  FEATURED_COURSES.map((course) => [course.id, course]),
);

export function getCourseById(id: CourseId): Course | undefined {
  return COURSES_BY_ID.get(id);
}
