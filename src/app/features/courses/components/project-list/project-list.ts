import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECT_LEVEL_LABELS, PROJECT_STATUS_LABELS } from '../../../../core/academic/projects';
import { academicBySlug } from '../../../../core/data/academic';
import { PracticalProject } from '../../../../core/models/course.model';
import { projectKey, projectStatus } from '../../../../core/models/progress.model';
import { ProgressService } from '../../../../core/services/progress.service';

/**
 * Projetos práticos do curso (seção da página do curso). Projetos com
 * enunciado completo mostram o nível, o andamento do aluno e o link para a
 * página do projeto; os demais aparecem como planejados.
 */
@Component({
  selector: 'app-project-list',
  imports: [RouterLink],
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectList {
  private readonly progress = inject(ProgressService);

  readonly projects = input.required<readonly PracticalProject[]>();
  readonly courseSlug = input<string>();

  protected readonly items = computed(() => {
    const slug = this.courseSlug();
    const plans = slug ? (academicBySlug(slug)?.projects ?? []) : [];
    const saved = this.progress.projects();
    return this.projects().map((project, i) => {
      const brief = plans[i]?.title === project.title ? plans[i].brief : undefined;
      const state = slug ? saved[projectKey(slug, project.slug)] : undefined;
      return {
        project,
        level: brief ? PROJECT_LEVEL_LABELS[brief.level] : null,
        path: brief && slug ? ['/cursos', slug, 'projetos', project.slug] : null,
        status: brief ? PROJECT_STATUS_LABELS[state ? projectStatus(state) : 'nao-iniciado'] : null,
      };
    });
  });
}
