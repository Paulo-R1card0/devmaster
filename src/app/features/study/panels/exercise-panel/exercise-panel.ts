import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ChallengeExercise,
  CodeFileKey,
  CodeFiles,
  EvaluationResult,
  Exercise,
  ExerciseAnswer,
  WriteCodeExercise,
} from '../../../../core/models/exercise.model';
import { CodeSample } from '../../../../core/models/lesson-content.model';
import { EvaluationService, fillTemplate } from '../../../../core/services/evaluation.service';
import { ProgressService } from '../../../../core/services/progress.service';
import { CodeBlock } from '../../../../shared/components/code-block/code-block';
import { LANGUAGE_LABELS } from '../../../../shared/components/code-editor/code-editor';
import { CodeWorkspace } from '../../../../shared/components/code-workspace/code-workspace';
import { Icon } from '../../../../shared/components/icon/icon';
import { RichText } from '../../../../shared/components/rich-text/rich-text';
import { SandboxPreview } from '../../../../shared/components/sandbox-preview/sandbox-preview';
import { ChoiceQuestion } from '../../exercises/choice-question/choice-question';
import { CompleteCodeQuestion } from '../../exercises/complete-code-question/complete-code-question';
import {
  ATTEMPTS_TO_UNLOCK_SOLUTION,
  DIFFICULTY_LABELS,
  MODALITY_DESCRIPTIONS,
  MODALITY_LABELS,
  STATUS_LABELS,
  TYPE_LABELS,
} from '../../exercises/exercise-labels';
import { ExerciseFeedback } from '../../exercises/exercise-feedback/exercise-feedback';
import { TrueFalseQuestion } from '../../exercises/true-false-question/true-false-question';
import { LessonContext } from '../../lesson-context';
import { PendingLessonNotice } from '../../components/pending-lesson-notice/pending-lesson-notice';

const FILE_ORDER: readonly CodeFileKey[] = ['html', 'css', 'javascript'];

/**
 * Aba de um exercício: enunciado, resposta (conforme o tipo), avaliação
 * automática, retorno detalhado, dicas e, depois de concluir ou de algumas
 * tentativas, a solução comentada. A última resposta fica salva no perfil
 * local, então atualizar a página não perde o que foi feito.
 */
