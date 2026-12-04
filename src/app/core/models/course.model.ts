/** Identificador único de cada curso da plataforma. */
export type CourseId = 'html' | 'css' | 'javascript';

/** Níveis de dificuldade, em ordem crescente. */
export type CourseLevel = 'Iniciante' | 'Intermediário' | 'Avançado';

export interface Course {
  id: CourseId;
  /** Nome da tecnologia, ex.: "HTML". */
  name: string;
  /** Área de estudo, ex.: "Estrutura Web". */
  category: string;
  /** Sigla curta usada na identificação visual. */
  badge: string;
  description: string;
  level: CourseLevel;
  /** Principais tópicos abordados no curso. */
  topics: readonly string[];
}
