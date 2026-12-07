import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  template: `
    <svg class="logo__mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <rect class="logo__bg" width="32" height="32" rx="8" />
      <path
        d="M12.5 10 7 16l5.5 6M19.5 10 25 16l-5.5 6"
        fill="none"
        class="logo__glyph"
        stroke-width="2.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span class="logo__text">Dev<span class="logo__accent">Master</span></span>
  `,
  styleUrl: './logo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Logo {}
