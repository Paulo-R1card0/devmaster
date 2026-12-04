import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CourseService } from '../../../../core/services/course.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { CourseCard } from '../course-card/course-card';

/** Seção da página inicial com os cursos de nível básico de cada tecnologia. */
@Component({
  selector: 'app-featured-courses',
  imports: [RouterLink, SectionHeader, CourseCard, Icon],
  template: `
    <section class="section" id="cursos" aria-labelledby="cursos-titulo">
      <div class="container">
        <div class="featured__header">
          <app-section-header
            eyebrow="Cursos em destaque"
            title="Comece pelos pilares da web"
            description="Três cursos essenciais para dar os primeiros passos e construir uma base sólida no desenvolvimento web."
            titleId="cursos-titulo"
          />
          <a class="btn btn--secondary featured__all" routerLink="/cursos">
            Ver todos os cursos
            <app-icon name="arrow-right" [size]="16" />
          </a>
        </div>
        <ul class="courses-grid" role="list">
          @for (course of courses(); track course.slug) {
            <li><app-course-card [course]="course" /></li>
          }
        </ul>
      </div>
    </section>
  `,
  styleUrl: './featured-courses.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturedCourses {
  protected readonly courses = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(map((courses) => courses.filter((course) => course.level.id === 'basico'))),
    { initialValue: [] },
  );
}
