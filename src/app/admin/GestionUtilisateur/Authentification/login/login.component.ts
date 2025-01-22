import { Component, Inject } from '@angular/core';

import { Router } from '@angular/router';
import {
  AuthService,
  LoginResponse,
} from '../../../../services/Smed/User/auth.service'; // Adjust the import path if needed
import { HttpClientModule, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { jwtDecode } from 'jwt-decode';
import { CommonModule, NgIf } from '@angular/common';
import { NavbarComponent } from '../../../../navbar/navbar.component';
import { FooterComponent } from '../../../../footer/footer.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    HttpClientModule,
    FormsModule,
    NgIf,
    CommonModule,
    NavbarComponent,
    FooterComponent,
  ], // Add necessary modules here
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  credentials = {
    username: '',
    password: '',
  };
  errorMessage = '';
  passwordVisible: boolean = false;

  constructor(
    @Inject(AuthService) private authService: AuthService,
    private router: Router
  ) {}
  redirectToRegister() {
    this.router.navigate(['/register']);
  }

  // Méthode pour rediriger vers LoginComponent
  redirectToHome() {
    this.router.navigate(['']);
  }
  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  //login avec role
  onSubmit() {
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        console.log('Login successful:', response);

        localStorage.setItem('token', response.token);

        // Décoder le token pour récupérer le rôle
        const decoded: any = jwtDecode(response.token);
        console.log('Decoded Token:', decoded);

        const role = decoded.role; // Récupération du rôle depuis le token
        localStorage.setItem('role', role);

        console.log('User role:', role);

        if (role === 'admin') {
          console.log('Redirecting to admin dashboard...');
          this.router.navigate(['adminDashboard']);
        } else if (role === 'user') {
          console.log('Redirecting to adherent/livres...');
          this.router.navigate(['adherent/livres']);
        } else {
          console.log('Redirecting to default route...');
          this.router.navigate(['/']);
        }

        console.log(role);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Login failed:', error);
        this.errorMessage = `Error: ${
          error.message || 'Invalid username or password.'
        }`;
        alert(this.errorMessage);
      },
    });
  }
}
