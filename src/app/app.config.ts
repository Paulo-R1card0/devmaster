import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
} from '@angular/router';
import { routes } from './app.routes';
import { ThemeService } from './core/theme/theme.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Aplica o tema do perfil ativo antes da primeira renderização.
    provideAppInitializer(() => inject(ThemeService).apply()),
    provideRouter(
      routes,
      // Permite navegar entre as seções da página por âncoras (#cursos, #trilhas...).
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Reexecuta a rolagem ao clicar novamente no link da seção atual.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      // Entrega parâmetros de rota (ex.: :slug) como inputs dos componentes.
      withComponentInputBinding(),
    ),
  ],
};
