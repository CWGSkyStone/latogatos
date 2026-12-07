/*
* File: main.ts
* Author: Szabó József
* Copyright: 2026, Szabó József
* Group: SZOFT-II/N
* Date: 2026-12-07
* Github: https://github.com/CWGSkyStone/latogatos
* Licenc: MIT
*/

import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { routes } from './app/app.routes';

bootstrapApplication(App, { providers: [provideRouter(routes)] })
  .catch((error: unknown) => console.error(error));
