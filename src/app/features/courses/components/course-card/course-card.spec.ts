import { TestBed } from '@angular/core/testing';
import { FEATURED_COURSES } from '../../../../core/data/courses.data';
import { CourseCard } from './course-card';

describe('CourseCard', () => {
  async function setup(index = 0) {
    await TestBed.configureTestingModule({ imports: [CourseCard] }).compileComponents();
    const fixture = TestBed.createComponent(CourseCard);
    fixture.componentRef.setInput('course', FEATURED_COURSES[index]);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('should render course name, category, description and level', async () => {
    const { el } = await setup(2);
    const course = FEATURED_COURSES[2];
    expect(el.querySelector('h3')?.textContent).toContain(course.name);
    expect(el.querySelector('.course-card__category')?.textContent).toContain(course.category);
    expect(el.querySelector('.course-card__description')?.textContent).toContain(
      course.description,
    );
    expect(el.querySelector('.course-card__level')?.textContent).toContain(course.level);
    expect(el.querySelectorAll('.course-card__level-bars .is-filled').length).toBe(2);
  });

  it('should toggle the course details', async () => {
    const { fixture, el } = await setup();
    const button = el.querySelector<HTMLButtonElement>('.course-card__action')!;
    expect(el.querySelector('.course-card__details')).toBeNull();

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelectorAll('.course-card__topics li').length).toBe(
      FEATURED_COURSES[0].topics.length,
    );

    button.click();
    await fixture.whenStable();
    expect(el.querySelector('.course-card__details')).toBeNull();
  });
});
