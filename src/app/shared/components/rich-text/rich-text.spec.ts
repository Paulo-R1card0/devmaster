import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { parseRichText, RichText } from './rich-text';

describe('RichText', () => {
  it('should split inline code and bold from plain text', () => {
    expect(parseRichText('Use `const` por **padrão**.')).toEqual([
      { kind: 'text', text: 'Use ' },
      { kind: 'code', text: 'const' },
      { kind: 'text', text: ' por ' },
      { kind: 'strong', text: 'padrão' },
      { kind: 'text', text: '.' },
    ]);
  });

  it('should keep inline code inside bold text', () => {
    expect(parseRichText('**Script no fim do `<body>`** e mais')).toEqual([
      {
        kind: 'strong',
        text: 'Script no fim do `<body>`',
        parts: [
          { kind: 'text', text: 'Script no fim do ' },
          { kind: 'code', text: '<body>' },
        ],
      },
      { kind: 'text', text: ' e mais' },
    ]);
  });

  it('should render code inside bold as a code element', async () => {
    @Component({
      imports: [RichText],
      template: `<p [appRichText]="text"></p>`,
    })
    class Host {
      text = 'Use **`defer` no script**.';
    }
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const strong = (fixture.nativeElement as HTMLElement).querySelector('p strong')!;
    expect(strong.querySelector('code.inline-code')?.textContent).toBe('defer');
    expect(strong.textContent).toBe('defer no script');
  });

  it('should render markup as text, never as HTML', async () => {
    @Component({
      imports: [RichText],
      template: `<p [appRichText]="text"></p>`,
    })
    class Host {
      text = 'A tag `<script>` e **<b>negrito</b>**';
    }
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const p = (fixture.nativeElement as HTMLElement).querySelector('p')!;
    expect(p.querySelector('code.inline-code')?.textContent).toBe('<script>');
    expect(p.querySelector('strong')?.textContent).toBe('<b>negrito</b>');
    expect(p.querySelector('script, b')).toBeNull();
    // Sem espaços extras em volta do código (antes de pontuação, por exemplo).
    expect(p.textContent).toBe('A tag <script> e <b>negrito</b>');
  });
});
