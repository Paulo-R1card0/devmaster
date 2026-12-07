import { DEFAULT_THEME_ID, ThemeId } from '../theme/theme.model';
import { isThemeId } from '../theme/themes';

// =============================================================
// Preferências do aluno, salvas por perfil local.
// JSON simples, no formato de uma futura API REST (ver docs/BACKEND.md).
// =============================================================

/** Versão atual do formato salvo das preferências. */
export const PREFERENCES_SCHEMA_VERSION = 1;

/**
 * Movimento: 'system' segue o sistema operacional; 'reduce' reduz animações
 * mesmo que o sistema não peça. Se o sistema pedir menos movimento, ele é
 * sempre respeitado.
 */
export type MotionPreference = 'system' | 'reduce';

export interface StudentPreferences {
  version: typeof PREFERENCES_SCHEMA_VERSION;
  theme: ThemeId;
  motion: MotionPreference;
  /**
   * Pedir confirmação antes de ações destrutivas do dia a dia (limpar ou
   * restaurar código). A exclusão de perfil sempre pede confirmação.
   */
  confirmDestructive: boolean;
  /** Última alteração (ISO 8601), ausente enquanto valem os padrões. */
  updatedAt?: string;
}

/** Campos que o aluno pode alterar. */
export type PreferencesUpdate = Partial<
  Pick<StudentPreferences, 'theme' | 'motion' | 'confirmDestructive'>
>;

export function defaultPreferences(): StudentPreferences {
  return {
    version: PREFERENCES_SCHEMA_VERSION,
    theme: DEFAULT_THEME_ID,
    motion: 'system',
    confirmDestructive: true,
  };
}

/** Problema encontrado ao ler as preferências salvas. */
export type PreferencesIssue = 'corrupted' | 'invalid-values' | 'unsupported-version';

export interface PreferencesNormalization {
  preferences: StudentPreferences;
  issue?: PreferencesIssue;
  /** Versão de origem, quando os dados vieram de um formato anterior. */
  migratedFrom?: number;
}

const isMotion = (value: unknown): value is MotionPreference =>
  value === 'system' || value === 'reduce';

/**
 * Valida e migra preferências lidas do armazenamento. Valores inválidos
 * voltam ao padrão individualmente (um tema desconhecido não apaga a
 * preferência de movimento, por exemplo).
 */
export function normalizePreferences(raw: unknown): PreferencesNormalization {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { preferences: defaultPreferences(), issue: 'corrupted' };
  }
  const value = raw as Record<string, unknown>;
  const defaults = defaultPreferences();
  const version = typeof value['version'] === 'number' ? value['version'] : 0;

  const theme = isThemeId(value['theme']) ? value['theme'] : defaults.theme;
  const motion = isMotion(value['motion']) ? value['motion'] : defaults.motion;
  const confirmDestructive =
    typeof value['confirmDestructive'] === 'boolean'
      ? value['confirmDestructive']
      : defaults.confirmDestructive;
  const updatedAt = typeof value['updatedAt'] === 'string' ? value['updatedAt'] : undefined;
  const preferences: StudentPreferences = {
    version: PREFERENCES_SCHEMA_VERSION,
    theme,
    motion,
    confirmDestructive,
    ...(updatedAt ? { updatedAt } : {}),
  };

  if (version > PREFERENCES_SCHEMA_VERSION) {
    return { preferences, issue: 'unsupported-version' };
  }
  const invalid =
    ('theme' in value && theme !== value['theme']) ||
    ('motion' in value && motion !== value['motion']) ||
    ('confirmDestructive' in value && confirmDestructive !== value['confirmDestructive']);
  return {
    preferences,
    ...(invalid ? { issue: 'invalid-values' as const } : {}),
    ...(version < PREFERENCES_SCHEMA_VERSION ? { migratedFrom: version } : {}),
  };
}
