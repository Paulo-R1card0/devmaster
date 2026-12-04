import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { StudyPlaceholder } from './study-placeholder';

describe('StudyPlaceholder page', () => {
  async function setup(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: 'estudar/:slug', component: StudyPlaceholder }],
          withComponentInputBinding(),
        ),
      ],
    });
    const harness = await RouterTestingHarness.create(url);
    return harness.routeNativeElement as HTMLElement;
  }

  it('should explain that the learning area is not available yet', async () => {
    const el = await setup('/estudar/html-basico');
    expect(el.querySelector('h1')?.textContent).toContain('Área de aprendizagem em preparação');
    expect(el.querySelector('.study__message')?.textContent).toContain('HTML Básico');
    expect(el.querySelector('.study__message')?.textContent).toContain(
      'ainda não estão disponíveis',
    );
  });

  it('should show where the course starts, without starting a lesson', async () => {
    const el = await setup('/estudar/javascript-avancado');
    const start = el.querySelector('.study__start')?.textContent ?? '';
    expect(start).toContain('Módulo 1');
    expect(start).toContain('Aula 1.1');
    expect(el.textContent).not.toMatch(/progresso|concluíd|\d+\s?%/i);
  });

  it('should link back to the course content and the catalog', async () => {
    const el = await setup('/estudar/css-basico');
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.study__actions a'));
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '/cursos/css-basico#conteudo-programatico',
      '/cursos',
    ]);
    expect(el.querySelector('.breadcrumb a[href="/cursos/css-basico"]')).not.toBeNull();
  });

  it('should handle unknown courses', async () => {
    const el = await setup('/estudar/inexistente');
    expect(el.querySelector('h1')?.textContent).toContain('Curso não encontrado');
    expect(el.querySelector('a.btn')?.getAttribute('href')).toBe('/cursos');
  });
});
