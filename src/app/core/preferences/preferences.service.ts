import { computed, DestroyRef, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { PROGRESS_CLOCK, ProgressService } from '../services/progress.service';
import { PREFERENCES_STORE, PreferencesLoad } from './preferences-store';
import { defaultPreferences, PreferencesUpdate, StudentPreferences } from './preferences.model';

/**
 * Fonte única das preferências do aluno, sempre do perfil local ativo.
 * Nenhum componente lê o armazenamento diretamente: todos usam estes
 * sinais. Trocar de perfil troca as preferências (e, com elas, o tema)
 * sem afetar os demais perfis.
 */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  private readonly store = inject(PREFERENCES_STORE);
  private readonly progress = inject(ProgressService);
  private readonly clock = inject(PROGRESS_CLOCK);

  /** Incrementado a cada gravação ou mudança externa, para reler o armazenamento. */
  private readonly revision = signal(0);
  /** Alteração que não pôde ser gravada: vale nesta sessão, só para aquele perfil. */
  private readonly memory = signal<{ profileId: string; preferences: StudentPreferences } | null>(
    null,
  );

  /** Leitura das preferências do perfil ativo (padrões sem perfil). */
  private readonly loaded = computed<PreferencesLoad & { profileId: string | null }>(() => {
    this.revision();
    const profileId = this.progress.activeProfile()?.id ?? null;
    if (!profileId) {
      return { profileId, preferences: defaultPreferences(), stored: false, writable: true };
    }
    const load = this.store.load(profileId);
    const memory = this.memory();
    if (memory?.profileId === profileId) {
      return { ...load, profileId, preferences: memory.preferences };
    }
    return { profileId, ...load };
  });

  readonly preferences = computed<StudentPreferences>(() => this.loaded().preferences);
  readonly theme = computed(() => this.preferences().theme);
  readonly motion = computed(() => this.preferences().motion);
  readonly confirmDestructive = computed(() => this.preferences().confirmDestructive);
  /** Problema encontrado nas preferências salvas (valores inválidos foram corrigidos). */
  readonly issue = computed(() => this.loaded().issue ?? null);
  /** Falso quando as preferências vieram de uma versão mais nova e não serão sobrescritas. */
  readonly writable = computed(() => this.loaded().writable);

  private readonly saveFailed = signal(false);
  /** Se a última alteração não pôde ser gravada (armazenamento cheio ou bloqueado). */
  readonly lastSaveFailed = this.saveFailed.asReadonly();

  constructor() {
    const unsubscribe = this.store.subscribe?.(() => this.revision.update((r) => r + 1));
    if (unsubscribe) inject(DestroyRef).onDestroy(unsubscribe);

    // Migração: perfis sem preferências salvas (ou com valores inválidos
    // corrigidos) recebem o formato atual. Os padrões (DevMaster Blue)
    // valem para perfis novos e antigos.
    effect(() => {
      const load = this.loaded();
      if (!load.profileId || !load.writable) return;
      if (load.stored && !load.issue && load.migratedFrom === undefined) return;
      untracked(() => this.store.save(load.profileId!, load.preferences));
    });
  }

  /**
   * Altera preferências do perfil ativo e salva. Sem perfil, cria o perfil
   * padrão ("Meu perfil"), como acontece ao registrar progresso.
   */
  update(changes: PreferencesUpdate): void {
    const profile = this.progress.ensureActiveProfile();
    const current = this.store.load(profile.id);
    const memory = this.memory();
    const base = memory?.profileId === profile.id ? memory.preferences : current.preferences;
    const next: StudentPreferences = {
      ...base,
      ...changes,
      updatedAt: this.clock().toISOString(),
    };
    const saved = current.writable && this.store.save(profile.id, next);
    this.saveFailed.set(!saved);
    this.memory.set(saved ? null : { profileId: profile.id, preferences: next });
    this.revision.update((r) => r + 1);
  }

  /** Volta às preferências padrão do perfil ativo. */
  reset(): void {
    const { theme, motion, confirmDestructive } = defaultPreferences();
    this.update({ theme, motion, confirmDestructive });
  }

  /** Remove as preferências salvas de um perfil (usado ao excluir o perfil). */
  removeFor(profileId: string): void {
    this.store.remove(profileId);
    this.revision.update((r) => r + 1);
  }
}
