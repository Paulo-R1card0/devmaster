import { DOCUMENT } from '@angular/common';
import { inject, Injectable, InjectionToken } from '@angular/core';
import {
  Check,
  CodeExercise,
  CodeFiles,
  CriterionResult,
  EvaluationResult,
  EvaluationStatus,
  Exercise,
  ExerciseAnswer,
  ExecutionError,
  MultipleChoiceExercise,
  SandboxCheck,
  SourceCheck,
  TrueFalseExercise,
} from '../models/exercise.model';
import { RuntimeError, RuntimeResult } from '../sandbox/sandbox-protocol';
import { evaluateInSandbox, SandboxRunOptions } from '../sandbox/sandbox-session';

/** Executa os critérios no iframe isolado. Substituível nos testes. */
export const SANDBOX_EVALUATOR = new InjectionToken<
  (options: Omit<SandboxRunOptions, 'mode'>) => Promise<RuntimeResult>
>('SANDBOX_EVALUATOR', {
  providedIn: 'root',
  factory: () => {
    const doc = inject(DOCUMENT);
    return (options) => evaluateInSandbox(doc, options);
  },
});

const ERROR_EXPLANATIONS: Record<string, string> = {
  SyntaxError:
    'Erro de sintaxe: o código não pôde nem começar a rodar. Procure parênteses, chaves ou aspas sem fechar, vírgulas sobrando ou palavras digitadas errado perto da linha indicada.',
  ReferenceError:
    'Um nome foi usado sem ter sido declarado (ou antes da declaração). Confira se a variável ou função existe e se o nome está escrito igual, inclusive maiúsculas e minúsculas.',
  TypeError:
    'Uma operação foi feita sobre um valor do tipo errado, como chamar algo que não é função ou acessar propriedade de undefined/null. Verifique o valor da variável nesse ponto.',
  RangeError:
    'Um valor saiu do intervalo permitido. Uma causa comum é uma função que chama a si mesma sem condição de parada.',
  InfiniteLoopError:
    'O laço não terminou. Verifique se a condição de parada fica falsa em algum momento e se a variável de controle está sendo atualizada a cada volta.',
  TimeoutError:
    'A execução demorou demais e foi interrompida. Procure laços sem fim ou operações que nunca terminam.',
};

const GENERIC_EXPLANATION =
  'O código lançou um erro durante a execução. Leia a mensagem e a linha indicadas para localizar o problema.';

/**
 * Como investigar um critério não atendido, por tipo de verificação. Orienta
 * a observar o próprio código com as ferramentas do navegador, sem revelar a
 * resposta.
 */
export const INVESTIGATION_BY_KIND: Record<Check['kind'], string> = {
  element:
    'Abra a pré-visualização, inspecione a página no DevTools (painel Elements) e confira se o elemento existe, com o nome e o lugar esperados na estrutura.',
  attribute:
    'Inspecione o elemento no DevTools e leia seus atributos: confira o nome do atributo, as aspas e o valor exato.',
  text: 'Compare o texto exibido na pré-visualização com o enunciado, letra a letra, inclusive acentos e espaços.',
  style:
    'Inspecione o elemento e abra a aba Computed: veja o valor final da propriedade e, no painel Styles, se sua regra aparece riscada ou com alerta.',
  'css-rule':
    'Releia o seletor e as declarações no seu CSS: confira a grafia da propriedade, os dois-pontos e o ponto e vírgula.',
  layout:
    'Inspecione o contêiner no DevTools e use o destaque de Flexbox ou Grid para ver como os itens estão distribuídos.',
  test: 'Chame a função no console com os mesmos valores do critério e compare o resultado com o esperado; use console.log para ver os valores intermediários.',
  console:
    'Execute o código e leia a saída do console: compare cada linha exibida com o que o enunciado pede.',
  'no-errors':
    'Leia a mensagem de erro (tipo, descrição e linha) e vá até a linha indicada antes de mudar qualquer outra coisa.',
  source:
    'Releia seu código procurando o recurso pedido no enunciado; ele precisa aparecer escrito, e não apenas produzir o mesmo resultado.',
};

export function investigationFor(check: Check): string {
  return check.investigate ?? INVESTIGATION_BY_KIND[check.kind];
}

export function explainError(error: RuntimeError): ExecutionError {
  return { ...error, explanation: ERROR_EXPLANATIONS[error.name] ?? GENERIC_EXPLANATION };
}

/** Monta os arquivos de um exercício de completar código. */
export function fillTemplate(template: string, blanks: Readonly<Record<string, string>>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, id: string) => blanks[id] ?? '');
}

export function filesForAnswer(exercise: CodeExercise, answer: ExerciseAnswer): CodeFiles {
  if (exercise.type === 'complete-code') {
    const blanks = answer.type === 'complete-code' ? answer.blanks : {};
    return { ...exercise.context, [exercise.language]: fillTemplate(exercise.template, blanks) };
  }
  return answer.type === 'write-code' || answer.type === 'challenge'
    ? answer.files
    : exercise.starter;
}

function evaluateSource(check: SourceCheck, files: CodeFiles): boolean {
  let found = false;
  try {
    found = new RegExp(check.pattern, check.flags).test(files[check.file] ?? '');
  } catch {
    return false;
  }
  return check.absent ? !found : found;
}

