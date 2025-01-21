import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-side-bare',
  standalone: true,
  imports: [],
  templateUrl: './admin-side-bare.component.html',
  styleUrl: './admin-side-bare.component.css',
})
export class AdminSideBareComponent {
  constructor(private authService: AuthService, private router: Router) {}

  // Méthode pour appeler la déconnexion
  onLogout(): void {
    localStorage.clear();
    this.router.navigate(['']);
  }

  // Méthode pour vérifier si l'utilisateur est authentifié
  // isAuthenticated(): boolean {
  //   return this.authService.isAuthenticated();
  // }
}
