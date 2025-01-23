import { Component, OnInit } from '@angular/core';
import { AdherentSidebarComponent } from '../adherent-sidebar/adherent-sidebar.component';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { NotificationComponent } from '../../notification/notification.component';
@Component({
  selector: 'app-adherent-dashboard',
  standalone: true,
  imports: [AdherentSidebarComponent, CommonModule, NotificationComponent],
  templateUrl: './adherent-dashboard.component.html',
  styleUrl: './adherent-dashboard.component.css',
})
export class AdherentDashboardComponent {
  totalLivresEmprunts: number = 0;
  totalLivresReserve: number = 0;
  totalEmpruntsValide: number = 0;
  stats: Array<{ title: string; value: number; colorClass: string }> = [];
  constructor(private dashboardService: DashboardService) {}
  ngOnInit(): void {
    this.getTotalLivresEmpruntes();
    this.getTotalLivresReserver();
    this.getTotalEmpruntesValide();
  }

  getTotalLivresEmpruntes(): void {
    this.dashboardService.getTotalLivresEmpruntes().subscribe({
      next: (data) => {
        this.totalLivresEmprunts = data;
        this.stats.push({
          title: 'TOTAL DES LIVRES EMPRUNTÉS',
          value: this.totalLivresEmprunts,
          colorClass: 'green-card',
        });
      },
      error: (err) => {
        console.error('Error fetching stats:', err);
      },
    });
  }
  getTotalLivresReserver(): void {
    this.dashboardService.getTotalLivresReserve().subscribe({
      next: (data) => {
        this.totalLivresReserve = data;
        this.stats.push({
          title: 'LIVRES RESERVÉS',
          value: this.totalLivresReserve,
          colorClass: 'blue-card',
        });
      },
      error: (err) => {
        console.error('Error fetching stats:', err);
      },
    });
  }
  getTotalEmpruntesValide(): void {
    this.dashboardService.getTotalEmpruntesValide().subscribe({
      next: (data) => {
        this.totalEmpruntsValide = data;
        this.stats.push({
          title: 'LIVRES A RÉCUPÉRER',
          value: this.totalEmpruntsValide,
          colorClass: 'red-card',
        });
      },
      error: (err) => {
        console.error('Error fetching stats:', err);
      },
    });
  }
}
