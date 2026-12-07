import type { IconName } from '../../shared/components/icon/icons';

/** Área do aluno: links do menu do cabeçalho e do menu mobile. */
export const STUDENT_LINKS: readonly { label: string; path: string; icon: IconName }[] = [
  { label: 'Meu painel', path: '/dashboard', icon: 'progress' },
  { label: 'Meu perfil', path: '/perfil', icon: 'user' },
  { label: 'Configurações', path: '/configuracoes', icon: 'settings' },
];
