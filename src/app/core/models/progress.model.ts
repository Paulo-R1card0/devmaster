import { CodeFiles, EvaluationStatus, ExerciseAnswer } from './exercise.model';

/**
 * Perfil local: separa o progresso de quem usa o mesmo navegador.
 * Não é uma conta: não tem senha e fica apenas neste dispositivo.
 */
export interface LocalProfile {
  id: string;
  name: string;
  createdAt: string;
}

export interface AttemptSummary {
  at: string;
  status: EvaluationStatus;
  /** Proporção de critérios atendidos, de 0 a 1. */
  score: number;
  passedCriteria: number;
  totalCriteria: number;
}

export interface ExerciseProgress {
  exerciseId: string;
  attempts: number;
  lastAttempt: AttemptSummary;
  /** Última resposta enviada, para o aluno continuar de onde parou. */
  lastAnswer: ExerciseAnswer;
  bestScore: number;
  completed: boolean;
  completedAt?: string;
}

/** Tudo o que é salvo para um perfil (formato de uma futura API). */
export interface ProfileData {
  version: 1;
  exercises: Readonly<Record<string, ExerciseProgress>>;
  /** Rascunhos do laboratório, por chave (ex.: "html-basico/introducao"). */
  labDrafts: Readonly<Record<string, CodeFiles>>;
}

export interface ProfilesState {
  activeId: string | null;
  profiles: readonly LocalProfile[];
}
