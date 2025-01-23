import { Component, OnInit } from '@angular/core';
import { AdherentService } from '../services/adherent.service';
import { CommonModule } from '@angular/common';
import { AdherentSidebarComponent } from '../adherent/adherent-sidebar/adherent-sidebar.component';

@Component({
  selector: 'app-adherent-historique',
  standalone: true,
  imports: [CommonModule, AdherentSidebarComponent],
  templateUrl: './adherent-historique.component.html',
  styleUrl: './adherent-historique.component.css',
})
export class AdherentHistoriqueComponent implements OnInit {
  historique: any[] = [];

  constructor(private adherentService: AdherentService) {}

  ngOnInit(): void {
    this.getHistorique();
  }

  getHistorique(): void {
    this.adherentService.getUtlisateurEmpruntsHistory().subscribe(
      (data) => {
        this.historique = data;
        // console.log('Historique:', data);
      },
      (error) => {
        console.error('Error fetching historique:', error);
      }
    );
  }
}
