import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { METHODOLOGY } from '../../../../core/data/methodology.data';
import { Course } from '../../../../core/models/course.model';
import { CourseService } from '../../../../core/services/course.service';
import { ProgressSummaryService } from '../../../../core/services/progress-summary.service';
import { LessonService } from '../../../../core/services/lesson.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';
import { CourseProgress } from '../../../../shared/components/course-progress/course-progress';
import { CourseCard } from '../../components/course-card/course-card';
import { ProjectList } from '../../components/project-list/project-list';
import { ModuleList } from '../../components/module-list/module-list';
import { countLessons } from '../../utils/course-filters';

type CoursesState = { status: 'loading' | 'ready' | 'error'; courses: readonly Course[] };

/** Seções da página, usadas no índice "Nesta página". */
const SECTIONS = [
  { id: 'sobre', label: 'Sobre o curso' },
  { id: 'objetivos', label: 'Objetivos de aprendizagem' },
  { id: 'pre-requisitos', label: 'Pré-requisitos' },
  { id: 'publico-alvo', label: 'Público-alvo' },
  { id: 'metodologia', label: 'Metodologia' },
  { id: 'conteudo-programatico', label: 'Conteúdo programático' },
  { id: 'projetos', label: 'Projetos práticos' },
] as const;

/** Ícone de cada etapa da metodologia, na mesma ordem dos dados. */
const METHODOLOGY_ICONS: readonly IconName[] = ['book', 'code', 'terminal', 'target', 'layers'];

@Component({
  selector: 'app-course-detail',
  imports: [RouterLink, Icon, CourseCard, ModuleList, CourseProgress, ProjectList],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseDetail {
  /** Recebido do parâmetro de rota `:slug`. */
  readonly slug = input.required<string>();

  protected readonly sections = SECTIONS;
  protected readonly methodology = METHODOLOGY.map((step, i) => ({
    ...step,
    icon: METHODOLOGY_ICONS[i],
  }));

  protected readonly state = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(
        map((courses): CoursesState => ({ status: 'ready', courses })),
        catchError(() => of<CoursesState>({ status: 'error', courses: [] })),
      ),
    { initialValue: { status: 'loading', courses: [] } as CoursesState },
  );

  private readonly coursesBySlug = computed(
    () => new Map(this.state().courses.map((c) => [c.slug, c])),
  );

  protected readonly course = computed(() => this.coursesBySlug().get(this.slug()));

  /** Outros cursos da mesma tecnologia, em ordem de nível. */
  private readonly sameTechnology = computed(() => {
    const course = this.course();
    if (!course) return [];
    return this.state()
      .courses.filter((c) => c.technology.id === course.technology.id)
      .sort((a, b) => a.level.rank - b.level.rank);
  });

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

  private readonly lessonService = inject(LessonService);
  private readonly summaries = inject(ProgressSummaryService);

  /** Progresso do perfil ativo neste curso. */
  protected readonly progress = computed(() => {
    const course = this.course();
    const summary = course ? this.summaries.summaryOf(course.slug) : undefined;
    return summary && summary.status !== 'not-started' ? summary : undefined;
  });

  /** Aulas que já têm conteúdo na área de aprendizagem. */
  protected readonly available = rxResource({
    params: () => this.course()?.slug,
    stream: ({ params }) => this.lessonService.getAvailableLessons(params),
  });

  protected readonly availableCount = computed(() => {
    const course = this.course();
    const available = this.available.value();
    if (!course || !available) return null;
    return course.modules.flatMap((m) => m.lessons).filter((l) => available.has(l.slug)).length;
  });

  protected readonly contentSummary = computed(() => {
    const course = this.course();
    if (!course) return '';
    const lessons = this.lessonCount();
    const modules = `${course.modules.length} módulos`;
    return `${lessons ? `${modules} e ${lessons} aulas` : modules}, na ordem recomendada de estudo.`;
  });

  protected courseTitle(slug: string): string | undefined {
    return this.coursesBySlug().get(slug)?.title;
  }
}
