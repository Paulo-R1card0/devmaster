import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProgressService } from '../../core/services/progress.service';
import { Header } from '../header/header';

describe('Navegação da área do aluno', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  async function setup() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('should open the student menu with dashboard, profile and settings', async () => {
    const { fixture, el } = await setup();
    const button = el.querySelector<HTMLButtonElement>('.menu__button')!;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.textContent).toContain('Minha área');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    const links = [...el.querySelectorAll<HTMLAnchorElement>('#menu-aluno .menu__link')];
    expect(links.map((a) => [a.textContent?.trim(), a.getAttribute('href')])).toEqual([
      ['Meu painel', '/dashboard'],
      ['Meu perfil', '/perfil'],
      ['Configurações', '/configuracoes'],
    ]);
    expect(el.querySelector('.menu__who')?.textContent).toContain('Nenhum perfil criado ainda');
  });

  it('should close with Escape and return focus to the button', async () => {
    const { fixture, el } = await setup();
    const button = el.querySelector<HTMLButtonElement>('.menu__button')!;
    button.click();
    await fixture.whenStable();
    el.querySelector('#menu-aluno .menu__link')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    await fixture.whenStable();
    expect(el.querySelector('#menu-aluno')).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it('should show the active profile in the menu', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(ProgressService).createProfile('Ana Souza');
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.menu__button app-avatar')?.textContent?.trim()).toBe('AS');
    el.querySelector<HTMLButtonElement>('.menu__button')!.click();
    await fixture.whenStable();
    expect(el.querySelector('.menu__name')?.textContent?.trim()).toBe('Ana Souza');
  });

  it('should list the student links in the mobile menu', async () => {
    const { fixture, el } = await setup();
    el.querySelector<HTMLButtonElement>('.header__toggle')!.click();
    await fixture.whenStable();
    const links = [...el.querySelectorAll('.mobile-menu__link--student')].map((a) =>
      a.textContent?.trim(),
    );
    expect(links).toEqual(['Meu painel', 'Meu perfil', 'Configurações']);
  });
});
