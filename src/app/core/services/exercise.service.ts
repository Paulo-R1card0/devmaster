import { Injectable } from '@angular/core';
import { defer, map, Observable, of, shareReplay } from 'rxjs';
import { EXERCISE_LOADERS } from '../data/exercises';
import { Exercise } from '../models/exercise.model';

/**
 * Ponto único de acesso aos exercícios. Os dados vêm de arquivos locais,
 * carregados por curso; no futuro, de `GET /api/cursos/{curso}/exercicios`.
 */
@Injectable({ providedIn: 'root' })
export class ExerciseService {
  private readonly cache = new Map<string, Observable<readonly Exercise[]>>();

  getCourseExercises(courseSlug: string): Observable<readonly Exercise[]> {
    const loader = EXERCISE_LOADERS[courseSlug];
    if (!loader) return of([]);
    let exercises$ = this.cache.get(courseSlug);
    if (!exercises$) {
      exercises$ = defer(loader).pipe(shareReplay(1));
      this.cache.set(courseSlug, exercises$);
    }
    return exercises$;
  }

  /** Exercícios de uma aula, na ordem em que foram cadastrados. */
  getLessonExercises(courseSlug: string, lessonSlug: string): Observable<readonly Exercise[]> {
    return this.getCourseExercises(courseSlug).pipe(
      map((list) => list.filter((e) => e.lessonSlug === lessonSlug)),
    );
  }

  getExercise(courseSlug: string, exerciseId: string): Observable<Exercise | undefined> {
    return this.getCourseExercises(courseSlug).pipe(
      map((list) => list.find((e) => e.id === exerciseId)),
    );
  }
}
