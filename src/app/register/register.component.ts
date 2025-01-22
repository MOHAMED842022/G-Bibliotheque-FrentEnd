import { Component, Inject } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common'; // Pour les directives conditionnelles *ngIf
import { FormsModule } from '@angular/forms';
<<<<<<<< HEAD:src/app/admin/GestionUtilisateur/Authentification/register/register.component.ts
import { AuthService } from '../../../../services/Smed/User/auth.service';
import { BrowserModule } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../../../navbar/navbar.component';
import { FooterComponent } from '../../../../footer/footer.component';
========
import { AuthService } from '../services/auth.service';
import { BrowserModule } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
>>>>>>>> hes:src/app/register/register.component.ts

@Component({
  selector: 'app-register',
  standalone: true,
<<<<<<<< HEAD:src/app/admin/GestionUtilisateur/Authentification/register/register.component.ts
  imports: [FormsModule,  CommonModule, NavbarComponent, FooterComponent],
========
  imports: [FormsModule, CommonModule, NavbarComponent, FooterComponent],
>>>>>>>> hes:src/app/register/register.component.ts
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  user = {
    nom: '',
    email: '',
    username: '',
    password: '',
  };
  confirmPassword: string = '';

  constructor(
    @Inject(AuthService) private authService: AuthService,
    private router: Router
  ) {}
  // Méthode pour rediriger vers homeComponent
  redirectToHome() {
    this.router.navigate(['']);
  }
  // Méthode pour rediriger vers LoginComponent
  redirectToLogin() {
    this.router.navigate(['/login']);
  }

  passwordVisible: boolean = false;
  confirmPasswordVisible: boolean = false;

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility() {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  onSubmit() {
    if (this.user.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    this.authService.signup(this.user).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        alert('Registration successful!');
        // Rediriger vers la page de login après un succès
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Error during registration:', error);
        alert('Registration failed. Please try again.');
      },
    });
  }
}
