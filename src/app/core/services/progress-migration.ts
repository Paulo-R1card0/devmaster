import { CodeFiles } from '../models/exercise.model';
import {
  ActivityEvent,
  ActivityType,
  AttemptSummary,
  CourseProgress,
  ExerciseProgress,
  ExerciseView,
  LessonProgress,
  MAX_ACTIVITY,
  PROGRESS_SCHEMA_VERSION,
  MAX_DELIVERY_LENGTH,
  ProfileData,
  ProjectProgress,
} from '../models/progress.model';

// =============================================================
// Leitura segura e migração do progresso salvo.
//
// - Versão 1 (Etapa 5): exercícios e rascunhos. É convertida para a
//   versão 2 sem inventar nada: aulas e histórico começam vazios, e cada
//   curso com exercícios recebe como início a data mais antiga conhecida.
// - Versão 2: validada item a item. Itens inválidos são descartados e o
//   restante é aproveitado. Projetos (Etapa 9) são um campo opcional:
//   dados salvos antes dele começam sem projetos.
// - Versão desconhecida ou conteúdo ilegível: nada é convertido. Quem
//   chama decide como preservar o original (ver LocalStorageProgressStore).
// =============================================================

export type LoadIssue =
  /** Alguns itens inválidos foram descartados; o restante foi aproveitado. */
  | 'repaired'
  /** O conteúdo não pôde ser lido. */
  | 'corrupted'
  /** Versão mais nova do que esta aplicação conhece. */
  | 'unsupported-version';

export interface MigrationResult {
  data: ProfileData | null;
  /** Versão original, quando houve migração. */
  migratedFrom?: number;
  issue?: LoadIssue;
  /** Itens descartados por estarem inválidos. */
  dropped: number;
}

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';
const isDate = (v: unknown): v is string => isStr(v) && !Number.isNaN(Date.parse(v));
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const clampScore = (n: number) => Math.min(100, Math.max(0, Math.round(n)));

const STATUSES = new Set(['passed', 'partial', 'failed', 'error']);
const ACTIVITY_TYPES = new Set<ActivityType>([
  'course-started',
  'course-completed',
  'lesson-started',
  'lesson-accessed',
  'lesson-completed',
  'lesson-reopened',
  'exercise-attempted',
  'exercise-completed',
  'exercise-best-score',
  'lab-used',
  'project-started',
  'project-submitted',
  'project-completed',
]);

/** Curso de um exercício pelo prefixo do id (ex.: "html-basico-..." -> "html-basico"). */
export function courseOfExercise(exerciseId: string, courseSlugs: readonly string[]): string {
  return (
    [...courseSlugs]
      .sort((a, b) => b.length - a.length)
      .find((slug) => exerciseId.startsWith(`${slug}-`)) ?? ''
  );
}

class Collector {
  dropped = 0;

  /** Mantém as entradas válidas de um dicionário. */
  record<T>(value: unknown, parse: (key: string, v: unknown) => T | null): Record<string, T> {
    const out: Record<string, T> = {};
    if (value === undefined) return out;
    if (!isObj(value)) {
      this.dropped++;
      return out;
    }
    for (const [key, v] of Object.entries(value)) {
      const parsed = parse(key, v);
      if (parsed) out[key] = parsed;
      else this.dropped++;
    }
    return out;
  }
}

function parseAttempt(v: unknown): AttemptSummary | null {
  if (!isObj(v) || !isDate(v['at']) || !isStr(v['status']) || !STATUSES.has(v['status'])) {
    return null;
  }
  if (!isNum(v['score'])) return null;
  return {
    at: v['at'],
    status: v['status'] as AttemptSummary['status'],
    score: clampScore(v['score']),
    passedCriteria: isNum(v['passedCriteria']) ? v['passedCriteria'] : 0,
    totalCriteria: isNum(v['totalCriteria']) ? v['totalCriteria'] : 0,
  };
}

