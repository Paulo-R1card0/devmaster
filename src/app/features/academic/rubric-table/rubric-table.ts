import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RUBRIC_LEVELS } from '../../../core/academic/methodology';
import { RubricCriterion } from '../../../core/models/academic.model';

/**
 * Rubrica de autoavaliação: critérios nas linhas, níveis de desempenho nas
 * colunas. Em telas estreitas, cada critério vira um bloco com os níveis
 * empilhados, cada um rotulado com o nome do nível.
 */
@Component({
  selector: 'app-rubric-table',
  templateUrl: './rubric-table.html',
  styleUrl: './rubric-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RubricTable {
  readonly criteria = input.required<readonly RubricCriterion[]>();
  readonly caption = input.required<string>();
  protected readonly levels = RUBRIC_LEVELS;
}
