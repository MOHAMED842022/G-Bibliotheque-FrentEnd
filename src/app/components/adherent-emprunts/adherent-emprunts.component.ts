import { Component, OnInit } from '@angular/core';
import { AdherentSidebarComponent } from '../adherent-sidebar/adherent-sidebar.component';
import { AdherentService } from '../../services/adherent.service';
import { CommonModule } from '@angular/common';
import { Livre } from '../../models/livre';
import { Reservation } from '../../models/reservation';

@Component({
  selector: 'app-adherent-emprunts',
  standalone: true,
  imports: [AdherentSidebarComponent, CommonModule],
  templateUrl: './adherent-emprunts.component.html',
  styleUrl: './adherent-emprunts.component.css',
})
export class AdherentEmpruntsComponent implements OnInit {
  constructor(private adherentService: AdherentService) {}

  empruntsDemande: any[] = [];
  empruntsValide: any[] = [];
  empruntsActive: any[] = [];
  reservations: Reservation[] = [];
  selectedReservation: Reservation;

  ngOnInit(): void {
    this.getUtilisateurEmpruntsDemande();
    this.getUtilisateurEmpruntsValide();
    this.getUtilisateurEmpruntsActive();
    this.getReservations();
  }

  setSelectedReservation(reservation: Reservation): void {
    this.selectedReservation = reservation;
    // console.log(this.selectedReservation.id);
  }

  calculateReturnDate(dateRetour: Date): String {
    const returnDate = new Date(dateRetour);
    returnDate.setDate(returnDate.getDate() + 14); // Add 2 weeks
    return returnDate.toISOString().split('T')[0];
  }

  getUtilisateurEmpruntsDemande(): void {
    this.adherentService.getUtlisateurEmpruntsDemande().subscribe(
      (data) => {
        this.empruntsDemande = data;
        //console.log('emprunts:', data);
      },
      (error) => {
        console.log(error);
      }
    );
  }

  getUtilisateurEmpruntsValide(): void {
    this.adherentService.getUtlisateurEmpruntsValide().subscribe(
      (data) => {
        this.empruntsValide = data;
        //console.log('emprunts:', data);
      },
      (error) => {
        console.log(error);
      }
    );
  }

  getUtilisateurEmpruntsActive(): void {
    this.adherentService.getUtlisateurEmpruntsActive().subscribe(
      (data) => {
        this.empruntsActive = data;
        //console.log('emprunts:', data);
      },
      (error) => {
        console.log(error);
      }
    );
  }

  getReservations(): void {
    this.adherentService.getUtlisateurReservations().subscribe(
      (data) => {
        this.reservations = data;
        // console.log('Reservations:', this.reservations);
      },
      (error) => {
        console.error('Error fetching reservations:', error);
      }
    );
  }

  confirmerReservation(selectedReservationId: number): void {
    let errorMessage: string | null = null;
    this.adherentService.confirmerReservation(selectedReservationId).subscribe({
      next: (data) => {
        alert(`Resérvation Confirmé`);
        //console.log('Reservation response:', data);
        this.getReservations();
        errorMessage = null;
      },
      error: (error) => {
        errorMessage =
          error.error?.message ||
          `un problème est survenu lors de l'annulation de la réservation`;
        console.error('Reservation error:', errorMessage);
        alert(errorMessage);
      },
    });
  }

  anullerReservation(selectedReservationId: number): void {
    let errorMessage: string | null = null;
    this.adherentService.anullerReservation(selectedReservationId).subscribe({
      next: (data) => {
        alert(`Resérvation Anuller avec succès`);
        //console.log('Reservation response:', data);
        this.getReservations();
        errorMessage = null;
      },
      error: (error) => {
        errorMessage =
          error.error?.message ||
          `un problème est survenu lors de l'annulation de la réservation`;
        console.error('Reservation error:', errorMessage);
        alert(errorMessage);
      },
    });
  }
}
