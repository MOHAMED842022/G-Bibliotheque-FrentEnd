import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { UserListService } from '../../../services/Smed/User/user-list.service';
import { UtilisateurDTO } from '../../../models/Mmed/User/user.model';
import { CommonModule } from '@angular/common';
import { User } from '../../../services/Smed/User/user.service';
import { EmpruntServiceService } from '../../../services/Smed/Emprunter/emprunt-service.service';
import { AdminSideBareComponent } from '../../admin-side-bare/admin-side-bare.component';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CommonModule, AdminSideBareComponent],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css',
})
export class UserDetailsComponent implements OnInit {
  user: User | null = null;
  isLoading = true;
  errorMessage: string | null = null;

  emprunts: any[] = [];
  isLoading1 = true;
  errorMessage1: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private userService: UserListService,
    private empruntService: EmpruntServiceService
  ) {}

  ngOnInit(): void {
    const userId = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(userId)) {
      this.errorMessage = "L'ID utilisateur est invalide.";
      this.isLoading = false;
      return;
    }

    this.userService.getUserById(userId).subscribe({
      next: (data) => {
        if (!data) {
          this.errorMessage = 'Aucun utilisateur trouvé avec cet ID.';
          return;
        }
        this.user = data;
        this.isLoading = false;
      },
      error: (err) => {
        if (err.status === 404) {
          this.errorMessage = 'Utilisateur introuvable.';
        } else if (err.status === 403 || err.status === 401) {
          this.errorMessage = 'Accès non autorisé.';
        } else {
          this.errorMessage =
            'Erreur lors de la récupération des données utilisateur.';
        }
        this.isLoading = false;
      },
    });

    // EMPRUNTS
    const utilisateurId = this.route.snapshot.paramMap.get('id');

    if (utilisateurId) {
      this.empruntService
        .getActiveEmpruntsByUtilisateur(+utilisateurId)
        .subscribe({
          next: (data) => {
            if (!data || data.length === 0) {
              this.errorMessage =
                'Aucun emprunt actif trouvé pour cet utilisateur.';
              this.emprunts = [];
              return;
            }
            this.emprunts = data;
            this.isLoading = false;
          },
          error: (err) => {
            if (err.status === 404) {
              this.errorMessage =
                "L'utilisateur ou les emprunts sont introuvables.";
            } else if (err.status === 403 || err.status === 401) {
              this.errorMessage = 'Accès non autorisé.';
            } else {
              this.errorMessage =
                'Erreur lors de la récupération des emprunts actifs.';
            }
            this.isLoading = false;
          },
        });
    } else {
      this.errorMessage = "Identifiant d'utilisateur non spécifié.";
      this.isLoading = false;
    }
  }
}
