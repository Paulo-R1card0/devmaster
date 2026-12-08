import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, throwError } from 'rxjs';
import { CourseService } from '../../../../core/services/course.service';
import { Catalog } from './catalog';

describe('Catalog page', () => {
  async function setup(url = '/cursos', providers: unknown[] = []) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'cursos', component: Catalog }]),
        ...(providers as never[]),
      ],
    });
    const harness = await RouterTestingHarness.create(url);
    const el = harness.routeNativeElement as HTMLElement;
    const stable = () => harness.fixture.whenStable();
    const titles = () =>
      Array.from(el.querySelectorAll('.course-card__title')).map((h) => h.textContent?.trim());
    const chip = (label: string) =>
      Array.from(el.querySelectorAll<HTMLButtonElement>('.chip')).find(
        (b) => b.textContent?.trim() === label,
      )!;
    const type = async (value: string) => {
      const input = el.querySelector<HTMLInputElement>('#busca-cursos')!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
      await stable();
    };
    return { harness, el, stable, titles, chip, type, router: TestBed.inject(Router) };
  }

  it('should render header, course count and all 9 courses', async () => {
    const { el, titles } = await setup();
    expect(el.querySelector('h1')?.textContent).toContain('Explore nossos cursos');
    expect(el.querySelector('.catalog-hero__facts')?.textContent).toContain('9 cursos disponíveis');
    expect(titles()).toHaveLength(9);
    expect(el.querySelector('.catalog__status')).toBeNull();
  });

  it('should filter as the user types and clear the search', async () => {
    const { el, titles, type, stable } = await setup();
    await type('flexbox');
    // O CSS Básico apresenta o Flexbox no módulo 5; o Intermediário o aprofunda.
    expect(titles()).toEqual(['CSS Básico', 'CSS Intermediário']);
    expect(el.querySelector('.catalog__count')?.textContent).toContain('2 de 9 cursos encontrados');

    el.querySelector<HTMLButtonElement>('.filters__clear')!.click();
    await stable();
    expect(titles()).toHaveLength(9);
    expect(el.querySelector<HTMLInputElement>('#busca-cursos')!.value).toBe('');
  });

  it('should filter by technology and sync it to the URL', async () => {
    const { titles, chip, stable, router } = await setup();
    chip('HTML').click();
    await stable();
    expect(titles()).toEqual(['HTML Básico', 'HTML Intermediário', 'HTML Avançado']);
    expect(chip('HTML').getAttribute('aria-pressed')).toBe('true');
    expect(router.url).toBe('/cursos?tecnologia=html');
  });

  it('should filter by level', async () => {
    const { titles, chip, stable } = await setup();
    chip('Avançado').click();
    await stable();
    expect(titles()).toEqual(['HTML Avançado', 'CSS Avançado', 'JavaScript Avançado']);
  });

  it('should combine technology, level and search, showing active filters', async () => {
    const { el, titles, chip, type, stable } = await setup();
    chip('JavaScript').click();
    chip('Intermediário').click();
    await stable();
    expect(titles()).toEqual(['JavaScript Intermediário']);

    await type('dom');
    expect(titles()).toEqual(['JavaScript Intermediário']);
    const active = Array.from(el.querySelectorAll('.active-filter')).map((b) =>
      b.textContent?.trim(),
    );
    expect(active).toEqual(['“dom”', 'JavaScript', 'Intermediário']);
  });

  it('should remove a single active filter', async () => {
    const { el, titles, chip, stable } = await setup();
    chip('CSS').click();
    chip('Básico').click();
    await stable();
    el.querySelector<HTMLButtonElement>('[aria-label="Remover filtro Básico"]')!.click();
    await stable();
    expect(titles()).toEqual(['CSS Básico', 'CSS Intermediário', 'CSS Avançado']);
  });

  it('should sort alphabetically and by level', async () => {
    const { el, titles, stable } = await setup();
    const select = el.querySelector<HTMLSelectElement>('#ordenacao-cursos')!;
    expect(Array.from(select.options).map((o) => o.textContent?.trim())).toEqual([
      'Nível de dificuldade',
      'Ordem alfabética',
    ]);
    expect(titles().slice(0, 3)).toEqual(['HTML Básico', 'CSS Básico', 'JavaScript Básico']);

    select.value = 'alfabetica';
    select.dispatchEvent(new Event('change'));
    await stable();
    expect(titles().slice(0, 3)).toEqual(['CSS Avançado', 'CSS Básico', 'CSS Intermediário']);
  });

  it('should show the empty state and clear all filters from it', async () => {
    const { el, titles, chip, type, stable, router } = await setup();
    chip('HTML').click();
    await type('promises');
    expect(titles()).toEqual([]);
    expect(el.querySelector('.catalog__empty')?.textContent).toContain('Nenhum curso encontrado');
    expect(el.querySelector('.catalog__empty')?.textContent).toContain('“promises”');

    el.querySelector<HTMLButtonElement>('.catalog__empty .btn')!.click();
    await stable();
    expect(titles()).toHaveLength(9);
    expect(el.querySelector('.active-filter')).toBeNull();
    expect(router.url).toBe('/cursos');
  });

  it('should apply filters from the URL and ignore invalid values', async () => {
    const { titles, chip } = await setup('/cursos?tecnologia=css&nivel=avancado');
    expect(titles()).toEqual(['CSS Avançado']);
    expect(chip('CSS').getAttribute('aria-pressed')).toBe('true');

    TestBed.resetTestingModule();
    const invalid = await setup('/cursos?tecnologia=python');
    expect(invalid.titles()).toHaveLength(9);
    // A correção da URL é uma segunda navegação, disparada após a primeira.
    await invalid.stable();
    expect(invalid.router.url).toBe('/cursos');
  });

  it('should show an error message when courses cannot be loaded', async () => {
    const failing = { getCourses: (): Observable<never> => throwError(() => new Error('offline')) };
    const { el } = await setup('/cursos', [{ provide: CourseService, useValue: failing }]);
    expect(el.querySelector('[role="alert"]')?.textContent).toContain(
      'Não foi possível carregar os cursos',
    );
  });
});
