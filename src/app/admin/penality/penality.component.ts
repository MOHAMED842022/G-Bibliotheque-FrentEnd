import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdminSideBareComponent } from '../admin-side-bare/admin-side-bare.component';
import { FormsModule } from '@angular/forms';
import {
  penalityService,
  Utilisateur,
} from '../../services/Smed/penality/penality.service';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-penality',
  standalone: true,
  imports: [CommonModule, AdminSideBareComponent, FormsModule],
  templateUrl: './penality.component.html',
  styleUrl: './penality.component.css',
})
export class PenalityComponent implements OnInit {
  utilisateurs: Utilisateur[] = [];
  filteredUtilisateurs: Utilisateur[] = []; // Liste filtrée des utilisateurs
  searchQuery: string = '';
  //Users blocked
  utilisateursBlocked: any[] = []; // Liste des utilisateurs avec comptes bloqués
  filteredUtilisateursBlocked: any[] = [];
  searchQueryBlocked: string = '';

  constructor(private penalityService: penalityService) {}

  ngOnInit(): void {
    this.fetchUtilisateurs();
    this.fetchUtilisateursBlocked();
  }

  fetchUtilisateurs() {
    this.penalityService.getUtilisateurswithPnltyunblockAccount().subscribe({
      next: (data) => {
        this.utilisateurs = data;
        this.filteredUtilisateurs = data; // Ajoutez cette ligne pour initialiser filteredUtilisateurs
      },
      error: (err) =>
        console.error('Erreur lors du chargement des utilisateurs', err),
    });
  }
  fetchUtilisateursBlocked(): void {
    this.penalityService.getBlockedUsers().subscribe((data) => {
      this.utilisateursBlocked = data;
      this.filteredUtilisateursBlocked = data;
    });
  }

  resetPenalite(utilisateur: Utilisateur) {
    this.penalityService.resetPenalite(utilisateur.id).subscribe({
      next: () => {
        utilisateur.penalite = 0; // Mise à jour locale
        alert(`Pénalité de ${utilisateur.nom} remise à 0.`);
        this.fetchUtilisateurs();
      },
      error: (err) => console.error('Erreur lors de la remise à zéro', err),
    });
  }
  filterUtilisateurs(): void {
    if (this.searchQuery.trim() === '') {
      this.filteredUtilisateurs = this.utilisateurs;
    } else {
      this.filteredUtilisateurs = this.utilisateurs.filter(
        (utilisateur) =>
          (utilisateur.nom &&
            utilisateur.nom
              .toLowerCase()
              .includes(this.searchQuery.toLowerCase())) ||
          (utilisateur.email &&
            utilisateur.email
              .toLowerCase()
              .includes(this.searchQuery.toLowerCase())) ||
          utilisateur.id.toString().includes(this.searchQuery)
      );
    }
  }

  filterUtilisateursBlocked(): void {
    this.filteredUtilisateursBlocked = this.utilisateursBlocked.filter(
      (utilisateur) =>
        utilisateur.nom
          .toLowerCase()
          .includes(this.searchQueryBlocked.toLowerCase()) ||
        utilisateur.email
          .toLowerCase()
          .includes(this.searchQueryBlocked.toLowerCase())
    );
  }

  blockAccount(utilisateur: any): void {
    if (!utilisateur || !utilisateur.id) {
      console.error('Utilisateur invalide');
      return;
    }

    this.penalityService
      .blockUser(utilisateur.id)
      .pipe(
        catchError((error) => {
          console.error('Erreur lors du blocage du compte:', error.message);
          return of(null); // Gestion d'erreur pour éviter un crash
        })
      )
      .subscribe({
        next: (response) => {
          if (response) {
            console.log('Compte bloqué avec succès:', response);

            // Appel à la méthode pour charger immédiatement la liste des utilisateurs après blocage
          }
          this.fetchUtilisateurs();
        },
        error: (error) => {
          console.error('Erreur lors du blocage du compte:', error.message);
        },
      });
  }

  unblockAccount(utilisateur: any): void {
    if (!utilisateur || !utilisateur.id) {
      console.error('Utilisateur invalide');
      return;
    }

    this.penalityService
      .unblockUser(utilisateur.id)
      .pipe(
        catchError((error) => {
          console.error('Erreur lors du blocage du compte:', error.message);
          return of(null); // Gestion d'erreur pour éviter un crash
        })
      )
      .subscribe({
        next: (response) => {
          if (response) {
            console.log('Compte unbloqué avec succès:', response);

            // Appel à la méthode pour charger immédiatement la liste des utilisateurs après blocage
          }
          this.resetPenalite(utilisateur);
          this.fetchUtilisateursBlocked();
        },
        error: (error) => {
          console.error('Erreur lors du blocage du compte:', error.message);
        },
      });
  }

  // lockAccount(utilisateur: Utilisateur) {
  //   this.penalityService.lockAccount(utilisateur.id).subscribe({
  //     next: () => {
  //       utilisateur.accountNonLocked = false; // Mise à jour locale
  //       alert(`Compte de ${utilisateur.nom} verrouillé.`);
  //     },
  //     error: (err) =>
  //       console.error('Erreur lors du verrouillage du compte', err),
  //   });
  // }
}
