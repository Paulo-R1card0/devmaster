import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { AREAS, getCourseLevel, getTechnology } from '../data/catalog-taxonomy.data';
import { COURSE_RECORDS } from '../data/courses.data';
import { Course, CourseRecord } from '../models/course.model';

/** Converte o registro armazenado no modelo usado pela interface. */
export function toCourse(record: CourseRecord): Course {
  const { technologyId, levelId, ...rest } = record;
  const technology = getTechnology(technologyId);
  return { ...rest, technology, area: AREAS[technology.areaId], level: getCourseLevel(levelId) };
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
