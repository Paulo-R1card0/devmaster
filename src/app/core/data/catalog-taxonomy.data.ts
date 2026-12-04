import { CourseLevel, CourseLevelId } from '../models/course.model';
import { Area, AreaId, Technology, TechnologyId } from '../models/technology.model';

export const AREAS: Readonly<Record<AreaId, Area>> = {
  'front-end': { id: 'front-end', name: 'Front-end' },
};

/** Tecnologias em ordem de exibição. */
export const TECHNOLOGIES: readonly Technology[] = [
  { id: 'html', name: 'HTML', category: 'Estrutura Web', badge: '</>', areaId: 'front-end' },
  { id: 'css', name: 'CSS', category: 'Estilização Web', badge: '{ }', areaId: 'front-end' },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programação Web',
    badge: 'JS',
    areaId: 'front-end',
  },
];

/** Níveis em ordem crescente de dificuldade. */
export const COURSE_LEVELS: readonly CourseLevel[] = [
  { id: 'basico', label: 'Básico', rank: 1 },
  { id: 'intermediario', label: 'Intermediário', rank: 2 },
  { id: 'avancado', label: 'Avançado', rank: 3 },
];

const TECHNOLOGIES_BY_ID = new Map(TECHNOLOGIES.map((t) => [t.id, t]));
const LEVELS_BY_ID = new Map(COURSE_LEVELS.map((l) => [l.id, l]));

export function getTechnology(id: TechnologyId): Technology {
  const technology = TECHNOLOGIES_BY_ID.get(id);
  if (!technology) throw new Error(`Tecnologia desconhecida: ${id}`);
  return technology;
}

export function getCourseLevel(id: CourseLevelId): CourseLevel {
  const level = LEVELS_BY_ID.get(id);
  if (!level) throw new Error(`Nível desconhecido: ${id}`);
  return level;
}

export function isTechnologyId(value: unknown): value is TechnologyId {
  return typeof value === 'string' && TECHNOLOGIES_BY_ID.has(value as TechnologyId);
}

export function isCourseLevelId(value: unknown): value is CourseLevelId {
  return typeof value === 'string' && LEVELS_BY_ID.has(value as CourseLevelId);
}
