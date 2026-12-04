import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Course } from '../../../../core/models/course.model';
import { CourseService } from '../../../../core/services/course.service';
import { Icon } from '../../../../shared/components/icon/icon';

type Status = 'loading' | 'ready' | 'error';
type CoursesState = { status: Status; courses: readonly Course[] };
type CourseState = { status: Status; course?: Course };

/**
 * Página provisória da área de aprendizagem. Mostra por onde o curso começa
 * (dados reais do currículo), sem iniciar aula nem registrar progresso.
 */
@Component({
  selector: 'app-study-placeholder',
  imports: [RouterLink, Icon],
  templateUrl: './study-placeholder.html',
  styleUrl: './study-placeholder.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudyPlaceholder {
  readonly slug = input.required<string>();

  private readonly courses = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(
        map((courses): CoursesState => ({ status: 'ready', courses })),
        catchError(() => of<CoursesState>({ status: 'error', courses: [] })),
      ),
    { initialValue: { status: 'loading', courses: [] } as CoursesState },
  );

  protected readonly state = computed<CourseState>(() => {
    const { status, courses } = this.courses();
    return { status, course: courses.find((c) => c.slug === this.slug()) };
  });

  protected readonly firstModule = computed(() => this.state().course?.modules[0]);
  protected readonly firstLesson = computed(() => this.firstModule()?.lessons[0]);
}
