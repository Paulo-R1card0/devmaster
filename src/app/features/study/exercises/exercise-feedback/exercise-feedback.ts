import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EvaluationResult } from '../../../../core/models/exercise.model';
import { Icon } from '../../../../shared/components/icon/icon';
import { RichText } from '../../../../shared/components/rich-text/rich-text';

const TITLES: Record<EvaluationResult['status'], string> = {
  passed: 'Correto! Exercício concluído.',
  partial: 'Quase lá: alguns critérios ainda não foram atendidos.',
  failed: 'Ainda não: reveja os critérios abaixo.',
  error: 'O código gerou um erro durante a execução.',
};

/**
 * Retorno da avaliação: resultado, critérios atendidos e não atendidos,
 * erros explicados, sugestões e orientação para a próxima tentativa.
 */
@Component({
  selector: 'app-exercise-feedback',
  imports: [Icon, RichText, RouterLink],
  templateUrl: './exercise-feedback.html',
  styleUrl: './exercise-feedback.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseFeedback {
  readonly result = input.required<EvaluationResult>();
  readonly attempts = input(1);
  /** Aula em que estão os conceitos do exercício, sugerida quando a resposta não está correta. */
  readonly review = input<{ label: string; path: readonly string[] }>();

  protected readonly title = computed(() => TITLES[this.result().status]);
  protected readonly passed = computed(() => this.result().criteria.filter((c) => c.passed));
  protected readonly failed = computed(() => this.result().criteria.filter((c) => !c.passed));
}
