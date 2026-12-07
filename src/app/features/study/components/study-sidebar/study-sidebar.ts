import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course, CourseModule } from '../../../../core/models/course.model';
import { lessonKey } from '../../../../core/models/progress.model';
import { ProgressSummaryService } from '../../../../core/services/progress-summary.service';
import { ProgressService } from '../../../../core/services/progress.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { ProgressBar } from '../../../../shared/components/progress-bar/progress-bar';
import { LessonRef, lessonPath } from '../../utils/lesson-navigation';

/** Currículo completo do curso, com a aula atual destacada. */
@Component({
  selector: 'app-study-sidebar',
  imports: [RouterLink, Icon, ProgressBar],
  templateUrl: './study-sidebar.html',
  styleUrl: './study-sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudySidebar {
  readonly course = input.required<Course>();
  readonly current = input.required<LessonRef>();
  /** Aulas com conteúdo. Enquanto não carrega, nenhuma é marcada como pendente. */
  readonly available = input<ReadonlySet<string>>();
  /** Quantidade de exercícios por aula (slug). */
  readonly exerciseCounts = input<ReadonlyMap<string, number>>();

  private readonly progress = inject(ProgressService);
  private readonly summaries = inject(ProgressSummaryService);

  /** Progresso do perfil ativo neste curso (atualiza ao concluir aulas). */
  protected readonly summary = computed(() => this.summaries.summaryOf(this.course().slug));

  /** Situação de cada aula: concluída, iniciada ou não iniciada. */
  protected stateOf(slug: string): 'completed' | 'started' | null {
    const record = this.progress.lessons()[lessonKey(this.course().slug, slug)];
    if (!record) return null;
    return record.completedAt ? 'completed' : 'started';
  }

  /** Aulas concluídas em um módulo. */
  protected completedIn(module: CourseModule): number {
    return module.lessons.filter((l) => this.stateOf(l.slug) === 'completed').length;
  }

  readonly lessonSelected = output<void>();
  readonly closed = output<void>();

  /** Módulos abertos. O módulo da aula atual é sempre aberto ao navegar. */
  protected readonly expanded = linkedSignal<number, ReadonlySet<number>>({
    source: () => this.current().module.number,
    computation: (moduleNumber, previous) => new Set([...(previous?.value ?? []), moduleNumber]),
  });

  protected readonly availableCount = computed(() => {
    const available = this.available();
    if (!available) return null;
    return this.course().modules.reduce(
      (total, module) =>
        total + module.lessons.filter((lesson) => available.has(lesson.slug)).length,
      0,
    );
  });

  protected readonly totalLessons = computed(() =>
    this.course().modules.reduce((total, module) => total + module.lessons.length, 0),
  );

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

  protected isCurrent(module: CourseModule, lessonNumber: number): boolean {
    const { module: currentModule, lesson } = this.current();
    return currentModule.number === module.number && lesson.number === lessonNumber;
  }

  protected isPending(slug: string): boolean {
    const available = this.available();
    return !!available && !available.has(slug);
  }

  protected pathFor(module: CourseModule, lessonNumber: number): string[] {
    return lessonPath(this.course().slug, module.number, lessonNumber);
  }
}
