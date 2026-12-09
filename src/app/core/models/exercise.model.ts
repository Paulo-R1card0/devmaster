// =============================================================
// Exercícios e desafios.
// Os dados são declarativos (sem funções), para poderem vir de uma
// futura API REST e para que os critérios sejam executados apenas
// dentro do ambiente isolado (sandbox), nunca no contexto da aplicação.
// =============================================================

export type ExerciseType =
  'multiple-choice' | 'true-false' | 'complete-code' | 'write-code' | 'challenge';

export type ExerciseDifficulty = 'facil' | 'medio' | 'dificil';

/**
 * Modalidade pedagógica (Etapa 9): o que o exercício pede ao aluno,
 * independentemente do formato da resposta (`ExerciseType`).
 */
export type ExerciseModality =
  | 'interpretacao' // ler código ou situação e prever/explicar o resultado
  | 'completar' // preencher lacunas em um código quase pronto
  | 'corrigir' // encontrar e corrigir defeitos em um código dado
  | 'construir' // escrever uma solução a partir de um enunciado
  | 'problema' // resolver um problema contextualizado do cotidiano
  | 'modificar' // alterar um código que funciona para atender a uma nova exigência
  | 'integrador'; // desafio que combina conceitos de várias aulas

/** Arquivos editáveis no laboratório e nos exercícios de código. */
export type CodeFileKey = 'html' | 'css' | 'javascript';

export type CodeFiles = Partial<Record<CodeFileKey, string>>;

/**
 * Onde o código do aluno é executado:
 * - `dom`: documento completo no iframe isolado (HTML, CSS e JS com DOM);
 * - `js`: apenas JavaScript, em um Web Worker criado dentro do iframe isolado,
 *   com tempo limite. Indicado para funções e lógica sem página.
 */
export type ExecutionEnvironment = 'dom' | 'js';

// -------------------------------------------------------------
// Critérios de avaliação automática
// -------------------------------------------------------------

interface CheckBase {
  /** Identificador único dentro do exercício. */
  id: string;
  /** O que é verificado, em linguagem do aluno ("A página tem um título h1"). */
  description: string;
  /** Explicação e sugestão exibidas quando o critério não é atendido. */
  hint: string;
  /**
   * Como investigar o problema por conta própria (ferramenta e o que observar).
   * Sem ele, a avaliação usa uma orientação padrão conforme o tipo de verificação.
   */
  investigate?: string;
}

/** Quantidade de elementos que correspondem ao seletor (padrão: pelo menos 1). */
export interface ElementCheck extends CheckBase {
  kind: 'element';
  selector: string;
  min?: number;
  max?: number;
}

/** Atributo presente (e, opcionalmente, com valor que atende ao padrão). */
export interface AttributeCheck extends CheckBase {
  kind: 'attribute';
  selector: string;
  attribute: string;
  /** Expressão regular (fonte) aplicada ao valor. */
  pattern?: string;
  flags?: string;
  /** Exige o atributo em todos os elementos encontrados (padrão: em pelo menos um). */
  all?: boolean;
}

/** Texto de um elemento atende ao padrão. */
export interface TextCheck extends CheckBase {
  kind: 'text';
  selector: string;
  pattern: string;
  flags?: string;
}

/** Valor computado de uma propriedade CSS (getComputedStyle). */
export interface StyleCheck extends CheckBase {
  kind: 'style';
  selector: string;
  property: string;
  /** Valores computados aceitos, ex.: "rgb(37, 99, 235)". */
  equals?: readonly string[];
  /** Ou uma expressão regular aplicada ao valor computado. */
  pattern?: string;
  /** Exige em todos os elementos encontrados (padrão: no primeiro). */
  all?: boolean;
}

/** Existe uma regra CSS cujo seletor atende ao padrão e declara a propriedade. */
export interface CssRuleCheck extends CheckBase {
  kind: 'css-rule';
  selectorPattern: string;
  property?: string;
}

/** Disposição visual dos elementos, medida com getBoundingClientRect. */
export interface LayoutCheck extends CheckBase {
  kind: 'layout';
  selector: string;
  arrangement: 'row' | 'column';
  /** Quantidade mínima de elementos que devem estar na disposição. */
  min?: number;
}

/**
 * Teste automatizado escrito pelo autor do exercício (JavaScript confiável),
 * executado dentro do sandbox depois do código do aluno.
 * O corpo pode usar `assert(condicao, mensagem)` e `equal(atual, esperado, mensagem)`,
 * e deve terminar sem lançar erro para ser aprovado. O corpo é uma função
 * assíncrona: pode usar `await` (por exemplo, com a API simulada), dentro do
 * limite de tempo de cada teste.
 */
export interface TestCheck extends CheckBase {
  kind: 'test';
  code: string;
}

/** Saída do console (console.log) contém linhas que atendem aos padrões, em ordem. */
export interface ConsoleCheck extends CheckBase {
  kind: 'console';
  patterns: readonly string[];
}

/** O código é executado sem erros. */
export interface NoErrorsCheck extends CheckBase {
  kind: 'no-errors';
}

/**
 * Verificação no código-fonte (sem executá-lo). Use para práticas que não
 * aparecem no resultado, como "usar const" ou "usar um laço for".
 * Nunca para comparar a solução inteira.
 */
export interface SourceCheck extends CheckBase {
  kind: 'source';
  file: CodeFileKey;
  pattern: string;
  flags?: string;
  /** Aprovado quando o padrão NÃO aparece. */
  absent?: boolean;
}

