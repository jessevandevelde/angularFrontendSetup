import type { ApplicationConfig } from '@angular/core';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { routes } from './app/app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([])),
    provideStore(),
    provideEffects(),
    importProvidersFrom(
      StoreDevtoolsModule.instrument({
        name: '{{PROJECT_NAME}}', // Placeholder for your project title
        maxAge: 25,
        logOnly: false,
        serialize: true,
        connectInZone: true,
      }),
    ),
  ],
};
