import { Injectable } from '@angular/core';
import { defer, map, Observable, of, shareReplay } from 'rxjs';
import { LESSON_CONTENT_LOADERS } from '../data/lessons';
import { CourseLessonContent, LessonContent } from '../models/lesson-content.model';

const EMPTY: CourseLessonContent = {};

/**
 * Ponto único de acesso ao conteúdo das aulas.
 *
 * Hoje os dados vêm de arquivos locais carregados sob demanda. Com o
 * backend, os métodos podem passar a chamar, por exemplo,
 * `GET /api/cursos/{curso}/aulas/{aula}` sem mudanças nos componentes.
 */
@Injectable({ providedIn: 'root' })
export class LessonService {
  private readonly cache = new Map<string, Observable<CourseLessonContent>>();

  getCourseContent(courseSlug: string): Observable<CourseLessonContent> {
    const loader = LESSON_CONTENT_LOADERS[courseSlug];
    if (!loader) return of(EMPTY);
    let content$ = this.cache.get(courseSlug);
    if (!content$) {
      content$ = defer(loader).pipe(shareReplay(1));
      this.cache.set(courseSlug, content$);
    }
    return content$;
  }

  /** Conteúdo de uma aula, ou `undefined` se ainda estiver em preparação. */
  getLessonContent(courseSlug: string, lessonSlug: string): Observable<LessonContent | undefined> {
    return this.getCourseContent(courseSlug).pipe(map((content) => content[lessonSlug]));
  }

  /** Slugs das aulas que já têm conteúdo publicado. */
  getAvailableLessons(courseSlug: string): Observable<ReadonlySet<string>> {
    return this.getCourseContent(courseSlug).pipe(map((content) => new Set(Object.keys(content))));
  }
}
