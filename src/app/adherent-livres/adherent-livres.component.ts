import { Component, OnInit, TemplateRef } from '@angular/core';
import { AdherentSidebarComponent } from '../adherent-sidebar/adherent-sidebar.component';
import { Livre } from '../livre';
import { LivreService } from '../livre.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationComponent } from '../notification/notification.component';
import { AdherentService } from '../adherent.service';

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
  createEmprunte(selectedLivreId: number) {
    const utilisateurId = 1;
    this.adherentService
      .emprunterLivre({
        livreId: selectedLivreId,
        utilisateurId: utilisateurId,
      })
      .subscribe(
        (data) => {
          alert(`Demande d'emprunt envoyée avec succès`);
          console.log(data);
          this.errorMessage = null;
          this.getLivres();
        },
        (err) => {
          this.errorMessage = err.error.message;
          alert('Vous ne pouvez pas emprunter plus de deux livres');
          console.log(this.errorMessage);
        }
      );
  }
  createReservation(selectedLivreId: number): void {
    const utilisateurId = 1; // Assuming this is retrieved or hardcoded for now
    let errorMessage: string | null = null;

    this.adherentService
      .reserverLivre(utilisateurId, selectedLivreId)
      .subscribe({
        next: (data) => {
          alert(`Demande de réservation envoyée avec succès`);
          console.log('Reservation response:', data);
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
