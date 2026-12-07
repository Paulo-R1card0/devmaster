// Modelo acadêmico do DevMaster (Etapa 8).
//
// O currículo (títulos, módulos e aulas) continua em `CourseRecord`. Aqui
// ficam os dados de plano de ensino: ementa, objetivos classificados pela
// Taxonomia de Bloom revisada, competências, avaliação, bibliografia e
// rubricas. Os registros são ligados aos cursos pelo `slug` e aos módulos
// pela posição, sem duplicar o currículo.
//
// O DevMaster usa uma metodologia inspirada em práticas universitárias,
// mas não é uma instituição de ensino superior: não há créditos,
// reconhecimento oficial, certificação nem diplomas.

import { CourseLevelId } from './course.model';
import { ReferenceLink } from './lesson-content.model';

/** Níveis cognitivos da Taxonomia de Bloom revisada (Anderson e Krathwohl). */
export type BloomLevel = 'lembrar' | 'compreender' | 'aplicar' | 'analisar' | 'avaliar' | 'criar';

/** Objetivo de aprendizagem com o nível cognitivo que ele exige. */
export interface AcademicObjective {
  text: string;
  level: BloomLevel;
}

/**
 * Competência desenvolvida em um módulo. `evidence` lista os exercícios
 * corrigidos automaticamente que a comprovam; sem evidência automática, a
 * competência é verificada por autoavaliação (rubrica ou critérios de
 * domínio), e a plataforma não a declara demonstrada.
 */
export interface Competency {
  /** Identificador estável, ex.: "html-basico.m1.c1". */
  id: string;
  text: string;
  evidence?: readonly string[];
}

/** Formatos de atividade usados nas avaliações. */
export type AssessmentFormat =
  | 'questoes-objetivas'
  | 'interpretacao-de-codigo'
  | 'correcao-de-codigo'
  | 'implementacao'
  | 'desafio-pratico'
  | 'autoavaliacao';

/** Atividade de consolidação ao fim de um módulo. */
export interface ConsolidationActivity {
  title: string;
  description: string;
  formats: readonly AssessmentFormat[];
  /** Exercícios da plataforma que fazem parte da consolidação. */
  exercises?: readonly string[];
}

/** Plano de um módulo (alinhado por posição a `CourseRecord.modules`). */
export interface ModuleAcademicRecord {
  objective: string;
  justification: string;
  competencies: readonly Competency[];
  /** Conhecimentos necessários além dos módulos anteriores do mesmo curso. */
  prerequisites?: readonly string[];
  consolidation: ConsolidationActivity;
  /** O que o aluno deve conseguir fazer para considerar o módulo dominado. */
  mastery: readonly string[];
}

/** Os três níveis de desempenho usados em todas as rubricas. */
export type RubricLevelId = 'em-desenvolvimento' | 'adequado' | 'avancado';

export interface RubricCriterion {
  criterion: string;
  /** Descrição observável de cada nível de desempenho. */
  levels: Readonly<Record<RubricLevelId, string>>;
}

/** Plano de um projeto (ligado a `ProjectRecord` pelo título). */
export interface ProjectAcademicRecord {
  /** Igual ao título do projeto em `CourseRecord.projects`. */
  title: string;
  goal: string;
  requirements: readonly string[];
  deliverables: readonly string[];
  /** Estimativa pedagógica de dedicação, em horas. */
  estimatedHours: number;
  rubric: readonly RubricCriterion[];
}

export interface Bibliography {
  /** Documentação oficial e especificações. */
  basic: readonly ReferenceLink[];
  /** Material complementar identificável. */
  complementary: readonly ReferenceLink[];
}

/** Plano de ensino de um curso. */
export interface CourseAcademicRecord {
  slug: string;
  /** Área de conhecimento, ex.: "Desenvolvimento web — linguagens de marcação". */
  area: string;
  ementa: string;
  justification: readonly string[];
  generalObjective: string;
  specificObjectives: readonly AcademicObjective[];
  competencies: readonly string[];
  skills: readonly string[];
  methodology: readonly string[];
  assessment: readonly string[];
  bibliography: Bibliography;
  modules: readonly ModuleAcademicRecord[];
  projects: readonly ProjectAcademicRecord[];
}

/** Critérios que diferenciam os níveis de dificuldade. */
export interface LevelCriteria {
  id: CourseLevelId;
  focus: string;
  criteria: readonly string[];
  /** Níveis de Bloom predominantes nos objetivos do nível. */
  predominantLevels: readonly BloomLevel[];
}
