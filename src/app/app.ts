import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Footer } from './layout/footer/footer';
import { HEADER_HEIGHT, Header } from './layout/header/header';
import { ConfirmDialog } from './shared/components/confirm-dialog/confirm-dialog';

/** Rotas que usam o layout de foco, sem o cabeçalho e o rodapé do site. */
const FOCUS_PREFIX = '/aprender';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, ConfirmDialog],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly router = inject(Router);

  /** Ambiente de aprendizagem: layout enxuto, voltado à leitura. */
  protected readonly focusMode = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url.startsWith(FOCUS_PREFIX)),
    ),
    { initialValue: inject(DOCUMENT).location.pathname.startsWith(FOCUS_PREFIX) },
  );

  constructor() {
    // Compensa o cabeçalho fixo ao rolar até uma âncora.
    inject(ViewportScroller).setOffset([0, HEADER_HEIGHT]);
  }
}
