import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type CodeOrText = { kind: 'text' | 'code'; text: string };
/** Negrito pode conter código: **texto com `código`** (parts só quando há código). */
type Segment = CodeOrText | { kind: 'strong'; text: string; parts?: CodeOrText[] };

function splitCode(text: string): CodeOrText[] {
  return text
    .split(/(`[^`]+`)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('`') && part.endsWith('`') && part.length > 1
        ? { kind: 'code', text: part.slice(1, -1) }
        : { kind: 'text', text: part },
    );
}

/** Separa `código` e **destaque** do texto comum, sem usar innerHTML. */
export function parseRichText(text: string): Segment[] {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    .filter(Boolean)
    .map((part): Segment => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        const inner = part.slice(2, -2);
        const parts = splitCode(inner);
        return parts.some((p) => p.kind === 'code')
          ? { kind: 'strong', text: inner, parts }
          : { kind: 'strong', text: inner };
      }
      return part.startsWith('`') && part.endsWith('`') && part.length > 1
        ? { kind: 'code', text: part.slice(1, -1) }
        : { kind: 'text', text: part };
    });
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
        @if (segment.parts; as parts) {
          <strong>
            @for (part of parts; track $index) {
              @if (part.kind === 'code') {
                <code class="inline-code">{{ part.text }}</code>
              } @else {
                <ng-container>{{ part.text }}</ng-container>
              }
            }
          </strong>
        } @else {
          <strong>{{ segment.text }}</strong>
        }
      }
      @default {
        <ng-container>{{ segment.text }}</ng-container>
      }
    }
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichText {
  readonly appRichText = input.required<string>();
  protected readonly segments = computed(() => parseRichText(this.appRichText()));
}
