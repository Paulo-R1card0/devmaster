import { TestBed } from '@angular/core/testing';
import { CodeSample } from '../../../core/models/lesson-content.model';
import { CodeBlock } from './code-block';

describe('CodeBlock', () => {
  const sample: CodeSample = { language: 'css', code: '.a { color: red; }', title: 'estilo.css' };
  const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

  function mockClipboard(writeText: (text: string) => Promise<void>) {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  }

  afterEach(() => {
    if (original) Object.defineProperty(navigator, 'clipboard', original);
    else delete (navigator as { clipboard?: unknown }).clipboard;
    vi.useRealTimers();
  });

  async function setup(value = sample) {
    const fixture = TestBed.createComponent(CodeBlock);
    fixture.componentRef.setInput('sample', value);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    return { fixture, el, button: el.querySelector<HTMLButtonElement>('.code__copy')! };
  }

  it('should show the language label, title and highlighted code', async () => {
    const { el } = await setup();
    expect(el.querySelector('.code__language')?.textContent).toBe('CSS');
    expect(el.querySelector('.code__title')?.textContent).toBe('estilo.css');
    expect(el.querySelector('pre')?.textContent).toBe(sample.code);
    expect(el.querySelector('pre')?.getAttribute('tabindex')).toBe('0');
    expect(el.querySelector('.tk-selector')?.textContent).toBe('.a');
  });

  it('should label each supported language', async () => {
    const labels = { html: 'HTML', css: 'CSS', javascript: 'JavaScript', text: 'Texto' } as const;
    for (const [language, label] of Object.entries(labels)) {
      const { el, button } = await setup({
        language: language as CodeSample['language'],
        code: 'x',
      });
      expect(el.querySelector('.code__language')?.textContent).toBe(label);
      expect(button.getAttribute('aria-label')).toBe(`Copiar código ${label}`);
    }
  });

  it('should copy the exact code and confirm it, then reset', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    mockClipboard(writeText);
    const { fixture, el, button } = await setup();

    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    button.click();
    for (let i = 0; i < 5; i++) await Promise.resolve();
    fixture.detectChanges();
    expect(writeText).toHaveBeenCalledWith(sample.code);
    expect(button.textContent).toContain('Copiado');
    expect(el.querySelector('[aria-live]')?.textContent).toContain('Código copiado');

    vi.advanceTimersByTime(2500);
    fixture.detectChanges();
    expect(button.textContent).toContain('Copiar');
    expect(button.textContent).not.toContain('Copiado');
  });

  it('should explain when copying fails', async () => {
    mockClipboard(() => Promise.reject(new Error('negado')));
    const { fixture, el, button } = await setup();
    button.click();
    await vi.waitFor(async () => {
      await fixture.whenStable();
      expect(el.querySelector('.code__error')?.textContent).toContain('Não foi possível copiar');
    });
  });
});
