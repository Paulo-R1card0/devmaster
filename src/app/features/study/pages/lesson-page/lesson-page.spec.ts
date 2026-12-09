import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../../app.routes';
import { PARTIAL_PUBLICATION } from '../../../../core/data/lessons/partial-publication.testing';
import { COURSE_RECORDS as RECORDS } from '../../../../core/data/courses.data';
import { toCourse } from '../../../../core/services/course.service';

const COURSE_RECORDS = RECORDS.map(toCourse);

describe('LessonPage (ambiente de aprendizagem)', () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  async function setup(url: string) {
    TestBed.configureTestingModule({
      // HTML Avançado com apenas o módulo 1 publicado, para testar aulas em preparação.
      providers: [provideRouter(routes, withComponentInputBinding()), PARTIAL_PUBLICATION],
    });
    const harness = await RouterTestingHarness.create();
    await go(harness, url);
    return {
      harness,
      router: TestBed.inject(Router),
      el: () => harness.routeNativeElement as HTMLElement,
    };
  }

  async function go(harness: RouterTestingHarness, url: string) {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
  }

  async function settle(harness: RouterTestingHarness) {
    await harness.fixture.whenStable();
  }

  const text = (el: Element | null | undefined) =>
    el?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  // O jsdom não implementa `inert`; o Angular define a propriedade, refletida em atributo nos navegadores.
  const isInert = (node: Element | null) =>
    !!node &&
    ((node as HTMLElement & { inert?: boolean }).inert === true || node.hasAttribute('inert'));

  function mockViewport(desktop: boolean) {
    window.matchMedia = ((query: string) => ({
      matches: desktop,
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    })) as unknown as typeof window.matchMedia;
  }

  describe('abrir aulas', () => {
    it('should open a lesson with header, curriculum, content and navigation', async () => {
      const { el } = await setup('/aprender/html-basico/modulo-1/aula-1');
      const h1 = text(el().querySelector('h1'));
      expect(h1).toContain('Aula 1.1');
      expect(text(el().querySelector('.study-header__course-title'))).toBe('HTML Básico');
      expect(text(el().querySelector('.study-header__level'))).not.toBe('');
      expect(el().querySelector('.study-header__back')?.getAttribute('href')).toBe(
        '/cursos/html-basico',
      );
      expect(el().querySelector('aside#curriculo app-study-sidebar')).not.toBeNull();
      expect(el().querySelector('app-lesson-content #objetivos-aula')).not.toBeNull();
      expect(el().querySelector('#erros-comuns')).not.toBeNull();
      expect(el().querySelector('#resumo')).not.toBeNull();
      expect(el().querySelector('#referencias')).not.toBeNull();
      expect(el().querySelector('app-code-block')).not.toBeNull();
      expect(el().querySelector('.pager')).not.toBeNull();
    });

    it.each(COURSE_RECORDS.map((r) => [r.slug, r] as const))(
      'should open the first lesson of %s with content',
      async (slug, record) => {
        const { el } = await setup(`/aprender/${slug}/modulo-1/aula-1`);
        expect(text(el().querySelector('h1'))).toContain(record.modules[0].lessons[0].title);
        expect(el().querySelector('app-lesson-content')).not.toBeNull();
        expect(el().querySelector('.lesson-pending')).toBeNull();
      },
    );

    it('should set the document title from the lesson', async () => {
      await setup('/aprender/css-basico/modulo-1/aula-2');
      expect(TestBed.inject(Title).getTitle()).toMatch(
        /^Aula 1\.2: .+ \| CSS Básico \| DevMaster$/,
      );
    });
  });

  describe('URL direta e atualização', () => {
    it('should open the same lesson when accessing or reloading the URL directly', async () => {
      const url = '/aprender/javascript-basico/modulo-1/aula-3';
      const first = await setup(url);
      const title = text(first.el().querySelector('h1'));
      expect(title).toContain('Aula 1.3');

      // Atualizar a página = nova aplicação com a mesma URL.
      TestBed.resetTestingModule();
      const reloaded = await setup(url);
      expect(text(reloaded.el().querySelector('h1'))).toBe(title);
      expect(reloaded.router.url).toBe(url);
    });

    it('should redirect /aprender/:curso to the first lesson', async () => {
      const { router, el } = await setup('/aprender/css-avancado');
      expect(router.url).toBe('/aprender/css-avancado/modulo-1/aula-1');
      expect(text(el().querySelector('h1'))).toContain('Aula 1.1');
    });

    it('should redirect the old /estudar/:curso address', async () => {
      const { router } = await setup('/estudar/html-avancado');
      expect(router.url).toBe('/aprender/html-avancado/modulo-1/aula-1');
    });
  });

  describe('aula anterior e próxima aula', () => {
    it('should disable "Aula anterior" on the first lesson', async () => {
      const { el } = await setup('/aprender/html-basico/modulo-1/aula-1');
      const prev = el().querySelector('.pager__link--prev')!;
      expect(prev.tagName).toBe('SPAN');
      expect(prev.getAttribute('aria-disabled')).toBe('true');
      expect(text(prev)).toContain('primeira aula');
      expect(text(el().querySelector('.pager__position'))).toMatch(/^Aula 1 de \d+/);
    });

    it('should navigate with "Próxima aula" and "Aula anterior"', async () => {
      const { harness, router, el } = await setup('/aprender/html-basico/modulo-1/aula-1');
      el().querySelector<HTMLAnchorElement>('.pager__link--next')!.click();
      await settle(harness);
      expect(router.url).toBe('/aprender/html-basico/modulo-1/aula-2');
      expect(text(el().querySelector('h1'))).toContain('Aula 1.2');
      expect(text(el().querySelector('.pager__position'))).toMatch(/^Aula 2 de/);

      el().querySelector<HTMLAnchorElement>('.pager__link--prev')!.click();
      await settle(harness);
      expect(router.url).toBe('/aprender/html-basico/modulo-1/aula-1');
    });

    it('should cross from the last lesson of a module to the next module', async () => {
      const record = COURSE_RECORDS.find((r) => r.slug === 'css-basico')!;
      const last = record.modules[0].lessons.length;
      const { harness, router, el } = await setup(`/aprender/css-basico/modulo-1/aula-${last}`);
      const next = el().querySelector<HTMLAnchorElement>('.pager__link--next')!;
      expect(text(next)).toContain('2.1');
      expect(text(next)).not.toContain('Em preparação');
      next.click();
      await settle(harness);
      expect(router.url).toBe('/aprender/css-basico/modulo-2/aula-1');
      expect(text(el().querySelector('.pager__link--prev'))).toContain(`1.${last}`);
    });

    it('should disable "Próxima aula" on the last lesson of the course', async () => {
      const record = COURSE_RECORDS.find((r) => r.slug === 'javascript-avancado')!;
      const m = record.modules.length;
      const l = record.modules[m - 1].lessons.length;
      const { el } = await setup(`/aprender/javascript-avancado/modulo-${m}/aula-${l}`);
      const next = el().querySelector('.pager__link--next')!;
      expect(next.tagName).toBe('SPAN');
      expect(next.getAttribute('aria-disabled')).toBe('true');
      expect(text(next)).toContain('última aula');
      const total = record.modules.reduce((n, mod) => n + mod.lessons.length, 0);
      expect(text(el().querySelector('.pager__position'))).toContain(`Aula ${total} de ${total}`);
      expect(el().querySelectorAll('.study-header__nav a')).toHaveLength(1);
    });

    it('should offer compact navigation in the header', async () => {
      const { el } = await setup('/aprender/html-basico/modulo-1/aula-2');
      const links = Array.from(el().querySelectorAll('.study-header__nav a'));
      expect(links.map((a) => a.getAttribute('aria-label'))).toEqual([
        expect.stringMatching(/^Aula anterior: 1\.1 /),
        expect.stringMatching(/^Próxima aula: 1\.3 /),
      ]);
    });
  });

  describe('aulas sem conteúdo', () => {
    it('should present lessons in preparation honestly', async () => {
      const { harness, router, el } = await setup('/aprender/html-avancado/modulo-2/aula-1');
      expect(text(el().querySelector('h1'))).toContain('Aula 2.1');
      expect(el().querySelector('app-lesson-content')).toBeNull();
      const pending = el().querySelector('.lesson-pending')!;
      expect(text(pending)).toContain('Conteúdo em preparação');
      expect(pending.querySelectorAll('.lesson-pending__list li').length).toBeGreaterThan(0);
      const back = pending.querySelector<HTMLAnchorElement>('a.btn')!;
      expect(text(back)).toBe('Estudar a partir da aula 1.1');
      back.click();
      await settle(harness);
      expect(router.url).toBe('/aprender/html-avancado/modulo-1/aula-1');
    });
  });

  describe('rotas inválidas', () => {
    it('should handle an unknown course', async () => {
      const { el } = await setup('/aprender/inexistente/modulo-1/aula-1');
      expect(text(el().querySelector('h1'))).toBe('Curso não encontrado');
      expect(el().querySelector('a.btn')?.getAttribute('href')).toBe('/cursos');
      expect(TestBed.inject(Title).getTitle()).toBe('Curso não encontrado | DevMaster');
    });

    it.each([
      ['modulo-99', 'aula-1'],
      ['modulo-1', 'aula-99'],
      ['modulo-x', 'aula-1'],
      ['modulo-1', 'aula-01'],
      ['1', '1'],
    ])('should handle an invalid lesson address (%s/%s)', async (m, l) => {
      const { el } = await setup(`/aprender/html-basico/${m}/${l}`);
      expect(text(el().querySelector('h1'))).toBe('Aula não encontrada');
      const links = Array.from(el().querySelectorAll('.study-status a')).map((a) =>
        a.getAttribute('href'),
      );
      expect(links).toEqual(['/aprender/html-basico', '/cursos/html-basico']);
      expect(el().querySelector('#curriculo')).toBeNull();
    });

    it('should send incomplete or extra segments to the catalog', async () => {
      for (const url of [
        '/aprender/html-basico/modulo-1',
        '/aprender/html-basico/modulo-1/aula-1/extra',
      ]) {
        const { router } = await setup(url);
        expect(router.url, url).toBe('/cursos');
        TestBed.resetTestingModule();
      }
    });
  });

  describe('currículo lateral', () => {
    it('should list every module and highlight the current lesson', async () => {
      const record = COURSE_RECORDS.find((r) => r.slug === 'html-avancado')!;
      const { el } = await setup('/aprender/html-avancado/modulo-1/aula-2');
      const modules = el().querySelectorAll('.sidebar-module');
      expect(modules).toHaveLength(record.modules.length);
      expect(text(modules[0].querySelector('.sidebar-module__count'))).toBe(
        `${record.modules[0].lessons.length} aulas`,
      );
      const current = el().querySelectorAll('.sidebar-lesson.is-current');
      expect(current).toHaveLength(1);
      expect(current[0].getAttribute('aria-current')).toBe('page');
      expect(text(current[0])).toContain('1.2');
      const total = record.modules.reduce((n, m) => n + m.lessons.length, 0);
      expect(text(el().querySelector('.sidebar__summary'))).toBe(
        `${record.modules[0].lessons.length} de ${total} aulas disponíveis`,
      );
      expect(el().querySelectorAll('.sidebar-lesson.is-pending').length).toBe(
        total - record.modules[0].lessons.length,
      );
    });

    it('should expand and collapse modules', async () => {
      const { harness, el } = await setup('/aprender/html-basico/modulo-1/aula-1');
      const first = el().querySelector<HTMLButtonElement>('#curriculo-modulo-1')!;
      const second = el().querySelector<HTMLButtonElement>('#curriculo-modulo-2')!;
      const panel = (b: HTMLButtonElement) =>
        el().querySelector<HTMLElement>(`#${b.getAttribute('aria-controls')}`)!;
      expect(first.getAttribute('aria-expanded')).toBe('true');
      expect(second.getAttribute('aria-expanded')).toBe('false');
      expect(panel(second).hidden).toBe(true);

      second.click();
      await settle(harness);
      expect(second.getAttribute('aria-expanded')).toBe('true');
      expect(panel(second).hidden).toBe(false);

      first.click();
      await settle(harness);
      expect(first.getAttribute('aria-expanded')).toBe('false');
      expect(panel(first).hidden).toBe(true);
    });

    it('should open a lesson selected in the curriculum and expand its module', async () => {
      const { harness, router, el } = await setup('/aprender/html-basico/modulo-1/aula-1');
      el().querySelector<HTMLButtonElement>('#curriculo-modulo-3')!.click();
      await settle(harness);
      el().querySelector<HTMLAnchorElement>('#curriculo-modulo-3-aulas .sidebar-lesson')!.click();
      await settle(harness);
      expect(router.url).toBe('/aprender/html-basico/modulo-3/aula-1');
      expect(text(el().querySelector('.sidebar-lesson.is-current'))).toContain('3.1');
    });

    it('should collapse and reopen the sidebar on desktop', async () => {
      mockViewport(true);
      const { harness, el } = await setup('/aprender/html-basico/modulo-1/aula-1');
      const toggle = el().querySelector<HTMLButtonElement>('#curriculo-botao')!;
      expect(toggle.getAttribute('aria-controls')).toBe('curriculo');
      expect(toggle.getAttribute('aria-expanded')).toBe('true');

      el().querySelector<HTMLButtonElement>('.sidebar__close')!.click();
      await settle(harness);
      expect(el().querySelector('.study')?.classList).toContain('is-collapsed');
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(toggle);

      toggle.click();
      await settle(harness);
      expect(el().querySelector('.study')?.classList).not.toContain('is-collapsed');
      expect(toggle.getAttribute('aria-expanded')).toBe('true');
    });
  });

  describe('responsividade (painel no celular e tablet)', () => {
    it('should use the curriculum as a modal drawer on small screens', async () => {
      mockViewport(false);
      const { harness, el } = await setup('/aprender/html-basico/modulo-1/aula-2');
      const toggle = el().querySelector<HTMLButtonElement>('#curriculo-botao')!;
      const aside = el().querySelector<HTMLElement>('#curriculo')!;
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
      expect(aside.getAttribute('role')).toBe('dialog');
      expect(aside.classList).not.toContain('is-open');

      toggle.click();
      await settle(harness);
      expect(toggle.getAttribute('aria-expanded')).toBe('true');
      expect(aside.classList).toContain('is-open');
      expect(aside.getAttribute('aria-modal')).toBe('true');
      expect(isInert(el().querySelector('.study__main'))).toBe(true);
      expect(isInert(el().querySelector('app-study-header'))).toBe(true);
      expect(el().querySelector('.study__backdrop')).not.toBeNull();
      expect(document.activeElement?.classList).toContain('is-current');

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await settle(harness);
      expect(aside.classList).not.toContain('is-open');
      expect(isInert(el().querySelector('.study__main'))).toBe(false);
      expect(document.activeElement).toBe(toggle);
    });

    it('should close the drawer after choosing a lesson', async () => {
      mockViewport(false);
      const { harness, router, el } = await setup('/aprender/html-basico/modulo-1/aula-1');
      el().querySelector<HTMLButtonElement>('#curriculo-botao')!.click();
      await settle(harness);
      el().querySelectorAll<HTMLAnchorElement>('.sidebar-lesson')[2].click();
      await settle(harness);
      expect(router.url).toBe('/aprender/html-basico/modulo-1/aula-3');
      expect(el().querySelector('#curriculo')?.classList).not.toContain('is-open');
    });
  });
});
