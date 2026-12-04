import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Course } from '../../../../core/models/course.model';
import { CourseService } from '../../../../core/services/course.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { CourseCard } from '../../components/course-card/course-card';
import { countLessons } from '../../utils/course-filters';

type CoursesState = { status: 'loading' | 'ready' | 'error'; courses: readonly Course[] };

@Component({
  selector: 'app-course-detail',
  imports: [RouterLink, Icon, CourseCard],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseDetail {
  /** Recebido do parâmetro de rota `:slug`. */
  readonly slug = input.required<string>();

  protected readonly state = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(
        map((courses): CoursesState => ({ status: 'ready', courses })),
        catchError(() => of<CoursesState>({ status: 'error', courses: [] })),
      ),
    { initialValue: { status: 'loading', courses: [] } as CoursesState },
  );

  protected readonly course = computed(() =>
    this.state().courses.find((c) => c.slug === this.slug()),
  );

  /** Outros cursos da mesma tecnologia, em ordem de nível. */
  private readonly sameTechnology = computed(() => {
    const course = this.course();
    if (!course) return [];
    return this.state()
      .courses.filter((c) => c.technology.id === course.technology.id)
      .sort((a, b) => a.level.rank - b.level.rank);
  });

  protected readonly previous = computed(() =>
    this.sameTechnology().find((c) => c.level.rank === (this.course()?.level.rank ?? 0) - 1),
  );
  protected readonly next = computed(() =>
    this.sameTechnology().find((c) => c.level.rank === (this.course()?.level.rank ?? 0) + 1),
  );
  protected readonly related = computed(() =>
    this.sameTechnology().filter((c) => c.slug !== this.slug()),
  );
  protected readonly lessonCount = computed(() => {
    const course = this.course();
    return course ? countLessons(course) : null;
  });
}
