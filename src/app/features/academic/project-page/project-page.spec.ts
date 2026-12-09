import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';
import { BASIC_PROJECT_BRIEFS } from '../../../core/data/academic/basic-projects';
import { ProgressService } from '../../../core/services/progress.service';

const URL = '/cursos/html-basico/projetos/pagina-pessoal';
const CRITERIA = BASIC_PROJECT_BRIEFS['pagina-pessoal'].criteria.length;

describe('Página de projeto', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  async function setup(url: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    const harness = await RouterTestingHarness.create();
    const el = () => harness.routeNativeElement as HTMLElement;
    const stable = async () => {
      harness.fixture.detectChanges();
      await harness.fixture.whenStable();
      await new Promise((r) => setTimeout(r));
      harness.fixture.detectChanges();
    };
    const open = async (u: string) => {
      await harness.navigateByUrl(u);
      await stable();
    };
    await open(url);
    return { harness, el, stable, open };
  }

  const text = (node: Element | null | undefined) =>
    node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const headings = (root: HTMLElement) => [...root.querySelectorAll('h2')].map(text);

  it('should present every part of the brief', async () => {
    const { el } = await setup(URL);
    expect(TestBed.inject(Title).getTitle()).toBe('Projeto: Página pessoal | DevMaster');
    expect(text(el().querySelector('h1'))).toBe('Página pessoal');
    expect(text(el().querySelector('.head__eyebrow'))).toBe('Projeto guiado');
    expect(headings(el())).toEqual([
      'Seu andamento',
      'Contextualização',
      'Competências necessárias',
      'Pré-requisitos',
      'Requisitos funcionais',
      'Requisitos técnicos',
      'Etapas de desenvolvimento',
      'Entregáveis',
      'Critérios de avaliação',
      'Rubrica',
      'Desafios adicionais',
    ]);
    expect(text(el())).toContain('Problema a resolver');
    expect(el().querySelectorAll('.step').length).toBeGreaterThanOrEqual(4);
    expect(el().querySelector('table.rubric')).not.toBeNull();
    // Pré-requisitos publicados levam à aula.
    const prereq = el().querySelector<HTMLAnchorElement>(
      'a[href="/aprender/html-basico/modulo-3/aula-3"]',
    );
    expect(text(prereq)).toContain('Aula 3.3');
    // Sem nota: nenhum número de pontuação é exibido.
    expect(text(el())).toContain('Nenhuma nota é atribuída automaticamente');
    expect(
      el().querySelectorAll<HTMLInputElement>('.criteria__check')[0].matches(':disabled'),
    ).toBe(true);
  });

  it('should track start, delivery, criteria and completion in the local progress', async () => {
    const { el, stable, open } = await setup(URL);
    (el().querySelector('.status__start') as HTMLButtonElement).click();
    await stable();
    expect(text(el().querySelector('.badge'))).toBe('Iniciado');

    const form = el().querySelector('form.delivery') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await stable();
    expect(text(el().querySelector('.field__error'))).toContain('Informe onde está');
    expect(text(el().querySelector('.badge'))).toBe('Iniciado');

    const area = el().querySelector('textarea') as HTMLTextAreaElement;
    area.value = 'https://github.com/aluno/pagina-pessoal';
    area.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await stable();
    expect(text(el().querySelector('.badge'))).toBe('Entrega registrada');

    const done = () => el().querySelector<HTMLButtonElement>('.criteria ~ .btn--primary')!;
    expect(done().disabled).toBe(true);
    const checks = el().querySelectorAll<HTMLInputElement>('.criteria__check');
    expect(checks.length).toBe(CRITERIA);
    for (const check of checks) check.click();
    await stable();
    expect(text(el().querySelector('.criteria__count'))).toBe(
      `${CRITERIA} de ${CRITERIA} critérios conferidos`,
    );
    done().click();
    await stable();
    expect(text(el().querySelector('.badge'))).toBe('Concluído');
    expect(
      TestBed.inject(ProgressService).projectProgress('html-basico', 'pagina-pessoal')?.delivery,
    ).toBe('https://github.com/aluno/pagina-pessoal');

    // O andamento aparece na página do curso e no painel.
    await open('/cursos/html-basico');
    expect(text(el().querySelector('.project__status'))).toBe('Situação: Concluído');
    await open('/dashboard');
    expect(text(el().querySelector('app-dashboard-projects'))).toContain('Página pessoal');
    expect(text(el().querySelector('app-dashboard-projects'))).toContain('1 concluído de 1');
  });

  it('should keep planned projects without a brief as planned', async () => {
    const { el } = await setup(
      '/cursos/html-avancado/projetos/auditoria-e-correcao-de-acessibilidade',
    );
    expect(text(el().querySelector('.head__eyebrow'))).toBe('Projeto planejado');
    expect(text(el())).toContain('Enunciado em preparação');
    expect(el().querySelector('.status__start')).toBeNull();
  });

  it('should explain unknown projects', async () => {
    const { el } = await setup('/cursos/html-basico/projetos/nao-existe');
    expect(text(el().querySelector('h1'))).toBe('Projeto não encontrado');
    expect(TestBed.inject(Title).getTitle()).toBe('Projeto não encontrado | DevMaster');
  });
});
