import { Component } from '@angular/core';
import { AuthService } from '../../services/User/auth.service';

@Component({
  selector: 'app-admin-side-bare',
  standalone: true,
  imports: [],
  templateUrl: './admin-side-bare.component.html',
  styleUrl: './admin-side-bare.component.css',
})
export class AdminSideBareComponent {
  constructor(private authService: AuthService) {}

  // Méthode pour appeler la déconnexion
  onLogout(): void {
    this.authService.logout(); // Déconnecter l'utilisateur
  }

  // Méthode pour vérifier si l'utilisateur est authentifié
  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
}
