import { NavbarComponent } from './navbar/navbar.component';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './Utilisateur/Athentification/login/login.component';
import { RegisterComponent } from './Utilisateur/Athentification/register/register.component';
import { HomeComponent } from './home/home.component';
import { AdherentDashboardComponent } from './adherent-dashboard/adherent-dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';
import { AdminSideBareComponent } from './admin/admin-side-bare/admin-side-bare.component';
import { UserListComponent } from './Utilisateur/user-list/user-list.component';
import { UserDetailsComponent } from './Utilisateur/user-details/user-details.component';
import { EditUserComponent } from './Utilisateur/edit-user/edit-user.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';

// export const routes: Routes = [
//   { path: '', component: HomeComponent },
//   { path: 'dashboardadmin', component: DashboardAdminComponent },
//   { path: 'register', component: RegisterComponent },
//   { path: 'login', component: LoginComponent },
//   { path: 'adherent/livres', component: AdherentDashboardComponent },

// ];

export const routes: Routes = [
  { path: 'sidebare', component: AdminSideBareComponent },
  {
    path: 'userdetail/:id',
    component: UserDetailsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
  },
  { path: 'login', component: LoginComponent },
  {
    path: 'listUser',
    component: UserListComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' }, // Rôle requis pour accéder à cette route
  },
  {
    path: 'adherent/livres',
    component: AdherentDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'user' }, // Rôle requis pour accéder à cette route
  },
  { path: 'register', component: RegisterComponent },
  { path: '', component: HomeComponent },
  { path: '*sidebare*', redirectTo: '', pathMatch: 'full' },
  { path: '', component: HomeComponent },
  {
    path: 'edit-user/:id',
    component: EditUserComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' }, // Rôle requis pour accéder à cette route },
  },
  { path: 'dash', component: AdminDashboardComponent },
];
