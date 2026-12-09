import { Provider } from '@angular/core';
import { COURSE_RECORDS } from '../courses.data';
import { slugify } from '../../services/course.service';
import { PUBLISHED_LESSONS_SOURCE, publishedLessons } from './published-lessons';

/**
 * Apoio a testes: simula um curso parcialmente publicado.
 *
 * Desde a Etapa 11 todos os cursos têm as aulas publicadas, então o estado
 * "conteúdo em preparação" deixou de existir nos dados reais. Os testes desse
 * estado usam o HTML Avançado com apenas o módulo 1 publicado, pela mesma fonte
 * injetável que o progresso e o ambiente de estudo consultam.
 */
export const PARTIAL_COURSE = 'html-avancado';

const partialRecord = COURSE_RECORDS.find((r) => r.slug === PARTIAL_COURSE)!;
const firstModule = new Set(partialRecord.modules[0].lessons.map(slugify));

export const PARTIAL_PUBLICATION: Provider = {
  provide: PUBLISHED_LESSONS_SOURCE,
  useValue: (courseSlug: string) =>
    courseSlug === PARTIAL_COURSE ? firstModule : publishedLessons(courseSlug),
};
