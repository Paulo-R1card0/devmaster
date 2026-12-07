import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { appConfig } from './app.config';
import { PUBLISHED_LESSONS } from './core/data/lessons/published-lessons';
import { PreferencesService } from './core/preferences/preferences.service';
import { ProgressService } from './core/services/progress.service';
import { ThemeService } from './core/theme/theme.service';
import { CODE_EDITOR_LOADER } from './shared/components/code-editor/code-editor';

const root = () => document.documentElement;

describe('Tema em toda a aplicação (integração)', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    localStorage.clear();
    root().removeAttribute('style');
    root().removeAttribute('data-theme');
    root().removeAttribute('data-motion');
  });

  async function setup() {
    TestBed.configureTestingModule({
      // Configuração real da aplicação (inclui o inicializador do tema).
      providers: [
        ...appConfig.providers,
        { provide: CODE_EDITOR_LOADER, useValue: () => Promise.reject(new Error('sem Monaco')) },
      ],
    });
    const harness = await RouterTestingHarness.create();
    const open = async (url: string) => {
      await harness.navigateByUrl(url);
      harness.fixture.detectChanges();
      await harness.fixture.whenStable();
      await new Promise((r) => setTimeout(r));
      harness.fixture.detectChanges();
      return harness.routeNativeElement as HTMLElement;
    };
    return { harness, open };
  }

  it('should keep the selected theme on every page, including lessons, exercises and lab', async () => {
    const { open } = await setup();
    TestBed.inject(ThemeService).select('monochrome');
    const lesson = '/aprender/html-basico/modulo-1/aula-1';
    const pages = [
      '/',
      '/cursos',
      '/cursos/html-basico',
      '/dashboard',
      '/perfil',
      '/configuracoes',
      lesson,
      `${lesson}/exercicios`,
      `${lesson}/laboratorio`,
    ];
    for (const url of pages) {
      const el = await open(url);
      expect(el, url).toBeTruthy();
      expect(root().getAttribute('data-theme'), url).toBe('monochrome');
      expect(root().style.getPropertyValue('--dm-primary-base'), url).toBe('#ffffff');
    }
    // O progresso continua sendo registrado normalmente.
    expect(
      TestBed.inject(ProgressService).lessonProgress(
        'html-basico',
        PUBLISHED_LESSONS['html-basico'][0],
      ),
    ).toBeTruthy();
  });

  it('should repaint the open page when the profile changes, without reloading', async () => {
    const { open } = await setup();
    const progress = TestBed.inject(ProgressService);
    progress.createProfile('Ana');
    TestBed.inject(PreferencesService).update({ theme: 'monochrome' });
    const ana = progress.activeProfile()!.id;
    progress.createProfile('Bia');
    const el = await open('/dashboard');
    expect(root().getAttribute('data-theme')).toBe('devmaster-blue');
    expect(el.querySelector('h1')?.textContent).toContain('Bia');
    progress.selectProfile(ana);
    await open('/dashboard');
    expect(root().getAttribute('data-theme')).toBe('monochrome');
    expect(el.querySelector('h1')?.textContent).toContain('Ana');
  });

  it('should link the dashboard to the profile and settings pages', async () => {
    const { open } = await setup();
    TestBed.inject(ProgressService).createProfile('Ana');
    const el = await open('/dashboard');
    const hrefs = [...el.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/perfil');
    expect(hrefs).toContain('/configuracoes');
  });
});
