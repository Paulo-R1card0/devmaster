import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { CourseDetail } from './course-detail';

describe('CourseDetail page', () => {
  async function setup(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: 'cursos/:slug', component: CourseDetail }],
          withComponentInputBinding(),
        ),
      ],
    });
    const harness = await RouterTestingHarness.create(url);
    return { harness, el: harness.routeNativeElement as HTMLElement };
  }

  it('should render course overview, outcomes and modules', async () => {
    const { el } = await setup('/cursos/css-intermediario');
    expect(el.querySelector('h1')?.textContent).toContain('CSS Intermediário');
    expect(el.querySelector('.detail-hero__facts')?.textContent).toContain('Intermediário');
    expect(el.querySelectorAll('.outcomes li')).toHaveLength(4);
    expect(el.querySelectorAll('.module')).toHaveLength(4);
    expect(el.querySelector('.module')?.textContent).toContain('Flexbox');
  });

  it('should link previous and next levels of the same technology', async () => {
    const { el } = await setup('/cursos/css-intermediario');
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.aside-card__link'));
    expect(links.map((a) => [a.textContent?.trim(), a.getAttribute('href')])).toEqual([
      ['CSS Básico', '/cursos/css-basico'],
      ['CSS Avançado', '/cursos/css-avancado'],
    ]);
    expect(el.querySelectorAll('.detail-related .course-card__title')).toHaveLength(2);
  });

  it('should indicate when there is no prerequisite', async () => {
    const { el } = await setup('/cursos/html-basico');
    expect(el.querySelector('.aside-card')?.textContent).toContain('Nenhum. Ideal para começar.');
  });

  it('should update when navigating to another course', async () => {
    const { harness, el } = await setup('/cursos/javascript-basico');
    await harness.navigateByUrl('/cursos/javascript-avancado');
    expect(el.querySelector('h1')?.textContent).toContain('JavaScript Avançado');
  });

  it('should show a not found message for unknown courses', async () => {
    const { el } = await setup('/cursos/curso-inexistente');
    expect(el.querySelector('h1')?.textContent).toContain('Curso não encontrado');
    expect(el.querySelector('a.btn')?.getAttribute('href')).toBe('/cursos');
  });
});
