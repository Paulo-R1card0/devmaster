import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type Segment = { kind: 'text' | 'code' | 'strong'; text: string };

/** Separa `código` e **destaque** do texto comum, sem usar innerHTML. */
export function parseRichText(text: string): Segment[] {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('`') && part.endsWith('`') && part.length > 1
        ? { kind: 'code', text: part.slice(1, -1) }
        : part.startsWith('**') && part.endsWith('**') && part.length > 4
          ? { kind: 'strong', text: part.slice(2, -2) }
          : { kind: 'text', text: part },
    );
}

/**
 * Texto com formatação simples. Uso: `<p [appRichText]="texto"></p>`.
 */
@Component({
  selector: '[appRichText]',
  template: `@for (segment of segments(); track $index) {
    @switch (segment.kind) {
      @case ('code') {
        <code class="inline-code">{{ segment.text }}</code>
      }
      @case ('strong') {
        <strong>{{ segment.text }}</strong>
      }
      @default {
        {{ segment.text }}
      }
    }
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichText {
  readonly appRichText = input.required<string>();
  protected readonly segments = computed(() => parseRichText(this.appRichText()));
}
