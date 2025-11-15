import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { authInterceptor } from './custom/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),//con esto puedes navegar entre componentes en tu pagina web
    provideAnimationsAsync(),//podras usar Angular Material
    importProvidersFrom(HttpClientModule, MatSnackBarModule),//Activa HttpClient para usar servicios REST.
    provideHttpClient(withInterceptors([authInterceptor]))//Configura los interceptores HTTP
  ]
};
