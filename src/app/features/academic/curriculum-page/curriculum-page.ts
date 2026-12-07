import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { curriculum, CurriculumCourse } from '../../../core/academic/curriculum';
import { ACADEMIC_DISCLAIMER } from '../../../core/academic/methodology';
import { CURRICULUM_GAPS, INTEGRATIVE_PROJECTS } from '../../../core/data/academic';
import { RubricTable } from '../rubric-table/rubric-table';

/** Mapa curricular: percurso formativo, dependências, competências e lacunas. */
@Component({
  selector: 'app-curriculum-page',
  imports: [RouterLink, RubricTable],
  templateUrl: './curriculum-page.html',
  styleUrl: './curriculum-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurriculumPage {
  protected readonly disclaimer = ACADEMIC_DISCLAIMER;
  protected readonly courses = curriculum();
  protected readonly projects = INTEGRATIVE_PROJECTS;
  protected readonly gaps = CURRICULUM_GAPS;

  /** Colunas por tecnologia, cada uma do básico ao avançado. */
  protected readonly tracks = ['html', 'css', 'javascript'].map((tech) => ({
    tech,
    name: this.courses.find((c) => c.course.technology.id === tech)!.course.technology.name,
    courses: this.courses
      .filter((c) => c.course.technology.id === tech)
      .sort((a, b) => a.course.level.rank - b.course.level.rank),
  }));

  protected readonly totals = {
    courses: this.courses.length,
    modules: this.courses.reduce((n, c) => n + c.course.modules.length, 0),
    lessons: this.courses.reduce((n, c) => n + c.totalLessons, 0),
    published: this.courses.reduce((n, c) => n + c.publishedLessons, 0),
    competencies: this.courses.reduce(
      (n, c) => n + c.verifiableCompetencies + c.selfAssessedCompetencies,
      0,
    ),
  };

  protected title(slug: string): string {
    return this.courses.find((c) => c.course.slug === slug)?.course.title ?? slug;
  }

  protected percent(c: CurriculumCourse): number {
    return Math.round((c.publishedLessons / c.totalLessons) * 100);
  }
}
