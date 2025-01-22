import { Routes } from '@angular/router';
import { AdherentLivresComponent } from './adherent-livres/adherent-livres.component';
import { HomeComponent } from './home/home.component';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { AdherentDashboardComponent } from './adherent-dashboard/adherent-dashboard.component';
import { AdherentEmpruntsComponent } from './adherent-emprunts/adherent-emprunts.component';
import { AuthService } from './services/auth.service';
import { AdherentHistoriqueComponent } from './adherent-historique/adherent-historique.component';

export const routes: Routes = [
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: '', component: HomeComponent },
  {
    path: 'dashboardadmin',
    component: DashboardAdminComponent,
    canActivate: [AuthService],
  },
  {
    path: 'adherentdashboard',
    component: AdherentDashboardComponent,
    canActivate: [AuthService],
  },
  {
    path: 'adherentlivres',
    component: AdherentLivresComponent,
    canActivate: [AuthService],
  },

  {
    path: 'adherentemprunts',
    component: AdherentEmpruntsComponent,
    canActivate: [AuthService],
  },
  {
    path: 'adherenthistorique',
    component: AdherentHistoriqueComponent,
    canActivate: [AuthService],
  },
];
