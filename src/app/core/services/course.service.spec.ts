import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { COURSE_RECORDS } from '../data/courses.data';
import { CourseService, slugify, toCourse } from './course.service';

describe('CourseService', () => {
  let service: CourseService;

  beforeEach(() => {
    service = TestBed.inject(CourseService);
  });

  it('should return courses with technology, area and level resolved', async () => {
    const courses = await firstValueFrom(service.getCourses());
    expect(courses).toHaveLength(9);
    expect(courses[0].technology.name).toBe('HTML');
    expect(courses[0].area.name).toBe('Front-end');
    expect(courses[0].level.label).toBe('Básico');
  });

  it('should find a course by slug', async () => {
    expect((await firstValueFrom(service.getCourseBySlug('css-avancado')))?.title).toBe(
      'CSS Avançado',
    );
    expect(await firstValueFrom(service.getCourseBySlug('inexistente'))).toBeUndefined();
  });

  it('should number modules and lessons in study order', () => {
    const record = COURSE_RECORDS[0];
    const course = toCourse(record);
    expect(course.modules.map((m) => m.number)).toEqual(record.modules.map((_, i) => i + 1));
    const lesson = course.modules[1].lessons[2];
    expect(lesson).toEqual({
      number: 3,
      code: '2.3',
      slug: slugify(record.modules[1].lessons[2]),
      title: record.modules[1].lessons[2],
    });
    expect(course.objectives[0]).toEqual({ description: record.objectives[0] });
    expect(course.prerequisites.every((p) => typeof p.recommended === 'boolean')).toBe(true);
  });

  it('should create URL-safe slugs', () => {
    expect(slugify('Formulários: <input>, <label> e validação')).toBe(
      'formularios-input-label-e-validacao',
    );
    expect(slugify('  Olá,   Mundo!  ')).toBe('ola-mundo');
  });
});