function parseExercise(
  key: string,
  v: unknown,
  courseSlugs: readonly string[],
): ExerciseProgress | null {
  if (!isObj(v) || v['exerciseId'] !== key) return null;
  const lastAttempt = parseAttempt(v['lastAttempt']);
  if (!lastAttempt || !isNum(v['attempts']) || v['attempts'] < 1) return null;
  if (!isObj(v['lastAnswer']) || !isStr(v['lastAnswer']['type'])) return null;
  const completed = v['completed'] === true;
  const courseSlug =
    isStr(v['courseSlug']) && v['courseSlug']
      ? v['courseSlug']
      : courseOfExercise(key, courseSlugs);
  return {
    exerciseId: key,
    courseSlug,
    attempts: Math.floor(v['attempts']),
    lastAttempt,
    lastAnswer: v['lastAnswer'] as unknown as ExerciseProgress['lastAnswer'],
    bestScore: clampScore(isNum(v['bestScore']) ? v['bestScore'] : lastAttempt.score),
    completed,
    ...(completed && isDate(v['completedAt']) ? { completedAt: v['completedAt'] } : {}),
  };
}

function parseDrafts(key: string, v: unknown): CodeFiles | null {
  if (!isObj(v) || !key) return null;
  const files: CodeFiles = {};
  for (const k of ['html', 'css', 'javascript'] as const) {
    if (v[k] === undefined) continue;
    if (!isStr(v[k])) return null;
    files[k] = v[k];
  }
  return files;
}

function parseView(key: string, v: unknown): ExerciseView | null {
  if (!isObj(v) || v['exerciseId'] !== key || !isStr(v['courseSlug'])) return null;
  if (!isDate(v['firstViewedAt']) || !isDate(v['lastViewedAt'])) return null;
  return {
    exerciseId: key,
    courseSlug: v['courseSlug'],
    firstViewedAt: v['firstViewedAt'],
    lastViewedAt: v['lastViewedAt'],
  };
}

function parseLesson(key: string, v: unknown): LessonProgress | null {
  if (!isObj(v) || !isStr(v['courseSlug']) || !isStr(v['lessonSlug'])) return null;
  if (key !== `${v['courseSlug']}/${v['lessonSlug']}`) return null;
  if (!isDate(v['startedAt']) || !isDate(v['lastAccessAt'])) return null;
  return {
    courseSlug: v['courseSlug'],
    lessonSlug: v['lessonSlug'],
    startedAt: v['startedAt'],
    lastAccessAt: v['lastAccessAt'],
    ...(isDate(v['completedAt']) ? { completedAt: v['completedAt'] } : {}),
  };
}

function parseCourse(key: string, v: unknown): CourseProgress | null {
  if (!isObj(v) || v['courseSlug'] !== key) return null;
  if (!isDate(v['startedAt']) || !isDate(v['lastActivityAt'])) return null;
  const completed = isDate(v['completedAt']) && isNum(v['completedWithLessons']);
  return {
    courseSlug: key,
    startedAt: v['startedAt'],
    lastActivityAt: v['lastActivityAt'],
    ...(completed
      ? {
          completedAt: v['completedAt'] as string,
          completedWithLessons: v['completedWithLessons'] as number,
        }
      : {}),
  };
}

function parseProject(key: string, v: unknown): ProjectProgress | null {
  if (!isObj(v) || !isStr(v['courseSlug']) || !isStr(v['projectSlug'])) return null;
  if (key !== `${v['courseSlug']}/${v['projectSlug']}`) return null;
  if (!isDate(v['startedAt']) || !isDate(v['lastUpdatedAt'])) return null;
  const checked = Array.isArray(v['checkedCriteria'])
    ? [...new Set(v['checkedCriteria'].filter((n) => Number.isInteger(n) && n >= 0))].sort(
        (a, b) => a - b,
      )
    : [];
  const delivery = isStr(v['delivery']) ? v['delivery'].trim().slice(0, MAX_DELIVERY_LENGTH) : '';
  const submitted = isDate(v['submittedAt']) && delivery !== '';
  return {
    courseSlug: v['courseSlug'],
    projectSlug: v['projectSlug'],
    startedAt: v['startedAt'],
    lastUpdatedAt: v['lastUpdatedAt'],
    checkedCriteria: checked,
    ...(delivery ? { delivery } : {}),
    ...(submitted ? { submittedAt: v['submittedAt'] as string } : {}),
    // Concluir exige entrega registrada: uma conclusão sem entrega não é aproveitada.
    ...(submitted && isDate(v['completedAt']) ? { completedAt: v['completedAt'] as string } : {}),
  };
}

