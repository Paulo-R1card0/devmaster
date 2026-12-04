import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseModule } from '../../../../core/models/course.model';
import { lessonPath } from '../../../study/utils/lesson-navigation';
import { Icon } from '../../../../shared/components/icon/icon';

/**
 * Conteúdo programático em módulos expansíveis (padrão acordeão).
 * Cada cabeçalho é um botão com aria-expanded/aria-controls, e o painel
 * permanece no DOM (oculto com `hidden`) para manter a referência válida.
 */
@Component({
  selector: 'app-module-list',
  imports: [Icon, RouterLink],
  templateUrl: './module-list.html',
  styleUrl: './module-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModuleList {
  readonly modules = input.required<readonly CourseModule[]>();
  /** Prefixo dos ids, para manter ids únicos na página. */
  readonly idPrefix = input('modulo');
  /** Com o curso e as aulas disponíveis, os títulos viram links para as aulas. */
  readonly courseSlug = input<string>();
  readonly available = input<ReadonlySet<string>>();

  /** Módulos abertos. Reinicia (com o primeiro aberto) ao trocar de curso. */
  protected readonly expanded = linkedSignal<readonly CourseModule[], ReadonlySet<number>>({
    source: this.modules,
    computation: (modules) => new Set(modules.length ? [modules[0].number] : []),
  });

  protected readonly allExpanded = computed(() => this.expanded().size === this.modules().length);

  protected isExpanded(module: CourseModule): boolean {
    return this.expanded().has(module.number);
  }

  protected toggle(module: CourseModule): void {
    this.expanded.update((current) => {
      const next = new Set(current);
      if (next.has(module.number)) next.delete(module.number);
      else next.add(module.number);
      return next;
    });
  }

  protected toggleAll(): void {
    this.expanded.set(
      this.allExpanded() ? new Set() : new Set(this.modules().map((m) => m.number)),
    );
  }

  /** Caminho da aula, se ela já tiver conteúdo. */
  protected linkFor(module: CourseModule, lessonNumber: number, slug: string): string[] | null {
    const courseSlug = this.courseSlug();
    return courseSlug && this.available()?.has(slug)
      ? lessonPath(courseSlug, module.number, lessonNumber)
      : null;
  }

  protected pad(value: number): string {
    return value.toString().padStart(2, '0');
  }
}
