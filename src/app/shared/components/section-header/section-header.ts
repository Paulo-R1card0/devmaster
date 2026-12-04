import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Cabeçalho padronizado das seções: rótulo, título e descrição. */
@Component({
  selector: 'app-section-header',
  template: `
    <p class="section-header__eyebrow">{{ eyebrow() }}</p>
    <h2 class="section-header__title" [id]="titleId()">{{ title() }}</h2>
    @if (description()) {
      <p class="section-header__description">{{ description() }}</p>
    }
  `,
  styleUrl: './section-header.scss',
  host: { '[class.section-header--center]': "align() === 'center'" },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeader {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input<string>();
  /** Id do título, para uso em `aria-labelledby` da seção. */
  readonly titleId = input<string>();
  readonly align = input<'start' | 'center'>('start');
}
