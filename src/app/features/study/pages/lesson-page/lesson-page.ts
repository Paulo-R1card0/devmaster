import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  untracked,
} from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Course } from '../../../../core/models/course.model';
import { CourseService } from '../../../../core/services/course.service';
import { LessonService } from '../../../../core/services/lesson.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { LessonContentView } from '../../components/lesson-content/lesson-content';
import { LessonNav } from '../../components/lesson-nav/lesson-nav';
import { StudyHeader } from '../../components/study-header/study-header';
import { StudySidebar } from '../../components/study-sidebar/study-sidebar';
import { flattenLessons, locateLesson } from '../../utils/lesson-navigation';

type CoursesState = { status: 'loading' | 'ready' | 'error'; courses: readonly Course[] };

const DESKTOP_QUERY = '(min-width: 992px)';

/**
 * Ambiente de aprendizagem: cabeçalho, currículo lateral, conteúdo da aula
 * e navegação entre aulas. A aula é identificada só pela URL, então o
 * acesso direto e a atualização da página abrem sempre a mesma aula.
 */
@Component({
  selector: 'app-lesson-page',
  imports: [RouterLink, Icon, StudyHeader, StudySidebar, LessonContentView, LessonNav],
  templateUrl: './lesson-page.html',
  styleUrl: './lesson-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'onEscape()' },
})
export class LessonPage {
  // Parâmetros da rota /aprender/:courseSlug/:moduleId/:lessonId
  readonly courseSlug = input.required<string>();
  readonly moduleId = input.required<string>();
  readonly lessonId = input.required<string>();

  private readonly lessons = inject(LessonService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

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
    this.state().courses.find((course) => course.slug === this.courseSlug()),
  );

  protected readonly location = computed(() => {
    const course = this.course();
    return course ? locateLesson(course, this.moduleId(), this.lessonId()) : undefined;
  });

  protected readonly content = rxResource({
    params: () => {
      const course = this.course();
      const location = this.location();
      return course && location
        ? { course: course.slug, lesson: location.current.lesson.slug }
        : undefined;
    },
    stream: ({ params }) => this.lessons.getLessonContent(params.course, params.lesson),
  });

  protected readonly available = rxResource({
    params: () => this.course()?.slug,
    stream: ({ params }) => this.lessons.getAvailableLessons(params),
  });

  /** Primeira aula com conteúdo, sugerida quando a aula atual está em preparação. */
  protected readonly firstAvailable = computed(() => {
    const course = this.course();
    const available = this.available.value();
    if (!course || !available) return undefined;
    return flattenLessons(course).find((ref) => available.has(ref.lesson.slug));
  });

  // Barra lateral: recolhível no desktop, painel deslizante no celular/tablet.
  protected readonly isDesktop = signal(true);
  protected readonly collapsed = signal(false);
  protected readonly drawerOpen = signal(false);
  protected readonly sidebarExpanded = computed(() =>
    this.isDesktop() ? !this.collapsed() : this.drawerOpen(),
  );

  constructor() {
    const media = typeof window.matchMedia === 'function' ? window.matchMedia(DESKTOP_QUERY) : null;
    if (media) {
      this.isDesktop.set(media.matches);
      const onChange = (event: MediaQueryListEvent) => {
        this.isDesktop.set(event.matches);
        if (event.matches) this.drawerOpen.set(false);
      };
      media.addEventListener('change', onChange);
      inject(DestroyRef).onDestroy(() => media.removeEventListener('change', onChange));
    }

    // Ao trocar de aula, leva o foco ao título (útil para teclado e leitores de tela).
    let firstLesson = true;
    effect(() => {
      const key = this.location()?.current.lesson.slug;
      if (!key) return;
      untracked(() => {
        if (firstLesson) {
          firstLesson = false;
          return;
        }
        afterNextRender(() => this.focus('#aula-titulo'), { injector: this.injector });
      });
    });
  }

  protected toggleSidebar(): void {
    if (this.isDesktop()) {
      this.collapsed.update((value) => !value);
    } else if (this.drawerOpen()) {
      this.closeDrawer();
    } else {
      this.drawerOpen.set(true);
      afterNextRender(
        () => this.focus('.sidebar-lesson.is-current') || this.focus('.sidebar__close'),
        {
          injector: this.injector,
        },
      );
    }
  }

  /** Fecha o painel no celular ou recolhe a barra no desktop. */
  protected closeSidebar(): void {
    if (this.isDesktop()) {
      this.collapsed.set(true);
      this.focus('#curriculo-botao');
    } else {
      this.closeDrawer();
    }
  }

  /** Depois de escolher uma aula no celular, o painel se fecha. */
  protected onLessonSelected(): void {
    if (!this.isDesktop()) this.drawerOpen.set(false);
  }

  protected closeDrawer(): void {
    if (!this.drawerOpen()) return;
    this.drawerOpen.set(false);
    afterNextRender(() => this.focus('#curriculo-botao'), { injector: this.injector });
  }

  protected onEscape(): void {
    this.closeDrawer();
  }

  /** Move o foco para o elemento, se existir. Retorna se conseguiu. */
  private focus(selector: string): boolean {
    const target = this.host.nativeElement.querySelector<HTMLElement>(selector);
    target?.focus();
    return !!target;
  }
}
