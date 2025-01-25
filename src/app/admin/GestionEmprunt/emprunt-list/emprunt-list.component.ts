import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdminSideBareComponent } from '../../admin-side-bare/admin-side-bare.component';
import { GestionEmpruntService } from '../../../services/Smed/Emprunter/gestion-emprunt.service';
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
  empruntsDemande: any[] = [];
  empruntsValide: any[] = [];
  activeBorrows: any[] = [];
  overdueBorrows: any[] = [];
  returnPendingBorrows: any[] = [];
  errorMessage: string = '';
  filteredEmpruntsDemande: any[] = [];
  filteredEmpruntsValide: any[] = [];
  filteredBorrows: any[] = [];
  searchTerm: string = '';

  constructor(private borrowService: GestionEmpruntService) {}

  ngOnInit(): void {
    this.loadEmpruntsDemande();
    this.loadEmpruntsValide();
    this.loadActiveBorrows();
    this.loadOverdueBorrows();
  }

  loadEmpruntsDemande() {
    this.borrowService.getEmpruntsDemande().subscribe({
      next: (data) => {
        this.empruntsDemande = data;
        //  this.filteredBorrows = data; // Initialisation de la liste filtrée
        //console.log('emprunts demande:' + data);
      },
      error: (error) => {
        this.errorMessage = `Erreur : ${error.message}`;
      },
    });
  }
  loadEmpruntsValide() {
    this.borrowService.getEmpruntsValide().subscribe({
      next: (data) => {
        this.empruntsValide = data;
        //this.filteredBorrows = data; // Initialisation de la liste filtrée
        // console.log('emprunts valide:' + data);
      },
      error: (error) => {
        this.errorMessage = `Erreur : ${error.message}`;
      },
    });
  }

  loadActiveBorrows() {
    this.borrowService.getActiveBorrows().subscribe({
      next: (data) => {
        this.activeBorrows = data;
        this.filteredBorrows = data; // Initialisation de la liste filtrée
        console.log(data);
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

  loadOverdueBorrows(): void {
    this.borrowService.getOverdueBorrows().subscribe(
      (data) => {
        //console.log('Données reçues des emprunts en retard :', data);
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

  validerEmprunt(empruntId: number) {
    this.borrowService.validerEmprunt(empruntId).subscribe({
      next: (data) => {
        alert(`L'emprunt est validé avec succès`);
        this.loadEmpruntsDemande();
        this.loadEmpruntsValide();
      },
      error: (error) => {
        const errorMessage =
          error.error?.message || 'Vous ne pouvez pas valider lemprut';
        console.error('Reservation error:', errorMessage);
        alert(errorMessage);
      },
    });
  }
  anullerEmprunt(empruntId: number) {
    this.borrowService.anullerEmprunt(empruntId).subscribe({
      next: (data) => {
        alert(`L'emprunt est anullé avec succès`);
        this.loadEmpruntsDemande();
        this.loadEmpruntsValide();
      },
      error: (error) => {
        const errorMessage =
          error.error?.message || 'Vous ne pouvez pas anuller lemprut';
        console.error('Reservation error:', errorMessage);
        alert(errorMessage);
      },
    });
  }

  activerEmprunt(empruntId: number) {
    this.borrowService.activerEmprunt(empruntId).subscribe({
      next: (data) => {
        alert(`L'emprunt est activé avec succès`);
        this.loadEmpruntsValide();
        this.loadActiveBorrows();
      },
      error: (error) => {
        const errorMessage =
          error.error?.message || 'Vous ne pouvez pas activer lemprut';
        console.error('Reservation error:', errorMessage);
        alert(errorMessage);
      },
    });
  }

  //Valider retour avec application de penality
  onValidateReturnWithPenalty(empruntId: number): void {
    const data = { borrowId: empruntId };

    if (
      confirm(
        `Êtes-vous sûr de vouloir valider le retour de cet emprunt avec une pénalité ?`
      )
    ) {
      this.borrowService.returnBorrowWithPenalty(data).subscribe({
        next: (response) => {
          //console.log('Retour validé avec pénalité:', response);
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
  //VAlider retour
  onValidateReturn(empruntId: number) {
    this.borrowService.validateReturnByAdmin(empruntId).subscribe({
      next: (response) => {
        //console.log('Retour validé avec succès:', response);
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
}
