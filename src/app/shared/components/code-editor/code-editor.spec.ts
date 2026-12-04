import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CodeFileKey } from '../../../core/models/exercise.model';
import { CodeEditor } from './code-editor';

@Component({
  imports: [CodeEditor],
  template: `<app-code-editor
    [(value)]="value"
    [language]="language()"
    [readonly]="readonly()"
    label="Código HTML"
  />`,
})
class Host {
  readonly value = signal('<p>oi</p>');
  readonly language = signal<CodeFileKey>('html');
  readonly readonly = signal(false);
}

describe('CodeEditor', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const area = () => fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    return { fixture, host: fixture.componentInstance, area };
  }

  it('should load the simple editor when Monaco cannot run (no Web Workers)', async () => {
    const { area, fixture } = await setup();
    expect(fixture.nativeElement.querySelector('.code-editor')?.getAttribute('data-mode')).toBe(
      'fallback',
    );
    expect(area().value).toBe('<p>oi</p>');
    expect(area().getAttribute('aria-label')).toBe('Código HTML');
    expect(area().getAttribute('spellcheck')).toBe('false');
  });

  it('should send edits to the parent and receive external changes', async () => {
    const { area, host, fixture } = await setup();
    area().value = '<h1>novo</h1>';
    area().dispatchEvent(new Event('input'));
    expect(host.value()).toBe('<h1>novo</h1>');
    host.value.set('restaurado');
    await fixture.whenStable();
    expect(area().value).toBe('restaurado');
  });

  it('should insert spaces with Tab and leave the field after Esc + Tab', async () => {
    const { area, host } = await setup();
    area().setSelectionRange(0, 0);
    const tab = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true });
    area().dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(true);
    expect(host.value()).toBe('  <p>oi</p>');
    area().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    const escaped = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true });
    area().dispatchEvent(escaped);
    expect(escaped.defaultPrevented).toBe(false);
  });

  it('should respect read-only files', async () => {
    const { area, host, fixture } = await setup();
    host.readonly.set(true);
    await fixture.whenStable();
    expect(area().readOnly).toBe(true);
  });
});
