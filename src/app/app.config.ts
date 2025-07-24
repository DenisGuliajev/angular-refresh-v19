import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient} from '@angular/common/http';
import {provideCharts} from 'ng2-charts';
import {CategoryScale,LinearScale, LineController, LineElement, PointElement, Tooltip} from 'chart.js';


export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideCharts({
      registerables: [LineController, CategoryScale, LinearScale, PointElement, LineElement, Tooltip]
    }),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes)
  ]
};
