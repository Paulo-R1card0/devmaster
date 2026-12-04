import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LEARNING_PATHS } from '../../../../core/data/learning-paths.data';
import { LearningPathCard } from './learning-path-card';

describe('LearningPathCard', () => {
  it('should render the path with its steps and technologies', async () => {
    await TestBed.configureTestingModule({
      imports: [LearningPathCard],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(LearningPathCard);
    const path = LEARNING_PATHS[1];
    fixture.componentRef.setInput('path', path);
    fixture.componentRef.setInput('position', 2);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h3')?.textContent).toContain(path.title);
    expect(el.querySelector('.path-card__index')?.textContent).toContain('02');
    expect(el.querySelector('.path-card__level')?.textContent).toContain('Básico → Intermediário');
    expect(el.querySelectorAll('.path-card__step').length).toBe(path.steps.length);
    expect(el.querySelectorAll('.path-card__course').length).toBe(path.technologies.length);
  });
});
