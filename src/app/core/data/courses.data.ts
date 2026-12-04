import { CourseRecord } from '../models/course.model';
import { CSS_COURSES } from './courses/css.data';
import { HTML_COURSES } from './courses/html.data';
import { JAVASCRIPT_COURSES } from './courses/javascript.data';

/**
 * Cursos cadastrados (somente Front-end nesta etapa), em ordem de catálogo.
 * Os currículos ficam em um arquivo por tecnologia, em ./courses.
 * Datas de publicação ainda não foram definidas, por isso não são informadas.
 */
export const COURSE_RECORDS: readonly CourseRecord[] = [
  ...HTML_COURSES,
  ...CSS_COURSES,
  ...JAVASCRIPT_COURSES,
];
