import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course } from '../../../../core/models/course.model';
import { Icon } from '../../../../shared/components/icon/icon';
import { Logo } from '../../../../shared/components/logo/logo';
import { LessonLocation } from '../../utils/lesson-navigation';
import { LessonNav } from '../lesson-nav/lesson-nav';

/** Cabeçalho enxuto do ambiente de aprendizagem. */
@Component({
  selector: 'app-study-header',
  imports: [RouterLink, Icon, Logo, LessonNav],
  templateUrl: './study-header.html',
  styleUrl: './study-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudyHeader {
  readonly course = input<Course>();
  readonly location = input<LessonLocation>();
  readonly sidebarExpanded = input(false);
  readonly toggleSidebar = output<void>();
}
