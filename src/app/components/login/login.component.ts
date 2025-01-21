import { Component, Inject, OnInit } from '@angular/core';

import { Router } from '@angular/router';
import { AuthService, LoginResponse } from '../../services/auth.service'; // Adjust the import path if needed
import { HttpClientModule, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { jwtDecode } from 'jwt-decode';
import { CommonModule, NgIf } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    HttpClientModule,
    FormsModule,
    CommonModule,
    NavbarComponent,
    FooterComponent,
  ], // Add necessary modules here
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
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

  ngOnInit(): void {}

  checkIfLoggedIn(): void {}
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
        //  console.log('Login successful:', response);

        // Vérifiez la réponse et redirigez en fonction du rôle

        // Stocker le token et le rôle dans localStorage
        // localStorage.setItem('token', response.token);
        // Accédez directement au rôle ici
        // const role = response.role;
        // localStorage.setItem('role', role);

        // console.log(role);
        localStorage.setItem('token', response.token);

        // Décoder le token pour récupérer le rôle
        const decoded: any = jwtDecode(response.token);
        // console.log('Decoded Token:', decoded);

        const role = decoded.role; // Récupération du rôle depuis le token
        localStorage.setItem('role', role);

        // console.log('User role:', role);

        if (role === 'admin') {
          // Rediriger vers la page Admin si le rôle est 'admin'
          this.router.navigate(['dashboardadmin']);
        } else if (role === 'user') {
          // Rediriger vers la page User si le rôle est 'user'
          this.router.navigate(['adherentdashboard']);
          //console.log(this.getUserDetails());
        } else {
          // Si le rôle est inconnu, vous pouvez rediriger vers une page par défaut ou un message d'erreur
          this.router.navigate(['/']);
        }

        //console.log(role);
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

  getUserDetails() {
    let username: string;
    username = this.credentials.username;
    return username;
  }
}
