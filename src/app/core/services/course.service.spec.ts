import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CourseService } from './course.service';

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
});