/**
 * Avaliação automática. Exercícios de alternativas são conferidos com os
 * dados; exercícios de código são executados no iframe isolado, onde os
 * critérios analisam o DOM produzido, os estilos calculados, o layout e o
 * comportamento do JavaScript. Nenhum código do aluno roda neste contexto.
 */
@Injectable({ providedIn: 'root' })
export class EvaluationService {
  private readonly runInSandbox = inject(SANDBOX_EVALUATOR);

  async evaluate(exercise: Exercise, answer: ExerciseAnswer): Promise<EvaluationResult> {
    switch (exercise.type) {
      case 'multiple-choice':
        return this.evaluateChoice(exercise, answer);
      case 'true-false':
        return this.evaluateTrueFalse(exercise, answer);
      default:
        return this.evaluateCode(exercise, answer);
    }
  }

  private evaluateChoice(
    exercise: MultipleChoiceExercise,
    answer: ExerciseAnswer,
  ): EvaluationResult {
    const optionId = answer.type === 'multiple-choice' ? answer.optionId : '';
    const option = exercise.options.find((o) => o.id === optionId);
    const passed = optionId === exercise.correctOptionId;
    const criteria: CriterionResult[] = [
      {
        id: 'alternativa',
        description: 'Escolher a alternativa correta',
        passed,
        hint: passed ? undefined : (option?.feedback ?? 'Escolha uma alternativa.'),
      },
    ];
    return this.result(
      exercise.id,
      criteria,
      [],
      [],
      passed
        ? []
        : ['Releia a pergunta e elimine as alternativas que contradizem o que foi visto na aula.'],
    );
  }

  private evaluateTrueFalse(exercise: TrueFalseExercise, answer: ExerciseAnswer): EvaluationResult {
    const answers = answer.type === 'true-false' ? answer.answers : {};
    const criteria = exercise.statements.map<CriterionResult>((s) => {
      const given = answers[s.id];
      const passed = given === s.answer;
      return {
        id: s.id,
        description: s.text,
        passed,
        hint: passed
          ? undefined
          : given === undefined
            ? 'Esta afirmação ficou sem resposta.'
            : s.hint,
      };
    });
    return this.result(exercise.id, criteria, [], [], []);
  }

  private async evaluateCode(
    exercise: CodeExercise,
    answer: ExerciseAnswer,
  ): Promise<EvaluationResult> {
    const files = filesForAnswer(exercise, answer);
    const sandboxChecks = exercise.checks.filter((c): c is SandboxCheck => c.kind !== 'source');

    let runtime: RuntimeResult = { checks: [], console: [], errors: [], timedOut: false };
    if (sandboxChecks.length) {
      runtime = await this.runInSandbox({
        files,
        environment: exercise.environment,
        checks: sandboxChecks,
      });
    }
    const raw = new Map(runtime.checks.map((c) => [c.id, c]));

    const criteria = exercise.checks.map<CriterionResult>((check: Check) => {
      if (check.kind === 'source') {
        const passed = evaluateSource(check, files);
        return {
          id: check.id,
          description: check.description,
          passed,
          hint: passed ? undefined : check.hint,
          investigate: passed ? undefined : investigationFor(check),
        };
      }
      const r = raw.get(check.id);
      const passed = r?.passed === true;
      return {
        id: check.id,
        description: check.description,
        passed,
        hint: passed ? undefined : check.hint,
        detail: r?.detail ?? (runtime.timedOut ? 'A execução não terminou.' : undefined),
        investigate: passed ? undefined : investigationFor(check),
      };
    });

    return this.result(
      exercise.id,
      criteria,
      runtime.errors.map(explainError),
      runtime.console,
      [],
    );
  }

  private result(
    exerciseId: string,
    criteria: CriterionResult[],
    errors: ExecutionError[],
    consoleLines: readonly string[],
    extraSuggestions: string[],
  ): EvaluationResult {
    const passedCount = criteria.filter((c) => c.passed).length;
    const score = criteria.length ? Math.round((passedCount / criteria.length) * 100) : 0;
    const status: EvaluationStatus =
      passedCount === criteria.length && criteria.length > 0
        ? 'passed'
        : errors.length
          ? 'error'
          : passedCount > 0
            ? 'partial'
            : 'failed';

    const suggestions: string[] = [];
    if (status === 'passed') {
      suggestions.push(
        'Compare sua resposta com a solução comentada: pode haver outras formas de resolver.',
      );
    } else {
      if (status === 'error') {
        suggestions.push(
          'Corrija primeiro o erro de execução: outros critérios dependem de o código rodar até o fim.',
        );
      }
      if (status === 'partial') {
        suggestions.push(
          `Você já atende ${passedCount} de ${criteria.length} critérios. Ajuste os pendentes e tente de novo.`,
        );
      }
      suggestions.push(...extraSuggestions);
      suggestions.push(
        'Use as dicas de cada critério não atendido e envie uma nova tentativa quando quiser.',
      );
    }

    return {
      exerciseId,
      status,
      score,
      criteria,
      errors,
      console: consoleLines,
      suggestions,
      evaluatedAt: new Date().toISOString(),
    };
  }
}