/** Critérios executados dentro do sandbox. */
export type SandboxCheck =
  | ElementCheck
  | AttributeCheck
  | TextCheck
  | StyleCheck
  | CssRuleCheck
  | LayoutCheck
  | TestCheck
  | ConsoleCheck
  | NoErrorsCheck;

export type Check = SandboxCheck | SourceCheck;

// -------------------------------------------------------------
// Tipos de exercício
// -------------------------------------------------------------

export interface SolutionNote {
  /** Explicação comentada da solução. */
  explanation: readonly string[];
  /** Exemplo de solução (uma entre várias possíveis), por arquivo. */
  code?: CodeFiles;
}

interface ExerciseBase {
  /** Identificador único em toda a plataforma (usado na URL). */
  id: string;
  courseSlug: string;
  moduleNumber: number;
  /** Aula relacionada (slug gerado a partir do título no currículo). */
  lessonSlug: string;
  title: string;
  /** Contexto e finalidade do exercício. */
  description: string;
  /** Passo a passo do que fazer. */
  instructions: readonly string[];
  difficulty: ExerciseDifficulty;
  /** Modalidade pedagógica; exercícios anteriores à Etapa 9 podem não declarar. */
  modality?: ExerciseModality;
  /**
   * Pistas progressivas, da mais geral para a mais específica. São reveladas
   * uma de cada vez, a pedido do aluno, e nunca contêm a solução completa.
   */
  hints?: readonly string[];
  /** Solução comentada: liberada após a conclusão ou após algumas tentativas. */
  solution: SolutionNote;
  /** Permite novas tentativas depois de concluir (padrão: true). */
  allowRetry?: boolean;
}

export interface ChoiceOption {
  id: string;
  text: string;
  /** Por que esta alternativa está certa ou errada (sem revelar a correta). */
  feedback: string;
}

export interface MultipleChoiceExercise extends ExerciseBase {
  type: 'multiple-choice';
  question: string;
  /** Trecho de código de apoio à pergunta. */
  code?: { language: CodeFileKey; code: string };
  options: readonly ChoiceOption[];
  correctOptionId: string;
}

export interface TrueFalseStatement {
  id: string;
  text: string;
  answer: boolean;
  /** Justificativa completa (revela a resposta). */
  justification: string;
  /** Orientação para revisar, sem revelar a resposta. */
  hint: string;
}

export interface TrueFalseExercise extends ExerciseBase {
  type: 'true-false';
  statements: readonly TrueFalseStatement[];
}

export interface CodeBlank {
  /** Corresponde ao marcador `{{id}}` no modelo. */
  id: string;
  /** Nome acessível do campo, ex.: "Atributo do endereço do link". */
  label: string;
  /** Largura sugerida, em caracteres. */
  size?: number;
}

export interface CompleteCodeExercise extends ExerciseBase {
  type: 'complete-code';
  language: CodeFileKey;
  /** Código com lacunas marcadas como `{{id}}`. */
  template: string;
  blanks: readonly CodeBlank[];
  /** Outros arquivos, não editáveis, usados na execução (ex.: HTML de um exercício de CSS). */
  context?: CodeFiles;
  environment: ExecutionEnvironment;
  checks: readonly Check[];
}

interface CodeExerciseBase extends ExerciseBase {
  starter: CodeFiles;
  /** Arquivos que o aluno edita, na ordem das abas. */
  editable: readonly CodeFileKey[];
  environment: ExecutionEnvironment;
  checks: readonly Check[];
}

export interface WriteCodeExercise extends CodeExerciseBase {
  type: 'write-code';
}

/** Desafio prático: projeto pequeno com várias exigências, resolvido no laboratório. */
export interface ChallengeExercise extends CodeExerciseBase {
  type: 'challenge';
}

export type Exercise =
  | MultipleChoiceExercise
  | TrueFalseExercise
  | CompleteCodeExercise
  | WriteCodeExercise
  | ChallengeExercise;

export type CodeExercise = CompleteCodeExercise | WriteCodeExercise | ChallengeExercise;

// -------------------------------------------------------------
// Respostas e resultados
// -------------------------------------------------------------

export type ExerciseAnswer =
  | { type: 'multiple-choice'; optionId: string }
  | { type: 'true-false'; answers: Readonly<Record<string, boolean>> }
  | { type: 'complete-code'; blanks: Readonly<Record<string, string>> }
  | { type: 'write-code' | 'challenge'; files: CodeFiles };

export interface CriterionResult {
  id: string;
  description: string;
  passed: boolean;
  /** Explicação do erro e sugestão (presente quando não atendido). */
  hint?: string;
  /** Detalhe do que foi encontrado, ex.: "Encontrados 0 elementos". */
  detail?: string;
  /** Como investigar o problema (presente quando não atendido em exercícios de código). */
  investigate?: string;
}

export interface ExecutionError {
  name: string;
  message: string;
  line?: number;
  /** Explicação didática do tipo de erro. */
  explanation: string;
}

export type EvaluationStatus = 'passed' | 'partial' | 'failed' | 'error';

export interface EvaluationResult {
  exerciseId: string;
  status: EvaluationStatus;
  /** Percentual de critérios atendidos (0 a 100). */
  score: number;
  criteria: readonly CriterionResult[];
  errors: readonly ExecutionError[];
  /** Saída do console capturada durante a avaliação. */
  console: readonly string[];
  /** Próximos passos sugeridos. */
  suggestions: readonly string[];
  evaluatedAt: string;
}
