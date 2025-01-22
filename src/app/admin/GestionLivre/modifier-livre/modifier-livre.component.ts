import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GestionLivreService } from '../../../services/Smed/Livre/gestion-livre.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modifier-livre',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, FormsModule],
  templateUrl: './modifier-livre.component.html',
  styleUrl: './modifier-livre.component.css',
})
export class ModifierLivreComponent implements OnInit {
  livreId: number | null = null;
  livre: any = {};

  constructor(
    private routes: Router,
    private livreService: GestionLivreService,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    // Récupérer l'ID du livre depuis l'URL
    this.livreId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.livreId) {
      this.fetchLivreDetails(this.livreId);
    }
  }

  // Charger les détails du livre
  fetchLivreDetails(id: number): void {
    this.livreService.getLivreById(id).subscribe({
      next: (data) => {
        this.livre = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement du livre :', err);
      },
    });
  }

  // Mettre à jour le livre
  updateLivre(): void {
    this.livreService.updateLivre(this.livre).subscribe({
      next: () => {
        alert('Livre mis à jour avec succès !');
        // Rediriger vers la liste des livres après un délai de 2 secondes
        setTimeout(() => this.routes.navigate(['/livres']), 2000); // Rediriger vers la liste des livres
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour du livre :', err);
      },
    });
  }
  cancelUpdate() {
    this.routes.navigate(['list-livre']);
  }
}
