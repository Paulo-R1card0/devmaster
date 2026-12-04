import { COURSE_RECORDS } from '../../../core/data/courses.data';
import { toCourse } from '../../../core/services/course.service';
import { flattenLessons, lessonPath, locateLesson, parsePosition } from './lesson-navigation';

describe('lesson-navigation', () => {
  const course = toCourse(COURSE_RECORDS.find((r) => r.slug === 'html-basico')!);
  const total = course.modules.reduce((n, m) => n + m.lessons.length, 0);

  it('should build lesson paths', () => {
    expect(lessonPath('html-basico', 2, 3)).toEqual([
      '/aprender',
      'html-basico',
      'modulo-2',
      'aula-3',
    ]);
  });

  it('should parse only valid position segments', () => {
    expect(parsePosition('modulo-1', 'modulo')).toBe(1);
    expect(parsePosition('aula-12', 'aula')).toBe(12);
    for (const invalid of [
      'modulo-0',
      'modulo-01',
      'modulo-x',
      'modulo-',
      'aula-1',
      '1',
      'modulo-1a',
    ]) {
      expect(parsePosition(invalid, 'modulo'), invalid).toBeNull();
    }
  });

  it('should flatten lessons in curriculum order', () => {
    const lessons = flattenLessons(course);
    expect(lessons).toHaveLength(total);
    expect(lessons.map((l) => l.position)).toEqual(lessons.map((_, i) => i + 1));
    expect(lessons[0].path).toEqual(lessonPath('html-basico', 1, 1));
    const codes = course.modules.flatMap((m) => m.lessons.map((l) => l.code));
    expect(lessons.map((l) => l.lesson.code)).toEqual(codes);
  });

  it('should locate the first lesson without a previous one', () => {
    const loc = locateLesson(course, 'modulo-1', 'aula-1')!;
    expect(loc.current.position).toBe(1);
    expect(loc.previous).toBeUndefined();
    expect(loc.next?.lesson.code).toBe('1.2');
    expect(loc.total).toBe(total);
  });

  it('should cross module boundaries', () => {
    const lastOfFirst = course.modules[0].lessons.length;
    const loc = locateLesson(course, 'modulo-1', `aula-${lastOfFirst}`)!;
    expect(loc.next?.module.number).toBe(2);
    expect(loc.next?.lesson.number).toBe(1);
    const back = locateLesson(course, 'modulo-2', 'aula-1')!;
    expect(back.previous?.module.number).toBe(1);
    expect(back.previous?.lesson.number).toBe(lastOfFirst);
  });

  it('should locate the last lesson without a next one', () => {
    const last = course.modules.at(-1)!;
    const loc = locateLesson(course, `modulo-${last.number}`, `aula-${last.lessons.length}`)!;
    expect(loc.next).toBeUndefined();
    expect(loc.current.position).toBe(total);
  });

  it('should reject lessons and modules outside the curriculum', () => {
    expect(locateLesson(course, 'modulo-99', 'aula-1')).toBeUndefined();
    expect(locateLesson(course, 'modulo-1', 'aula-99')).toBeUndefined();
    expect(locateLesson(course, 'modulo-um', 'aula-1')).toBeUndefined();
  });
});
