import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Barra de progresso acessível (role="progressbar"). O valor também é
 * informado em texto por quem a usa, para não depender só da cor.
 */
@Component({
  selector: 'app-progress-bar',
  template: `<span
    class="bar"
    [class.is-complete]="value() >= 100"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    [attr.aria-valuenow]="value()"
    [attr.aria-label]="label()"
    ><span class="bar__fill" [style.width.%]="clamped()"></span
  ></span>`,
  styleUrl: './progress-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressBar {
  /** Percentual de 0 a 100. */
  readonly value = input.required<number>();
  readonly label = input.required<string>();
  protected readonly clamped = computed(() => Math.min(100, Math.max(0, this.value())));
}
