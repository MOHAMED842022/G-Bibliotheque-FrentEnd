import { AuthService } from '../../../services/Smed/User/auth.service';
// import { UserListComponent } from './../../user-list/user-list.component';
import { UserListService } from '../../../services/Smed/User/user-list.service';
import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  PageUtilisateurDTO,
  UtilisateurDTO,
} from '../../../models/Mmed/User/user.model';
import { Router } from '@angular/router';
import { AdminSideBareComponent } from '../../admin-side-bare/admin-side-bare.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, NgFor, AdminSideBareComponent],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent {
  private userService = inject(UserListService);

  users: UtilisateurDTO[] = [];
  currentPage = 0;
  totalPages = 0;
  searchTerm = '';

  constructor(private authService: AuthService, private router: Router) {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers(this.currentPage, 10, this.searchTerm).subscribe(
      (data: PageUtilisateurDTO) => {
        this.users = data.content;
        this.totalPages = data.totalPages;
      },
      (error) => {
        console.error('Erreur lors du chargement des utilisateurs :', error);
      }
    );
  }

  changePage(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadUsers(); // Rechargez les données pour la nouvelle page
    }
  }

  onSearch(): void {
    this.currentPage = 0; // Réinitialiser à la première page lors d'une recherche
    this.loadUsers();
  }

  //code nv
  // Vérifier si l'utilisateur actuel est un ADMIN
  isAdmin(): boolean {
    return this.authService.getUserRole().includes('admin');
  }

  // Méthode pour afficher les détails d'un utilisateur
  viewDetails(id: number) {
    this.router.navigate(['userdetail', id.toString()]);
  }

  // Méthode pour supprimer un utilisateur
  deleteUser(userId: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.userService.deleteUser(userId).subscribe(
        () => {
          alert('Utilisateur supprimé avec succès.');
          this.loadUsers(); // Recharger les utilisateurs après suppression
        },
        (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Une erreur est survenue lors de la suppression.');
        }
      );
    }
  }
  //Modifier tilisateur
  editUser(userId: number): void {
    // Rediriger vers le composant d'édition
    this.router.navigate(['/edit-user', userId]);
  }

  // Méthode pour supprimer un utilisateur
  // deleteUser(userId: string) {
  //   if (confirm('Are you sure you want to delete this user?')) {
  //     this.userService.deleteUser(userId).subscribe(
  //       () => {
  // Après la suppression, recharger la liste des utilisateurs
  //         this.users = this.users.filter((user) => user.id !== userId);
  //       },
  //       (error) => {
  //         console.error('Error deleting user', error);
  //       }
  //     );
  //   }
  // }
}
