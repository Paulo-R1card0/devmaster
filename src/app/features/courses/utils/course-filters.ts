import { Course, CourseLevelId } from '../../../core/models/course.model';
import { Technology, TechnologyId } from '../../../core/models/technology.model';

export type CourseSort = 'nivel' | 'alfabetica' | 'recentes';

export interface CourseSortOption {
  value: CourseSort;
  label: string;
}

export interface CourseFilterCriteria {
  search: string;
  technology: TechnologyId | null;
  level: CourseLevelId | null;
}

export const EMPTY_FILTERS: CourseFilterCriteria = { search: '', technology: null, level: null };

const SORT_OPTIONS: readonly CourseSortOption[] = [
  { value: 'nivel', label: 'Nível de dificuldade' },
  { value: 'alfabetica', label: 'Ordem alfabética' },
  { value: 'recentes', label: 'Mais recentes' },
];

/** Remove acentos, normaliza espaços e converte para minúsculas. */
export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function searchableText(course: Course): string {
  return normalizeText(
    [
      course.title,
      course.technology.name,
      course.technology.category,
      course.level.label,
      course.description,
      ...course.keywords,
    ].join(' '),
  );
}

/** Todos os termos pesquisados precisam aparecer no curso, em qualquer ordem. */
export function matchesSearch(course: Course, search: string): boolean {
  const terms = normalizeText(search).split(' ').filter(Boolean);
  if (terms.length === 0) return true;
  const text = searchableText(course);
  return terms.every((term) => text.includes(term));
}

export function filterCourses(
  courses: readonly Course[],
  criteria: CourseFilterCriteria,
): Course[] {
  return courses.filter(
    (course) =>
      (!criteria.technology || course.technology.id === criteria.technology) &&
      (!criteria.level || course.level.id === criteria.level) &&
      matchesSearch(course, criteria.search),
  );
}

/** Retorna uma nova lista ordenada; empates preservam a ordem do catálogo. */
export function sortCourses(courses: readonly Course[], sort: CourseSort): Course[] {
  const sorted = [...courses];
  switch (sort) {
    case 'alfabetica':
      return sorted.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
    case 'recentes':
      return sorted.sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
    case 'nivel':
    default:
      return sorted.sort((a, b) => a.level.rank - b.level.rank);
  }
}

/**
 * Opções de ordenação disponíveis. "Mais recentes" só aparece quando todos
 * os cursos têm data de publicação real cadastrada.
 */
export function getSortOptions(courses: readonly Course[]): CourseSortOption[] {
  const hasDates = courses.length > 0 && courses.every((course) => !!course.publishedAt);
  return SORT_OPTIONS.filter((option) => option.value !== 'recentes' || hasDates);
}

/** Tecnologias que possuem ao menos um curso, sem repetição e na ordem do catálogo. */
export function getAvailableTechnologies(courses: readonly Course[]): Technology[] {
  const unique = new Map<TechnologyId, Technology>();
  for (const course of courses) unique.set(course.technology.id, course.technology);
  return [...unique.values()];
}

/** Total de aulas, somente se todos os módulos tiverem a quantidade cadastrada. */
export function countLessons(course: Course): number | null {
  if (
    course.modules.length === 0 ||
    course.modules.some((module) => module.lessons === undefined)
  ) {
    return null;
  }
  return course.modules.reduce((total, module) => total + (module.lessons ?? 0), 0);
}
