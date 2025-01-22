import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdminSideBareComponent } from '../../../admin-side-bare/admin-side-bare.component';
import { GestionEmpruntService } from '../../../../services/Smed/Emprunter/gestion-emprunt.service';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-emprunt-list',
  standalone: true,
  imports: [CommonModule, AdminSideBareComponent, CommonModule, FormsModule],
  templateUrl: './emprunt-list.component.html',
  styleUrl: './emprunt-list.component.css',
})
export class EmpruntListComponent implements OnInit {
  activeBorrows: any[] = [];
  overdueBorrows: any[] = [];
  returnPendingBorrows: any[] = [];
  errorMessage: string = '';
  filteredBorrows: any[] = [];
  searchTerm: string = '';

  constructor(private borrowService: GestionEmpruntService) {}

  ngOnInit(): void {
    this.loadActiveBorrows();
    this.loadOverdueBorrows();
  }

  loadActiveBorrows() {
    this.borrowService.getActiveBorrows().subscribe({
      next: (data) => {
        this.activeBorrows = data;
        this.filteredBorrows = data; // Initialisation de la liste filtrée
      },
      error: (error) => {
        this.errorMessage = `Erreur : ${error.message}`;
      },
    });
  }

  filterBorrows() {
    const term = this.searchTerm.toLowerCase();
    this.filteredBorrows = this.activeBorrows.filter(
      (borrow) =>
        borrow.utilisateur.username.toLowerCase().includes(term) ||
        borrow.livre.titre.toLowerCase().includes(term)
    );
  }

  // .........................;

  loadOverdueBorrows(): void {
    this.borrowService.getOverdueBorrows().subscribe(
      (data) => {
        console.log('Données reçues des emprunts en retard :', data);

        this.overdueBorrows = data.map((borrow) => {
          const daysLate = this.calculateDaysLate(borrow.dateLimite);
          const penalty = this.calculatePenalty(borrow.dateLimite);

          console.log(
            `Emprunt ID ${borrow.id} - Days Late: ${daysLate}, Penalty: ${penalty}`
          );

          return {
            ...borrow,
            daysLate,
            penalty,
          };
        });
      },
      (error) => {
        console.error(
          'Erreur lors du chargement des emprunts en retard :',
          error
        );
      }
    );
  }
  //VAlider retour avec application de penality
  onValidateReturnWithPenalty(empruntId: number): void {
    const data = { borrowId: empruntId };

    if (
      confirm(
        `Êtes-vous sûr de vouloir valider le retour de cet emprunt avec une pénalité ?`
      )
    ) {
      this.borrowService.returnBorrowWithPenalty(data).subscribe({
        next: (response) => {
          console.log('Retour validé avec pénalité:', response);
          alert('Retour validé avec pénalité calculée !');
          this.loadOverdueBorrows(); // Recharge les emprunts en retard après validation
        },
        error: (error) => {
          console.error('Erreur lors de la validation avec pénalité:', error);

          let errorMessage =
            'Une erreur inattendue est survenue. Veuillez réessayer plus tard.';
          if (error instanceof HttpErrorResponse) {
            if (error.status === 401) {
              errorMessage = 'Non autorisé : Veuillez vous reconnecter.';
            } else if (error.status === 403) {
              errorMessage =
                "Accès refusé : Vous n'avez pas les permissions nécessaires.";
            } else if (error.status === 404) {
              errorMessage =
                'Ressource introuvable. Veuillez vérifier les informations.';
            } else if (error.status >= 500) {
              errorMessage = 'Erreur serveur : Veuillez réessayer plus tard.';
            }
          }
          alert(errorMessage);
        },
      });
    }
  }

  // onValidateReturnWithPenalty(empruntId: number): void {
  //   const data = { borrowId: empruntId };

