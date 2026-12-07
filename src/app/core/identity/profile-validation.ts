import { LocalProfile } from '../models/progress.model';

export const PROFILE_NAME_MAX = 40;
export const PROFILE_NAME_MIN = 2;

/** Normaliza o nome: sem espaços nas pontas nem espaços repetidos. */
export function normalizeProfileName(name: string): string {
  return name.replace(/\s+/g, ' ').trim();
}

/**
 * Valida o nome de exibição de um perfil local. Retorna a mensagem de
 * erro, ou null se o nome for válido. `exceptId` ignora o próprio perfil
 * na verificação de nomes repetidos (edição).
 */
export function validateProfileName(
  name: string,
  profiles: readonly LocalProfile[],
  exceptId?: string,
): string | null {
  const value = normalizeProfileName(name);
  if (!value) return 'Informe um nome para o perfil.';
  // Caracteres de controle (quebras de linha, tabulações etc.) não são aceitos.
  if (/\p{Cc}/u.test(name.replace(/[ \t]/g, ''))) {
    return 'O nome não pode ter quebras de linha ou caracteres especiais invisíveis.';
  }
  if ([...value].length < PROFILE_NAME_MIN) {
    return `O nome precisa ter pelo menos ${PROFILE_NAME_MIN} caracteres.`;
  }
  if ([...value].length > PROFILE_NAME_MAX) {
    return `O nome pode ter no máximo ${PROFILE_NAME_MAX} caracteres.`;
  }
  const key = value.toLocaleLowerCase('pt-BR');
  if (profiles.some((p) => p.id !== exceptId && p.name.toLocaleLowerCase('pt-BR') === key)) {
    return 'Já existe um perfil com esse nome neste navegador.';
  }
  return null;
}
