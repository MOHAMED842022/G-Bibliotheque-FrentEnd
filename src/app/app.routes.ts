import { NavbarComponent } from './navbar/navbar.component';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './admin/GestionUtilisateur/Authentification/login/login.component';
import { RegisterComponent } from './admin/GestionUtilisateur/Authentification/register/register.component';
import { HomeComponent } from './home/home.component';
import { AdherentDashboardComponent } from './adherent/adherent-dashboard/adherent-dashboard.component';
import { AuthGuard } from './admin/guards/auth.guard';
import { RoleGuard } from './admin/guards/role.guard';
import { AdminSideBareComponent } from './admin/admin-side-bare/admin-side-bare.component';
import { UserListComponent } from './admin/GestionUtilisateur/user-list/user-list.component';
import { UserDetailsComponent } from './admin/GestionUtilisateur/user-details/user-details.component';
import { EditUserComponent } from './admin/GestionUtilisateur/edit-user/edit-user.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { LivreListComponent } from './admin/GestionLivre/livre-list/livre-list.component';
import { ModifierLivreComponent } from './admin/GestionLivre/modifier-livre/modifier-livre.component';
import { AddLivreComponent } from './admin/GestionLivre/add-livre/add-livre.component';
import { EmpruntListComponent } from './admin/GestionEmprunt/Emprunts/emprunt-list/emprunt-list.component';
import { PenalityComponent } from './admin/penality/penality.component';

// export const routes: Routes = [
//   { path: '', component: HomeComponent },
//   { path: 'dashboardadmin', component: DashboardAdminComponent },
//   { path: 'register', component: RegisterComponent },
//   { path: 'login', component: LoginComponent },
//   { path: 'adherent/livres', component: AdherentDashboardComponent },

// ];

export const routes: Routes = [
  { path: '', component: HomeComponent }, // Default route
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'userdetail/:id',
    component: UserDetailsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'listUser',
    component: UserListComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'edit-user/:id',
    component: EditUserComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'adminDashboard',
    component: AdminDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [AuthGuard],
    // data: { roles: ['admin', 'user'] },
  },
  {
    path: 'adherent/livres',
    component: AdherentDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'user' },
  },
  {
    path: 'list-livre',
    component: LivreListComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  }, // Wildcard route
  { path: 'livres', component: LivreListComponent },
  {
    path: 'update-livre/:id',
    component: ModifierLivreComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'add-livre',
    component: AddLivreComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'listemprunt',
    component: EmpruntListComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'penality',
    component: PenalityComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },

  { path: '', redirectTo: 'list-livre', pathMatch: 'full' },

  { path: '**', redirectTo: '', pathMatch: 'full' }, // Wildcard route
];
