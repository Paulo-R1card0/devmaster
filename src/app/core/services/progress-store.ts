import { InjectionToken } from '@angular/core';
import { COURSE_RECORDS } from '../data/courses.data';
import { isAvatarId } from '../identity/avatars';
import { ProfileData, ProfilesState } from '../models/progress.model';
import { LoadIssue, migrateProfileData } from './progress-migration';

/** Resultado da leitura do progresso de um perfil. */
export interface ProfileDataLoad {
  /** Dados no formato atual, ou null se não houver nada aproveitável. */
  data: ProfileData | null;
  issue?: LoadIssue;
  /** Versão de origem, quando os dados foram migrados. */
  migratedFrom?: number;
  /**
   * Se gravar por cima é seguro. Fica false quando o original não pôde ser
   * lido nem copiado para a cópia de segurança: nesse caso o progresso
   * segue só na memória, sem apagar o que estava salvo.
   */
  writable: boolean;
}

/**
 * Persistência do progresso. Hoje: LocalStorage. Os serviços e componentes
 * dependem só deste contrato (token PROGRESS_STORE). Uma implementação
 * com API REST está descrita em docs/BACKEND.md.
 */
export interface ProgressStore {
  loadProfiles(): ProfilesState | null;
  saveProfiles(state: ProfilesState): void;
  loadProfileData(profileId: string): ProfileDataLoad;
  saveProfileData(profileId: string, data: ProfileData): void;
  removeProfileData(profileId: string): void;
  /** Avisa quando os dados mudam fora desta aba (outra aba ou janela). */
  subscribe?(listener: () => void): () => void;
}

const PREFIX = 'devmaster';
export const PROFILES_KEY = `${PREFIX}.perfis`;
export const profileDataKey = (profileId: string) => `${PREFIX}.progresso.${profileId}`;
/** Cópia do conteúdo original, guardada antes de migrar ou descartar dados. */
export const backupKey = (profileId: string) => `${profileDataKey(profileId)}.copia-seguranca`;

const COURSE_SLUGS = COURSE_RECORDS.map((r) => r.slug);

/** LocalStorage, com tolerância a armazenamento indisponível ou corrompido. */
export class LocalStorageProgressStore implements ProgressStore {
  constructor(private readonly storage: Storage | null) {}

  private readRaw(key: string): string | null {
    try {
      return this.storage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  private read(key: string): unknown {
    try {
      const raw = this.readRaw(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private writeRaw(key: string, value: string): boolean {
    try {
      if (!this.storage) return false;
      this.storage.setItem(key, value);
      return true;
    } catch {
      // Cota cheia ou armazenamento bloqueado: o progresso segue só na memória.
      return false;
    }
  }

  loadProfiles(): ProfilesState | null {
    const value = this.read(PROFILES_KEY) as ProfilesState | null;
    if (!value || !Array.isArray(value.profiles)) return null;
    const seen = new Set<string>();
    const profiles = value.profiles
      .filter((p) => p && typeof p.id === 'string' && typeof p.name === 'string')
      .filter((p) => !seen.has(p.id) && seen.add(p.id))
      .map((p) => ({
        id: p.id,
        name: p.name,
        createdAt: typeof p.createdAt === 'string' ? p.createdAt : '',
        ...(isAvatarId(p.avatar) ? { avatar: p.avatar } : {}),
      }));
    const activeId = profiles.some((p) => p.id === value.activeId) ? value.activeId : null;
    return { activeId, profiles };
  }

  saveProfiles(state: ProfilesState): void {
    this.writeRaw(PROFILES_KEY, JSON.stringify(state));
  }

  loadProfileData(profileId: string): ProfileDataLoad {
    const key = profileDataKey(profileId);
    const raw = this.readRaw(key);
    if (!raw) return { data: null, writable: true };

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = undefined;
    }
    const result =
      parsed === undefined
        ? { data: null, issue: 'corrupted' as const, dropped: 0 }
        : migrateProfileData(parsed, COURSE_SLUGS);

    // Antes de qualquer conversão ou descarte, guarda o original intacto.
    const changed = result.issue !== undefined || result.migratedFrom !== undefined;
    const backedUp = !changed || this.backup(profileId, raw);
    // Versão desconhecida: nunca grava por cima (pode ser de uma versão mais nova do site).
    const writable = backedUp && result.issue !== 'unsupported-version';
    return {
      data: result.data,
      writable,
      ...(result.issue ? { issue: result.issue } : {}),
      ...(result.migratedFrom ? { migratedFrom: result.migratedFrom } : {}),
    };
  }

  /** Guarda o original uma única vez (não substitui uma cópia já existente). */
  private backup(profileId: string, raw: string): boolean {
    const key = backupKey(profileId);
    if (this.readRaw(key) !== null) return true;
    return this.writeRaw(key, raw);
  }

  saveProfileData(profileId: string, data: ProfileData): void {
    this.writeRaw(profileDataKey(profileId), JSON.stringify(data));
  }

  removeProfileData(profileId: string): void {
    try {
      this.storage?.removeItem(profileDataKey(profileId));
      this.storage?.removeItem(backupKey(profileId));
    } catch {
      /* ignorado */
    }
  }

  subscribe(listener: () => void): () => void {
    if (typeof window === 'undefined') return () => undefined;
    const onStorage = (event: StorageEvent) => {
      if (event.storageArea !== this.storage) return;
      if (event.key === null || event.key.startsWith(`${PREFIX}.`)) listener();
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

export const PROGRESS_STORE = new InjectionToken<ProgressStore>('PROGRESS_STORE', {
  providedIn: 'root',
  factory: () => new LocalStorageProgressStore(browserStorage()),
});
