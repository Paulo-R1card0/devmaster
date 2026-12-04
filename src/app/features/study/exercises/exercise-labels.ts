import {
  EvaluationStatus,
  ExerciseDifficulty,
  ExerciseType,
} from '../../../core/models/exercise.model';
import { ExerciseProgress } from '../../../core/models/progress.model';

export const TYPE_LABELS: Record<ExerciseType, string> = {
  'multiple-choice': 'Múltipla escolha',
  'true-false': 'Verdadeiro ou falso',
  'complete-code': 'Completar código',
  'write-code': 'Escrever código',
  challenge: 'Desafio prático',
};

export const DIFFICULTY_LABELS: Record<ExerciseDifficulty, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

export const STATUS_LABELS: Record<EvaluationStatus, string> = {
  passed: 'Correto',
  partial: 'Parcialmente correto',
  failed: 'Incorreto',
  error: 'Erro na execução',
};

/** Tentativas a partir das quais a solução comentada é liberada, mesmo sem acerto. */
export const ATTEMPTS_TO_UNLOCK_SOLUTION = 2;

export type ProgressState = 'not-started' | 'in-progress' | 'completed';

export function progressState(progress: ExerciseProgress | undefined): ProgressState {
  if (!progress) return 'not-started';
  return progress.completed ? 'completed' : 'in-progress';
}

export const PROGRESS_LABELS: Record<ProgressState, string> = {
  'not-started': 'Não iniciado',
  'in-progress': 'Em andamento',
  completed: 'Concluído',
};
