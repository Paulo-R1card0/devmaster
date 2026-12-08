import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PROJECT_LEVEL_LABELS,
  PROJECT_STATUS_LABELS,
  projectsWithBrief,
} from '../../../../core/academic/projects';
import { projectKey, projectStatus, ProjectStatus } from '../../../../core/models/progress.model';
import { ProgressService } from '../../../../core/services/progress.service';
import { formatDate } from '../../../../shared/pipes/date-format';

const ORDER: Record<ProjectStatus, number> = { iniciado: 0, enviado: 1, concluido: 2 };

/**
 * "Projetos": projetos iniciados pelo aluno, com a situação registrada
 * (iniciado, entrega registrada, concluído). A conclusão é declarada pelo
 * aluno depois de conferir os critérios; não há nota.
 */
@Component({
  selector: 'app-dashboard-projects',
  imports: [RouterLink],
  templateUrl: './dashboard-projects.html',
  styleUrl: './dashboard-projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardProjects {
  private readonly progress = inject(ProgressService);
  private readonly all = projectsWithBrief();

  protected readonly available = this.all.length;

  protected readonly rows = computed(() => {
    const saved = this.progress.projects();
    return this.all
      .flatMap(({ course, project, plan }) => {
        const state = saved[projectKey(course.slug, project.slug)];
        if (!state) return [];
        const status = projectStatus(state);
        return [
          {
            key: `${course.slug}/${project.slug}`,
            title: project.title,
            course: course.title,
            level: PROJECT_LEVEL_LABELS[plan.brief!.level],
            status,
            statusLabel: PROJECT_STATUS_LABELS[status],
            updated: formatDate(state.lastUpdatedAt, 'relative'),
            updatedAt: state.lastUpdatedAt,
            path: ['/cursos', course.slug, 'projetos', project.slug],
          },
        ];
      })
      .sort((a, b) => ORDER[a.status] - ORDER[b.status] || b.updatedAt.localeCompare(a.updatedAt));
  });

  protected readonly completed = computed(
    () => this.rows().filter((r) => r.status === 'concluido').length,
  );
}
