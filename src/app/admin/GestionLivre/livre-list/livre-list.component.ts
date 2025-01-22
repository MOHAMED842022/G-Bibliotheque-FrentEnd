import { routes } from './../../../app.routes';
import { Component, NgModule, OnInit } from '@angular/core';
import { GestionLivreService } from '../../../services/Smed/Livre/gestion-livre.service';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminSideBareComponent } from '../../admin-side-bare/admin-side-bare.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-livre-list',
  standalone: true,
  imports: [FormsModule, CommonModule, AdminSideBareComponent],
  templateUrl: './livre-list.component.html',
  styleUrl: './livre-list.component.css',
})
export class LivreListComponent implements OnInit {
  books: any[] = [];
  filteredBooks: any[] = [];
  searchQuery: string = '';
  sortOption: string = '';

  constructor(
    private livreService: GestionLivreService,
    private routes: Router
  ) {}

  ngOnInit(): void {
    this.livreService.getLivresList().subscribe((data) => {
      this.books = data;
      this.filteredBooks = data;
    });
  }

  filterBooks(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredBooks = this.books.filter((book) => {
      if (!book.titre || !book.auteur || !book.datePublication) {
        console.warn('Null or undefined property detected:', book);
      }

      const titre = book.titre ? book.titre.toLowerCase() : '';
      const auteur = book.auteur ? book.auteur.toLowerCase() : '';
      const datePublication = book.datePublication
        ? new Date(book.datePublication).toISOString().split('T')[0] // Format to YYYY-MM-DD
        : '';

      return (
        titre.includes(query) ||
        auteur.includes(query) ||
        datePublication.includes(query)
      );
    });
  }

  sortBooks(): void {
    if (this.sortOption === 'titre') {
      this.filteredBooks.sort((a, b) => a.titre.localeCompare(b.titre));
    } else if (this.sortOption === 'auteur') {
      this.filteredBooks.sort((a, b) => a.auteur.localeCompare(b.auteur));
    } else if (this.sortOption === 'date') {
      this.filteredBooks.sort(
        (a, b) =>
          new Date(a.datePublication).getTime() -
          new Date(b.datePublication).getTime()
      );
    }
  }

  // ......................;
  voirDetails(id: number): void {
    // Redirige l'utilisateur vers la page de détails du livre
    this.routes.navigate(['/livre', id]);
  }

  modifierLivre(id: number): void {
    // Redirige l'utilisateur vers la page de modification du livre
    this.routes.navigate(['/modifier-livre', id]);
  }

  supprimerLivre(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      this.livreService.deleteBook(id).subscribe(() => {
        // Une fois le livre supprimé, nous mettons à jour la liste des livres
        this.books = this.books.filter((book) => book.id !== id);
        this.filteredBooks = this.filteredBooks.filter(
          (book) => book.id !== id
        );
      });
    }
  }
  // Rediriger vers la page de mise à jour
  openEditForm(id: number): void {
    this.routes.navigate(['/update-livre', id]);
  }
  navigateToAddLivre(): void {
    this.routes.navigate(['/add-livre']); // Remplacez '/add-livre' par votre route réelle
  }
}
