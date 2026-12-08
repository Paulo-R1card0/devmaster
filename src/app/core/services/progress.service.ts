import { computed, DestroyRef, inject, Injectable, InjectionToken, signal } from '@angular/core';
import { PUBLISHED_LESSONS_SOURCE } from '../data/lessons/published-lessons';
import { AvatarId, DEFAULT_AVATAR, isAvatarId } from '../identity/avatars';
import {
  normalizeProfileName,
  PROFILE_NAME_MAX,
  validateProfileName,
} from '../identity/profile-validation';
import { CodeFiles, EvaluationResult, Exercise, ExerciseAnswer } from '../models/exercise.model';
import {
  ActivityEvent,
  ActivityType,
  CourseProgress,
  emptyProfileData,
  ExerciseProgress,
  LessonProgress,
  lessonKey,
  LocalProfile,
  MAX_ACTIVITY,
  MAX_DELIVERY_LENGTH,
  ProfileData,
  ProfilesState,
  projectKey,
  ProjectProgress,
} from '../models/progress.model';
import { LoadIssue } from './progress-migration';
import { PROGRESS_STORE } from './progress-store';

const DEFAULT_PROFILE_NAME = 'Meu perfil';

/** Relógio do progresso (substituível nos testes). */
export const PROGRESS_CLOCK = new InjectionToken<() => Date>('PROGRESS_CLOCK', {
  providedIn: 'root',
  factory: () => () => new Date(),
});

/** Situação do armazenamento, exibida ao aluno quando algo não está normal. */
export type StorageNotice = LoadIssue | 'read-only';

/** Referência mínima de um exercício para registrar progresso. */
export type ExerciseRef = Pick<Exercise, 'id' | 'courseSlug'>;

