import { Component, OnInit } from '@angular/core';
import { AdherentService } from '../services/adherent.service';
import { AdherentSidebarComponent } from '../adherent/adherent-sidebar/adherent-sidebar.component';
import { Reservation } from '../models/reservation';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-adherent-reservations',
  standalone: true,
  imports: [AdherentSidebarComponent, CommonModule],
  templateUrl: './adherent-reservations.component.html',
  styleUrl: './adherent-reservations.component.css',
})
export class AdherentReservationsComponent implements OnInit {
  constructor(private adherentService: AdherentService) {}

  reservations: Reservation[] = [];
  selectedReservation: Reservation;

  ngOnInit(): void {
    this.getReservations();
  }

  get filteredReservations() {
    return this.reservations.filter(
      (reservation) =>
        reservation.status === 'ENATTENTE' || reservation.status === 'NOTIFIÉ'
    );
  }

  setSelectedReservation(reservation: Reservation): void {
    this.selectedReservation = reservation;
    console.log(this.selectedReservation.id);
  }

  getReservations(): void {
    this.adherentService.getUtlisateurReservations().subscribe(
      (data) => {
        this.reservations = data;
        console.log('reservation:', this.reservations);
      },
      (error) => {
        console.error('Error fetching historique:', error);
      }
    );
  }

  confirmerReservation(selectedReservationId: number): void {
    let errorMessage: string | null = null;
    this.adherentService.confirmerReservation(selectedReservationId).subscribe({
      next: (data) => {
        alert(`Resérvation Confirmé`);
        console.log('Reservation response:', data);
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
        console.log('Reservation response:', data);
        errorMessage = null;
        this.getReservations();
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
