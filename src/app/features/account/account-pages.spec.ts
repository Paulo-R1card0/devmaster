import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { PUBLISHED_LESSONS } from '../../core/data/lessons/published-lessons';
import { preferencesKey } from '../../core/preferences/preferences-store';
import { PreferencesService } from '../../core/preferences/preferences.service';
import { ConfirmService } from '../../core/services/confirm.service';
import { profileDataKey } from '../../core/services/progress-store';
import { ProgressService } from '../../core/services/progress.service';
import { ThemeService } from '../../core/theme/theme.service';

const LESSON = PUBLISHED_LESSONS['html-basico'][0];
const text = (node: Element | null | undefined) =>
  node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

describe('Perfil e configurações', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-motion');
    document.documentElement.removeAttribute('style');
  });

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
    await harness.navigateByUrl(url);
    await stable();
    return {
      harness,
      el,
      stable,
      progress: TestBed.inject(ProgressService),
      prefs: TestBed.inject(PreferencesService),
      confirm: TestBed.inject(ConfirmService),
      q: <T extends Element>(s: string) => el().querySelector<T>(s)!,
    };
  }

  function type(input: HTMLInputElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  describe('/perfil', () => {
    it('should show the real profile data and learning summary', async () => {
      localStorage.clear();
      const pre = await setup('/perfil');
      pre.progress.createProfile('Ana');
      pre.progress.recordLessonAccess('html-basico', LESSON);
      pre.progress.completeLesson('html-basico', LESSON);
      await pre.stable();
      const { el } = pre;
      expect(TestBed.inject(Title).getTitle()).toBe('Meu perfil | DevMaster');
      expect(text(el().querySelector('h1'))).toBe('Ana');
      expect(text(el().querySelector('.head__kind'))).toContain('Perfil local');
      const id = pre.progress.activeProfile()!.id;
      expect(text(el().querySelector('.fact__id'))).toBe(id);
      expect(text(el().querySelector('.facts'))).toContain('Último acesso');
      expect(text(el().querySelector('.facts'))).toContain('hoje às');
      const stats = [...el().querySelectorAll('.stat')].map(
        (s) => `${text(s.querySelector('dd'))} ${text(s.querySelector('dt'))}`,
      );
      expect(stats).toEqual([
        '1 Cursos iniciados',
        '0 Cursos concluídos',
        '1 Aulas concluídas',
        '0 Exercícios concluídos',
      ]);
      expect(text(el().querySelector('.local-note'))).toContain('não é uma conta online');
    });

    it('should explain the empty state and create the first profile on request', async () => {
      const { el, q, stable, progress } = await setup('/perfil');
      expect(text(el().querySelector('h1'))).toBe('Nenhum perfil criado');
      expect(progress.profiles()).toEqual([]);
      q<HTMLButtonElement>('.head__actions .btn--primary').click();
      await stable();
      expect(progress.activeProfile()?.name).toBe('Meu perfil');
      expect(el().querySelector('app-profile-editor')).not.toBeNull();
    });

    it('should edit name and avatar with validation, keeping the same id', async () => {
      const ctx = await setup('/perfil');
      ctx.progress.createProfile('Ana');
      ctx.progress.createProfile('Bia');
      await ctx.stable();
      const { el, q, stable, progress } = ctx;
      const id = progress.activeProfile()!.id;
      q<HTMLButtonElement>('#perfil-editar').click();
      await stable();
      const input = q<HTMLInputElement>('#perfil-nome-editar');
      expect(input.value).toBe('Bia');
      expect(q<HTMLInputElement>('#perfil-id').readOnly).toBe(true);
      expect(q<HTMLInputElement>('#perfil-id').value).toBe(id);

      type(input, 'ana');
      await stable();
      q<HTMLButtonElement>('.editor__actions .btn--primary').click();
      await stable();
      expect(input.getAttribute('aria-invalid')).toBe('true');
      expect(text(q('#perfil-nome-erro'))).toBe(
        'Já existe um perfil com esse nome neste navegador.',
      );
      expect(progress.activeProfile()?.name).toBe('Bia');

      type(input, 'Beatriz');
      q<HTMLInputElement>('input[name="perfil-avatar"][value="rocket"]').click();
      await stable();
      q<HTMLButtonElement>('.editor__actions .btn--primary').click();
      await stable();
      expect(progress.activeProfile()).toMatchObject({ id, name: 'Beatriz', avatar: 'rocket' });
      expect(progress.profiles().length).toBe(2);
      expect(el().querySelector('app-profile-editor')).toBeNull();
      expect(text(el().querySelector('h1'))).toBe('Beatriz');
      expect(text(q('.status'))).toBe('Perfil atualizado.');
    });

    it('should cancel the edition without saving', async () => {
      const ctx = await setup('/perfil');
      ctx.progress.createProfile('Ana');
      await ctx.stable();
      ctx.q<HTMLButtonElement>('#perfil-editar').click();
      await ctx.stable();
      type(ctx.q<HTMLInputElement>('#perfil-nome-editar'), 'Outro nome');
      ctx.q<HTMLButtonElement>('.editor__actions .btn--secondary').click();
      await ctx.stable();
      expect(ctx.progress.activeProfile()?.name).toBe('Ana');
      expect(ctx.el().querySelector('app-profile-editor')).toBeNull();
    });

    it('should list, create and switch local profiles', async () => {
      const ctx = await setup('/perfil');
      ctx.progress.createProfile('Ana');
      await ctx.stable();
      const { el, q, stable, progress } = ctx;
      q<HTMLButtonElement>('#perfil-novo').click();
      await stable();
      q<HTMLButtonElement>('.create button[type="submit"]').click();
      await stable();
      expect(text(q('#perfil-novo-erro'))).toBe('Informe um nome para o perfil.');
      type(q<HTMLInputElement>('#perfil-novo-nome'), 'Bia');
      await stable();
      q<HTMLButtonElement>('.create button[type="submit"]').click();
      await stable();
      expect(progress.activeProfile()?.name).toBe('Bia');
      const items = () => [...el().querySelectorAll('.profile')];
      expect(items().map((i) => text(i.querySelector('.profile__name')))).toEqual([
        'Ana',
        'Bia Ativo',
      ]);
      expect(items()[1].getAttribute('aria-current')).toBe('true');

      items()[0].querySelector<HTMLButtonElement>('.profile__use')!.click();
      await stable();
      expect(progress.activeProfile()?.name).toBe('Ana');
      expect(text(el().querySelector('h1'))).toBe('Ana');
    });

    it('should delete a profile only after explicit confirmation', async () => {
      const ctx = await setup('/perfil');
      ctx.progress.createProfile('Ana');
      ctx.progress.recordLessonAccess('html-basico', LESSON);
      const ana = ctx.progress.activeProfile()!.id;
      ctx.progress.createProfile('Bia');
      // Mesmo com a preferência de confirmação desligada, excluir perfil pede confirmação.
      ctx.prefs.update({ confirmDestructive: false });
      await ctx.stable();
      const { el, stable, progress, confirm } = ctx;
      const deleteAna = () =>
        [...el().querySelectorAll('.profile')][0].querySelector<HTMLButtonElement>(
          '.profile__delete',
        )!;

      deleteAna().click();
      await stable();
      const request = confirm.pending()!;
      expect(request.title).toBe('Excluir o perfil "Ana"?');
      expect(request.message).toContain('Todos os dados locais deste perfil serão perdidos');
      expect(request.message).toContain('não pode ser desfeita');
      expect(request.tone).toBe('danger');
      confirm.answer(false);
      await stable();
      expect(progress.profiles().length).toBe(2);
      expect(localStorage.getItem(profileDataKey(ana))).not.toBeNull();

      deleteAna().click();
      await stable();
      confirm.answer(true);
      await stable();
      expect(progress.profiles().map((p) => p.name)).toEqual(['Bia']);
      expect(localStorage.getItem(profileDataKey(ana))).toBeNull();
      expect(localStorage.getItem(preferencesKey(ana))).toBeNull();
      expect(text(ctx.q('.status'))).toBe('Perfil "Ana" excluído.');
    });

    it('should warn when the active profile is the one being deleted', async () => {
      const ctx = await setup('/perfil');
      ctx.progress.createProfile('Ana');
      ctx.progress.createProfile('Bia');
      await ctx.stable();
      [...ctx.el().querySelectorAll('.profile')][1]
        .querySelector<HTMLButtonElement>('.profile__delete')!
        .click();
      await ctx.stable();
      expect(ctx.confirm.pending()?.message).toContain('"Ana" passa a ser o perfil ativo');
      ctx.confirm.answer(false);
      await ctx.stable();
      expect(ctx.progress.activeProfile()?.name).toBe('Bia');
    });
  });

  describe('/configuracoes', () => {
    it('should load with the four sections and the theme cards', async () => {
      const { el } = await setup('/configuracoes');
      expect(TestBed.inject(Title).getTitle()).toBe('Configurações | DevMaster');
      expect([...el().querySelectorAll('h2')].map(text)).toEqual([
        'Aparência',
        'Experiência de aprendizagem',
        'Acessibilidade',
        'Perfil',
      ]);
      const cards = [...el().querySelectorAll('.card')];
      expect(cards.map((c) => text(c.querySelector('.card__name')))).toEqual([
        'DevMaster Blue',
        'Monochrome',
      ]);
      expect(cards[0].querySelector<HTMLInputElement>('input')!.checked).toBe(true);
      expect(text(cards[0])).toContain('Selecionado');
      expect(cards[0].querySelectorAll('.swatch').length).toBe(5);
      expect(cards[1].querySelector('.preview')?.getAttribute('style')).toContain(
        '--pv-bg: #080808',
      );
    });

    it('should apply the theme immediately, save it and allow going back', async () => {
      const { el, q, stable, progress } = await setup('/configuracoes');
      q<HTMLInputElement>('input[name="tema"][value="monochrome"]').click();
      await stable();
      expect(document.documentElement.getAttribute('data-theme')).toBe('monochrome');
      expect(document.documentElement.style.getPropertyValue('--dm-background-base')).toBe(
        '#080808',
      );
      const id = progress.activeProfile()!.id;
      expect(JSON.parse(localStorage.getItem(preferencesKey(id))!).theme).toBe('monochrome');
      expect(text(q('.status'))).toBe('Tema Monochrome aplicado e salvo no perfil "Meu perfil".');
      expect(text(el().querySelectorAll('.card')[1])).toContain('Selecionado');

      q<HTMLInputElement>('input[name="tema"][value="devmaster-blue"]').click();
      await stable();
      expect(document.documentElement.getAttribute('data-theme')).toBe('devmaster-blue');
      expect(JSON.parse(localStorage.getItem(preferencesKey(id))!).theme).toBe('devmaster-blue');
    });

    it('should change motion and confirmation preferences', async () => {
      const { q, stable, prefs } = await setup('/configuracoes');
      q<HTMLInputElement>('input[name="movimento"][value="reduce"]').click();
      await stable();
      expect(prefs.motion()).toBe('reduce');
      expect(document.documentElement.getAttribute('data-motion')).toBe('reduce');

      const toggle = q<HTMLButtonElement>('#config-confirmar');
      expect(toggle.getAttribute('role')).toBe('switch');
      expect(toggle.getAttribute('aria-checked')).toBe('true');
      toggle.click();
      await stable();
      expect(toggle.getAttribute('aria-checked')).toBe('false');
      expect(prefs.confirmDestructive()).toBe(false);
    });

    it('should recover the preferences after a reload and reset them', async () => {
      let ctx = await setup('/configuracoes');
      ctx.q<HTMLInputElement>('input[name="tema"][value="monochrome"]').click();
      ctx.q<HTMLInputElement>('input[name="movimento"][value="reduce"]').click();
      await ctx.stable();
      TestBed.resetTestingModule();
      ctx = await setup('/configuracoes');
      expect(ctx.q<HTMLInputElement>('input[name="tema"][value="monochrome"]').checked).toBe(true);
      expect(ctx.q<HTMLInputElement>('input[name="movimento"][value="reduce"]').checked).toBe(true);

      ctx.q<HTMLButtonElement>('.actions .btn--ghost').click();
      await ctx.stable();
      expect(ctx.q<HTMLInputElement>('input[name="tema"][value="devmaster-blue"]').checked).toBe(
        true,
      );
      expect(TestBed.inject(ThemeService).theme().id).toBe('devmaster-blue');
    });

    it('should show the theme of each profile when switching', async () => {
      const ctx = await setup('/configuracoes');
      ctx.q<HTMLInputElement>('input[name="tema"][value="monochrome"]').click();
      await ctx.stable();
      const first = ctx.progress.activeProfile()!.id;
      ctx.progress.createProfile('Bia');
      await ctx.stable();
      expect(ctx.q<HTMLInputElement>('input[name="tema"][value="devmaster-blue"]').checked).toBe(
        true,
      );
      expect(text(ctx.q('.who__name'))).toBe('Bia');
      ctx.progress.selectProfile(first);
      await ctx.stable();
      expect(ctx.q<HTMLInputElement>('input[name="tema"][value="monochrome"]').checked).toBe(true);
    });

    it('should warn about invalid saved preferences', async () => {
      localStorage.setItem(
        'devmaster.perfis',
        JSON.stringify({ activeId: 'p', profiles: [{ id: 'p', name: 'P', createdAt: '' }] }),
      );
      localStorage.setItem(preferencesKey('p'), JSON.stringify({ version: 1, theme: 'xadrez' }));
      const { q } = await setup('/configuracoes');
      expect(text(q('.notice'))).toContain('voltaram ao padrão');
      expect(q<HTMLInputElement>('input[name="tema"][value="devmaster-blue"]').checked).toBe(true);
    });
  });
});
