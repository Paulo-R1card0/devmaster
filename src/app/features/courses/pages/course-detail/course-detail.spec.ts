import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { COURSE_RECORDS } from '../../../../core/data/courses.data';
import {
  PARTIAL_COURSE,
  PARTIAL_PUBLICATION,
} from '../../../../core/data/lessons/partial-publication.testing';
import { CourseDetail } from './course-detail';

describe('CourseDetail page', () => {
  // Visitante sem progresso salvo (outros arquivos de teste usam o mesmo LocalStorage).
  beforeEach(() => localStorage.clear());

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

  const text = (el: Element | null | undefined) =>
    el?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  it('should render course overview, objectives and modules', async () => {
    const { el } = await setup('/cursos/css-intermediario');
    expect(el.querySelector('h1')?.textContent).toContain('CSS Intermediário');
    expect(el.querySelector('.detail-hero__facts')?.textContent).toContain('Intermediário');
    expect(el.querySelectorAll('#objetivos .check-list li').length).toBeGreaterThanOrEqual(4);
    // Módulos 1 a 4 da ementa + módulo 5 (componentes e manutenção), na Etapa 10.
    expect(el.querySelectorAll('.module')).toHaveLength(5);
    expect(el.querySelector('.module')?.textContent).toContain('Flexbox');
  });

  it.each(COURSE_RECORDS.map((r) => [r.slug, r] as const))(
    'should render the specific curriculum of %s',
    async (slug, record) => {
      const { el } = await setup(`/cursos/${slug}`);
      expect(text(el.querySelector('h1'))).toBe(record.title);
      expect(text(el.querySelector('.detail-hero__badge'))).not.toBe('');
      expect(text(el.querySelector('.detail-hero__description'))).toBe(record.description);
      const modules = el.querySelectorAll('.module');
      expect(modules).toHaveLength(record.modules.length);
      expect(text(modules[0].querySelector('.module__title'))).toContain(record.modules[0].title);
      const firstLessons = Array.from(modules[0].querySelectorAll('.lesson__title')).map(text);
      expect(firstLessons).toEqual(record.modules[0].lessons);
    },
  );

  it('should render every section of the page', async () => {
    const { el } = await setup('/cursos/html-basico');
    for (const id of [
      'sobre',
      'objetivos',
      'pre-requisitos',
      'publico-alvo',
      'metodologia',
      'conteudo-programatico',
      'projetos',
    ]) {
      expect(el.querySelector(`#${id} h2`), id).not.toBeNull();
    }
    expect(el.querySelectorAll('#metodologia .method__step')).toHaveLength(5);
    expect(el.querySelectorAll('#projetos .project').length).toBeGreaterThanOrEqual(2);
  });

  it('should state that every lesson is available in a fully published course', async () => {
    const { harness, el } = await setup('/cursos/css-avancado');
    await harness.fixture.whenStable();
    const notice = text(el.querySelector('#metodologia .notice'));
    expect(notice).toContain('Todas as 23 aulas deste curso estão disponíveis');
    expect(notice).not.toContain('em preparação');
  });

  it('should count available lessons in a partially published course', async () => {
    TestBed.configureTestingModule({ providers: [PARTIAL_PUBLICATION] });
    const { harness, el } = await setup(`/cursos/${PARTIAL_COURSE}`);
    await harness.fixture.whenStable();
    const notice = text(el.querySelector('#metodologia .notice'));
    expect(notice).toContain('5 de 24 aulas deste curso já estão disponíveis');
    expect(notice).toContain('em preparação');
  });

  it('should link previous and next levels of the same technology', async () => {
    const { el } = await setup('/cursos/css-intermediario');
    const prerequisiteLinks = Array.from(
      el.querySelectorAll<HTMLAnchorElement>('#pre-requisitos a'),
    );
    expect(prerequisiteLinks.map((a) => a.getAttribute('href'))).toContain('/cursos/css-basico');
    const nextStep = el.querySelector<HTMLAnchorElement>('.aside-card__item a');
    expect(text(nextStep)).toBe('CSS Avançado');
    expect(nextStep?.getAttribute('href')).toBe('/cursos/css-avancado');
    expect(el.querySelectorAll('.detail-related .course-card__title')).toHaveLength(2);
  });

  it('should indicate when there is no prerequisite', async () => {
    const { el } = await setup('/cursos/html-basico');
    expect(text(el.querySelector('#pre-requisitos'))).toContain(
      'Nenhum conhecimento prévio de programação é necessário.',
    );
    expect(el.querySelector('#pre-requisitos a')).toBeNull();
  });

  it('should require prior knowledge in advanced courses', async () => {
    const { el } = await setup('/cursos/javascript-avancado');
    expect(text(el.querySelector('#pre-requisitos'))).not.toContain('Nenhum conhecimento');
    expect(el.querySelector('#pre-requisitos a')?.getAttribute('href')).toBe(
      '/cursos/javascript-intermediario',
    );
  });

  it('should point "Começar a estudar" to the learning area of the course', async () => {
    const { el } = await setup('/cursos/javascript-basico');
    const starts = Array.from(el.querySelectorAll<HTMLAnchorElement>('a')).filter((a) =>
      text(a).startsWith('Começar a estudar'),
    );
    expect(starts.length).toBe(2);
    starts.forEach((a) => expect(a.getAttribute('href')).toBe('/aprender/javascript-basico'));
  });

  it('should offer navigation back to the catalog', async () => {
    const { el } = await setup('/cursos/css-basico');
    const hrefs = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(el.querySelector('.breadcrumb a[href="/cursos"]')).not.toBeNull();
    expect(hrefs.filter((h) => h === '/cursos').length).toBeGreaterThanOrEqual(2);
  });

  it('should not show progress or completion status', async () => {
    const { el } = await setup('/cursos/html-intermediario');
    expect(el.textContent).not.toMatch(/concluíd|progresso|\d+\s?%/i);
  });

  it('should update when navigating to another course', async () => {
    const { harness, el } = await setup('/cursos/javascript-basico');
    await harness.navigateByUrl('/cursos/javascript-avancado');
    expect(el.querySelector('h1')?.textContent).toContain('JavaScript Avançado');
  });

  it('should not repeat element ids on the page', async () => {
    const { el } = await setup('/cursos/html-avancado');
    const ids = Array.from(el.querySelectorAll('[id]')).map((e) => e.id);
    expect(ids).not.toContain('conteudo');
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should show a not found message for unknown courses', async () => {
    const { el } = await setup('/cursos/curso-inexistente');
    expect(el.querySelector('h1')?.textContent).toContain('Curso não encontrado');
    expect(el.querySelector('a.btn')?.getAttribute('href')).toBe('/cursos');
  });
});
