import { AvatarId } from './avatars';

// =============================================================
// Identidade e sessão do aluno.
//
// Hoje existe apenas o perfil LOCAL: dados neste navegador, sem conta,
// sem senha e sem servidor. Os tipos do usuário autenticado descrevem o
// contrato da futura API (Java, Spring Boot e MySQL, ver docs/BACKEND.md);
// nenhum código atual cria uma sessão autenticada.
// =============================================================

/** Perfil local: identifica quem usa este navegador. Não é uma conta online. */
export interface LocalIdentity {
  kind: 'local';
  profileId: string;
  displayName: string;
  avatar?: AvatarId;
  createdAt: string;
}

/**
 * Usuário autenticado (FUTURO). Contrato apenas: será preenchido pelo
 * backend após o login. O frontend nunca guarda senhas.
 */
export interface AuthenticatedIdentity {
  kind: 'authenticated';
  userId: string;
  displayName: string;
  email: string;
  avatar?: AvatarId;
  createdAt: string;
}

export type StudentIdentity = LocalIdentity | AuthenticatedIdentity;

/**
 * Sessão atual:
 * - 'none': nenhum perfil local criado ainda (primeiro acesso);
 * - 'local': perfil local ativo;
 * - 'authenticated': reservado para a futura autenticação (não usado).
 */
export type StudentSession =
  | { status: 'none'; identity: null }
  | { status: 'local'; identity: LocalIdentity }
  | { status: 'authenticated'; identity: AuthenticatedIdentity; expiresAt: string };

/** Alterações de perfil aceitas (local hoje; PATCH /api/me no futuro). */
export interface ProfileUpdate {
  displayName?: string;
  avatar?: AvatarId;
}
