import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  constructor(private router: Router) {}

  // Méthode pour rediriger vers RegisterComponent
  redirectToRegister() {
    this.router.navigate(['/register']);
  }

  // Méthode pour rediriger vers LoginComponent
  redirectToLogin() {
    this.router.navigate(['/login']);
  }
  redirectToHome() {
    this.router.navigate(['']);
  }
}
