import { UserListService } from '../../services/Smed/User/user-list.service';
import { Router } from '@angular/router';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AdminSideBareComponent } from '../admin-side-bare/admin-side-bare.component';
import { NotificationComponent } from '../../notification/notification.component';
import { ProfileServiceService } from '../../services/Smed/User/profile-service.service';
import { ProfileDTO } from '../../models/Mmed/profileDTO';
import { CommonModule } from '@angular/common';
import { Modal } from 'bootstrap';
import * as bootstrap from 'bootstrap';
import { LivreService } from '../../services/Smed/Livre/livre.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [AdminSideBareComponent, NotificationComponent, CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  stats = {
    usersCount: 120,
    booksCount: 300,
    loansCount: 50,
    reservationsCount: 20,
  };
  constructor(
    private routes: Router,
    private userService: ProfileServiceService,
    private livreservice: LivreService,
    private userCountService: UserListService
  ) {}
  @ViewChild('modal', { static: false }) modal!: ElementRef;

  notificationsCount = 5; // Nombre de notifications dynamiques
  username: string = '';
  utilisateurs: any[] = [];
  books: any[] = [];
  utilisateurCount: number = 0;
  booksCount: number = 0;
  private bootstrapModal!: bootstrap.Modal;

  ngOnInit(): void {
    this.fetchCurrentUserName();
    this.countAllUsers();
    this.onNotificationClick();
    this.countAllBooks();
  }
  onNotificationClick(): void {
    // alert('Voici les notifications transmises à l’admin.');
    // Vous pouvez afficher une liste de notifications ou naviguer vers une page spécifique
  }

  logout(): void {
    // Logique pour déconnexion
    console.log('Déconnexion effectuée');
  }

  goToHome(): void {
    // Logique pour aller à la page d'accueil
    console.log("Redirection vers la page d'accueil");
    this.routes.navigate(['']);
  }
  //"current Utilisater nom complet"
  fetchCurrentUserName(): void {
    this.userService.getCurrentUser().subscribe({
      next: (response: ProfileDTO) => {
        this.username = response.nom; // Récupération du userName
        console.log('Utilisateur connecté :', this.username);
      },
      error: (err) => {
        console.error(
          'Erreur lors de la récupération du nom utilisateur :',
          err.message
        );
        alert('Impossible de récupérer le nom de l’utilisateur.');
      },
    });
  }

  //count all users
  countAllUsers(): void {
    this.userCountService.getallUsersCount().subscribe({
      next: (response) => {
        this.utilisateurs = response.utilisateurs; // Récupérer la liste des utilisateurs
        this.utilisateurCount = response.count; // Récupérer le nombre total
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des utilisateurs:', err);
      },
    });
  }
  countAllBooks(): void {
    this.livreservice.getallBooksDisCount().subscribe({
      next: (response) => {
        this.books = response.books; // Récupérer la liste des utilisateurs
        this.booksCount = response.count; // Récupérer le nombre total
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des utilisateurs:', err);
      },
    });
  }
  // Méthode pour ouvrir le modal Bootstrap
  openModal(): void {
    if (!this.bootstrapModal) {
      const modalElement = this.modal.nativeElement;
      this.bootstrapModal = new bootstrap.Modal(modalElement);
    }
    this.bootstrapModal.show();
  }

  // Méthode pour fermer le modal Bootstrap
  closeModal(): void {
    if (this.bootstrapModal) {
      this.bootstrapModal.hide();
    }
  }
}
