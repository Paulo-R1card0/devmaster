import { computed, inject, Injectable, signal } from '@angular/core';
import { CodeFiles, EvaluationResult, ExerciseAnswer } from '../models/exercise.model';
import {
  ExerciseProgress,
  LocalProfile,
  ProfileData,
  ProfilesState,
} from '../models/progress.model';
import { PROGRESS_STORE } from './progress-store';

const EMPTY_DATA: ProfileData = { version: 1, exercises: {}, labDrafts: {} };
const DEFAULT_PROFILE_NAME = 'Meu perfil';

function newId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Progresso dos exercícios e rascunhos do laboratório, por perfil local.
 * Os componentes leem sinais deste serviço; a persistência fica no
 * ProgressStore (LocalStorage hoje, API REST no futuro).
 */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly store = inject(PROGRESS_STORE);

  private readonly profilesState = signal<ProfilesState>(
    this.store.loadProfiles() ?? { activeId: null, profiles: [] },
  );
  private readonly data = signal<ProfileData>(EMPTY_DATA);

  readonly profiles = computed(() => this.profilesState().profiles);
  readonly activeProfile = computed<LocalProfile | undefined>(() => {
    const { activeId, profiles } = this.profilesState();
    return profiles.find((p) => p.id === activeId);
  });
  readonly exercises = computed(() => this.data().exercises);

  constructor() {
    const active = this.activeProfile();
    if (active) this.data.set(this.store.loadProfileData(active.id) ?? EMPTY_DATA);
  }

  /** Garante um perfil ativo, criando "Meu perfil" no primeiro uso. */
  private ensureProfile(): LocalProfile {
    const active = this.activeProfile();
    if (active) return active;
    return this.createProfile(DEFAULT_PROFILE_NAME);
  }

  createProfile(name: string): LocalProfile {
    const profile: LocalProfile = {
      id: newId(),
      name: name.trim().slice(0, 40) || DEFAULT_PROFILE_NAME,
      createdAt: new Date().toISOString(),
    };
    this.setProfiles({ activeId: profile.id, profiles: [...this.profiles(), profile] });
    this.data.set(EMPTY_DATA);
    return profile;
  }

  selectProfile(profileId: string): void {
    if (!this.profiles().some((p) => p.id === profileId)) return;
    this.setProfiles({ ...this.profilesState(), activeId: profileId });
    this.data.set(this.store.loadProfileData(profileId) ?? EMPTY_DATA);
  }

  removeProfile(profileId: string): void {
    const profiles = this.profiles().filter((p) => p.id !== profileId);
    this.store.removeProfileData(profileId);
    const activeId =
      this.profilesState().activeId === profileId
        ? (profiles[0]?.id ?? null)
        : this.profilesState().activeId;
    this.setProfiles({ activeId, profiles });
    this.data.set(activeId ? (this.store.loadProfileData(activeId) ?? EMPTY_DATA) : EMPTY_DATA);
  }

  private setProfiles(state: ProfilesState): void {
    this.profilesState.set(state);
    this.store.saveProfiles(state);
  }

  private update(change: (data: ProfileData) => ProfileData): void {
    const profile = this.ensureProfile();
    const next = change(this.data());
    this.data.set(next);
    this.store.saveProfileData(profile.id, next);
  }

  progressOf(exerciseId: string): ExerciseProgress | undefined {
    return this.data().exercises[exerciseId];
  }

  /** Registra uma tentativa avaliada. */
  recordAttempt(answer: ExerciseAnswer, result: EvaluationResult): ExerciseProgress {
    const previous = this.progressOf(result.exerciseId);
    const passed = result.criteria.filter((c) => c.passed).length;
    const completed = previous?.completed || result.status === 'passed';
    const entry: ExerciseProgress = {
      exerciseId: result.exerciseId,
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
      ...(completed
        ? {
            completedAt:
              previous?.completedAt ??
              (result.status === 'passed' ? result.evaluatedAt : undefined),
          }
        : {}),
    };
    this.update((data) => ({
      ...data,
      exercises: { ...data.exercises, [entry.exerciseId]: entry },
    }));
    return entry;
  }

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
}
