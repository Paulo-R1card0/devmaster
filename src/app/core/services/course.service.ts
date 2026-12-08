import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { AREAS, getCourseLevel, getTechnology } from '../data/catalog-taxonomy.data';
import { COURSE_RECORDS } from '../data/courses.data';
import { Course, CourseModule, CourseRecord, ModuleRecord } from '../models/course.model';

/** Gera um identificador para URLs: "Tags, elementos e atributos" -> "tags-elementos-e-atributos". */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toModule(record: ModuleRecord, index: number): CourseModule {
  const number = index + 1;
  return {
    number,
    title: record.title,
    description: record.description,
    objectives: record.objectives.map((description) => ({ description })),
    lessons: record.lessons.map((title, lessonIndex) => ({
      number: lessonIndex + 1,
      code: `${number}.${lessonIndex + 1}`,
      slug: slugify(title),
      title,
    })),
  };
}

/** Converte o registro armazenado no modelo usado pela interface. */
export function toCourse(record: CourseRecord): Course {
  const { technologyId, levelId, objectives, prerequisites, modules, projects, ...rest } = record;
  const technology = getTechnology(technologyId);
  return {
    ...rest,
    technology,
    area: AREAS[technology.areaId],
    level: getCourseLevel(levelId),
    objectives: objectives.map((description) => ({ description })),
    prerequisites: prerequisites.map((p) => ({ ...p, recommended: p.recommended ?? false })),
    modules: modules.map(toModule),
    projects: projects.map((p) => ({ ...p, slug: slugify(p.title) })),
  };
}

/**
 * Ponto único de acesso aos cursos.
 *
 * Nesta etapa os dados são locais. Para integrar uma API REST, basta
 * trocar `of(COURSE_RECORDS)` por uma chamada HTTP, por exemplo
 * `this.http.get<CourseRecord[]>('/api/cursos')`. Os componentes já
 * consomem Observables e não precisam mudar.
 */
@Injectable({ providedIn: 'root' })
export class CourseService {
  getCourses(): Observable<readonly Course[]> {
    return of(COURSE_RECORDS).pipe(map((records) => records.map(toCourse)));
  }

  getCourseBySlug(slug: string): Observable<Course | undefined> {
    return this.getCourses().pipe(map((courses) => courses.find((course) => course.slug === slug)));
  }
}