@Component({
  selector: 'app-exercise-panel',
  imports: [
    PendingLessonNotice,
    RouterLink,
    Icon,
    RichText,
    CodeBlock,
    CodeWorkspace,
    SandboxPreview,
    ChoiceQuestion,
    TrueFalseQuestion,
    CompleteCodeQuestion,
    ExerciseFeedback,
  ],
  templateUrl: './exercise-panel.html',
  styleUrl: './exercise-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExercisePanel {
  readonly exerciseId = input.required<string>();

  protected readonly context = inject(LessonContext);
  private readonly progress = inject(ProgressService);
  private readonly evaluation = inject(EvaluationService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly typeLabels = TYPE_LABELS;
  protected readonly difficultyLabels = DIFFICULTY_LABELS;
  protected readonly modalityLabels = MODALITY_LABELS;
  protected readonly modalityDescriptions = MODALITY_DESCRIPTIONS;
  protected readonly statusLabels = STATUS_LABELS;
  protected readonly unlockAfter = ATTEMPTS_TO_UNLOCK_SOLUTION;

  protected readonly list = computed(() => this.context.exercises.value() ?? []);
  protected readonly index = computed(() =>
    this.list().findIndex((exercise) => exercise.id === this.exerciseId()),
  );
  protected readonly exercise = computed<Exercise | undefined>(() => this.list()[this.index()]);
  protected readonly previous = computed(() => this.list()[this.index() - 1]);
  protected readonly next = computed(() =>
    this.index() >= 0 ? this.list()[this.index() + 1] : undefined,
  );

  protected readonly record = computed(() => this.progress.exercises()[this.exerciseId()]);
  protected readonly solutionUnlocked = computed(() => {
    const record = this.record();
    return !!record && (record.completed || record.attempts >= ATTEMPTS_TO_UNLOCK_SOLUTION);
  });

  // Resposta em edição
  protected readonly choice = signal<string | null>(null);
  protected readonly statements = signal<Readonly<Record<string, boolean>>>({});
  protected readonly blanks = signal<Readonly<Record<string, string>>>({});
  protected readonly files = signal<CodeFiles>({});

  protected readonly result = signal<EvaluationResult | null>(null);
  /** Quantas pistas progressivas o aluno já pediu neste exercício. */
  protected readonly hintsShown = signal(0);
  protected readonly visibleHints = computed(() =>
    (this.exercise()?.hints ?? []).slice(0, this.hintsShown()),
  );
  /** Aula a revisar quando a resposta não está correta: a aula do exercício. */
  protected readonly reviewLesson = computed(() => {
    const current = this.context.location()?.current;
    if (!current) return undefined;
    return {
      label: `Aula ${current.module.number}.${current.lesson.number}: ${current.lesson.title}`,
      path: current.path,
    };
  });
  protected readonly evaluating = signal(false);
  protected readonly validation = signal('');
  protected readonly showPreview = signal(false);
  protected readonly previewRun = signal(0);

  protected readonly isCode = computed(() => {
    const type = this.exercise()?.type;
    return type === 'write-code' || type === 'challenge';
  });
  /** Perguntas fechadas ficam bloqueadas enquanto o retorno está na tela. */
  protected readonly locked = computed(
    () => this.evaluating() || (!this.isCode() && !!this.result()),
  );

  protected readonly codeExercise = computed(() => {
    const exercise = this.exercise();
    return exercise?.type === 'write-code' || exercise?.type === 'challenge' ? exercise : undefined;
  });
  protected readonly workspaceKeys = computed(() => {
    const exercise = this.codeExercise();
    if (!exercise) return [];
    return FILE_ORDER.filter(
      (key) => exercise.starter[key] !== undefined || exercise.editable.includes(key),
    );
  });

  /** Opção conferida na última avaliação (múltipla escolha). */
  protected readonly choiceChecked = computed(() => {
    const result = this.result();
    const choice = this.choice();
    if (!result || !choice) return null;
    return { optionId: choice, correct: result.status === 'passed' };
  });
  protected readonly statementsChecked = computed(() => {
    const result = this.result();
    return result ? Object.fromEntries(result.criteria.map((c) => [c.id, c.passed])) : null;
  });

  protected readonly previewFiles = computed<CodeFiles>(() => {
    const exercise = this.exercise();
    if (exercise?.type !== 'complete-code') return {};
    return {
      ...exercise.context,
      [exercise.language]: fillTemplate(exercise.template, this.blanks()),
    };
  });

  protected readonly solutionSamples = computed<CodeSample[]>(() => {
    const code = this.exercise()?.solution.code ?? {};
    return FILE_ORDER.filter((key) => code[key]).map((key) => ({
      language: key,
      code: code[key]!,
      title: LANGUAGE_LABELS[key],
    }));
  });

  constructor() {
    // Carrega a última resposta salva (ou a inicial) ao abrir cada exercício.
    effect(() => {
      const exercise = this.exercise();
      untracked(() => this.load(exercise));
    });
    effect(() => this.context.wide.set(this.isCode()));
    inject(DestroyRef).onDestroy(() => this.context.wide.set(false));
  }

  protected showNextHint(): void {
    const total = this.exercise()?.hints?.length ?? 0;
    this.hintsShown.update((n) => Math.min(n + 1, total));
  }

  private load(exercise: Exercise | undefined): void {
    this.result.set(null);
    this.hintsShown.set(0);
    this.validation.set('');
    this.showPreview.set(false);
    this.choice.set(null);
    this.statements.set({});
    this.blanks.set({});
    this.files.set({});
    if (!exercise) return;
    // Abrir o exercício conta como visualização, nunca como tentativa ou conclusão.
    this.progress.recordExerciseView(exercise);
    const last = this.progress.progressOf(exercise.id)?.lastAnswer;
    switch (exercise.type) {
      case 'multiple-choice':
        if (last?.type === 'multiple-choice') this.choice.set(last.optionId);
        break;
      case 'true-false':
        if (last?.type === 'true-false') this.statements.set({ ...last.answers });
        break;
      case 'complete-code':
        if (last?.type === 'complete-code') this.blanks.set({ ...last.blanks });
        break;
      default:
        this.files.set(
          last?.type === exercise.type
            ? { ...exercise.starter, ...last.files }
            : { ...exercise.starter },
        );
    }
  }

  private answer(exercise: Exercise): ExerciseAnswer | string {
    switch (exercise.type) {
      case 'multiple-choice': {
        const optionId = this.choice();
        return optionId
          ? { type: 'multiple-choice', optionId }
          : 'Escolha uma alternativa antes de verificar.';
      }
      case 'true-false': {
        const answers = this.statements();
        const missing = exercise.statements.filter((s) => answers[s.id] === undefined).length;
        return missing
          ? `Responda todas as afirmações antes de verificar (falta${missing > 1 ? 'm' : ''} ${missing}).`
          : { type: 'true-false', answers };
      }
      case 'complete-code': {
        const blanks = this.blanks();
        const empty = exercise.blanks.filter((b) => !blanks[b.id]?.trim()).length;
        return empty
          ? `Preencha todas as lacunas antes de verificar (falta${empty > 1 ? 'm' : ''} ${empty}).`
          : { type: 'complete-code', blanks };
      }
      default:
        return { type: exercise.type, files: this.editableFiles(exercise) };
    }
  }

  /** Só os arquivos editáveis vêm do aluno; os demais são sempre os originais. */
  private editableFiles(exercise: WriteCodeExercise | ChallengeExercise): CodeFiles {
    const files: CodeFiles = { ...exercise.starter };
    for (const key of exercise.editable) files[key] = this.files()[key] ?? '';
    return files;
  }

  protected async check(): Promise<void> {
    const exercise = this.exercise();
    if (!exercise || this.evaluating()) return;
    const answer = this.answer(exercise);
    if (typeof answer === 'string') {
      this.validation.set(answer);
      return;
    }
    this.validation.set('');
    this.evaluating.set(true);
    try {
      const result = await this.evaluation.evaluate(exercise, answer);
      if (this.exercise()?.id !== exercise.id) return;
      this.progress.recordAttempt(exercise, answer, result);
      this.result.set(result);
      afterNextRender(() => this.focus('#feedback-titulo'), { injector: this.injector });
    } finally {
      this.evaluating.set(false);
    }
  }

  protected retry(): void {
    this.result.set(null);
    afterNextRender(
      () => this.focus('.answer input:not([disabled])') || this.focus('.answer textarea'),
      { injector: this.injector },
    );
  }

  protected togglePreview(): void {
    this.showPreview.update((value) => !value);
    this.previewRun.update((n) => n + 1);
  }

  protected formatDate(iso: string): string {
    return new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  }

  private focus(selector: string): boolean {
    const target = this.host.nativeElement.querySelector<HTMLElement>(selector);
    target?.focus();
    return !!target;
  }
}
