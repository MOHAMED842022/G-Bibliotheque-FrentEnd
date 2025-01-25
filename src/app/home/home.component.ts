import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { AuthService } from '../services/Smed/User/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  backgroundImage: string = '/assets/logo.png';
  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    if (localStorage.getItem('role') == 'user') {
      this.router.navigate(['adherentdashboard']);
    } else if (localStorage.getItem('role') == 'admin') {
      this.router.navigate(['dashboardadmin']);
    }
  }
  // Méthode pour rediriger vers RegisterComponent
  redirectToRegister() {
    this.router.navigate(['/register']);
  }

  // Méthode pour rediriger vers LoginComponent
  redirectToLogin() {
    this.router.navigate(['/login']);
  }
}