function newId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Data local (AAAA-MM-DD), usada para não repetir eventos no mesmo dia. */
function localDay(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const later = (a: string, b: string) => (a > b ? a : b);

/**
 * Fonte única do progresso de aprendizagem, por perfil local: aulas
 * acessadas e concluídas, cursos, exercícios, histórico e rascunhos do
 * laboratório. Os componentes leem os sinais deste serviço (atualização
 * imediata em toda a interface); os números derivados ficam em
 * ProgressSummaryService. A persistência fica no ProgressStore.
 */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly store = inject(PROGRESS_STORE);
  private readonly clock = inject(PROGRESS_CLOCK);
  private readonly published = inject(PUBLISHED_LESSONS_SOURCE);

  private readonly profilesState = signal<ProfilesState>({ activeId: null, profiles: [] });
  private readonly data = signal<ProfileData>(emptyProfileData());
  /** Se é seguro gravar os dados do perfil ativo. */
  private writable = true;

  readonly profiles = computed(() => this.profilesState().profiles);
  readonly activeProfile = computed<LocalProfile | undefined>(() => {
    const { activeId, profiles } = this.profilesState();
    return profiles.find((p) => p.id === activeId);
  });

  readonly exercises = computed(() => this.data().exercises);
  readonly exerciseViews = computed(() => this.data().exerciseViews);
  readonly lessons = computed(() => this.data().lessons);
  readonly courses = computed(() => this.data().courses);
  readonly activity = computed(() => this.data().activity);
  readonly projects = computed(() => this.data().projects);

  /** Último acesso do perfil ativo: a atividade mais recente registrada. */
  readonly lastActivityAt = computed<string | undefined>(() => {
    const data = this.data();
    let latest = data.activity[0]?.at ?? '';
    for (const c of Object.values(data.courses)) latest = later(latest, c.lastActivityAt);
    return latest || undefined;
  });

  private readonly notice = signal<StorageNotice | null>(null);
  /** Aviso sobre dados recuperados, ilegíveis ou que não puderam ser gravados. */
  readonly storageNotice = this.notice.asReadonly();

  constructor() {
    this.reload();
    const unsubscribe = this.store.subscribe?.(() => this.reload());
    if (unsubscribe) inject(DestroyRef).onDestroy(unsubscribe);
  }

  /** Lê novamente perfis e progresso (início e mudanças feitas em outra aba). */
  private reload(): void {
    this.profilesState.set(this.store.loadProfiles() ?? { activeId: null, profiles: [] });
    this.loadActiveData();
  }

  private loadActiveData(): void {
    const active = this.activeProfile();
    this.notice.set(null);
    this.writable = true;
    if (!active) {
      this.data.set(emptyProfileData());
      return;
    }
    const result = this.store.loadProfileData(active.id);
    this.data.set(result.data ?? emptyProfileData());
    this.writable = result.writable;
    // Sem gravação possível, o aviso principal é que nada será salvo (exceto
    // versão desconhecida, cuja mensagem já explica isso).
    this.notice.set(
      !result.writable && result.issue !== 'unsupported-version'
        ? 'read-only'
        : (result.issue ?? null),
    );
    // Migração ou reparo concluídos (com o original já copiado): grava o formato atual.
    if (result.data && result.writable && (result.migratedFrom || result.issue)) {
      this.store.saveProfileData(active.id, result.data);
    }
  }

  // -----------------------------------------------------------
  // Perfis
  // -----------------------------------------------------------

  /** Garante um perfil ativo, criando "Meu perfil" no primeiro uso. */
  ensureActiveProfile(): LocalProfile {
    return this.activeProfile() ?? this.createProfile(DEFAULT_PROFILE_NAME);
  }

  createProfile(name: string, avatar?: AvatarId): LocalProfile {
    const profile: LocalProfile = {
      id: newId(),
      name:
        [...normalizeProfileName(name)].slice(0, PROFILE_NAME_MAX).join('') || DEFAULT_PROFILE_NAME,
      createdAt: this.now(),
      ...(avatar && avatar !== DEFAULT_AVATAR && isAvatarId(avatar) ? { avatar } : {}),
    };
    this.setProfiles({ activeId: profile.id, profiles: [...this.profiles(), profile] });
    this.loadActiveData();
    return profile;
  }

  /** Valida o nome de um novo perfil (mensagem de erro, ou null). */
  validateNewProfileName(name: string): string | null {
    return validateProfileName(name, this.profiles());
  }

  /**
   * Edita nome e avatar de um perfil. O identificador interno e todo o
   * progresso permanecem os mesmos: renomear nunca cria um perfil novo.
   * Retorna a mensagem de erro de validação, ou null se salvou.
   */
  updateProfile(profileId: string, changes: { name?: string; avatar?: AvatarId }): string | null {
    const current = this.profiles().find((p) => p.id === profileId);
    if (!current) return 'Perfil não encontrado.';
    let name = current.name;
    if (changes.name !== undefined) {
      const error = validateProfileName(changes.name, this.profiles(), profileId);
      if (error) return error;
      name = normalizeProfileName(changes.name);
    }
    if (changes.avatar !== undefined && !isAvatarId(changes.avatar)) return 'Avatar inválido.';
    const avatar = changes.avatar ?? current.avatar;
    const { avatar: _old, ...rest } = current;
    const updated: LocalProfile = {
      ...rest,
      name,
      ...(avatar && avatar !== DEFAULT_AVATAR ? { avatar } : {}),
    };
    this.setProfiles({
      ...this.profilesState(),
      profiles: this.profiles().map((p) => (p.id === profileId ? updated : p)),
    });
    return null;
  }

  selectProfile(profileId: string): void {
    if (!this.profiles().some((p) => p.id === profileId)) return;
    this.setProfiles({ ...this.profilesState(), activeId: profileId });
    this.loadActiveData();
  }

  removeProfile(profileId: string): void {
    if (!this.profiles().some((p) => p.id === profileId)) return;
    const profiles = this.profiles().filter((p) => p.id !== profileId);
    this.store.removeProfileData(profileId);
    const activeId =
      this.profilesState().activeId === profileId
        ? (profiles[0]?.id ?? null)
        : this.profilesState().activeId;
    this.setProfiles({ activeId, profiles });
    this.loadActiveData();
  }

  private setProfiles(state: ProfilesState): void {
    this.profilesState.set(state);
    this.store.saveProfiles(state);
  }

  // -----------------------------------------------------------
  // Gravação
  // -----------------------------------------------------------

  private now(): string {
    return this.clock().toISOString();
  }

  private update(change: (data: ProfileData, profile: LocalProfile) => ProfileData): void {
    const profile = this.ensureActiveProfile();
    const current = this.data();
    const next = change(current, profile);
    if (next === current) return;
    this.data.set(next);
    if (this.writable) this.store.saveProfileData(profile.id, next);
  }

  /**
   * Acrescenta eventos ao histórico, ignorando ids já registrados. `events`
   * vem em ordem cronológica; o histórico fica do mais recente ao mais antigo.
   */
  private withEvents(data: ProfileData, events: readonly ActivityEvent[]): ProfileData {
    const known = new Set(data.activity.map((e) => e.id));
    const fresh = events.filter((e) => !known.has(e.id) && known.add(e.id)).reverse();
    if (!fresh.length) return data;
    const activity = [...fresh, ...data.activity]
      .sort((a, b) => b.at.localeCompare(a.at))
      .slice(0, MAX_ACTIVITY);
    return { ...data, activity };
  }

  private event(
    profile: LocalProfile,
    type: ActivityType,
    at: string,
    id: string,
    fields: Omit<ActivityEvent, 'id' | 'type' | 'at' | 'profileId'>,
  ): ActivityEvent {
    return { id: `${type}:${id}`, type, at, profileId: profile.id, ...fields };
  }

  /** Cria ou atualiza o curso (e registra o início na primeira atividade). */
  private touchCourse(
    data: ProfileData,
    profile: LocalProfile,
    courseSlug: string,
    at: string,
  ): { data: ProfileData; events: ActivityEvent[] } {
    if (!courseSlug) return { data, events: [] };
    const current = data.courses[courseSlug];
    const course: CourseProgress = current
      ? { ...current, lastActivityAt: later(current.lastActivityAt, at) }
      : { courseSlug, startedAt: at, lastActivityAt: at };
    const events = current
      ? []
      : [this.event(profile, 'course-started', at, courseSlug, { courseSlug })];
    return { data: { ...data, courses: { ...data.courses, [courseSlug]: course } }, events };
  }

  // -----------------------------------------------------------
  // Aulas
  // -----------------------------------------------------------

  lessonProgress(courseSlug: string, lessonSlug: string): LessonProgress | undefined {
    return this.data().lessons[lessonKey(courseSlug, lessonSlug)];
  }

  /**
   * Registra a abertura de uma aula: início (na primeira vez), último acesso
   * e atividade do curso. Não conclui a aula. No histórico, cada aula gera
   * no máximo um evento de acesso por dia.
   */
  recordLessonAccess(courseSlug: string, lessonSlug: string): void {
    if (!courseSlug || !lessonSlug) return;
    const at = this.now();
    this.update((data, profile) => {
      const key = lessonKey(courseSlug, lessonSlug);
      const current = data.lessons[key];
      const lesson: LessonProgress = current
        ? { ...current, lastAccessAt: at }
        : { courseSlug, lessonSlug, startedAt: at, lastAccessAt: at };
      const touched = this.touchCourse(data, profile, courseSlug, at);
      const events = [...touched.events];
      if (!current) {
        events.push(this.event(profile, 'lesson-started', at, key, { courseSlug, lessonSlug }));
      } else if (localDay(current.startedAt) !== localDay(at)) {
        events.push(
          this.event(profile, 'lesson-accessed', at, `${key}:${localDay(at)}`, {
            courseSlug,
            lessonSlug,
          }),
        );
      }
      const next = { ...touched.data, lessons: { ...touched.data.lessons, [key]: lesson } };
      return this.withEvents(next, events);
    });
  }

  /** Só aulas com conteúdo publicado podem ser concluídas. */
  canComplete(courseSlug: string, lessonSlug: string): boolean {
    return this.published(courseSlug).has(lessonSlug);
  }

  /** Conclusão explícita da aula pelo aluno. Retorna false se não for possível. */
  completeLesson(courseSlug: string, lessonSlug: string): boolean {
    if (!this.canComplete(courseSlug, lessonSlug)) return false;
    const key = lessonKey(courseSlug, lessonSlug);
    if (this.data().lessons[key]?.completedAt) return true;
    const at = this.now();
    this.update((data, profile) => {
      const current = data.lessons[key];
      const lesson: LessonProgress = {
        courseSlug,
        lessonSlug,
        startedAt: current?.startedAt ?? at,
        lastAccessAt: current?.lastAccessAt ?? at,
        completedAt: at,
      };
      const touched = this.touchCourse(data, profile, courseSlug, at);
      let next: ProfileData = {
        ...touched.data,
        lessons: { ...touched.data.lessons, [key]: lesson },
      };
      const events = [
        ...touched.events,
        this.event(profile, 'lesson-completed', at, `${key}:${at}`, { courseSlug, lessonSlug }),
      ];

      // Curso concluído: todas as aulas publicadas foram concluídas.
      const published = this.published(courseSlug);
      const done = [...published].filter(
        (slug) => next.lessons[lessonKey(courseSlug, slug)]?.completedAt,
      );
      const course = next.courses[courseSlug];
      if (
        published.size > 0 &&
        done.length === published.size &&
        course.completedWithLessons !== published.size
      ) {
        next = {
          ...next,
          courses: {
            ...next.courses,
            [courseSlug]: { ...course, completedAt: at, completedWithLessons: published.size },
          },
        };
        events.push(
          this.event(profile, 'course-completed', at, `${courseSlug}:${at}`, { courseSlug }),
        );
      }
      return this.withEvents(next, events);
    });
    return true;
  }

  /** Desfaz a conclusão (a aula volta a "iniciada" para ser revista). */
  reopenLesson(courseSlug: string, lessonSlug: string): void {
    const key = lessonKey(courseSlug, lessonSlug);
    if (!this.data().lessons[key]?.completedAt) return;
    const at = this.now();
    this.update((data, profile) => {
      const { completedAt: _removed, ...lesson } = data.lessons[key];
      const course = data.courses[courseSlug];
      const courses = course
        ? {
            ...data.courses,
            [courseSlug]: {
              courseSlug,
              startedAt: course.startedAt,
              lastActivityAt: later(course.lastActivityAt, at),
            },
          }
        : data.courses;
      const next = { ...data, courses, lessons: { ...data.lessons, [key]: lesson } };
      return this.withEvents(next, [
        this.event(profile, 'lesson-reopened', at, `${key}:${at}`, { courseSlug, lessonSlug }),
      ]);
    });
  }

  // -----------------------------------------------------------
  // Exercícios
  // -----------------------------------------------------------

  progressOf(exerciseId: string): ExerciseProgress | undefined {
    return this.data().exercises[exerciseId];
  }

  /** Exercício aberto (visualizado). Não conta como tentativa nem conclusão. */
  recordExerciseView(exercise: ExerciseRef): void {
    const at = this.now();
    this.update((data) => {
      const current = data.exerciseViews[exercise.id];
      const view = current
        ? { ...current, lastViewedAt: at }
        : {
            exerciseId: exercise.id,
            courseSlug: exercise.courseSlug,
            firstViewedAt: at,
            lastViewedAt: at,
          };
      return { ...data, exerciseViews: { ...data.exerciseViews, [exercise.id]: view } };
    });
  }

  /** Registra uma tentativa avaliada (regras de avaliação da Etapa 5). */
  recordAttempt(
    exercise: ExerciseRef & Partial<Pick<Exercise, 'lessonSlug'>>,
    answer: ExerciseAnswer,
    result: EvaluationResult,
  ): ExerciseProgress {
    const previous = this.progressOf(result.exerciseId);
    const passed = result.criteria.filter((c) => c.passed).length;
    const justCompleted = !previous?.completed && result.status === 'passed';
    const completed = !!previous?.completed || result.status === 'passed';
    const completedAt = previous?.completedAt ?? (justCompleted ? result.evaluatedAt : undefined);
    const entry: ExerciseProgress = {
      exerciseId: result.exerciseId,
      courseSlug: exercise.courseSlug,
      attempts: (previous?.attempts ?? 0) + 1,
      lastAttempt: {
        at: result.evaluatedAt,
        status: result.status,
        score: result.score,
        passedCriteria: passed,
        totalCriteria: result.criteria.length,
      },
      lastAnswer: answer,
      bestScore: Math.max(previous?.bestScore ?? 0, result.score),
      completed,
      ...(completed && completedAt ? { completedAt } : {}),
    };
    const at = result.evaluatedAt;
    this.update((data, profile) => {
      const touched = this.touchCourse(data, profile, exercise.courseSlug, at);
      const base = {
        courseSlug: exercise.courseSlug,
        exerciseId: entry.exerciseId,
        ...(exercise.lessonSlug ? { lessonSlug: exercise.lessonSlug } : {}),
      };
      const events = [
        ...touched.events,
        this.event(profile, 'exercise-attempted', at, `${entry.exerciseId}:${at}`, {
          ...base,
          score: result.score,
          status: result.status,
        }),
      ];
      if (justCompleted) {
        events.push(this.event(profile, 'exercise-completed', at, entry.exerciseId, base));
      }
      if (previous && result.score > previous.bestScore) {
        events.push(
          this.event(profile, 'exercise-best-score', at, `${entry.exerciseId}:${at}`, {
            ...base,
            score: result.score,
          }),
        );
      }
      const next = {
        ...touched.data,
        exercises: { ...touched.data.exercises, [entry.exerciseId]: entry },
      };
      return this.withEvents(next, events);
    });
    return entry;
  }

  // -----------------------------------------------------------
  // Laboratório
  // -----------------------------------------------------------

  labDraft(key: string): CodeFiles | undefined {
    return this.data().labDrafts[key];
  }

  saveLabDraft(key: string, files: CodeFiles): void {
    this.update((data) => ({ ...data, labDrafts: { ...data.labDrafts, [key]: files } }));
  }

  clearLabDraft(key: string): void {
    if (!this.data().labDrafts[key]) return;
    this.update((data) => {
      const { [key]: _removed, ...rest } = data.labDrafts;
      return { ...data, labDrafts: rest };
    });
  }

  /**
   * Uso do laboratório em uma aula (chamado ao salvar o rascunho, não a cada
   * tecla). No histórico, no máximo um evento por aula por dia.
   */
  recordLabUse(courseSlug: string, lessonSlug: string): void {
    if (!courseSlug || !lessonSlug) return;
    const at = this.now();
    const id = `${lessonKey(courseSlug, lessonSlug)}:${localDay(at)}`;
    if (this.data().activity.some((e) => e.id === `lab-used:${id}`)) {
      this.update((data, profile) => this.touchCourse(data, profile, courseSlug, at).data);
      return;
    }
    this.update((data, profile) => {
      const touched = this.touchCourse(data, profile, courseSlug, at);
      return this.withEvents(touched.data, [
        ...touched.events,
        this.event(profile, 'lab-used', at, id, { courseSlug, lessonSlug }),
      ]);
    });
  }

  // -----------------------------------------------------------
  // Projetos
  //
  // Iniciado -> enviado (entrega registrada) -> concluído (o aluno conferiu
  // todos os critérios). Não há nota: a conferência é do próprio aluno.
  // -----------------------------------------------------------

  projectProgress(courseSlug: string, projectSlug: string): ProjectProgress | undefined {
    return this.data().projects[projectKey(courseSlug, projectSlug)];
  }

  /** Registra o início do projeto (só na primeira vez). */
  startProject(courseSlug: string, projectSlug: string): void {
    if (!courseSlug || !projectSlug || this.projectProgress(courseSlug, projectSlug)) return;
    const at = this.now();
    const key = projectKey(courseSlug, projectSlug);
    this.update((data, profile) => {
      const touched = this.touchCourse(data, profile, courseSlug, at);
      const project: ProjectProgress = {
        courseSlug,
        projectSlug,
        startedAt: at,
        lastUpdatedAt: at,
        checkedCriteria: [],
      };
      return this.withEvents(
        { ...touched.data, projects: { ...touched.data.projects, [key]: project } },
        [
          ...touched.events,
          this.event(profile, 'project-started', at, key, { courseSlug, projectSlug }),
        ],
      );
    });
  }

  /**
   * Registra onde está a entrega (endereço ou descrição). Retorna uma
   * mensagem de erro, ou null quando registrou. Pode ser chamado de novo
   * para corrigir a entrega.
   */
  submitProject(courseSlug: string, projectSlug: string, delivery: string): string | null {
    const text = delivery.trim();
    if (!text) return 'Informe onde está a sua entrega: um endereço ou uma descrição curta.';
    if (text.length > MAX_DELIVERY_LENGTH) {
      return `Use no máximo ${MAX_DELIVERY_LENGTH} caracteres.`;
    }
    this.startProject(courseSlug, projectSlug);
    const key = projectKey(courseSlug, projectSlug);
    const current = this.data().projects[key];
    if (!current || (current.delivery === text && current.submittedAt)) return null;
    const at = this.now();
    this.update((data, profile) => {
      const project: ProjectProgress = {
        ...current,
        delivery: text,
        submittedAt: current.submittedAt ?? at,
        lastUpdatedAt: at,
      };
      const next = { ...data, projects: { ...data.projects, [key]: project } };
      const touched = this.touchCourse(next, profile, courseSlug, at);
      const events = current.submittedAt
        ? []
        : [this.event(profile, 'project-submitted', at, key, { courseSlug, projectSlug })];
      return this.withEvents(touched.data, [...touched.events, ...events]);
    });
    return null;
  }

  /** Marca ou desmarca um critério conferido. Desmarcar reabre um projeto concluído. */
  setProjectCriterion(
    courseSlug: string,
    projectSlug: string,
    index: number,
    checked: boolean,
  ): void {
    const key = projectKey(courseSlug, projectSlug);
    const current = this.data().projects[key];
    if (!current || !Number.isInteger(index) || index < 0) return;
    if (current.checkedCriteria.includes(index) === checked) return;
    const at = this.now();
    const checkedCriteria = checked
      ? [...current.checkedCriteria, index].sort((a, b) => a - b)
      : current.checkedCriteria.filter((i) => i !== index);
    this.update((data) => {
      const { completedAt: _done, ...rest } = current;
      const project: ProjectProgress = {
        ...(checked ? current : rest),
        checkedCriteria,
        lastUpdatedAt: at,
      };
      return { ...data, projects: { ...data.projects, [key]: project } };
    });
  }

  /**
   * Conclusão declarada pelo aluno: exige entrega registrada e todos os
   * `totalCriteria` critérios conferidos. Retorna false se não for possível.
   */
  completeProject(courseSlug: string, projectSlug: string, totalCriteria: number): boolean {
    const key = projectKey(courseSlug, projectSlug);
    const current = this.data().projects[key];
    if (!current?.submittedAt) return false;
    if (current.completedAt) return true;
    for (let i = 0; i < totalCriteria; i++) {
      if (!current.checkedCriteria.includes(i)) return false;
    }
    const at = this.now();
    this.update((data, profile) => {
      const project: ProjectProgress = { ...current, completedAt: at, lastUpdatedAt: at };
      const next = { ...data, projects: { ...data.projects, [key]: project } };
      const touched = this.touchCourse(next, profile, courseSlug, at);
      return this.withEvents(touched.data, [
        ...touched.events,
        this.event(profile, 'project-completed', at, `${key}:${at}`, { courseSlug, projectSlug }),
      ]);
    });
    return true;
  }

  /** Desfaz a conclusão (o projeto volta a "enviado" para ser revisto). */
  reopenProject(courseSlug: string, projectSlug: string): void {
    const key = projectKey(courseSlug, projectSlug);
    const current = this.data().projects[key];
    if (!current?.completedAt) return;
    const at = this.now();
    const { completedAt: _done, ...rest } = current;
    this.update((data) => ({
      ...data,
      projects: { ...data.projects, [key]: { ...rest, lastUpdatedAt: at } },
    }));
  }
}
