import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { COURSE_RECORDS } from '../../core/data/courses.data';
import { PUBLISHED_LESSONS } from '../../core/data/lessons/published-lessons';
import { EvaluationResult } from '../../core/models/exercise.model';
import { toCourse } from '../../core/services/course.service';
import { PROGRESS_CLOCK, ProgressService } from '../../core/services/progress.service';
import { greetingFor } from './dashboard';

const html = toCourse(COURSE_RECORDS.find((r) => r.slug === 'html-basico')!);
const css = toCourse(COURSE_RECORDS.find((r) => r.slug === 'css-basico')!);
const HTML_PUBLISHED = PUBLISHED_LESSONS['html-basico'];
const CSS_PUBLISHED = PUBLISHED_LESSONS['css-basico'];

const result = (id: string, status: EvaluationResult['status'], score: number, at: string) =>
  ({
    exerciseId: id,
    status,
    score,
    criteria: [{ id: 'c', description: 'c', passed: status === 'passed' }],
    errors: [],
    console: [],
    suggestions: [],
    evaluatedAt: at,
  }) satisfies EvaluationResult;

describe('Painel do aluno (/dashboard)', () => {
  let now: Date;

  afterEach(() => localStorage.clear());

  beforeEach(() => {
    localStorage.clear();
    now = new Date('2026-12-04T15:00:00');
  });

  async function setup() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: PROGRESS_CLOCK, useValue: () => now },
      ],
    });
    const harness = await RouterTestingHarness.create();
    const progress = TestBed.inject(ProgressService);
    const el = () => harness.routeNativeElement as HTMLElement;
    const stable = async () => {
      harness.fixture.detectChanges();
      await harness.fixture.whenStable();
      await new Promise((r) => setTimeout(r));
      harness.fixture.detectChanges();
    };
    const open = async (url = '/dashboard') => {
      await harness.navigateByUrl(url);
      await stable();
    };
    return { harness, progress, el, stable, open };
  }

  const text = (node: Element | null | undefined) =>
    node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const stat = (el: HTMLElement, label: string) => {
    const item = [...el.querySelectorAll('.stat')].find((s) =>
      text(s.querySelector('dt')).startsWith(label),
    );
    return text(item?.querySelector('.stat__value'));
  };

  /** Atividade real registrada pelo serviço central. */
  function study(progress: ProgressService) {
    progress.recordLessonAccess('html-basico', HTML_PUBLISHED[0]);
    progress.completeLesson('html-basico', HTML_PUBLISHED[0]);
    progress.recordLessonAccess('html-basico', HTML_PUBLISHED[1]);
    now = new Date('2026-12-04T15:30:00');
    progress.recordLessonAccess('css-basico', CSS_PUBLISHED[0]);
  }

  it('should open directly by URL with its own title', async () => {
    const { el, open } = await setup();
    await open();
    expect(TestBed.inject(Title).getTitle()).toBe('Meu painel | DevMaster');
    expect(text(el().querySelector('h1'))).toBe('Boa tarde');
  });

  it('should greet according to the time of day', () => {
    expect(greetingFor(8)).toBe('Bom dia');
    expect(greetingFor(14)).toBe('Boa tarde');
    expect(greetingFor(21)).toBe('Boa noite');
    expect(greetingFor(2)).toBe('Boa noite');
  });

  it('should show useful empty states for a new profile, without invented numbers', async () => {
    const { el, open } = await setup();
    await open();
    expect(stat(el(), 'Cursos iniciados')).toBe('0');
    expect(stat(el(), 'Cursos concluídos')).toBe('0');
    expect(stat(el(), 'Aulas concluídas')).toBe('0');
    expect(stat(el(), 'Exercícios concluídos')).toBe('0');
    expect(stat(el(), 'Aproveitamento médio')).toBe('—');
    const empties = [...el().querySelectorAll('.empty__title')].map(text);
    expect(empties).toEqual([
      'Você ainda não abriu nenhuma aula',
      'Nenhum curso iniciado',
      'Nenhum exercício realizado',
      'Nenhum projeto iniciado',
      'Nenhuma competência em andamento',
      'Nenhuma atividade registrada',
    ]);
    const start = el().querySelector<HTMLAnchorElement>('app-dashboard-resume .btn--primary');
    expect(start?.getAttribute('href')).toBe(`/aprender/${COURSE_RECORDS[0].slug}`);
    expect(el().querySelector('app-dashboard-courses a[href="/cursos"]')).not.toBeNull();
    expect(el().querySelector('.trend')).toBeNull();
    // O painel não cria perfil só por ser aberto.
    expect(TestBed.inject(ProgressService).profiles()).toEqual([]);
  });

  it('should show real indicators and resume the last lesson', async () => {
    const { el, open, progress } = await setup();
    study(progress);
    await open();
    expect(text(el().querySelector('h1'))).toBe('Boa tarde, Meu perfil');
    expect(stat(el(), 'Cursos iniciados')).toBe('2');
    expect(stat(el(), 'Aulas concluídas')).toBe('1');
    expect(text(el().querySelector('.overall'))).toContain(
      `1 de ${HTML_PUBLISHED.length + CSS_PUBLISHED.length} aulas disponíveis`,
    );
    const resume = el().querySelector('.resume__card')!;
    expect(text(resume)).toContain('CSS Básico');
    expect(text(resume)).toContain(`Aula 1.1: ${css.modules[0].lessons[0].title}`);
    expect(text(resume)).toContain('Iniciada');
    expect(resume.querySelector('a')?.getAttribute('href')).toBe(
      '/aprender/css-basico/modulo-1/aula-1',
    );
    expect(text(el().querySelector('.resume-list'))).toContain('HTML Básico');
  });

  it('should update without reloading when the student completes something', async () => {
    const { el, open, progress, stable } = await setup();
    study(progress);
    await open();
    expect(stat(el(), 'Aulas concluídas')).toBe('1');
    progress.completeLesson('css-basico', CSS_PUBLISHED[0]);
    await stable();
    expect(stat(el(), 'Aulas concluídas')).toBe('2');
    expect(text(el().querySelector('.timeline__item'))).toContain('Concluiu a aula 1.1');
  });

  it('should filter and sort my courses', async () => {
    const { el, open, progress, harness, stable } = await setup();
    study(progress);
    for (const slug of HTML_PUBLISHED) progress.completeLesson('html-basico', slug);
    now = new Date('2026-12-04T15:45:00');
    progress.recordLessonAccess('css-basico', CSS_PUBLISHED[0]);
    await open();
    const titles = () => [...el().querySelectorAll('.course-row__title')].map(text);
    expect(titles()).toEqual(['CSS Básico', 'HTML Básico']);

    const select = el().querySelector<HTMLSelectElement>('.sort__select')!;
    select.value = 'progress-desc';
    select.dispatchEvent(new Event('change'));
    await stable();
    expect(titles()).toEqual(['HTML Básico', 'CSS Básico']);

    const buttons = () => [...el().querySelectorAll<HTMLButtonElement>('.segmented__btn')];
    expect(buttons().map(text)).toEqual(['Todos 2', 'Em andamento 1', 'Concluídos 1']);
    buttons()[2].click();
    await stable();
    expect(titles()).toEqual(['HTML Básico']);
    expect(buttons()[2].getAttribute('aria-pressed')).toBe('true');
    expect(text(el().querySelector('.course-row'))).toContain('Concluído');
    expect(text(el().querySelector('.course-row'))).toContain('100%');
    buttons()[1].click();
    await stable();
    expect(titles()).toEqual(['CSS Básico']);
    expect(stat(el(), 'Cursos concluídos')).toBe('1');
    expect(harness.routeNativeElement).toBeTruthy();
  });

  it('should point the welcome message to a course still in progress', async () => {
    const { el, open, progress } = await setup();
    progress.recordLessonAccess('css-basico', CSS_PUBLISHED[0]);
    now = new Date('2026-12-04T16:00:00');
    for (const slug of HTML_PUBLISHED) {
      progress.recordLessonAccess('html-basico', slug);
      progress.completeLesson('html-basico', slug);
    }
    await open();
    expect(text(el().querySelector('.welcome__message'))).toBe(
      `Você parou na aula 1.1 de CSS Básico. Até agora, ${HTML_PUBLISHED.length} aulas concluídas.`,
    );
  });

  it('should list the recent history and show the full history on request', async () => {
    const { el, open, progress, stable } = await setup();
    study(progress);
    for (let i = 0; i < 6; i++) {
      now = new Date(`2026-12-04T16:0${i}:00`);
      progress.recordAttempt(
        { id: 'html-basico-x', courseSlug: 'html-basico' },
        { type: 'multiple-choice', optionId: 'a' },
        result('html-basico-x', 'failed', 0, now.toISOString()),
      );
    }
    await open();
    const items = () => el().querySelectorAll('.timeline__item');
    expect(items().length).toBe(8);
    expect(text(items()[0])).toContain('Tentativa em');
    const toggle = [...el().querySelectorAll<HTMLButtonElement>('.timeline__actions button')].at(
      -1,
    )!;
    expect(text(toggle)).toBe(`Ver histórico completo (${progress.activity().length})`);
    toggle.click();
    await stable();
    expect(items().length).toBe(progress.activity().length);
    expect(text(el().querySelector('#atividade-titulo'))).toBe('Histórico completo');
  });

  it('should reflect the exercise system, with an average only after enough attempts', async () => {
    const { el, open, progress } = await setup();
    const exercise = (id: string) => ({ id, courseSlug: 'html-basico' });
    const answer = { type: 'multiple-choice', optionId: 'a' } as const;
    progress.recordAttempt(
      exercise('html-basico-a'),
      answer,
      result('html-basico-a', 'passed', 100, '2026-12-01T10:00:00.000Z'),
    );
    progress.recordAttempt(
      exercise('html-basico-b'),
      answer,
      result('html-basico-b', 'partial', 50, '2026-12-02T10:00:00.000Z'),
    );
    await open();
    expect(stat(el(), 'Exercícios concluídos')).toBe('1');
    expect(stat(el(), 'Aproveitamento médio')).toBe('—');
    progress.recordAttempt(
      exercise('html-basico-c'),
      answer,
      result('html-basico-c', 'failed', 0, '2026-12-03T10:00:00.000Z'),
    );
    await open();
    expect(stat(el(), 'Aproveitamento médio')).toBe('50%');
    expect(el().querySelectorAll('.trend__col').length).toBe(3);
    expect(text(el().querySelector('.mini-stats'))).toContain('Tentativas');
  });

  it('should demonstrate a competency only when all its evidence is completed', async () => {
    const { el, open, progress } = await setup();
    const exercise = (id: string) => ({ id, courseSlug: 'html-basico' });
    const answer = { type: 'multiple-choice', optionId: 'a' } as const;
    // Competência com dois exercícios de evidência: um concluído não basta.
    progress.recordAttempt(
      exercise('html-basico-primeiro-documento'),
      answer,
      result('html-basico-primeiro-documento', 'passed', 100, '2026-12-01T10:00:00.000Z'),
    );
    await open();
    const panel = () => text(el().querySelector('[aria-labelledby="competencias-titulo"]'));
    expect(panel()).toContain('0 demonstradas e 1 em andamento');
    progress.recordAttempt(
      exercise('html-basico-estrutura-verdadeiro-ou-falso'),
      answer,
      result(
        'html-basico-estrutura-verdadeiro-ou-falso',
        'passed',
        100,
        '2026-12-01T11:00:00.000Z',
      ),
    );
    await open();
    expect(panel()).toContain('1 demonstrada e 0 em andamento');
    expect(panel()).toContain('HTML Básico');
  });

  it('should switch profiles without mixing progress', async () => {
    const { el, open, progress, stable } = await setup();
    study(progress);
    await open();
    const first = progress.activeProfile()!.id;
    progress.createProfile('Bia');
    await stable();
    expect(text(el().querySelector('h1'))).toBe('Boa tarde, Bia');
    expect(stat(el(), 'Cursos iniciados')).toBe('0');
    expect(el().querySelectorAll('.timeline__item').length).toBe(0);
    progress.selectProfile(first);
    await stable();
    expect(stat(el(), 'Cursos iniciados')).toBe('2');
    const select = el().querySelector<HTMLSelectElement>('#perfil-local')!;
    expect(select.selectedOptions[0].textContent?.trim()).toBe('Meu perfil');
  });

  it('should keep the data after a reload of the page', async () => {
    let ctx = await setup();
    study(ctx.progress);
    TestBed.resetTestingModule();
    ctx = await setup();
    await ctx.open();
    expect(stat(ctx.el(), 'Cursos iniciados')).toBe('2');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
    expect(html.slug).toBe('html-basico');
  });
});
