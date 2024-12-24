import { Routes } from '@angular/router';
import { AdherentDashboardComponent } from './adherent-dashboard/adherent-dashboard.component';
import { AccueilComponent } from './accueil/accueil.component';

export const routes: Routes = [
  { path: '', component: AccueilComponent },
  { path: 'adherent/livres', component: AdherentDashboardComponent },
];
