import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { COURSE_RECORDS } from '../data/courses.data';
import { PARTIAL_PUBLICATION } from '../data/lessons/partial-publication.testing';
import { toCourse } from './course.service';
import { LessonService } from './lesson.service';

describe('LessonService', () => {
  const service = () => TestBed.inject(LessonService);
  const html = toCourse(COURSE_RECORDS.find((r) => r.slug === 'html-basico')!);
  // Todos os cursos estão publicados; o estado "em preparação" é simulado com o
  // HTML Avançado restrito ao módulo 1 (PARTIAL_PUBLICATION).
  beforeEach(() => TestBed.configureTestingModule({ providers: [PARTIAL_PUBLICATION] }));
  const htmlAv = toCourse(COURSE_RECORDS.find((r) => r.slug === 'html-avancado')!);

  it('should return the content of a published lesson', async () => {
    const slug = html.modules[0].lessons[0].slug;
    const content = await firstValueFrom(service().getLessonContent('html-basico', slug));
    expect(content?.objectives.length).toBeGreaterThan(0);
  });

  it('should return undefined for lessons still in preparation', async () => {
    const slug = htmlAv.modules[1].lessons[0].slug;
    expect(await firstValueFrom(service().getLessonContent('html-avancado', slug))).toBeUndefined();
  });

  it('should list available lessons and handle unknown courses', async () => {
    const available = await firstValueFrom(service().getAvailableLessons('html-basico'));
    expect(available.size).toBe(html.modules.reduce((n, m) => n + m.lessons.length, 0));
    const partial = await firstValueFrom(service().getAvailableLessons('html-avancado'));
    expect(partial.size).toBe(htmlAv.modules[0].lessons.length);
    expect((await firstValueFrom(service().getAvailableLessons('inexistente'))).size).toBe(0);
  });

  it('should load each course only once', () => {
    const s = service();
    expect(s.getCourseContent('css-basico')).toBe(s.getCourseContent('css-basico'));
  });
});
