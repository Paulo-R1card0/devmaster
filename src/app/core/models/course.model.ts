import { Area, Technology, TechnologyId } from './technology.model';

// =============================================================
// Registros: formato armazenado (próximo de uma API REST / MySQL).
// Cada interface corresponde a uma futura tabela:
//   cursos, modulos, aulas, objetivos, pre_requisitos, projetos.
// =============================================================

export type CourseLevelId = 'basico' | 'intermediario' | 'avancado';

export interface PrerequisiteRecord {
  description: string;
  /** Curso da plataforma que ensina este conhecimento, quando houver. */
  courseSlug?: string;
  /** Recomendado, mas não obrigatório. */
  recommended?: boolean;
}

export interface ModuleRecord {
  title: string;
  description: string;
  objectives: readonly string[];
  /** Títulos das aulas, na ordem de estudo. */
  lessons: readonly string[];
}

export interface ProjectRecord {
  title: string;
  description: string;
  /** Habilidades aplicadas no projeto. */
  skills: readonly string[];
  /** Número do módulo ao fim do qual o projeto é desenvolvido. */
  moduleNumber: number;
}

export interface CourseRecord {
  /** Identificador legível, usado na URL (ex.: "html-basico"). */
  slug: string;
  title: string;
  technologyId: TechnologyId;
  levelId: CourseLevelId;
  /** Resumo exibido nos cards. */
  description: string;
  /** Apresentação detalhada, em parágrafos. */
  about: readonly string[];
  objectives: readonly string[];
  prerequisites: readonly PrerequisiteRecord[];
  /** Perfis de público-alvo. */
  audience: readonly string[];
  modules: readonly ModuleRecord[];
  projects: readonly ProjectRecord[];
  /** Termos extras considerados na pesquisa do catálogo. */
  keywords: readonly string[];
  /** Data de publicação (ISO 8601), quando houver informação real. */
  publishedAt?: string;
}

// =============================================================
// Modelos de exibição: o que os componentes recebem do serviço.
// =============================================================

export interface CourseLevel {
  id: CourseLevelId;
  label: string;
  /** Ordem de dificuldade: 1 (básico) a 3 (avançado). */
  rank: number;
}

export interface LearningObjective {
  description: string;
}

export interface Prerequisite {
  description: string;
  courseSlug?: string;
  recommended: boolean;
}

export interface Lesson {
  /** Posição da aula dentro do módulo, a partir de 1. */
  number: number;
  /** Código de sequência no curso, ex.: "2.3" (módulo 2, aula 3). */
  code: string;
  /** Identificador da aula, único dentro do curso. */
  slug: string;
  title: string;
}

export interface CourseModule {
  number: number;
  title: string;
  description: string;
  objectives: readonly LearningObjective[];
  lessons: readonly Lesson[];
}

export interface PracticalProject {
  /** Identificador na URL: gerado a partir do título. */
  slug: string;
  title: string;
  description: string;
  skills: readonly string[];
  moduleNumber: number;
}

export interface Course {
  slug: string;
  title: string;
  technology: Technology;
  area: Area;
  level: CourseLevel;
  description: string;
  about: readonly string[];
  objectives: readonly LearningObjective[];
  prerequisites: readonly Prerequisite[];
  audience: readonly string[];
  modules: readonly CourseModule[];
  projects: readonly PracticalProject[];
  keywords: readonly string[];
  publishedAt?: string;
}

/** Etapa da metodologia de ensino, comum a todos os cursos. */
export interface MethodologyStep {
  title: string;
  description: string;
}
