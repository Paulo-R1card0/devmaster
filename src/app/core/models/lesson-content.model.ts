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
    }
  | ComparisonBlock
  | PracticeBlock;

/**
 * Comparação de implementações: inadequada, correta e melhor estruturada.
 * Cada versão explica por que difere das outras.
 */
export interface ComparisonBlock {
  type: 'comparison';
  title: string;
  text?: string;
  versions: readonly {
    verdict: 'inadequada' | 'correta' | 'melhor';
    sample: CodeSample;
    comment: string;
  }[];
}

/**
 * Prática orientada: passos que o aluno executa no editor ou no laboratório.
 * O resultado esperado e a dica ficam recolhidos para não entregar a
 * solução antes da tentativa.
 */
export interface PracticeBlock {
  type: 'practice';
  title: string;
  text?: string;
  steps: readonly string[];
  /** Ponto de partida opcional para levar ao laboratório. */
  sample?: CodeSample;
  expected: string;
  hint?: string;
}

export interface CommonMistake {
  title: string;
  description: string;
  sample?: CodeSample;
}

/** Referência. Somente fontes reais e verificadas. */
export interface ReferenceLink {
  title: string;
  source: string;
  url: string;
}

/** Pergunta com resposta fundamentada (reflexão ou autoavaliação). */
export interface QuestionAndAnswer {
  question: string;
  answer: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

/**
 * Conteúdo de uma aula. Os campos opcionais formam o padrão didático da
 * Etapa 8 (docs/pedagogia/MODELOS.md); aulas antigas sem eles continuam
 * válidas, mas só são consideradas no padrão quando os têm.
 */
export interface LessonContent {
  /** Contextualização: situação, problema e motivo de estudar o assunto. */
  introduction: readonly string[];
  /** Objetivos mensuráveis, cada um iniciado por um verbo da Taxonomia de Bloom. */
  objectives: readonly string[];
  /** Conhecimentos prévios necessários (com o código da aula, quando houver). */
  priorKnowledge?: readonly string[];
  /** Fundamentação, desenvolvimento, exemplos e prática orientada. */
  body: readonly ContentBlock[];
  mistakes: readonly CommonMistake[];
  /** Questões que exigem compreensão, com resposta fundamentada na aula. */
  reflection?: readonly QuestionAndAnswer[];
  /** Síntese: principais aprendizados. */
  summary: readonly string[];
  /** Vocabulário técnico definido na aula. */
  glossary?: readonly GlossaryEntry[];
  /** Relação com a próxima aula. */
  nextStep?: string;
  /** Avaliação de compreensão: perguntas curtas com resposta para conferir. */
  selfCheck?: readonly QuestionAndAnswer[];
  /** Tempo estimado de estudo, em minutos (leitura e prática orientada). */
  estimatedMinutes?: number;
  references: readonly ReferenceLink[];
}

/** Conteúdo das aulas de um curso, indexado pelo slug da aula. */
export type CourseLessonContent = Readonly<Record<string, LessonContent>>;
