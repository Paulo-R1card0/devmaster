import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PracticalProject } from '../../../../core/models/course.model';

/** Projetos práticos do curso (seção da página do curso). */
@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectList {
  readonly projects = input.required<readonly PracticalProject[]>();
}
