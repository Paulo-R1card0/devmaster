import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../../app.routes';
import { PARTIAL_PUBLICATION } from '../../../../core/data/lessons/partial-publication.testing';
import { ProgressService } from '../../../../core/services/progress.service';

const LESSON = '/aprender/html-basico/modulo-1/aula-1';

describe('Progresso no ambiente de aprendizagem', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  async function setup(url: string) {
    TestBed.configureTestingModule({
      // HTML Avançado com apenas o módulo 1 publicado, para testar aulas em preparação.
      providers: [provideRouter(routes, withComponentInputBinding()), PARTIAL_PUBLICATION],
    });
    const harness = await RouterTestingHarness.create();
    const stable = async () => {
      harness.fixture.detectChanges();
      await harness.fixture.whenStable();
      await new Promise((r) => setTimeout(r));
      harness.fixture.detectChanges();
    };
    const go = async (u: string) => {
      await harness.navigateByUrl(u);
      await stable();
    };
    await go(url);
    const el = () => harness.routeNativeElement as HTMLElement;
    return { harness, el, go, stable, progress: TestBed.inject(ProgressService) };
  }

  const text = (node: Element | null | undefined) =>
    node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  it('should register the access without completing the lesson', async () => {
    const { progress, el } = await setup(LESSON);
    const lesson = progress.lessons()['html-basico/como-a-web-funciona-navegador-servidor-e-url'];
    expect(lesson.startedAt).toBeDefined();
    expect(lesson.completedAt).toBeUndefined();
    expect(el().querySelector('.lesson-state--done')).toBeNull();
    expect(text(el().querySelector('.sidebar-lesson.is-current'))).toContain('Iniciada');
    expect(text(el().querySelector('.completion__done'))).toBe('Marcar aula como concluída');
  });

  it('should complete the lesson explicitly and update header, sidebar and progress', async () => {
    const { el, stable, progress } = await setup(LESSON);
    el().querySelector<HTMLButtonElement>('.completion__done')!.click();
    await stable();
    expect(text(el().querySelector('.lesson-state--done'))).toBe('Aula concluída');
    expect(text(el().querySelector('.completion__title'))).toBe('Aula concluída');
    expect(text(el().querySelector('.sidebar-lesson.is-current'))).toContain('Concluída');
    expect(text(el().querySelector('.sidebar__progress'))).toContain('4%');
    expect(text(el().querySelector('.sidebar__progress'))).toContain('1 de 24 aulas concluídas');
    expect(progress.activity()[0].type).toBe('lesson-completed');

    // Revisão: a aula pode ser reaberta (conclusão desmarcada).
    el().querySelector<HTMLButtonElement>('.completion__undo')!.click();
    await stable();
    expect(el().querySelector('.lesson-state--done')).toBeNull();
    expect(text(el().querySelector('.sidebar__progress'))).toContain('0%');
  });

  it('should keep the completion when the lesson is opened again and keep navigation', async () => {
    const { el, stable, go } = await setup(LESSON);
    el().querySelector<HTMLButtonElement>('.completion__done')!.click();
    await stable();
    const next = el().querySelector<HTMLAnchorElement>('.completion__actions a')!;
    expect(next.getAttribute('href')).toBe('/aprender/html-basico/modulo-1/aula-2');
    await go('/aprender/html-basico/modulo-1/aula-2');
    expect(el().querySelector('.completion__done')).not.toBeNull();
    await go(LESSON);
    expect(text(el().querySelector('.lesson-state--done'))).toBe('Aula concluída');
    expect(TestBed.inject(Router).url).toBe(LESSON);
  });

  it('should not offer completion for lessons still in preparation', async () => {
    const { el, progress } = await setup('/aprender/html-avancado/modulo-2/aula-1');
    expect(el().querySelector('.lesson-pending')).not.toBeNull();
    expect(el().querySelector('.completion')).toBeNull();
    // O acesso continua registrado (última aula acessada), sem conclusão.
    expect(Object.values(progress.lessons())[0].completedAt).toBeUndefined();
  });

  it('should record exercise views apart from attempts', async () => {
    const { progress } = await setup(
      `${LESSON.replace('aula-1', 'aula-4')}/exercicios/html-basico-primeiro-documento`,
    );
    expect(progress.exerciseViews()['html-basico-primeiro-documento']).toBeDefined();
    expect(progress.progressOf('html-basico-primeiro-documento')).toBeUndefined();
  });

  it('should update course cards with the profile progress', async () => {
    const { el, go, progress } = await setup('/cursos');
    expect(el().querySelector('app-course-progress')).toBeNull();
    progress.completeLesson('html-basico', 'como-a-web-funciona-navegador-servidor-e-url');
    await go('/cursos');
    const card = el().querySelector('[data-tech="html"] app-course-progress');
    expect(text(card)).toContain('Em andamento · 4%');
    await go('/cursos/html-basico');
    expect(text(el().querySelector('.detail-progress'))).toContain(
      '1 de 24 aulas disponíveis concluídas',
    );
    expect(text(el().querySelector('.detail-hero__actions .btn--primary'))).toContain(
      'Continuar: aula 1.2',
    );
  });
});
