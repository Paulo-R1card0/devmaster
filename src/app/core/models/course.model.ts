import { Area, Technology, TechnologyId } from './technology.model';

export type CourseLevelId = 'basico' | 'intermediario' | 'avancado';

export interface CourseLevel {
  id: CourseLevelId;
  label: string;
  /** Ordem de dificuldade: 1 (básico) a 3 (avançado). */
  rank: number;
}

export interface CourseModule {
  title: string;
  /** Quantidade de aulas do módulo, quando cadastrada. */
  lessons?: number;
}

/**
 * Curso como armazenado na fonte de dados.
 * Corresponde ao formato esperado de uma futura API REST.
 */
export interface CourseRecord {
  /** Identificador legível, usado na URL (ex.: "html-basico"). */
  slug: string;
  title: string;
  technologyId: TechnologyId;
  levelId: CourseLevelId;
  description: string;
  /** O que o aluno será capaz de fazer ao concluir. */
  outcomes: readonly string[];
  modules: readonly CourseModule[];
  /** Termos extras considerados na pesquisa. */
  keywords: readonly string[];
  /** Data de publicação (ISO 8601), quando houver informação real. */
  publishedAt?: string;
}

/** Curso pronto para exibição, com tecnologia, área e nível resolvidos. */
export interface Course extends Omit<CourseRecord, 'technologyId' | 'levelId'> {
  technology: Technology;
  area: Area;
  level: CourseLevel;
}
