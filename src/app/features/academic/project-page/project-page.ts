import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  findCourseProject,
  PROJECT_ASPECT_LABELS,
  PROJECT_LEVEL_DESCRIPTIONS,
  PROJECT_LEVEL_LABELS,
  PROJECT_STATUS_LABELS,
} from '../../../core/academic/projects';
import { PUBLISHED_LESSONS } from '../../../core/data/lessons/published-lessons';
import { MAX_DELIVERY_LENGTH, projectStatus } from '../../../core/models/progress.model';
import { ProgressService } from '../../../core/services/progress.service';
import { Icon } from '../../../shared/components/icon/icon';
import { formatDate } from '../../../shared/pipes/date-format';
import { lessonPath } from '../../study/utils/lesson-navigation';
import { RubricTable } from '../rubric-table/rubric-table';

/**
 * Página de um projeto: enunciado completo, rubrica e andamento do aluno
 * (iniciado, entrega registrada, concluído), salvo no mesmo progresso
 * local de aulas e exercícios. Não há nota: os critérios são conferidos
 * pelo próprio aluno.
 */
@Component({
  selector: 'app-project-page',
  imports: [RouterLink, RubricTable, Icon],
  templateUrl: './project-page.html',
  styleUrl: './project-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectPage {
  private readonly progress = inject(ProgressService);

  readonly slug = input.required<string>();
  readonly projeto = input.required<string>();

  protected readonly info = computed(() => findCourseProject(this.slug(), this.projeto()));
  protected readonly levelLabels = PROJECT_LEVEL_LABELS;
  protected readonly levelDescriptions = PROJECT_LEVEL_DESCRIPTIONS;
  protected readonly aspectLabels = PROJECT_ASPECT_LABELS;
  protected readonly maxDelivery = MAX_DELIVERY_LENGTH;

  protected readonly state = computed(() => {
    // Lido do sinal de projetos para reagir a mudanças e à troca de perfil.
    const key = `${this.slug()}/${this.projeto()}`;
    return this.progress.projects()[key];
  });
  protected readonly status = computed(() => {
    const s = this.state();
    return s ? projectStatus(s) : 'nao-iniciado';
  });
  protected readonly statusLabel = computed(() => PROJECT_STATUS_LABELS[this.status()]);

  /** Aulas exigidas, com título e link (só as publicadas têm link). */
  protected readonly prerequisites = computed(() => {
    const info = this.info();
    if (!info?.plan.brief) return [];
    const published = new Set(PUBLISHED_LESSONS[info.course.slug] ?? []);
    return info.plan.brief.prerequisiteLessons.flatMap((code) => {
      const [m, l] = code.split('.').map(Number);
      const lesson = info.course.modules[m - 1]?.lessons[l - 1];
      if (!lesson) return [];
      return [
        {
          code,
          title: lesson.title,
          path: published.has(lesson.slug) ? lessonPath(info.course.slug, m, l) : null,
        },
      ];
    });
  });

  protected readonly draft = signal<string | null>(null);
  protected readonly deliveryError = signal<string | null>(null);
  protected readonly message = signal<string | null>(null);

  protected readonly deliveryValue = computed(() => this.draft() ?? this.state()?.delivery ?? '');

  protected readonly checked = computed(() => new Set(this.state()?.checkedCriteria ?? []));
  protected readonly checkedCount = computed(() => {
    const total = this.info()?.plan.brief?.criteria.length ?? 0;
    return [...this.checked()].filter((i) => i < total).length;
  });
  protected readonly canComplete = computed(() => {
    const total = this.info()?.plan.brief?.criteria.length ?? 0;
    return this.status() === 'enviado' && this.checkedCount() === total;
  });

  protected date(iso: string | undefined): string {
    return formatDate(iso, 'long');
  }

  protected start(): void {
    this.progress.startProject(this.slug(), this.projeto());
    this.message.set('Projeto iniciado. Siga as etapas e registre a entrega quando terminar.');
  }

  protected onDelivery(event: Event): void {
    this.draft.set((event.target as HTMLTextAreaElement).value);
    this.deliveryError.set(null);
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const error = this.progress.submitProject(this.slug(), this.projeto(), this.deliveryValue());
    this.deliveryError.set(error);
    if (!error) {
      this.draft.set(null);
      this.message.set(
        'Entrega registrada neste navegador. Agora confira sua entrega com cada critério de avaliação.',
      );
    }
  }

  protected toggle(index: number, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.progress.setProjectCriterion(this.slug(), this.projeto(), index, checked);
  }

  protected complete(): void {
    const total = this.info()?.plan.brief?.criteria.length ?? 0;
    if (this.progress.completeProject(this.slug(), this.projeto(), total)) {
      this.message.set('Projeto marcado como concluído.');
    }
  }

  protected reopen(): void {
    this.progress.reopenProject(this.slug(), this.projeto());
    this.message.set('Projeto reaberto: a entrega continua registrada.');
  }
}
