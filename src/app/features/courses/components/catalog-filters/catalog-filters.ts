import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import { CourseLevel, CourseLevelId } from '../../../../core/models/course.model';
import { Technology, TechnologyId } from '../../../../core/models/technology.model';
import { Icon } from '../../../../shared/components/icon/icon';
import { CourseSort, CourseSortOption } from '../../utils/course-filters';

/** Controles do catálogo: pesquisa, tecnologia, nível e ordenação. */
@Component({
  selector: 'app-catalog-filters',
  imports: [Icon],
  templateUrl: './catalog-filters.html',
  styleUrl: './catalog-filters.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogFilters {
  readonly technologies = input.required<readonly Technology[]>();
  readonly levels = input.required<readonly CourseLevel[]>();
  readonly sortOptions = input.required<readonly CourseSortOption[]>();

  readonly search = model('');
  readonly technology = model<TechnologyId | null>(null);
  readonly level = model<CourseLevelId | null>(null);
  readonly sort = model<CourseSort>('nivel');

  private readonly searchInput = viewChild.required<ElementRef<HTMLInputElement>>('searchInput');

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected clearSearch(): void {
    this.search.set('');
    this.searchInput().nativeElement.focus();
  }

  protected onSort(event: Event): void {
    this.sort.set((event.target as HTMLSelectElement).value as CourseSort);
  }
}
