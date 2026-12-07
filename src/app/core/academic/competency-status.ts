import { Competency, CourseAcademicRecord } from '../models/academic.model';
import { ExerciseProgress, ExerciseView } from '../models/progress.model';

/**
 * Situação de uma atividade, do menor para o maior envolvimento. Abrir uma
 * atividade não é o mesmo que tentá-la, e concluí-la não é o mesmo que
 * demonstrar uma competência (que pode exigir várias atividades).
 */
export type ActivityStatus = 'nao-iniciada' | 'acessada' | 'tentada' | 'concluida';

/**
 * - demonstrada: todos os exercícios que comprovam a competência foram
 *   concluídos (critérios atendidos na correção automática);
 * - em-andamento: algum desses exercícios foi aberto, tentado ou concluído;
 * - nao-iniciada: nenhum foi aberto;
 * - autoavaliacao: não há verificação automática; o aluno usa os critérios
 *   de domínio e as rubricas. A plataforma não declara esta competência
 *   como demonstrada.
 */
export type CompetencyState = 'demonstrada' | 'em-andamento' | 'nao-iniciada' | 'autoavaliacao';

export const ACTIVITY_STATUS_LABELS: Readonly<Record<ActivityStatus, string>> = {
  'nao-iniciada': 'Não iniciada',
  acessada: 'Acessada',
  tentada: 'Tentada',
  concluida: 'Concluída',
};

export const COMPETENCY_STATE_LABELS: Readonly<Record<CompetencyState, string>> = {
  demonstrada: 'Demonstrada',
  'em-andamento': 'Em andamento',
  'nao-iniciada': 'Não iniciada',
  autoavaliacao: 'Por autoavaliação',
};

export interface ExerciseFacts {
  exercises: Readonly<Record<string, ExerciseProgress>>;
  exerciseViews: Readonly<Record<string, ExerciseView>>;
}

export function activityStatus(exerciseId: string, facts: ExerciseFacts): ActivityStatus {
  const progress = facts.exercises[exerciseId];
  if (progress?.completed) return 'concluida';
  if (progress && progress.attempts > 0) return 'tentada';
  if (facts.exerciseViews[exerciseId]) return 'acessada';
  return 'nao-iniciada';
}

export interface CompetencyStatus {
  competency: Competency;
  state: CompetencyState;
  /** Exercícios de evidência concluídos. */
  completed: number;
  total: number;
}

export function competencyStatus(competency: Competency, facts: ExerciseFacts): CompetencyStatus {
  const evidence = competency.evidence ?? [];
  if (!evidence.length) {
    return { competency, state: 'autoavaliacao', completed: 0, total: 0 };
  }
  const statuses = evidence.map((id) => activityStatus(id, facts));
  const completed = statuses.filter((s) => s === 'concluida').length;
  const state: CompetencyState =
    completed === evidence.length
      ? 'demonstrada'
      : statuses.some((s) => s !== 'nao-iniciada')
        ? 'em-andamento'
        : 'nao-iniciada';
  return { competency, state, completed, total: evidence.length };
}

export interface CompetencySummary {
  /** Competências com verificação automática. */
  verifiable: number;
  demonstrated: number;
  /** Competências verificadas por autoavaliação. */
  selfAssessed: number;
}

export function summarizeCompetencies(
  records: readonly CourseAcademicRecord[],
  facts: ExerciseFacts,
): CompetencySummary {
  let verifiable = 0;
  let demonstrated = 0;
  let selfAssessed = 0;
  for (const record of records) {
    for (const module of record.modules) {
      for (const c of module.competencies) {
        const status = competencyStatus(c, facts);
        if (status.state === 'autoavaliacao') selfAssessed++;
        else {
          verifiable++;
          if (status.state === 'demonstrada') demonstrated++;
        }
      }
    }
  }
  return { verifiable, demonstrated, selfAssessed };
}
