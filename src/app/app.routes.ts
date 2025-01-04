import { NavbarComponent } from './navbar/navbar.component';
import { Routes } from '@angular/router';
import { AccueilComponent } from './accueil/accueil.component';
import { AdherentLivresComponent } from './adherent-livres/adherent-livres.component';

export const routes: Routes = [
  { path: '', component: AccueilComponent },
  { path: 'adherent/livres', component: AdherentLivresComponent },
];
