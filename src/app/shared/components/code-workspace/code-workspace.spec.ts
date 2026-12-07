import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CodeFileKey, CodeFiles } from '../../../core/models/exercise.model';
import { ConfirmService } from '../../../core/services/confirm.service';
import { CodeWorkspace } from './code-workspace';

const INITIAL: CodeFiles = { html: '<h1>Oi</h1>', css: 'h1 { color: red; }', javascript: '' };

@Component({
  imports: [CodeWorkspace],
  template: `<app-code-workspace
    [(files)]="files"
    [initial]="initial"
    [keys]="keys()"
    [editable]="editable()"
  />`,
})
class Host {
  readonly files = signal<CodeFiles>({ ...INITIAL });
  readonly initial = INITIAL;
  readonly keys = signal<readonly CodeFileKey[]>(['html', 'css', 'javascript']);
  readonly editable = signal<readonly CodeFileKey[]>(['html', 'css', 'javascript']);
}

describe('CodeWorkspace', () => {
  // Resposta do diálogo de confirmação (ConfirmService) nos testes.
  let answer = true;
  beforeEach(() => {
    answer = true;
    TestBed.configureTestingModule({
      providers: [{ provide: ConfirmService, useValue: { ask: () => Promise.resolve(answer) } }],
    });
  });

  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const type = async (value: string) => {
      const area = q<HTMLTextAreaElement>('textarea');
      area.value = value;
      area.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };
    return { fixture, el, q, type, host: fixture.componentInstance };
  }

  it('should show one tab per file with accessible tab semantics', async () => {
    const { el } = await setup();
    const tabs = [...el.querySelectorAll('[role="tab"]')];
    expect(tabs.map((t) => t.textContent?.trim())).toEqual(['HTML', 'CSS', 'JavaScript']);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(el.querySelector('[role="tabpanel"]')?.getAttribute('aria-labelledby')).toBe(tabs[0].id);
  });

  it('should edit HTML, CSS and JavaScript in their own tabs', async () => {
    const { q, el, type, host, fixture } = await setup();
    await type('<p>html</p>');
    (el.querySelector('[data-file="css"]') as HTMLElement).click();
    await fixture.whenStable();
    expect(q<HTMLTextAreaElement>('textarea').value).toBe(INITIAL.css);
    await type('p { color: blue; }');
    (el.querySelector('[data-file="javascript"]') as HTMLElement).click();
    await fixture.whenStable();
    await type('console.log(1);');
    expect(host.files()).toEqual({
      html: '<p>html</p>',
      css: 'p { color: blue; }',
      javascript: 'console.log(1);',
    });
  });

  it('should move between tabs with the arrow keys', async () => {
    const { el, fixture } = await setup();
    el.querySelector('[role="tablist"]')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }),
    );
    await fixture.whenStable();
    expect(el.querySelector('[aria-selected="true"]')?.textContent?.trim()).toBe('JavaScript');
  });

  it('should run the code in an isolated iframe and replace it on each run', async () => {
    const { q, el, fixture } = await setup();
    const first = q<HTMLIFrameElement>('iframe');
    expect(first.getAttribute('sandbox')).toBe('allow-scripts allow-forms');
    expect(first.getAttribute('sandbox')).not.toContain('allow-same-origin');
    expect(first.srcdoc).toContain('Content-Security-Policy');
    expect(first.srcdoc).toContain('<h1>Oi</h1>');
    (el.querySelector('.workspace__run') as HTMLElement).click();
    await fixture.whenStable();
    const second = q<HTMLIFrameElement>('iframe');
    expect(second).not.toBe(first);
    expect(el.querySelectorAll('iframe').length).toBe(1);
  });

  it('should clear editable files and restore the initial code after confirmation', async () => {
    const { el, host, fixture, type } = await setup();
    answer = true;
    await type('<p>alterado</p>');
    (el.querySelector('.workspace__restore') as HTMLElement).click();
    await fixture.whenStable();
    expect(host.files()).toEqual(INITIAL);
    (el.querySelector('.workspace__clear') as HTMLElement).click();
    await fixture.whenStable();
    expect(host.files()).toEqual({ html: '', css: '', javascript: '' });
  });

  it('should keep the code when the confirmation is cancelled', async () => {
    const { el, host, fixture } = await setup();
    answer = false;
    (el.querySelector('.workspace__clear') as HTMLElement).click();
    await fixture.whenStable();
    expect(host.files()).toEqual(INITIAL);
  });

  it('should show only the requested files and protect read-only ones', async () => {
    const { el, host, fixture, q } = await setup();
    answer = true;
    host.keys.set(['html', 'javascript']);
    host.editable.set(['html']);
    await fixture.whenStable();
    expect(
      [...el.querySelectorAll('[role="tab"]')].map((t) => t.getAttribute('data-file')),
    ).toEqual(['html', 'javascript']);
    (el.querySelector('[data-file="javascript"]') as HTMLElement).click();
    await fixture.whenStable();
    expect(q<HTMLTextAreaElement>('textarea').readOnly).toBe(true);
    (el.querySelector('.workspace__clear') as HTMLElement).click();
    await fixture.whenStable();
    expect(host.files().javascript).toBe(INITIAL.javascript);
    expect(host.files().html).toBe('');
  });

  it('should offer code/result panels for small screens and expandable result', async () => {
    const { el, fixture } = await setup();
    const [code, result] = [...el.querySelectorAll('.workspace__switch-btn')] as HTMLElement[];
    expect(code.getAttribute('aria-pressed')).toBe('true');
    result.click();
    await fixture.whenStable();
    expect(el.querySelector('.workspace')?.getAttribute('data-view')).toBe('result');
    (el.querySelector('.workspace__expand') as HTMLElement).click();
    await fixture.whenStable();
    expect(el.querySelector('.workspace')?.classList).toContain('is-expanded');
  });
});
