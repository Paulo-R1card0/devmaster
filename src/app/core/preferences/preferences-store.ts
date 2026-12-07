import { InjectionToken } from '@angular/core';
import { normalizePreferences, PreferencesIssue, StudentPreferences } from './preferences.model';

/** Resultado da leitura das preferências de um perfil. */
export interface PreferencesLoad {
  /** Preferências válidas (padrões quando não há nada salvo). */
  preferences: StudentPreferences;
  /** Se havia preferências salvas para o perfil. */
  stored: boolean;
  issue?: PreferencesIssue;
  migratedFrom?: number;
  /** Se gravar por cima é seguro (falso para versões desconhecidas). */
  writable: boolean;
}

/**
 * Persistência das preferências. Hoje: LocalStorage. Os serviços dependem
 * só deste contrato (token PREFERENCES_STORE); uma implementação com API
 * REST está descrita em docs/BACKEND.md.
 */
export interface PreferencesStore {
  load(profileId: string): PreferencesLoad;
  save(profileId: string, preferences: StudentPreferences): boolean;
  remove(profileId: string): void;
  /** Avisa quando as preferências mudam fora desta aba. */
  subscribe?(listener: () => void): () => void;
}

const PREFIX = 'devmaster.preferencias.';
export const preferencesKey = (profileId: string) => `${PREFIX}${profileId}`;

export class LocalStoragePreferencesStore implements PreferencesStore {
  constructor(private readonly storage: Storage | null) {}

  load(profileId: string): PreferencesLoad {
    let raw: string | null = null;
    try {
      raw = this.storage?.getItem(preferencesKey(profileId)) ?? null;
    } catch {
      raw = null;
    }
    if (raw === null) {
      const { preferences } = normalizePreferences({});
      return { preferences, stored: false, writable: true };
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = null;
    }
    const result = normalizePreferences(parsed);
    return {
      preferences: result.preferences,
      stored: true,
      writable: result.issue !== 'unsupported-version',
      ...(result.issue ? { issue: result.issue } : {}),
      ...(result.migratedFrom !== undefined ? { migratedFrom: result.migratedFrom } : {}),
    };
  }

  save(profileId: string, preferences: StudentPreferences): boolean {
    try {
      if (!this.storage) return false;
      this.storage.setItem(preferencesKey(profileId), JSON.stringify(preferences));
      return true;
    } catch {
      return false;
    }
  }

  remove(profileId: string): void {
    try {
      this.storage?.removeItem(preferencesKey(profileId));
    } catch {
      /* ignorado */
    }
  }

  subscribe(listener: () => void): () => void {
    if (typeof window === 'undefined') return () => undefined;
    const onStorage = (event: StorageEvent) => {
      if (event.storageArea !== this.storage) return;
      if (event.key === null || event.key.startsWith(PREFIX)) listener();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }
}

function browserStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

export const PREFERENCES_STORE = new InjectionToken<PreferencesStore>('PREFERENCES_STORE', {
  providedIn: 'root',
  factory: () => new LocalStoragePreferencesStore(browserStorage()),
});
