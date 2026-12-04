import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Header } from './header';

describe('Header', () => {
  async function setup() {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('should render the main navigation links', async () => {
    const { el } = await setup();
    const labels = Array.from(el.querySelectorAll('.header__link')).map((a) =>
      a.textContent?.trim(),
    );
    expect(labels).toEqual(['Início', 'Cursos', 'Trilhas', 'Sobre']);
  });

  it('should open and close the mobile menu', async () => {
    const { fixture, el } = await setup();
    const toggle = el.querySelector<HTMLButtonElement>('.header__toggle')!;

    expect(el.querySelector('#menu-mobile')).toBeNull();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    await fixture.whenStable();
    expect(el.querySelector('#menu-mobile')).not.toBeNull();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Fechar menu');

    toggle.click();
    await fixture.whenStable();
    expect(el.querySelector('#menu-mobile')).toBeNull();
  });

  it('should close the mobile menu with Escape', async () => {
    const { fixture, el } = await setup();
    el.querySelector<HTMLButtonElement>('.header__toggle')!.click();
    await fixture.whenStable();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(el.querySelector('#menu-mobile')).toBeNull();
  });

  it('should highlight Cursos on catalog and course pages', async () => {
    const { fixture, el } = await setup();
    const router = TestBed.inject(Router);
    router.resetConfig([{ path: '**', children: [] }]);
    const active = () => el.querySelector('.header__link--active')?.textContent?.trim();

    expect(active()).toBe('Início');
    await router.navigateByUrl('/cursos/html-basico');
    await fixture.whenStable();
    expect(active()).toBe('Cursos');
    expect(el.querySelector('.header__link--active')?.getAttribute('aria-current')).toBe('page');
  });

  it('should close the mobile menu when a link is clicked', async () => {
    const { fixture, el } = await setup();
    el.querySelector<HTMLButtonElement>('.header__toggle')!.click();
    await fixture.whenStable();

    el.querySelector<HTMLAnchorElement>('.mobile-menu__link')!.click();
    await fixture.whenStable();
    expect(el.querySelector('#menu-mobile')).toBeNull();
  });
});
