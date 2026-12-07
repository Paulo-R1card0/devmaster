import type { AvatarId } from '../identity/avatars';
import { CodeFiles, EvaluationStatus, ExerciseAnswer } from './exercise.model';

// =============================================================
// Progresso de aprendizagem (formato salvo).
//
// Só ficam salvos os fatos: quando algo começou, foi acessado, tentado
// ou concluído. Percentuais, estados de curso e totais são calculados
// (progress-summary.ts), para nunca ficarem desatualizados quando novas
// aulas forem publicadas.
//
// Todas as estruturas são JSON simples (datas em ISO 8601), no formato
// de uma futura API REST. Ver docs/BACKEND.md.
// =============================================================

/** Versão atual do formato salvo. Dados antigos são migrados ao carregar. */
export const PROGRESS_SCHEMA_VERSION = 2;

/**
 * Perfil local: separa o progresso de quem usa o mesmo navegador.
 * Não é uma conta: não tem senha e fica apenas neste dispositivo.
 */
export interface LocalProfile {
  /** Identificador interno: nunca muda, nem quando o nome é editado. */
  id: string;
  /** Nome de exibição. */
  name: string;
  createdAt: string;
  /** Avatar predefinido (ausente = iniciais do nome). */
  avatar?: AvatarId;
}

export interface AttemptSummary {
  at: string;
  status: EvaluationStatus;
  /** Percentual de critérios atendidos, de 0 a 100. */
  score: number;
  passedCriteria: number;
  totalCriteria: number;
}

export interface ExerciseProgress {
  exerciseId: string;
  /** Curso do exercício ('' quando não foi possível identificar em dados antigos). */
  courseSlug: string;
  attempts: number;
  /** Última tentativa: data, situação e resultado. */
  lastAttempt: AttemptSummary;
  /** Última resposta enviada, para o aluno continuar de onde parou. */
  lastAnswer: ExerciseAnswer;
  /** Melhor resultado (0 a 100). */
  bestScore: number;
  completed: boolean;
  completedAt?: string;
}

/** Exercício aberto pelo aluno (visualizado, mesmo sem tentativas). */
export interface ExerciseView {
  exerciseId: string;
  courseSlug: string;
  firstViewedAt: string;
  lastViewedAt: string;
}

/**
 * Aula acessada. Abrir a aula não a conclui: a conclusão é sempre uma
 * ação explícita do aluno (`completedAt`).
 */
export interface LessonProgress {
  courseSlug: string;
  lessonSlug: string;
  startedAt: string;
  lastAccessAt: string;
  completedAt?: string;
}

/** Curso com alguma atividade do aluno. */
export interface CourseProgress {
  courseSlug: string;
  startedAt: string;
  lastActivityAt: string;
  /**
   * Data em que todas as aulas publicadas foram concluídas, e quantas eram.
   * Se novas aulas forem publicadas depois, o curso volta a "em andamento"
   * no cálculo, e a nova conclusão é registrada quando acontecer.
   */
  completedAt?: string;
  completedWithLessons?: number;
}

export type ActivityType =
  | 'course-started'
  | 'course-completed'
  | 'lesson-started'
  | 'lesson-accessed'
  | 'lesson-completed'
  | 'lesson-reopened'
  | 'exercise-attempted'
  | 'exercise-completed'
  | 'exercise-best-score'
  | 'lab-used';

/** Evento do histórico. Traz só identificadores; os títulos vêm do catálogo. */
export interface ActivityEvent {
  /** Identificador estável: eventos repetidos com o mesmo id não são duplicados. */
  id: string;
  type: ActivityType;
  at: string;
  profileId: string;
  courseSlug: string;
  lessonSlug?: string;
  exerciseId?: string;
  /** Resultado (0 a 100) em tentativas e novas melhores pontuações. */
  score?: number;
  status?: EvaluationStatus;
}

/** Tudo o que é salvo para um perfil (formato de uma futura API). */
export interface ProfileData {
  version: typeof PROGRESS_SCHEMA_VERSION;
  exercises: Readonly<Record<string, ExerciseProgress>>;
  exerciseViews: Readonly<Record<string, ExerciseView>>;
  /** Aulas, por chave "curso/aula" (ex.: "html-basico/seu-primeiro-arquivo-html"). */
  lessons: Readonly<Record<string, LessonProgress>>;
  courses: Readonly<Record<string, CourseProgress>>;
  /** Histórico, do mais recente para o mais antigo (limitado, ver MAX_ACTIVITY). */
  activity: readonly ActivityEvent[];
  /** Rascunhos do laboratório, por chave "curso/aula". */
  labDrafts: Readonly<Record<string, CodeFiles>>;
}

export interface ProfilesState {
  activeId: string | null;
  profiles: readonly LocalProfile[];
}

/** Quantidade máxima de eventos guardados no histórico de cada perfil. */
export const MAX_ACTIVITY = 300;

export const lessonKey = (courseSlug: string, lessonSlug: string) => `${courseSlug}/${lessonSlug}`;

export function emptyProfileData(): ProfileData {
  return {
    version: PROGRESS_SCHEMA_VERSION,
    exercises: {},
    exerciseViews: {},
    lessons: {},
    courses: {},
    activity: [],
    labDrafts: {},
  };
}
