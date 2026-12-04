import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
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
