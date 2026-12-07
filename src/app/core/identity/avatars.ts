import type { IconName } from '../../shared/components/icon/icons';

/**
 * Avatares predefinidos do perfil local. Não há envio de imagens: o aluno
 * escolhe um símbolo, ou usa as iniciais do nome (padrão).
 */
export const AVATARS = [
  { id: 'iniciais', label: 'Iniciais do nome' },
  { id: 'code', label: 'Código', icon: 'code' },
  { id: 'terminal', label: 'Terminal', icon: 'terminal' },
  { id: 'rocket', label: 'Foguete', icon: 'rocket' },
  { id: 'bolt', label: 'Raio', icon: 'bolt' },
  { id: 'star', label: 'Estrela', icon: 'star' },
  { id: 'cube', label: 'Cubo', icon: 'cube' },
  { id: 'book', label: 'Livro', icon: 'book' },
  { id: 'flask', label: 'Laboratório', icon: 'flask' },
] as const satisfies readonly { id: string; label: string; icon?: IconName }[];

export type AvatarId = (typeof AVATARS)[number]['id'];

export const DEFAULT_AVATAR: AvatarId = 'iniciais';

export function isAvatarId(value: unknown): value is AvatarId {
  return AVATARS.some((a) => a.id === value);
}

export function avatarIcon(id: AvatarId | undefined): IconName | null {
  const avatar = AVATARS.find((a) => a.id === id);
  return avatar && 'icon' in avatar ? avatar.icon : null;
}

/** Iniciais do nome: "Ana Clara Souza" → "AS", "Ana" → "A". */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return (
    picked
      .map((w) => [...w][0])
      .join('')
      .toLocaleUpperCase('pt-BR') || '?'
  );
}
