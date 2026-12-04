import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { COURSE_RECORDS } from '../../../../core/data/courses.data';
import { toCourse } from '../../../../core/services/course.service';
import { locateLesson } from '../../utils/lesson-navigation';
import { LessonNav } from './lesson-nav';

describe('LessonNav', () => {
  const course = toCourse(COURSE_RECORDS[0]);

  async function setup(
    moduleId: string,
    lessonId: string,
    compact = false,
    available?: Set<string>,
  ) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(LessonNav);
    fixture.componentRef.setInput('location', locateLesson(course, moduleId, lessonId)!);
    fixture.componentRef.setInput('compact', compact);
    if (available) fixture.componentRef.setInput('available', available);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should link to the neighbor lessons with rel attributes', async () => {
    const el = await setup('modulo-1', 'aula-2');
    const prev = el.querySelector('a.pager__link--prev')!;
    const next = el.querySelector('a.pager__link--next')!;
    expect(prev.getAttribute('rel')).toBe('prev');
    expect(prev.getAttribute('href')).toBe(`/aprender/${course.slug}/modulo-1/aula-1`);
    expect(next.getAttribute('rel')).toBe('next');
    expect(next.getAttribute('href')).toBe(`/aprender/${course.slug}/modulo-1/aula-3`);
    expect(el.querySelector('nav')?.getAttribute('aria-label')).toBe('Navegação entre aulas');
  });

  it('should mark the next lesson as in preparation only when known', async () => {
    const last = course.modules[0].lessons.length;
    const unknown = await setup('modulo-1', `aula-${last}`);
    expect(unknown.querySelector('.pager__pending')).toBeNull();
    TestBed.resetTestingModule();
    const known = await setup('modulo-1', `aula-${last}`, false, new Set());
    expect(known.querySelector('.pager__pending')?.textContent).toContain('Em preparação');
  });

  it('should render a compact version with accessible names and disabled limits', async () => {
    const el = await setup('modulo-1', 'aula-1', true);
    expect(el.querySelector('.pager')).toBeNull();
    const links = el.querySelectorAll('a.compact__link');
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute('aria-label')).toMatch(/^Próxima aula: 1\.2 /);
    expect(el.querySelector('.compact__link.is-disabled')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
    expect(el.querySelector('.compact__position')?.textContent?.trim()).toMatch(/^1\/\d+$/);
  });
});
