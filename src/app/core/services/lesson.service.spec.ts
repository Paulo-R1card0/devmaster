import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { COURSE_RECORDS } from '../data/courses.data';
import { toCourse } from './course.service';
import { LessonService } from './lesson.service';

describe('LessonService', () => {
  const service = () => TestBed.inject(LessonService);
  const html = toCourse(COURSE_RECORDS.find((r) => r.slug === 'html-basico')!);
  // Curso com aulas ainda em preparação (o HTML Básico está completo desde a Etapa 9).
  const htmlInt = toCourse(COURSE_RECORDS.find((r) => r.slug === 'html-intermediario')!);

  it('should return the content of a published lesson', async () => {
    const slug = html.modules[0].lessons[0].slug;
    const content = await firstValueFrom(service().getLessonContent('html-basico', slug));
    expect(content?.objectives.length).toBeGreaterThan(0);
  });

  it('should return undefined for lessons still in preparation', async () => {
    const slug = htmlInt.modules[1].lessons[0].slug;
    expect(
      await firstValueFrom(service().getLessonContent('html-intermediario', slug)),
    ).toBeUndefined();
  });

  it('should list available lessons and handle unknown courses', async () => {
    const available = await firstValueFrom(service().getAvailableLessons('html-basico'));
    expect(available.size).toBe(html.modules.reduce((n, m) => n + m.lessons.length, 0));
    const partial = await firstValueFrom(service().getAvailableLessons('html-intermediario'));
    expect(partial.size).toBe(htmlInt.modules[0].lessons.length);
    expect((await firstValueFrom(service().getAvailableLessons('inexistente'))).size).toBe(0);
  });

  it('should load each course only once', () => {
    const s = service();
    expect(s.getCourseContent('css-basico')).toBe(s.getCourseContent('css-basico'));
  });
});
