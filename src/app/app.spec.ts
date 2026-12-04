import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render header, main content and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).not.toBeNull();
    expect(el.querySelector('main#conteudo')).not.toBeNull();
    expect(el.querySelector('app-footer')?.textContent).toContain('Todos os direitos reservados');
  });

  it('should hide the site header and footer in the learning area', async () => {
    const fixture = TestBed.createComponent(App);
    const el = fixture.nativeElement as HTMLElement;
    await TestBed.inject(Router).navigateByUrl('/aprender/html-basico/modulo-1/aula-1');
    await fixture.whenStable();
    expect(el.querySelector('app-header')).toBeNull();
    expect(el.querySelector('app-footer')).toBeNull();
    expect(el.querySelector('main#conteudo app-lesson-page')).not.toBeNull();
    expect(el.querySelector('.skip-link, a[href="#conteudo"]')).not.toBeNull();

    await TestBed.inject(Router).navigateByUrl('/cursos');
    await fixture.whenStable();
    expect(el.querySelector('app-header')).not.toBeNull();
    expect(el.querySelector('app-footer')).not.toBeNull();
  });
});
