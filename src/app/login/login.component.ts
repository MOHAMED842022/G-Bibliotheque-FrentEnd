import { Component, Inject, OnInit } from '@angular/core';

import { Router } from '@angular/router';
<<<<<<<< HEAD:src/app/admin/GestionUtilisateur/Authentification/login/login.component.ts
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
========
import { AuthService } from '../services/auth.service'; // Adjust the import path if needed
import { HttpClientModule, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { jwtDecode } from 'jwt-decode';
import { CommonModule } from '@angular/common';
import { FooterComponent } from '../footer/footer.component';
import { NavbarComponent } from '../navbar/navbar.component';
>>>>>>>> hes:src/app/login/login.component.ts

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    HttpClientModule,
    FormsModule,
<<<<<<<< HEAD:src/app/admin/GestionUtilisateur/Authentification/login/login.component.ts
   
========
>>>>>>>> hes:src/app/login/login.component.ts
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

        localStorage.setItem('token', response.token);

        // Décoder le token pour récupérer le rôle
        const decoded: any = jwtDecode(response.token);
        // console.log('Decoded Token:', decoded);

        const role = decoded.role; // Récupération du rôle depuis le token
        localStorage.setItem('role', role);

        // console.log('User role:', role);

        if (role === 'admin') {
          console.log('Redirecting to admin dashboard...');
          this.router.navigate(['adminDashboard']);
        } else if (role === 'user') {
<<<<<<<< HEAD:src/app/admin/GestionUtilisateur/Authentification/login/login.component.ts
          console.log('Redirecting to adherent/livres...');
          this.router.navigate(['adherent/livres']);
========
          // Rediriger vers la page User si le rôle est 'user'
          this.router.navigate(['adherentdashboard']);
          //console.log(this.getUserDetails());
>>>>>>>> hes:src/app/login/login.component.ts
        } else {
          console.log('Redirecting to default route...');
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
<<<<<<<< HEAD:src/app/admin/GestionUtilisateur/Authentification/login/login.component.ts
========

  getUserDetails() {
    let username: string;
    username = this.credentials.username;
    return username;
  }
>>>>>>>> hes:src/app/login/login.component.ts
}