function parseEvent(v: unknown): ActivityEvent | null {
  if (!isObj(v) || !isStr(v['id']) || !isDate(v['at'])) return null;
  if (!isStr(v['type']) || !ACTIVITY_TYPES.has(v['type'] as ActivityType)) return null;
  if (!isStr(v['profileId']) || !isStr(v['courseSlug'])) return null;
  return {
    id: v['id'],
    type: v['type'] as ActivityType,
    at: v['at'],
    profileId: v['profileId'],
    courseSlug: v['courseSlug'],
    ...(isStr(v['lessonSlug']) ? { lessonSlug: v['lessonSlug'] } : {}),
    ...(isStr(v['exerciseId']) ? { exerciseId: v['exerciseId'] } : {}),
    ...(isStr(v['projectSlug']) ? { projectSlug: v['projectSlug'] } : {}),
    ...(isNum(v['score']) ? { score: clampScore(v['score']) } : {}),
    ...(isStr(v['status']) && STATUSES.has(v['status'])
      ? { status: v['status'] as ActivityEvent['status'] }
      : {}),
  };
}

function parseActivity(value: unknown, c: Collector): ActivityEvent[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    c.dropped++;
    return [];
  }
  const seen = new Set<string>();
  const events: ActivityEvent[] = [];
  for (const item of value) {
    const event = parseEvent(item);
    if (!event || seen.has(event.id)) {
      c.dropped++;
      continue;
    }
    seen.add(event.id);
    events.push(event);
  }
  return events.sort((a, b) => b.at.localeCompare(a.at)).slice(0, MAX_ACTIVITY);
}

/** Cursos com exercícios na versão 1: início e última atividade conhecidos. */
function coursesFromExercises(
  exercises: Record<string, ExerciseProgress>,
): Record<string, CourseProgress> {
  const courses: Record<string, CourseProgress> = {};
  for (const e of Object.values(exercises)) {
    if (!e.courseSlug) continue;
    const dates = [e.lastAttempt.at, ...(e.completedAt ? [e.completedAt] : [])].sort();
    const current = courses[e.courseSlug];
    const first = dates[0];
    const last = dates[dates.length - 1];
    courses[e.courseSlug] = {
      courseSlug: e.courseSlug,
      startedAt: current && current.startedAt < first ? current.startedAt : first,
      lastActivityAt: current && current.lastActivityAt > last ? current.lastActivityAt : last,
    };
  }
  return courses;
}

/**
 * Converte o que foi lido do armazenamento para o formato atual.
 * `courseSlugs` identifica o curso de exercícios salvos na versão 1.
 */
export function migrateProfileData(raw: unknown, courseSlugs: readonly string[]): MigrationResult {
  if (raw === null || raw === undefined) return { data: null, dropped: 0 };
  if (!isObj(raw) || !isNum(raw['version'])) {
    return { data: null, issue: 'corrupted', dropped: 0 };
  }
  const version = raw['version'];
  if (version > PROGRESS_SCHEMA_VERSION) {
    return { data: null, issue: 'unsupported-version', dropped: 0 };
  }
  if (version !== 1 && version !== 2) return { data: null, issue: 'corrupted', dropped: 0 };

  const c = new Collector();
  const exercises = c.record(raw['exercises'], (k, v) => parseExercise(k, v, courseSlugs));
  const labDrafts = c.record(raw['labDrafts'], parseDrafts);

  let data: ProfileData;
  if (version === 1) {
    data = {
      version: PROGRESS_SCHEMA_VERSION,
      exercises,
      exerciseViews: {},
      lessons: {},
      courses: coursesFromExercises(exercises),
      activity: [],
      labDrafts,
      projects: {},
    };
  } else {
    data = {
      version: PROGRESS_SCHEMA_VERSION,
      exercises,
      exerciseViews: c.record(raw['exerciseViews'], parseView),
      lessons: c.record(raw['lessons'], parseLesson),
      courses: c.record(raw['courses'], parseCourse),
      activity: parseActivity(raw['activity'], c),
      labDrafts,
      projects: c.record(raw['projects'], parseProject),
    };
  }
  return {
    data,
    dropped: c.dropped,
    ...(version !== PROGRESS_SCHEMA_VERSION ? { migratedFrom: version } : {}),
    ...(c.dropped > 0 ? { issue: 'repaired' as const } : {}),
  };
}
