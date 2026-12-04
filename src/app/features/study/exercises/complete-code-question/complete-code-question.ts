import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { CompleteCodeExercise } from '../../../../core/models/exercise.model';
import { LANGUAGE_LABELS } from '../../../../shared/components/code-editor/code-editor';

type Segment =
  { kind: 'text'; text: string } | { kind: 'blank'; id: string; label: string; size: number };

/** Código com lacunas: cada lacuna é um campo de texto com rótulo acessível. */
@Component({
  selector: 'app-complete-code-question',
  templateUrl: './complete-code-question.html',
  styleUrl: '../question.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompleteCodeQuestion {
  readonly exercise = input.required<CompleteCodeExercise>();
  readonly blanks = model<Readonly<Record<string, string>>>({});
  readonly disabled = input(false);

  protected readonly languageLabel = computed(() => LANGUAGE_LABELS[this.exercise().language]);

  protected readonly segments = computed<Segment[]>(() => {
    const exercise = this.exercise();
    const segments: Segment[] = [];
    let last = 0;
    for (const match of exercise.template.matchAll(/\{\{(\w+)\}\}/g)) {
      if (match.index > last) {
        segments.push({ kind: 'text', text: exercise.template.slice(last, match.index) });
      }
      const blank = exercise.blanks.find((b) => b.id === match[1]);
      segments.push({
        kind: 'blank',
        id: match[1],
        label: blank?.label ?? match[1],
        size: blank?.size ?? 8,
      });
      last = match.index + match[0].length;
    }
    if (last < exercise.template.length) {
      segments.push({ kind: 'text', text: exercise.template.slice(last) });
    }
    return segments;
  });

  protected set(id: string, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.blanks.update((blanks) => ({ ...blanks, [id]: value }));
  }
}
