import { Component, OnInit, TemplateRef } from '@angular/core';
import { AdherentSidebarComponent } from '../adherent-sidebar/adherent-sidebar.component';
import { Livre } from '../livre';
import { LivreService } from '../livre.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationComponent } from '../notification/notification.component';
import { EmprunteService } from '../emprunte.service';

@Component({
  selector: 'app-adherent-dashboard',
  standalone: true,
  imports: [
    AdherentSidebarComponent,
    CommonModule,
    FormsModule,
    NotificationComponent,
  ],
  templateUrl: './adherent-dashboard.component.html',
  styleUrl: './adherent-dashboard.component.css',
})
export class AdherentDashboardComponent implements OnInit {
  isSidebarExpanded: boolean = false;
  livres: Livre[] = [];
  filteredLivres: Livre[] = [];
  searchBy: string = 'titre'; // Default search criterion
  searchValue: string = ''; // Input text value
  selectedLivre: Livre;

  constructor(
    private livreService: LivreService,
    private emprunteService: EmprunteService
  ) {}

  ngOnInit(): void {
    this.getLivres();
  }

  getLivres(): void {
    this.livreService.getLivresList().subscribe((data) => {
      this.livres = data;
      this.filteredLivres = data; // Initialize filtered list
    });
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
    this.emprunteService
      .emprunterLivre({
        livreId: selectedLivreId,
        utilisateurId: 1,
      })
      .subscribe({
        next: (response) => {
          alert(`demande d'emprunt envoyée avec succès`);
          console.log(response);
        },
        error: (error) => {
          alert('Vous ne pouvez emprunter que deux livres maximum');
          console.log(error);
        },
      });
    console.log(selectedLivreId);
  }
  reserver(id: number): void {}
}
