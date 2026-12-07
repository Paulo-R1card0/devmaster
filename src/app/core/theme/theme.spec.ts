import { TestBed } from '@angular/core/testing';
import { preferencesKey } from '../preferences/preferences-store';
import { PreferencesService } from '../preferences/preferences.service';
import { PROFILES_KEY } from '../services/progress-store';
import { ProgressService } from '../services/progress.service';
import { monacoThemeData, monacoThemeName, toHex } from './monaco-theme';
import { ThemePalette } from './theme.model';
import { ThemeService } from './theme.service';
import {
  cssVar,
  DEVMASTER_BLUE,
  isThemeId,
  MONOCHROME,
  themeById,
  themeCssVariables,
  THEMES,
} from './themes';

/** Luminância relativa (WCAG 2.x) de uma cor #rrggbb. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
const contrast = (a: string, b: string) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const root = () => document.documentElement;
const cssValue = (name: string) => root().style.getPropertyValue(name);

describe('Temas', () => {
  afterEach(() => {
    localStorage.clear();
    root().removeAttribute('data-theme');
    root().removeAttribute('data-motion');
    root().removeAttribute('style');
  });
  beforeEach(() => localStorage.clear());

  describe('definições', () => {
    it('should offer DevMaster Blue (default) and Monochrome', () => {
      expect(THEMES.map((t) => t.id)).toEqual(['devmaster-blue', 'monochrome']);
      expect(themeById(undefined).id).toBe('devmaster-blue');
      expect(themeById('tema-inexistente').id).toBe('devmaster-blue');
      expect(isThemeId('monochrome')).toBe(true);
      expect(isThemeId('light')).toBe(false);
      for (const t of THEMES) {
        expect(t.name).toBeTruthy();
        expect(t.description.length).toBeGreaterThan(20);
      }
    });

    it('should define every token in both themes (same structure, no gaps)', () => {
      const keys = (p: ThemePalette) => Object.keys(themeCssVariables(p)).sort();
      expect(keys(MONOCHROME.palette)).toEqual(keys(DEVMASTER_BLUE.palette));
      for (const theme of THEMES) {
        for (const value of Object.values(themeCssVariables(theme.palette))) {
          expect(value).toMatch(/^(#[0-9a-f]{6}|rgba\(\d+, \d+, \d+, [\d.]+\))$/);
        }
      }
    });

    it('should keep the original DevMaster Blue reference palette', () => {
      const p = DEVMASTER_BLUE.palette;
      expect([p.background.base, p.background.alt]).toEqual(['#080d18', '#101a2c']);
      expect([p.primary.base, p.accent.base, p.accent.light]).toEqual([
        '#2563eb',
        '#3b82f6',
        '#60a5fa',
      ]);
      expect([p.text.base, p.text.muted]).toEqual(['#f8fafc', '#94a3b8']);
    });

    it('should build Monochrome from black, white and grays only (dark, not light)', () => {
      const p = MONOCHROME.palette;
      expect(p.background.base).toBe('#080808');
      expect(p.background.alt).toBe('#111111');
      expect(p.surface.raised).toBe('#191919');
      expect(p.surface.alt).toBe('#222222');
      expect(p.border.base).toBe('#303030');
      expect(p.primary.base).toBe('#ffffff');
      // Identidade: fundo, superfícies, marca, texto, bordas, luz e sintaxe sem matiz.
      const neutral = (hex: string) =>
        hex[1] + hex[2] === hex[3] + hex[4] && hex[3] + hex[4] === hex[5] + hex[6];
      const groups = [
        'background',
        'surface',
        'primary',
        'accent',
        'text',
        'border',
        'glow',
        'tech',
        'syntax',
        'editor',
      ] as const;
      for (const group of groups) {
        for (const value of Object.values(p[group])) {
          if (value.startsWith('#')) expect(neutral(value)).toBe(true);
        }
      }
      expect(luminance(p.background.base)).toBeLessThan(0.01);
    });

    it('should keep readable contrast (WCAG AA) for text in both themes', () => {
      for (const { palette: p } of THEMES) {
        for (const bg of [p.background.base, p.background.alt, p.surface.base, p.surface.raised]) {
          expect(contrast(p.text.base, bg)).toBeGreaterThanOrEqual(7);
          expect(contrast(p.text.muted, bg)).toBeGreaterThanOrEqual(4.5);
          expect(contrast(p.text.subtle, bg)).toBeGreaterThanOrEqual(4.5);
        }
        expect(contrast(p.primary.contrast, p.primary.base)).toBeGreaterThanOrEqual(4.5);
        for (const color of Object.values(p.syntax)) {
          expect(contrast(color, p.surface.sunken)).toBeGreaterThanOrEqual(4.5);
        }
      }
    });

    it('should name CSS variables from the palette', () => {
      expect(cssVar('text', 'muted')).toBe('--dm-text-muted');
      expect(cssVar('status', 'successText')).toBe('--dm-status-success-text');
      expect(themeCssVariables(MONOCHROME.palette)['--dm-glow-light']).toBe('#ffffff');
    });
  });

  describe('marca-d’água', () => {
    it('should use blue light in DevMaster Blue and neutral light in Monochrome', () => {
      const blue = DEVMASTER_BLUE.palette.glow;
      const mono = MONOCHROME.palette.glow;
      expect([blue.primary, blue.accent, blue.light]).toEqual(['#2563eb', '#3b82f6', '#60a5fa']);
      for (const color of [mono.primary, mono.accent, mono.light]) {
        expect(color).toMatch(/^#([0-9a-f]{2})\1\1$/);
      }
    });

    it('should switch the glow variables used by the ambient layer', () => {
      TestBed.configureTestingModule({});
      const themes = TestBed.inject(ThemeService);
      expect(cssValue('--dm-glow-primary')).toBe('#2563eb');
      themes.select('monochrome');
      TestBed.tick();
      expect(cssValue('--dm-glow-primary')).toBe(MONOCHROME.palette.glow.primary);
      expect(cssValue('--dm-glow-light')).toBe('#ffffff');
      expect(root().getAttribute('data-theme')).toBe('monochrome');
    });
  });

  describe('ThemeService', () => {
    it('should apply DevMaster Blue by default, without creating a profile', () => {
      TestBed.configureTestingModule({});
      const themes = TestBed.inject(ThemeService);
      expect(themes.theme().id).toBe('devmaster-blue');
      expect(root().getAttribute('data-theme')).toBe('devmaster-blue');
      expect(cssValue('--dm-background-base')).toBe('#080d18');
      expect(cssValue('--dm-primary-base')).toBe('#2563eb');
      expect(localStorage.getItem(PROFILES_KEY)).toBeNull();
    });

    it('should switch the whole palette at once, without reloading, and save it', () => {
      TestBed.configureTestingModule({});
      const themes = TestBed.inject(ThemeService);
      themes.select('monochrome');
      TestBed.tick();
      const expected = themeCssVariables(MONOCHROME.palette);
      for (const [name, value] of Object.entries(expected)) expect(cssValue(name)).toBe(value);
      const profile = TestBed.inject(ProgressService).activeProfile()!;
      expect(JSON.parse(localStorage.getItem(preferencesKey(profile.id))!).theme).toBe(
        'monochrome',
      );

      themes.select('devmaster-blue');
      TestBed.tick();
      expect(cssValue('--dm-background-base')).toBe('#080d18');
      expect(root().getAttribute('data-theme')).toBe('devmaster-blue');
    });

    it('should update the browser theme color', () => {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = '#080D18';
      document.head.append(meta);
      TestBed.configureTestingModule({});
      TestBed.inject(ThemeService).select('monochrome');
      TestBed.tick();
      expect(meta.content).toBe('#080808');
      meta.remove();
    });

    it('should restore the saved theme after a reload', () => {
      TestBed.configureTestingModule({});
      TestBed.inject(ThemeService).select('monochrome');
      TestBed.tick();
      TestBed.resetTestingModule();
      root().removeAttribute('style');
      TestBed.configureTestingModule({});
      expect(TestBed.inject(ThemeService).theme().id).toBe('monochrome');
      expect(cssValue('--dm-background-base')).toBe('#080808');
    });

    it('should follow the active profile and keep each profile’s theme', () => {
      TestBed.configureTestingModule({});
      const themes = TestBed.inject(ThemeService);
      const progress = TestBed.inject(ProgressService);
      themes.select('monochrome');
      const first = progress.activeProfile()!.id;
      progress.createProfile('Bia');
      TestBed.tick();
      expect(themes.theme().id).toBe('devmaster-blue');
      expect(root().getAttribute('data-theme')).toBe('devmaster-blue');
      progress.selectProfile(first);
      TestBed.tick();
      expect(themes.theme().id).toBe('monochrome');
      expect(root().getAttribute('data-theme')).toBe('monochrome');
    });

    it('should mark reduced motion on the document when the student asks for it', () => {
      TestBed.configureTestingModule({});
      const themes = TestBed.inject(ThemeService);
      TestBed.inject(PreferencesService).update({ motion: 'reduce' });
      TestBed.tick();
      expect(root().getAttribute('data-motion')).toBe('reduce');
      expect(themes.reducedMotion()).toBe(true);
      TestBed.inject(PreferencesService).update({ motion: 'system' });
      TestBed.tick();
      expect(root().hasAttribute('data-motion')).toBe(false);
    });
  });

  describe('Monaco', () => {
    it('should generate an editor theme for each app theme', () => {
      const blue = monacoThemeData(DEVMASTER_BLUE);
      const mono = monacoThemeData(MONOCHROME);
      expect(monacoThemeName(DEVMASTER_BLUE)).toBe('devmaster-devmaster-blue');
      expect(monacoThemeName(MONOCHROME)).toBe('devmaster-monochrome');
      expect(blue.colors['editor.background']).toBe('#0c1424');
      expect(mono.colors['editor.background']).toBe('#0e0e0e');
      expect(blue.rules.find((r) => r.token === 'keyword')?.foreground).toBe('60a5fa');
      expect(mono.rules.find((r) => r.token === 'keyword')).toEqual({
        token: 'keyword',
        foreground: 'ffffff',
        fontStyle: 'bold',
      });
      // Destaque de sintaxe preservado: tokens com cores ou estilos diferentes entre si.
      const styles = new Set(mono.rules.map((r) => `${r.foreground}/${r.fontStyle ?? ''}`));
      expect(styles.size).toBeGreaterThanOrEqual(6);
      for (const value of Object.values(mono.colors)) expect(value).toMatch(/^#[0-9a-f]{6,8}$/);
    });

    it('should convert rgba colors to the hexadecimal format Monaco accepts', () => {
      expect(toHex('rgba(37, 99, 235, 0.5)')).toBe('#2563eb80');
      expect(toHex('rgb(255, 255, 255)')).toBe('#ffffff');
      expect(toHex('#080808')).toBe('#080808');
    });
  });
});
