import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from '../../../core/theme/theme.service';
import { CODE_EDITOR_LOADER, CodeEditor } from './code-editor';

@Component({
  imports: [CodeEditor],
  template: `<app-code-editor [(value)]="value" language="html" />`,
})
class Host {
  readonly value = signal('<p>oi</p>');
}

/** Monaco simulado: registra temas definidos e aplicados. */
function fakeMonaco() {
  const defined = new Map<string, { colors: Record<string, string> }>();
  const applied: string[] = [];
  let created: { theme?: string } = {};
  const model = (value: string) => ({
    value,
    getValue() {
      return this.value;
    },
    updateOptions: () => undefined,
    getFullModelRange: () => ({}),
    dispose: () => undefined,
  });
  let current: ReturnType<typeof model> | null = null;
  const monaco = {
    editor: {
      defineTheme: (name: string, data: { colors: Record<string, string> }) =>
        defined.set(name, data),
      setTheme: (name: string) => applied.push(name),
      createModel: (value: string) => model(value),
      create: (_el: HTMLElement, options: { theme?: string }) => {
        created = options;
        return {
          onDidChangeModelContent: () => undefined,
          setModel: (m: ReturnType<typeof model>) => (current = m),
          getModel: () => current,
          saveViewState: () => null,
          restoreViewState: () => undefined,
          updateOptions: () => undefined,
          pushUndoStop: () => undefined,
          executeEdits: () => undefined,
          getValue: () => current?.getValue() ?? '',
          focus: () => undefined,
          dispose: () => undefined,
        };
      },
    },
  };
  return { monaco, defined, applied, created: () => created };
}

describe('CodeEditor e temas (Monaco)', () => {
  const originalWorker = globalThis.Worker;
  beforeEach(() => {
    localStorage.clear();
    (globalThis as { Worker?: unknown }).Worker = class {};
  });
  afterEach(() => {
    (globalThis as { Worker?: unknown }).Worker = originalWorker;
    localStorage.clear();
    document.documentElement.removeAttribute('style');
    document.documentElement.removeAttribute('data-theme');
  });

  it('should create Monaco with the active theme and follow theme changes', async () => {
    const fake = fakeMonaco();
    TestBed.configureTestingModule({
      providers: [{ provide: CODE_EDITOR_LOADER, useValue: () => Promise.resolve(fake.monaco) }],
    });
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.code-editor')?.getAttribute('data-mode')).toBe(
      'monaco',
    );
    expect(fake.created().theme).toBe('devmaster-devmaster-blue');
    expect(fake.defined.get('devmaster-devmaster-blue')?.colors['editor.background']).toBe(
      '#0c1424',
    );

    TestBed.inject(ThemeService).select('monochrome');
    await fixture.whenStable();
    expect(fake.applied.at(-1)).toBe('devmaster-monochrome');
    expect(fake.defined.get('devmaster-monochrome')?.colors['editor.background']).toBe('#0e0e0e');

    TestBed.inject(ThemeService).select('devmaster-blue');
    await fixture.whenStable();
    expect(fake.applied.at(-1)).toBe('devmaster-devmaster-blue');
  });
});
