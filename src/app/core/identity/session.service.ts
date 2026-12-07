import { computed, inject, Injectable } from '@angular/core';
import { PreferencesService } from '../preferences/preferences.service';
import { ProgressService } from '../services/progress.service';
import { LocalIdentity, ProfileUpdate, StudentSession } from './identity.model';

/** Resultado de uma operação de perfil: null em sucesso, ou a mensagem de erro. */
export type ProfileResult = string | null;

/**
 * Sessão do aluno e operações de perfil. Hoje a sessão é sempre local
 * (perfil deste navegador). Os componentes usam este serviço em vez de
 * combinar progresso e preferências por conta própria; quando houver
 * autenticação, a origem dos dados muda aqui, sem alterar as páginas.
 */
@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly progress = inject(ProgressService);
  private readonly preferences = inject(PreferencesService);

  readonly profiles = this.progress.profiles;

  readonly session = computed<StudentSession>(() => {
    const profile = this.progress.activeProfile();
    if (!profile) return { status: 'none', identity: null };
    const identity: LocalIdentity = {
      kind: 'local',
      profileId: profile.id,
      displayName: profile.name,
      createdAt: profile.createdAt,
      ...(profile.avatar ? { avatar: profile.avatar } : {}),
    };
    return { status: 'local', identity };
  });

  /** Identidade local ativa (undefined antes do primeiro perfil). */
  readonly identity = computed(() => {
    const session = this.session();
    return session.status === 'local' ? session.identity : undefined;
  });

  createProfile(name: string, avatar?: LocalIdentity['avatar']): ProfileResult {
    const error = this.progress.validateNewProfileName(name);
    if (error) return error;
    this.progress.createProfile(name, avatar);
    return null;
  }

  /** Edita o perfil, mantendo o identificador interno e o progresso. */
  updateProfile(profileId: string, changes: ProfileUpdate): ProfileResult {
    return this.progress.updateProfile(profileId, {
      ...(changes.displayName !== undefined ? { name: changes.displayName } : {}),
      ...(changes.avatar !== undefined ? { avatar: changes.avatar } : {}),
    });
  }

  switchProfile(profileId: string): void {
    this.progress.selectProfile(profileId);
  }

  /**
   * Exclui um perfil e somente os dados dele (progresso, histórico,
   * rascunhos e preferências). A confirmação explícita é feita pela página
   * antes de chamar este método.
   */
  deleteProfile(profileId: string): void {
    if (!this.profiles().some((p) => p.id === profileId)) return;
    this.preferences.removeFor(profileId);
    this.progress.removeProfile(profileId);
  }
}
