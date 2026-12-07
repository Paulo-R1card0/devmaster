import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CodeFiles } from '../../../core/models/exercise.model';
import { PreferencesService } from '../../../core/preferences/preferences.service';
import { ConfirmService } from '../../../core/services/confirm.service';
import { CodeWorkspace } from '../code-workspace/code-workspace';
import { ConfirmDialog } from './confirm-dialog';

const INITIAL: CodeFiles = { html: '<h1>Oi</h1>', css: '', javascript: '' };

@Component({
  imports: [CodeWorkspace, ConfirmDialog],
  template: `<app-code-workspace [(files)]="files" [initial]="initial" /><app-confirm-dialog />`,
})
class Host {
  readonly files = signal<CodeFiles>({ html: '<p>meu código</p>', css: '', javascript: '' });
  readonly initial = INITIAL;
}

describe('Confirmação de ações destrutivas', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const stable = async () => {
      await fixture.whenStable();
      await new Promise((r) => setTimeout(r));
      await fixture.whenStable();
    };
    return { fixture, el, stable, host: fixture.componentInstance };
  }

  it('should ask in the themed dialog and keep the code when cancelled', async () => {
    const { el, stable, host } = await setup();
    el.querySelector<HTMLButtonElement>('.workspace__clear')!.click();
    await stable();
    const dialog = el.querySelector<HTMLDialogElement>('dialog.confirm')!;
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector('#confirm-titulo')?.textContent?.trim()).toBe('Limpar código?');
    expect(dialog.getAttribute('aria-labelledby')).toBe('confirm-titulo');
    expect(document.activeElement).toBe(dialog.querySelector('.confirm__cancel'));
    dialog.querySelector<HTMLButtonElement>('.confirm__cancel')!.click();
    await stable();
    expect(dialog.open).toBe(false);
    expect(host.files().html).toBe('<p>meu código</p>');
  });

  it('should run the action after confirming', async () => {
    const { el, stable, host } = await setup();
    el.querySelector<HTMLButtonElement>('.workspace__restore')!.click();
    await stable();
    el.querySelector<HTMLButtonElement>('.confirm__ok')!.click();
    await stable();
    expect(host.files()).toEqual(INITIAL);
  });

  it('should cancel with Escape', async () => {
    const { el, stable, host } = await setup();
    el.querySelector<HTMLButtonElement>('.workspace__clear')!.click();
    await stable();
    el.querySelector('dialog')!.dispatchEvent(new Event('cancel', { cancelable: true }));
    await stable();
    expect(host.files().html).toBe('<p>meu código</p>');
    expect(TestBed.inject(ConfirmService).pending()).toBeNull();
  });

  it('should skip the question when the student turned confirmations off', async () => {
    TestBed.inject(PreferencesService).update({ confirmDestructive: false });
    const { el, stable, host } = await setup();
    el.querySelector<HTMLButtonElement>('.workspace__clear')!.click();
    await stable();
    expect(el.querySelector<HTMLDialogElement>('dialog')!.open).toBe(false);
    expect(host.files().html).toBe('');
  });

  it('should always ask for requests marked as always (profile deletion)', async () => {
    TestBed.inject(PreferencesService).update({ confirmDestructive: false });
    const confirm = TestBed.inject(ConfirmService);
    const answer = confirm.ask({
      title: 'Excluir?',
      message: 'm',
      confirmLabel: 'Excluir',
      always: true,
    });
    expect(confirm.pending()?.title).toBe('Excluir?');
    confirm.answer(true);
    await expect(answer).resolves.toBe(true);
  });

  it('should cancel a previous unanswered request', async () => {
    const confirm = TestBed.inject(ConfirmService);
    const first = confirm.ask({ title: 'A', message: 'm', confirmLabel: 'Ok' });
    const second = confirm.ask({ title: 'B', message: 'm', confirmLabel: 'Ok' });
    await expect(first).resolves.toBe(false);
    confirm.answer(true);
    await expect(second).resolves.toBe(true);
  });
});
