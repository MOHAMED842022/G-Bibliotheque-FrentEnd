import { NavbarComponent } from './navbar/navbar.component';
import { Routes } from '@angular/router';
import { LoginComponent } from './Utilisateur/login/login.component';
import { RegisterComponent } from './Utilisateur/register/register.component';
import { HomeComponent } from './home/home.component';
import { DashboardAdminComponent } from './admin/dashboard-admin/dashboard-admin.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dashboardadmin', component: DashboardAdminComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },

  // { path: '', component: HomeComponent },
  // { path: 'login', component: LoginComponent },
  //{ path: '**', redirectTo: '/login' },
  // { path: 'registration', component: RegistrationComponent },
  //{ path: '', redirectTo: '/login', pathMatch: 'full' },

  // { path: 'register', component: RegisterComponent }, // Route pour le RegisterComponent
  // { path: '', redirectTo: '/register', pathMatch: 'full' }, // Redirection par défaut
  // { path: '**', redirectTo: '/login' } // Gérer les routes inconnues
];
