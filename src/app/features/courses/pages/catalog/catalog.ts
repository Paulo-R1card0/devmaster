import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import {
  COURSE_LEVELS,
  getCourseLevel,
  getTechnology,
  isCourseLevelId,
  isTechnologyId,
} from '../../../../core/data/catalog-taxonomy.data';
import { Course, CourseLevelId } from '../../../../core/models/course.model';
import { TechnologyId } from '../../../../core/models/technology.model';
import { CourseService } from '../../../../core/services/course.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { CatalogFilters } from '../../components/catalog-filters/catalog-filters';
import { CourseCard } from '../../components/course-card/course-card';
import {
  CourseSort,
  filterCourses,
  getAvailableTechnologies,
  getSortOptions,
  sortCourses,
} from '../../utils/course-filters';

type CatalogState =
  | { status: 'loading'; courses: readonly Course[] }
  | { status: 'ready'; courses: readonly Course[] }
  | { status: 'error'; courses: readonly Course[] };

type FilterKey = 'search' | 'technology' | 'level';

interface ActiveFilter {
  key: FilterKey;
  label: string;
}

/** Nomes dos parâmetros de URL que guardam os filtros. */
const QUERY_PARAMS = { technology: 'tecnologia', level: 'nivel' } as const;

/** Marca as navegações feitas pelo próprio catálogo para atualizar a URL. */
const FILTER_SYNC = { source: 'catalog-filters' } as const;

@Component({
  selector: 'app-catalog',
  imports: [CatalogFilters, CourseCard, Icon],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalog {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // Estado dos filtros
  protected readonly search = signal('');
  protected readonly technology = signal<TechnologyId | null>(null);
  protected readonly level = signal<CourseLevelId | null>(null);
  protected readonly sort = signal<CourseSort>('nivel');

  /** "loading" só é exibido enquanto a fonte de dados não responde. */
  protected readonly state = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(
        map((courses): CatalogState => ({ status: 'ready', courses })),
        catchError(() => of<CatalogState>({ status: 'error', courses: [] })),
      ),
    { initialValue: { status: 'loading', courses: [] } as CatalogState },
  );

  protected readonly courses = computed(() => this.state().courses);
  protected readonly levels = COURSE_LEVELS;
  protected readonly technologies = computed(() => getAvailableTechnologies(this.courses()));
  protected readonly areas = computed(() => [...new Set(this.courses().map((c) => c.area.name))]);
  protected readonly sortOptions = computed(() => getSortOptions(this.courses()));

  protected readonly results = computed(() =>
    sortCourses(
      filterCourses(this.courses(), {
        search: this.search(),
        technology: this.technology(),
        level: this.level(),
      }),
      this.sort(),
    ),
  );

  protected readonly activeFilters = computed<ActiveFilter[]>(() => {
    const filters: ActiveFilter[] = [];
    const search = this.search().trim();
    const technology = this.technology();
    const level = this.level();
    if (search) filters.push({ key: 'search', label: `“${search}”` });
    if (technology) filters.push({ key: 'technology', label: getTechnology(technology).name });
    if (level) filters.push({ key: 'level', label: getCourseLevel(level).label });
    return filters;
  });

  constructor() {
    // URL -> filtros (permite links como /cursos?tecnologia=css).
    // Ignora as navegações disparadas pelos próprios filtros: se o usuário
    // clicar rápido, uma delas pode terminar depois de um novo clique e
    // sobrescrever a escolha mais recente.
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      if (this.router.currentNavigation()?.extras.info === FILTER_SYNC) return;
      const technology = params.get(QUERY_PARAMS.technology);
      const level = params.get(QUERY_PARAMS.level);
      this.technology.set(isTechnologyId(technology) ? technology : null);
      this.level.set(isCourseLevelId(level) ? level : null);
    });

    // Filtros -> URL, sem criar histórico nem rolar a página.
    effect(() => {
      const technology = this.technology();
      const level = this.level();
      untracked(() => this.syncUrl(technology, level));
    });
  }

  protected removeFilter(key: FilterKey): void {
    if (key === 'search') this.search.set('');
    if (key === 'technology') this.technology.set(null);
    if (key === 'level') this.level.set(null);
  }

  protected clearFilters(): void {
    this.search.set('');
    this.technology.set(null);
    this.level.set(null);
  }

  private syncUrl(technology: TechnologyId | null, level: CourseLevelId | null): void {
    const params = this.route.snapshot.queryParamMap;
    if (
      params.get(QUERY_PARAMS.technology) === technology &&
      params.get(QUERY_PARAMS.level) === level
    ) {
      return;
    }
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { [QUERY_PARAMS.technology]: technology, [QUERY_PARAMS.level]: level },
      queryParamsHandling: 'merge',
      replaceUrl: true,
      scroll: 'manual',
      info: FILTER_SYNC,
    });
  }
}
