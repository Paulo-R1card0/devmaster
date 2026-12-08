import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';
import { RuntimeResult } from '../../../core/sandbox/sandbox-protocol';
import { SANDBOX_EVALUATOR } from '../../../core/services/evaluation.service';

const LESSON = '/aprender/css-basico/modulo-1/aula-3';
const sandbox = vi.fn<(options: unknown) => Promise<RuntimeResult>>();

describe('Exercícios e laboratório na aula', () => {
  beforeEach(() => {
    localStorage.clear();
    sandbox.mockReset();
  });

  async function setup(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: SANDBOX_EVALUATOR, useValue: sandbox },
      ],
    });
    const harness = await RouterTestingHarness.create();
    await go(harness, url);
    const el = () => harness.routeNativeElement as HTMLElement;
    return { harness, el, router: TestBed.inject(Router), go: (u: string) => go(harness, u) };
  }

  async function go(harness: RouterTestingHarness, url: string) {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
  }

  const text = (node: Element | null | undefined) =>
    node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const click = async (harness: RouterTestingHarness, node: Element | null) => {
    (node as HTMLElement).click();
    await harness.fixture.whenStable();
    await new Promise((r) => setTimeout(r));
    await harness.fixture.whenStable();
  };

  it('should show content, exercises and lab tabs when the lesson has exercises', async () => {
    const { el } = await setup(LESSON);
    const tabs = [...el().querySelectorAll('.lesson-tabs__link')].map(text);
    expect(tabs).toEqual(['Conteúdo', 'Exercícios 1', 'Laboratório']);
    expect(el().querySelector('.lesson-tabs__link.is-active')?.getAttribute('aria-current')).toBe(
      'page',
    );
    expect(el().querySelector('app-lesson-content')).not.toBeNull();
    expect(text(el().querySelector('.practice'))).toContain('Há 1 exercício');
  });

  it('should hide the exercises tab when the lesson has none (never shows nonexistent exercises)', async () => {
    const { el } = await setup('/aprender/css-basico/modulo-1/aula-1');
    const tabs = [...el().querySelectorAll('.lesson-tabs__link')].map(text);
    expect(tabs).toEqual(['Conteúdo', 'Laboratório']);
    expect(el().querySelector('.practice a[href$="/exercicios"]')).toBeNull();
  });

  it('should mark lessons that have exercises in the curriculum', async () => {
    const { el } = await setup(LESSON);
    const items = [...el().querySelectorAll('.sidebar-lesson')].filter((a) =>
      a.querySelector('.sidebar-lesson__exercises'),
    );
    expect(items.length).toBeGreaterThan(0);
  });

  it('should list the lesson exercises and keep the lesson navigation', async () => {
    const { el, harness } = await setup(`${LESSON}/exercicios`);
    expect(TestBed.inject(Title).getTitle()).toMatch(/^Exercícios · Aula 1\.3/);
    expect(el().querySelectorAll('.card').length).toBe(1);
    expect(text(el().querySelector('.card__state'))).toBe('Não iniciado');
    expect(el().querySelector('aside#curriculo app-study-sidebar')).not.toBeNull();
    expect(el().querySelector('.pager')).not.toBeNull();
    await click(harness, el().querySelector('.card__link'));
    expect(TestBed.inject(Router).url).toBe(`${LESSON}/exercicios/css-basico-onde-escrever-o-css`);
  });

  it('should evaluate a multiple choice answer, explain it and allow a retry', async () => {
    const { el, harness } = await setup(`${LESSON}/exercicios/css-basico-onde-escrever-o-css`);
    expect(text(el().querySelector('.ex__title'))).toBe('Onde escrever o CSS de um site');
    await click(harness, el().querySelector('.ex__check'));
    expect(text(el().querySelector('.ex__validation'))).toContain('Escolha uma alternativa');

    const radios = el().querySelectorAll<HTMLInputElement>('.option__input');
    radios[0].click();
    await click(harness, el().querySelector('.ex__check'));
    expect(text(el().querySelector('.feedback__title'))).toContain('Ainda não');
    expect(text(el().querySelector('.criterion__hint'))).toContain('Estilos inline');
    expect(el().querySelector('fieldset')?.disabled).toBe(true);
    expect(el().querySelector('.ex__solution')).toBeNull();

    await click(harness, el().querySelector('.ex__retry'));
    expect(el().querySelector('.feedback')).toBeNull();
    el().querySelectorAll<HTMLInputElement>('.option__input')[2].click();
    await click(harness, el().querySelector('.ex__check'));
    expect(text(el().querySelector('.feedback__title'))).toContain('Correto');
    expect(text(el().querySelector('.feedback__score'))).toContain('tentativa 2');
    expect(el().querySelector('.ex__solution')).not.toBeNull();
  });

  it('should persist progress and the last answer after a reload', async () => {
    const first = await setup(`${LESSON}/exercicios/css-basico-onde-escrever-o-css`);
    first.el().querySelectorAll<HTMLInputElement>('.option__input')[2].click();
    await click(first.harness, first.el().querySelector('.ex__check'));
    expect(Object.keys(localStorage).some((k) => k.startsWith('devmaster.progresso.'))).toBe(true);

    TestBed.resetTestingModule();
    const again = await setup(`${LESSON}/exercicios/css-basico-onde-escrever-o-css`);
    expect(text(again.el().querySelector('.ex__last'))).toContain('Correto');
    expect(again.el().querySelectorAll<HTMLInputElement>('.option__input')[2].checked).toBe(true);
    await again.go(`${LESSON}/exercicios`);
    expect(text(again.el().querySelector('.card__state'))).toContain('Concluído');
    expect(text(again.el().querySelector('.list__summary'))).toContain('1 de 1');
  });

  it('should evaluate code exercises in the sandbox and show criteria feedback', async () => {
    sandbox.mockResolvedValue({
      checks: [
        { id: 'titulo-azul', passed: true },
        { id: 'paragrafo-intacto', passed: false },
      ],
      console: [],
      errors: [],
      timedOut: false,
    });
    const { el, harness } = await setup(
      '/aprender/css-basico/modulo-1/aula-2/exercicios/css-basico-completar-regra',
    );
    const blanks = el().querySelectorAll<HTMLInputElement>('.template__blank');
    expect(blanks.length).toBe(2);
    expect(blanks[0].getAttribute('aria-label')).toBe('Seletor');
    blanks[0].value = '*';
    blanks[0].dispatchEvent(new Event('input'));
    blanks[1].value = 'color';
    blanks[1].dispatchEvent(new Event('input'));
    await click(harness, el().querySelector('.ex__check'));
    const options = sandbox.mock.calls[0][0] as { files: { css: string; html: string } };
    expect(options.files.css).toContain('* {');
    expect(options.files.html).toContain('<h1>');
    expect(text(el().querySelector('.feedback__title'))).toContain('Quase lá');
    expect(text(el().querySelector('.criterion[data-passed="false"]'))).toContain('parágrafo');
    expect(text(el().querySelector('.criterion[data-passed="true"]'))).toContain('título');
  });

  it('should reveal hints one at a time, guide the investigation and suggest a lesson', async () => {
    sandbox.mockResolvedValue({
      checks: [
        { id: 'titulo-azul', passed: false },
        { id: 'paragrafo-intacto', passed: true },
      ],
      console: [],
      errors: [],
      timedOut: false,
    });
    const { el, harness } = await setup(
      '/aprender/css-basico/modulo-1/aula-2/exercicios/css-basico-completar-regra',
    );
    expect(text(el().querySelector('.ex__modality'))).toContain('Preencha as partes');
    expect(el().querySelectorAll('.ex__hints li').length).toBe(0);
    expect(text(el().querySelector('.ex__hints-box h3, .ex__hints-box h4'))).toContain('0 de 2');

    await click(harness, el().querySelector('.ex__hint-btn'));
    expect(el().querySelectorAll('.ex__hints li').length).toBe(1);
    expect(text(el().querySelector('.ex__hint-btn'))).toBe('Pedir a próxima pista');
    await click(harness, el().querySelector('.ex__hint-btn'));
    expect(el().querySelectorAll('.ex__hints li').length).toBe(2);
    expect(el().querySelector('.ex__hint-btn')).toBeNull();

    for (const blank of el().querySelectorAll<HTMLInputElement>('.template__blank')) {
      blank.value = 'p';
      blank.dispatchEvent(new Event('input'));
    }
    await click(harness, el().querySelector('.ex__check'));
    expect(text(el().querySelector('.criterion__investigate'))).toContain('Como investigar');
    const review = el().querySelector<HTMLAnchorElement>('.feedback__review a');
    expect(text(review)).toContain('Aula 1.2');
    expect(review?.getAttribute('href')).toBe('/aprender/css-basico/modulo-1/aula-2');
    expect(el().querySelector('.ex__solution')).toBeNull();
  });

  it('should only send editable files of write-code exercises', async () => {
    sandbox.mockResolvedValue({ checks: [], console: [], errors: [], timedOut: false });
    const { el, harness } = await setup(
      '/aprender/html-avancado/modulo-1/aula-2/exercicios/html-avancado-botao-acessivel',
    );
    expect(el().querySelector('app-code-workspace')).not.toBeNull();
    expect(el().querySelector('.lesson.is-wide')).not.toBeNull();
    await click(harness, el().querySelector('.ex__check'));
    const options = sandbox.mock.calls[0][0] as { files: { javascript: string } };
    expect(options.files.javascript).toContain('function fechar()');
  });

  it('should show a clear message for exercises that do not belong to the lesson', async () => {
    const { el } = await setup(`${LESSON}/exercicios/html-basico-primeiro-documento`);
    expect(text(el().querySelector('.ex__missing'))).toContain('Exercício não encontrado');
  });

  it('should go back from an exercise to the lesson content', async () => {
    const { el, harness, router } = await setup(
      `${LESSON}/exercicios/css-basico-onde-escrever-o-css`,
    );
    await click(harness, el().querySelector('.ex__pager-link--center'));
    expect(router.url).toBe(LESSON);
    expect(el().querySelector('app-lesson-content')).not.toBeNull();
  });

  it('should open the lab and save a draft per lesson', async () => {
    const { el, harness, go } = await setup(`${LESSON}/laboratorio`);
    expect(TestBed.inject(Title).getTitle()).toMatch(/^Laboratório · Aula 1\.3/);
    const area = el().querySelector('textarea') as HTMLTextAreaElement;
    expect(area.value).toContain('Laboratório DevMaster');
    area.value = '<h2>Meu rascunho</h2>';
    area.dispatchEvent(new Event('input'));
    await harness.fixture.whenStable();
    await new Promise((r) => setTimeout(r, 700));
    await harness.fixture.whenStable();
    expect(text(el().querySelector('.lab__save'))).toContain('Rascunho salvo');

    await go(LESSON);
    await go(`${LESSON}/laboratorio`);
    expect((el().querySelector('textarea') as HTMLTextAreaElement).value).toBe(
      '<h2>Meu rascunho</h2>',
    );
    await go('/aprender/css-basico/modulo-1/aula-2/laboratorio');
    expect((el().querySelector('textarea') as HTMLTextAreaElement).value).toContain(
      'Laboratório DevMaster',
    );
  });

  it('should send unknown sub-pages to the catalog', async () => {
    const { router } = await setup(`${LESSON}/laboratorio/extra`);
    expect(router.url).toBe('/cursos');
  });
});
