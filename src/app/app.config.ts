import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideToastr(),
  ],
};
// bootstrapApplication(AdminDashboardComponent, {
//   providers: [provideHttpClient()],
// }).catch((err) => console.error(err));
