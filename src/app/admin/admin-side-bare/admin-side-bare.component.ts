import { ProfileServiceService } from '../../services/Smed/User/profile-service.service';
import { Component } from '@angular/core';
import { AuthService } from '../../services/Smed/User/auth.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-admin-side-bare',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, // Pour les formulaires réactifs
    RouterModule, // Pour la navigation
    HttpClientModule,
    AdminSideBareComponent,
    NavbarComponent,
  ],
  templateUrl: './admin-side-bare.component.html',
  styleUrl: './admin-side-bare.component.css',
})
export class AdminSideBareComponent {
  constructor(
    private authService: AuthService,
    // private routes: Routes,
    private route: ActivatedRoute,
    private router: Router,
    private profileService: ProfileServiceService
  ) {}

  // Méthode pour appeler la déconnexion
  onLogout(): void {
    this.authService.logout(); // Déconnecter l'utilisateur
  }

  // Méthode pour vérifier si l'utilisateur est authentifié
  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
  goProfile(): void {
    this.router.navigate(['profile']); // Navigue vers la route '/profile'
  }
}
