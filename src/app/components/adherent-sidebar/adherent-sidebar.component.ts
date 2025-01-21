import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adherent-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adherent-sidebar.component.html',
  styleUrl: './adherent-sidebar.component.css',
})
export class AdherentSidebarComponent {
  constructor(private router: Router) {}

  logout() {
    localStorage.clear();
    this.router.navigate(['']);
  }
}
