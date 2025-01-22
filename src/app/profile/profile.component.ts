import { Component, OnInit } from '@angular/core';
import { ProfileServiceService } from '../services/Smed/User/profile-service.service';
import { ProfileDTO } from '../models/Mmed/profileDTO';
import { CommonModule } from '@angular/common';
import { AdminDashboardComponent } from '../admin/admin-dashboard/admin-dashboard.component';
import { AdminSideBareComponent } from '../admin/admin-side-bare/admin-side-bare.component';
import { AdherentSidebarComponent } from '../adherent/adherent-sidebar/adherent-sidebar.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, AdminSideBareComponent, AdherentSidebarComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  user: ProfileDTO | null = null; // Utilisation de ProfileDTO

  constructor(private userProfileService: ProfileServiceService) {}

  ngOnInit(): void {
    this.userProfileService.getCurrentUser().subscribe({
      next: (data) => (this.user = data),
      error: (err) =>
        console.error('Erreur lors du chargement du profil:', err),
    });
  }

  // Méthode pour enregistrer les modifications du profil
  onSaveProfile(editForm: any): void {
    if (editForm.valid && this.user) {
      console.log('Profil mis à jour:', this.user);
      // Appeler une API pour sauvegarder le profil si nécessaire
      // Exemple : this.userProfileService.updateUser(this.user).subscribe(...);

      // Fermez le modal après la sauvegarde
      const modalElement = document.getElementById('editProfileModal');
      if (modalElement) {
        const modalInstance = (window as any).bootstrap.Modal.getInstance(
          modalElement
        );
        modalInstance?.hide();
      }
    } else {
      console.error('Formulaire invalide');
    }
  }
}
