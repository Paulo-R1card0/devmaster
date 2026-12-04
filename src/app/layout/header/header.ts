import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { MAIN_NAV_LINKS } from '../../core/data/navigation.data';
import { NavLink } from '../../core/models/nav-link.model';
import { Icon } from '../../shared/components/icon/icon';
import { Logo } from '../../shared/components/logo/logo';

/** Altura do cabeçalho fixo em px (manter igual a `$header-height` em _tokens.scss). */
export const HEADER_HEIGHT = 68;

/** Largura (px) a partir da qual a navegação completa é exibida. */
const DESKTOP_MIN_WIDTH = 992;

@Component({
  selector: 'app-header',
  imports: [RouterLink, Logo, Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
    '(window:resize)': 'onResize()',
    '(window:scroll)': 'onScroll()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly router = inject(Router);

  protected readonly links = MAIN_NAV_LINKS;
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  /** Âncora atual da URL, usada para destacar o link ativo. */
  private readonly currentFragment = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.parseUrl(this.router.url).fragment),
    ),
    { initialValue: null },
  );

  protected isActive(link: NavLink): boolean {
    const fragment = this.currentFragment() ?? 'inicio';
    return link.fragment === fragment;
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected onResize(): void {
    if (this.menuOpen() && window.innerWidth >= DESKTOP_MIN_WIDTH) {
      this.closeMenu();
    }
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }
}
