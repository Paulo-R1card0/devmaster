// Conteúdo didático das aulas.
//
// O currículo (títulos e ordem) continua em `CourseRecord`. Aqui fica apenas
// o conteúdo de cada aula, ligado a ela pelo `slug`. Assim os dados
// curriculares não são duplicados, e o formato pode ser armazenado como
// uma tabela de aulas com os blocos em uma coluna JSON (Spring Boot + MySQL).

/** `text` é usado para trechos sem destaque, como estruturas de pastas. */
export type CodeLanguage = 'html' | 'css' | 'javascript' | 'text';

export interface CodeSample {
  language: CodeLanguage;
  code: string;
  /** Nome do arquivo ou legenda curta, ex.: "index.html". */
  title?: string;
}

/** Destaques no meio do texto: nota importante, atenção ou dica. */
export type CalloutVariant = 'importante' | 'atencao' | 'dica';

/**
 * Blocos que compõem o corpo da aula. Textos aceitam `código` entre crases
 * e **destaque** entre asteriscos duplos.
 */
export type ContentBlock =
  | { type: 'heading'; text: string; level?: 2 | 3 }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: readonly string[]; ordered?: boolean }
  | { type: 'code'; sample: CodeSample; explanation?: readonly string[] }
  | { type: 'callout'; variant: CalloutVariant; title?: string; text: string }
  | {
      type: 'example';
      title: string;
      text: string;
      sample?: CodeSample;
      explanation?: readonly string[];
    };

export interface CommonMistake {
  title: string;
  description: string;
  sample?: CodeSample;
}

/** Referência complementar. Somente fontes reais e verificadas. */
export interface ReferenceLink {
  title: string;
  source: string;
  url: string;
}

export interface LessonContent {
  introduction: readonly string[];
  objectives: readonly string[];
  body: readonly ContentBlock[];
  mistakes: readonly CommonMistake[];
  summary: readonly string[];
  references: readonly ReferenceLink[];
}

/** Conteúdo das aulas de um curso, indexado pelo slug da aula. */
export type CourseLessonContent = Readonly<Record<string, LessonContent>>;
