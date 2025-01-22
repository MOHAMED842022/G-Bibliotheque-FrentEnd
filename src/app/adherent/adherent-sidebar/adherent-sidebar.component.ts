import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { ProfileServiceService } from '../../services/Smed/User/profile-service.service';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

@Component({
  selector: 'app-adherent-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adherent-sidebar.component.html',
  styleUrl: './adherent-sidebar.component.css',
})
export class AdherentSidebarComponent {
  constructor(private routes: Router) {}
  goProfile(): void {
    this.routes.navigate(['profile']); // Navigue vers la route '/profile'
  }
}