  //   if (
  //     confirm(
  //       `Êtes-vous sûr de vouloir valider le retour de cet emprunt avec une pénalité ?`
  //     )
  //   ) {
  //     this.borrowService.returnBorrowWithPenalty(data).subscribe({
  //       next: (response) => {
  //         console.log('Retour validé avec pénalité:', response);
  //         alert('Retour validé avec pénalité calculée !');
  //         this.loadOverdueBorrows(); // Recharge les emprunts en retard après validation
  //       },
  //       error: (error) => {
  //         console.error('Erreur lors de la validation avec pénalité:', error);
  //         if (error.status === 401) {
  //           alert(
  //             'Non autorisé : Votre session a expiré, veuillez vous reconnecter.'
  //           );
  //         } else if (error.status === 403) {
  //           alert(
  //             "Accès refusé : Vous n'avez pas les permissions nécessaires."
  //           );
  //         } else {
  //           alert(
  //             `Une erreur inattendue est survenue lors de la validation. Détails : ${
  //               error.message || error
  //             }`
  //           );
  //         }
  //       },
  //     });
  //   }
  // }

  // onValidateReturnWithPenalty(empruntId: number): void {
  //   const data = { borrowId: empruntId };

  //   if (
  //     confirm(`Êtes-vous sûr de vouloir valider le retour de cet emprunt ?`)
  //   ) {
  //     this.borrowService.returnBorrowWithPenalty(data).subscribe({
  //       next: () => {
  //         alert('Retour validé avec pénalité calculée !');
  //         this.loadOverdueBorrows();
  //       },
  //       error: (error) => {
  //         console.error('Erreur lors de la validation avec pénalité:', error);
  //         alert(
  //           `Une erreur est survenue lors de la validation. Détails : ${
  //             error.message || error
  //           }`
  //         );
  //       },
  //     });
  //   }
  // }
  //VAlider retour
  onValidateReturn(empruntId: number) {
    this.borrowService.validateReturnByAdmin(empruntId).subscribe({
      next: (response) => {
        console.log('Retour validé avec succès:', response);
        alert('Confirmation effectuée avec succès !'); // Alerte de confirmation
        this.loadActiveBorrows(); // Recharger la liste après validation
      },
      error: (error) => {
        console.error('Erreur lors de la validation:', error);
        if (error.status === 401) {
          alert(
            'Non autorisé : Votre session a expiré, veuillez vous reconnecter.'
          );
        } else if (error.status === 403) {
          alert("Accès refusé : Vous n'avez pas les permissions nécessaires.");
        } else {
          alert('Une erreur inattendue est survenue. Veuillez réessayer.');
        }
      },
    });
  }

  showDetails(id: number): void {
    console.log(`Afficher détails pour l'emprunt : ${id}`);
  }
  // Logique pour afficher les détails de l'emprunt RETARDER
  showDetailsR(borrowId: number): void {
    console.log("Afficher les détails de l'emprunt avec l'ID :", borrowId);
  }

  // onValidateReturnWithPenalty(empruntId: number, dateLimete: string): void {
  //   const penalty = this.calculatePenalty(dateLimete);
  //   const data = {
  //     borrowId: empruntId,
  //     penalite: penalty,
  //   };
  // Demander confirmation avant de valider
  //   if (
  //     confirm(
  //       `Êtes-vous sûr de vouloir appliquer une pénalité de ${penalty} à cet emprunt ?`
  //     )
  //   ) {
  //     this.borrowService.returnBorrowWithPenalty(data).subscribe({
  //       next: () => {
  //         alert('Retour validé avec pénalité !');
  //         this.loadOverdueBorrows();
  //       },
  //       error: (error) => {
  //         console.error('Erreur lors de la validation avec pénalité:', error);
  //         if (error.status) {
  //           alert(`Erreur ${error.status}: ${error.statusText}`);
  //         }
  //         alert(
  //           `Une erreur est survenue lors de la validation. Détails : ${
  //             error.message || error
  //           }`
  //         );
  //       },
  //     });
  //   }
  // }

