import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, effect, inject, Injectable, signal } from '@angular/core';
import { PreferencesService } from '../preferences/preferences.service';
import { ThemeDefinition, ThemeId } from './theme.model';
import { themeById, themeCssVariables, THEMES } from './themes';

const SWITCH_CLASS = 'theme-switching';
const SWITCH_MS = 300;

/**
 * Aplica a aparência do perfil ativo em toda a aplicação:
 * - tema: variáveis CSS (--dm-*) e atributo data-theme no <html>, além da
 *   cor da barra do navegador (meta theme-color);
 * - movimento: atributo data-motion="reduce" quando o aluno pede menos
 *   animações (a preferência do sistema é sempre respeitada pelo CSS).
 * Componentes que não usam CSS (o Monaco Editor) leem `theme()`.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly preferences = inject(PreferencesService);

  readonly themes: readonly ThemeDefinition[] = THEMES;
  /** Tema ativo (do perfil local ativo; DevMaster Blue por padrão). */
  readonly theme = computed(() => themeById(this.preferences.theme()));

  private readonly systemReduced = signal(false);
  /** Se o sistema operacional pede menos movimento. */
  readonly systemPrefersReducedMotion = this.systemReduced.asReadonly();
  /** Se as animações devem ser reduzidas (preferência do aluno ou do sistema). */
  readonly reducedMotion = computed(
    () => this.preferences.motion() === 'reduce' || this.systemReduced(),
  );

  private applied?: ThemeId;
  private switchTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.watchSystemMotion();
    this.apply();
    effect(() => this.apply());
  }

  /** Seleciona e salva o tema do perfil ativo. A troca é imediata. */
  select(id: ThemeId): void {
    if (themeById(id).id !== id) return;
    this.preferences.update({ theme: id });
  }

  /** Aplica tema e movimento no documento (idempotente). */
  apply(): void {
    const theme = this.theme();
    const reduce = this.preferences.motion() === 'reduce';
    const root = this.document.documentElement;
    if (reduce) root.setAttribute('data-motion', 'reduce');
    else root.removeAttribute('data-motion');
    if (this.applied === theme.id) return;

    const switching = this.applied !== undefined;
    if (switching && !this.reducedMotion()) {
      root.classList.add(SWITCH_CLASS);
      clearTimeout(this.switchTimer);
      this.switchTimer = setTimeout(() => root.classList.remove(SWITCH_CLASS), SWITCH_MS);
    }
    for (const [name, value] of Object.entries(themeCssVariables(theme.palette))) {
      root.style.setProperty(name, value);
    }
    root.setAttribute('data-theme', theme.id);
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme.palette.background.base);
    this.applied = theme.id;
  }

  private watchSystemMotion(): void {
    const view = this.document.defaultView;
    if (!view || typeof view.matchMedia !== 'function') return;
    const query = view.matchMedia('(prefers-reduced-motion: reduce)');
    this.systemReduced.set(query.matches);
    const onChange = (event: MediaQueryListEvent) => this.systemReduced.set(event.matches);
    query.addEventListener?.('change', onChange);
    inject(DestroyRef).onDestroy(() => {
      query.removeEventListener?.('change', onChange);
      clearTimeout(this.switchTimer);
    });
  }
}
