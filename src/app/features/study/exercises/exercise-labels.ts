import {
  EvaluationStatus,
  ExerciseDifficulty,
  ExerciseModality,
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

export const MODALITY_LABELS: Record<ExerciseModality, string> = {
  interpretacao: 'Interpretação',
  completar: 'Completar',
  corrigir: 'Correção',
  construir: 'Construção',
  problema: 'Problema contextualizado',
  modificar: 'Modificação',
  integrador: 'Desafio integrador',
};

/** O que cada modalidade pede, em uma frase (exibida junto ao rótulo). */
export const MODALITY_DESCRIPTIONS: Record<ExerciseModality, string> = {
  interpretacao: 'Leia o código ou a situação e preveja ou explique o resultado.',
  completar: 'Preencha as partes que faltam em um código quase pronto.',
  corrigir: 'Encontre e corrija os defeitos de um código que não funciona como deveria.',
  construir: 'Escreva a solução a partir do enunciado.',
  problema: 'Resolva um problema de uma situação real com o que você aprendeu.',
  modificar: 'Altere um código que já funciona para atender a uma nova exigência.',
  integrador: 'Combine conceitos de várias aulas em uma solução completa.',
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
export const ATTEMPTS_TO_UNLOCK_SOLUTION = 3;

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