  // onValidateReturnWithPenalty(empruntId: number, dateLimete: string): void {
  //   const penalty = this.calculatePenalty(dateLimete);
  //   const data = {
  //     borrowId: empruntId,
  //     penalite: penalty,
  //   };
  // Demander confirmation avant de valider
  //   if (
  //     confirm(
  //       `Êtes-vous sûr de vouloir appliquer une pénalité de ${penalty} à cet emprunt ?`
  //     )
  //   ) {
  //     this.borrowService.returnBorrowWithPenalty(data).subscribe({
  //       next: () => {
  //         alert('Retour validé avec pénalité !');
  //         this.loadOverdueBorrows(); // Recharge les emprunts actifs après validation
  //       },
  //       error: (error) => {
  //         console.error('Erreur lors de la validation avec pénalité:', error); // Affiche plus d'informations sur l'erreur
  //         alert(
  //           `Une erreur est survenue lors de la validation. Détails : ${
  //             error.message || error
  //           }`
  //         );
  //       },
  //     });
  //   }
  // }
  //   this.borrowService.returnBorrowWithPenalty(data).subscribe({
  //     next: () => {
  //       alert('Retour validé avec pénalité !');
  //       this.loadOverdueBorrows(); // Recharge les emprunts
  //     },
  //     error: (error) => {
  //       console.error('Erreur lors de la validation avec pénalité :', error);
  //       alert('Une erreur est survenue lors de la validation.');
  //     },
  //   });
  // }

  calculateDaysLate(dateLimete: string): number {
    // Vérifier si la date limite est fournie
    if (!dateLimete) {
      console.error('Date limite manquante ou invalide :', dateLimete);
      return 0; // Si la date limite est manquante, retourner 0
    }

    // Convertir la date limite en objet Date
    const dateLimiteObj = new Date(dateLimete);
    if (isNaN(dateLimiteObj.getTime())) {
      console.error('Date limite invalide :', dateLimete);
      return 0; // Si la conversion échoue, retourner 0
    }

    // Obtenir la date actuelle
    const currentDate = new Date();

    // Calculer la différence de temps entre la date actuelle et la date limite
    const diffTime = currentDate.getTime() - dateLimiteObj.getTime();

    // Convertir la différence de temps en jours
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Retourner la différence en jours, mais ne jamais retourner un nombre négatif (pas de retard)
    return diffDays > 0 ? diffDays : 0; // Si la différence est positive, c'est un retard, sinon 0
  }

  // Fonction de calcul de pénalité
  calculatePenalty(dateLimete: string): number {
    if (!dateLimete) {
      console.error('Date limite manquante ou invalide :', dateLimete);
      return 0;
    }

    const dateParts = dateLimete.split('-');
    if (dateParts.length !== 3) {
      console.error('Format de date invalide :', dateLimete);
      return 0;
    }
    const day = dateParts[2].padStart(2, '0');
    const month = dateParts[1].padStart(2, '0');
    const year = dateParts[0];

    const formattedDate = `${year}-${month}-${day}`;
    const due = new Date(formattedDate);

    if (isNaN(due.getTime())) {
      console.error('Date limite invalide :', dateLimete);
      return 0;
    }

    const currentDate = new Date();
    const diffTime = currentDate.getTime() - due.getTime();
    const daysLate = Math.floor(diffTime / (1000 * 3600 * 24));

    if (daysLate <= 0) {
      return 0; // Pas de retard
    }

    const penaltyPerDay = 2; // Exemple : 5 EUR par jour de retard
    const penalty = daysLate * penaltyPerDay;

    return penalty;
  }

  // Calculer la pénalité pour cet emprunt

  // calculatePenalty(dateLimete: string): number {
  //   if (!dateLimete) {
  //     console.error('Date limite manquante ou invalide :', dateLimete);
  //     return 0;
  //   }

  //   const dateParts = dateLimete.split('/');
  //   if (dateParts.length !== 3) {
  //     console.error('Format de date invalide :', dateLimete);
  //     return 0;
  //   }
  //   const day = dateParts[0].padStart(2, '0'); // Ensure two-digit day
  //   const month = dateParts[1].padStart(2, '0'); // Ensure two-digit month
  //   const year = dateParts[2];

  //   const formattedDate = `${year}-${month}-${day}`;
  //   const due = new Date(formattedDate);

  //   if (isNaN(due.getTime())) {
  //     console.error('Date limite invalide :', dateLimete);
  //     return 0;
  //   }

  //   const currentDate = new Date();
  //   const diffTime = currentDate.getTime() - due.getTime();
  //   const daysLate = Math.floor(diffTime / (1000 * 3600 * 24));

  //   if (daysLate <= 0) {
  //     return 0;
  //   }

  //   const penaltyPerDay = 5;
  //   const penalty = daysLate * penaltyPerDay;

  //   return penalty;
  // }
}
