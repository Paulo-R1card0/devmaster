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
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ProgressService } from '../../../../core/services/progress.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { LessonNav } from '../../components/lesson-nav/lesson-nav';
import { StudyHeader } from '../../components/study-header/study-header';
import { StudySidebar } from '../../components/study-sidebar/study-sidebar';
import { LessonContext } from '../../lesson-context';

const DESKTOP_QUERY = '(min-width: 992px)';

/**
 * Ambiente de aprendizagem: cabeçalho, currículo lateral, abas da aula
 * (conteúdo, exercícios, laboratório) e navegação entre aulas. A aula é identificada só pela URL, então o
 * acesso direto e a atualização da página abrem sempre a mesma aula.
 */
@Component({
  selector: 'app-lesson-page',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Icon, StudyHeader, StudySidebar, LessonNav],
  providers: [LessonContext],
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

  protected readonly context = inject(LessonContext);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly state = this.context.state;
  protected readonly course = this.context.course;
  protected readonly location = this.context.location;
  protected readonly available = this.context.available;
  protected readonly lessonState = this.context.lessonState;

  // Barra lateral: recolhível no desktop, painel deslizante no celular/tablet.
  protected readonly isDesktop = signal(true);
  protected readonly collapsed = signal(false);
  protected readonly drawerOpen = signal(false);
  protected readonly sidebarExpanded = computed(() =>
    this.isDesktop() ? !this.collapsed() : this.drawerOpen(),
  );

  constructor() {
    effect(() =>
      this.context.params.set({
        courseSlug: this.courseSlug(),
        moduleId: this.moduleId(),
        lessonId: this.lessonId(),
      }),
    );

    // Registra o acesso à aula (início, último acesso). Abrir não conclui a aula.
    const progress = inject(ProgressService);
    effect(() => {
      const course = this.course()?.slug;
      const lesson = this.location()?.current.lesson.slug;
      if (course && lesson) untracked(() => progress.recordLessonAccess(course, lesson));
    });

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
