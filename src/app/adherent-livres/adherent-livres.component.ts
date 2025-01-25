import { Component, OnInit } from '@angular/core';
import { Livre } from '../models/livre';
import { LivreService } from '../services/livre.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationComponent } from '../notification/notification.component';
import { AdherentService } from '../services/adherent.service';
import { Observable } from 'rxjs';
import { AdherentSidebarComponent } from '../adherent/adherent-sidebar/adherent-sidebar.component';

@Component({
  selector: 'app-adherent-livres',
  standalone: true,
  imports: [
    AdherentSidebarComponent,
    CommonModule,
    FormsModule,
    NotificationComponent,
  ],
  templateUrl: './adherent-livres.component.html',
  styleUrl: './adherent-livres.component.css',
})
export class AdherentLivresComponent implements OnInit {
  isSidebarExpanded: boolean = false;
  livres: Livre[] = [];
  filteredLivres: Livre[] = [];
  searchBy: string = 'titre'; // Default search criterion
  searchValue: string = ''; // Input text value
  selectedLivre: Livre;
  errorMessage: string = '';

  constructor(
    private livreService: LivreService,
    private adherentService: AdherentService
  ) {}

  ngOnInit(): void {
    this.getLivres();
  }

  getLivres(): void {
    this.livreService.getLivresList().subscribe(
      (data) => {
        this.livres = data;
        this.filteredLivres = data; // Initialize filtered list
        // console.log(data);
      },
      (error) => {
        console.error('Erreur lors de la récupération des livres:', error);
        this.errorMessage = 'Impossible de récupérer les livres.';
      }
    );
  }

  onSearch(): void {
    if (!this.searchValue.trim()) {
      this.filteredLivres = this.livres; // Reset to full list if input is empty
      return;
    }

    this.filteredLivres = this.livres.filter((livre) =>
      livre[this.searchBy]
        .toLowerCase()
        .includes(this.searchValue.toLowerCase())
    );
  }

  setSelectedLivre(livre: Livre): void {
    this.selectedLivre = livre;
  }
  createEmprunte(selectedLivreId: number): void {
    let errorMessage: string | null = null;
    //const utilisateurId = 2;
    this.adherentService.emprunterLivre(selectedLivreId).subscribe({
      next: (data) => {
        alert(`Demande d'emprunt envoyée avec succès`);
        //console.log('Reservation response:', data);
        errorMessage = null;
        this.getLivres();
      },
      error: (error) => {
        errorMessage =
          error.error?.message ||
          'Vous ne pouvez pas emprunter plus de deux livres';
        console.error('Reservation error:', errorMessage);
        alert(errorMessage);
      },
    });
  }
  createReservation(selectedLivreId: number): void {
    let errorMessage: string | null = null;
    this.adherentService.reserverLivre(selectedLivreId).subscribe({
      next: (data) => {
        alert(`Demande de réservation envoyée avec succès`);
        //console.log('Reservation response:', data);
        errorMessage = null;
      },
      error: (error) => {
        errorMessage =
          error.error?.message ||
          'Une erreur est survenue lors de la réservation.';
        console.error('Reservation error:', errorMessage);
        alert(errorMessage);
      },
    });
  }
}
