import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FEATURED_COURSES } from '../../../../core/data/courses.data';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { CourseCard } from '../course-card/course-card';

@Component({
  selector: 'app-featured-courses',
  imports: [SectionHeader, CourseCard],
  template: `
    <section class="section" id="cursos" aria-labelledby="cursos-titulo">
      <div class="container">
        <app-section-header
          eyebrow="Cursos em destaque"
          title="Comece pelos pilares da web"
          description="Três cursos essenciais para dar os primeiros passos e construir uma base sólida no desenvolvimento web."
          titleId="cursos-titulo"
        />
        <ul class="courses-grid" role="list">
          @for (course of courses; track course.id) {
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
  protected readonly courses = FEATURED_COURSES;
}
