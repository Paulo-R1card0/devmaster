import { InjectionToken } from '@angular/core';
import { ProfileData, ProfilesState } from '../models/progress.model';

/**
 * Persistência do progresso. Hoje: LocalStorage. Com o backend, basta
 * fornecer outra implementação deste token (ex.: chamadas à API REST)
 * sem alterar serviços e componentes.
 */
export interface ProgressStore {
  loadProfiles(): ProfilesState | null;
  saveProfiles(state: ProfilesState): void;
  loadProfileData(profileId: string): ProfileData | null;
  saveProfileData(profileId: string, data: ProfileData): void;
  removeProfileData(profileId: string): void;
}

const PREFIX = 'devmaster';
export const PROFILES_KEY = `${PREFIX}.perfis`;
export const profileDataKey = (profileId: string) => `${PREFIX}.progresso.${profileId}`;

/** LocalStorage, com tolerância a armazenamento indisponível ou corrompido. */
export class LocalStorageProgressStore implements ProgressStore {
  constructor(private readonly storage: Storage | null) {}

  private read(key: string): unknown {
    try {
      const raw = this.storage?.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private write(key: string, value: unknown): void {
    try {
      this.storage?.setItem(key, JSON.stringify(value));
    } catch {
      // Cota cheia ou armazenamento bloqueado: o progresso segue só na memória.
    }
  }

  loadProfiles(): ProfilesState | null {
    const value = this.read(PROFILES_KEY) as ProfilesState | null;
    if (!value || !Array.isArray(value.profiles)) return null;
    const profiles = value.profiles.filter(
      (p) => p && typeof p.id === 'string' && typeof p.name === 'string',
    );
    const activeId = profiles.some((p) => p.id === value.activeId) ? value.activeId : null;
    return { activeId, profiles };
  }

  saveProfiles(state: ProfilesState): void {
    this.write(PROFILES_KEY, state);
  }

  loadProfileData(profileId: string): ProfileData | null {
    const value = this.read(profileDataKey(profileId)) as ProfileData | null;
    if (!value || value.version !== 1 || typeof value.exercises !== 'object') return null;
    return {
      version: 1,
      exercises: value.exercises ?? {},
      labDrafts: typeof value.labDrafts === 'object' && value.labDrafts ? value.labDrafts : {},
    };
  }

  saveProfileData(profileId: string, data: ProfileData): void {
    this.write(profileDataKey(profileId), data);
  }

  removeProfileData(profileId: string): void {
    try {
      this.storage?.removeItem(profileDataKey(profileId));
    } catch {
      /* ignorado */
    }
  }
}

function browserStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

export const PROGRESS_STORE = new InjectionToken<ProgressStore>('PROGRESS_STORE', {
  providedIn: 'root',
  factory: () => new LocalStorageProgressStore(browserStorage()),
});
