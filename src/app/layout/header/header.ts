import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { MAIN_NAV_LINKS } from '../../core/data/navigation.data';
import { STUDENT_LINKS } from '../../core/data/student-links';
import { NavLink } from '../../core/models/nav-link.model';
import { Icon } from '../../shared/components/icon/icon';
import { Logo } from '../../shared/components/logo/logo';
import { StudentMenu } from '../student-menu/student-menu';

/** Altura do cabeçalho fixo em px (manter igual a `$header-height` em _tokens.scss). */
export const HEADER_HEIGHT = 68;

/** Largura (px) a partir da qual a navegação completa é exibida. */
const DESKTOP_MIN_WIDTH = 992;

@Component({
  selector: 'app-header',
  imports: [RouterLink, Logo, Icon, StudentMenu],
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
  protected readonly studentLinks = STUDENT_LINKS;
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  /** Caminho e âncora atuais, usados para destacar o link ativo. */
  protected readonly location = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.readLocation()),
    ),
    { initialValue: this.readLocation() },
  );

  protected isActive(link: NavLink): boolean {
    const { path, fragment } = this.location();
    if (link.fragment) {
      return path === link.path && (fragment ?? 'inicio') === link.fragment;
    }
    return path === link.path || path.startsWith(`${link.path}/`);
  }

  private readLocation(): { path: string; fragment: string | null } {
    const tree = this.router.parseUrl(this.router.url);
    const segments = tree.root.children['primary']?.segments.map((s) => s.path) ?? [];
    return { path: `/${segments.join('/')}`, fragment: tree.fragment };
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
