import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { COURSE_RECORDS } from '../../../../core/data/courses.data';
import { toCourse } from '../../../../core/services/course.service';
import { ModuleList } from './module-list';

describe('ModuleList (acordeão)', () => {
  const course = toCourse(COURSE_RECORDS[3]);

  async function setup(modules = course.modules) {
    const fixture = TestBed.createComponent(ModuleList);
    fixture.componentRef.setInput('modules', modules);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const triggers = () => Array.from(el.querySelectorAll<HTMLButtonElement>('.module__trigger'));
    const panel = (b: HTMLButtonElement) =>
      el.querySelector<HTMLElement>(`#${b.getAttribute('aria-controls')}`)!;
    return { fixture, el, triggers, panel };
  }

  it('should list modules in order with lesson count', async () => {
    const { el } = await setup();
    const items = el.querySelectorAll('.module');
    expect(items).toHaveLength(course.modules.length);
    course.modules.forEach((m, i) => {
      expect(items[i].querySelector('.module__eyebrow')?.textContent).toContain(`Módulo ${i + 1}`);
      expect(items[i].querySelector('.module__title')?.textContent).toContain(m.title);
      expect(items[i].querySelector('.module__count')?.textContent).toContain(
        `${m.lessons.length} aulas`,
      );
      expect(items[i].querySelectorAll('.lesson')).toHaveLength(m.lessons.length);
    });
  });

  it('should open only the first module initially, with valid ARIA links', async () => {
    const { triggers, panel } = await setup();
    triggers().forEach((button, i) => {
      expect(button.getAttribute('aria-expanded')).toBe(String(i === 0));
      const region = panel(button);
      expect(region.getAttribute('role')).toBe('region');
      expect(region.getAttribute('aria-labelledby')).toBe(button.id);
      expect(region.hidden).toBe(i !== 0);
    });
  });

  it('should expand and collapse a module', async () => {
    const { fixture, triggers, panel } = await setup();
    const second = triggers()[1];
    second.click();
    await fixture.whenStable();
    expect(second.getAttribute('aria-expanded')).toBe('true');
    expect(panel(second).hidden).toBe(false);
    second.click();
    await fixture.whenStable();
    expect(second.getAttribute('aria-expanded')).toBe('false');
    expect(panel(second).hidden).toBe(true);
  });

  it('should expand and collapse all modules', async () => {
    const { fixture, el, triggers } = await setup();
    const toggleAll = el.querySelector<HTMLButtonElement>('.module-list__toggle-all')!;
    expect(toggleAll.textContent).toContain('Expandir todos');
    toggleAll.click();
    await fixture.whenStable();
    expect(triggers().every((b) => b.getAttribute('aria-expanded') === 'true')).toBe(true);
    expect(toggleAll.textContent).toContain('Recolher todos');
    toggleAll.click();
    await fixture.whenStable();
    expect(triggers().every((b) => b.getAttribute('aria-expanded') === 'false')).toBe(true);
  });

  it('should identify lessons by module and position', async () => {
    const { el } = await setup();
    const codes = Array.from(
      el.querySelectorAll('.module')[0].querySelectorAll('.lesson__code'),
    ).map((c) => c.textContent?.replace('Aula', '').trim());
    expect(codes).toEqual(course.modules[0].lessons.map((_, i) => `1.${i + 1}`));
  });

  it('should reset to the first module when the course changes', async () => {
    const { fixture, triggers } = await setup();
    triggers()[2].click();
    await fixture.whenStable();
    const next = toCourse(COURSE_RECORDS[4]).modules;
    fixture.componentRef.setInput('modules', next);
    await fixture.whenStable();
    expect(triggers().map((b) => b.getAttribute('aria-expanded'))).toEqual([
      'true',
      ...next.slice(1).map(() => 'false'),
    ]);
  });

  it('should link only the lessons that already have content', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ModuleList);
    const first = course.modules[0].lessons[0];
    fixture.componentRef.setInput('modules', course.modules);
    fixture.componentRef.setInput('courseSlug', course.slug);
    fixture.componentRef.setInput('available', new Set([first.slug]));
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const links = el.querySelectorAll<HTMLAnchorElement>('a.lesson__link');
    expect(links).toHaveLength(1);
    expect(links[0].textContent?.trim()).toBe(first.title);
    expect(links[0].getAttribute('href')).toBe(`/aprender/${course.slug}/modulo-1/aula-1`);
  });

  it('should not link lessons when availability is unknown', async () => {
    const { el } = await setup();
    expect(el.querySelector('a.lesson__link')).toBeNull();
  });
});
