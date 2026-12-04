import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { COURSE_RECORDS } from '../../../../core/data/courses.data';
import { toCourse } from '../../../../core/services/course.service';
import { CourseCard } from './course-card';

describe('CourseCard', () => {
  async function setup(course = toCourse(COURSE_RECORDS[7])) {
    await TestBed.configureTestingModule({
      imports: [CourseCard],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(CourseCard);
    fixture.componentRef.setInput('course', course);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement, course };
  }

  it('should render technology, title, description and level', async () => {
    const { el, course } = await setup();
    expect(el.querySelector('.course-card__badge')?.textContent).toContain('JS');
    expect(el.querySelector('h3')?.textContent).toContain('JavaScript Intermediário');
    expect(el.querySelector('.course-card__description')?.textContent).toContain(
      course.description,
    );
    expect(el.querySelector('.course-card__level')?.textContent).toContain('Intermediário');
    expect(el.querySelectorAll('.course-card__level-bars .is-filled').length).toBe(2);
  });

  it('should show the module count and hide lessons when not registered', async () => {
    const { el } = await setup();
    const meta = el.querySelectorAll('.course-card__meta li');
    expect(meta.length).toBe(1);
    expect(meta[0].textContent).toContain('4 módulos');
  });

  it('should show the lesson count when registered', async () => {
    const base = toCourse(COURSE_RECORDS[0]);
    const { el } = await setup({
      ...base,
      modules: [
        { title: 'A', lessons: 2 },
        { title: 'B', lessons: 3 },
      ],
    });
    expect(el.querySelector('.course-card__meta')?.textContent).toContain('5 aulas');
  });

  it('should link to the course page', async () => {
    const { el } = await setup();
    const link = el.querySelector<HTMLAnchorElement>('.course-card__action')!;
    expect(link.getAttribute('href')).toBe('/cursos/javascript-intermediario');
    expect(link.textContent).toContain('Ver curso');
    expect(link.getAttribute('aria-label')).toBe('Ver curso JavaScript Intermediário');
  });
});
